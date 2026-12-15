import test from 'node:test';
import assert from 'node:assert/strict';
import {collectResources,pageFor,sessionBody,labVideos} from './class-materials.mjs';
test('collects linked and inline supplied resources without admitting private paths',()=>{
 const known=new Set(['fixtures/claim-packet.md','templates/evidence-packet.md','instructor/ANSWER_KEY.md']);
 const actual=collectResources([['labs/01-example.md','[packet](../fixtures/claim-packet.md#e01) templates/evidence-packet.md [key](../instructor/ANSWER_KEY.md) [external](https://example.com/private.md) [private](../../state/transcript.txt)']],['fixtures/claim-packet.md'],known);
 assert.deepEqual(actual,[...known].sort());
});
test('routes rendered documents, slides and raw files correctly',()=>{
 assert.equal(pageFor('decks/01-demo.md'),'slides/01-demo.html');
 assert.equal(pageFor('fixtures/claim-packet.md'),'fixtures/claim-packet.html');
 assert.equal(pageFor('fixtures/budget.csv'),'fixtures/budget.csv');
});
test('separates instructor context and does not pretend recordings are protected',()=>{
 const videoUrl='https://labalicious-videos.jaredcluff.com/lab-guides-20261102/01/';
 const html=sessionBody({id:'01',videos:labVideos('[Watch]('+videoUrl+')','01'),title:'<unsafe>',guide:{goal:'Evidence',target:'Claims'},lab:'labs/01-lab.md',lesson:'lessons/01-demo.md',resources:['fixtures/test.md','instructor/ANSWER_KEY.md'],titles:{}});
 assert.ok(html.includes('&lt;unsafe>'));
 const students=html.split('<section id="students">')[1].split('<section id="teachers">')[0];
 assert.ok(students.includes('href="'+videoUrl+'"'));
 assert.ok(!students.includes('instructor/ANSWER_KEY'));
 assert.ok(html.includes('No protected replay is linked here yet'));
 assert.ok(!html.includes('videos.labalicious.com'));
 assert.ok(html.includes('Use fictional data only'));
 assert.ok(!html.includes('Slide downloads:'));
});

test('uses the guide release from the matching lab handout',()=>{
 const url='https://labalicious-videos.jaredcluff.com/lab-guides-20261102/04/';
 const handout='[Lab 04]('+url+')';
 assert.deepEqual(labVideos(handout,'04'),[{url,label:'Watch the lab guide'}]);
 assert.throws(()=>labVideos(handout,'05'),/mismatched/);
 assert.throws(()=>labVideos('','04'),/Missing/);
});

test('paired lab videos appear in viewing order and must both belong to the lab',()=>{
 const base='https://labalicious-videos.jaredcluff.com/lab-videos-20261214/';
 const intro=base+'04-intro/',walk=base+'04-walkthrough/';
 const link=url=>'[Watch]('+url+')';
 const videos=labVideos(link(walk)+' '+link(intro),'04');
 assert.deepEqual(videos,[{url:intro,label:'Before you start'},{url:walk,label:'Step by step'}]);
 assert.throws(()=>labVideos(link(intro),'04'),/both/);
 assert.throws(()=>labVideos(link(intro)+link(intro),'04'),/both/);
 assert.throws(()=>labVideos(link(intro)+link(walk.replace('04-','05-')),'04'),/mismatched/);
 const html=sessionBody({id:'04',title:'Test plans',guide:{goal:'Evidence',target:'Checks'},lab:'labs/04-example.md',videos,lesson:'lessons/04-example.md',resources:[],titles:{}});
 assert.ok(html.includes('href="'+intro+'">Before you start</a>'));
 assert.ok(html.includes('href="'+walk+'">Step by step</a>'));
});
