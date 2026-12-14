import * as T from 'three';
import {ease,gridLayout} from './performance.mjs';
import {maskShader} from './atmosphere.js';

const {sin,cos,PI,max,min}=Math;
const mix=(a,b,t)=>a+(b-a)*t;
const V=T.Vector3;

// Integrate the bend along an arc. UV coordinates stay in the original
// print frame. Different parts of the leaf trail the sewn edge in flight.
const vertexShader=`
 uniform float curl, twist;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying float depth,face;
 void main(){
   paperUV=position.xy/vec2(2.,2.8)+.5;face=normal.z;
   float x=position.x,y=position.y;
   float k=curl+twist*y;
   float a=x*k;
   float dx=abs(k)<.0001?x:sin(a)/k;
   float dz=abs(k)<.0001?0.:(1.-cos(a))/k;
   vec3 tangent=vec3(cos(a),0.,sin(a));
   vec3 crossGrain=vec3(-twist*x*x*sin(a)/3.,1.,.5*twist*x*x);
   paperNormal=normalMatrix*cross(tangent,crossGrain);
   vec4 p=modelViewMatrix*vec4(dx,y,dz+position.z,1.);
   depth=-p.z;
   gl_Position=projectionMatrix*p;
 }`;
const fragmentShader=`
 ${maskShader}
 uniform sampler2D ink,verso,fibres;
 uniform float onTable,glass,hasBack,picked,focal,defocus;
 uniform vec3 lightDir, tint;
 uniform float gain, shade, mist;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying float depth,face;
 void main(){
   vec2 st=paperUV;
   vec3 n=normalize(paperNormal);
   bool back=face<-.5;
   if(back){st.x=1.-st.x;n=-n;}
   vec2 rev=vec2(1.-st.x,st.y);
   vec3 front=texture2D(ink,back?rev:st,1.55*defocus).rgb;
   vec3 behind=mix(vec3(.985),texture2D(verso,back?st:rev,1.55*defocus).rgb,hasBack);
   vec3 printRGB=back?behind:front;
   vec3 transmitted=back?front:behind;
   float pulp=texture2D(fibres,st*vec2(4.18,5.852)).r-.5;
   float inkLevel=1.-dot(printRGB,vec3(.21,.72,.07));
   printRGB*=1.+pulp*(.32-.12*inkLevel);
   printRGB*=mix(vec3(1.),transmitted,(.035+.31*glass*(1.-.67*focal))*(1.-.55*pulp));
   float key=max(dot(n,lightDir),0.);
   float rim=pow(1.-abs(n.z),3.);
   float falloff=1.-mist*smoothstep(23.,108.,depth);
   float glint=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),22.);
   vec3 diffuse=printRGB*(vec3(.31,.305,.296)+tint*.81*key);
   vec2 edge=min(st,1.-st)/max(fwidth(st),vec2(.0001));
   float cut=1.-smoothstep(.0,.72,min(edge.x,edge.y));
   vec3 colour=(diffuse+(.021*glint+.052*rim)*tint+cut*.13)*shade;
   colour=mix(colour,printRGB*(.92+.19*glass)+glint*(.024+.05*inkLevel),onTable);
   float line=1.-smoothstep(.75,1.8,min(edge.x,edge.y));
   colour=mix(colour,vec3(.96,.034,.012),line*picked);
   colour*=mix(1.,.092+.18*glass,defocus);
   if(abs(face)<.5)colour=vec3(.73,.7,.62);
   float sweep=exp(-pow(abs((gl_FragCoord.x/bufferSize.x-.5)*5.-beam),2.)*5.);
   colour*=mix(vec3(1.),vec3(1.13,.14,.12),rig.w*(1.-onTable));
   colour*=1.+rig.z*(1.-onTable)*(sweep*1.1-.64)+rig.y*(rim*.6-.13)*(1.-onTable);
   colour*=handShade((36.-depth)*.18);
   gl_FragColor=vec4(colour*gain*falloff*falloff,1.-glass*.29*(1.-.94*focal));
   #include <colorspace_fragment>
 }`;

// One continuous sewn line. Reuse its rings instead of allocating and
// uploading a new TubeGeometry and material on every animation frame.
function filament(count){
 const sides=6,steps=max(24,count*6);
 const points=Array.from({length:max(2,count)},()=>new V());
 const path=new T.CatmullRomCurve3(points,false,'catmullrom',.42);
 const g=new T.BufferGeometry(),indices=[];
 const p=new T.BufferAttribute(new Float32Array((steps+1)*sides*3),3).setUsage(T.DynamicDrawUsage);
 const colour=new T.BufferAttribute(new Float32Array(p.array.length),3);
 for(let i=0;i<=steps;i++)for(let j=0;j<sides;j++){
  const a=i*sides+j,b=i*sides+(j+1)%sides;
  const intensity=.74+.25*cos(j*2*PI/sides+i*.21);
  colour.setXYZ(a,intensity,.027*intensity,.006*intensity);
  if(i)indices.push(a-sides,b-sides,a,b-sides,b,a)
 }
 g.setAttribute('position',p);g.setAttribute('color',colour);g.setIndex(indices);
 const mesh=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}));
 mesh.name='Нить · разлёт';mesh.frustumCulled=false;
 const at=new V(),next=new V(),tangent=new V(),u=new V(),v=new V();
 function update(radius){
  mesh.visible=radius>.0001&&count>1;
  if(!mesh.visible)return;
  path.getPoint(0,at);u.set(0,0,1);
  for(let i=0;i<=steps;i++){
   path.getPoint(min(1,(i+1)/steps),next);
   if(i<steps)tangent.subVectors(next,at).normalize();
   if(Math.abs(tangent.dot(u))>.99)u.set(0,1,0);
   v.crossVectors(tangent,u).normalize();u.crossVectors(v,tangent);
   for(let j=0;j<sides;j++){
    const a=radius*cos(2*PI*j/sides),b=radius*sin(2*PI*j/sides);
    p.setXYZ(i*sides+j,at.x+a*u.x+b*v.x,at.y+a*u.y+b*v.y,at.z+a*u.z+b*v.z)
   }
   at.copy(next)
  }
  p.needsUpdate=true
 }
 return {mesh,points,update}
}

export function scatter(rows,images,{uniforms={},fibres=null,reverse=[]}={}){
 const group=new T.Group();group.name='Разлёт';
 const geo=new T.BoxGeometry(2,2.8,.005,24,16,1);
 const shadowGeo=new T.PlaneGeometry(2.56,3.36);
 const shadowMat=new T.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;void main(){vec2 q=abs(v-.5)*vec2(2.56,3.36)-vec2(.996,1.4);float d=max(q.x,q.y);gl_FragColor=vec4(0.,0.,0.,.37*(1.-smoothstep(-.097,.23,d)));}'});
 const onTable={value:0},glass={value:0};
 const lightDir={value:new V()},tint={value:new T.Color()},gain={value:1},mist={value:0};
 const prints=images.map(image=>{
  const ink=new T.Texture(image);
  ink.colorSpace=T.SRGBColorSpace;ink.anisotropy=4;ink.needsUpdate=true;
  return ink
 });
 const sheets=rows.flat().map(n=>{
  const ink=prints[n-1],verso=prints[reverse[n]-1];
  const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{
   ...uniforms,onTable,glass,verso:{value:verso||ink},hasBack:{value:+!!verso},fibres:{value:fibres},picked:{value:0},
   ink:{value:ink},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},lightDir,tint,gain,mist
  }});
  const sheet=new T.Mesh(geo,mat);
  sheet.name='Лист '+n;sheet.userData.page=n;
  group.add(sheet);return sheet
 });
 const shadows=sheets.map(()=>{const s=new T.Mesh(shadowGeo,shadowMat);s.visible=false;group.add(s);return s});
 const count=sheets.length,thread=filament(count);group.add(thread.mesh);
 const placed=new V(),hook=new V(),tmp=new T.Quaternion();
 const euler=new T.Euler(0,0,0,'ZYX');
 let grid,ratio,coverage,order;
 const rollTurns=new Float32Array(count).fill(NaN);
 function update(frame,aspect,fill,light,brightness){
  const {expanded,clock:t,travel=0,weights:[archive,tunnel,wave],page,rx,ry,flex}=frame;
  const pull=ease(expanded);
  const desk=frame.desk,d=(desk?.level||0)*archive;
  onTable.value=d*pull;glass.value=(desk?.glass||0)*onTable.value;
  if(aspect!==ratio||fill!==coverage){
   ratio=aspect;coverage=fill;grid=gridLayout(rows,aspect,fill);
   // Lace the grid edge-to-edge without drawing a diagonal across the text.
   order=grid.map((_,i)=>i).sort((a,b)=>grid[a].row-grid[b].row||
     (grid[a].row%2?b-a:a-b))
  }
  lightDir.value.fromArray(light.loc).normalize();
  tint.value.set(light.key).lerp(new T.Color(light.edge),.11);
  gain.value=brightness;mist.value=.91*tunnel;
  group.rotation.set(rx*pull,ry*pull,0,'YXZ');
  const portrait=aspect<.88;
  // Fit the whole envelope of the moving ribbon, not just its first pose.
  const fit=portrait?min(fill*.6,aspect*.88):min(1.36,fill*1.34,aspect*.536);
  const lane=min(1,aspect/.95);
  // Withdraw the camera from the helix first. Only then let nearby
  // sheets drift towards its optical axis. Keep the start at folio 1
  // regardless of the time the audience spent in the other formations.
  const approach=ease((min(tunnel,expanded)-.73)/.27);
  const passage=max(0,count-28)*.5*(1-cos(travel*.236))*approach;
  const hover=grid[(desk?.held||desk?.hover)-1];
  const raised=ease(desk?.marks.get(desk.selected)?.focus||0);
  for(let i=0;i<count;i++){
   const sheet=sheets[i],u=i/max(1,count-1),idx=i+1;
   const cell=grid[i],m=sheet.material.uniforms;
   const state=desk?.marks.get(idx),selected=desk?.selected===idx;
   const close=ease(state?.focus||0),height=state?.lift||0;
   const offsetX=cell.x+(state?.x||0)*cell.scale,offsetY=cell.y+(state?.y||0)*cell.scale;
   const breeze=hover&&!desk.close?Math.exp(-((hover.x-offsetX)**2+(hover.y-offsetY)**2)/(cell.scale**2*9)):0;
   const back=reverse[idx],shadow=shadows[i];
   m.ink.value=(selected&&frame.hd?.(idx))||prints[i];
   m.verso.value=(selected&&frame.hd?.(back))||prints[back-1]||prints[i];
   m.focal.value=onTable.value*close;
   m.defocus.value=onTable.value*raised*(1-close)*ease((expanded-.58)/.42);
   m.picked.value=selected&&!frame.t?onTable.value*(1-close):0;
   sheet.material.transparent=glass.value>.001;sheet.material.depthWrite=!sheet.material.transparent;
   const delay=.225*Math.abs(idx-page)/count+.032*(1+sin(i*4.716));
   const lift=ease((expanded-delay)/.705);
   sheet.visible=lift>.0002;
   const side=idx<=page?-1:1;
   const swish=sin(PI*lift);
   const phi=u*PI*2.35-t*.66-.91;
   const depth=cos(phi);
   const arch=.35*sin(t*.71+cell.x*.22+cell.row*.63);
   const orbit=i*.604+travel*.19;
   const clearance=(1-approach)*(1-ease((i-passage)/18));
   const radius=4.72+.38*sin(i*.158+t*.55)+clearance*3.1;
   const z=36-(12.4+(i-passage)*.765)*lane;
   // Freeze the branch of the angle during a morph so a rotating leaf
   // cannot suddenly flip through 180 degrees midway to the next shape.
   const roll=orbit-PI/2;
   if(tunnel===0||tunnel===1||Number.isNaN(rollTurns[i]))rollTurns[i]=Math.round(roll/(2*PI));
   // A travelling, twisted ribbon. Each page is a separate curved surface.
   const wx=(u-.5)*(portrait?17.1:20.1)+.72*sin(phi);
   const wy=3.10*sin(phi)+.59*sin(2*phi+.34);
   const wz=4.05*depth;
   const waveX=(portrait?-wy:wx)*fit,waveY=(portrait?wx:wy)*fit;
   const gx=cell.x,gy=cell.y+arch*.21;
   placed.set(
    gx*archive+radius*cos(orbit)*lane*tunnel+waveX*wave,
    gy*archive+radius*sin(orbit)*lane*tunnel+waveY*wave,
    (arch-cell.x**2*.008)*archive+(z-16*clearance)*tunnel+wz*wave
   );
   const size=archive*cell.scale+tunnel*lane*1.29+wave*fit*1.32;
   const ax=.07*sin(t+cell.row)*archive-.46*tunnel+(.33*sin(phi)-.14)*wave;
   const ay=-cell.x*.015*archive+.2*tunnel+(-1.04+.42*depth)*wave;
   const az=.012*sin(t+cell.x*.21)*archive+wave*((portrait?PI/2:0)+.72*depth+.18*cos(2*phi));
   // Use a single local revolution even on the last turn of the helix.
   tmp.setFromEuler(euler.set(ax,ay,az+(roll-2*PI*rollTurns[i])*tunnel));
   const flutter=sin(i*2.77+4.4*lift);
   sheet.position.set(
    mix(side,placed.x,lift)+swish*(side*1.7+1.3*flutter),
    placed.y*lift+swish*2.01*sin(i*.53+lift*3),
    mix(.084+.025*(1-Math.abs(page-idx)/count),placed.z,lift)+swish*(1.9+1.4*flutter)
   );
   sheet.scale.setScalar(mix(.984,size,lift));
   sheet.quaternion.setFromEuler(euler.set(0,-side*(frame.hinge||0),0)).slerp(tmp,lift);
   if(swish)sheet.rotateY(swish*(-side*.88+.65*flutter));
   m.curl.value=(.13*archive+.33*tunnel+.41*wave+.105*sin(i*.31+1.45*t))*lift+swish*side*.91*flex;
   m.twist.value=(.057+.09*wave)*sin(t*1.18+i*.28)*lift+swish*.28*flutter*flex;
   m.shade.value=mix(.66,1,lift)*(.97-.19*wave*(1-depth)-.042*cos(i*.84));
   const tableMix=d*lift;
   shadow.visible=tableMix>.95;
   sheet.renderOrder=tableMix>.8?2+(state?.order||0)+(close>.05?1000000:0):0;
   if(tableMix>0){
    const level=height*.58+breeze*.121,spin=ease(state?.turn||0);
    const high=sin(spin*PI);
    const dz=.012+cell.scale*(level+1.15*high+.003*Math.min(36,state?.order||0));
    const top=11.4*close;
    placed.set(mix(offsetX,0,close),mix(offsetY,0,close),dz+top);
    sheet.position.lerp(placed,tableMix);
    const scale=mix(cell.scale,min(15.96*fill*.918/2.8,15.96*aspect*.84/2)*(1-top/36),close);
    sheet.scale.setScalar(mix(sheet.scale.x,scale,tableMix));
    tmp.setFromEuler(euler.set((-.12*level-.023*breeze)*(1-close),PI*spin+.08*height*(1-close),.016*sin(i*3.1)*(height+breeze)*(1-close)));
    sheet.quaternion.slerp(tmp,tableMix);
    m.curl.value=mix(m.curl.value,(.025+.015*cos(i*7)+level*.24+high*.34)*(1-.68*close),tableMix);
    m.twist.value=mix(m.twist.value,(.019+.061*breeze)*sin(i*.28)*(1-close),tableMix);
    shadow.scale.set(scale*(1+.11*level),scale*(1+.09*level),1);
    shadow.position.set(placed.x+scale*(.048+.21*level),placed.y-scale*(.068+.26*level),-.04);
    shadow.renderOrder=1
   }
   if(frame.anchor===idx){
    // Let the chosen folio travel down the centre of the frame while
    // the surrounding folios return to the two sides of the binding.
    const move=ease((1-expanded)/.29),landing=ease((expanded-.145)/.47);
    const hinge=frame.hinge||0;
    const face=state?.back?PI:0;
    sheet.position.lerp(placed.set(side*(1-.59*landing),0,.14+hinge+4.9*landing),move);
    sheet.scale.setScalar(mix(sheet.scale.x,.984+landing*(min(1.86,aspect*3.1)-.984),move));
    tmp.setFromEuler(euler.set(-.12*landing,face-side*(hinge+.13*landing),0));
    sheet.quaternion.slerp(tmp,move);
    sheet.renderOrder=1000001;
    m.curl.value=mix(m.curl.value,.086*landing,move);
    m.twist.value*=1-move;
    m.shade.value=mix(m.shade.value,1,move);
    sheet.visible=expanded>.136;
    if(back&&state?.back&&back!==idx)m.verso.value=frame.hd?.(back)||prints[back-1]
   }
   // Thread the bottom edge of each leaf. In the archive the thread
   // reverses direction on alternate rows and lies in the negative space.
   hook.set(0,-1.43,.04).applyQuaternion(sheet.quaternion).multiplyScalar(sheet.scale.x).add(sheet.position);
   const knot=thread.points[i];
   knot.set(0,-.55+1.1*u,.108);
   if(archive){
    const c=grid[order[i]],prev=grid[order[i-1]],next=grid[order[i+1]];
    const dir=c.row%2?-1:1;
    const tip=prev?.row!==c.row?-1:next?.row!==c.row?1:0;
    const x=c.x+dir*tip*c.scale*1.34;
    const drift=.35*sin(t*.71+x*.22+c.row*.63);
    hook.lerp(placed.set(x,c.y-1.76*c.scale+drift*.21,drift-x*x*.008),archive)
   }
   knot.lerp(hook,ease(expanded))
  }
  thread.update((.023*wave+.018*tunnel+.021*archive)*ease(expanded*3)*(1-d))
 }
 function pick(ray){
  if(!grid)return null;
  const hits=ray.intersectObjects(sheets,false).filter(h=>h.object.visible);
  const hit=hits.sort((a,b)=>b.object.renderOrder-a.object.renderOrder||a.distance-b.distance)[0];
  return hit?{page:hit.object.userData.page,scale:grid[0].scale}:null
 }
 function dispose(){
  for(const t of prints)t.dispose();
  for(const s of sheets)s.material.dispose();
  shadowGeo.dispose();shadowMat.dispose();
  geo.dispose();thread.mesh.geometry.dispose();thread.mesh.material.dispose();
  group.removeFromParent()
 }
 return {group,update,pick,dispose}
}
