import * as T from 'three';
import {makeBook,makeBinding} from './book.js';
export const looks=[
 {name:'Луч',base:0x44444a,key:0xffeed8,loc:[-3.9,1.39,3.91],power:2.12,sky:0xdbebff,fill:1.06,edge:0x8bb5ff,rim:.80,bg:0x10141d,yaw:.37,tilt:.63},
 {name:'Лён',base:0xc4ac8d,key:0xffefde,loc:[-3.4,2.13,3.1],power:1.76,sky:0xfffaff,fill:1.32,edge:0xe1ebff,rim:.84,bg:0x73614b,yaw:-.27,tilt:.83},
 {name:'Кобальт',base:0x193b9d,key:0xd7e7ff,loc:[2.3,-2.48,3.82],power:2.32,sky:0xa0bbff,fill:1.03,edge:0x477bff,rim:1.56,bg:0x060e32,yaw:.23,tilt:.77},
 {name:'Киноварь',base:0xd32e19,key:0xffdfce,loc:[-3.46,1.18,2.55],power:2.18,sky:0xffe3d9,fill:1.05,edge:0xff411c,rim:1.34,bg:0x440e05,yaw:-.18,tilt:.46}
];

export function studio(el,model,invalidate=()=>{}){
 const renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',alpha:false});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
 renderer.outputColorSpace=T.SRGBColorSpace;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(25,1,.05,120);
 const book=makeBook(model);
 scene.add(book.group);
 const hemi=new T.HemisphereLight(0xffffff,0xb0a294,1);
 hemi.position.set(0,0,10);
 const key=new T.DirectionalLight(),rim=new T.DirectionalLight();
 key.castShadow=true;
 key.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048);
 Object.assign(key.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20});
 key.shadow.camera.updateProjectionMatrix();
 key.shadow.bias=-.000065;key.shadow.normalBias=.00115;
 rim.position.set(1.3,3.9,1.58);
 scene.add(hemi,key,rim);
 const noise=document.createElement('canvas');noise.width=noise.height=512;
 const ctx=noise.getContext('2d');ctx.fillStyle='#eee';ctx.fillRect(0,0,512,512);
 let seed=445;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(const n of [8,28,100,512]){
  const a=document.createElement('canvas');a.width=a.height=n;
  const ac=a.getContext('2d'),im=ac.createImageData(n,n);
  for(let k=0;k<n*n;k++) {
   const y=255*rand();im.data.set([y,y,y,255],4*k)
  }
  ac.putImageData(im,0,0);ctx.globalAlpha=n===512?.145:.058;
  ctx.drawImage(a,0,0,512,512)
 }
 const grain=new T.CanvasTexture(noise);
 grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping;grain.repeat.set(54,54);grain.anisotropy=4;
 const floor=new T.Mesh(new T.PlaneGeometry(110,110),new T.MeshStandardMaterial({roughness:.92,map:grain,bumpMap:grain,bumpScale:.0035}));
 floor.position.z=-.003;floor.receiveShadow=true;scene.add(floor);
 const cut=makeBinding(model);
 cut.group.visible=false;scene.add(cut.group);
 // One pair of Cycles light maps per set, projected in scene coordinates.
 // The ground maps contain no book or shadows cast by the book.
 const maps=[],ref={value:new T.Vector3(1,1,1)},lift={value:0},binding={value:0},sun={value:new T.Vector2()},gain={value:1};
 const surf={value:null},flux={value:null},backdrop={value:new T.Color()},travel={value:0};
 for(const [name,slots] of [['surface',surf],['flux',flux]]){
  for(let i=0;i<4;i++){
   const im=new Image(),tex=new T.Texture(im);
   im.src=model.maps[name][i];
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
   im.decode().then(()=>{tex.needsUpdate=true;invalidate()}).catch(()=>{});
   if(!maps[i])maps[i]={};
   maps[i][name]=tex
  }
 }
 // Identical height fields to the Blender shaders. Texture follows UVs
 // when a sheet bends. Trilinear minification prevents sparkling in motion.
 const fibre={},flaxAmount={value:0};
 for(const name of ['linen','pulp']){
   const im=new Image(),tex=new T.Texture(im);
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=6;
   im.src=model.surface3[name];
   im.decode().then(()=>{tex.needsUpdate=true;invalidate()}).catch(()=>{});
   fibre[name]=tex
 }
 const paperBump=fibre.pulp.clone();paperBump.repeat.set(4.18,5.852);
 if(fibre.pulp.image.complete)paperBump.needsUpdate=true;
 else fibre.pulp.image.decode().then(()=>{paperBump.needsUpdate=true;invalidate()}).catch(()=>{});
 const patch=(obj,ground=false)=>{
  const mat=obj.material;
  const paper=!!mat.userData.paper;
  const hasBack=!!mat.userData.back;
  const yarn=obj.name==='Нить';
  const cloth=obj.name==='Полотно';
  const cap=obj.name==='Титул • обложка'||obj.name==='Печать';
  const moving=obj.name.includes('Перелистывание');
  if(paper||cap){mat.bumpMap=paperBump;mat.bumpScale=.0012}
  const target=ground?'ground':yarn?'cotton':cloth?'case':paper?(hasBack?(moving?'turn':'leaf'):'under'):cap?'cover':'board';
  mat.customProgramCacheKey=()=>target;
  if(hasBack)mat.userData.show={value:0};
  mat.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,{floorTex:surf,lightTex:flux,surfaceTex:{value:(ground||cloth)?fibre.linen:fibre.pulp}, flax:flaxAmount,flatRef:ref,layerRise:lift,caseMode:binding,raySlope:sun,brightness:gain,outerColor:backdrop,turnLight:travel});
   if(hasBack){sh.uniforms.reversePrint=mat.userData.back;sh.uniforms.reverseAmount=mat.userData.show}
   sh.vertexShader='varying vec3 worldSheet;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nworldSheet=(modelMatrix*vec4(transformed,1.)).xyz;');
   sh.fragmentShader=[
    'uniform sampler2D floorTex,lightTex,surfaceTex; uniform float flax;',
    'uniform vec3 flatRef,outerColor;',
    'uniform vec2 raySlope;',
    'uniform float layerRise,caseMode,brightness,turnLight;',
    'varying vec3 worldSheet;',
    hasBack?'uniform sampler2D reversePrint; uniform float reverseAmount;':'',
    'float fineFibre(vec2 uv){vec3 h=fract(uv.xyx*vec3(.1031,.1030,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}'
   ].join('\n')+'\n'+sh.fragmentShader;
   if(hasBack)sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',[
     '#include <map_fragment>',
     '#ifdef USE_MAP',
     'vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y)).rgb;',
     'diffuseColor.rgb*=mix(vec3(1.),.12+.88*verso,reverseAmount);',
     '#endif'
    ].join('\n'));
   sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',[
    'vec2 coord=worldSheet.xy;',
    'vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));',
    'float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;',
    ...(ground?[
     'vec2 pageBounds=mix(vec2(2.008-.219*layerRise,1.43),vec2(.99,1.42),caseMode);',
     'vec2 b=abs(coord-vec2(.015*caseMode,0.))-pageBounds;',
     'float gap=length(max(b,vec2(0.)));',
     'float occ=(.48*exp(-gap*49.)+.26*exp(-gap*9.)+.11*exp(-gap*2.5))*(1.-.91*layerRise*smoothstep(.05,1.85,abs(coord.x)));',
     'vec2 uvSet=coord/10.6+.5;',
     'vec3 stone=texture2D(floorTex,clamp(uvSet,.001,.999)).rgb;',
     'float border=smoothstep(.31,.52,max(abs(uvSet.x-.5),abs(uvSet.y-.5)));',
     'stone=mix(stone,outerColor,border);',
     'outgoingLight=regular*stone*(1.-occ)*(1.17+tooth*.046)*brightness*(1.+flax*.91*(texture2D(surfaceTex,coord*1.13).r-.53));'
    ]:[
     'vec2 projection=coord-(worldSheet.z-.123)*raySlope;',
     'vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;',
     'outgoingLight=regular*mix(incoming,vec3(.84),.052)*brightness;',
     ...(paper||cap?[
      'float edgeBand=smoothstep(.001,.075,fwidth(coord.x)*100.);',
      '#ifdef USE_BUMPMAP',
      'float micro=texture2D(surfaceTex,vBumpMapUv).r-.55;',
      'outgoingLight*=1.+(micro*.31+tooth*.021)*(1.-.24*edgeBand);',
      '#endif',
      moving?'outgoingLight+=.096*turnLight*diffuseColor.rgb*incoming*brightness;':''
     ]:[]),
     ...(!cloth&&!yarn&&!paper&&!cap?['vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);outgoingLight*=.727+.50*texture2D(surfaceTex,sideUV*1.4).r;']:[]),
     ...(yarn?['outgoingLight*=vec3(1.21,.91,.81)*(1.+.27*tooth);']:[]),
     ...(cloth?['float weave=texture2D(surfaceTex,(worldSheet.xy+worldSheet.zz)*1.6).r;outgoingLight*=.62+.87*weave;']:[])
    ]),
    '#include <opaque_fragment>'
   ].join('\n'))
  }
 };
 patch(floor,true);
 for(const parent of [book.group,cut.group])parent.traverse(o=>{if(o.isMesh)patch(o)});

 const ray=new T.Raycaster();
 el.appendChild(renderer.domElement);
 const api={
  maxAnisotropy:renderer.capabilities.getMaxAnisotropy(),
  resize(){
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(5200000/innerWidth/innerHeight)));
   renderer.setSize(innerWidth,innerHeight,false);
   camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
  },
  update(o){
   book.update(o);cut.cover(o.cover);lift.value=o.binding?0:o.open;
   travel.value=o.turn==null?0:Math.sin(Math.PI*o.turn);
   for(const obj of book.group.children){
    const m=obj.material?.userData;
    if(m?.show)m.show.value=m.back.value ? (obj.name.includes('Перелистывание')?.028+.085*travel.value:.026) : 0
   }
  },
  light(i,exposure){
   const s=looks[i];
   gain.value=exposure;flaxAmount.value=i===1?1:0;
   const mat=floor.material;
   mat.bumpMap=i===1?fibre.linen:grain;
   if(i===1)mat.bumpMap.repeat.set(124.3,124.3);
   mat.bumpScale=i===1?.0042:.0035;
   mat.needsUpdate=true;
   surf.value=maps[i].surface;flux.value=maps[i].flux;
   sun.value.set(s.loc[0]/s.loc[2],s.loc[1]/s.loc[2]);
   backdrop.value.set(s.bg);
   key.shadow.radius=[1.55,3.22,2.45,2.5][i];
   hemi.color.set(s.sky);hemi.groundColor.set(s.base).lerp(new T.Color(0xe3d6cc),.45);hemi.intensity=s.fill;
   key.color.set(s.key);key.position.set(...s.loc);key.intensity=s.power;
   rim.color.set(s.edge);rim.intensity=s.rim;
   const norm=new T.Color(s.key).multiplyScalar(s.power*key.position.z/key.position.length());
   norm.add(new T.Color(s.sky).multiplyScalar(s.fill));
   norm.add(new T.Color(s.edge).multiplyScalar(s.rim*rim.position.z/rim.position.length()));
   ref.value.set(norm.r/Math.PI,norm.g/Math.PI,norm.b/Math.PI);
   floor.material.color.set(0xffffff);
   scene.background=new T.Color(s.bg);
  },
  hit(x,y){
   ray.setFromCamera(new T.Vector2(2*x/innerWidth-1,1-2*y/innerHeight),camera);return book.hit(ray)
  },
  render(o){
   const {yaw,tilt,zoom,panX,panY,orbit,open,spine,view}=o;
   book.group.visible=!spine;cut.group.visible=!!spine;binding.value=spine?1:0;
   const narrow=innerWidth<=860&&innerHeight>590;
   const fill=Math.max(.47,Math.min(.82,1-(narrow?251:156)/innerHeight));
   const focus=spine?view.seam:0,top=spine?view.top:0;
   const baseHeight=Math.max((2.29+.76*top)/fill,(3.98-1.62*top)/camera.aspect);
   const size=spine?T.MathUtils.lerp(baseHeight,Math.max(.76/fill,1.34/camera.aspect),focus):Math.max((orbit?4.95:4.01)/fill,(orbit?5.5:4.9)/camera.aspect);
   const d=size/(2*Math.tan(camera.fov*Math.PI/360));
   const a=Math.sin(yaw),b=Math.cos(yaw),c=Math.cos(tilt),s=Math.sin(tilt);
   const target=spine?new T.Vector3(-.061-.931*focus,-.048-.487*focus,.087):new T.Vector3(0,-.061+.123*travel.value,.12+.47*open+.405*travel.value);
   // Keep the lifted corner in the frame without changing the user's zoom.
   const dist=d*(1.+(spine?0:travel.value*(.054+.057*s)));
   camera.up.set(-a*c,b*c,s);
   camera.position.set(a*s*dist,-b*s*dist,c*dist).add(target);
   camera.lookAt(target);
   camera.zoom=zoom;camera.setViewOffset(innerWidth,innerHeight,-panX,-panY,innerWidth,innerHeight);
   camera.updateProjectionMatrix();
   floor.visible=!orbit;
   renderer.render(scene,camera);
  }
 };
 api.resize();return api
}
