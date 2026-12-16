import {readFileSync,writeFileSync,cpSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const source=process.argv[2]||'../sdvig-studio/studio/public/reader';
const read=name=>readFileSync(join(source,name));
const edition='c4e4b05e3f84';
for(let i=1;i<=127;i++)assert.ok(existsSync(join(source,'demo',edition,String(i).padStart(3,'0')+'.webp')));
for(const file of ['book.bin','zip.js','Onest-Medium.ttf','Onest-Regular.ttf'])
 assert.ok(read('viewer/'+file).equals(readFileSync('viewer/'+file)),file);
for(const file of ['linen.jpg','pulp.jpg',...[0,1,2,3].flatMap(i=>['surface'+i+'.webp','flux'+i+'.webp'])])
 assert.ok(read('art/'+file).equals(readFileSync('art/'+file)),file);
let html=read('index.html').toString().replace(/[ \t]+$/gm,'')
 .replace('<html lang="ru">','<html lang="ru" data-edition="sdvig">')
 .replace('Сдвиг — книга в 3D','Сдвиг — Марина Устиновская')
 .replace('Интерактивная книга в 3D с просмотром разворотов и живым перелистыванием.', 'Генеративный дизайн как проектирование пространства возможностей. Интерактивная книга Марины Устиновской. 127 страниц, открытый переплёт и раскрытие на 180°.')
 .replace(/<script data-public-reader>[\s\S]*?<\/script>/,'')
 .replace('id="curve" type="range" value="12"','id="curve" type="range" value="0"');
for(const src of ['space.js','hands.js','navigation.css']){
 const bytes=read('viewer/'+src);
 const version=createHash('sha256').update(bytes).digest('hex').slice(0,12);
 const out='viewer/edition-'+src;
 writeFileSync(out,bytes);
 const old=new RegExp('viewer/'+src.replace('.','\\.')+'\\?v=[^"]+');
 assert.match(html,old);
 html=html.replace(old,out+'?v='+version)
}
cpSync(join(source,'demo',edition),join('demo',edition),{recursive:true});
assert.ok(!/chatgpt\.site|https?:\/\/[^" ]*\/api/.test(html));
writeFileSync('index.html',html);
console.log('Published build · '+edition+' · cover + 63 spreads');
