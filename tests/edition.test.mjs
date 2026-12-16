import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=name=>readFileSync(new URL('../'+name,import.meta.url));

test('public book opens without an account, a redirect or a nested website',()=>{
 const html=read('index.html').toString();
 assert.match(html,/data-edition="sdvig"/);
 assert.match(html,/id="curve" type="range" value="0"/);
 assert.doesNotMatch(html,/chatgpt\.site|<iframe|http-equiv="refresh"/i);
 for(const [_,file,hash] of html.matchAll(/(viewer\/edition-[\w.]+)\?v=([0-9a-f]{12})/g)){
   assert.equal(createHash('sha256').update(read(file)).digest('hex').slice(0,12),hash);
 }
 assert.ok(read('viewer/edition-space.js').toString().includes('c4e4b05e3f84'));
});

test('the main edition has 127 complete prints and eight thumbnail sheets',()=>{
 const check=(name,x,y)=>{
  const webp=read('demo/c4e4b05e3f84/'+name+'.webp');
  assert.equal(webp.toString('ascii',8,16),'WEBPVP8 ');
  assert.equal(webp.readUInt16LE(26)&16383,x);
  assert.equal(webp.readUInt16LE(28)&16383,y)
 };
 for(let i=1;i<=127;i++)check(String(i).padStart(3,'0'),1600,2240);
 for(let i=0;i<8;i++)check('sheet-'+i,1200,1680)
});
