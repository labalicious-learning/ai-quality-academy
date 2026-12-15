import {readFile,readdir,writeFile,mkdir,cp,stat,rm} from 'node:fs/promises';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileLinksPlugin} from '../site/file-links.js';
import MarkdownIt from 'markdown-it';
import {renderHandout,decorateLab} from './handouts.mjs';
import {sessionGuides} from './session-guides.mjs';
import {signupSection} from './signup.mjs';
import {courseContext} from './course-context.mjs';
import {collectResources,resourceList,sessionBody,labGuideUrl} from './class-materials.mjs';
import {studentEdition,instructorEdition} from './deck-editions.mjs';
const root=path.resolve(import.meta.dirname,'..');process.chdir(root);
const out=path.join(root,'dist');await mkdir(out,{recursive:true});
const config=JSON.parse(await readFile('site.config.json','utf8'));
const repository=config.repository || process.env.GITHUB_REPOSITORY || null;
const repoUrl=repository?'https://github.com/'+repository:null;
const md=new MarkdownIt({html:false,linkify:true});
md.use(fileLinksPlugin);
const courseFiles=spawnSync('git',['ls-files'],{encoding:'utf8'}).stdout.trim().split('\n');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const nav=(prefix='')=>'<header class="top"><a class="wordmark" href="'+prefix+'index.html"><img class="brand-logo" src="'+prefix+'assets/labalicious-logo.png" alt="" width="52" height="52"><span>Labalicious<small>AI & QA ACADEMY</small></span></a><nav aria-label="Main navigation"><a href="'+prefix+'labs/00-course-setup.html">Start here</a>'+(config.signupUrl?'<a href="'+prefix+'SIGNUP.html">Course signup</a>':'')+'<a href="'+prefix+'VIDEO_GUIDES.html">Lab videos</a><a href="'+prefix+'GLOSSARY.html">Glossary</a><a href="'+prefix+'my-path.html">My learning path</a><a href="'+prefix+'index.html#sessions">Sessions</a><a href="'+prefix+'COURSE_PROJECT.html">Your project</a><a href="'+prefix+'SUBMISSIONS.html">Submit work</a><a href="'+prefix+'reader.html">Markdown reader</a>'+(repoUrl?'<a href="'+repoUrl+'">Course repository ↗</a>':'')+'</nav></header>';
const footer=(prefix='')=>'<footer><span>© 2026 Jared Cluff. All rights reserved.<br>Learn by doing. Every example is fictional.</span><nav><a href="'+prefix+'materials.html">All course materials</a><a href="'+prefix+'COPYRIGHT.html">Copyright</a><a href="'+prefix+'INSTRUCTOR_GUIDE.html">Instructor guide</a><a href="'+prefix+'PUBLICATION.html">About this course</a></nav></footer>';
function document(title,body,prefix=''){return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+' · Labalicious Academy</title><link rel="icon" type="image/png" href="'+prefix+'assets/labalicious-logo.png"><link rel="stylesheet" href="'+prefix+'assets/style.css"><link rel="stylesheet" href="'+prefix+'assets/handout.css"><a class="skip-link" href="#main-content">Skip to content</a>'+nav(prefix)+'<main class="document" id="main-content" tabindex="-1"><a class="breadcrumb" href="'+prefix+'index.html">← All sessions</a>'+body+'</main>'+footer(prefix)+'</html>';}
await cp('site',path.join(out,'assets'),{recursive:true});
await writeFile(path.join(out,'assets/file-links-browser.js'),'(function(){'+(await readFile('site/file-links.js','utf8')).replaceAll('export function ','function ')+';window.courseFileLinksPlugin=fileLinksPlugin;})();');
await writeFile(path.join(out,'assets/course-context.js'),'window.CourseContext='+JSON.stringify(courseContext(config)).replaceAll('<','\\u003c')+';');
await writeFile(path.join(out,'my-path.html'),document('My learning path',await readFile('scripts/path-page.html','utf8')));
await writeFile(path.join(out,'review-packet.html'),document('Prepare a project review',await readFile('scripts/review-page.html','utf8')));
await writeFile(path.join(out,'charter-builder.html'),document('Lab 04 charter builder',await readFile('scripts/charter-page.html','utf8')));
await cp('examples/shift-garden',path.join(out,'examples/shift-garden'),{recursive:true});
await cp('node_modules/markdown-it/dist/markdown-it.min.js',path.join(out,'assets/markdown-it.min.js'));
await cp('node_modules/markdown-it/LICENSE',path.join(out,'assets/markdown-it.LICENSE.txt'));
const marp=path.join(root,'node_modules/@marp-team/marp-cli/marp-cli.js');
// One source per session in decks/; split into the student edition and the instructor edition.
const deckBuild=path.join(root,'.deck-build');
await rm(deckBuild,{recursive:true,force:true});
for(const [edition,make] of [['student',studentEdition],['instructor',instructorEdition]]){
 await mkdir(path.join(deckBuild,edition),{recursive:true});
 await cp('decks/img',path.join(deckBuild,edition,'img'),{recursive:true});
 for(const name of (await readdir('decks')).filter(n=>n.endsWith('.md')))await writeFile(path.join(deckBuild,edition,name),make(await readFile('decks/'+name,'utf8')));
}
for(const format of process.argv.includes('--exports')?['html','pdf','pptx']:['html']){
 for(const edition of ['student','instructor']){
  const folder=(format==='html'?'slides':format)+(edition==='instructor'?'/instructor':'');
  const args=[marp,'--input-dir',path.join(deckBuild,edition),'--output',path.join(out,folder),'--theme-set','theme/academy.css','--theme','academy','--allow-local-files'];
  // Browser-heavy exports can exhaust hosted runners when five decks run at once.
  if(format!=='html')args.push('--'+format,'--no-parallel','--browser-timeout','90');
  if(format==='pdf'&&edition==='instructor')args.push('--pdf-notes');
  const result=spawnSync(process.execPath,args,{stdio:'inherit'});if(result.status!==0)process.exit(result.status||1);
  if(format==='html')await cp('decks/img',path.join(out,folder,'img'),{recursive:true});
 }
}
await rm(deckBuild,{recursive:true,force:true});
const roots=['lessons','labs','walkthroughs','templates','fixtures','instructor'];
const labFiles=(await readdir('labs')).filter(n=>n.endsWith('.md')).sort();
const lessonFiles=(await readdir('lessons')).filter(n=>n.endsWith('.md')).sort();
const docs=(await readdir(root)).filter(n=>n.endsWith('.md'));
for(const dir of roots)for(const name of await readdir(dir))docs.push(dir+'/'+name);
await writeFile(path.join(out,'assets/file-inventory.js'),'window.courseFileInventory='+JSON.stringify(courseFiles)+';');
const readerDocs={};
const titles={};
for(const file of docs){
 const source=await readFile(file,'utf8');const prefix=file.includes('/')?'../':'';
 if(file.endsWith('.md')){
   readerDocs[file]=source;
   const title=source.match(/^# (.+)$/m)?.[1] || path.basename(file);
   titles[file]=title;
   const rendered=renderHandout(md,source,{courseFile:file,courseFiles,courseRepository:repoUrl});
   let html=file.startsWith('labs/')?decorateLab(rendered,sessionGuides[Number(path.basename(file).slice(0,2))],{labs:labFiles,lessons:lessonFiles}):rendered.html;
   html=html.replace(/href="([^"]+)"/g,(all,href)=>{
     if(/^[a-z]+:/i.test(href))return all;
     if(href.includes('/decks/'))return 'href="'+href.replace('/decks/','/slides/').replace(/\.md(?=#|$)/,'.html')+'"';
     return 'href="'+href.replace(/\.md(?=#|$)/,'.html')+'"';
   });
   if(file==='labs/00-course-setup.md' && repoUrl)html=html.replace('<h1>','<p>Course repository: <a href="'+repoUrl+'">'+repoUrl+'</a></p><h1>');
   const classId=/^(?:labs|lessons)\/(\d{2})-/.exec(file)?.[1];
   html=(classId?'<p class="material-note"><a href="../sessions/'+classId+'.html">Session '+classId+' · All class materials →</a></p>':'')+'<p><a href="'+prefix+'reader.html#'+encodeURIComponent(file)+'">Open in Markdown reader</a></p>'+html;
   const target=path.join(out,file.replace(/\.md$/,'.html'));await mkdir(path.dirname(target),{recursive:true});await writeFile(target,document(title,html,prefix));
 }
 const raw=path.join(out,file);await mkdir(path.dirname(raw),{recursive:true});await writeFile(raw,source);
}
await writeFile(path.join(out,'assets/reader-docs.js'),'window.courseMarkdown='+JSON.stringify(readerDocs).replaceAll('<','\\u003c')+';');
await writeFile(path.join(out,'reader.html'),document('Markdown reader',`<h1>Markdown reader</h1><p>Read course materials or open your own .md file. Local files stay in this browser; remote images are not loaded.</p><div class="reader-controls"><label>Course document<select id="reader-select"></select></label><label>Open a local .md file<input id="reader-file" type="file" accept=".md,.markdown,text/markdown,text/plain"></label><button id="reader-print" type="button">Print / save PDF</button></div><p id="reader-status" role="status"></p><article id="reader-content" aria-label="Rendered Markdown"></article><details><summary>Markdown source</summary><pre id="reader-source"></pre></details><link rel="stylesheet" href="assets/reader.css"><script src="assets/markdown-it.min.js"></script><script src="assets/reader-docs.js"></script><script src="assets/file-inventory.js"></script><script src="assets/file-links-browser.js"></script><script src="assets/reader.js"></script>`));
const descriptions=[
'Create your accounts, get the files and launch your first local lab.',
'Turn observations into findings that another person can verify.',
'Give Codex context, useful tools and a clear definition of done.',
'Work across spreadsheets, documents, research, GitHub and team chat.',
'Find the risks behind a request and design meaningful tests.',
'Explore a customer journey and connect the screen to system behavior.',
'Prove who can access what with fictional organizations and roles.',
'Build a repeatable check with Codex and inspect its red-to-green result.',
'Test layout, keyboard access and the experience on a small screen.',
'Follow an inquiry through classification, consent, retries and recovery.',
'Read release evidence and make a defensible ship-or-hold decision.',
'Compare model behavior with known cases, evidence and measured errors.',
'Present your own polished software, GitHub history and quality evidence to Jared.'
];
const cards=[];
const classLinks=[];
await mkdir(path.join(out,'sessions'),{recursive:true});
for(const name of (await readdir('decks')).filter(n=>n.endsWith('.md')).sort()){
 const id=Number(name.slice(0,2));const slug=name.slice(0,-3);
 const title=(await readFile('lessons/'+name,'utf8')).match(/^# (.+)$/m)[1].replace(/^(Lesson|Session) \d+ — /,'');
 const lab=(await readdir('labs')).find(n=>n.startsWith(name.slice(0,2)));
 let downloads='';
 const downloadFiles=[];
 for(const ext of ['pdf','pptx']){try{await stat(path.join(out,ext,slug+'.'+ext));downloads+='<a href="'+ext+'/'+slug+'.'+ext+'">'+ext.toUpperCase()+'</a> ';}catch{}}
 for(const ext of ['pdf','pptx']){try{await stat(path.join(out,ext,slug+'.'+ext));downloadFiles.push(ext+'/'+slug+'.'+ext);}catch{}}
 const classId=name.slice(0,2);
 const lesson='lessons/'+name,labPath='labs/'+lab;
 const collected=collectResources([[lesson,readerDocs[lesson]],[labPath,readerDocs[labPath]]],sessionGuides[id].prep,new Set(docs));
 const resources=[...new Set([...sessionGuides[id].prep.filter(f=>collected.includes(f)),...collected])];
 await writeFile(path.join(out,'sessions',classId+'.html'),document('Session '+classId+' materials',sessionBody({id:classId,title,guide:sessionGuides[id],lab:labPath,videoUrl:labGuideUrl(readerDocs[labPath],classId),lesson,resources,titles,downloads:downloadFiles}),'../'));
 classLinks.push('<li><a href="sessions/'+classId+'.html">Session '+classId+' · '+escape(title)+'</a></li>');
 cards.push('<article class="session"><span class="num">'+classId+'</span><span class="meta">90 minutes live · '+(id===0?'Setup':'Hands-on')+'</span><h3>'+escape(title)+'</h3><p>'+descriptions[id]+'</p><nav><a class="class-materials-link" href="sessions/'+classId+'.html">All class materials →</a><a href="labs/'+lab.replace('.md','.html')+'">Open lab →</a><a href="slides/'+slug+'.html">Slides</a><a href="lessons/'+slug+'.html">Lesson plan</a></nav>'+(downloads?'<div class="downloads">Download: '+downloads+'</div>':'')+'</article>');
}
await writeFile(path.join(out,'materials.html'),document('All course materials','<h1>All course materials</h1><p>Choose your class for student activities, slides, evidence files, templates and instructor preparation. These are public teaching materials; recordings and learner records are not part of this library.</p><h2>Classes</h2><ul class="material-list">'+classLinks.join('')+'</ul>'+[['Course guides',docs.filter(f=>!f.includes('/'))],['Evidence and sample files',docs.filter(f=>f.startsWith('fixtures/'))],['Templates',docs.filter(f=>f.startsWith('templates/'))],['Public instructor resources',docs.filter(f=>f.startsWith('instructor/'))]].map(([heading,files])=>'<h2>'+heading+'</h2>'+resourceList(files,titles,'')).join('')));
const modules=[['00 / Get ready',cards.slice(0,1)],['01—04 / Build your foundation',cards.slice(1,5)],['05—08 / Investigate & test',cards.slice(5,9)],['09—12 / Connect, evaluate & deliver',cards.slice(9,13)]];
const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="A practical, hands-on course in AI, quality assurance and business work."><title>Labalicious Academy</title><link rel="stylesheet" href="assets/style.css">'+nav()+'<section class="hero"><div><span class="eyebrow">YOUR NEXT SKILL STARTS HERE</span><h1>Work with AI.<br>Think critically.<br><em>Prove the result.</em></h1><p>Learn to turn capable AI into useful work. Build real QA skills through approachable lessons, practical business tasks and experiments you can run yourself.</p><div class="actions"><a class="button" href="labs/00-course-setup.html">Start with Session 00 →</a><a class="button secondary" href="#sessions">Explore the course</a></div></div><img class="hero-art" src="assets/hero.svg" alt="Ask a good question, use AI and tools, then verify the result."></section><div class="stats"><div><strong>13</strong><span>Sessions</span></div><div><strong>90 minutes</strong><span>Mondays · 7:30–9 p.m. Central</span></div><div><strong>Hands-on</strong><span>Labs on your own time</span></div></div><main class="catalog" id="sessions"><section class="project-spotlight" aria-labelledby="project-title"><div><span class="eyebrow">YOUR COURSE-LONG CREATION</span><h2 id="project-title">Build something you want to exist.</h2><p>Choose your idea. Build with affordable AI. Shape it through feedback. Complete the course, then earn AIQAA certification through review of your product, development history and GitHub skills—no separate exam.</p><div class="actions"><a class="button" href="COURSE_PROJECT.html">Explore Product Studio →</a><a class="project-link" href="PROJECT_IDEAS.html">Find your idea: 20 starting points</a><a class="project-link" href="CREDENTIALS.html">Completion vs. AIQAA certification</a></div></div><ol class="project-path"><li><strong>01 · Imagine</strong><span>Pitch your idea and define the scope.</span></li><li><strong>02–11 · Build & improve</strong><span>Your repo, focused PRs and weekly milestones.</span></li><li><strong>12 · Show your work</strong><span>Present your product and the evidence behind it.</span></li></ol><p class="project-budget"><a href="SMALL_MODEL_GUIDE.html">Qwen3.8-27B · local or capped hosted inference</a><br>No premium subscription or paid app hosting required.</p></section><div class="section-head"><div><span class="eyebrow" style="color:#126b62">THE LEARNING PATH</span><h2>One session. One step forward.</h2><p>Start at zero. Build confidence with every experiment.</p></div><label class="search">Find a topic<input id="course-search" type="search" placeholder="Try Codex, business or browser"></label></div><p id="search-status" aria-live="polite">13 sessions shown</p>'+modules.map(([label,c])=>'<section class="module"><h2 class="module-label">'+label+'</h2><div class="grid">'+c.join('')+'</div></section>').join('')+'<section class="toolstrip"><h2>Skills that travel across your work.</h2><p>Practice with fictional festivals, tournaments and small businesses. Use supplied files or an approved connected workspace.</p><div class="chips"><span>Codex</span><span>Spreadsheets</span><span>Documents</span><span>Research</span><span>GitHub</span><span>Team chat</span><span>Browser & API testing</span></div><p><a href="AI_WORKFLOW_PLAYBOOKS.html">Explore business workflows →</a></p></section><p>19.5 scheduled live hours build a foundation for supervised practice. Model and tool access depend on your account. The local API lab runs on your computer; all examples are fictional.</p></main>'+footer()+'<script src="assets/site.js"></script></html>';
await writeFile(path.join(out,'index.html'),html.replace('<title>','<link rel="icon" type="image/png" href="assets/labalicious-logo.png"><title>').replace('<header class="top">','<a class="skip-link" href="#sessions">Skip to course content</a><header class="top">').replace('id="sessions"','id="sessions" tabindex="-1"').replace('<section class="project-spotlight"',signupSection(config)+'<section class="project-spotlight"'));
await writeFile(path.join(out,'.nojekyll'),'');
console.log('Built course site: 13 sessions, readable handouts, slides and assets.');
