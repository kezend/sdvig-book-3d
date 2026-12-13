import {CanvasTexture} from 'three';
import block from 'three/src/renderers/shaders/ShaderChunk/shadowmap_pars_fragment.glsl.js';

// Orthographic key with a finite source. Estimate the blocker distance first,
// then integrate visibility over a disk whose radius grows with separation.
export function areaShadow(compact){

 const start=block.indexOf('#if defined( SHADOWMAP_TYPE_PCF )');
 const end=block.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )',start);
 if(start<0||end<0)return block;
 const taps=compact?12:22;
 return block.slice(0,start)+`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 uv=shadowCoord.xy,texel=1./shadowMapSize;
  float z=shadowCoord.z;
  mat2 spin=mat2(-.73736888,.67549029,-.67549029,-.73736888);
  vec2 disk=vec2(.173,.985);
  float totalGap=0.,blockers=0.;
  // 19.95 world units of depth over a 7.3-unit wide orthographic image.
  for(int i=0;i<7;i++){
   vec2 delta=disk*texel*(.75+float(i)*1.28);
   float dz=z-unpackRGBAToDepth(texture2D(shadowMap,uv+delta));
   float blocked=step(.00034+length(delta)*.38,dz);
   blockers+=blocked;totalGap+=blocked*dz;
   disk=spin*disk;
  }
  float separation=totalGap/max(1.,blockers);
  float radius=clamp(.88+shadowRadius*separation*.112*shadowMapSize.x,.88,.019*shadowMapSize.x);
  // A fixed, fine rotation avoids concentric bands without temporal shimmer.
  float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.0058388))));
  disk=vec2(cos(angle),sin(angle));
  shadow=0.;
  for(int i=0;i<${taps};i++){
   vec2 delta=disk*texel*radius*sqrt((float(i)+.5)/${taps}.);
   shadow+=texture2DCompare(shadowMap,uv+delta,z-length(delta)*.29);
   disk=spin*disk;
  }
  shadow/=${taps}.;
 `+block.slice(end);
}

// The nearest point on the suspended sheet occludes the diffuse sky as well
// as the key light. Sample along the height of the page to follow its twist.
export const leafShadow=`
 uniform vec2 paperTrace[21];
 vec2 tracePoint(int i, float y){
   vec2 b=paperTrace[i+7];
   return mix(b,y<0.?paperTrace[i]:paperTrace[i+14],min(abs(y)/1.4,1.));
 }
 float sheetOcclusion(vec3 p){
   vec2 from=tracePoint(0,p.y);
   float minD=10.;
   for(int i=1;i<7;i++){
     vec2 to=tracePoint(i,p.y);
     vec2 v=to-from, q=p.xz-from;
     vec2 nearPt=from+v*clamp(dot(q,v)/max(dot(v,v),.000001),0.,1.);
     vec2 sep=p.xz-nearPt;
     minD=min(minD,dot(sep,sep));from=to;
   }
   return exp(-6.5*sqrt(minD));
 }
`;

// Weave the thread's actual curves into an occlusion atlas in the YZ plane.
export function stitchOcclusion(model){
 const c=document.createElement('canvas');c.width=2048;c.height=160;
 const a=c.getContext('2d');a.fillStyle='#fff';a.fillRect(0,0,c.width,c.height);
 a.lineCap=a.lineJoin='round';
 for(const [width,opacity] of [[7,.055],[4,.09],[2.5,.16],[1.45,.23]]){
  for(const yarn of model.threadpaths.closed){
   a.beginPath();a.strokeStyle='rgba(0,0,0,'+opacity+')';a.lineWidth=width*yarn.r*1024;
   yarn.pts.forEach(([,y,z],i)=>a[i?'lineTo':'moveTo']((y+1.4)/2.8*c.width,(1-z/.18)*c.height));
   a.stroke();
  }
 }
 const tex=new CanvasTexture(c);tex.anisotropy=4;return tex
}
