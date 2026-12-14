import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {planRows} from '../src/routes.mjs';

test('the cover and 62 complete spreads use a single revision at both resolutions',()=>{
 const read=path=>readFileSync(new URL('../'+path,import.meta.url));
 const html=read('index.html').toString();
 const paths=JSON.parse(html.match(/<script id="prints" type="application\/json">(.*?)<\/script>/)[1]);
 const order=planRows(125);
 assert.deepEqual(order[0],[1]);
 assert.deepEqual(order.at(-1),[124,125]);
 const digest=createHash('sha256');
 for(const [folder,w,h] of [['pages',1800,2520],['small',300,420]]){
  for(const n of order.flat()){
   const file=folder+'/'+String(n).padStart(3,'0')+'.webp';
   const bytes=read(file);
   assert.equal(bytes.toString('ascii',8,16),'WEBPVP8 ',file);
   assert.equal(bytes.readUInt16LE(26)&0x3fff,w,file);
   assert.equal(bytes.readUInt16LE(28)&0x3fff,h,file);
   digest.update(bytes);
  }
 }
 const tag=digest.digest('hex').slice(0,12);
 assert.deepEqual(paths,order.flat().map(n=>'pages/'+String(n).padStart(3,'0')+'.webp?v='+tag));
});
