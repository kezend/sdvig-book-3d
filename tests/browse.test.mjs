import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {planRows,parseHash,hashFor} from '../src/routes.mjs';
import {backOf,leafNumber,lightTable,ringDelta,spreadSequence} from '../src/direction.mjs';
import {pdfLayout} from '../src/pdf-layout.mjs';
import {browsePose} from '../src/browse.mjs';
import {scatter} from '../src/scatter.js';

const keys=['fan','ring'];
const rows=planRows(125),reverse=Array.from({length:126},(_,n)=>backOf(n,125,false));
const light={key:0xffffff,edge:0xffeaaa,loc:[-3,2,3]};
function setup(){
 const field=scatter(rows,rows.flat().map(n=>({n})),{reverse});
 const render=(desk,aspect=16/9)=>{
  field.update({expanded:1,clock:0,weights:[1,0,0],page:98,rx:0,ry:0,desk,flex:.7},aspect,.72,light,1);
  field.group.updateMatrixWorld(true)
 };
 return {field,render,sheets:field.group.children.slice(0,125)}
}

test('selecting either half targets a single step, including an inserted solo in a mixed PDF',()=>{
 const s=spreadSequence(rows),d=lightTable(true);
 d.enter('fan',105,125,s);
 assert.equal(d.selected,104);
 assert.equal(d.index,53);
 assert.equal(d.count,63);
 assert.equal(s.pages[105].label,'104–105');
 assert.deepEqual(s.rows[d.index],[106,107]);
 assert.equal(s.pages[1].side,0);
 const pdf=pdfLayout([false,true,false,true,true,false]);
 const mixed=spreadSequence(planRows(pdf.total,false,pdf));
 d.enter('ring',6,pdf.total,mixed);
 assert.equal(d.index,4);
 assert.equal(d.selected,5);
 assert.equal(mixed.pages[5].label,'5–6');
 d.select(4);
 assert.equal(d.index,3);
 assert.equal(mixed.pages[4].side,0)
});

test('both pages share a hinge, focus and fold at every spread and both ends of the orbit',()=>{
 const {field,render,sheets}=setup(),d=lightTable(true),sequence=spreadSequence(rows);
 const edge=(sheet,x,y)=>{
  const k=sheet.material.uniforms.curl.value;
  return new T.Vector3(Math.sin(x*k)/k,y,(1-Math.cos(k))/k).applyMatrix4(sheet.matrixWorld)
 };
 for(const key of keys){
  d.enter(key,1,125,sequence);
  for(const [l,r] of rows.slice(1)){
   d.select(r);
   for(const zoom of [false,true]){
    d.close=zoom?l:0;d.flip();d.step(0);
    render(d,l%4?390/844:16/9);
    const left=sheets[l-1],right=sheets[r-1];
    assert.equal(d.selected,l);assert.equal(left.scale.x,right.scale.x);
    assert.equal(left.material.uniforms.ink.value.image.n,l);
    assert.equal(right.material.uniforms.ink.value.image.n,r);
    for(const y of [-1.4,0,1.4]){
     assert.ok(edge(left,1,y).distanceTo(edge(right,-1,y))<.002*left.scale.x)
    }
    assert.ok(left.position.x<0&&right.position.x>0)
   }
  }
 }
 field.dispose()
});

test('the fan stops at either end and the orbit loops both ways',()=>{
 for(const size of [1,2,3,16,125,198]){
  assert.equal(leafNumber(0,size),1);
  assert.equal(leafNumber(size+1,size),size);
  assert.equal(leafNumber(size+1,size,true),1);
  assert.equal(leafNumber(0,size,true),size);
  assert.equal(leafNumber(-2*size,size,true),size);
  assert.ok(Math.abs(ringDelta(1-size,size))<=1);
  for(const angle of keys){
   const url=hashFor({mode:'orbit',page:size,angle,look:5},size);
   const p=parseHash(url,size);
   assert.equal(p.page,size);assert.equal(p.angle,angle);assert.equal(p.look,5)
  }
 }
});

test('one slot at the seam of the orbit takes one step, not a full rotation',()=>{
 const d=lightTable();d.enter('ring',125,125);d.step(1500);
 d.select(1);d.step(32);
 assert.ok(d.ringAt>125&&d.ringAt<126);
 for(let i=0;i<80;i++)d.step(20);
 assert.equal(d.ringAt,126);
 d.select(125);d.step(25);
 assert.ok(d.ringAt>125&&d.ringAt<126)
});

test('all 125 pages occupy the front in turn with no change to the order of the book',()=>{
 const {field,render,sheets}=setup(),d=lightTable(true);
 const eye=new T.Vector3(0,0,36),p=new T.Vector3();
 for(const key of keys){
  d.enter(key,1,125);
  for(let n=1;n<=125;n++){
   d.select(n);d.step(0);render(d,n%2?390/844:16/9);
   const s=sheets[n-1];
   assert.ok(Math.abs(s.position.x)<1e-6);
   const ray=new T.Raycaster(eye,p.subVectors(s.position,eye).normalize());
   assert.equal(field.pick(ray).page,n);
   if(n%7===0){
    d.flip();d.step(0);render(d,n%2?390/844:16/9);
    assert.equal(field.pick(ray).facing,reverse[n]);d.flip()
   }
  }
  d.leave()
 }
 assert.deepEqual(sheets.map(s=>s.material.uniforms.ink.value.image.n),rows.flat());
 field.dispose()
});

test('dragging a print up controls focus continuously and cancelling puts it back',()=>{
 const d=lightTable(true);d.enter('fan',77,125);
 for(const q of [.05,.25,.5,.75,1,0]){
  d.preview=q;d.step(10);
  assert.equal(d.leaf(77).focus,q)
 }
 d.leave();d.step(20);
 assert.equal(d.preview,null);assert.equal(d.leaf(77).focus,0)
});

test('visiting the fan and orbit preserves the table offset, page and reverse print',()=>{
 const d=lightTable(true),{field,render,sheets}=setup();
 d.enter('table',116,125);
 d.leaf(116).dx=2.1;d.leaf(116).dy=-1.24;d.flip();d.step(0);render(d);
 const original=sheets[115].matrixWorld.clone();
 for(const key of [...keys,'table']){
  d.leave();d.enter(key,1,125);d.step(0);render(d);
  assert.equal(d.selected,116);
  assert.equal(d.leaf(116).back,true);
  assert.equal(sheets[115].material.uniforms.verso.value.image.n,115)
 }
 assert.deepEqual(sheets[115].matrixWorld.elements,original.elements);
 field.dispose()
});

test('both layouts handle a solo import, fractional motion and extreme slider settings',()=>{
 const d=lightTable(true);
 for(const count of [1,2,3,125])for(const layout of keys){
  d.reset();d.enter(layout,1,count);
  for(const value of [0,.5,1]){
   d.aperture=d.incline=value;d.scrubbing=1.2;d.step(0);
   for(const ratio of [.38,1,2.4])for(let n=1;n<=count;n++){
    const pose=browsePose({},d,n,count,ratio,.68);
    assert.ok(Object.values(pose).every(Number.isFinite));
    assert.ok(pose.scale>0)
   }
  }
 }
});
