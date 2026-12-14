import {planRows} from './routes.mjs';
import {sourceLayer} from './pdf-layout.mjs';

// Load lightweight prints only. The full-size book cache is independent
// so gathering the sheets never evicts the reader's current spread.
export async function proofSet({pages,total,source,split,fit,current,progress}){
 const rows=planRows(total,false,split),images=new Array(total);
 let done=0,next=0;
 const width=Math.min(300,Math.max(64,Math.floor(Math.sqrt(11250000/total))));
 async function worker(){
  while(current()&&next<rows.length){
   const row=rows[next++];
   if(source){
    const {ix,pair}=sourceLayer(split,row[0]);
    const {canvas}=await source.render(ix,pair?width*2:width,{previewOnly:true});
    try{
     if(!current())return;
     for(const p of row)images[p-1]=fit(canvas,pair,sourceLayer(split,p).right,width)
    }finally{canvas.width=canvas.height=1}
   }else{
    for(const p of row){
     if(!current())return;
     const img=new Image();
     img.src=pages[p-1].replace('pages/','small/');
     try{await img.decode()}catch{img.src+='&retry=1';await img.decode()}
     images[p-1]=img
    }
   }
   if(current())progress(done+=row.length)
  }
 }
 await Promise.all(Array.from({length:source?1:6},worker));
 if(current())return {rows,images}
}
