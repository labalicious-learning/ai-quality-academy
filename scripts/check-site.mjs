import {readFile,readdir,stat,mkdir} from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {pathToFileURL} from 'node:url';
import {checkLearningPath} from './check-path.mjs';
import {checkReviewAndExample} from './check-review.mjs';
import {checkHandouts} from './check-handouts.mjs';
import {checkToday} from './check-today.mjs';
const root=path.resolve(import.meta.dirname,'../dist');
async function walk(dir){const files=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())files.push(...await walk(p));else files.push(p);}return files;}
let links=0;
for(const file of (await walk(root)).filter(p=>p.endsWith('.html') && !p.includes(path.sep+'slides'+path.sep))){
  const html=await readFile(file,'utf8');
  for(const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)){
    const ref=m[1].split('#')[0].split('?')[0];
    if(/^[a-z]+:/i.test(ref))continue;
    const target=path.resolve(path.dirname(file),ref);await stat(target);links++;
  }
}
const server=http.createServer(async(req,res)=>{
  const u=new URL(req.url,'http://localhost');
  if(!u.pathname.startsWith('/academy/')){res.writeHead(404);return res.end();}
  const file=path.resolve(root,decodeURIComponent(u.pathname.slice('/academy/'.length)) || 'index.html');
  if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
  try{const body=await readFile(file);const type={'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.svg':'image/svg+xml'}[path.extname(file)] || 'application/octet-stream';res.writeHead(200,{'Content-Type':type});res.end(body);}catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
let browser;
try{
 const candidates=process.env.CHROME_PATH?[process.env.CHROME_PATH]:process.platform==='darwin'?['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']:process.platform==='win32'?[
  path.join(process.env.PROGRAMFILES || 'C:\\Program Files','Google/Chrome/Application/chrome.exe'),
  path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)','Google/Chrome/Application/chrome.exe'),
  path.join(process.env.LOCALAPPDATA || 'C:\\Users\\Default\\AppData\\Local','Google/Chrome/Application/chrome.exe')
 ]:['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'];
 let executablePath;
 for(const candidate of candidates){try{if((await stat(candidate)).isFile()){executablePath=candidate;break;}}catch{}}
 assert.ok(executablePath,'Install Chrome or set CHROME_PATH to its executable for course-site checks.');
 browser=await puppeteer.launch({executablePath,headless:true});const page=await browser.newPage();
 const base='http://127.0.0.1:'+server.address().port+'/academy/';
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await mkdir(path.join(root,'review'),{recursive:true});
 let slides=0;
 if(!process.argv.includes('--path-only')){
 for(const width of [1440,375]){
  await page.setViewport({width,height:1000});await page.goto(base);
  assert.equal(await page.$$eval('.session',s=>s.length),13);
  assert.equal(await page.$$eval('.project-spotlight',s=>s.length),1);
  assert.equal(await page.$$eval('.enrollment',s=>s.length),1);
  assert.equal(await page.$eval('.enrollment .button',a=>a.getAttribute('href')),'SIGNUP.html');
  assert.equal(await page.$eval('.top a[href$="SIGNUP.html"]',a=>a.textContent),'Course signup');
  assert.equal(await page.$eval('.project-spotlight .button',a=>a.getAttribute('href')),'COURSE_PROJECT.html');
  assert.equal(await page.$eval('.top a[href$="COURSE_PROJECT.html"]',a=>a.textContent),'Your project');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'homepage horizontal overflow');
  await page.screenshot({path:path.join(root,'review/home-'+width+'.png'),fullPage:true});
 }
 await page.type('#course-search','Codex');
 assert.ok((await page.$$eval('.session:not(.hidden)',s=>s.length))<13);
 await page.goto(base+'SIGNUP.html');
 const signupConfig=JSON.parse(await readFile(path.resolve(root,'../site.config.json'),'utf8'));
 assert.equal(await page.$eval('main a[href^="https://docs.google.com/forms/"]',a=>a.href),signupConfig.signupUrl);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'signup page mobile overflow');
 await page.goto(base+'labs/00-course-setup.html');
 assert.ok((await page.$eval('h1',e=>e.textContent)).includes('Session 00'));
 for(const doc of ['COURSE_PROJECT','PROJECT_IDEAS','PROJECT_GITHUB','SMALL_MODEL_GUIDE','CREDENTIALS','AIQAA_RUBRIC','AIQAA_CALIBRATION','AIQAA_DECISION_TOOL','templates/project-assessment-agreement','templates/aiqaa-evidence-review','templates/course-completion-certificate','templates/aiqaa-certificate','templates/aiqaa-certification-review']){
  for(const width of [1440,375]){
   await page.setViewport({width,height:1000});await page.goto(base+doc+'.html');
   assert.ok(await page.$('h1'),'project document heading: '+doc);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'project document overflow: '+doc+' at '+width);
  }
 }
 for (const readerUrl of [base+'reader.html',pathToFileURL(path.join(root,'reader.html')).href]) {
  await page.goto(readerUrl+'#labs%2F00-course-setup.md');
  await page.waitForSelector('#reader-content h1');
  assert.ok((await page.$eval('#reader-content h1',e=>e.textContent)).includes('Session 00'));
  await page.select('#reader-select','README.md');
  await page.waitForFunction(()=>document.querySelector('#reader-status').textContent==='README.md');
  const internal=await page.$('#reader-content a[href*=".md"]');
  assert.ok(internal,'reader has Markdown navigation');
  await internal.click();
  await page.waitForFunction(()=>document.querySelector('#reader-status').textContent!=='README.md');
  await page.evaluate(()=>{
    const transfer=new DataTransfer();
    transfer.items.add(new File(['# Local preview\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n```js\nconst answer = 42;\n```\n\n<script>window.unsafe=true</script>\n\n![remote](https://example.com/tracker.png)\n\n[bad](javascript:alert(1))'], 'sample.md',{type:'text/markdown'}));
    const input=document.querySelector('#reader-file');input.files=transfer.files;input.dispatchEvent(new Event('change'));
  });
  await page.waitForFunction(()=>document.querySelector('#reader-status').textContent==='sample.md');
  assert.equal(await page.$$eval('#reader-content table',e=>e.length),1);
  assert.equal(await page.$$eval('#reader-content pre code',e=>e.length),1);
  assert.equal(await page.$$eval('#reader-content script,#reader-content img,#reader-content a[href^="javascript:"]',e=>e.length),0);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'reader mobile overflow');
 }
 for(const file of [...(await readdir(path.join(root,'slides'))).map(f=>'slides/'+f),...(await readdir(path.join(root,'slides/instructor'))).map(f=>'slides/instructor/'+f)].filter(f=>f.endsWith('.html'))){
   await page.goto(base+file);
   const results=await page.$$eval('section',ss=>ss.map(s=>({over:s.scrollHeight>s.clientHeight+2 || s.scrollWidth>s.clientWidth+2})));
   assert.ok(!results.some(s=>s.over),'slide overflow: '+file);slides+=results.length;
 }
 assert.deepEqual(errors,[]);
 }
 for(const width of [1440,375]){
  await page.setViewport({width,height:1000});
  await page.goto(base+'materials.html');
  assert.equal(await page.$$eval('main a[href^="sessions/"]',a=>a.length),13);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'materials index overflow');
  for(let id=0;id<13;id++){
   const key=String(id).padStart(2,'0');
   await page.goto(base+'sessions/'+key+'.html');
   for(const section of ['students','teachers','recordings'])assert.ok(await page.$('#'+section),'class section '+key+' '+section);
   assert.equal(await page.$$eval('#students a[href*="instructor/"]',a=>a.length),0,'no instructor context in student list');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'session materials overflow '+key);
   if(id===1){
    assert.ok(await page.$('#students a[href="../fixtures/claim-packet.html"]'));
    assert.ok(await page.$('#teachers a[href="../instructor/01-teaching-guide.html"]'));
    await page.screenshot({path:path.join(root,'review/session-01-'+width+'.png'),fullPage:true});
   }
  }
 }
 await page.goto(base);
 assert.equal(await page.$$eval('.class-materials-link',a=>a.length),13);
 const today=await checkToday(browser,base,root);
 const learningPath=await checkLearningPath(browser,base,root);
 const reviewAndExample=await checkReviewAndExample(browser,base,root);
 const handouts=await checkHandouts(browser,base,root);
 const pathOnly=process.argv.includes('--path-only');
 console.log(JSON.stringify({localLinks:links,sessions:13,slides:pathOnly?null:slides,mobile:'passed',search:pathOnly?'not run (path-only)':'passed',markdownReader:pathOnly?'not run (path-only)':'online and offline passed',today,learningPath,reviewAndExample,handouts,pageErrors:0}));
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
