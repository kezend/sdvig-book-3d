import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import * as T from 'three';
import {score,backOf,lightTable} from '../src/direction.mjs';
import {makeBook,makeBinding} from '../src/book.js';
import {planRows} from '../src/routes.mjs';
import {scatter} from '../src/scatter.js';

const model=JSON.parse(gunzipSync(readFileSync(new URL('../viewer/book.bin',import.meta.url))));
const light={key:0xffffff,edge:0xffeaaa,loc:[-3,2,3]};
function setup(){
 const rows=planRows(125),reverse=Array.from({length:126},(_,p)=>backOf(p,125,false));
 const field=scatter(rows,rows.flat().map(n=>({n})),{reverse});
 const render=(frame,aspect=16/9)=>{
  field.update({page:98,flex:.72,hinge:0,...frame},aspect,.96,light,1);
  field.group.updateMatrixWorld(true)
 };
 return {field,render,sheets:field.group.children.slice(0,125)}
}

test('the text block fits inside the original boards at every opening angle and folio extreme',()=>{
 const b=makeBook(model,true),caseMesh=makeBinding(model).group;
 const bounds=o=>new T.Box3().setFromObject(o,true);
 const title=bounds(caseMesh.getObjectByName('Печать'));
 for(const f of [0,.5,1])for(const open of [0,.57,1]){
  b.update({open,fraction:f,foldL:.98,upperL:true,foldR:.82,curve:1});
  const l=b.group.getObjectByName('Левая страница'),r=b.group.getObjectByName('Правая страница');
  const before=l.geometry.attributes.position.array.slice();
  b.shut(1);b.group.updateMatrixWorld(true);
  const a=bounds(l),c=bounds(r),cover=bounds(b.group.getObjectByName('Печать'));
  assert.ok(title.min.distanceTo(cover.min)<.00001&&title.max.distanceTo(cover.max)<.00001);
  assert.ok(a.max.z<.145&&a.min.z>c.max.z&&c.min.z>.031);
  assert.ok(a.max.x<1.01&&c.max.x<1.01);
  b.shut(.6);b.shut(.9);b.shut(0);
  assert.deepEqual(l.geometry.attributes.position.array,before)
 }
});

test('a long sequence of picks preserves the physical and raycast order of an overlapping stack',()=>{
 const {field,render,sheets}=setup(),desk=lightTable(true);
 desk.enter('table',1);desk.step(0);
 const frame={expanded:1,clock:0,weights:[1,0,0],rx:0,ry:0,desk};
 render(frame);
 const x=sheets[50].position.x,y=sheets[50].position.y,scale=sheets[0].scale.x;
 const ray=new T.Raycaster(new T.Vector3(x,y,36),new T.Vector3(0,0,-1));
 for(let k=0;k<200;k++){
  const n=1+(k*17)%125,a=desk.leaf(n);
  if(!a.order||k===0){
   a.dx=(x-sheets[n-1].position.x)/scale;a.dy=(y-sheets[n-1].position.y)/scale
  }
  desk.select(n);desk.select(n);desk.step(0);
  if(k%11===0||k===199){
   render(frame);
   const stacked=sheets.filter(s=>desk.marks.get(s.userData.page)?.order)
    .sort((a,b)=>a.renderOrder-b.renderOrder);
   for(let j=1;j<stacked.length;j++)assert.ok(stacked[j].position.z>stacked[j-1].position.z);
   assert.equal(field.pick(ray).page,n);
   assert.ok(desk.leaf(n).order<=125)
  }
 }
 field.dispose()
});

test('rapid arrows with an enlarged sheet keep a single print in focus',()=>{
 const d=lightTable();d.enter('glass',25);d.close=25;
 for(let i=0;i<180;i++){
  if(i>=40&&i<90&&i%3===0)d.select(i);
  d.step(16);
  assert.ok([...d.marks.values()].filter(a=>a.focus>.012).length<=1)
 }
 assert.equal(d.close,87);assert.equal(d.leaf(87).focus,1)
});

test('the helix and ribbon morph repeat exactly when scrubbed in either direction',()=>{
 const {field,render,sheets}=setup();
 function sample(t){
  render(score(t,99));
  return sheets.map(s=>s.matrixWorld.elements.slice())
 }
 for(const time of [21.9,22.3,27.5,28.2]){
  sample(19);
  const before=sample(time);
  sample(25.92);
  assert.deepEqual(sample(time),before)
 }
 field.dispose()
});

test('the selected print lands without a floating shadow or a neighbour crossing its centre',()=>{
 const {field,render,sheets}=setup();
 const ray=new T.Raycaster(),focus=new T.Vector3(),eye=new T.Vector3(0,0,36);
 for(const aspect of [390/844,1,16/9])for(const n of [1,48,99,125]){
  for(let i=0;i<54;i++){
   const f=score(34+i/25,n);
   render({...f,page:n-n%2},aspect);
   const picked=sheets[n-1];
   assert.ok(picked.visible);
   if(f.expanded<.94)assert.ok(field.group.children.slice(125,250).every(s=>!s.visible));
   focus.setFromMatrixPosition(picked.matrixWorld).sub(eye);
   ray.far=focus.length()-.01;ray.set(eye,focus.normalize());
   assert.equal(ray.intersectObjects(sheets,false).filter(h=>h.object.visible&&h.object!==picked).length,0)
  }
 }
 field.dispose()
});

test('the portrait release never changes the direction of rotation in a single frame',()=>{
 const {field,render,sheets}=setup();
 const last=sheets.map(()=>new T.Quaternion());
 for(let i=0;i<110;i++){
  const t=15+i/30;
  render({...score(t,11),page:10,hinge:.47/6},390/844);
  for(const [j,obj] of sheets.entries()){
   if(i&&obj.visible)assert.ok(last[j].angleTo(obj.quaternion)<Math.PI/6,'folio '+(j+1)+' at '+t);
   last[j].copy(obj.quaternion)
  }
 }
 field.dispose()
});
