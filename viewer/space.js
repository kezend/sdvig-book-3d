(()=>{function Sm(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],l=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let c of a)t.push({ix:s,pair:r,right:c!==o,slot:l})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}async function ed(n,e=()=>!0){let t=[];for(let i=0;i<n.count;i++){if(!e())return null;let{width:s,height:r}=await n.size(i);t.push(s/r>1.13)}return Sm(t)}function Br(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Vo(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Ho(n,e){return n?.slots?n.slots[e]||0:e}function td(n,e,t){let i=Vo(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}var Qn=["archive","tunnel","wave"];var ss=n=>Math.min(1,Math.max(0,n)),Vi=n=>Math.atan2(Math.sin(n),Math.cos(n)),nd=(n,e)=>Math.max(3.99/e,5.68/n);function Ye(n){let e=ss(n);return e*e*(3-2*e)}function id(n,e){let t=1-Ye(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function sd(n=!1){let e="wave",t=0,i=0,s=0,r=0,o="book",a=!n,l=1,c=[0,0,1],h=c,u=!1;return{get target(){return e},get goal(){return o},get moving(){return a},get active(){return o==="out"||s>0},get finale(){return o==="closed"||r>0},get running(){return u?!1:o==="closed"?r<1:o==="out"?r>0||s<1||l<1||a:s>0||r>0},pause(){a=!a,u=!a&&o==="out"},show(d,p=null){Qn.indexOf(d)!==-1&&(u=!1,d!==e&&(h=c.slice(),l=s>0&&!n?0:1,e=d,l===1&&(c=Qn.map(x=>+(x===d)))),o!=="out"&&(a=!n),o="out",p&&(t=p.clock,i=d==="tunnel"?p.travel:0,a=p.moving),n&&(s=1,r=0))},seek(d){o!=="out"||s<1||l<1||!Number.isFinite(d)||(e==="wave"&&(t=d),e==="tunnel"&&(i=d))},gather(d=!1){u=!1,o=d?"closed":"book",n&&(s=0,r=d?1:0)},reset(){s=r=t=i=0,o="book",l=1,u=!1,c=Qn.map(d=>+(d===e))},tick(d){if(u&&(d=0),o!=="closed"&&r>0?r=ss(r-d/1380):o!=="out"&&s>0?s=ss(s-d/1760):o==="closed"?r=ss(r+d/2380):o==="out"&&(s=ss(s+d/2350)),l<1){l=ss(l+d/1450);let p=Ye(l);c=h.map((g,x)=>g+(+(Qn[x]===e)-g)*p)}return a&&s>0&&(t+=d/1e3,i+=d/1e3*Ye((c[1]-.7)/.3)*Ye((s-.7)/.3)),(!s||!c[1]&&e!=="tunnel")&&(i=0),!s&&o!=="out"&&(t=0,l=1,c=Qn.map(p=>+(p===e))),{expanded:s,clock:t,travel:i,weights:c,shut:Ye(r/.52),dark:Ye((r-.67)/.33)}}}}function rd(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let l=Math.floor(a/i),c=a%i,h=Math.min(i,n.length-l*i),u=(c+(l%2?i-h:0)-(i-1)/2)*4.58;for(let[d,p]of n[a].entries()){let g=n[a].length>1?d*2-1:p===1&&n.length>1?1:0;o.push({p,x:(u+g*1.012)*r,y:((s-1)/2-l)*3.55*r,row:l,scale:r})}}return o}var rh=["table","glass","fan","ring"],qa=n=>n==="fan"||n==="ring",Ya=n=>rh.includes(n),od=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),oh=(n,e)=>n-e*Math.round(n/e);function ad(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),o=t.join("\u2013");t.forEach((a,l)=>e[a]={first:s,last:r,label:o,number:i+1,side:t.length===1?0:l===0?-1:1})}),{rows:n,pages:e}}var ld=n=>Ya(n)||n==="show";function cd(n,e,t){let i=ss(t),s=n.seam*.38,r=1-e.seam*.38,o=Ye((i-s)/(r-s)),a=n.seam>0?1-Ye(i/Math.max(.001,s)):Ye((i-r)/Math.max(.001,1-r)),l=n.seam>0?n.seam*a:e.seam*a,c={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},h={shut:n.shut+(e.shut-n.shut)*o,seam:l};for(let u in c){let d=n.seam?c[u]:n[u],p=e.seam?c[u]:e[u],g=u==="yaw"||u==="tilt",x=d+(g?Vi(p-d):p-d)*o,m=(n.seam?n:e)[u]-x;h[u]=x+(g?Vi(m):m)*a}return i===0?{...n}:i===1?{...e}:h}function ah(n,e,t){if(n<1||n>e)return 0;let i=Vo(t,n),s=Ho(t,Ho(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function hd(n=!1){let e=[],t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0},r={...s,marks:t,leaf:i,get browsing(){return r.active&&qa(r.layout)},get paired(){return r.browsing&&!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(o,a,l=0,c=null){r.layout=qa(o)?o:"table",r.active=!0,r.lit=o==="glass",c&&(r.sequence=c),r.count=r.paired?r.sequence.rows.length:l,(r.paired||!r.selected)&&r.select(a),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(o){if(!o)return;r.paired&&(o=r.sequence.pages[o].first),r.selected=o;let a=e.indexOf(o);if(a!==e.length-1||a<0){a>=0&&e.splice(a,1),e.push(o);for(let l=Math.max(0,a<0?e.length-1:a);l<e.length;l++)i(e[l]).order=l+1}r.close&&(r.close=o)},flip(){if(!r.selected)return;if(r.paired){r.folded=!r.folded;return}let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(o){let a=!1,l=(u,d,p,g)=>{let x=p-u[d];if(x===0)return;let m=n?1:1-Math.exp(-o/g);u[d]=Math.abs(x)<6e-4?p:u[d]+x*m,a=!0};if(l(r,"level",+r.active,r.active?135:210),l(r,"glass",+r.lit,120),l(r,"fan",+(r.active&&r.layout==="fan"),153),l(r,"ring",+(r.active&&r.layout==="ring"),153),r.fan||r.ring){let u=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,d=r.sequence?.rows.length||r.count;l(r,"fanAt",u,r.scrubbing?36:116);let p=d?oh(u-r.ringAt,d):u-r.ringAt;l(r,"ringAt",r.ringAt+p,r.scrubbing?36:122),l(r,"spread",r.aperture,90),l(r,"pitch",r.incline,90),l(r,"crease",+r.folded,142)}r.hover&&i(r.hover);let c=r.close||(r.preview!=null?r.selected:0),h=c&&[...t].some(([u,d])=>u!==c&&d.focus>.012);for(let[u,d]of t){l(d,"x",d.dx,u===r.held?23:110),l(d,"y",d.dy,u===r.held?23:110),l(d,"turn",+d.back,174);let p=r.browsing&&u===r.selected&&r.preview!=null,g=h?0:p?r.preview:+(r.close===u);l(d,"focus",g,p?32:c!==u&&c?49:108),l(d,"lift",u===r.held?1:u===(r.held||r.hover)&&!r.close?.68:u===r.selected?.19:0,96)}return a}};return r}var lh=[0,5,10,15,22,28,34,40];function ud(n,e){n=ss(n/40)*40;let t=(l,c)=>Ye((n-l)/(c-l)),i=t(20.3,22.9)*(1-t(26.9,29.4)),s=t(26.9,29.4),r=t(27.5,29.5),o=t(30,32),a={level:r,glass:t(28,30)*(1-t(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:o,focus:o}]]),hover:0};return{t:n,weights:[s,i,Math.max(0,1-i-s)],clock:n,expanded:t(15,18.55)*(1-t(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-t(11.25,14.55)+t(37,39.02),dark:1-t(.14,2.25)+t(39.15,40),macro:1-t(4.55,9.95),shadow:t(9.7,10.7)*(1-t(12,13.85)),rx:.18*Math.sin(n*.63)*(1-t(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-t(20.3,21.98)),panX:0,panY:0,zoom:1,desk:a,anchor:n>=34?e:0}}function Za(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var fd=["case","seam","reverse",...rh,"show",...Qn],pd={read:"reading",studio:"studio",spine:"binding",orbit:"flight",shot:"frames",plan:"flatplan"},ch={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",shot:"\u041A\u0430\u0434\u0440\u044B",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},dd={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",shot:"shot",gallery:"plan",plan:"plan",contents:"read",toc:"read",...Object.fromEntries(Object.entries(pd).map(([n,e])=>[e,n]))},Go=[[1,"\u0422\u0438\u0442\u0443\u043B"],[2,"\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435"],[3,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435"],[5,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430"],[7,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"],[9,"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0444\u043E\u0440\u043C\u044B"],[11,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D"],[13,"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C"],[21,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430"],[30,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B"],[41,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"],[49,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"],[59,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435"],[60,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435"],[61,"\u041F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0441\u0442\u044C"],[67,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432"],[77,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0442\u0435\u043A\u0441\u0442"],[89,"\u0423\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"],[99,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0437\u043D\u0430\u043A\u0438"],[110,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435"],[111,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B"],[114,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433"],[117,"\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438"],[121,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439"]];function Ja(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function $a(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:Ja(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Ka({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},l=125,c=!1){let h="#"+pd[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");if(n==="shot")return h+"/"+(i+1);let u=i>=0&&i<8&&i!==1?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+u+(e===114?"":(u?"&":"?")+"page="+e);if(n==="orbit"&&fd.includes(a))return h+"/"+e+u+(u?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let p=Ja(e,l,c);return p.length===1?e===1?h:h+"/spread/"+e:h+"/"+p.join("-")}let d=n==="studio"&&o?(u?"&":"?")+"view=top":"";return h+"/"+e+u+d}function md(n,e=125,t=!1){let[i,s=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[r,o,a]=i.split("/"),l=Object.hasOwn(dd,r)?dd[r]:"studio",c=new URLSearchParams(s),h=a||o||c.get("page")||"",u=(w,S,y)=>/^\d+$/.test(w)?Math.min(S,Math.max(1,Number(w))):Math.min(y,S),d=r==="contents"||r==="toc"?Math.min(e,2):u(h.split(/[-–]/)[0],e,["plan","read"].includes(l)?1:114),p=r==="spread"||o==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||c.get("view")==="spread",g=l==="read"?!p&&(!!h||r==="page"||r==="toc"||r==="contents"||t):t,x=l==="shot"?u(o,7,2)-1:u(c.get("light"),8,2)-1,m=["case","seam","macro","top"].includes(o)?o:"case",f=l==="orbit"&&fd.includes(c.get("view"))?c.get("view"):"spread";return{mode:l,angle:f,top:l==="studio"&&c.get("view")==="top",page:l==="spine"?u(c.get("page")||"",e,114):l==="shot"?Math.min(e,114):d,one:g,look:x,focus:m,individual:c.get("view")==="pages"}}function hh(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var Wo=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function gd(n,e,t){let{across:i,down:s}=hh(e,t,n.axis);return Wo(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!Wo(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function xd(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function vd(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function _d(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var qt=n=>document.getElementById(n),Is=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function yd({pages:n,fit:e,open:t,changed:i,close:s}){let r=qt("thumbs"),o=qt("gallery"),a=qt("goto"),l=qt("chapter"),c=0,h,u,d=!1,p=0,g=1,x,m=()=>!r.hidden;function f(C,O,b){let _=Is("a",b);return _.href=Ka(C,u.total,u.split),_.setAttribute("aria-label",O),_.title=O,u.pdf&&(_.removeAttribute("href"),_.tabIndex=0,_.setAttribute("role","button")),_.onclick=I=>{!u.pdf&&(I.ctrlKey||I.metaKey||I.shiftKey||I.altKey)||(I.preventDefault(),g=C.page,i(g,d),t(C))},u.pdf&&(_.onkeydown=I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),_.click())}),_}function w(){let C=innerWidth<610,O=innerWidth-2*parseFloat(getComputedStyle(r).paddingLeft),b=C?d?4:2:Math.max(2,Math.floor((O+14)/(d?121:195))),_=Math.max(d?2:1,Math.min(d?20:12,Math.floor(O/(d?72:112)))),I=Math.min(_,Math.max(d?2:1,b-p*(d?2:1)));o.style.setProperty("--cols",I),qt("fpMinus").disabled=p<=-2||I>=_,qt("fpPlus").disabled=I<=(d?2:1)}function S(C,O=!0){g=Math.max(1,Math.min(u.total,Math.round(C)||1)),a.value=g;for(let _ of o.querySelectorAll(".current"))_.classList.remove("current");let b=qt("leaf-"+g)?.closest(".fp-tile");if(b&&(b.classList.add("current"),O)){let _=b.getBoundingClientRect(),I=qt("fpHead").getBoundingClientRect().height;r.scrollTop+=_.top-(r.clientHeight+I-_.height)/2}u.pdf||(l.value=String(Go.filter(([_])=>_<=g).at(-1)[0]))}function y(C){h?.disconnect();let O=++c,{total:b,pdf:_,split:I}=u,k=$a(b,d,I),J=[],te=!1;async function oe(){if(!te){for(te=!0;O===c&&J.length;){let he=J.shift(),W=Number(he.dataset.p);if(he.isConnected)try{let{ix:ge,pair:de,right:ve}=u.sourceLayer(I,W),{canvas:ze}=await _.render(ge,de?620:440,{previewOnly:!0});O===c&&he.replaceWith(e(ze,de,ve,304)),ze.width=ze.height=1}catch{he.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+W}}te=!1}}_&&(h=new IntersectionObserver(he=>{for(let W of he)W.isIntersecting&&(h.unobserve(W.target),J.push(W.target));oe()},{root:r,rootMargin:"180px"})),o.replaceChildren(),o.classList.toggle("leaves",d),qt("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",qt("fpCount").textContent=b+" \u0441\u0442\u0440.";for(let he of[qt("fpPages"),qt("fpPairs")]){let W=d===(he.id==="fpPages");he.classList.toggle("on",W),he.setAttribute("aria-pressed",W)}let ee=document.createDocumentFragment();for(let he of k){let W=he[0],ge=he.length===1,de=W===1||!!I?.rows,ve=Is("article","fp-tile"),ze=f({mode:"read",page:W,one:d},ge?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+W:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+he.join("\u2013"),"fp-image"),tt=Is("div","fp-line");!d&&ge&&de&&ze.append(Is("span","fp-empty"));for(let je of he){let se=Is("span","fp-leaf");se.id="leaf-"+je;let ce=Is("img","");ce.src=_?"icon.svg":n[je-1].replace("pages/","small/"),ce.alt="",ce.dataset.p=je,ce.loading="lazy",ce.decoding="async",se.append(ce),ze.append(se),_&&h.observe(ce);let Ie=f({mode:"read",page:je,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+je,"fp-page");Ie.textContent=je,tt.append(Ie)}!d&&ge&&!de&&ze.append(Is("span","fp-empty"));let Ke=f({mode:"studio",page:W},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+he.join("\u2013"),"fp-3d");Ke.textContent="3D",tt.insertBefore(Ke,tt.children[1]||null),ge&&!d&&de&&tt.prepend(Ke),ve.append(ze,tt),ee.append(ve)}o.append(ee),w(),r.scrollTop=0,S(g,C)}function R(C){S(C),i(g,d)}function A(C){C!==d&&(d=C,p=0,y(!0),i(g,d))}qt("fpPairs").onclick=()=>A(!1),qt("fpPages").onclick=()=>A(!0),qt("fpMinus").onclick=()=>{p--,w(),S(g)},qt("fpPlus").onclick=()=>{p++,w(),S(g)},qt("jump").onclick=()=>t({mode:"read",page:Math.min(u.total,Math.max(1,Math.round(+a.value)||1)),one:!0}),a.onkeydown=C=>{C.key==="Enter"&&(C.preventDefault(),qt("jump").click())},a.oninput=()=>{if(+a.value>0&&+a.value<=u.total){let C=a.value;R(+C),a.value=C}},l.onchange=()=>R(+l.value),qt("closethumbs").onclick=s;for(let[C,O]of Go){let b=Is("option","",C+"   \xB7   "+O);b.value=C,l.append(b)}return window.addEventListener("resize",()=>{m()&&w()}),{active:m,show(C,O=!1){m()||(x=document.activeElement),u=C,g=C.page,d=C.individual,p=0,l.hidden=!!C.pdf,a.max=C.total,r.hidden=!1,qt("hud").inert=!0,qt("scene").inert=!0,y(C.center),O?(a.focus(),a.select()):qt("closethumbs").focus({preventScroll:!0})},hide(){m()&&(c++,h?.disconnect(),r.hidden=!0,o.replaceChildren(),qt("hud").inert=!1,qt("scene").inert=!1,x?.isConnected&&x.focus?.({preventScroll:!0}))},get page(){return g},get individual(){return d}}}var Yd=0,qh=1,Zd=2;var va=1,Jd=2,Wi=3,Ii=0,Ln=1,mn=2,ms=0,fr=1,Yh=2,Zh=3,Jh=4,$d=5,ks=100,Kd=101,jd=102,Qd=103,ef=104,tf=200,nf=201,sf=202,rf=203,yl=204,Ml=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,Wl=0,Xl=1,ql=2,pr=3,Yl=4,Zl=5,Jl=6,$l=7,$h=0,mf=1,gf=2,gs=0,xf=1,vf=2,_f=3,yf=4,Mf=5,bf=6,Sf=7;var Kh=300,yr=301,Mr=302,Kl=303,jl=304,_a=306,us=1e3,zs=1001,Qr=1002,ei=1003,wf=1004;var ya=1005;var Wn=1006,Ql=1007;var Xi=1008;var Di=1009,jh=1010,Qh=1011,co=1012,ec=1013,Xs=1014,qi=1015,ho=1016,tc=1017,nc=1018,uo=1020,eu=35902,tu=35899,nu=1021,iu=1022,ni=1023,eo=1026,fo=1027,su=1028,ic=1029,ru=1030,sc=1031;var rc=1033,Ma=33776,ba=33777,Sa=33778,wa=33779,oc=35840,ac=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,vc=37813,_c=37814,yc=37815,Mc=37816,bc=37817,Sc=37818,wc=37819,Tc=37820,Ec=37821,Ac=36492,Cc=36494,Rc=36495,Pc=36283,Ic=36284,Dc=36285,Lc=36286;var jo=2300,bl=2301,_l=2302,Oh=2400,Bh=2401,zh=2402;var Tf=3200,Ef=3201;var ou=0,Af=1,xs="",hn="srgb",mr="srgb-linear",Qo="linear",It="srgb";var dr=7680;var kh=519,Cf=512,Rf=513,Pf=514,au=515,If=516,Df=517,Lf=518,Uf=519,Vh=35044,br=35048;var lu="300 es",Pi=2e3,ea=2001;var ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=1234567,$o=Math.PI/180,to=180/Math.PI;function po(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function cu(n,e){return(n%e+e)%e}function wm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Tm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ko(n,e,t){return(1-t)*n+t*e}function Em(n,e,t,i){return Ko(n,e,1-Math.exp(-t*i))}function Am(n,e=1){return e-Math.abs(cu(n,e*2)-e)}function Cm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Im(n,e){return n+Math.random()*(e-n)}function Dm(n){return n*(.5-Math.random())}function Lm(n){n!==void 0&&(Md=n);let e=Md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(n){return n*$o}function Fm(n){return n*to}function Nm(n){return(n&n-1)===0&&n!==0}function Om(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zm(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var hu={DEG2RAD:$o,RAD2DEG:to,generateUUID:po,clamp:xt,euclideanModulo:cu,mapLinear:wm,inverseLerp:Tm,lerp:Ko,damp:Em,pingpong:Am,smoothstep:Cm,smootherstep:Rm,randInt:Pm,randFloat:Im,randFloatSpread:Dm,seededRandom:Lm,degToRad:Um,radToDeg:Fm,isPowerOfTwo:Nm,ceilPowerOfTwo:Om,floorPowerOfTwo:Bm,setQuaternionFromProperEuler:zm,normalize:Gn,denormalize:Kr},at=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let R=Math.sqrt(S),A=Math.atan2(R,f*w);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let y=a*w;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uh.copy(this).projectOnVector(e),this.sub(uh)}reflect(e){return this.sub(uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uh=new G,bd=new Xn,ht=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],w=s[1],S=s[4],y=s[7],R=s[2],A=s[5],C=s[8];return r[0]=o*x+a*w+l*R,r[3]=o*m+a*S+l*A,r[6]=o*f+a*y+l*C,r[1]=c*x+h*w+u*R,r[4]=c*m+h*S+u*A,r[7]=c*f+h*y+u*C,r[2]=d*x+p*w+g*R,r[5]=d*m+p*S+g*A,r[8]=d*f+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(dh.makeScale(e,t)),this}rotate(e){return this.premultiply(dh.makeRotation(-e)),this}translate(e,t){return this.premultiply(dh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dh=new ht;function uu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ta(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ff(){let n=ta("canvas");return n.style.display="block",n}var Sd={};function no(n){n in Sd||(Sd[n]=!0,console.warn(n))}function Nf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var wd=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=jr(s.r),s.g=jr(s.g),s.b=jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:e,whitePoint:i,transfer:Qo,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:i,transfer:It,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),n}var Tt=km();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zr,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{zr===void 0&&(zr=ta("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=zr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ta("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fh(s[o].image)):r.push(fh(s[o]))}else r=fh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,ph=new G,Yt=class n extends ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zs,s=zs,r=Wn,o=Xi,a=ni,l=Di,c=n.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=po(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case zs:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case zs:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Kh;Yt.DEFAULT_ANISOTROPY=1;var Dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(p+1)/2,R=(f+1)/2,A=(h+d)/4,C=(u+x)/4,O=(g+m)/4;return S>y&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=C/i):y>R?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=O/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=C/r,s=O/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Yt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},na=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),Qa.subVectors(this.max,Xo),kr.subVectors(e.a,Xo),Vr.subVectors(e.b,Xo),Hr.subVectors(e.c,Xo),Ds.subVectors(Vr,kr),Ls.subVectors(Hr,Vr),lr.subVectors(kr,Hr);let t=[0,-Ds.z,Ds.y,0,-Ls.z,Ls.y,0,-lr.z,lr.y,Ds.z,0,-Ds.x,Ls.z,0,-Ls.x,lr.z,0,-lr.x,-Ds.y,Ds.x,0,-Ls.y,Ls.x,0,-lr.y,lr.x,0];return!mh(t,kr,Vr,Hr,Qa)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,kr,Vr,Hr,Qa))?!1:(el.crossVectors(Ds,Ls),t=[el.x,el.y,el.z],mh(t,kr,Vr,Hr,Qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new G,new G,new G,new G,new G,new G,new G,new G],Ai=new G,ja=new Vs,kr=new G,Vr=new G,Hr=new G,Ds=new G,Ls=new G,lr=new G,Xo=new G,Qa=new G,el=new G,cr=new G;function mh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){cr.fromArray(n,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),h=i.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gm=new Vs,qo=new G,gh=new G,gr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(gh)),this.expandByPoint(qo.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},os=new G,xh=new G,tl=new G,Us=new G,vh=new G,nl=new G,_h=new G,so=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){xh.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(xh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tl),a=Us.dot(this.direction),l=-Us.dot(tl),c=Us.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xh).addScaledVector(tl,d),p}intersectSphere(e,t){os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,r){vh.subVectors(t,e),nl.subVectors(i,e),_h.crossVectors(vh,nl);let o=this.direction.dot(_h),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);let l=a*this.direction.dot(nl.crossVectors(Us,nl));if(l<0)return null;let c=a*this.direction.dot(vh.cross(Us));if(c<0||l+c>o)return null;let h=-a*Us.dot(_h);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,i){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Fs.crossVectors(i,di),Fs.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Fs.crossVectors(i,di)),Fs.normalize(),il.crossVectors(di,Fs),s[0]=Fs.x,s[4]=il.x,s[8]=di.x,s[1]=Fs.y,s[5]=il.y,s[9]=di.y,s[2]=Fs.z,s[6]=il.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],w=i[3],S=i[7],y=i[11],R=i[15],A=s[0],C=s[4],O=s[8],b=s[12],_=s[1],I=s[5],k=s[9],J=s[13],te=s[2],oe=s[6],ee=s[10],he=s[14],W=s[3],ge=s[7],de=s[11],ve=s[15];return r[0]=o*A+a*_+l*te+c*W,r[4]=o*C+a*I+l*oe+c*ge,r[8]=o*O+a*k+l*ee+c*de,r[12]=o*b+a*J+l*he+c*ve,r[1]=h*A+u*_+d*te+p*W,r[5]=h*C+u*I+d*oe+p*ge,r[9]=h*O+u*k+d*ee+p*de,r[13]=h*b+u*J+d*he+p*ve,r[2]=g*A+x*_+m*te+f*W,r[6]=g*C+x*I+m*oe+f*ge,r[10]=g*O+x*k+m*ee+f*de,r[14]=g*b+x*J+m*he+f*ve,r[3]=w*A+S*_+y*te+R*W,r[7]=w*C+S*I+y*oe+R*ge,r[11]=w*O+S*k+y*ee+R*de,r[15]=w*b+S*J+y*he+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,S=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,y=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=t*w+i*S+s*y+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=w*C,e[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*f-i*d*f)*C,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*f+i*l*f)*C,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*C,e[4]=S*C,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*C,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*C,e[8]=y*C,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*f-t*u*f)*C,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*f+t*a*f)*C,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*C,e[12]=R*C,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*m+t*u*m)*C,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,w=l*c,S=l*h,y=l*u,R=i.x,A=i.y,C=i.z;return s[0]=(1-(x+f))*R,s[1]=(p+y)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+f))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(m-w)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ci.copy(this);let c=1/r,h=1/o,u=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=u,Ci.elements[9]*=u,Ci.elements[10]*=u,t.setFromRotationMatrix(Ci),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Pi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ea)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Pi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Pi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ea)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new G,Ci=new St,Wm=new G(0,0,0),Xm=new G(1,1,1),Fs=new G,il=new G,di=new G,Ed=new St,Ad=new Xn,ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,Cd=new G,Wr=new Xn,as=new St,sl=new G,Yo=new G,Ym=new G,Zm=new Xn,Rd=new G(1,0,0),Pd=new G(0,1,0),Id=new G(0,0,1),Dd={type:"added"},Jm={type:"removed"},Xr={type:"childadded",child:null},yh={type:"childremoved",child:null},In=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new ti,i=new Xn,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ht}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sl.copy(e):sl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Yo,sl,this.up):as.lookAt(sl,Yo,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(as),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};In.DEFAULT_UP=new G(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new G,ls=new G,Mh=new G,cs=new G,qr=new G,Yr=new G,Ld=new G,bh=new G,Sh=new G,wh=new G,Th=new Dt,Eh=new Dt,Ah=new Dt,Bs=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ri.subVectors(e,t),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ri.subVectors(s,t),ls.subVectors(i,t),Mh.subVectors(e,t);let o=Ri.dot(Ri),a=Ri.dot(ls),l=Ri.dot(Mh),c=ls.dot(ls),h=ls.dot(Mh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Th.setScalar(0),Eh.setScalar(0),Ah.setScalar(0),Th.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,i),Ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Th,r.x),o.addScaledVector(Eh,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(e,t,i,s){return Ri.subVectors(i,t),ls.subVectors(e,t),Ri.cross(ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ri.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ri.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),Yr.subVectors(r,i),bh.subVectors(e,i);let l=qr.dot(bh),c=Yr.dot(bh);if(l<=0&&c<=0)return t.copy(i);Sh.subVectors(e,s);let h=qr.dot(Sh),u=Yr.dot(Sh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(qr,o);wh.subVectors(e,r);let p=qr.dot(wh),g=Yr.dot(wh);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Yr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ld.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Ld,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Ch(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Tt.workingColorSpace){if(e=cu(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ch(o,r,e+1/3),this.g=Ch(o,r,e),this.b=Ch(o,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let i=Of[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Tt.workingToColorSpace(Fn.copy(this),e),Math.round(xt(Fn.r*255,0,255))*65536+Math.round(xt(Fn.g*255,0,255))*256+Math.round(xt(Fn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Fn.copy(this),t);let i=Fn.r,s=Fn.g,r=Fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=hn){Tt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,s=Fn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(rl);let i=Ko(Ns.h,rl.h,t),s=Ko(Ns.s,rl.s,t),r=Ko(Ns.l,rl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new st;st.NAMES=Of;var $m=0,fs=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=po(),this.name="",this.type="Material",this.blending=fr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ml,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==ks&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ia=class extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new G,ol=new at,Km=0,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vh,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),s=Gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vh&&(e.usage=this.usage),e}};var sa=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ra=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wn=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},jm=0,yi=new St,Rh=new In,Zr=new G,fi=new Vs,Zo=new Vs,Sn=new G,qn=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uu(e)?ra:sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,i){return yi.makeTranslation(e,t,i),this.applyMatrix4(yi),this}scale(e,t,i){return yi.makeScale(e,t,i),this.applyMatrix4(yi),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(fi.min,Zo.min),fi.expandByPoint(Sn),Sn.addVectors(fi.max,Zo.max),fi.expandByPoint(Sn)):(fi.expandByPoint(Zo.min),fi.expandByPoint(Zo.max))}fi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(e,c),Sn.add(Zr)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<i.count;O++)a[O]=new G,l[O]=new G;let c=new G,h=new G,u=new G,d=new at,p=new at,g=new at,x=new G,m=new G;function f(O,b,_){c.fromBufferAttribute(i,O),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,O),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[O].add(x),a[b].add(x),a[_].add(x),l[O].add(m),l[b].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,b=w.length;O<b;++O){let _=w[O],I=_.start,k=_.count;for(let J=I,te=I+k;J<te;J+=3)f(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let S=new G,y=new G,R=new G,A=new G;function C(O){R.fromBufferAttribute(s,O),A.copy(R);let b=a[O];S.copy(b),S.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(A,b);let I=y.dot(l[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,I)}for(let O=0,b=w.length;O<b;++O){let _=w[O],I=_.start,k=_.count;for(let J=I,te=I+k;J<te;J+=3)C(e.getX(J+0)),C(e.getX(J+1)),C(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new $t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ud=new St,hr=new so,al=new gr,Fd=new G,ll=new G,cl=new G,hl=new G,Ph=new G,ul=new G,Nd=new G,dl=new G,nn=class extends In{constructor(e=new qn,t=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ph.fromBufferAttribute(u,e),o?ul.addScaledVector(Ph,h):ul.addScaledVector(Ph.sub(t),h))}t.add(ul)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(al.containsPoint(hr.origin)===!1&&(hr.intersectSphere(al,Fd)===null||hr.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),hr.copy(e.ray).applyMatrix4(Ud),!(i.boundingBox!==null&&hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,R=S;y<R;y+=3){let A=a.getX(y),C=a.getX(y+1),O=a.getX(y+2);s=fl(this,f,e,i,c,h,u,A,C,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=fl(this,o,e,i,c,h,u,w,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,R=S;y<R;y+=3){let A=y,C=y+1,O=y+2;s=fl(this,f,e,i,c,h,u,A,C,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,S=m+1,y=m+2;s=fl(this,o,e,i,c,h,u,w,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qm(n,e,t,i,s,r,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ii,a),l===null)return null;dl.copy(a),dl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(dl);return c<t.near||c>t.far?null:{distance:c,point:dl.clone(),object:n}}function fl(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,ll),n.getVertexPosition(l,cl),n.getVertexPosition(c,hl);let h=Qm(n,e,t,i,ll,cl,hl,Nd);if(h){let u=new G;Bs.getBarycoord(Nd,ll,cl,hl,u),s&&(h.uv=Bs.getInterpolatedAttribute(s,a,l,c,u,new at)),r&&(h.uv1=Bs.getInterpolatedAttribute(r,a,l,c,u,new at)),o&&(h.normal=Bs.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Bs.getNormal(ll,cl,hl,d.normal),h.face=d,h.barycoord=u}return h}var Hs=class n extends qn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new wn(c,3)),this.setAttribute("normal",new wn(h,3)),this.setAttribute("uv",new wn(u,2));function g(x,m,f,w,S,y,R,A,C,O,b){let _=y/C,I=R/O,k=y/2,J=R/2,te=A/2,oe=C+1,ee=O+1,he=0,W=0,ge=new G;for(let de=0;de<ee;de++){let ve=de*I-J;for(let ze=0;ze<oe;ze++){let tt=ze*_-k;ge[x]=tt*w,ge[m]=ve*S,ge[f]=te,c.push(ge.x,ge.y,ge.z),ge[x]=0,ge[m]=0,ge[f]=A>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(ze/C),u.push(1-de/O),he+=1}}for(let de=0;de<O;de++)for(let ve=0;ve<C;ve++){let ze=d+ve+oe*de,tt=d+ve+oe*(de+1),Ke=d+(ve+1)+oe*(de+1),je=d+(ve+1)+oe*de;l.push(ze,tt,je),l.push(tt,Ke,je),W+=6}a.addGroup(p,W,b),p+=W,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Sr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=Sr(n[t]);for(let s in i)e[s]=i[s]}return e}function eg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var Bf={clone:Sr,merge:On},tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oa=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Os=new G,Od=new at,Bd=new at,Nn=class extends oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,Od,Bd),t.subVectors(Bd,Od)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($o*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jr=-90,$r=1,El=class extends In{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Jr,$r,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Jr,$r,e,t);r.layers=this.layers,this.add(r);let o=new Nn(Jr,$r,e,t);o.layers=this.layers,this.add(o);let a=new Nn(Jr,$r,e,t);a.layers=this.layers,this.add(a);let l=new Nn(Jr,$r,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Jr,$r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},aa=class extends Yt{constructor(e=[],t=yr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Hs(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:ms});r.uniforms.tEquirect.value=t;let o=new nn(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Wn),new El(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Mi=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var la=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ca=class extends Yt{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ei,h=ei,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ih=new G,sg=new G,rg=new ht,Hi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ih.subVectors(i,t).cross(sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ih),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rg.getNormalMatrix(e),s=this.coplanarPoint(Ih).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new gr,og=new at(.5,.5),pl=new G,ao=class{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],w=r[12],S=r[13],y=r[14],R=r[15];if(s[0].setComponents(c-o,p-h,f-g,R-w).normalize(),s[1].setComponents(c+o,p+h,f+g,R+w).normalize(),s[2].setComponents(c+a,p+u,f+x,R+S).normalize(),s[3].setComponents(c-a,p-u,f-x,R-S).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,f-m,R-y).normalize();else if(s[4].setComponents(c-l,p-d,f-m,R-y).normalize(),t===Pi)s[5].setComponents(c+l,p+d,f+m,R+y).normalize();else if(t===ea)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=og.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pl.x=s.normal.x>0?e.max.x:e.min.x,pl.y=s.normal.y>0?e.max.y:e.min.y,pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var lo=class extends fs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cl=new G,Rl=new G,zd=new St,Jo=new so,ml=new gr,Dh=new G,kd=new G,Pl=class extends In{constructor(e=new qn,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Cl.fromBufferAttribute(t,s-1),Rl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Cl.distanceTo(Rl);e.setAttribute("lineDistance",new wn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;zd.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),w=h.getX(x+1),S=gl(this,e,Jo,l,f,w,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=gl(this,e,Jo,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=gl(this,e,Jo,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=gl(this,e,Jo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Cl.fromBufferAttribute(a,s),Rl.fromBufferAttribute(a,r),t.distanceSqToSegment(Cl,Rl,Dh,kd)>i)return;Dh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Dh);if(!(c<e.near||c>e.far))return{distance:c,point:kd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Vd=new G,Hd=new G,ha=class extends Pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Vd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Vd.distanceTo(Hd);e.setAttribute("lineDistance",new wn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ps=class extends Yt{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends Yt{constructor(e,t,i=Xs,s,r,o,a=ei,l=ei,c,h=eo,u=1){if(h!==eo&&h!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},da=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Il=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new at:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,s=[],r=[],o=[],a=new G,l=new St;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(xt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function fu(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var xl=new G,Lh=new fu,Uh=new fu,Fh=new fu,xr=class extends Il{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xl.subVectors(s[0],s[1]).add(s[0]),c=xl);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Lh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Uh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Fh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Uh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Lh.calc(l),Uh.calc(l),Fh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var bi=class n extends qn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let S=0;S<c;S++){let y=S*u-r;g.push(y,-w,0),x.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<a;w++){let S=w+c*f,y=w+c*(f+1),R=w+1+c*(f+1),A=w+1+c*f;p.push(S,y,A),p.push(y,R,A)}this.setIndex(p),this.setAttribute("position",new wn(g,3)),this.setAttribute("normal",new wn(x,3)),this.setAttribute("uv",new wn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Si=class extends fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dl=class extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ul=class extends vr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-i;break;case zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,l=2*i-t;break;case zh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+w*o[c+R]+S*o[l+R]+y*o[u+R];return r}},Fl=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Nl=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ag(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_l,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=bl;var Gs=class extends pi{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=jo;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Ol.prototype.ValueTypeName="color";var Bl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Bl.prototype.ValueTypeName="number";var zl=class extends vr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fa=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends pi{constructor(e,t,i){super(e,t,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=jo;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};kl.prototype.ValueTypeName="vector";var Vl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zf=new Vl,Hl=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends In{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ma=class extends pa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Nh=new St,Gd=new G,Wd=new G,Hh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ao,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),Nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ga=class extends oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gh=class extends Hh{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Gh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gl=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var pu="\\[\\]\\.:\\/",lg=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",cg="[^"+pu.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",mu),ug=/(WCOD+)?/.source.replace("WCOD",cg),dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),pg=new RegExp("^"+hg+ug+dg+fg+"$"),mg=["material","materials","bones","map"],Wh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lg,"")}static parseTrackName(e){let t=pg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Wh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ey=new Float32Array(1);var Xd=new St,xa=class{constructor(e,t,i=0,s=1/0){this.ray=new so(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xd),this}intersectObject(e,t=!0,i=[]){return Xh(e,this,i,t),i.sort(qd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Xh(e[s],this,i,t);return i.sort(qd),i}};function qd(n,e){return n.distance-e.distance}function Xh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Xh(r[o],e,t,!0)}}function gu(n,e,t,i){let s=gg(i);switch(t){case nu:return n*e;case su:return n*e/s.components*s.byteLength;case ic:return n*e/s.components*s.byteLength;case ru:return n*e*2/s.components*s.byteLength;case sc:return n*e*2/s.components*s.byteLength;case iu:return n*e*3/s.components*s.byteLength;case ni:return n*e*4/s.components*s.byteLength;case rc:return n*e*4/s.components*s.byteLength;case Ma:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case cc:return Math.max(n,16)*Math.max(e,8)/4;case oc:case lc:return Math.max(n,8)*Math.max(e,8)/2;case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Dc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gg(n){switch(n){case Di:case jh:return{byteLength:1,components:1};case co:case Qh:case ho:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case Xs:case ec:case qi:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function vg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,u0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,x0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,C0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ix=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ux=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ex=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ax=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ix=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ox=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Gx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$x=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:_g,alphahash_pars_fragment:yg,alphamap_fragment:Mg,alphamap_pars_fragment:bg,alphatest_fragment:Sg,alphatest_pars_fragment:wg,aomap_fragment:Tg,aomap_pars_fragment:Eg,batching_pars_vertex:Ag,batching_vertex:Cg,begin_vertex:Rg,beginnormal_vertex:Pg,bsdfs:Ig,iridescence_fragment:Dg,bumpmap_pars_fragment:Lg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:kg,color_vertex:Vg,common:Hg,cube_uv_reflection_fragment:Gg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:$g,envmap_fragment:Kg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:a0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:x0,lights_fragment_begin:v0,lights_fragment_maps:_0,lights_fragment_end:y0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:w0,map_fragment:T0,map_pars_fragment:E0,map_particle_fragment:A0,map_particle_pars_fragment:C0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:D0,morphnormal_vertex:L0,morphtarget_pars_vertex:U0,morphtarget_vertex:F0,normal_fragment_begin:N0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:k0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:J0,dithering_fragment:$0,dithering_pars_fragment:K0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:tx,shadowmap_vertex:nx,shadowmask_pars_fragment:ix,skinbase_vertex:sx,skinning_pars_vertex:rx,skinning_vertex:ox,skinnormal_vertex:ax,specularmap_fragment:lx,specularmap_pars_fragment:cx,tonemapping_fragment:hx,tonemapping_pars_fragment:ux,transmission_fragment:dx,transmission_pars_fragment:fx,uv_pars_fragment:px,uv_pars_vertex:mx,uv_vertex:gx,worldpos_vertex:xx,background_vert:vx,background_frag:_x,backgroundCube_vert:yx,backgroundCube_frag:Mx,cube_vert:bx,cube_frag:Sx,depth_vert:wx,depth_frag:Tx,distanceRGBA_vert:Ex,distanceRGBA_frag:Ax,equirect_vert:Cx,equirect_frag:Rx,linedashed_vert:Px,linedashed_frag:Ix,meshbasic_vert:Dx,meshbasic_frag:Lx,meshlambert_vert:Ux,meshlambert_frag:Fx,meshmatcap_vert:Nx,meshmatcap_frag:Ox,meshnormal_vert:Bx,meshnormal_frag:zx,meshphong_vert:kx,meshphong_frag:Vx,meshphysical_vert:Hx,meshphysical_frag:Gx,meshtoon_vert:Wx,meshtoon_frag:Xx,points_vert:qx,points_frag:Yx,shadow_vert:Zx,shadow_frag:Jx,sprite_vert:$x,sprite_frag:Kx},Ce={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Yi={basic:{uniforms:On([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:On([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:On([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:On([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:On([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new st(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:On([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:On([Ce.points,Ce.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:On([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:On([Ce.common,Ce.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:On([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:On([Ce.sprite,Ce.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:On([Ce.common,Ce.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:On([Ce.lights,Ce.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Yi.physical={uniforms:On([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Uc={r:0,b:0,g:0},wr=new ti,jx=new St;function Qx(n,e,t,i,s,r,o){let a=new st(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1,R=g(S);R===null?f(a,l):R&&R.isColor&&(f(R,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===_a)?(h===void 0&&(h=new nn(new Hs(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:Sr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wr.copy(y.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jx.makeRotationFromEuler(wr)),h.material.toneMapped=Tt.getTransfer(R.colorSpace)!==It,(u!==R||d!==R.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new nn(new bi(2,2),new Dn({name:"BackgroundMaterial",uniforms:Sr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Tt.getTransfer(R.colorSpace)!==It,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,y){S.getRGB(Uc,du(n)),i.buffers.color.setClear(Uc.r,Uc.g,Uc.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:x,addToRenderList:m,dispose:w}}function ev(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,I,k,J,te){let oe=!1,ee=u(J,k,I);r!==ee&&(r=ee,c(r.object)),oe=p(_,J,k,te),oe&&g(_,J,k,te),te!==null&&e.update(te,n.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,y(_,I,k,J),te!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(te).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,I,k){let J=k.wireframe===!0,te=i[_.id];te===void 0&&(te={},i[_.id]=te);let oe=te[I.id];oe===void 0&&(oe={},te[I.id]=oe);let ee=oe[J];return ee===void 0&&(ee=d(l()),oe[J]=ee),ee}function d(_){let I=[],k=[],J=[];for(let te=0;te<t;te++)I[te]=0,k[te]=0,J[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:J,object:_,attributes:{},index:null}}function p(_,I,k,J){let te=r.attributes,oe=I.attributes,ee=0,he=k.getAttributes();for(let W in he)if(he[W].location>=0){let de=te[W],ve=oe[W];if(ve===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(ve=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(ve=_.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;ee++}return r.attributesNum!==ee||r.index!==J}function g(_,I,k,J){let te={},oe=I.attributes,ee=0,he=k.getAttributes();for(let W in he)if(he[W].location>=0){let de=oe[W];de===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),te[W]=ve,ee++}r.attributes=te,r.attributesNum=ee,r.index=J}function x(){let _=r.newAttributes;for(let I=0,k=_.length;I<k;I++)_[I]=0}function m(_){f(_,0)}function f(_,I){let k=r.newAttributes,J=r.enabledAttributes,te=r.attributeDivisors;k[_]=1,J[_]===0&&(n.enableVertexAttribArray(_),J[_]=1),te[_]!==I&&(n.vertexAttribDivisor(_,I),te[_]=I)}function w(){let _=r.newAttributes,I=r.enabledAttributes;for(let k=0,J=I.length;k<J;k++)I[k]!==_[k]&&(n.disableVertexAttribArray(k),I[k]=0)}function S(_,I,k,J,te,oe,ee){ee===!0?n.vertexAttribIPointer(_,I,k,te,oe):n.vertexAttribPointer(_,I,k,J,te,oe)}function y(_,I,k,J){x();let te=J.attributes,oe=k.getAttributes(),ee=I.defaultAttributeValues;for(let he in oe){let W=oe[he];if(W.location>=0){let ge=te[he];if(ge===void 0&&(he==="instanceMatrix"&&_.instanceMatrix&&(ge=_.instanceMatrix),he==="instanceColor"&&_.instanceColor&&(ge=_.instanceColor)),ge!==void 0){let de=ge.normalized,ve=ge.itemSize,ze=e.get(ge);if(ze===void 0)continue;let tt=ze.buffer,Ke=ze.type,je=ze.bytesPerElement,se=Ke===n.INT||Ke===n.UNSIGNED_INT||ge.gpuType===ec;if(ge.isInterleavedBufferAttribute){let ce=ge.data,Ie=ce.stride,Qe=ge.offset;if(ce.isInstancedInterleavedBuffer){for(let Ne=0;Ne<W.locationSize;Ne++)f(W.location+Ne,ce.meshPerAttribute);_.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ne=0;Ne<W.locationSize;Ne++)m(W.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Ne=0;Ne<W.locationSize;Ne++)S(W.location+Ne,ve/W.locationSize,Ke,de,Ie*je,(Qe+ve/W.locationSize*Ne)*je,se)}else{if(ge.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)f(W.location+ce,ge.meshPerAttribute);_.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let ce=0;ce<W.locationSize;ce++)S(W.location+ce,ve/W.locationSize,Ke,de,ve*je,ve/W.locationSize*ce*je,se)}}else if(ee!==void 0){let de=ee[he];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(W.location,de);break;case 3:n.vertexAttrib3fv(W.location,de);break;case 4:n.vertexAttrib4fv(W.location,de);break;default:n.vertexAttrib1fv(W.location,de)}}}}w()}function R(){O();for(let _ in i){let I=i[_];for(let k in I){let J=I[k];for(let te in J)h(J[te].object),delete J[te];delete I[k]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let I=i[_.id];for(let k in I){let J=I[k];for(let te in J)h(J[te].object),delete J[te];delete I[k]}delete i[_.id]}function C(_){for(let I in i){let k=i[I];if(k[_.id]===void 0)continue;let J=k[_.id];for(let te in J)h(J[te].object),delete J[te];delete k[_.id]}}function O(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function tv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function nv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ni&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let O=C===ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Di&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qi&&!O)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:R,maxSamples:A}}function iv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Hi,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,S=w*4,y=f.clippingState||null;l.value=y,y=h(g,d,S,p);for(let R=0;R!==S;++R)y[R]=t[R];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==x;++S,y+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function sv(n){let e=new WeakMap;function t(o,a){return a===Kl?o.mapping=yr:a===jl&&(o.mapping=Mr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kl||a===jl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var go=4,kf=[.125,.215,.35,.446,.526,.582],Ar=20,xu=new ga,Vf=new st,vu=null,_u=0,yu=0,Mu=!1,Er=(1+Math.sqrt(5))/2,mo=1/Er,Hf=[new G(-Er,mo,0),new G(Er,mo,0),new G(-mo,0,Er),new G(mo,0,Er),new G(0,Er,-mo),new G(0,Er,mo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],rv=new G,Oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=rv}=r;vu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vu,_u,yu),this._renderer.xr.enabled=Mu,e.scissorTest=!1,Fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:ho,format:ni,colorSpace:mr,depthBuffer:!1},s=Gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(r)),this._blurMaterial=av(r,e,t)}return s}_compileMaterial(e){let t=new nn(this._lodPlanes[0],e);this._renderer.compile(t,xu)}_sceneToCubeUV(e,t,i,s,r){let l=new Nn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Vf),u.toneMapping=gs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ia({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),m=new nn(new Hs,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Vf),f=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let R=this._cubeSize;Fc(s,y*R,S>2?R:0,R,R),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===yr||e.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new nn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Fc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hf[(s-r-1)%Hf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new nn(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ar-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ar;m>Ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ar}`);let f=[],w=0;for(let C=0;C<Ar;++C){let O=C/x,b=Math.exp(-O*O/2);f.push(b),C===0?w+=b:C<m&&(w+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let y=this._sizeLods[s],R=3*y*(s>S-go?s-S+go:0),A=4*(this._cubeSize-y);Fc(t,R,A,3*y,2*y),l.setRenderTarget(t),l.render(u,xu)}};function ov(n){let e=[],t=[],i=[],s=n,r=n-go+1+kf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-go?l=kf[o-n+go-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,O=A>2?0:-1,b=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];w.set(b,x*g*A),S.set(d,m*g*A);let _=[A,A,A,A,A,A];y.set(_,f*g*A)}let R=new qn;R.setAttribute("position",new $t(w,x)),R.setAttribute("uv",new $t(S,m)),R.setAttribute("faceIndex",new $t(y,f)),e.push(R),s>go&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gf(n,e,t){let i=new Gi(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function av(n,e,t){let i=new Float32Array(Ar),s=new G(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Wf(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Xf(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Iu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function lv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Kl||l===jl,h=l===yr||l===Mr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Oc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Oc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function cv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let S=0,y=w.length;S<y;S+=3){let R=w[S+0],A=w[S+1],C=w[S+2];d.push(R,A,A,C,C,R)}}else if(g!==void 0){let w=g.array;x=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){let R=S+0,A=S+1,C=S+2;d.push(R,A,A,C,C,R)}}else return;let m=new(uu(d)?ra:sa)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function uv(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,e,t){let i=new WeakMap,s=new Dt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let b=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*R*4*u),C=new na(A,y,R,u);C.type=qi,C.needsUpdate=!0;let O=S*4;for(let _=0;_<u;_++){let I=m[_],k=f[_],J=w[_],te=y*R*4*_;for(let oe=0;oe<I.count;oe++){let ee=oe*O;p===!0&&(s.fromBufferAttribute(I,oe),A[te+ee+0]=s.x,A[te+ee+1]=s.y,A[te+ee+2]=s.z,A[te+ee+3]=0),g===!0&&(s.fromBufferAttribute(k,oe),A[te+ee+4]=s.x,A[te+ee+5]=s.y,A[te+ee+6]=s.z,A[te+ee+7]=0),x===!0&&(s.fromBufferAttribute(J,oe),A[te+ee+8]=s.x,A[te+ee+9]=s.y,A[te+ee+10]=s.z,A[te+ee+11]=J.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new at(y,R)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function pv(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var hp=new Yt,qf=new ua(1,1),up=new na,dp=new Tl,fp=new aa,Yf=[],Zf=[],Jf=new Float32Array(16),$f=new Float32Array(9),Kf=new Float32Array(4);function vo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=Zf[e];t===void 0&&(t=new Int32Array(e),Zf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function _v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Kf.set(i),n.uniformMatrix2fv(this.addr,!1,Kf),xn(t,i)}}function yv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;$f.set(i),n.uniformMatrix3fv(this.addr,!1,$f),xn(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Jf.set(i),n.uniformMatrix4fv(this.addr,!1,Jf),xn(t,i)}}function bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function Ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qf.compareFunction=au,r=qf):r=hp,t.setTexture2D(e||r,s)}function Iv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||dp,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||fp,s)}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||up,s)}function Uv(n){switch(n){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return vv;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Sv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Ev;case 36294:return Av;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Fv(n,e){n.uniform1fv(this.addr,e)}function Nv(n,e){let t=vo(e,this.size,2);n.uniform2fv(this.addr,t)}function Ov(n,e){let t=vo(e,this.size,3);n.uniform3fv(this.addr,t)}function Bv(n,e){let t=vo(e,this.size,4);n.uniform4fv(this.addr,t)}function zv(n,e){let t=vo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kv(n,e){let t=vo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Vv(n,e){let t=vo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hv(n,e){n.uniform1iv(this.addr,e)}function Gv(n,e){n.uniform2iv(this.addr,e)}function Wv(n,e){n.uniform3iv(this.addr,e)}function Xv(n,e){n.uniform4iv(this.addr,e)}function qv(n,e){n.uniform1uiv(this.addr,e)}function Yv(n,e){n.uniform2uiv(this.addr,e)}function Zv(n,e){n.uniform3uiv(this.addr,e)}function Jv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hp,r[o])}function Kv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dp,r[o])}function jv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fp,r[o])}function Qv(n,e,t){let i=this.cache,s=e.length,r=zc(t,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||up,r[o])}function e_(n){switch(n){case 5126:return Fv;case 35664:return Nv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return kv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}var Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e_(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function jf(n,e){n.seq.push(e),n.map[e.id]=e}function t_(n,e,t){let i=n.name,s=i.length;for(bu.lastIndex=0;;){let r=bu.exec(i),o=bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jf(t,c===void 0?new Su(a,n,e):new wu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Tu(a),jf(t,u)),t=u}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);t_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Qf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n_=37297,i_=0;function s_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ep=new ht;function r_(n){Tt._getMatrix(ep,Tt.workingColorSpace,n);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(n)){case Qo:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+s_(n.getShaderSource(e),a)}else return r}function o_(n,e){let t=r_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function a_(n,e){let t;switch(e){case xf:t="Linear";break;case vf:t="Reinhard";break;case _f:t="Cineon";break;case yf:t="ACESFilmic";break;case bf:t="AgX";break;case Sf:t="Neutral";break;case Mf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new G;function l_(){Tt.getLuminanceCoefficients(Nc);let n=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function h_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function u_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ta(n){return n!==""}function np(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ip(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(d_,p_)}var f_=new Map;function p_(n,e){let t=pt[e];if(t===void 0){let i=f_.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eu(t)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(n){return n.replace(m_,g_)}function g_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function x_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===va?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function v_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case yr:case Mr:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function __(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function y_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $h:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function M_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function b_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=x_(t),c=v_(t),h=__(t),u=y_(t),d=M_(t),p=c_(t),g=h_(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ta).join(`
`),f.length>0&&(f+=`
`)):(m=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),f=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?pt.tonemapping_pars_fragment:"",t.toneMapping!==gs?a_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,o_("linearToOutputTexel",t.outputColorSpace),l_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Eu(o),o=np(o,t),o=ip(o,t),a=Eu(a),a=np(a,t),a=ip(a,t),o=sp(o),a=sp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+o,y=w+f+a,R=Qf(s,s.VERTEX_SHADER,S),A=Qf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",J=s.getShaderInfoLog(R)||"",te=s.getShaderInfoLog(A)||"",oe=k.trim(),ee=J.trim(),he=te.trim(),W=!0,ge=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,A);else{let de=tp(s,R,"vertex"),ve=tp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+oe+`
`+de+`
`+ve)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(ee===""||he==="")&&(ge=!1);ge&&(I.diagnostics={runnable:W,programLog:oe,vertexShader:{log:ee,prefix:m},fragmentShader:{log:he,prefix:f}})}s.deleteShader(R),s.deleteShader(A),O=new xo(s,x),b=u_(s,x)}let O;this.getUniforms=function(){return O===void 0&&C(this),O};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,n_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var S_=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cu(e),t.set(e,i)),i}},Cu=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function w_(n,e,t,i,s,r,o){let a=new ro,l=new Au,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,I,k,J){let te=k.fog,oe=J.geometry,ee=b.isMeshStandardMaterial?k.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||ee),W=he&&he.mapping===_a?he.image.height:null,ge=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let de=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ve=de!==void 0?de.length:0,ze=0;oe.morphAttributes.position!==void 0&&(ze=1),oe.morphAttributes.normal!==void 0&&(ze=2),oe.morphAttributes.color!==void 0&&(ze=3);let tt,Ke,je,se;if(ge){let ae=Yi[ge];tt=ae.vertexShader,Ke=ae.fragmentShader}else tt=b.vertexShader,Ke=b.fragmentShader,l.update(b),je=l.getVertexShaderID(b),se=l.getFragmentShaderID(b);let ce=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Qe=J.isInstancedMesh===!0,Ne=J.isBatchedMesh===!0,it=!!b.map,ke=!!b.matcap,E=!!he,Oe=!!b.aoMap,Fe=!!b.lightMap,$=!!b.bumpMap,ne=!!b.normalMap,le=!!b.displacementMap,ue=!!b.emissiveMap,Me=!!b.metalnessMap,Be=!!b.roughnessMap,Ve=b.anisotropy>0,T=b.clearcoat>0,v=b.dispersion>0,V=b.iridescence>0,j=b.sheen>0,re=b.transmission>0,K=Ve&&!!b.anisotropyMap,Se=T&&!!b.clearcoatMap,ie=T&&!!b.clearcoatNormalMap,De=T&&!!b.clearcoatRoughnessMap,Ae=V&&!!b.iridescenceMap,xe=V&&!!b.iridescenceThicknessMap,Ee=j&&!!b.sheenColorMap,We=j&&!!b.sheenRoughnessMap,Le=!!b.specularMap,Te=!!b.specularColorMap,qe=!!b.specularIntensityMap,L=re&&!!b.transmissionMap,ye=re&&!!b.thicknessMap,P=!!b.gradientMap,H=!!b.alphaMap,U=b.alphaTest>0,F=!!b.alphaHash,Y=!!b.extensions,X=gs;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(X=n.toneMapping);let Q={shaderID:ge,shaderType:b.type,shaderName:b.name,vertexShader:tt,fragmentShader:Ke,defines:b.defines,customVertexShaderID:je,customFragmentShaderID:se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ne,batchingColor:Ne&&J._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&J.instanceColor!==null,instancingMorph:Qe&&J.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:mr,alphaToCoverage:!!b.alphaToCoverage,map:it,matcap:ke,envMap:E,envMapMode:E&&he.mapping,envMapCubeUVHeight:W,aoMap:Oe,lightMap:Fe,bumpMap:$,normalMap:ne,displacementMap:d&&le,emissiveMap:ue,normalMapObjectSpace:ne&&b.normalMapType===Af,normalMapTangentSpace:ne&&b.normalMapType===ou,metalnessMap:Me,roughnessMap:Be,anisotropy:Ve,anisotropyMap:K,clearcoat:T,clearcoatMap:Se,clearcoatNormalMap:ie,clearcoatRoughnessMap:De,dispersion:v,iridescence:V,iridescenceMap:Ae,iridescenceThicknessMap:xe,sheen:j,sheenColorMap:Ee,sheenRoughnessMap:We,specularMap:Le,specularColorMap:Te,specularIntensityMap:qe,transmission:re,transmissionMap:L,thicknessMap:ye,gradientMap:P,opaque:b.transparent===!1&&b.blending===fr&&b.alphaToCoverage===!1,alphaMap:H,alphaTest:U,alphaHash:F,combine:b.combine,mapUv:it&&x(b.map.channel),aoMapUv:Oe&&x(b.aoMap.channel),lightMapUv:Fe&&x(b.lightMap.channel),bumpMapUv:$&&x(b.bumpMap.channel),normalMapUv:ne&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:ue&&x(b.emissiveMap.channel),metalnessMapUv:Me&&x(b.metalnessMap.channel),roughnessMapUv:Be&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Se&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(b.sheenRoughnessMap.channel),specularMapUv:Le&&x(b.specularMap.channel),specularColorMapUv:Te&&x(b.specularColorMap.channel),specularIntensityMapUv:qe&&x(b.specularIntensityMap.channel),transmissionMapUv:L&&x(b.transmissionMap.channel),thicknessMapUv:ye&&x(b.thicknessMap.channel),alphaMapUv:H&&x(b.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(ne||Ve),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!oe.attributes.uv&&(it||H),fog:!!te,useFog:b.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:J.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:ze,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:X,decodeVideoTexture:it&&b.map.isVideoTexture===!0&&Tt.getTransfer(b.map.colorSpace)===It,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(b.emissiveMap.colorSpace)===It,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Y&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&b.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Q.vertexUv1s=c.has(1),Q.vertexUv2s=c.has(2),Q.vertexUv3s=c.has(3),c.clear(),Q}function f(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)_.push(I),_.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(w(_,b),S(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function S(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let _=g[b.type],I;if(_){let k=Yi[_];I=Bf.clone(k.uniforms)}else I=b.uniforms;return I}function R(b,_){let I;for(let k=0,J=h.length;k<J;k++){let te=h[k];if(te.cacheKey===_){I=te,++I.usedTimes;break}}return I===void 0&&(I=new b_(n,_,b,r),h.push(I)),I}function A(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:O}}function T_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function E_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function op(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ap(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,x,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||E_),i.length>1&&i.sort(d||op),s.length>1&&s.sort(d||op)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function A_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new ap,n.set(i,[o])):s>=r.length?(o=new ap,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function C_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new st};break;case"SpotLight":t={position:new G,direction:new G,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function R_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var P_=0;function I_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function D_(n){let e=new C_,t=R_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new St,o=new St;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,S=0,y=0,R=0,A=0,C=0;c.sort(I_);for(let b=0,_=c.length;b<_;b++){let I=c[b],k=I.color,J=I.intensity,te=I.distance,oe=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*J,u+=k.g*J,d+=k.b*J;else if(I.isLightProbe){for(let ee=0;ee<9;ee++)i.probe[ee].addScaledVector(I.sh.coefficients[ee],J);C++}else if(I.isDirectionalLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let he=I.shadow,W=t.get(I);W.shadowIntensity=he.intensity,W.shadowBias=he.bias,W.shadowNormalBias=he.normalBias,W.shadowRadius=he.radius,W.shadowMapSize=he.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=oe,i.directionalShadowMatrix[p]=I.shadow.matrix,w++}i.directional[p]=ee,p++}else if(I.isSpotLight){let ee=e.get(I);ee.position.setFromMatrixPosition(I.matrixWorld),ee.color.copy(k).multiplyScalar(J),ee.distance=te,ee.coneCos=Math.cos(I.angle),ee.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ee.decay=I.decay,i.spot[x]=ee;let he=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,he.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[x]=he.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=he.intensity,W.shadowBias=he.bias,W.shadowNormalBias=he.normalBias,W.shadowRadius=he.radius,W.shadowMapSize=he.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=oe,y++}x++}else if(I.isRectAreaLight){let ee=e.get(I);ee.color.copy(k).multiplyScalar(J),ee.halfWidth.set(I.width*.5,0,0),ee.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=ee,m++}else if(I.isPointLight){let ee=e.get(I);if(ee.color.copy(I.color).multiplyScalar(I.intensity),ee.distance=I.distance,ee.decay=I.decay,I.castShadow){let he=I.shadow,W=t.get(I);W.shadowIntensity=he.intensity,W.shadowBias=he.bias,W.shadowNormalBias=he.normalBias,W.shadowRadius=he.radius,W.shadowMapSize=he.mapSize,W.shadowCameraNear=he.camera.near,W.shadowCameraFar=he.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=oe,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=ee,g++}else if(I.isHemisphereLight){let ee=e.get(I);ee.skyColor.copy(I.color).multiplyScalar(J),ee.groundColor.copy(I.groundColor).multiplyScalar(J),i.hemi[f]=ee,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let O=i.hash;(O.directionalLength!==p||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==m||O.hemiLength!==f||O.numDirectionalShadows!==w||O.numPointShadows!==S||O.numSpotShadows!==y||O.numSpotMaps!==R||O.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+R-A,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,O.directionalLength=p,O.pointLength=g,O.spotLength=x,O.rectAreaLength=m,O.hemiLength=f,O.numDirectionalShadows=w,O.numPointShadows=S,O.numSpotShadows=y,O.numSpotMaps=R,O.numLightProbes=C,i.version=P_++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let S=c[f];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function lp(n){let e=new D_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function L_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lp(n),e.set(s,[a])):r>=o.length?(a=new lp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var U_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function N_(n,e,t){let i=new ao,s=new at,r=new at,o=new Dt,a=new Dl({depthPacking:Ef}),l=new Ll,c={},h=t.maxTextureSize,u={[Ii]:Ln,[Ln]:Ii,[mn]:mn},d=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:U_,fragmentShader:F_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new qn;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nn(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let f=this.type;this.render=function(A,C,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ms),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let J=f!==Wi&&this.type===Wi,te=f===Wi&&this.type!==Wi;for(let oe=0,ee=A.length;oe<ee;oe++){let he=A[oe],W=he.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ge=W.getFrameExtents();if(s.multiply(ge),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ge.x),s.x=r.x*ge.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ge.y),s.y=r.y*ge.y,W.mapSize.y=r.y)),W.map===null||J===!0||te===!0){let ve=this.type!==Wi?{minFilter:ei,magFilter:ei}:{};W.map!==null&&W.map.dispose(),W.map=new Gi(s.x,s.y,ve),W.map.texture.name=he.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let de=W.getViewportCount();for(let ve=0;ve<de;ve++){let ze=W.getViewport(ve);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),k.viewport(o),W.updateMatrices(he,ve),i=W.getFrustum(),y(C,O,W.camera,he,this.type)}W.isPointLightShadow!==!0&&this.type===Wi&&w(W,O),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,_,I)};function w(A,C){let O=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,O,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,O,p,x,null)}function S(A,C,O,b){let _=null,I=O.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)_=I;else if(_=O.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=_.uuid,J=C.uuid,te=c[k];te===void 0&&(te={},c[k]=te);let oe=te[J];oe===void 0&&(oe=_.clone(),te[J]=oe,C.addEventListener("dispose",R)),_=oe}if(_.visible=C.visible,_.wireframe=C.wireframe,b===Wi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,O.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=n.properties.get(_);k.light=O}return _}function y(A,C,O,b,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Wi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,A.matrixWorld);let J=e.update(A),te=A.material;if(Array.isArray(te)){let oe=J.groups;for(let ee=0,he=oe.length;ee<he;ee++){let W=oe[ee],ge=te[W.materialIndex];if(ge&&ge.visible){let de=S(A,ge,b,_);A.onBeforeShadow(n,A,C,O,J,de,W),n.renderBufferDirect(O,null,J,de,A,W),A.onAfterShadow(n,A,C,O,J,de,W)}}}else if(te.visible){let oe=S(A,te,b,_);A.onBeforeShadow(n,A,C,O,J,oe,null),n.renderBufferDirect(O,null,J,oe,A,null),A.onAfterShadow(n,A,C,O,J,oe,null)}}let k=A.children;for(let J=0,te=k.length;J<te;J++)y(k[J],C,O,b,_)}function R(A){A.target.removeEventListener("dispose",R);for(let O in c){let b=c[O],_=A.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var O_={[Wl]:Xl,[ql]:Jl,[Yl]:$l,[pr]:Zl,[Xl]:Wl,[Jl]:ql,[$l]:Yl,[Zl]:pr};function B_(n,e){function t(){let L=!1,ye=new Dt,P=null,H=new Dt(0,0,0,0);return{setMask:function(U){P!==U&&!L&&(n.colorMask(U,U,U,U),P=U)},setLocked:function(U){L=U},setClear:function(U,F,Y,X,Q){Q===!0&&(U*=X,F*=X,Y*=X),ye.set(U,F,Y,X),H.equals(ye)===!1&&(n.clearColor(U,F,Y,X),H.copy(ye))},reset:function(){L=!1,P=null,H.set(-1,0,0,0)}}}function i(){let L=!1,ye=!1,P=null,H=null,U=null;return{setReversed:function(F){if(ye!==F){let Y=e.get("EXT_clip_control");F?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),ye=F;let X=U;U=null,this.setClear(X)}},getReversed:function(){return ye},setTest:function(F){F?ce(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(F){P!==F&&!L&&(n.depthMask(F),P=F)},setFunc:function(F){if(ye&&(F=O_[F]),H!==F){switch(F){case Wl:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case ql:n.depthFunc(n.LESS);break;case pr:n.depthFunc(n.LEQUAL);break;case Yl:n.depthFunc(n.EQUAL);break;case Zl:n.depthFunc(n.GEQUAL);break;case Jl:n.depthFunc(n.GREATER);break;case $l:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}H=F}},setLocked:function(F){L=F},setClear:function(F){U!==F&&(ye&&(F=1-F),n.clearDepth(F),U=F)},reset:function(){L=!1,P=null,H=null,U=null,ye=!1}}}function s(){let L=!1,ye=null,P=null,H=null,U=null,F=null,Y=null,X=null,Q=null;return{setTest:function(ae){L||(ae?ce(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(ae){ye!==ae&&!L&&(n.stencilMask(ae),ye=ae)},setFunc:function(ae,fe,me){(P!==ae||H!==fe||U!==me)&&(n.stencilFunc(ae,fe,me),P=ae,H=fe,U=me)},setOp:function(ae,fe,me){(F!==ae||Y!==fe||X!==me)&&(n.stencilOp(ae,fe,me),F=ae,Y=fe,X=me)},setLocked:function(ae){L=ae},setClear:function(ae){Q!==ae&&(n.clearStencil(ae),Q=ae)},reset:function(){L=!1,ye=null,P=null,H=null,U=null,F=null,Y=null,X=null,Q=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,S=null,y=null,R=null,A=null,C=new st(0,0,0),O=0,b=!1,_=null,I=null,k=null,J=null,te=null,oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,he=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(W)[1]),ee=he>=1):W.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),ee=he>=2);let ge=null,de={},ve=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),tt=new Dt().fromArray(ve),Ke=new Dt().fromArray(ze);function je(L,ye,P,H){let U=new Uint8Array(4),F=n.createTexture();n.bindTexture(L,F),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Y=0;Y<P;Y++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,H,0,n.RGBA,n.UNSIGNED_BYTE,U):n.texImage2D(ye+Y,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,U);return F}let se={};se[n.TEXTURE_2D]=je(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(pr),$(!1),ne(qh),ce(n.CULL_FACE),Oe(ms);function ce(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ie(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Qe(L,ye){return u[L]!==ye?(n.bindFramebuffer(L,ye),u[L]=ye,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ne(L,ye){let P=p,H=!1;if(L){P=d.get(ye),P===void 0&&(P=[],d.set(ye,P));let U=L.textures;if(P.length!==U.length||P[0]!==n.COLOR_ATTACHMENT0){for(let F=0,Y=U.length;F<Y;F++)P[F]=n.COLOR_ATTACHMENT0+F;P.length=U.length,H=!0}}else P[0]!==n.BACK&&(P[0]=n.BACK,H=!0);H&&n.drawBuffers(P)}function it(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let ke={[ks]:n.FUNC_ADD,[Kd]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};ke[Qd]=n.MIN,ke[ef]=n.MAX;let E={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[yl]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[ff]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(L,ye,P,H,U,F,Y,X,Q,ae){if(L===ms){x===!0&&(Ie(n.BLEND),x=!1);return}if(x===!1&&(ce(n.BLEND),x=!0),L!==$d){if(L!==m||ae!==b){if((f!==ks||y!==ks)&&(n.blendEquation(n.FUNC_ADD),f=ks,y=ks),ae)switch(L){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yh:n.blendFunc(n.ONE,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,S=null,R=null,A=null,C.set(0,0,0),O=0,m=L,b=ae}return}U=U||ye,F=F||P,Y=Y||H,(ye!==f||U!==y)&&(n.blendEquationSeparate(ke[ye],ke[U]),f=ye,y=U),(P!==w||H!==S||F!==R||Y!==A)&&(n.blendFuncSeparate(E[P],E[H],E[F],E[Y]),w=P,S=H,R=F,A=Y),(X.equals(C)===!1||Q!==O)&&(n.blendColor(X.r,X.g,X.b,Q),C.copy(X),O=Q),m=L,b=!1}function Fe(L,ye){L.side===mn?Ie(n.CULL_FACE):ce(n.CULL_FACE);let P=L.side===Ln;ye&&(P=!P),$(P),L.blending===fr&&L.transparent===!1?Oe(ms):Oe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let H=L.stencilWrite;a.setTest(H),H&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(L){_!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),_=L)}function ne(L){L!==Yd?(ce(n.CULL_FACE),L!==I&&(L===qh?n.cullFace(n.BACK):L===Zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),I=L}function le(L){L!==k&&(ee&&n.lineWidth(L),k=L)}function ue(L,ye,P){L?(ce(n.POLYGON_OFFSET_FILL),(J!==ye||te!==P)&&(n.polygonOffset(ye,P),J=ye,te=P)):Ie(n.POLYGON_OFFSET_FILL)}function Me(L){L?ce(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function Be(L){L===void 0&&(L=n.TEXTURE0+oe-1),ge!==L&&(n.activeTexture(L),ge=L)}function Ve(L,ye,P){P===void 0&&(ge===null?P=n.TEXTURE0+oe-1:P=ge);let H=de[P];H===void 0&&(H={type:void 0,texture:void 0},de[P]=H),(H.type!==L||H.texture!==ye)&&(ge!==P&&(n.activeTexture(P),ge=P),n.bindTexture(L,ye||se[L]),H.type=L,H.texture=ye)}function T(){let L=de[ge];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(L){tt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function We(L){Ke.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Ke.copy(L))}function Le(L,ye){let P=c.get(ye);P===void 0&&(P=new WeakMap,c.set(ye,P));let H=P.get(L);H===void 0&&(H=n.getUniformBlockIndex(ye,L.name),P.set(L,H))}function Te(L,ye){let H=c.get(ye).get(L);l.get(ye)!==H&&(n.uniformBlockBinding(ye,H,L.__bindingPointIndex),l.set(ye,H))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ge=null,de={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,S=null,y=null,R=null,A=null,C=new st(0,0,0),O=0,b=!1,_=null,I=null,k=null,J=null,te=null,tt.set(0,0,n.canvas.width,n.canvas.height),Ke.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ie,bindFramebuffer:Qe,drawBuffers:Ne,useProgram:it,setBlending:Oe,setMaterial:Fe,setFlipSided:$,setCullFace:ne,setLineWidth:le,setPolygonOffset:ue,setScissorTest:Me,activeTexture:Be,bindTexture:Ve,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:V,texImage2D:Ae,texImage3D:xe,updateUBOMapping:Le,uniformBlockBinding:Te,texStorage2D:ie,texStorage3D:De,texSubImage2D:j,texSubImage3D:re,compressedTexSubImage2D:K,compressedTexSubImage3D:Se,scissor:Ee,viewport:We,reset:qe}}function z_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):ta("canvas")}function x(T,v,V){let j=1,re=Ve(T);if((re.width>V||re.height>V)&&(j=V/Math.max(re.width,re.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(j*re.width),Se=Math.floor(j*re.height);u===void 0&&(u=g(K,Se));let ie=v?g(K,Se):u;return ie.width=K,ie.height=Se,ie.getContext("2d").drawImage(T,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+K+"x"+Se+")."),ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,v,V,j,re=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=v;if(v===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),v===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){let Se=re?Qo:Tt.getTransfer(j);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Se===It?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(T,v){let V;return T?v===null||v===Xs||v===uo?V=n.DEPTH24_STENCIL8:v===qi?V=n.DEPTH32F_STENCIL8:v===co&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xs||v===uo?V=n.DEPTH_COMPONENT24:v===qi?V=n.DEPTH_COMPONENT32F:v===co&&(V=n.DEPTH_COMPONENT16),V}function R(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ei&&T.minFilter!==Wn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){let v=T.target;v.removeEventListener("dispose",A),O(v),v.isVideoTexture&&h.delete(v)}function C(T){let v=T.target;v.removeEventListener("dispose",C),_(v)}function O(T){let v=i.get(T);if(v.__webglInit===void 0)return;let V=T.source,j=d.get(V);if(j){let re=j[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(T),Object.keys(j).length===0&&d.delete(V)}i.remove(T)}function b(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let V=T.source,j=d.get(V);delete j[v.__cacheKey],o.memory.textures--}function _(T){let v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let re=0;re<v.__webglFramebuffer[j].length;re++)n.deleteFramebuffer(v.__webglFramebuffer[j][re]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=T.textures;for(let j=0,re=V.length;j<re;j++){let K=i.get(V[j]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(T)}let I=0;function k(){I=0}function J(){let T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function te(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function oe(T,v){let V=i.get(T);if(T.isVideoTexture&&Me(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&V.__version!==T.version){let j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(V,T,v);return}}else T.isExternalTexture&&(V.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function ee(T,v){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){se(V,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function he(T,v){let V=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){se(V,T,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function W(T,v){let V=i.get(T);if(T.version>0&&V.__version!==T.version){ce(V,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let ge={[us]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[Qr]:n.MIRRORED_REPEAT},de={[ei]:n.NEAREST,[wf]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[Wn]:n.LINEAR,[Ql]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},ve={[Cf]:n.NEVER,[Uf]:n.ALWAYS,[Rf]:n.LESS,[au]:n.LEQUAL,[Pf]:n.EQUAL,[Lf]:n.GEQUAL,[If]:n.GREATER,[Df]:n.NOTEQUAL};function ze(T,v){if(v.type===qi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Wn||v.magFilter===Ql||v.magFilter===ya||v.magFilter===Xi||v.minFilter===Wn||v.minFilter===Ql||v.minFilter===ya||v.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ge[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ge[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ge[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ve[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ei||v.minFilter!==ya&&v.minFilter!==Xi||v.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function tt(T,v){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));let j=v.source,re=d.get(j);re===void 0&&(re={},d.set(j,re));let K=te(v);if(K!==T.__cacheKey){re[K]===void 0&&(re[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[K].usedTimes++;let Se=re[T.__cacheKey];Se!==void 0&&(re[T.__cacheKey].usedTimes--,Se.usedTimes===0&&b(v)),T.__cacheKey=K,T.__webglTexture=re[K].texture}return V}function Ke(T,v,V){return Math.floor(Math.floor(T/V)/v)}function je(T,v,V,j){let K=T.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,j,v.data);else{K.sort((xe,Ee)=>xe.start-Ee.start);let Se=0;for(let xe=1;xe<K.length;xe++){let Ee=K[Se],We=K[xe],Le=Ee.start+Ee.count,Te=Ke(We.start,v.width,4),qe=Ke(Ee.start,v.width,4);We.start<=Le+1&&Te===qe&&Ke(We.start+We.count-1,v.width,4)===Te?Ee.count=Math.max(Ee.count,We.start+We.count-Ee.start):(++Se,K[Se]=We)}K.length=Se+1;let ie=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let xe=0,Ee=K.length;xe<Ee;xe++){let We=K[xe],Le=Math.floor(We.start/4),Te=Math.ceil(We.count/4),qe=Le%v.width,L=Math.floor(Le/v.width),ye=Te,P=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,qe,L,ye,P,V,j,v.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function se(T,v,V){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);let re=tt(T,v),K=v.source;t.bindTexture(j,T.__webglTexture,n.TEXTURE0+V);let Se=i.get(K);if(K.version!==Se.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let ie=Tt.getPrimaries(Tt.workingColorSpace),De=v.colorSpace===xs?null:Tt.getPrimaries(v.colorSpace),Ae=v.colorSpace===xs||ie===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let xe=x(v.image,!1,s.maxTextureSize);xe=Be(v,xe);let Ee=r.convert(v.format,v.colorSpace),We=r.convert(v.type),Le=S(v.internalFormat,Ee,We,v.colorSpace,v.isVideoTexture);ze(j,v);let Te,qe=v.mipmaps,L=v.isVideoTexture!==!0,ye=Se.__version===void 0||re===!0,P=K.dataReady,H=R(v,xe);if(v.isDepthTexture)Le=y(v.format===fo,v.type),ye&&(L?t.texStorage2D(n.TEXTURE_2D,1,Le,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Ee,We,null));else if(v.isDataTexture)if(qe.length>0){L&&ye&&t.texStorage2D(n.TEXTURE_2D,H,Le,qe[0].width,qe[0].height);for(let U=0,F=qe.length;U<F;U++)Te=qe[U],L?P&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,Te.width,Te.height,Ee,We,Te.data):t.texImage2D(n.TEXTURE_2D,U,Le,Te.width,Te.height,0,Ee,We,Te.data);v.generateMipmaps=!1}else L?(ye&&t.texStorage2D(n.TEXTURE_2D,H,Le,xe.width,xe.height),P&&je(v,xe,Ee,We)):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Ee,We,xe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){L&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,H,Le,qe[0].width,qe[0].height,xe.depth);for(let U=0,F=qe.length;U<F;U++)if(Te=qe[U],v.format!==ni)if(Ee!==null)if(L){if(P)if(v.layerUpdates.size>0){let Y=gu(Te.width,Te.height,v.format,v.type);for(let X of v.layerUpdates){let Q=Te.data.subarray(X*Y/Te.data.BYTES_PER_ELEMENT,(X+1)*Y/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,X,Te.width,Te.height,1,Ee,Q)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,Te.width,Te.height,xe.depth,Ee,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,U,Le,Te.width,Te.height,xe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,U,0,0,0,Te.width,Te.height,xe.depth,Ee,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,U,Le,Te.width,Te.height,xe.depth,0,Ee,We,Te.data)}else{L&&ye&&t.texStorage2D(n.TEXTURE_2D,H,Le,qe[0].width,qe[0].height);for(let U=0,F=qe.length;U<F;U++)Te=qe[U],v.format!==ni?Ee!==null?L?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,U,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,U,Le,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?P&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,Te.width,Te.height,Ee,We,Te.data):t.texImage2D(n.TEXTURE_2D,U,Le,Te.width,Te.height,0,Ee,We,Te.data)}else if(v.isDataArrayTexture)if(L){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,H,Le,xe.width,xe.height,xe.depth),P)if(v.layerUpdates.size>0){let U=gu(xe.width,xe.height,v.format,v.type);for(let F of v.layerUpdates){let Y=xe.data.subarray(F*U/xe.data.BYTES_PER_ELEMENT,(F+1)*U/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,F,xe.width,xe.height,1,Ee,We,Y)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ee,We,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,xe.width,xe.height,xe.depth,0,Ee,We,xe.data);else if(v.isData3DTexture)L?(ye&&t.texStorage3D(n.TEXTURE_3D,H,Le,xe.width,xe.height,xe.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ee,We,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,xe.width,xe.height,xe.depth,0,Ee,We,xe.data);else if(v.isFramebufferTexture){if(ye)if(L)t.texStorage2D(n.TEXTURE_2D,H,Le,xe.width,xe.height);else{let U=xe.width,F=xe.height;for(let Y=0;Y<H;Y++)t.texImage2D(n.TEXTURE_2D,Y,Le,U,F,0,Ee,We,null),U>>=1,F>>=1}}else if(qe.length>0){if(L&&ye){let U=Ve(qe[0]);t.texStorage2D(n.TEXTURE_2D,H,Le,U.width,U.height)}for(let U=0,F=qe.length;U<F;U++)Te=qe[U],L?P&&t.texSubImage2D(n.TEXTURE_2D,U,0,0,Ee,We,Te):t.texImage2D(n.TEXTURE_2D,U,Le,Ee,We,Te);v.generateMipmaps=!1}else if(L){if(ye){let U=Ve(xe);t.texStorage2D(n.TEXTURE_2D,H,Le,U.width,U.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,We,xe)}else t.texImage2D(n.TEXTURE_2D,0,Le,Ee,We,xe);m(v)&&f(j),Se.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ce(T,v,V){if(v.image.length!==6)return;let j=tt(T,v),re=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+V);let K=i.get(re);if(re.version!==K.__version||j===!0){t.activeTexture(n.TEXTURE0+V);let Se=Tt.getPrimaries(Tt.workingColorSpace),ie=v.colorSpace===xs?null:Tt.getPrimaries(v.colorSpace),De=v.colorSpace===xs||Se===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,xe=v.image[0]&&v.image[0].isDataTexture,Ee=[];for(let F=0;F<6;F++)!Ae&&!xe?Ee[F]=x(v.image[F],!0,s.maxCubemapSize):Ee[F]=xe?v.image[F].image:v.image[F],Ee[F]=Be(v,Ee[F]);let We=Ee[0],Le=r.convert(v.format,v.colorSpace),Te=r.convert(v.type),qe=S(v.internalFormat,Le,Te,v.colorSpace),L=v.isVideoTexture!==!0,ye=K.__version===void 0||j===!0,P=re.dataReady,H=R(v,We);ze(n.TEXTURE_CUBE_MAP,v);let U;if(Ae){L&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,H,qe,We.width,We.height);for(let F=0;F<6;F++){U=Ee[F].mipmaps;for(let Y=0;Y<U.length;Y++){let X=U[Y];v.format!==ni?Le!==null?L?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y,0,0,X.width,X.height,Le,X.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y,qe,X.width,X.height,0,X.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y,0,0,X.width,X.height,Le,Te,X.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y,qe,X.width,X.height,0,Le,Te,X.data)}}}else{if(U=v.mipmaps,L&&ye){U.length>0&&H++;let F=Ve(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,H,qe,F.width,F.height)}for(let F=0;F<6;F++)if(xe){L?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Ee[F].width,Ee[F].height,Le,Te,Ee[F].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,qe,Ee[F].width,Ee[F].height,0,Le,Te,Ee[F].data);for(let Y=0;Y<U.length;Y++){let Q=U[Y].image[F].image;L?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y+1,0,0,Q.width,Q.height,Le,Te,Q.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y+1,qe,Q.width,Q.height,0,Le,Te,Q.data)}}else{L?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Le,Te,Ee[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,qe,Le,Te,Ee[F]);for(let Y=0;Y<U.length;Y++){let X=U[Y];L?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y+1,0,0,Le,Te,X.image[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y+1,qe,Le,Te,X.image[F])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),K.__version=re.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ie(T,v,V,j,re,K){let Se=r.convert(V.format,V.colorSpace),ie=r.convert(V.type),De=S(V.internalFormat,Se,ie,V.colorSpace),Ae=i.get(v),xe=i.get(V);if(xe.__renderTarget=v,!Ae.__hasExternalTextures){let Ee=Math.max(1,v.width>>K),We=Math.max(1,v.height>>K);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,K,De,Ee,We,v.depth,0,Se,ie,null):t.texImage2D(re,K,De,Ee,We,0,Se,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ue(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,re,xe.__webglTexture,0,le(v)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,re,xe.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Qe(T,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let j=v.depthTexture,re=j&&j.isDepthTexture?j.type:null,K=y(v.stencilBuffer,re),Se=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=le(v);ue(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,K,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,T)}else{let j=v.textures;for(let re=0;re<j.length;re++){let K=j[re],Se=r.convert(K.format,K.colorSpace),ie=r.convert(K.type),De=S(K.internalFormat,Se,ie,K.colorSpace),Ae=le(v);V&&ue(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,De,v.width,v.height):ue(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,De,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,De,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),oe(v.depthTexture,0);let re=j.__webglTexture,K=le(v);if(v.depthTexture.format===eo)ue(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(v.depthTexture.format===fo)ue(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function it(T){let v=i.get(T),V=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",re)};j.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=j}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let j=T.texture.mipmaps;j&&j.length>0?Ne(v.__webglFramebuffer[0],T):Ne(v.__webglFramebuffer,T)}else if(V){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),Qe(v.__webglDepthbuffer[j],T,!1);else{let re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}else{let j=T.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Qe(v.__webglDepthbuffer,T,!1);else{let re=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,v,V){let j=i.get(T);v!==void 0&&Ie(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&it(T)}function E(T){let v=T.texture,V=i.get(T),j=i.get(v);T.addEventListener("dispose",C);let re=T.textures,K=T.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[ie]=[];for(let De=0;De<v.mipmaps.length;De++)V.__webglFramebuffer[ie][De]=n.createFramebuffer()}else V.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)V.__webglFramebuffer[ie]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ie=0,De=re.length;ie<De;ie++){let Ae=i.get(re[ie]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&ue(T)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ie=0;ie<re.length;ie++){let De=re[ie];V.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[ie]);let Ae=r.convert(De.format,De.colorSpace),xe=r.convert(De.type),Ee=S(De.internalFormat,Ae,xe,De.colorSpace,T.isXRRenderTarget===!0),We=le(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ee,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,V.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Qe(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ze(n.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)Ie(V.__webglFramebuffer[ie][De],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,De);else Ie(V.__webglFramebuffer[ie],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(v)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ie=0,De=re.length;ie<De;ie++){let Ae=re[ie],xe=i.get(Ae),Ee=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ee=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,xe.__webglTexture),ze(Ee,Ae),Ie(V.__webglFramebuffer,T,Ae,n.COLOR_ATTACHMENT0+ie,Ee,0),m(Ae)&&f(Ee)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,j.__webglTexture),ze(ie,v),v.mipmaps&&v.mipmaps.length>0)for(let De=0;De<v.mipmaps.length;De++)Ie(V.__webglFramebuffer[De],T,v,n.COLOR_ATTACHMENT0,ie,De);else Ie(V.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ie,0);m(v)&&f(ie),t.unbindTexture()}T.depthBuffer&&it(T)}function Oe(T){let v=T.textures;for(let V=0,j=v.length;V<j;V++){let re=v[V];if(m(re)){let K=w(T),Se=i.get(re).__webglTexture;t.bindTexture(K,Se),f(K),t.unbindTexture()}}}let Fe=[],$=[];function ne(T){if(T.samples>0){if(ue(T)===!1){let v=T.textures,V=T.width,j=T.height,re=n.COLOR_BUFFER_BIT,K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(T),ie=v.length>1;if(ie)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let De=T.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let xe=i.get(v[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xe,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,re,n.NEAREST),l===!0&&(Fe.length=0,$.length=0,Fe.push(n.COLOR_ATTACHMENT0+Ae),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Fe.push(K),$.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Se.__webglColorRenderbuffer[Ae]);let xe=i.get(v[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function le(T){return Math.min(s.maxSamples,T.samples)}function ue(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Me(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Be(T,v){let V=T.colorSpace,j=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==mr&&V!==xs&&(Tt.getTransfer(V)===It?(j!==ni||re!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Ve(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=k,this.setTexture2D=oe,this.setTexture2DArray=ee,this.setTexture3D=he,this.setTextureCube=W,this.rebindTextures=ke,this.setupRenderTarget=E,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=ue}function k_(n,e){function t(i,s=xs){let r,o=Tt.getTransfer(s);if(i===Di)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===ec)return n.INT;if(i===Xs)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===ho)return n.HALF_FLOAT;if(i===nu)return n.ALPHA;if(i===iu)return n.RGB;if(i===ni)return n.RGBA;if(i===eo)return n.DEPTH_COMPONENT;if(i===fo)return n.DEPTH_STENCIL;if(i===su)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===ru)return n.RG;if(i===sc)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===Ma||i===ba||i===Sa||i===wa)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===ac||i===lc||i===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===uc||i===dc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===uc)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ec)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Cc||i===Rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Ic||i===Dc||i===Lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Dn({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nn(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends ds{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ru,f={},w=t.getContextAttributes(),S=null,y=null,R=[],A=[],C=new at,O=null,b=new Nn;b.viewport=new Dt;let _=new Nn;_.viewport=new Dt;let I=[b,_],k=new Gl,J=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ce=R[se];return ce===void 0&&(ce=new oo,R[se]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(se){let ce=R[se];return ce===void 0&&(ce=new oo,R[se]=ce),ce.getGripSpace()},this.getHand=function(se){let ce=R[se];return ce===void 0&&(ce=new oo,R[se]=ce),ce.getHandSpace()};function oe(se){let ce=A.indexOf(se.inputSource);if(ce===-1)return;let Ie=R[ce];Ie!==void 0&&(Ie.update(se.inputSource,se.frame,c||o),Ie.dispatchEvent({type:se.type,data:se.inputSource}))}function ee(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",he);for(let se=0;se<R.length;se++){let ce=A[se];ce!==null&&(A[se]=null,R[se].disconnect(ce))}J=null,te=null,m.reset();for(let se in f)delete f[se];e.setRenderTarget(S),p=null,d=null,u=null,s=null,y=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",he),w.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Qe=null,Ne=null;w.depth&&(Ne=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=w.stencil?fo:eo,Qe=w.stencil?uo:Xs);let it={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gi(d.textureWidth,d.textureHeight,{format:ni,type:Di,depthTexture:new ua(d.textureWidth,d.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ie={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Gi(p.framebufferWidth,p.framebufferHeight,{format:ni,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(se){for(let ce=0;ce<se.removed.length;ce++){let Ie=se.removed[ce],Qe=A.indexOf(Ie);Qe>=0&&(A[Qe]=null,R[Qe].disconnect(Ie))}for(let ce=0;ce<se.added.length;ce++){let Ie=se.added[ce],Qe=A.indexOf(Ie);if(Qe===-1){for(let it=0;it<R.length;it++)if(it>=A.length){A.push(Ie),Qe=it;break}else if(A[it]===null){A[it]=Ie,Qe=it;break}if(Qe===-1)break}let Ne=R[Qe];Ne&&Ne.connect(Ie)}}let W=new G,ge=new G;function de(se,ce,Ie){W.setFromMatrixPosition(ce.matrixWorld),ge.setFromMatrixPosition(Ie.matrixWorld);let Qe=W.distanceTo(ge),Ne=ce.projectionMatrix.elements,it=Ie.projectionMatrix.elements,ke=Ne[14]/(Ne[10]-1),E=Ne[14]/(Ne[10]+1),Oe=(Ne[9]+1)/Ne[5],Fe=(Ne[9]-1)/Ne[5],$=(Ne[8]-1)/Ne[0],ne=(it[8]+1)/it[0],le=ke*$,ue=ke*ne,Me=Qe/(-$+ne),Be=Me*-$;if(ce.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Be),se.translateZ(Me),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ne[10]===-1)se.projectionMatrix.copy(ce.projectionMatrix),se.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let Ve=ke+Me,T=E+Me,v=le-Be,V=ue+(Qe-Be),j=Oe*E/T*Ve,re=Fe*E/T*Ve;se.projectionMatrix.makePerspective(v,V,j,re,Ve,T),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ve(se,ce){ce===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ce.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let ce=se.near,Ie=se.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),k.near=_.near=b.near=ce,k.far=_.far=b.far=Ie,(J!==k.near||te!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),J=k.near,te=k.far),k.layers.mask=se.layers.mask|6,b.layers.mask=k.layers.mask&3,_.layers.mask=k.layers.mask&5;let Qe=se.parent,Ne=k.cameras;ve(k,Qe);for(let it=0;it<Ne.length;it++)ve(Ne[it],Qe);Ne.length===2?de(k,b,_):k.projectionMatrix.copy(b.projectionMatrix),ze(se,k,Qe)};function ze(se,ce,Ie){Ie===null?se.matrix.copy(ce.matrixWorld):(se.matrix.copy(Ie.matrixWorld),se.matrix.invert(),se.matrix.multiply(ce.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(ce.projectionMatrix),se.projectionMatrixInverse.copy(ce.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=to*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(se){return f[se]};let tt=null;function Ke(se,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){let Ie=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Qe=!1;Ie.length!==k.cameras.length&&(k.cameras.length=0,Qe=!0);for(let E=0;E<Ie.length;E++){let Oe=Ie[E],Fe=null;if(p!==null)Fe=p.getViewport(Oe);else{let ne=u.getViewSubImage(d,Oe);Fe=ne.viewport,E===0&&(e.setRenderTargetTextures(y,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(y))}let $=I[E];$===void 0&&($=new Nn,$.layers.enable(E),$.viewport=new Dt,I[E]=$),$.matrix.fromArray(Oe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Oe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),E===0&&(k.matrix.copy($.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Qe===!0&&k.cameras.push($)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let E=u.getDepthInformation(Ie[0]);E&&E.isValid&&E.texture&&m.init(E,s.renderState)}if(Ne&&Ne.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let E=0;E<Ie.length;E++){let Oe=Ie[E].camera;if(Oe){let Fe=f[Oe];Fe||(Fe=new da,f[Oe]=Fe);let $=u.getCameraImage(Oe);Fe.sourceTexture=$}}}}for(let Ie=0;Ie<R.length;Ie++){let Qe=A[Ie],Ne=R[Ie];Qe!==null&&Ne!==void 0&&Ne.update(Qe,ce,c||o)}tt&&tt(se,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}let je=new cp;je.setAnimationLoop(Ke),this.setAnimationLoop=function(se){tt=se},this.dispose=function(){}}},Tr=new ti,G_=new St;function W_(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,du(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,w,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ln&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ln&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,Tr.copy(y),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Tr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ln&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let y=S.program;i.uniformBlockBinding(w,y)}function c(w,S){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(w,R);let A=e.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let S=u();w.__bindingPointIndex=S;let y=n.createBuffer(),R=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],y=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,C=y.length;A<C;A++){let O=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,_=O.length;b<_;b++){let I=O[b];if(p(I,A,b,R)===!0){let k=I.__offset,J=Array.isArray(I.value)?I.value:[I.value],te=0;for(let oe=0;oe<J.length;oe++){let ee=J[oe],he=x(ee);typeof ee=="number"||typeof ee=="boolean"?(I.__data[0]=ee,n.bufferSubData(n.UNIFORM_BUFFER,k+te,I.__data)):ee.isMatrix3?(I.__data[0]=ee.elements[0],I.__data[1]=ee.elements[1],I.__data[2]=ee.elements[2],I.__data[3]=0,I.__data[4]=ee.elements[3],I.__data[5]=ee.elements[4],I.__data[6]=ee.elements[5],I.__data[7]=0,I.__data[8]=ee.elements[6],I.__data[9]=ee.elements[7],I.__data[10]=ee.elements[8],I.__data[11]=0):(ee.toArray(I.__data,te),te+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,S,y,R){let A=w.value,C=S+"_"+y;if(R[C]===void 0)return typeof A=="number"||typeof A=="boolean"?R[C]=A:R[C]=A.clone(),!0;{let O=R[C];if(typeof A=="number"||typeof A=="boolean"){if(O!==A)return R[C]=A,!0}else if(O.equals(A)===!1)return O.copy(A),!0}return!1}function g(w){let S=w.uniforms,y=0,R=16;for(let C=0,O=S.length;C<O;C++){let b=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,I=b.length;_<I;_++){let k=b[_],J=Array.isArray(k.value)?k.value:[k.value];for(let te=0,oe=J.length;te<oe;te++){let ee=J[te],he=x(ee),W=y%R,ge=W%he.boundary,de=W+ge;y+=ge,de!==0&&R-de<he.storage&&(y+=R-de),k.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=he.storage}}}let A=y%R;return A>0&&(y+=R-A),w.__size=y,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Bc=class{constructor(e={}){let{canvas:t=Ff(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=hn;let A=0,C=0,O=null,b=-1,_=null,I=new Dt,k=new Dt,J=null,te=new st(0),oe=0,ee=t.width,he=t.height,W=1,ge=null,de=null,ve=new Dt(0,0,ee,he),ze=new Dt(0,0,ee,he),tt=!1,Ke=new ao,je=!1,se=!1,ce=new St,Ie=new G,Qe=new Dt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ke(){return O===null?W:1}let E=i;function Oe(M,D){return t.getContext(M,D)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",P,!1),t.addEventListener("webglcontextrestored",H,!1),t.addEventListener("webglcontextcreationerror",U,!1),E===null){let D="webgl2";if(E=Oe(D,M),E===null)throw Oe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Fe,$,ne,le,ue,Me,Be,Ve,T,v,V,j,re,K,Se,ie,De,Ae,xe,Ee,We,Le,Te,qe;function L(){Fe=new cv(E),Fe.init(),Le=new k_(E,Fe),$=new nv(E,Fe,e,Le),ne=new B_(E,Fe),$.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),le=new dv(E),ue=new T_,Me=new z_(E,Fe,ne,ue,$,Le,le),Be=new sv(y),Ve=new lv(y),T=new vg(E),Te=new ev(E,T),v=new hv(E,T,le,Te),V=new pv(E,v,T,le),xe=new fv(E,$,Me),ie=new iv(ue),j=new w_(y,Be,Ve,Fe,$,Te,ie),re=new W_(y,ue),K=new A_,Se=new L_(Fe),Ae=new Qx(y,Be,Ve,ne,V,p,l),De=new N_(y,V,$),qe=new X_(E,le,$,ne),Ee=new tv(E,Fe,le),We=new uv(E,Fe,le),le.programs=j.programs,y.capabilities=$,y.extensions=Fe,y.properties=ue,y.renderLists=K,y.shadowMap=De,y.state=ne,y.info=le}L();let ye=new Pu(y,E);this.xr=ye,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let M=Fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize(ee,he,!1))},this.getSize=function(M){return M.set(ee,he)},this.setSize=function(M,D,Z=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ee=M,he=D,t.width=Math.floor(M*W),t.height=Math.floor(D*W),Z===!0&&(t.style.width=M+"px",t.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(ee*W,he*W).floor()},this.setDrawingBufferSize=function(M,D,Z){ee=M,he=D,W=Z,t.width=Math.floor(M*Z),t.height=Math.floor(D*Z),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(ve)},this.setViewport=function(M,D,Z,q){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,D,Z,q),ne.viewport(I.copy(ve).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(ze)},this.setScissor=function(M,D,Z,q){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,D,Z,q),ne.scissor(k.copy(ze).multiplyScalar(W).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){ne.setScissorTest(tt=M)},this.setOpaqueSort=function(M){ge=M},this.setTransparentSort=function(M){de=M},this.getClearColor=function(M){return M.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,Z=!0){let q=0;if(M){let N=!1;if(O!==null){let pe=O.texture.format;N=pe===rc||pe===sc||pe===ic}if(N){let pe=O.texture.type,we=pe===Di||pe===Xs||pe===co||pe===uo||pe===tc||pe===nc,Ue=Ae.getClearColor(),Pe=Ae.getClearAlpha(),Ze=Ue.r,et=Ue.g,Xe=Ue.b;we?(g[0]=Ze,g[1]=et,g[2]=Xe,g[3]=Pe,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=Ze,x[1]=et,x[2]=Xe,x[3]=Pe,E.clearBufferiv(E.COLOR,0,x))}else q|=E.COLOR_BUFFER_BIT}D&&(q|=E.DEPTH_BUFFER_BIT),Z&&(q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",P,!1),t.removeEventListener("webglcontextrestored",H,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Ae.dispose(),K.dispose(),Se.dispose(),ue.dispose(),Be.dispose(),Ve.dispose(),V.dispose(),Te.dispose(),qe.dispose(),j.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",me),ye.removeEventListener("sessionend",_e),be.stop()};function P(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let M=le.autoReset,D=De.enabled,Z=De.autoUpdate,q=De.needsUpdate,N=De.type;L(),le.autoReset=M,De.enabled=D,De.autoUpdate=Z,De.needsUpdate=q,De.type=N}function U(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function F(M){let D=M.target;D.removeEventListener("dispose",F),Y(D)}function Y(M){X(M),ue.remove(M)}function X(M){let D=ue.get(M).programs;D!==void 0&&(D.forEach(function(Z){j.releaseProgram(Z)}),M.isShaderMaterial&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,Z,q,N,pe){D===null&&(D=Ne);let we=N.isMesh&&N.matrixWorld.determinant()<0,Ue=kt(M,D,Z,q,N);ne.setMaterial(q,we);let Pe=Z.index,Ze=1;if(q.wireframe===!0){if(Pe=v.getWireframeAttribute(Z),Pe===void 0)return;Ze=2}let et=Z.drawRange,Xe=Z.attributes.position,dt=et.start*Ze,Mt=(et.start+et.count)*Ze;pe!==null&&(dt=Math.max(dt,pe.start*Ze),Mt=Math.min(Mt,(pe.start+pe.count)*Ze)),Pe!==null?(dt=Math.max(dt,0),Mt=Math.min(Mt,Pe.count)):Xe!=null&&(dt=Math.max(dt,0),Mt=Math.min(Mt,Xe.count));let Ft=Mt-dt;if(Ft<0||Ft===1/0)return;Te.setup(N,q,Ue,Z,Pe);let Pt,Et=Ee;if(Pe!==null&&(Pt=T.get(Pe),Et=We,Et.setIndex(Pt)),N.isMesh)q.wireframe===!0?(ne.setLineWidth(q.wireframeLinewidth*ke()),Et.setMode(E.LINES)):Et.setMode(E.TRIANGLES);else if(N.isLine){let Je=q.linewidth;Je===void 0&&(Je=1),ne.setLineWidth(Je*ke()),N.isLineSegments?Et.setMode(E.LINES):N.isLineLoop?Et.setMode(E.LINE_LOOP):Et.setMode(E.LINE_STRIP)}else N.isPoints?Et.setMode(E.POINTS):N.isSprite&&Et.setMode(E.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))Et.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Je=N._multiDrawStarts,Gt=N._multiDrawCounts,bt=N._multiDrawCount,Vn=Pe?T.get(Pe).bytesPerElement:1,Rs=ue.get(q).currentProgram.getUniforms();for(let Hn=0;Hn<bt;Hn++)Rs.setValue(E,"_gl_DrawID",Hn),Et.render(Je[Hn]/Vn,Gt[Hn])}else if(N.isInstancedMesh)Et.renderInstances(dt,Ft,N.count);else if(Z.isInstancedBufferGeometry){let Je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Gt=Math.min(Z.instanceCount,Je);Et.renderInstances(dt,Ft,Gt)}else Et.render(dt,Ft)};function Q(M,D,Z){M.transparent===!0&&M.side===mn&&M.forceSinglePass===!1?(M.side=Ln,M.needsUpdate=!0,Ut(M,D,Z),M.side=Ii,M.needsUpdate=!0,Ut(M,D,Z),M.side=mn):Ut(M,D,Z)}this.compile=function(M,D,Z=null){Z===null&&(Z=M),f=Se.get(Z),f.init(D),S.push(f),Z.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),M!==Z&&M.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let q=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let pe=N.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let Ue=pe[we];Q(Ue,Z,N),q.add(Ue)}else Q(pe,Z,N),q.add(pe)}),f=S.pop(),q},this.compileAsync=function(M,D,Z=null){let q=this.compile(M,D,Z);return new Promise(N=>{function pe(){if(q.forEach(function(we){ue.get(we).currentProgram.isReady()&&q.delete(we)}),q.size===0){N(M);return}setTimeout(pe,10)}Fe.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ae=null;function fe(M){ae&&ae(M)}function me(){be.stop()}function _e(){be.start()}let be=new cp;be.setAnimationLoop(fe),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(M){ae=M,ye.setAnimationLoop(M),M===null?be.stop():be.start()},ye.addEventListener("sessionstart",me),ye.addEventListener("sessionend",_e),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(D),D=ye.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,D,O),f=Se.get(M,S.length),f.init(D),S.push(f),ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Ke.setFromProjectionMatrix(ce,Pi,D.reversedDepth),se=this.localClippingEnabled,je=ie.init(this.clippingPlanes,se),m=K.get(M,w.length),m.init(),w.push(m),ye.enabled===!0&&ye.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&yt(pe,D,-1/0,y.sortObjects)}yt(M,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ge,de),it=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,it&&Ae.addToRenderList(m,M),this.info.render.frame++,je===!0&&ie.beginShadows();let Z=f.state.shadowsArray;De.render(Z,M,D),je===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,N=m.transmissive;if(f.setupLights(),D.isArrayCamera){let pe=D.cameras;if(N.length>0)for(let we=0,Ue=pe.length;we<Ue;we++){let Pe=pe[we];ut(q,N,M,Pe)}it&&Ae.render(M);for(let we=0,Ue=pe.length;we<Ue;we++){let Pe=pe[we];ct(m,M,Pe,Pe.viewport)}}else N.length>0&&ut(q,N,M,D),it&&Ae.render(M),ct(m,M,D);O!==null&&C===0&&(Me.updateMultisampleRenderTarget(O),Me.updateRenderTargetMipmap(O)),M.isScene===!0&&M.onAfterRender(y,M,D),Te.resetDefaultState(),b=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],je===!0&&ie.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function yt(M,D,Z,q){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ke.intersectsSprite(M)){q&&Qe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ce);let we=V.update(M),Ue=M.material;Ue.visible&&m.push(M,we,Ue,Z,Qe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ke.intersectsObject(M))){let we=V.update(M),Ue=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Qe.copy(M.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Qe.copy(we.boundingSphere.center)),Qe.applyMatrix4(M.matrixWorld).applyMatrix4(ce)),Array.isArray(Ue)){let Pe=we.groups;for(let Ze=0,et=Pe.length;Ze<et;Ze++){let Xe=Pe[Ze],dt=Ue[Xe.materialIndex];dt&&dt.visible&&m.push(M,we,dt,Z,Qe.z,Xe)}}else Ue.visible&&m.push(M,we,Ue,Z,Qe.z,null)}}let pe=M.children;for(let we=0,Ue=pe.length;we<Ue;we++)yt(pe[we],D,Z,q)}function ct(M,D,Z,q){let N=M.opaque,pe=M.transmissive,we=M.transparent;f.setupLightsView(Z),je===!0&&ie.setGlobalState(y.clippingPlanes,Z),q&&ne.viewport(I.copy(q)),N.length>0&&At(N,D,Z),pe.length>0&&At(pe,D,Z),we.length>0&&At(we,D,Z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function ut(M,D,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Gi(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?ho:Di,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));let pe=f.state.transmissionRenderTarget[q.id],we=q.viewport||I;pe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Ue=y.getRenderTarget(),Pe=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(te),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),it&&Ae.render(Z);let et=y.toneMapping;y.toneMapping=gs;let Xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),je===!0&&ie.setGlobalState(y.clippingPlanes,q),At(M,Z,q),Me.updateMultisampleRenderTarget(pe),Me.updateRenderTargetMipmap(pe),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Mt=0,Ft=D.length;Mt<Ft;Mt++){let Pt=D[Mt],Et=Pt.object,Je=Pt.geometry,Gt=Pt.material,bt=Pt.group;if(Gt.side===mn&&Et.layers.test(q.layers)){let Vn=Gt.side;Gt.side=Ln,Gt.needsUpdate=!0,Ge(Et,Z,q,Je,Gt,bt),Gt.side=Vn,Gt.needsUpdate=!0,dt=!0}}dt===!0&&(Me.updateMultisampleRenderTarget(pe),Me.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ue,Pe,Ze),y.setClearColor(te,oe),Xe!==void 0&&(q.viewport=Xe),y.toneMapping=et}function At(M,D,Z){let q=D.isScene===!0?D.overrideMaterial:null;for(let N=0,pe=M.length;N<pe;N++){let we=M[N],Ue=we.object,Pe=we.geometry,Ze=we.group,et=we.material;et.allowOverride===!0&&q!==null&&(et=q),Ue.layers.test(Z.layers)&&Ge(Ue,D,Z,Pe,et,Ze)}}function Ge(M,D,Z,q,N,pe){M.onBeforeRender(y,D,Z,q,N,pe),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(y,D,Z,q,M,pe),N.transparent===!0&&N.side===mn&&N.forceSinglePass===!1?(N.side=Ln,N.needsUpdate=!0,y.renderBufferDirect(Z,D,q,N,M,pe),N.side=Ii,N.needsUpdate=!0,y.renderBufferDirect(Z,D,q,N,M,pe),N.side=mn):y.renderBufferDirect(Z,D,q,N,M,pe),M.onAfterRender(y,D,Z,q,N,pe)}function Ut(M,D,Z){D.isScene!==!0&&(D=Ne);let q=ue.get(M),N=f.state.lights,pe=f.state.shadowsArray,we=N.state.version,Ue=j.getParameters(M,N.state,pe,D,Z),Pe=j.getProgramCacheKey(Ue),Ze=q.programs;q.environment=M.isMeshStandardMaterial?D.environment:null,q.fog=D.fog,q.envMap=(M.isMeshStandardMaterial?Ve:Be).get(M.envMap||q.environment),q.envMapRotation=q.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ze===void 0&&(M.addEventListener("dispose",F),Ze=new Map,q.programs=Ze);let et=Ze.get(Pe);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===we)return bn(M,Ue),et}else Ue.uniforms=j.getUniforms(M),M.onBeforeCompile(Ue,y),et=j.acquireProgram(Ue,Pe),Ze.set(Pe,et),q.uniforms=Ue.uniforms;let Xe=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Xe.clippingPlanes=ie.uniform),bn(M,Ue),q.needsLights=Rt(M),q.lightsStateVersion=we,q.needsLights&&(Xe.ambientLightColor.value=N.state.ambient,Xe.lightProbe.value=N.state.probe,Xe.directionalLights.value=N.state.directional,Xe.directionalLightShadows.value=N.state.directionalShadow,Xe.spotLights.value=N.state.spot,Xe.spotLightShadows.value=N.state.spotShadow,Xe.rectAreaLights.value=N.state.rectArea,Xe.ltc_1.value=N.state.rectAreaLTC1,Xe.ltc_2.value=N.state.rectAreaLTC2,Xe.pointLights.value=N.state.point,Xe.pointLightShadows.value=N.state.pointShadow,Xe.hemisphereLights.value=N.state.hemi,Xe.directionalShadowMap.value=N.state.directionalShadowMap,Xe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Xe.spotShadowMap.value=N.state.spotShadowMap,Xe.spotLightMatrix.value=N.state.spotLightMatrix,Xe.spotLightMap.value=N.state.spotLightMap,Xe.pointShadowMap.value=N.state.pointShadowMap,Xe.pointShadowMatrix.value=N.state.pointShadowMatrix),q.currentProgram=et,q.uniformsList=null,et}function Jt(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=xo.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function bn(M,D){let Z=ue.get(M);Z.outputColorSpace=D.outputColorSpace,Z.batching=D.batching,Z.batchingColor=D.batchingColor,Z.instancing=D.instancing,Z.instancingColor=D.instancingColor,Z.instancingMorph=D.instancingMorph,Z.skinning=D.skinning,Z.morphTargets=D.morphTargets,Z.morphNormals=D.morphNormals,Z.morphColors=D.morphColors,Z.morphTargetsCount=D.morphTargetsCount,Z.numClippingPlanes=D.numClippingPlanes,Z.numIntersection=D.numClipIntersection,Z.vertexAlphas=D.vertexAlphas,Z.vertexTangents=D.vertexTangents,Z.toneMapping=D.toneMapping}function kt(M,D,Z,q,N){D.isScene!==!0&&(D=Ne),Me.resetTextureUnits();let pe=D.fog,we=q.isMeshStandardMaterial?D.environment:null,Ue=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mr,Pe=(q.isMeshStandardMaterial?Ve:Be).get(q.envMap||we),Ze=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Xe=!!Z.morphAttributes.position,dt=!!Z.morphAttributes.normal,Mt=!!Z.morphAttributes.color,Ft=gs;q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=y.toneMapping);let Pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Et=Pt!==void 0?Pt.length:0,Je=ue.get(q),Gt=f.state.lights;if(je===!0&&(se===!0||M!==_)){let Nt=M===_&&q.id===b;ie.setState(q,M,Nt)}let bt=!1;q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Gt.state.version||Je.outputColorSpace!==Ue||N.isBatchedMesh&&Je.batching===!1||!N.isBatchedMesh&&Je.batching===!0||N.isBatchedMesh&&Je.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Je.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Je.instancing===!1||!N.isInstancedMesh&&Je.instancing===!0||N.isSkinnedMesh&&Je.skinning===!1||!N.isSkinnedMesh&&Je.skinning===!0||N.isInstancedMesh&&Je.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Je.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Je.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Je.instancingMorph===!1&&N.morphTexture!==null||Je.envMap!==Pe||q.fog===!0&&Je.fog!==pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ie.numPlanes||Je.numIntersection!==ie.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==et||Je.morphTargets!==Xe||Je.morphNormals!==dt||Je.morphColors!==Mt||Je.toneMapping!==Ft||Je.morphTargetsCount!==Et)&&(bt=!0):(bt=!0,Je.__version=q.version);let Vn=Je.currentProgram;bt===!0&&(Vn=Ut(q,D,N));let Rs=!1,Hn=!1,ar=!1,Wt=Vn.getUniforms(),Kn=Je.uniforms;if(ne.useProgram(Vn.program)&&(Rs=!0,Hn=!0,ar=!0),q.id!==b&&(b=q.id,Hn=!0),Rs||_!==M){ne.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Wt.setValue(E,"projectionMatrix",M.projectionMatrix),Wt.setValue(E,"viewMatrix",M.matrixWorldInverse);let jt=Wt.map.cameraPosition;jt!==void 0&&jt.setValue(E,Ie.setFromMatrixPosition(M.matrixWorld)),$.logarithmicDepthBuffer&&Wt.setValue(E,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Wt.setValue(E,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Hn=!0,ar=!0)}if(N.isSkinnedMesh){Wt.setOptional(E,N,"bindMatrix"),Wt.setOptional(E,N,"bindMatrixInverse");let Nt=N.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Wt.setValue(E,"boneTexture",Nt.boneTexture,Me))}N.isBatchedMesh&&(Wt.setOptional(E,N,"batchingTexture"),Wt.setValue(E,"batchingTexture",N._matricesTexture,Me),Wt.setOptional(E,N,"batchingIdTexture"),Wt.setValue(E,"batchingIdTexture",N._indirectTexture,Me),Wt.setOptional(E,N,"batchingColorTexture"),N._colorsTexture!==null&&Wt.setValue(E,"batchingColorTexture",N._colorsTexture,Me));let Pn=Z.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&xe.update(N,Z,Vn),(Hn||Je.receiveShadow!==N.receiveShadow)&&(Je.receiveShadow=N.receiveShadow,Wt.setValue(E,"receiveShadow",N.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Kn.envMap.value=Pe,Kn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&D.environment!==null&&(Kn.envMapIntensity.value=D.environmentIntensity),Hn&&(Wt.setValue(E,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&tn(Kn,ar),pe&&q.fog===!0&&re.refreshFogUniforms(Kn,pe),re.refreshMaterialUniforms(Kn,q,W,he,f.state.transmissionRenderTarget[M.id]),xo.upload(E,Jt(Je),Kn,Me)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(xo.upload(E,Jt(Je),Kn,Me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Wt.setValue(E,"center",N.center),Wt.setValue(E,"modelViewMatrix",N.modelViewMatrix),Wt.setValue(E,"normalMatrix",N.normalMatrix),Wt.setValue(E,"modelMatrix",N.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Nt=q.uniformsGroups;for(let jt=0,Or=Nt.length;jt<Or;jt++){let zi=Nt[jt];qe.update(zi,Vn),qe.bind(zi,Vn)}}return Vn}function tn(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Rt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(M,D,Z){let q=ue.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ue.get(M.texture).__webglTexture=D,ue.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let Z=ue.get(M);Z.__webglFramebuffer=D,Z.__useDefaultFramebuffer=D===void 0};let Ct=E.createFramebuffer();this.setRenderTarget=function(M,D=0,Z=0){O=M,A=D,C=Z;let q=!0,N=null,pe=!1,we=!1;if(M){let Pe=ue.get(M);if(Pe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(E.FRAMEBUFFER,null),q=!1;else if(Pe.__webglFramebuffer===void 0)Me.setupRenderTarget(M);else if(Pe.__hasExternalTextures)Me.rebindTextures(M,ue.get(M.texture).__webglTexture,ue.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xe=M.depthTexture;if(Pe.__boundDepthTexture!==Xe){if(Xe!==null&&ue.has(Xe)&&(M.width!==Xe.image.width||M.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(M)}}let Ze=M.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(we=!0);let et=ue.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(et[D])?N=et[D][Z]:N=et[D],pe=!0):M.samples>0&&Me.useMultisampledRTT(M)===!1?N=ue.get(M).__webglMultisampledFramebuffer:Array.isArray(et)?N=et[Z]:N=et,I.copy(M.viewport),k.copy(M.scissor),J=M.scissorTest}else I.copy(ve).multiplyScalar(W).floor(),k.copy(ze).multiplyScalar(W).floor(),J=tt;if(Z!==0&&(N=Ct),ne.bindFramebuffer(E.FRAMEBUFFER,N)&&q&&ne.drawBuffers(M,N),ne.viewport(I),ne.scissor(k),ne.setScissorTest(J),pe){let Pe=ue.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+D,Pe.__webglTexture,Z)}else if(we){let Pe=D;for(let Ze=0;Ze<M.textures.length;Ze++){let et=ue.get(M.textures[Ze]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ze,et.__webglTexture,Z,Pe)}}else if(M!==null&&Z!==0){let Pe=ue.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Pe.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(M,D,Z,q,N,pe,we,Ue=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){ne.bindFramebuffer(E.FRAMEBUFFER,Pe);try{let Ze=M.textures[Ue],et=Ze.format,Xe=Ze.type;if(!$.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-q&&Z>=0&&Z<=M.height-N&&(M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),E.readPixels(D,Z,q,N,Le.convert(et),Le.convert(Xe),pe))}finally{let Ze=O!==null?ue.get(O).__webglFramebuffer:null;ne.bindFramebuffer(E.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(M,D,Z,q,N,pe,we,Ue=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ue.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe)if(D>=0&&D<=M.width-q&&Z>=0&&Z<=M.height-N){ne.bindFramebuffer(E.FRAMEBUFFER,Pe);let Ze=M.textures[Ue],et=Ze.format,Xe=Ze.type;if(!$.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,dt),E.bufferData(E.PIXEL_PACK_BUFFER,pe.byteLength,E.STREAM_READ),M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Ue),E.readPixels(D,Z,q,N,Le.convert(et),Le.convert(Xe),0);let Mt=O!==null?ue.get(O).__webglFramebuffer:null;ne.bindFramebuffer(E.FRAMEBUFFER,Mt);let Ft=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Nf(E,Ft,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,dt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,pe),E.deleteBuffer(dt),E.deleteSync(Ft),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,Z=0){let q=Math.pow(2,-Z),N=Math.floor(M.image.width*q),pe=Math.floor(M.image.height*q),we=D!==null?D.x:0,Ue=D!==null?D.y:0;Me.setTexture2D(M,0),E.copyTexSubImage2D(E.TEXTURE_2D,Z,0,0,we,Ue,N,pe),ne.unbindTexture()};let ln=E.createFramebuffer(),Rn=E.createFramebuffer();this.copyTextureToTexture=function(M,D,Z=null,q=null,N=0,pe=null){pe===null&&(N!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=N,N=0):pe=0);let we,Ue,Pe,Ze,et,Xe,dt,Mt,Ft,Pt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(Z!==null)we=Z.max.x-Z.min.x,Ue=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,Ze=Z.min.x,et=Z.min.y,Xe=Z.isBox3?Z.min.z:0;else{let Pn=Math.pow(2,-N);we=Math.floor(Pt.width*Pn),Ue=Math.floor(Pt.height*Pn),M.isDataArrayTexture?Pe=Pt.depth:M.isData3DTexture?Pe=Math.floor(Pt.depth*Pn):Pe=1,Ze=0,et=0,Xe=0}q!==null?(dt=q.x,Mt=q.y,Ft=q.z):(dt=0,Mt=0,Ft=0);let Et=Le.convert(D.format),Je=Le.convert(D.type),Gt;D.isData3DTexture?(Me.setTexture3D(D,0),Gt=E.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Me.setTexture2DArray(D,0),Gt=E.TEXTURE_2D_ARRAY):(Me.setTexture2D(D,0),Gt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,D.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,D.unpackAlignment);let bt=E.getParameter(E.UNPACK_ROW_LENGTH),Vn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Rs=E.getParameter(E.UNPACK_SKIP_PIXELS),Hn=E.getParameter(E.UNPACK_SKIP_ROWS),ar=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,Pt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Pt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ze),E.pixelStorei(E.UNPACK_SKIP_ROWS,et),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Xe);let Wt=M.isDataArrayTexture||M.isData3DTexture,Kn=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let Pn=ue.get(M),Nt=ue.get(D),jt=ue.get(Pn.__renderTarget),Or=ue.get(Nt.__renderTarget);ne.bindFramebuffer(E.READ_FRAMEBUFFER,jt.__webglFramebuffer),ne.bindFramebuffer(E.DRAW_FRAMEBUFFER,Or.__webglFramebuffer);for(let zi=0;zi<Pe;zi++)Wt&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ue.get(M).__webglTexture,N,Xe+zi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ue.get(D).__webglTexture,pe,Ft+zi)),E.blitFramebuffer(Ze,et,we,Ue,dt,Mt,we,Ue,E.DEPTH_BUFFER_BIT,E.NEAREST);ne.bindFramebuffer(E.READ_FRAMEBUFFER,null),ne.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||ue.has(M)){let Pn=ue.get(M),Nt=ue.get(D);ne.bindFramebuffer(E.READ_FRAMEBUFFER,ln),ne.bindFramebuffer(E.DRAW_FRAMEBUFFER,Rn);for(let jt=0;jt<Pe;jt++)Wt?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Pn.__webglTexture,N,Xe+jt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Pn.__webglTexture,N),Kn?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Nt.__webglTexture,pe,Ft+jt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Nt.__webglTexture,pe),N!==0?E.blitFramebuffer(Ze,et,we,Ue,dt,Mt,we,Ue,E.COLOR_BUFFER_BIT,E.NEAREST):Kn?E.copyTexSubImage3D(Gt,pe,dt,Mt,Ft+jt,Ze,et,we,Ue):E.copyTexSubImage2D(Gt,pe,dt,Mt,Ze,et,we,Ue);ne.bindFramebuffer(E.READ_FRAMEBUFFER,null),ne.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Kn?M.isDataTexture||M.isData3DTexture?E.texSubImage3D(Gt,pe,dt,Mt,Ft,we,Ue,Pe,Et,Je,Pt.data):D.isCompressedArrayTexture?E.compressedTexSubImage3D(Gt,pe,dt,Mt,Ft,we,Ue,Pe,Et,Pt.data):E.texSubImage3D(Gt,pe,dt,Mt,Ft,we,Ue,Pe,Et,Je,Pt):M.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,pe,dt,Mt,we,Ue,Et,Je,Pt.data):M.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,pe,dt,Mt,Pt.width,Pt.height,Et,Pt.data):E.texSubImage2D(E.TEXTURE_2D,pe,dt,Mt,we,Ue,Et,Je,Pt);E.pixelStorei(E.UNPACK_ROW_LENGTH,bt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Vn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Rs),E.pixelStorei(E.UNPACK_SKIP_ROWS,Hn),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ar),pe===0&&D.generateMipmaps&&E.generateMipmap(Gt),ne.unbindTexture()},this.initRenderTarget=function(M){ue.get(M).__webglFramebuffer===void 0&&Me.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Me.setTextureCube(M,0):M.isData3DTexture?Me.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Me.setTexture2DArray(M,0):Me.setTexture2D(M,0),ne.unbindTexture()},this.resetState=function(){A=0,C=0,O=null,ne.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var _o=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			return step( depth, compare );

		#else

			return step( compare, depth );

		#endif

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		#ifdef USE_REVERSED_DEPTH_BUFFER

			float hard_shadow = step( distribution.x, compare );

		#else

			float hard_shadow = step( compare, distribution.x );

		#endif

		if ( hard_shadow != 1.0 ) {

			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		float shadow = 1.0;

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );

		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {

			// dp = normalized distance from light to fragment position
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
			dp += shadowBias;

			// bd3D = base direction 3D
			vec3 bd3D = normalize( lightToPosition );

			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );

			#else // no percentage-closer filtering

				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

			#endif

		}

		return mix( 1.0, shadow, shadowIntensity );

	}

#endif
`;function pp(n){let e=_o.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=_o.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return _o;let i=n?10:14,s=n?16:28;return _o.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 uv=shadowCoord.xy,texel=1./shadowMapSize;
  float z=shadowCoord.z;
  mat2 spin=mat2(-.73736888,.67549029,-.67549029,-.73736888);
  // Project each offset back to the local receiver plane. Without this
  // correction a large light makes a grazing sheet shadow itself.
  vec3 dx=dFdx(shadowCoord.xyz),dy=dFdy(shadowCoord.xyz);
  float det=dx.x*dy.y-dx.y*dy.x;
  vec2 slope=vec2(dx.z*dy.y-dy.z*dx.y,dy.z*dx.x-dx.z*dy.x);
  slope=clamp(slope*sign(det)/max(abs(det),1.e-14),vec2(-1.25),vec2(1.25));
  float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.0058388))));
  vec2 seed=vec2(cos(angle),sin(angle)),disk=seed;
  // Search across the entire projected light, including its lit side. A
  // quadratic spiral keeps the close contacts between pages well sampled.
  float cone=.161*shadowRadius;
  float limit=.014*shadowRadius;
  float gapSum=0.,weightSum=0.;
  for(int i=0;i<${i};i++){
    float t=(float(i)+.45)/${i}.;
    float reach=.66*texel.x+limit*t*t;
    vec2 delta=disk*reach;
    float dz=z+dot(slope,delta)-unpackRGBAToDepth(texture2D(shadowMap,uv+delta));
    float weight=smoothstep(.50,1.15,cone*dz/reach)*step(.00018,dz);
    gapSum+=weight*dz;weightSum+=weight;
    disk=spin*disk;
  }
  float separation=gapSum/max(.0001,weightSum);
  float radius=min(limit,.93*texel.x+cone*separation);
  disk=vec2(-seed.y,seed.x);
  shadow=0.;
  for(int i=0;i<${s};i++){
    float t=(float(i)+.5)/${s}.;
    vec2 delta=disk*radius*sqrt(t);
    float depth=z+dot(slope,delta)-.038*length(delta);
    shadow+=(1.5-t)*texture2DCompare(shadowMap,uv+delta,depth);
    disk=spin*disk;
  }
  shadow/=${s}.;
 `+_o.slice(t)}var mp=`
 uniform vec2 paperTrace[21];
 vec2 tracePoint(int i, float y){
   vec2 b=paperTrace[i+7];
   return mix(b,y<0.?paperTrace[i]:paperTrace[i+14],min(abs(y)/1.4,1.));
 }
 // Integrate the changing solid angle of each strip as seen by a point
 // on the resting sheet. A distant leaf casts a softer, cooler shadow.
 vec2 sheetOcclusion(vec3 p){
   vec2 from=tracePoint(0,p.y);
   float minD=10.,horizon=0.;
   float lip=1.-smoothstep(1.22,1.63,abs(p.y));
   for(int i=1;i<7;i++){
     vec2 to=tracePoint(i,p.y);
     vec2 v=to-from,q=p.xz-from;
     vec2 nearPt=from+v*clamp(dot(q,v)/max(dot(v,v),.000001),0.,1.);
     vec2 sep=p.xz-nearPt;
     minD=min(minD,dot(sep,sep));
     vec2 a=from-p.xz,b=to-p.xz;
     float av=a.x*inversesqrt(.00001+dot(a,a)),bv=b.x*inversesqrt(.00001+dot(b,b));
     horizon+=abs(av-bv)*.5*smoothstep(.0,.06,max(a.y,b.y))/(1.+.65*abs(a.y+b.y));
     from=to;
   }
   return vec2(exp(-6.3*sqrt(minD)),min(horizon,1.)*lip);
 }
`;function gp(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,l],c)=>t[c?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-l/.18)*e.height)),t.stroke();let i=new ps(e);return i.anisotropy=4,i}var xp=`
 uniform vec2 pileHeight;
 uniform float flax,layerRise,caseMode,brightness,turnLight;
 uniform vec3 flatRef,outerColor;
 uniform sampler2D floorTex,lightTex,surfaceTex,stitchMap;
 uniform float opacityPaper,turnPhase;
 uniform vec2 raySlope;
 varying vec3 worldSheet;
 varying float paperSpan;
 uniform float closingAngle;
 float fineFibre(vec2 uv){
   vec3 h=fract(uv.xyx*vec3(.1031,.1030,.0973));
   h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
 }
 vec3 daylight(vec2 xy){
   float edge=dot(xy,vec2(.802,-.597));
   float sky=smoothstep(.55,3.18,edge);
   float reveal=smoothstep(-3.68,-1.15,edge);
   float sun=1.-smoothstep(.34,1.91,abs(xy.y+.25*xy.x-.18));
   vec3 gain=mix(vec3(.66,.70,.78),vec3(1.12,1.106,1.08),reveal);
   gain*=mix(vec3(1.),vec3(.68,.705,.76),sky);
   return mix(vec3(1.),gain*(.98+.055*sun),flax);
 }
 // Compress just the bright shoulder, preserving ink and mid-tone contrast.
 vec3 shoulder(vec3 c){
   vec3 excess=max(vec3(0.),c-.76);
   return min(vec3(.76),c)+.24*excess/(excess+.24);
 }
`,vp=`
 vec2 bounds=mix(vec2(2.09*cos(.47*layerRise),1.43),vec2(.99,1.423),caseMode);
 vec2 at=coord-vec2(.03*caseMode,0.);
 vec2 b=abs(at)-bounds;
 float gap=length(max(b,vec2(0.)));
 float liftAtPoint=layerRise*smoothstep(.02,1.92,abs(coord.x))*(1.-caseMode);
 float pile=mix(mix(pileHeight.x,pileHeight.y,smoothstep(-.16,.16,coord.x)),.168,caseMode);
 float height=pile+liftAtPoint*.78;
 float contact=.49*exp(-gap*83.-liftAtPoint*11.)+.245*exp(-gap*16.-liftAtPoint*3.);
 float broad=.175*exp(-gap*3.55-liftAtPoint*1.6);
 vec2 projectedEdge=abs(at+raySlope*(.84*height))-(bounds-vec2(.039,.025));
 float penumbra=.038+height*.46;
 float shade=1.-smoothstep(-penumbra*.5,penumbra,max(projectedEdge.x,projectedEdge.y));
 vec3 ao=vec3(1.)-vec3(1.,.965,.905)*(contact+broad);
 ao*=1.-.36*shade*exp(-liftAtPoint*1.4);
 vec2 uvSet=coord/10.6+.5;
 vec3 stone=texture2D(floorTex,clamp(uvSet,.001,.999)).rgb;
 float border=smoothstep(.31,.52,max(abs(uvSet.x-.5),abs(uvSet.y-.5)));
 stone=mix(stone,outerColor,border);
 float linen=texture2D(surfaceTex,coord*1.13).r-.53;
 vec3 table=regular*stone*ao*daylight(coord);
 float falloff=1.-.17*flax*smoothstep(1.3,4.45,length(at*vec2(.84,1.)));
 outgoingLight=table*(1.055+tooth*.038)*brightness*(1.+flax*.69*linen)*falloff;
`,_p=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,yp=`
 vec3 nWorld=normalize(inverseTransformDirection(normal,viewMatrix));
 vec3 vWorld=normalize(cameraPosition-worldSheet);
 vec3 lamp=normalize(vec3(raySlope,1.));
 float fibreSheen=pow(1.-clamp(dot(nWorld,vWorld),0.,1.),4.);
 vec3 reflected=reflect(-vWorld,nWorld);
 float facing=max(0.,dot(reflected,lamp));
 float grazing=pow(facing,13.+inkDepth*14.);
 // Broad rectangular highlight from the softbox, stretched along the fold.
 vec3 mirror=reflected-normalize(vec3(-.58,.55,1.));
 float windowLight=exp(-dot(mirror*mirror,vec3(4.1,2.15,3.55)));
 float keyLevel=smoothstep(.035,.69,dot(regular,vec3(.23,.65,.12))+.20*inkDepth);
 vec3 gleam=incoming*brightness*(.014+.028*inkDepth)*grazing*keyLevel;
 gleam+=brightness*(.025+flax*.018)*windowLight*vec3(1.,.966,.88)*(1.-.68*inkDepth);
 outgoingLight+=gleam+incoming*.03*fibreSheen*(1.-.72*inkDepth);
 float hinge=mix(abs(worldSheet.x),paperSpan,smoothstep(0.,.19,closingAngle));
 float inSpine=(1.-caseMode)*(1.-turnLight*smoothstep(.15,.55,worldSheet.z));
 float gutter=exp(-hinge*10.4)*inSpine;
 float ridge=exp(-pow(abs(hinge-.155)*7.5,2.))*inSpine;
 outgoingLight*=vec3(1.)-gutter*vec3(.238,.286,.326);
 outgoingLight+=incoming*diffuseColor.rgb*brightness*(vec3(.036,.021,.012)*gutter+.061*ridge*keyLevel);
 // Registration is in the sheet's UV frame, even when it twists in the air.
 float speck=fineFibre(floor(vBumpMapUv*vec2(1240.,1420.)))-.5;
 float detail=1.-smoothstep(.002,.01,fwidth(vBumpMapUv.x));
 // Multiple scales of pulp locked to UVs. Filter fibres smaller than
 // a pixel to keep quiet shadows when the book turns.
 vec2 uvF=vBumpMapUv;
 float coarse=texture2D(surfaceTex,uvF*.293).g-.5;
 float fibre=texture2D(surfaceTex,vec2(uvF.x*1.94+uvF.y*.42,uvF.y*.49)).r-.5;
 float grainMix=grain*.47+fibre*.19*detail+coarse*.135;
 outgoingLight*=1.+grainMix*(1.-.36*inkDepth)+speck*(.009+.025*detail);
 outgoingLight+=vec3(.006,.004,.002)*fibreSheen*detail;
`,Mp=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function bp(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,l=a?-1:1,c=o.p.map((h,u)=>u%3===0?l*(h-s+.111):u%3===2&&a?r-h:h);e.push({...o,p:c,side:l,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function Sp(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,l=n.right.p,c=new Float32Array((o+1)*(r+1)*3);function h(p,g,x,m,f,w){let S=p[g],y=p[g+x],R=m===0?2*S-y:p[g-x],A=m+2>f?2*y-S:p[g+x*2];return S+.5*w*(y-R+w*(2*R-5*S+4*y-A+w*(3*(S-y)+A-R)))}let u={p:new Float32Array((o+1)*(a+1)*3),i:[]},d={p:new Float32Array(u.p.length),i:[]};for(let[p,g]of[[u,l],[d,n.left.p]]){for(let x=0;x<=r;x++)for(let m=0;m<=o;m++){let f=Math.min(s-1,Math.floor(m/2));for(let w=0;w<3;w++)c[(x*(o+1)+m)*3+w]=h(g,(x*(s+1)+f)*3+w,3,f,s,m/2-f)}for(let x=0;x<=a;x++){let m=Math.min(r-1,Math.floor(x/i));for(let f=0;f<=o;f++){let w=x*(o+1)+f;for(let S=0;S<3;S++)p.p[3*w+S]=h(c,(m*(o+1)+f)*3+S,(o+1)*3,m,r,x/i-m);if(f<o&&x<a){let S=w+o+1;p===u?p.i.push(w,w+1,S+1,w,S+1,S):p.i.push(w,S+1,w+1,w,S,S+1)}}}}return{N:o,M:a,right:u,left:d,split:n.split,rx:2,ry:i}}var{PI:vn,sin:vt,cos:_n,exp:vs,max:Rr,min:_s,sqrt:kc}=Math,Zi=n=>Rr(0,_s(1,+n||0)),wp=16776696;function q_(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let l=0;l<n;l++){let c=(l+a*n)*4,h=t(l,a,r);i[c]=i[c+1]=i[c+2]=_s(255,Rr(0,h)),i[c+3]=255}let o=new ca(i,n,e,ni);return o.wrapS=o.wrapT=us,o.generateMipmaps=!0,o.magFilter=Wn,o.minFilter=Xi,o.anisotropy=4,o.needsUpdate=!0,o}function Mo(n,e){let t=n.material;n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function Aa(n,e){let t=new qn;return t.setAttribute("position",new wn(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function yo(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let l=(o*e+a)*3,c=a?l-3:l,h=a===e-1?l:l+3,u=o?l-3*e:l,d=o===t-1?l:l+3*e,p=s[h]-s[c],g=s[h+1]-s[c+1],x=s[h+2]-s[c+2],m=s[d]-s[u],f=s[d+1]-s[u+1],w=s[d+2]-s[u+2],S=g*w-x*f,y=x*m-p*w,R=p*f-g*m,A=i/kc(Rr(1e-22,S*S+y*y+R*R));r[l]=S*A,r[l+1]=y*A,r[l+2]=R*A}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function Cr(n,e,t,i,s=!0){let r=new nn(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var Y_={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function Tp(n,e,t){let i=new Map,s=[];function r(h,u){let d=u+"-"+h;return i.has(d)||i.set(d,{key:h,side:u,p:[],i:[]}),i.get(d)}for(let h of e==="bindings"?bp(n):n[e]){let u=h.side||0,d=r(h.mat,u),p=d.p.length/3;h.print&&(d.print=h.print);for(let g of h.p)d.p.push(g);for(let g of h.i)d.i.push(g+p)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],l=[];o.shading=[];for(let h of n.threadpaths[e]){let u=new xr(h.pts.map(w=>new G(...w)),!1,"catmullrom",.5),d=u.getLength(),p=3,g=Math.max(10,Math.ceil(d/(e==="closed"?.00182:.00245))),x=u.computeFrenetFrames(g,!1),m=u.getSpacedPoints(g),f=e==="closed"?12:9;if(e==="closed"){d<.1&&l.push(m[0],m[g]);for(let w=2;w<g-1;w+=5){let S=m[w],y=vt(S.y*1317+S.z*728)*vn,R=x.normals[w],A=x.binormals[w],C=x.tangents[w],O=R.clone().multiplyScalar(_n(y)).addScaledVector(A,vt(y)),b=S.clone().addScaledVector(O,h.r*.88),_=b.clone().addScaledVector(O,h.r*(.64+.31*vt(S.y*2574))),I=_.clone().lerp(b,.34).addScaledVector(C,.0013);_.addScaledVector(C,.0031+.0017*_n(y)),a.push(...b.toArray(),...I.toArray(),...I.toArray(),..._.toArray())}}for(let w=0;w<p;w++){let S=o.p.length/3;for(let y=0;y<=g;y++){let R=y*d/g,A=R*vn*2/.0164+2*vn*w/p+.082*vt(R*136),C=h.r*(1+.036*vt(R*184)+.017*vt(R*563)),O=.962+.045*_n(4.1*w+.7)+.026*vt(R*97+w),b=.47*C,_=.58*C,I=m[y],k=x.normals[y],J=x.binormals[y];for(let te=0;te<f;te++){let oe=te*2*vn/f+A,ee=b*_n(A)+_*_n(oe),he=b*vt(A)+_*vt(oe);o.p.push(I.x+ee*k.x+he*J.x,I.y+ee*k.y+he*J.y,I.z+ee*k.z+he*J.z);let ge=(.76+.24*_n(oe-A))*O;if(o.shading.push(ge,ge*(1+.07*vt(w*2)),ge),y){let de=S+y*f+te,ve=S+y*f+(te+1)%f;o.i.push(de-f,ve-f,de,ve-f,ve,de)}}}}}if(a.length){let h=new qn;h.setAttribute("position",new wn(a,3));let u=new ha(h,new lo({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));u.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(u)}let c;for(let{side:h,key:u,p:d,i:p,shading:g,print:x}of i.values()){let m=new Si({color:Y_[u]||wp,roughness:u==="\u041D\u0438\u0442\u044C"?.73:.87,side:mn});if(u==="\u0421\u0433\u0438\u0431\u044B"&&l.length)for(let S=0;S<d.length;S+=3){if(d[S]>-.99)continue;let y=16;for(let R of l){let A=(d[S+1]-R.y)*102,C=(d[S+2]-R.z)*131;y=_s(y,A*A+C*C)}d[S]+=.00106*vs(-y)*_s(1,(-.99-d[S])*170)}let f=Aa(d,p);if(g&&(f.setAttribute("color",new wn(g,3)),m.vertexColors=!0),u==="\u041F\u0435\u0447\u0430\u0442\u044C"){let S=[],y=x||d;for(let R=0;R<y.length;R+=3)S.push((y[R]-.031)/1.979+.5,y[R+1]/2.846+.5);f.setAttribute("uv",new wn(S,2))}if(u==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let S=[];for(let y=0;y<d.length;y+=3)S.push((h||1)*d[y]*2.85+d[y+2],d[y+1]*2.85+d[y+2]);f.setAttribute("uv",new wn(S,2))}let w=Cr(t,u,f,m,!0);w.userData.board=h,u==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(c=w),h&&s.push({obj:w,side:h})}return{boards:s,title:c}}function Ep(n){let e=new Mi;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=Tp(n,"closed",e);return{group:e,cover:i=>i&&Mo(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function Ap(n,e=!1){let t=new Mi;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:l,ry:c}=Sp(n,e),h=(s+1)*(i+1),{boards:u,title:d}=Tp(n,"bindings",t),p=[-1,1].map(P=>{let U=new bi(1,1,12,1),F=Cr(t,"\u0428\u0430\u0440\u043D\u0438\u0440",U,new Si({color:13220516,side:mn,roughness:.9}));return F.userData.board=P,()=>{let Y=U.attributes.position;for(let X=0;X<=12;X++){let Q=X/12,ae=.084*(1-Q)+(.119*de+.004*ve)*Q,fe=.046*(1-Q)+(g+.119*ve-.004*de)*Q+.003*vt(Q*vn);Y.setXYZ(X,P*ae,1.398,fe),Y.setXYZ(X+12+1,P*ae,-1.398,fe)}Y.needsUpdate=!0,U.computeVertexNormals(),U.boundingSphere=null}}),g=n.base,x=n.pulp;function m(P){return new Si({color:wp,roughness:.84,side:P,shadowSide:mn,vertexColors:!0})}function f(P,H,U){let F=P<0?r:o,Y=Aa(F.p,F.i);Y.attributes.position.setUsage(br);let X=new Float32Array(2*h),Q=new Float32Array(2*h),ae=new Float32Array(3*h);for(let _e=0;_e<h;_e++){let be=_e%(i+1)/i,yt=Math.floor(_e/(i+1))/s;X[2*_e]=P<0?1-be:be,Q[2*_e]=1-X[2*_e],X[2*_e+1]=Q[2*_e+1]=yt;let ct=1-.32*vs(-60*be)-.045*vs(-15*be)-.018*Math.pow(be,15);ae[3*_e]=ae[3*_e+1]=ae[3*_e+2]=ct}Y.setAttribute("color",new $t(ae,3)),Y.setAttribute("uv",new $t(X,2));let fe=Cr(t,H,Y,m(Ii)),me={s:P,geo:Y,face:fe};if(fe.material.userData.paper=!0,fe.userData.board=P,U){let _e=new qn;_e.setIndex(Y.getIndex());for(let be of["position","normal","color"])_e.setAttribute(be,Y.attributes[be]);_e.setAttribute("uv",new $t(Q,2)),me.verso=Cr(t,H+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",_e,m(Ln),!1),me.verso.userData.board=P,fe.material.userData.back={value:null},me.verso.material.userData.back={value:null},me.verso.material.userData.paper=!0}return me}let w=f(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),S=f(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=f(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),R=f(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),A=f(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0);function C(P,H,U){Mo(P.face,H),Mo(P.verso,U),P.face.material.userData.back.value=U||null,P.verso.material.userData.back.value=H||null}let O=[w.face,S.face,w.verso,S.verso],b=[];for(let P=0;P<i;P++)b.push(P);for(let P=0;P<s;P++)b.push(P*(i+1)+i);for(let P=i;P>=0;P--)b.push(s*(i+1)+P);let _=b.length,I=b.filter(P=>P%(i+1)%l===0&&Math.floor(P/(i+1))%c===0),k=I.length,J=189,te=q_(256,512,(P,H,U)=>{let F=H>>3;return[168,202,225,239,242,228,220,181][H%8]+15*(U()-.5)+9*vt(F*2.455)+3*_n(.5*P+F)});function oe(P){let H=new Float32Array(3*k*(J+1)),U=new Float32Array(2*k*(J+1)),F=[],Y=new Float32Array(H.length);for(let ae=0;ae<=J;ae++)for(let fe=0;fe<k;fe++){let me=ae*k+fe;U[2*me]=fe/(k-1)*7,U[2*me+1]=ae/192;let _e=Math.floor(ae/3),be=[.54,1,.92][ae%3]*(.96+.04*_n(1.32*_e))*(_e%8===0&&ae%3===0?.79:1);Y[3*me]=be,Y[3*me+1]=be*.989,Y[3*me+2]=be*.953,ae<J&&fe<k-1&&(P>0?F.push(me,me+1,me+1+k,me,me+1+k,me+k):F.push(me,me+1+k,me+1,me,me+k,me+1+k))}let X=Aa(H,F);X.setAttribute("uv",new $t(U,2)),X.setAttribute("color",new $t(Y,3));let Q=new Si({map:te,color:16775661,roughness:.86,vertexColors:!0,side:mn});return Cr(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",X,Q).userData.board=P,{g:X,s:P}}let ee=[oe(-1),oe(1)];function he(P){let H=[],U=new Float32Array(_*6);for(let ae=1;ae<_;ae++){let fe=ae*2;H.push(fe-2,fe-1,fe,fe,fe-1,fe+1)}let F=Aa(U,H),Y=new Si({color:16776175,roughness:.84,side:mn}),X=Cr(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",F,Y,!1);X.userData.board=P.s,X.userData.moving=P===A;let Q=P.verso.geometry;Q.setAttribute("position",P.geo.attributes.position.clone().setUsage(br)),P.rim=X,P.thicken=()=>{let ae=P.geo.attributes.position.array,fe=P.geo.attributes.normal.array,me=Q.attributes.position.array,_e=F.attributes.position.array;for(let be=0;be<ae.length;be++)me[be]=ae[be]-.00152*fe[be];for(let be=0;be<_;be++){let yt=3*b[be];for(let ct=0;ct<3;ct++)_e[be*6+ct]=ae[yt+ct],_e[be*6+3+ct]=me[yt+ct]}F.attributes.position.needsUpdate=Q.attributes.position.needsUpdate=!0,F.computeVertexNormals(),F.boundingSphere=Q.boundingSphere=null}}[w,S,A].forEach(he);let W,ge,de,ve,ze,tt=new Float32Array(h),Ke=new Float32Array(h),je=new Float32Array(h),se=new Float32Array(h),ce=ee.flatMap(({s:P})=>[0,.47].map(H=>{let U=P<0?r:o,F=Aa(U.p,U.i),Y=new Si({color:H?16775660:16117727,roughness:.87,side:mn}),X=Cr(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",F,Y);return X.userData.board=P,X.userData.wind=H?.69:.36,{g:F,s:P,lift:H,slip:X}}));function Ie({g:P,s:H,lift:U,slip:F}){let Y=H>0?tt:Ke,X=H>0?je:se,Q=H<0?W:1-W;if(F.visible=Q>.024&&ze>0,!F.visible)return;let ae=P.attributes.position.array;for(let fe=0;fe<h;fe++){let me=fe%(i+1)/i,_e=o.p[fe*3],be=o.p[fe*3+1],yt=X[fe],ct=yt*(U?.11:.23),ut=ct*me;ae[fe*3]=H*(_e+ut)*de,ae[fe*3+1]=be*(1+ct*.33),ae[fe*3+2]=Y[fe]+ve*(_e+ut)-.0036-(1-U)*yt}yo(P,i+1,s+1,H)}function Qe(P,H,U){let F=H/1.4,Y=(1-U*F)*.5,X=2.3*U+W*7,Q=.019*P**4*(.7+.3*vt(4*H+X))+(.053*Y**5+.026*(1-Y)**6)*P**3+.011*F**8*(1-vs(-4*P)),ae=_s(1,(U>0?1-W:W)*18)*_s(1,ze*3.9)*(1+.34*ze);return Q*ae}function Ne(){let P=i+1;for(let H=0;H<=i;H++){let U=H/i,F=(W-a)*x*(1-vs(-10*U)),Y=ze*.115*vt(vn*U)*(1.25-.65*U),X=de+(1-de)*vs(-12*U);for(let Q=H;Q<h;Q+=P){let ae=o.p[Q*3+1],fe=vn*W*10,_e=(.65*ze+.23*Math.abs(W-a))*U*U*(.017*vt(5.4*ae+2*U+fe)+.007*_n(11*ae-U*3)+.003*vt(17*ae+fe));je[Q]=Qe(U,ae,1),se[Q]=Qe(U,ae,-1),tt[Q]=g+Rr(.003,(o.p[Q*3+2]-g-F+Y+_e+je[Q])*X),Ke[Q]=g+Rr(.003,(r.p[Q*3+2]-g+F+Y-.86*_e+se[Q])*X)}}}function it({g:P,s:H}){let U=P.attributes.position.array,F=H<0?Ke:tt,Y=H<0?se:je,X=H<0?W:1-W,Q=3*Rr(1,Math.round(X*63));P.setDrawRange(0,6*(k-1)*Q);for(let ae=0;ae<=Q;ae++){let fe=Math.floor(ae/3),me=ae%3,_e=(fe+[0,.19,.82][me])/(Q/3),be=_e+.0017*vt(fe*.785398)*vt(_e*vn),yt=(1-be)*(.008+.014*X),ct=.0041*vt(fe*.77)+.0022*_n(fe*2.71)+.0031*vt(be*11)+83e-5*(fe%8-3.5),ut=ae===Q?0:me===0?-87e-5:42e-5,At=.116*(1-be),Ge=ct*(1-be*be*be*be);for(let Ut=0;Ut<k;Ut++){let Jt=I[Ut],bn=3*(ae*k+Ut),kt=o.p[Jt*3],tn=o.p[Jt*3+1],Rt=Jt%(i+1)/i,Ct=be*Y[Jt]*.23,ln=At*vs(-8*Rt)+Rt*(yt+Ge+ut+Ct);U[bn]=H*(kt+ln)*de,U[bn+1]=tn*(1+Ct*.33+.58*ut+5e-4*(1-be)+.53*Ge+46e-5*vt(fe*1.2+3*kt)*(1-be));let Rn=_s(.55*(F[Jt]-g),.004*(1-vs(-4*kt))+.014*Rt**4);U[bn+2]=g+ve*(kt+ln)+be*(F[Jt]-g-Y[Jt]-.0036*_s(1,Y[Jt]*1e3))+(be**5-be)*Rn}}yo(P,k,Q+1,H)}let ke=new Float32Array(153),E=!1,Oe=0,Fe=1,$=.18;function ne(P){if(!n.elastic)return;let H=Math.acos(1-2*(E?1-P:P))*48/vn,U=Math.min(47,Math.floor(H)),F=H-U,Y=n.elastic[U],X=n.elastic[U+1],Q=E?-1:1;for(let ae=0;ae<153;ae++)ke[ae]=Q*(Y[ae]+F*(X[ae]-Y[ae]))}function le(P,H){let U=P*16,F=H*8,Y=Math.min(15,U|0),X=Math.min(7,F|0),Q=U-Y,ae=F-X,fe=X*17+Y,me=ke;return(me[fe]*(1-Q)+me[fe+1]*Q)*(1-ae)+(me[fe+17]*(1-Q)+me[fe+18]*Q)*ae}function ue({s:P,geo:H,verso:U,thicken:F},Y,X,Q,ae,fe){let me=H.attributes.position.array,_e=vt(vn*Y),be=vn*Y,yt=Q?1:-1;ae&&(X*=Math.abs(_n(be)),ne(Y));let ct=.66*kc(X),ut=.052,At=vn*.952*Math.pow(X,.53);for(let Ge=0;Ge<=s;Ge++){let Ut=Ge/s,Jt=0,bn=0,kt=0;for(let tn=0;tn<=i;tn++){let Rt=tn+Ge*(i+1),Ct=Rt*3,ln=tn/i,Rn=o.p[Ct],M=o.p[Ct+1],D=0,Z=(Rn+yt*M-3.371+ct)*Math.SQRT1_2;if(X>0&&Z>0){let q=_s(At,Z/ut),N=Rr(0,Z-ut*q),pe=(ut*vt(q)+N*_n(q)-Z)*Math.SQRT1_2;Rn+=pe,M+=yt*pe,D=ut*(1-_n(q))+N*vt(q)}if(ae){if(!tn)Jt=Rn*de*(1-2*Y),bn=tt[Rt]*(1-Y)+Ke[Rt]*Y+Rn*ve,kt=ge;else{let pe=o.p[Ct]-o.p[Ct-3],we=ln-.5/i,Ue=(tt[Rt]-tt[Rt-1])/pe+ve,Pe=(Ke[Rt]-Ke[Rt-1])/pe+ve,Ze=Math.atan2(Ue,de),et=vn-Math.atan2(Pe,de),Xe=_e*((1.67*_n(be)+.94)*(we-.44)+.37*vt(vn*(1.45*we-.48*Y))-.17),dt=($-.5)*2*(Ut-.5),Mt=E?1-Y:Y,Ft=_e*((.24+.49*we)*dt+.086*vt(3*be+1.4*we)),Pt=.175*_e*we**2*vt(16*Mt-4.2*we-3*dt)*Math.exp(-2.9*(Mt-.73)**2),Et=.062*_e*we**3*vt(6*be+3*Ut+2*we);kt=Ze*(1-Y)+et*Y+Fe*(.87*Xe+(E?-1:1)*(.87*Ft+Pt)+Et+le(we,Ut)*(.24+.76*we))*(1-vs(-8*we))*(1-.48*ge),kt=Math.max(Ze,Math.min(et,kt));let Je=pe*((1-Y)*kc(de*de+Ue*Ue)+Y*kc(de*de+Pe*Pe));Jt+=Je*_n(kt),bn+=Je*vt(kt)}let q=ge+(vn-2*ge)*Y,N=Rn-o.p[Ct];Y>.5&&(D=-D),me[Ct]=Jt+N*_n(q)-D*vt(q),me[Ct+1]=M+(.5-$)*.125*_e*ln**1.65*(.68+.18*_n(vn*Ut))+.012*vt(2*be)*ln*ln,me[Ct+2]=bn+N*vt(q)+D*_n(q)+fe}else{if(!fe&&P===(E?-1:1)&&Oe){let q=1-Math.abs(Ut-$);D+=Oe*(.078*ln**4*q**3+.015*ln**3*q),Rn-=Oe*.0031*ln**4*q**4}me[Ct]=P*(Rn*de-D*ve),me[Ct+1]=M,me[Ct+2]=(P<0?Ke[Rt]:tt[Rt])+Rn*ve+D*de+fe}}}yo(H,i+1,s+1,P),U&&F()}let Me={};function Be(P){Se(),Ae&&We(0),P.cover&&Mo(d,P.cover);let H=Zi(P.fraction),U=Zi(P.open),F=Zi(P.curve),Y=W!==H||Me.open!==U||ze!==F,X=Zi(P.foldL),Q=Zi(P.foldR),ae=P.turn!=null;W=H,ze=F,ge=.47*U,de=_n(ge),ve=vt(ge),$=Zi(P.grip??.18),E=P.direction===-1,Fe=.36+Zi(P.flexLeaf??.64);let fe=ae?E?1-P.turn:P.turn:0,me=Oe;if(Oe=ae?Fe*(Math.min(1,fe*17)*Math.exp(-((fe-.105)**2)/.0067)+.15*Math.exp(-((fe-.29)**2)/.0012)):0,Y){for(let{obj:_e,side:be}of u)_e.rotation.y=-be*ge,_e.position.set(be*g*ve,0,g*(1-de));p.forEach(_e=>_e()),Ne(),ee.forEach(it),ce.forEach(Ie)}for(let[_e,be,yt,ct,ut,At,Ge,Ut,Jt,bn]of[[w,y,X,!!P.upperL,Me.l,Me.ul,P.left,P.leftBack,P.leftUnder,1],[S,R,Q,!!P.upperR,Me.r,Me.ur,P.right,P.rightBack,P.rightUnder,0]]){C(_e,Ge,Ut),(Y||me!==Oe||yt!==ut||ct!==At)&&ue(_e,bn,yt,ct,!1,0);let kt=yt>0||!!(Oe&&_e.s===(E?-1:1));be.source=Jt,be.face.visible=kt,kt&&(Mo(be.face,Jt),(Y||!ut||me!==Oe)&&ue(be,bn,0,!1,!1,-.0035))}A.rim.visible=A.face.visible=A.verso.visible=ae,ae&&(C(A,P.front,P.back),ue(A,Zi(P.turn),Zi(P.turnFold),!!P.turnUpper,!0,.00195)),Me={open:U,l:X,r:Q,ul:!!P.upperL,ur:!!P.upperR}}function Ve(P){t.updateWorldMatrix(!0,!0);let H=P.intersectObjects(O,!1)[0];if(!H)return null;if(P.ray.direction.z>0){let Y=P.intersectObjects(u.map(X=>X.obj),!1)[0];if(Y&&Y.distance<H.distance)return null}let U=H.object===w.face||H.object===w.verso?-1:1,F=U<0?1-H.uv.x:H.uv.x;return(H.object===w.verso||H.object===S.verso)&&(F=1-F),{side:U,u:F,v:H.uv.y,point:H.point}}function T(P){let H=A.geo.attributes.position.array;for(let U=0;U<3;U++)for(let F=0;F<7;F++){let Y=3*(Math.round(U*s/2)*(i+1)+Math.round(F*i/6));P[7*U+F].set(H[Y],H[Y+2])}}function v(P){let H=Math.round(s/2)*(i+1)+i;P.set(Ke[H]-se[H],tt[H]-je[H])}let V=new Map,j=[new Float32Array(3*h),new Float32Array(3*h)],re=new G,K=new St;function Se(P){for(let[H,{page:U,under:F,visible:Y,saved:X}]of V)P&&P!==H||(U.geo.attributes.position.array.set(X),yo(U.geo,i+1,s+1,U.s),U.thicken(),F.face.visible=Y,V.delete(H))}function ie(P){if(!P){Se();return}let H=Array.isArray(P)?P:[P];for(let U of V.keys())H.some(F=>F.side===U)||Se(U);for(let U of H)De(U)}function De(P){if(P.progress<=.078||P.progress>=.53){Se(P.side);return}let{side:H,reversed:U,matrix:F,twist:Y,curl:X,progress:Q}=P,ae=H<0?w:S,fe=H<0?y:R,me=ae.geo.attributes.position.array,_e=ae.geo.attributes.uv.array,be=j[H<0?0:1];V.has(H)||(be.set(me),V.set(H,{page:ae,under:fe,visible:fe.face.visible,saved:be}),fe.face.visible||(Mo(fe.face,fe.source),ue(fe,0,0,!1,!1,-.0035)),fe.face.visible=!0),t.updateWorldMatrix(!0,!1),K.copy(t.matrixWorld).invert().multiply(F);let yt=U?-1:1;for(let ct=0;ct<h;ct++){let ut=yt*(2*_e[ct*2]-1),At=2.8*(_e[ct*2+1]-.5),Ge=X+Y*At,Ut=ut*Ge,Jt=Math.abs(Ge)<1e-4?ut:vt(Ut)/Ge,bn=Math.abs(Ge)<1e-4?0:2*vt(Ut*.5)**2/Ge;re.set(Jt,At,bn+yt*.0025).applyMatrix4(K);let kt=ct%(i+1)/i,tn=.078+.055*(1-kt),Rt=Ye((Q-tn)/(.35-tn)),Ct=3*ct;me[Ct]=be[Ct]+(re.x-be[Ct])*Rt,me[Ct+1]=be[Ct+1]+(re.y-be[Ct+1])*Rt,me[Ct+2]=be[Ct+2]+(re.z-be[Ct+2])*Rt+.075*kt*kt*vt(vn*Rt)}yo(ae.geo,i+1,s+1,H),ae.thicken()}let Ae=0,xe=[];function Ee(){let P=(H,U,F=0,Y=!1,X=null)=>{let Q=H.attributes.position.array,ae=Y?H.drawRange.count/(6*(k-1))+1:s+1,fe=Y?k:i+1,me=Q.slice(0,ae*fe*3),_e=new Float32Array(me.length),be=.005+.095*(U<0?W:1-W);for(let yt=0;yt<ae*fe;yt++){let ct=yt*3,ut=Y?I[yt%k]*3:ct,At=Y?Math.floor(yt/fe)/(ae-1):1,Ge=(be-F)*At,Ut=o.p[ut]+.082+(Y?.003*vt(5.2*At*ae)*(1-At):0);_e[ct]=U*(Ut*de-Ge*ve),_e[ct+1]=o.p[ut+1],_e[ct+2]=g+Ut*ve+Ge*de}xe.push({g:H,s:U,original:me,target:_e,width:fe,rows:ae,page:X})};for(let{g:H,s:U}of ee)P(H,U,0,!0);for(let{g:H,s:U,slip:F,lift:Y}of ce)F.visible&&P(H,U,.0027-.001*Y);for(let H of[w,S,y,R])H.face.visible&&P(H.geo,H.s,H.verso?0:.0035,!1,H)}function We(P){if(Ae!==P){Ae||Ee(),Ae=P;for(let{g:H,s:U,original:F,target:Y,width:X,rows:Q,page:ae}of xe){let fe=H.attributes.position.array;if(!P)fe.set(F);else for(let me=0;me<F.length;me++)fe[me]=F[me]+(Y[me]-F[me])*P;yo(H,X,Q,U),ae?.verso&&ae.thicken()}P||(xe.length=0)}}let Le=[new St,new St],Te=new St,qe=new St,L=!1;function ye(P){if(P&&Se(),!P&&!L)return;L=P>0;let H=.0873,U=Zi((P-.05)/.78);We(U*U*(3-2*U)),qe.makeTranslation(-.987*P,0,.068+.0204*P),qe.multiply(Te.makeRotationY(vn*P*.5)),qe.multiply(Te.makeScale(1-(1-.01435/.027)*Ae,1,1-.42*Ae)),qe.multiply(Te.makeTranslation(0,0,-.068));for(let F=0;F<2;F++){let Y=Le[F].makeTranslation(-1.0695*P,0,H);Y.multiply(Te.makeRotationY(F?0:vn*P)),Y.multiply(Te.makeTranslation(0,0,g-H)),Y.multiply(Te.makeRotationY((F?1:-1)*ge*P)),Y.multiply(Te.makeTranslation(0,0,-g))}for(let F of t.children)if(F.updateMatrix(),F.matrixAutoUpdate=!L,L){let Y=F.userData.board;Y?F.matrix.premultiply(Le[Y>0?1:0]):F.matrix.premultiply(qe)}}return{group:t,update:Be,hit:Ve,sampleLeaf:T,sampleBlock:v,shut:ye,land:ie}}var Ca=`
 uniform sampler2D palmMask;
 uniform vec2 bufferSize;
 uniform float handAmount;
 uniform vec4 rig;
 uniform float beam;
 uniform vec2 seamLight;
 float handShade(float height){
  if(handAmount<.001)return 1.;
  vec2 st=gl_FragCoord.xy/bufferSize;
  st+=vec2(.024,-.017)*height;
  return 1.-.69*handAmount*texture2D(palmMask,st).r;
 }
`,Cp=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,Rp=`
 vec3 rimNormal=normalize(inverseTransformDirection(normal,viewMatrix));
 float grazingEdge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),2.1);
 float lip=smoothstep(.04,1.,dot(rimNormal,normalize(vec3(.84,.72,.24))));
 vec3 cleanLight=regular*brightness;
 vec3 studioBase=mix(outgoingLight,cleanLight,.16);
 vec3 gallery=mix(outgoingLight,cleanLight,.43)*vec3(1.,1.014,1.027);
 float grazingRim=grazingEdge*grazingEdge;
 vec3 blackRoom=studioBase*(.83+.58*lip)+vec3(.08,.095,.11)*(grazingRim+.033*lip);
 vec3 scan=studioBase*(.115+.42*spill+1.38*slit)+vec3(.14,.16,.18)*slit*(.14+grazingRim);
 vec3 redRoom=studioBase*vec3(1.19,.084,.063)+vec3(.18,.005,.002)*(.65*lip+grazingRim);
 outgoingLight=outgoingLight*(1.-lightSum)+gallery*rig.x+blackRoom*rig.y+scan*rig.z+redRoom*rig.w;
 // A soft strip travels along the sewn edge, picking up each stitch in
 // sequence. Its footprint follows the binding, not the camera viewport.
 float raking=worldSheet.y-seamLight.y+.26*(worldSheet.x+.99);
 float strip=exp(-raking*raking*10.4);
 float pool=exp(-raking*raking*1.72);
 float reach=exp(-max(0.,worldSheet.x+.98)*1.13);
 outgoingLight*=mix(vec3(1.),vec3(.28,.306,.34)+reach*vec3(1.,.959,.913)*(.71*pool+.42*strip),seamLight.x);
`,Pp=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function Z_(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let l=r+.027*Math.sin(a*.45+n*3),c=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(l*Math.cos(t)-c*Math.sin(t))/e,y:.61+.55*(c*Math.cos(t)+l*Math.sin(t))}})}function Ip(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new ps(n);s.generateMipmaps=!1,s.minFilter=Wn;let r={value:new Dt(0,0,0,0)},o={value:0},a={value:new at},l={value:s},c={value:0},h=new Dt(0,0,0,0),u={value:new at},d=0,p=[],g=!1,x=!1;function m(w){w.getDrawingBufferSize(a.value),n.width=e.width=Math.max(112,Math.round(270*innerWidth/innerHeight)),n.height=e.height=270,s.needsUpdate=!0,f(p)}function f(w){let S=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,S,y);for(let R of w){if(R?.length!==21)continue;let A=Math.max(.4,Math.min(1.65,Za(R,S/y).size*4.8)),C=_=>(1-R[_].x)*S,O=_=>R[_].y*y;i.clearRect(0,0,S,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let b=(_,I,k=!1)=>{i.lineWidth=I*A,i.beginPath();for(let J of _)i.lineTo(C(J),O(J));k&&(i.closePath(),i.fill()),i.stroke()};b([0,1,2,5,9,13,17],21,!0);for(let _ of[1,5,9,13,17])b([_,_+1,_+2],_===1?15:12),b([_+2,_+3],_===17?8:10);i.lineWidth=35*A,i.beginPath(),i.moveTo(C(0),O(0)),i.lineTo(C(0)+(C(0)-C(9))*4,O(0)+(O(0)-O(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-A)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:l,handAmount:c,seamLight:u},resize:m,hands(w){p=w,f(w),c.value=w.length?1:0},light(w){h.set(+(w===4),+(w===5),+(w===6),+(w===7)),x||(r.value.copy(h),x=!0)},step(w){let S=r.value.clone().sub(h).length();return S>0&&r.value.lerp(h,S<5e-4?1:1-Math.exp(-w/163)),d+=w/1e3,o.value=2.86*Math.sin(d*.74),S>0||r.value.z>0},demo(w){let S=Math.min(1,(w?.t||0)/7.6);u.value.set(w?.macro||0,-1.12+1.88*S*S*(3-2*S)),!p.length&&w?.shadow?(f([Z_(w.t,innerWidth/innerHeight)]),c.value=w.shadow,g=!0):g&&(g=!1,f(p),c.value=p.length?1:0)}}}function Dp(n,e,t,i,s,r,o=null){let a=15.96*s*.91,l=15.96*r,c=e.fan,h=e.ring,u=Ye(h/(c+h||1)),d=e.spread,p=e.pitch,g=t-e.fanAt,x=Math.abs(g),m=1-Math.exp(-x*(.19+.23*d)),f=Math.sign(g)*(.74*m+.26*x/Math.max(1,i-1)),w=Math.min(l*(o?.68:.74),a*(o?.491:.78)),S=(a*.5-w*(o?.53:.38))*(.58+.42*d),y=f*S,R=w*(.096-(.19+.16*d)*f*f),A=6.4-(o?8.2:5.3)*m-.071*x,C=w*(1-.32*Math.abs(f)),O=i/2,b=oh(t-e.ringAt,i),I=1.48*(Math.tanh(.276*b)/Math.tanh(.276*O))+(Math.PI-1.48)*b/O,k=Math.sin(I),J=Math.cos(I),te=(1-J)/2,oe=Math.min(l*(o?.51:.56),a*(o?.47:.735))*(1-.66*Math.tanh(Math.abs(b)*.19)),ee=k*a*(.37+.03*p),he=l*(-.14+te*(.26+.26*p)),W=6.4-te*21-(o?3.5*Math.tanh(Math.abs(b)*.55):0),ge=1-Ye((Math.abs(b)-.2)/2.8),de=(je,se)=>je+(se-je)*u,ve=de(Math.exp(-x*1.1),ge),ze=e.marks.get(o?.first||t)?.lift||0,tt=Math.max(0,ze-.19);n.z=de(A,W)+tt*1.45;let Ke=1-n.z/36;return n.x=de(y,ee)*Ke,n.y=(de(R,he)+tt*l*.073)*Ke,n.scale=de(C,oe)/2.8*Ke,n.rx=de(.055+.135*f*f,.04+te*(.09+.38*p)),n.ry=de(-f*(.65+.37*d),-1.16*k),n.rz=de(-f*(.49+.54*d),-.14*k),n.curl=.047+.124*(1-ve),n.focus=ve,n.shade=de(.51+.49*Math.exp(-x*.34),.39+.34*(1-te)+.27*ge)+tt*.27,n}var{sin:Vt,cos:Ji,PI:sn,max:qs,min:wi,abs:bo}=Math,Bt=(n,e,t)=>n+(e-n)*t,ii=G,J_=`
 uniform float curl, twist;
 uniform mat4 beforeLeaf,afterLeaf;
 uniform vec4 bendPair;
 uniform vec2 proximity;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying float depth,face,contactShade;
 // Project into the neighbour's sheet coordinates. Only the side of
 // this leaf facing that neighbour receives the soft contact shadow.
 float shelter(vec3 at,vec3 axis,mat4 other,vec2 bend){
   vec3 q=(other*vec4(at,1.)).xyz;
   vec2 xy=clamp(q.xy,vec2(-1.,-1.4),vec2(1.,1.4));
   float k=bend.x+bend.y*xy.y;
   vec3 delta=vec3(xy,.5*k*xy.x*xy.x)-q;
   float rr=dot(delta,delta);
   float facing=dot(mat3(other)*axis,delta)*inversesqrt(.001+rr);
   float wrap=.24+.76*smoothstep(-.19,.7,facing);
   return wrap/(1.+8.5*rr);
 }
 void main(){
   paperUV=position.xy/vec2(2.,2.8)+.5;face=normal.z;
   float x=position.x,y=position.y;
   float k=curl+twist*y;
   float a=x*k;
   float dx=abs(k)<.0001?x:sin(a)/k;
   float halfSin=sin(a*.5);
   float dz=abs(k)<.0001?0.:2.*halfSin*halfSin/k;
   vec3 tangent=vec3(cos(a),0.,sin(a));
   vec3 crossGrain=vec3(-twist*x*x*sin(a)/3.,1.,.5*twist*x*x);
   vec3 axis=cross(tangent,crossGrain);
   paperNormal=normalMatrix*axis;
   vec3 local=vec3(dx,y,dz+position.z);
   contactShade=1.;
   if(proximity.x>0.)contactShade-=proximity.x*shelter(local,axis*face,beforeLeaf,bendPair.xy);
   if(proximity.y>0.)contactShade-=proximity.y*shelter(local,axis*face,afterLeaf,bendPair.zw);
   vec4 p=modelViewMatrix*vec4(local,1.);
   depth=-p.z;
   gl_Position=projectionMatrix*p;
 }`,$_=`
 ${Ca}
 uniform sampler2D ink,verso,fibres;
 uniform float onTable,glass,hasBack,picked,focal,defocus;
 uniform vec3 lightDir, tint;
 uniform float gain, shade, mist, opacity, joinSide;
 varying vec2 paperUV;
 varying vec3 paperNormal;
 varying float depth,face,contactShade;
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
   float rim=pow(max(0.,1.-abs(n.z)),3.);
   float falloff=1.-mist*smoothstep(23.,108.,depth);
   float glint=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),22.);
   vec3 diffuse=printRGB*(vec3(.31,.305,.296)+tint*.81*key);
   vec2 edge=min(st,1.-st)/max(fwidth(st),vec2(.0001));
   float cut=1.-smoothstep(.0,.72,min(edge.x,edge.y));
   vec3 colour=(diffuse*contactShade+(.021*glint+.052*rim)*tint+cut*.13)*shade;
   float body=.67+.35*abs(dot(n,lightDir));
   colour=mix(colour,printRGB*(body+.19*glass)+glint*(.024+.05*inkLevel)+rim*.035,onTable);
   float gutter=joinSide<0.?1.-paperUV.x:paperUV.x;
   colour*=1.-abs(joinSide)*(.28*exp(-gutter*62.)+.06*exp(-gutter*18.));
   float line=1.-smoothstep(.75,1.8,min(edge.x,edge.y));
   colour=mix(colour,vec3(.96,.034,.012),line*picked);
   colour*=mix(1.,.092+.18*glass,defocus);
   if(abs(face)<.5)colour=vec3(.73,.7,.62);
   float sweep=exp(-pow(abs((gl_FragCoord.x/bufferSize.x-.5)*5.-beam),2.)*5.);
   colour*=mix(vec3(1.),vec3(1.13,.14,.12),rig.w*(1.-onTable));
   colour*=1.+rig.z*(1.-onTable)*(sweep*1.1-.64)+rig.y*(rim*.6-.13)*(1.-onTable);
   colour*=handShade((36.-depth)*.18);
   gl_FragColor=vec4(colour*gain*falloff*falloff,opacity*(1.-glass*.29*(1.-.94*focal)));
   #include <colorspace_fragment>
 }`;function K_(n,e,t){let s=qs(24,n*6),r=Array.from({length:qs(2,n)},()=>new ii),o=new xr(r,!1,"catmullrom",.42),a=new qn,l=[],c=new $t(new Float32Array((s+1)*9*3),3).setUsage(br),h=new $t(new Float32Array(c.array.length),3).setUsage(br),u=new $t(new Float32Array(c.array.length),3),d=[],p=[];for(let R=0;R<9;R++)d.push(Ji(2*sn*R/9)),p.push(Vt(2*sn*R/9));for(let R=0;R<=s;R++)for(let A=0;A<9;A++){let C=R*9+A,O=R*9+(A+1)%9,b=.9+.1*Ji(A*6*sn/9+R*.89);u.setXYZ(C,b,.027*b,.006*b),R&&l.push(C-9,O-9,C,O-9,O,C)}a.setAttribute("position",c),a.setAttribute("color",u),a.setAttribute("normal",h),a.setIndex(l);let g=new nn(a,new Dn({side:mn,vertexColors:!0,uniforms:{lightDir:e,mist:t},vertexShader:`varying vec3 yarn,axis; varying float depth;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    depth=-p.z;yarn=color;axis=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec3 yarn,axis; varying float depth;
   uniform vec3 lightDir;uniform float mist;
   void main(){
    vec3 n=normalize(axis);
    float diffuse=max(0.,dot(n,lightDir));
    float sheen=pow(max(0.,dot(n,normalize(lightDir+vec3(0.,0.,1.)))),12.);
    vec3 colour=yarn*(.38+.72*diffuse)+vec3(.11,.055,.034)*sheen;
    float fade=1.-mist*smoothstep(23.,108.,depth);
    gl_FragColor=vec4(colour*fade*fade,1.);
    #include <colorspace_fragment>
   }`}));g.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",g.frustumCulled=!1;let x=new ii,m=new ii,f=new ii,w=new ii,S=new ii;function y(R){if(g.visible=R>1e-4&&n>1,!!g.visible){o.getPoint(0,x),w.set(0,0,1);for(let A=0;A<=s;A++){o.getPoint(wi(1,(A+1)/s),m),A<s&&f.subVectors(m,x).normalize(),Math.abs(f.dot(w))>.99&&w.set(0,1,0),S.crossVectors(f,w).normalize(),w.crossVectors(S,f);for(let C=0;C<9;C++){let O=d[C],b=p[C],_=O*w.x+b*S.x,I=O*w.y+b*S.y,k=O*w.z+b*S.z;h.setXYZ(A*9+C,_,I,k),c.setXYZ(A*9+C,x.x+R*_,x.y+R*I,x.z+R*k)}x.copy(m)}c.needsUpdate=h.needsUpdate=!0}}return{mesh:g,points:r,update:y}}function Lp(n,e,{uniforms:t={},fibres:i=null,reverse:s=[]}={}){let r=new Mi;r.name="\u0420\u0430\u0437\u043B\u0451\u0442";let o=new Hs(2,2.8,.005,24,16,1),a=new bi(4,4.8);function l(){return new Dn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,1.394);
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let c={value:0},h={value:0},u={value:new ii},d={value:new st},p={value:1},g={value:0},x=e.map(ke=>{let E=new Yt(ke);return E.colorSpace=hn,E.anisotropy=4,E.needsUpdate=!0,E}),m=n.flat().map(ke=>{let E=x[ke-1],Oe=x[s[ke]-1],Fe=new Dn({vertexShader:J_,fragmentShader:$_,uniforms:{beforeLeaf:{value:new St},afterLeaf:{value:new St},bendPair:{value:new Dt},proximity:{value:new at},...t,onTable:c,glass:h,verso:{value:Oe||E},hasBack:{value:+!!Oe},fibres:{value:i},picked:{value:0},ink:{value:E},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:u,tint:d,gain:p,mist:g}}),$=new nn(o,Fe);return $.name="\u041B\u0438\u0441\u0442 "+ke,$.userData.page=ke,r.add($),$}),f=m.map(()=>{let ke=new nn(a,l());return ke.visible=!1,r.add(ke),ke}),w=m.length,S=K_(w,u,g);r.add(S.mesh);let y=new ii,R=new ii,A=new Xn,C=new ti(0,0,0,"ZYX"),O=new ti(0,0,0,"YXZ"),b=new Xn,_=new Xn,I=new ii(0,0,1),k=m.map(()=>new St),J=new st,te={},oe=new Xn,ee=new ii,he=new ii,W=new ii(0,1,0),ge=new Xn;function de(ke,E,Oe,Fe,$,ne){E.multiply(ge.setFromAxisAngle(W,-Oe*Fe));let le=bo(ne)<1e-4?1:Vt(ne)/ne,ue=bo(ne)<1e-4?0:(1-Ji(ne))/ne;ke.add(he.set(Oe*(le+6e-4),0,-ue).applyQuaternion(E).multiplyScalar($))}let ve,ze,tt,Ke,je=new Float32Array(w).fill(NaN),se=new Float32Array(w),ce=Array.from({length:w},(ke,E)=>E);function Ie(ke){let E=ke.marks;ce.sort((Oe,Fe)=>(E.get(Oe+1)?.order||0)-(E.get(Fe+1)?.order||0)||Oe-Fe);for(let Oe=0;Oe<w;Oe++){let Fe=ce[Oe],$=ve[Fe],ne=E.get(Fe+1),le=0;if(ne?.order)for(let ue=0;ue<Oe;ue++){let Me=ce[ue],Be=E.get(Me+1),Ve=bo(($.x-ve[Me].x)/$.scale+ne.x-(Be?.x||0));if(Ve>=2.02)continue;let T=bo(($.y-ve[Me].y)/$.scale+ne.y-(Be?.y||0));if(T>=2.82)continue;let v=Ye(wi(2.02-Ve,2.82-T)/.08);le=qs(le,v*(se[Me]+.035+.19*(Be?.lift||0)))}se[Fe]=le+.56*(ne?.lift||0)+1.2*Vt(sn*Ye(ne?.turn||0))}}function Qe(ke,E,Oe,Fe,$){let ne=null,{expanded:le,clock:ue,travel:Me=0,weights:[Be,Ve,T],page:v,rx:V,ry:j,flex:re}=ke,K=Ye(le),Se=ke.desk,ie=(Se?.level||0)*Be,De=Ye((Se?.fan||0)+(Se?.ring||0));c.value=ie*K*(1-De),h.value=(Se?.glass||0)*c.value,(E!==ze||Oe!==tt)&&(ze=E,tt=Oe,ve=rd(n,E,Oe),Ke=ve.map((X,Q)=>Q).sort((X,Q)=>ve[X].row-ve[Q].row||(ve[X].row%2?Q-X:X-Q))),u.value.fromArray(Fe.loc).normalize(),d.value.set(Fe.key).lerp(J.set(Fe.edge),.11),p.value=$,g.value=.91*Ve,r.rotation.set(V*K,j*K,0,"YXZ");let Ae=E<.88,xe=Ae?wi(Oe*.695,E*.88):wi(1.28,Oe*1.32,E*.536),Ee=wi(1,E/.95),We=Ye((wi(Ve,le)-.45)/.55),Le=qs(0,w-28)*.5*(1-Ji(Me*.236))*We,Te=1-(1-Ve)**2,qe=4*Ve*(1-Ve),L=1-.19*Vt(sn*le)**2,ye=Se?.held||Se?.hover,P=ve[ye-1],H=Se?.marks.get(ye),U=0;if(ie>0){Ie(Se);for(let X of Se.marks.values())U=qs(U,Ye(X.focus))}for(let X=0;X<w;X++){let Q=m[X],ae=X/qs(1,w-1),fe=X+1,me=ve[X],_e=Q.material.uniforms,be=De>0?Se.sequence?.pages[fe]:null,yt=be?.first||fe,ct=!!be&&Se.paired,ut=Se?.marks.get(fe),At=Se?.selected===yt,Ge=Ye(Se?.marks.get(yt)?.focus||0),Ut=ut?.lift||0;_e.joinSide.value=0;let Jt=me.x+(ut?.x||0)*me.scale,bn=me.y+(ut?.y||0)*me.scale,kt=P&&!Se.close?Math.exp(-((P.x+(H?.x||0)*me.scale-Jt)**2+(P.y+(H?.y||0)*me.scale-bn)**2)/(me.scale**2*9)):0,tn=s[fe],Rt=f[X];_e.ink.value=(At||Ge)&&ke.hd?.(fe)||x[X],_e.verso.value=(At||Ge)&&tn&&ke.hd?.(tn)||x[tn-1]||x[X],_e.focal.value=c.value*Ge,_e.defocus.value=ie*K*U*(1-Ge)*Ye((le-.58)/.42),_e.picked.value=ke.pointed===fe?1:At&&ke.t==null?c.value*(1-Ge)*Ye((le-.7)/.3):0,_e.opacity.value=1,Q.material.polygonOffset=!1,_e.proximity.value.set(0,0),Q.material.transparent=h.value>.001,Q.material.depthWrite=!Q.material.transparent;let Ct=ke.anchor===(ct?yt:fe),ln=bo((ct?yt:fe)-v)/w,Rn=ke.anchor&&!Ct,M=Rn?.32+.27*ln:.035+.257*ln,D=Ye((le-M)/(Rn?.635-.25*ln:.68));Q.visible=D>2e-4;let Z=!!(!ct&&ut?.back&&tn),q=Z?tn:fe,N=Ct?be?.side||(q===v?-1:1):fe<=v?-1:1,pe=Vt(sn*D),we=ae*sn*2.35-ue*.66-.91,Ue=Ji(we),Pe=.35*Vt(ue*.71+me.x*.22+me.row*.63),Ze=X*.604+Me*.19,et=(1-We)*(1-Ye((X-Le)/18)),Xe=4.72+.38*Vt(X*.158+ue*.55)+et*3.1,dt=36-(12.4+(X-Le)*.765)*Ee,Mt=Ze-sn/2;if(ke.t!=null){let gt=ke.t<26.9?0:7.643999999999999;je[X]=Math.round((X*.604+gt*.19-sn/2)/(2*sn))}else(Ve===0||Ve===1&&D===1||Number.isNaN(je[X]))&&(je[X]=Math.round(Mt/(2*sn)));let Ft=Ae?17.1:20.1,Pt=(ae-.5)*Ft+.55*Vt(we),Et=3.1*Vt(we)+.41*Vt(2*we+.34),Je=4.05*Ue,Gt=(Ae?-Et:Pt)*xe*L,bt=(Ae?Pt:Et)*xe*L,Vn=me.x,Rs=me.y+Pe*.21;y.set((Vn*Be+Gt*T)*(1-Ve)+Xe*Ji(Ze)*Ee*Te,(Rs*Be+bt*T)*(1-Ve)+Xe*Vt(Ze)*Ee*Te,(Pe-me.x**2*.008)*Be+(dt-16*et)*Ve+Je*T);let Hn=(Be*me.scale+Ve*Ee*1.29+T*xe*L*1.27)*(1-.44*qe),ar=.07*Vt(ue+me.row)*Be-.46*Ve,Wt=-me.x*.015*Be+.2*Ve,Kn=.012*Vt(ue+me.x*.21)*Be;if(A.setFromEuler(C.set(ar*D,Wt*D,(Kn+(Mt-2*sn*je[X])*Ve)*D)),T){let gt=Ft/(2.35*sn)+.55*Ue,Ot=3.1*Ue+.82*Ji(2*we+.34),jn=-4.05*Vt(we);b.setFromEuler(O.set(Math.atan2(Ot,Math.hypot(gt,jn))*T*D,Math.atan2(-gt,-jn)*T*D,(.54*Ue+.19*Vt(we+.73))*T*D)),Ae&&b.premultiply(_.setFromAxisAngle(I,sn/2*T*D)),A.premultiply(b)}let Pn=Vt(X*.145+4.4*D);Q.position.set(Bt(N,y.x,D)+pe*(N*(Ae?.31:.92)+.24*Pn),y.y*D+pe*.69*Vt(X*.112+D*2),Bt(.084+.025*(1-ln),y.z,D)+pe*(.93+.49*Pn)),Q.scale.setScalar(Bt(.984,Hn,D)*(1-(Ae?.21:.07)*pe)),Q.quaternion.setFromEuler(C.set(0,-N*(ke.hinge||0)*(1-D),0)).multiply(A),pe&&Q.rotateY(pe*(-N*.62+.17*Pn)),_e.curl.value=(.13*Be+.33*Ve+.21*T+.082*Vt(X*.17+1.45*ue))*D+pe*N*.56*re,_e.twist.value=(.057+.035*T)*Vt(ue*1.18+X*.122)*D+pe*.13*Pn*re,_e.shade.value=Bt(.59,1,D)*(.97-.21*T*(1-Ue)-.035*Ji(X*.84)),ke.pointed===fe&&(_e.shade.value+=.22);let Nt=ie*D,jt=0,Or=(ke.anchor?Ye((le-.94)/.06):Ye((Nt-.84)/.16))*(1-De);if(Rt.visible=Or>.001&&Ge<.56,Q.renderOrder=Nt>.8?2+(ut?.order||0)+(Ge>.05?1e6:0):0,Nt>0){let gt=Ut*.56+kt*.047,Ot=Ye(ut?.turn||0),jn=Vt(Ot*sn),Ps=.012+me.scale*(se[X]+.047*kt),ki=11.4*Ge;y.set(Bt(Jt,0,Ge),Bt(bn,0,Ge),Ps+ki),Q.position.lerp(y,Nt);let is=Bt(me.scale,wi(15.96*Oe*.918/2.8,15.96*E*.84/2)*(1-ki/36),Ge);if(Q.scale.setScalar(Bt(Q.scale.x,is,Nt)),jt=sn*Ot*Ye(Nt),A.setFromEuler(C.set((-.12*gt-.023*kt)*(1-Ge),.08*Ut*(1-Ge),.016*Vt(X*3.1)*(Ut+kt)*(1-Ge))),Q.quaternion.slerp(A,Nt),_e.curl.value=Bt(_e.curl.value,(.013+.006*Ji(X*7)+gt*.24+jn*.34)*(1-.68*Ge),Nt),_e.twist.value=Bt(_e.twist.value,(.009+.028*kt)*Vt(X*.28)*(1-Ge),Nt),Rt.visible){let ui=wi(1,Ps/me.scale+Ge*4),sh=Rt.material.uniforms;sh.width.value=qs(.07,bo(Ji(sn*Ot))),sh.penumbra.value=.067+.54*ui,sh.opacity.value=(.39-.23*ui)*Or*(1-Ye(Ge/.56))*(1-.65*jn),Rt.scale.set(me.scale,me.scale,1),Rt.position.set(Q.position.x+me.scale*(.029+.22*ui),Q.position.y-me.scale*(.041+.31*ui),-.04),Rt.renderOrder=1}if(Rn){let ui=Vt(sn*D);Q.position.set(Bt(N,y.x,D)+N*ui*(1.17+.46*ln),y.y*D+ui*(.28*Vt(me.row*1.17)+.29*N),Bt(.078+.042*(1-ln),wi(y.z,1.65),D)+ui*(.55+.48*ln)),Q.scale.setScalar(Bt(.984,me.scale,D)),Q.quaternion.setFromEuler(C.set(0,-N*(ke.hinge||0),0)).slerp(A,D),jt=sn*Ot*D,Q.rotateY(-N*ui*.62),Rt.visible&&(Rt.position.x=Q.position.x+me.scale*.03,Rt.position.y=Q.position.y-me.scale*.04),_e.curl.value=Bt(.04,_e.curl.value,D)+ui*.28*N*re,_e.twist.value*=D}}if(De>0&&Nt>0){let gt=Dp(te,Se,be?.number||fe,be?Se.sequence.rows.length:w,E,Oe,be),Ot=De*(Rn?Ye((D-.33)/.67):Nt),jn=be?0:Math.sin(Ye(ut?.turn||0)*sn);be&&(jt*=1-Ot),ee.set(gt.x*(1-Ge),gt.y*(1-Ge),Bt(gt.z+jn*3.25,11.4,Ge));let Ps=wi(15.96*Oe*.918/2.8,15.96*E*.88/(be?.side?4:2))*(1-11.4/36),ki=Bt(gt.scale,Ps,Ge),is=Bt(be?.side?.048:gt.curl+.16*jn,.011,Ge);oe.setFromEuler(C.set(gt.rx*(1-Ge),gt.ry*(1-Ge),gt.rz*(1-Ge))),be?.side&&(de(ee,oe,be.side,.06+.48*Se.crease*gt.focus,ki,is),_e.joinSide.value=be.side*Ot),Q.position.lerp(ee,Ot),Q.scale.setScalar(Bt(Q.scale.x,ki,Ot)),Q.quaternion.slerp(oe,Ot),De>.5&&(Q.renderOrder=Ge>.05?1e6:2),_e.curl.value=Bt(_e.curl.value,is,Ot),_e.twist.value=Bt(_e.twist.value,be?.side?0:.03*Vt(fe*.48)*(1-Ge),Ot),_e.shade.value=Bt(_e.shade.value,Bt(gt.shade,1,Ge),Ot)}if(Ct){let gt=Ye((1-le)/.29),Ot=Ye((le-.145)/.47),jn=ke.hinge||0,Ps=Z?sn:0,ki=Bt(.984,be?.side?wi(1.38,E*2.15):wi(1.86,E*3.1),Ot);y.set(0,0,.14+jn+4.9*Ot),ct&&be.side?(A.setFromEuler(C.set(-.12*Ot,0,0)),de(y,A,N,jn+.13*Ot,ki,.086*Ot),_e.joinSide.value=N):(y.x=N*(1-.59*Ot),A.setFromEuler(C.set(-.12*Ot,-N*(jn+.13*Ot),0))),Q.position.lerp(y,gt),Q.scale.setScalar(Bt(Q.scale.x,ki,gt)),Q.quaternion.slerp(A,gt),jt=Bt(jt,Ps,gt),Q.renderOrder=1000001,_e.curl.value=Bt(_e.curl.value,.086*Ot,gt),_e.twist.value*=1-gt,_e.shade.value=Bt(_e.shade.value,1,gt),Q.visible=le>.136,Z&&tn!==fe&&(_e.verso.value=ke.hd?.(tn)||x[tn-1])}if(jt&&Q.rotateY(jt),Ct&&le<.53&&le>.078){Q.updateWorldMatrix(!0,!1);let gt={sheet:Q,side:N,reversed:Z,progress:le,matrix:Q.matrixWorld,curl:_e.curl.value,twist:_e.twist.value};ne=ne?[ne,gt]:gt}R.set(0,-1.388,0).applyQuaternion(Q.quaternion).multiplyScalar(Q.scale.x).add(Q.position);let zi=S.points[X];if(zi.set(0,-.55+1.1*ae,.108),Be){let gt=ve[Ke[X]],Ot=ve[Ke[X-1]],jn=ve[Ke[X+1]],Ps=gt.row%2?-1:1,ki=Ot?.row!==gt.row?-1:jn?.row!==gt.row?1:0,is=gt.x+Ps*ki*gt.scale*1.34,ui=.35*Vt(ue*.71+is*.22+gt.row*.63);R.lerp(y.set(is,gt.y-1.76*gt.scale+ui*.21,ui-is*is*.008),Be)}zi.lerp(R,Ye(le))}let F=(.36*T+.44*Ve)*Ye((le-.44)/.43);if(F>.001){for(let X=0;X<w;X++)m[X].updateMatrix(),k[X].copy(m[X].matrix).invert();for(let X=0;X<w;X++){let Q=m[X],ae=Q.material.uniforms;if(Q.visible){if(m[X-1]?.visible){let fe=m[X-1].material.uniforms;ae.beforeLeaf.value.multiplyMatrices(k[X-1],Q.matrix),ae.bendPair.value.x=fe.curl.value,ae.bendPair.value.y=fe.twist.value,ae.proximity.value.x=F}if(m[X+1]?.visible){let fe=m[X+1].material.uniforms;ae.afterLeaf.value.multiplyMatrices(k[X+1],Q.matrix),ae.bendPair.value.z=fe.curl.value,ae.bendPair.value.w=fe.twist.value,ae.proximity.value.y=F}}}}let Y=Ye((qs(Be,Ve,T)-.81)/.19);return S.update((.019*T+.015*Ve+.017*Be)*Ye((le-.8)/.18)*(1-ie)*Y),ne}function Ne(ke){if(!ve)return null;let Oe=ke.intersectObjects(m,!1).filter(ne=>ne.object.visible).sort((ne,le)=>le.object.renderOrder-ne.object.renderOrder||ne.distance-le.distance)[0];if(!Oe)return null;let Fe=Oe.object.userData.page,$=Oe.face.normal.z<-.5&&s[Fe]||Fe;return{page:Fe,facing:$,scale:ve[0].scale,center:Oe.object.getWorldPosition(new ii)}}function it(){for(let ke of x)ke.dispose();for(let ke of m)ke.material.dispose();a.dispose();for(let ke of f)ke.material.dispose();o.dispose(),S.mesh.geometry.dispose(),S.mesh.material.dispose(),r.removeFromParent()}return{group:r,update:Qe,pick:Ne,dispose:it}}var Up=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],So=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Fp(n,e,t=()=>{}){let i=new Bc({antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=va,i.outputColorSpace=hn;let s=new la,r=new Nn(25,1,.24,120),o=Ip(),a={value:new G},l=new nn(new bi(460,460),new Dn({depthWrite:!1,uniforms:{...o.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Ca}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));l.position.z=-.42,l.visible=!1,l.renderOrder=-2,s.add(l);let c=Ap(e,innerWidth<700);s.add(c.group);let h=new ma(16777215,11575956,1);h.position.set(0,0,10);let u=new _r,d=new _r;u.castShadow=!0,u.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(u.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-43e-6,u.shadow.normalBias=.00175;let p=pp(innerWidth<760),g={value:gp(e)},x={value:Array.from({length:21},()=>new at)},m={value:new at(.14,.14)},f={value:0},w={value:.38},S={value:0};i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,d.position.set(1.3,3.9,1.58);let y=new _r(16774889,0);y.position.set(-1.8,1.1,-3.8),s.add(h,u,d,y);let R=document.createElement("canvas");R.width=R.height=512;let A=R.getContext("2d");A.fillStyle="#eee",A.fillRect(0,0,512,512);let C=445,O=()=>(C=Math.imul(C,1664525)+1013904223>>>0)/4294967296;for(let $ of[8,28,100,512]){let ne=document.createElement("canvas");ne.width=ne.height=$;let le=ne.getContext("2d"),ue=le.createImageData($,$);for(let Me=0;Me<$*$;Me++){let Be=255*O();ue.data.set([Be,Be,Be,255],4*Me)}le.putImageData(ue,0,0),A.globalAlpha=$===512?.145:.058,A.drawImage(ne,0,0,512,512)}let b=new ps(R);b.wrapS=b.wrapT=Qr,b.repeat.set(54,54),b.anisotropy=4;let _=new nn(new bi(110,110),new Si({roughness:.92,map:b,bumpMap:b,bumpScale:.0035}));_.position.z=-.003,_.receiveShadow=!0,s.add(_);let I=Ep(e),k=I.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");I.group.visible=!1,s.add(I.group);let J=[],te={value:new G(1,1,1)},oe={value:0},ee={value:0},he={value:new at},W={value:1},ge={value:null},de={value:null},ve={value:new st},ze={value:0},tt=Array.from({length:4},()=>[]);for(let $ of["surface","flux"])for(let ne=0;ne<4;ne++){let le=new Image,ue=new Yt(le);le.src=e.maps[$][ne],ue.colorSpace=hn,ue.anisotropy=4,tt[ne].push(le.decode().then(()=>{ue.needsUpdate=!0,t()}).catch(()=>{})),J[ne]||(J[ne]={}),J[ne][$]=ue}let Ke={},je={value:0},se=[];for(let $ of["linen","pulp"]){let ne=new Image,le=new Yt(ne);le.wrapS=le.wrapT=us,le.anisotropy=6,ne.src=e.surface3[$],se.push(ne.decode().then(()=>{le.needsUpdate=!0,t()}).catch(()=>{})),Ke[$]=le}let ce=new Yt(Ke.pulp.image),Ie=new Yt(Ke.linen.image);for(let $ of[ce,Ie])$.wrapS=$.wrapT=us,$.anisotropy=6,se.push($.image.decode().then(()=>{$.needsUpdate=!0,t()}).catch(()=>{}));ce.repeat.set(4.18,5.852);let Qe=($,ne=!1)=>{let le=$.material,ue=!!le.userData.paper,Me=!!le.userData.back,Be=$.name==="\u041D\u0438\u0442\u044C",Ve=$.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E",T=$.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||$.name==="\u041F\u0435\u0447\u0430\u0442\u044C",v=$.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||$.userData.moving===!0,V=$.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",j=$.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",re=$.name==="\u0421\u0433\u0438\u0431\u044B"||$.name==="\u041A\u0440\u0430\u0439",K=ue&&!v;Be&&(le.roughness=.89),ue&&(le.roughness=.77),(ue||T)&&(le.bumpMap=ce,le.bumpScale=T?.032:.019),Ve&&(le.bumpMap=Ie,le.bumpScale=.024,le.roughness=.81);let Se=ne?"ground":Be?"cotton":Ve?"case":ue?Me?v?"turn":"leaf":"under":T?"cover":re?"fold":V?"edges":j?"slip":"board";le.customProgramCacheKey=()=>$.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?v?"turnEdge":"pageEdge":Se,Me&&(le.userData.show={value:0}),le.onBeforeCompile=ie=>{Object.assign(ie.uniforms,o.uniforms,{air:a,closingAngle:f,windWeight:{value:j?$.userData.wind:1}}),(ne||K)&&(ie.fragmentShader=ie.fragmentShader.replace("#include <shadowmap_pars_fragment>",p)),Object.assign(ie.uniforms,{pileHeight:m,stitchMap:g,paperTrace:x,opacityPaper:w,turnPhase:S,floorTex:ge,lightTex:de,surfaceTex:{value:ne||Ve?Ke.linen:Ke.pulp},flax:je,flatRef:te,layerRise:oe,caseMode:ee,raySlope:he,brightness:W,outerColor:ve,turnLight:ze}),Me&&(ie.uniforms.reversePrint=le.userData.back,ie.uniforms.reverseAmount=le.userData.show),ie.vertexShader=`varying vec3 worldSheet;varying float paperSpan;
`+ie.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz;paperSpan=abs(position.x);`),!v&&(ue||j||$.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(ie.vertexShader=`uniform vec3 air;uniform float windWeight;
`+ie.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),ie.fragmentShader=[xp,Ca,K?mp:"",Me?"uniform sampler2D reversePrint; uniform float reverseAmount;":""].join(`
`)+`
`+ie.fragmentShader,(ue||T)&&(ie.fragmentShader=ie.fragmentShader.replace("#include <roughnessmap_fragment>",_p)),Me&&(ie.fragmentShader=ie.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),ie.fragmentShader=ie.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...ne?[vp]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...ue||T?[yp,v?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:"",K?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!Ve&&!Be&&!ue&&!T?[Mp]:[],...V?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.22-.24*valleys*rows-.1*section-.26*foot;
       outgoingLight+=incoming*vec3(.055,.048,.034)*(1.-foot)*brightness;
     `]:[],...j?["outgoingLight*=vec3(.78,.75,.71);"]:[],...re?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r;
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...Be?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=vec3(1.21,.94,.83)*(.87+.26*loose);
       outgoingLight+=vec3(.175,.043,.021)*pile*brightness*(.7+.6*loose);
     `]:[],...Ve?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],Cp,ne?Pp:Rp,...K||j?[`
      // The boards screen the sky as the opening narrows. Keep a little
      // reflected light from the opposite print in the gutter.
      float aperture=max(0.,1.-closingAngle);
      float opening=paperSpan*sin(aperture*1.57079633);
      float intake=smoothstep(.04,.91,closingAngle)*exp(-opening*2.35);
      float pageEnd=1.-smoothstep(.0,.28,1.4-abs(worldSheet.y));
      intake*=1.-.25*pageEnd;
      outgoingLight*=vec3(1.)-vec3(.76,.803,.84)*intake;
      outgoingLight+=diffuseColor.rgb*brightness*intake*vec3(.027,.017,.011);
    `]:[],...Be?[`
      // Pick up the cotton fibres but keep the red in the recessed loops.
      outgoingLight*=vec3(1.17,.89,.82);
      outgoingLight+=vec3(.18,.059,.025)*seamLight.x*strip*(.12+pile)*loose;
    `]:[],...ue||T?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
    `]:[],...T?[`
      float varnish=seamLight.x*reach*strip*(.78+.42*fibre+.32*grain);
      outgoingLight*=1.-.43*inkDepth*inkDepth*(rig.y+rig.x*.38);
      outgoingLight+=vec3(.029,.025,.02)*varnish*(.11+.89*inkDepth);
    `]:[],"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};Qe(_,!0);for(let $ of[c.group,I.group])$.traverse(ne=>{ne.isMesh&&Qe(ne)});let Ne=new xa,it=null,ke=So[1],E=0,Oe=!1;n.appendChild(i.domElement);let Fe={ready:$=>Promise.all([...se,...tt[$]||tt[1]]),mount($,ne,le){it?.dispose(),it=Lp($,ne,{reverse:le,uniforms:o.uniforms,fibres:Ke.pulp}),it.group.visible=!1,s.add(it.group)},hands:o.hands,step:o.step,leafAt($,ne){Ne.setFromCamera(new at(2*$/innerWidth-1,1-2*ne/innerHeight),r);let le=it?.pick(Ne);if(!le)return null;let ue=le.center.project(r);return{page:le.page,facing:le.facing,scale:le.scale,x:(1+ue.x)*innerWidth/2,y:(1-ue.y)*innerHeight/2}},unmount(){it?.dispose(),it=null},maxAnisotropy:i.capabilities.getMaxAnisotropy(),resize(){i.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),i.setSize(innerWidth,innerHeight,!1),o.resize(i),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()},update($){c.update($),c.sampleBlock(m.value),I.cover($.cover),oe.value=$.binding?0:$.open,i.shadowMap.needsUpdate=!0,w.value=$.translucency??.38,S.value=$.turn==null?0:1,S.value&&c.sampleLeaf(x.value),ze.value=$.turn==null?0:Math.sin(Math.PI*$.turn);for(let ne of c.group.children){let le=ne.material?.userData;le?.show&&(le.show.value=le.back.value?w.value*(ne.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.086+.31*ze.value:.083):0)}},light($,ne){o.light($),$>=4&&($=1);let le=So[$];ke=le,W.value=ne,je.value=$===1?1:0;let ue=_.material;ue.bumpMap=$===1?Ke.linen:b,$===1&&ue.bumpMap.repeat.set(124.3,124.3),ue.bumpScale=$===1?.09:.047,ue.needsUpdate=!0,ge.value=J[$].surface,de.value=J[$].flux,he.value.set(le.loc[0]/le.loc[2],le.loc[1]/le.loc[2]),ve.value.set(le.bg),u.shadow.radius=[1.42,3.55,2.65,2.94][$],i.shadowMap.needsUpdate=!0,h.color.set(le.sky),h.groundColor.set(le.base).lerp(new st(14931660),.45),h.intensity=le.fill,u.color.set(le.key),u.position.set(...le.loc),u.intensity=le.power,d.color.set(le.edge),d.intensity=le.rim;let Me=new st(le.key).multiplyScalar(le.power*u.position.z/u.position.length());Me.add(new st(le.sky).multiplyScalar(le.fill)),Me.add(new st(le.edge).multiplyScalar(le.rim*d.position.z/d.position.length())),te.value.set(Me.r/Math.PI,Me.g/Math.PI,Me.b/Math.PI),_.material.color.set(16777215),s.background=new st(le.bg)},hit($,ne,le=!1,ue=0){let Me=(re,K)=>(Ne.setFromCamera(new at(2*re/innerWidth-1,1-2*K/innerHeight),r),le?I.hit(Ne):c.hit(Ne)),Be=Me($,ne);if(!Be&&ue&&(Be=Me($+ue,ne)||Me($-ue,ne)||Me($,ne+ue)||Me($,ne-ue)),!Be)return null;let Ve=new G(-1.97,Be.point.y,Be.point.z).project(r),T=new G(1.97,Be.point.y,Be.point.z).project(r),v=(T.x-Ve.x)*innerWidth*.5,V=(Ve.y-T.y)*innerHeight*.5,j=Math.hypot(v,V);return{...Be,axis:j>1?{x:v/j,y:V/j,span:j}:{x:1,y:0,span:innerWidth}}},render($){let{orbit:ne,open:le,view:ue,show:Me}=$;o.demo(Me),a.value.set(...$.wind||[0,0,0]);let Be=Me?.macro||0,{yaw:Ve,tilt:T,zoom:v,panX:V,panY:j}=$,re=Me?.expanded||0,K=Ye(re),Se=$.bindingTravel,ie=Se?.shut??Me?.shut??0;f.value=ie,ie>0&&a.value.multiplyScalar(1-Ye(ie*3));let De=!Se&&$.spine||ie>=.999,Ae=1-Ye((re-.115)/.45),xe=!De&&Ae>.044;(c.group.visible!==xe||E!==ie||Ae!==c.group.scale.x)&&(i.shadowMap.needsUpdate=!0),c.shut(ie),E=ie,c.group.scale.setScalar(Ae),c.group.position.z=-5*(1-Ae),y.intensity=ne?2.38:0,s.background.set(ne?0:ve.value),c.group.visible=xe,I.group.visible=!!De,ee.value=De?1:0;let Ee=innerWidth<=860&&(innerHeight>590||innerHeight>=innerWidth),We=document.body.classList.contains("clean")||Me?.t!=null,Le=We?.93:Math.max(.4,Math.min(.82,1-((Ee?251:156)+(ne?52:0))/innerHeight)),Te=(Me?.desk?.level||0)*Ye(re)*Me?.weights[0]*(1-Ye((Me?.desk?.fan||0)+(Me?.desk?.ring||0)))||0;l.visible=Te>.005,l.material.uniforms.lit.value=Me?.desk?.glass||0,l.material.uniforms.visibleGlass.value=Te;let qe=null;if(it&&(it.group.visible=re>0,re&&(qe=it.update(Me,r.aspect,We?.96:Le,ke,W.value))),c.land(xe?qe:null),Oe&&(i.shadowMap.needsUpdate=!0),Oe=!!qe&&xe,qe&&xe)for(let ut of Array.isArray(qe)?qe:[qe]){let At=ut.sheet,Ge=At.material;Ge.uniforms.opacity.value=Ye((re-.35)/.09),re<.44&&(At.visible=re>.35,Ge.transparent=!0,Ge.depthWrite=!1,Ge.polygonOffset=!0,Ge.polygonOffsetFactor=-2,Ge.polygonOffsetUnits=-4),i.shadowMap.needsUpdate=!0}let L=Se?ie:+!!$.spine,ye=Se?.seam??($.spine?ue.seam:0),P=Se?0:$.spine?ue.top:0,H=Math.max((2.29+.76*P)/Le,(3.98-1.62*P)/r.aspect),U=hu.lerp,F=U(ne?Math.max(3.52/Le,3.93/r.aspect):H,Math.max(.76/Le,1.34/r.aspect),ye),Y=ne?nd(r.aspect,Le):Math.max(3.71/Le,(r.aspect<1?5.22:4.69)/r.aspect),X=U(Y,F,L),Q=U(X,Math.max(3.56/Le,3.93/r.aspect),Se?0:ie)/(2*Math.tan(r.fov*Math.PI/360));if(!Se&&(K||ie)){if(re>0){let At=id(v,re);v=At.zoom,V*=At.pan,j*=At.pan}let ut=(At,Ge)=>At+Vi(Ge-At)*(K||ie);Ve=ut(Ve,ie?-.61:0),T=ut(T,ie?.67:0),v=U(v,ie?1.05:Me.zoom,K||ie),V=U(V,ie?0:Me.panX,K||ie),j=U(j,ie?0:Me.panY,K||ie)}if(Be>0){let ut=Ye(Me.t/7);Ve=U(Ve,-1.29+.29*ut,Be),T=U(T,1.351-.125*ut,Be)}if(ie>0){let ut=Math.sin(Math.PI*ie);v*=1-.23*ut,j+=innerHeight*.085*ut*Math.min(1,r.aspect)}Me?.anchor&&(T=Vi(T)*(1-Ye((re-.065)/.31)),Ve=Vi(Ve)*(1-Ye((re-.08)/.41)));let ae=Math.sin(Ve),fe=Math.cos(Ve),me=Math.cos(T),_e=Math.sin(T),be=new G(0,-.061,.12+.47*le);be.lerp(new G(-.061-.931*ye,-.048-.487*ye,.087),L),Se||be.lerp(new G(-.061,-.048,.087),ie).multiplyScalar(1-K),Be>0&&be.lerp(new G(-.992,-.82+1.09*Ye(Me.t/7.9),.087),Be);let yt=.81+.18*Ye((Me?.t||0)/7.9),ct=U(U(Q,36,K),Math.max(yt,.49/r.aspect),Be);k&&(k.visible=ct/v<2.8),r.up.set(-ae*me,fe*me,_e),r.position.set(ae*_e*ct,-fe*_e*ct,me*ct).add(be),r.lookAt(be),r.zoom=v,r.setViewOffset(innerWidth,innerHeight,-V,-j-(ne&&!We?18:0),innerWidth,innerHeight),r.updateProjectionMatrix(),_.visible=!ne,i.render(s,r)}};return Fe.resize(),Fe}function Np(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,l=1){if(!i||!s[o]||n.state!=="running")return;let[c,h,u,d]=s[o],p=n.currentTime,g=n.createGain(),x=n.createStereoPanner(),m=n.createBiquadFilter(),f=n.createBufferSource();m.type="bandpass",m.Q.value=o==="seam"?2.9:.82,m.frequency.setValueAtTime(h,p),m.frequency.exponentialRampToValueAtTime(u,p+c),x.pan.value=Math.max(-.95,Math.min(.95,a));let w=o==="sweep"?.26:o==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(d*l,p+w),g.gain.exponentialRampToValueAtTime(1e-4,p+c),f.buffer=e,f.connect(m).connect(g).connect(x).connect(t),f.start(p,Math.random()*.73,c),o==="shut"||o==="land"){let S=n.createOscillator(),y=n.createGain();S.frequency.setValueAtTime(o==="shut"?123:272,p),S.frequency.exponentialRampToValueAtTime(65,p+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*l,p),y.gain.exponentialRampToValueAtTime(1e-4,p+.22),S.connect(y).connect(x),S.start(p),S.stop(p+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}async function Op({pages:n,total:e,source:t,split:i,fit:s,current:r,progress:o}){let a=$a(e,!1,i),l=new Array(e),c=0,h=0,u=Math.min(300,Math.max(64,Math.floor(Math.sqrt(1125e4/e))));async function d(){for(;r()&&h<a.length;){let p=a[h++];if(t){let{ix:g,pair:x}=Br(i,p[0]),{canvas:m}=await t.render(g,x?u*2:u,{previewOnly:!0});try{if(!r())return;for(let f of p)l[f-1]=s(m,x,Br(i,f).right,u)}finally{m.width=m.height=1}}else for(let g of p){if(!r())return;let x=new Image;x.src=n[g-1].replace("pages/","small/");try{await x.decode()}catch{x.src+="&retry=1",await x.decode()}l[g-1]=x}r()&&o(c+=p.length)}}if(await Promise.all(Array.from({length:t?1:6},d)),r())return{rows:a,images:l}}var z=n=>document.getElementById(n),pn=n=>Array.from(document.querySelectorAll(n)),nt=(n,e)=>z(n).onclick=e,j_={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",flip:"M3 8a10 5 0 0 1 18 2m-4-1 4 2 1-4M21 16a10 5 0 0 1-18-2m4 1-4-2-1 4M12 7v10",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Io(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+j_[n]+'"/></svg>'}pn("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Io(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var Xp=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function Q_(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await Xp("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}function qp(n){let e=z(n),t=JSON.parse(e.textContent);return e.remove(),t}var Js=qp("prints"),Uu=qp("photos"),En=(n,e,t)=>Math.min(t,Math.max(e,n)),Ua=(n,e,t)=>n+(e-n)*t,Ou=()=>innerWidth<680&&innerHeight>innerWidth,_t=null,Re="studio",rt=1,An=null,zn=!1,Qt=Js.length,ft=114,Qi=Ou(),mt=1,on=0,an=0,yn=.31,Mn=.54,lt=!0,Yn=!1,Na=!1,Hc=0,ot=null,$s="RB",Ms=!0,Pr=0,ri=0,wt=!1,Bp,zp,Yp="",bs=null,Gc=null,Li="single",Du=0,Co=new Map,Tn=new Map,Eo=n=>Co.get(n)||{amount:0,upper:!1},en=()=>Re==="studio"||Re==="orbit"||Re==="spine",Zp=()=>Re==="read"&&Qi,Cn=n=>Vo(zn,n),un=n=>Ho(zn,n),Zt=n=>n>=1&&n<=Qt,Ti=n=>Zp()?[n]:[un(Cn(n)),un(Cn(n)+1)],Bu={case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},Oi=!1,xi=!1,Ks="spread",Pa=null,Zn=()=>Re==="orbit"&&(Ks==="case"||Ks==="seam");function Nr(n){Ms=!!n,Pa=n?{yaw:yn,tilt:Mn,ms:0}:null,z("circle").classList.toggle("on",Ms),z("circle").setAttribute("aria-pressed",String(Ms)),z("circle").title=Ms?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function tr(n,e=!1){let t=Zn(),i=Kt?.binding||{shut:+t,seam:t?Ni.seam:0,panX:on,panY:an,yaw:yn,tilt:Mn,zoom:mt};Ks=n,Nr(!1),Kt=null,xi=!1,ko();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...Bu.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(or("[data-flight]","flight",n),e&&!Bi&&i.shut!==+Zn()){let o={...r,shut:+Zn(),seam:s.seam||0};Kt={ms:0,duration:1080+580*(i.seam+o.seam),from:i,to:o,binding:i}}else e&&!Bi?Kt={ms:0,duration:660,from:{...Ni,panX:on,panY:an,yaw:r.yaw-Vi(r.yaw-yn),tilt:r.tilt-Vi(r.tilt-Mn),zoom:mt},to:r}:(Zn()&&(Ni={...s}),{yaw:yn,tilt:Mn,panX:on,panY:an,zoom:mt}=r,z("zoom").textContent=Math.round(100*mt)+"%");lt=!0}var Bi=matchMedia("(prefers-reduced-motion: reduce)").matches,He=sd(Bi),B=hd(Bi),dn=Np(),$e=null,mi=null,Ys=null,wo=0,js=null,si=[0,0,0],Do={rx:0,ry:0,panX:0,panY:0,zoom:1},Lt={...Do},Zs=null,Ui=null,Ir=0;function Yc(n){Ui={from:{...Lt},to:n,ms:0},Jp(Bi?380:0)}function Jp(n){if(!Ui)return;let{from:e,to:t}=Ui,i=Ye((Ui.ms+=n)/380);for(let s in Lt)Lt[s]=Ua(e[s],t[s],i);i===1&&(Ui=null),z("zoom").textContent=Math.round(100*Lt.zoom)+"%",lt=!0}var Ht=He.tick(0),$i=null,Jn=null,Ro=null,Oa=0,ys=null;function Lo(){Oa&&(lt=!0),ys=null,Oa=0}var ai=()=>!!Jn||He.active,nr=()=>ai()||He.finale;function Zc(){Ui=null,Object.assign(Lt,Do),z("zoom").textContent="100%",lt=!0}function $p(n,e=innerWidth/2,t=innerHeight/2){Ui=null;let i=En(n,.42,7),s=i/Lt.zoom;Lt.panX=Lt.panX*s+(e-innerWidth/2)*(1-s),Lt.panY=Lt.panY*s+(t-innerHeight/2)*(1-s),Lt.zoom=i,z("zoom").textContent=Math.round(100*i)+"%",lt=!0}function Fr(){let n=ai(),e=He.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),z("formations").hidden=!n,z("showplay").hidden=!n||B.active||!!js,Fo(),z("motion").disabled=!!Jn||He.goal!=="out",Jn?z("motion").textContent=($i?.count||0)+" / "+Qt:z("motion").innerHTML=Io(He.moving?"pause":"play")+(He.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=Jn||(B.active?B.layout:He.target);or("[data-form]","form",t==="glass"?"table":t),n||(z("zoom").textContent=Math.round(100*mt)+"%"),z("stage").style.opacity=Ht.dark?String(1-Ht.dark):"",lt=!0}function Jc(n=!1){Ro=null,Lo(),$e&&Xu(),Zs=Ui=null,sr(),B.reset(),mi=null,wo=0,Ys=null,js=null,Oo(!1),Jn=null,He.reset(),Ht=He.tick(0),n&&($i=null,_t?.unmount()),Fr()}function zu(){if($i)return $i.ready;let n=$i={count:0};return n.ready=Op({pages:Js,total:Qt,source:An,split:zn,fit:qu,current:()=>$i===n,progress:e=>{n.count=e,Jn&&(z("motion").textContent=e+" / "+Qt),$e?.loading&&(z("time40").textContent=e+" / "+Qt)}}).then(e=>!e||$i!==n?!1:(n.sequence=ad(e.rows),_t.mount(e.rows,e.images,Array.from({length:Qt+1},(t,i)=>ah(i,Qt,zn))),!0)).catch(e=>($i===n&&($i=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function ku(n=!1){return!_t||!en()||wt||ot||Ei.active()||!z("import").hidden?!1:(Yn&&ws.resume(),hi(!1),Qu(),$n("tweak"),$n("help"),Re!=="orbit"&&Ss("orbit"),eh(),Nr(!1),Zn()&&tr("spread",n),Ki(""),xi=!1,ko(),!0)}async function ir(n=He.target,e=null){if($e||B.active&&n===B.layout||!B.active&&!Jn&&He.goal==="out"&&n===He.target||(sr(),!ku(!0)))return;Ro=null,Lo();let t=Ts();B.leave(),mi=null,js=Zs=null,Jn=n,He.active?Yc(e?.view||Do):Zc(),Fr();let i=await zu();Jn!==n||Re!=="orbit"||(Jn=null,i?(Ya(n)?(B.enter(n,t,Qt,$i.sequence),No(B.selected),Ki(qa(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u041F\u043E\u0442\u044F\u043D\u0438 \u043B\u0438\u0441\u0442, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \xB7 F \u043F\u0435\u0440\u0435\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442"),He.show("archive")):(He.show(n,e),Ki((n==="wave"?"\u0422\u044F\u043D\u0438 \u043B\u0438\u0441\u0442 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u043B\u0438\u0441\u0442 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u043F\u043E \u043B\u0438\u0441\u0442\u0443 \u2014 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C")),Kt?.binding?Kt.release=!0:dn.play("sweep",-.18)):kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),Ht=He.tick(0),Fr(),zt(!0))}function Qs(n=!1){$e||!nr()&&!n||(sr(),ku()&&(Lo(),Ro=null,B.active&&((Gu()||B.selected)===ft&&(js={...B,marks:new Map([...B.marks].map(([e,t])=>[e,{...t}]))}),B.leave(),mi=null,Zs=null),(Lt.zoom!==1||Lt.panX||Lt.panY||Ui)&&Yc({...Do,rx:Lt.rx,ry:Lt.ry}),Jn=null,He.gather(n),He.active||(js=null,B.reset()),dn.play(He.active?"sweep":"seam",.24),Ht=He.tick(0),Fr(),zt(!0)))}function $c(n=!1){B.active||B.selected&&He.goal==="out"&&!Jn?jc(n):Qs(n)}function Vu(){$c(He.goal!=="closed")}function ey(){Jn||He.goal==="out"?$c():ir()}function Hu(n){let e=Qn.indexOf(Jn||He.target);ir(Qn[(e+n+Qn.length)%Qn.length])}function ty(n){if(Jp(n),Kt?.binding)return;if(ys&&He.goal==="out"&&!B.active&&!rn&&Ht.expanded===1&&(ys.ms+=n,ys.ms>=42)){ys.ms=0;let s=_t.leafAt(ys.x,ys.y)?.page||0;Oa!==s&&(Oa=s,lt=!0),fn.style.cursor=s?"pointer":"grab"}if(B.step(n)&&(lt=!0),rn?.seeking||B.active&&Ht.expanded===1&&Ht.weights[0]===1||!He.running)return;let e=He.active,t=He.finale,i=Ht.shut;Ht=He.tick(n),!He.active&&e&&(js=null,B.reset()),i<.96&&Ht.shut>=.96&&dn.play("shut"),z("stage").style.opacity=Ht.dark?String(1-Ht.dark):"",(e!==He.active||t!==He.finale)&&Fr(),lt=!0}function kp(n){if(Ia()){if(He.goal==="closed"){Qs();return}Fi(n)}}function Ia(){return!$e&&!ci&&z("thumbs").hidden&&!z("movie").open&&!z("linkSheet").open&&z("import").hidden&&!document.hidden}nt("scatter",()=>ir());nt("gather",()=>$c());nt("backForm",()=>Hu(-1));nt("nextForm",()=>Hu(1));nt("curtain",Vu);nt("motion",()=>{Yn&&ws.resume(),He.pause(),Fr()});pn("[data-form]").forEach(n=>n.onclick=()=>ir(n.dataset.form));var Kp=n=>ah(n,Qt,zn),Gu=()=>!B.paired&&B.selected&&B.leaf(B.selected).back?Kp(B.selected):B.selected,Uo=n=>B.paired&&n?B.sequence.pages[n].first:n,Va=()=>B.paired?B.index:Ts(),Ts=()=>B.selected&&(B.active||He.goal==="out"&&!$e)?Gu()||B.selected:ft,Kc=()=>B.active&&Ht.expanded===1&&Ht.weights[0]===1&&B.level>.96;function sr(){Ir&&Ir===ri&&(ri++,wt=!1),Ir=0}function Fo(){let n=B.active,e=B.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",B.browsing),document.body.classList.toggle("glassDesk",n&&B.lit),z("shapeTune").hidden=z("browseScrub").hidden=!B.browsing,z("deskbar").hidden=!n,!n)return;let t=Gu(),i=B.paired&&B.sequence.pages[e],s=i?i.number:t||e,r=i?i.label:t||"\u041F\u0443\u0441\u0442\u043E";if(B.browsing){let l=B.layout==="ring";z("shapeTune").querySelector("span").textContent=l?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",Bn("shapeAmount",Math.round((l?B.incline:B.aperture)*100)),z("browseScrub").max=B.count,Bn("browseScrub",s),z("browseScrub").setAttribute("aria-valuetext",r+" \xB7 "+s+" \u0438\u0437 "+B.count)}z("tidy").title=B.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0441\u0435 \u043B\u0438\u0441\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",z("lightBox").classList.toggle("on",B.lit),z("lightBox").setAttribute("aria-pressed",String(B.lit)),z("examine").textContent=(B.close?"\u2212 ":"+ ")+r,z("examine").title=(B.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(i?.side?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+r,z("leafPrev").disabled=B.count<2||s<=1&&B.layout!=="ring",z("leafNext").disabled=B.count<2||s>=B.count&&B.layout!=="ring",z("leafPrev").title=i?"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442":"\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043B\u0438\u0441\u0442",z("leafNext").title=i?"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043B\u0438\u0441\u0442";let o=z("turnLeaf"),a=i?B.folded:B.leaf(e).back;o.dataset.action!==B.layout&&(o.dataset.action=B.layout,o.innerHTML=Io(i?"read":"flip")+(i?"\u0421\u0433\u0438\u0431":"\u041E\u0431\u043E\u0440\u043E\u0442")),o.hidden=!!i&&!i.side,o.title=i?a?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043B\u0438\u0441\u0442 \xB7 F",o.classList.toggle("on",a),o.setAttribute("aria-pressed",String(a)),z("toSpread").title=t?"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+r:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043B\u0438\u0446\u0435\u0432\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \xB7 "+e;for(let l of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])z(l).setAttribute("aria-label",z(l).title);lt=!0}var Vp;function No(n){!Zt(n)||!B.active||(n=Uo(n),n!==B.selected&&sr(),B.select(n),Fo(),zt(!0),clearTimeout(Vp),B.browsing?Vp=setTimeout(()=>{B.active&&B.selected===n&&!wt&&Hp(n)},85):Hp(n))}function Hp(n){let e=i=>B.paired?B.sequence.rows[B.sequence.pages[i].number-1]:[i,Kp(i)],t=new Set([1,...e(n),...Ti(ft),...Ti(ts(1)),...Ti(ts(-1))]);for(let[i,s]of B.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of Tn.keys())t.has(i)||cm(i);Promise.all(e(n).map(i=>Es(i))).then(()=>{lt=!0}).catch(()=>{B.active&&B.selected===n&&kn("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function ji(n=B.selected){if(!B.active)return;n=Uo(n),sr();let e=B.close===n;if(e&&Ro){let t=Ro;ir(t.key,t);return}!e&&n!==B.selected&&No(n),B.close||(Zs={...Lt}),B.close=e?0:n,B.held=B.hover=0,Yc(e&&Zs?Zs:Do),e&&(Zs=null),Fo(),dn.play(e?"land":"lift")}function jp(){!B.active||B.paired&&!B.sequence.pages[B.selected].side||(sr(),B.flip(),Fo(),zt(!0),dn.play("fold",.22))}async function jc(n=!1){if(!B.selected||wt||He.goal!=="out")return;let e=Ts(),t=Ir=++ri;wt=!0,Dr++;try{let i=new Set(Ti(e).filter(Zt)),s=Cn(e);for(let r of[s,s+1])if(Eo(un(r)).amount)for(let o of[1,2])i.add(un(r+(r===s?-o:o)));if(await Promise.all([...i].map(Es)),t!==ri||Ts()!==e||He.goal!=="out")return;(e!==ft||Math.cos(Mn)<0)&&tr("spread"),ft=e,Ir=0,wt=!1,zo(),Qs(n)}catch{t===ri&&kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{Ir===t&&(Ir=0),t===ri&&(wt=!1)}}function Qp(n,e){if(!Kc()||B.close||wt||Ui)return null;let t=_t.leafAt(n,e);if(!t)return null;if(B.browsing)return tm(n,e,t.page);No(t.page);let i=B.leaf(t.page);return B.held=t.page,dn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:t.page,ox:i.x,oy:i.y,scale:t.scale*innerHeight*Lt.zoom/15.96,cx:t.x,cy:t.y}}function em(n,e,t){if(n.browse){ny(n,e,t);return}let i=B.leaf(n.p),s=En(e-n.x,12-n.cx,innerWidth-12-n.cx),r=En(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,lt=!0}function Ba(){B.held&&dn.play("land",0,.52),mi=null,B.preview=null,B.held=B.scrubbing=0,lt=!0}function tm(n,e,t=0){return B.hover=0,t=Uo(t),{browse:!0,x:n,y:e,p:t||B.selected,hit:t,origin:Va(),pitch:En(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function ny(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,o=B.count;B.scrubbing=B.layout==="ring"?((r-1)%o+o)%o+1:En(r,1,o),es(r);let a=performance.now();n.speed=(n.last-e)/Math.max(12,a-n.time),n.time=a,n.last=e,fn.style.cursor="grabbing",lt=!0}else if(n.axis==="y"){!B.close&&n.hit&&B.selected!==n.hit&&No(n.hit);let r=En(innerHeight*.155,72,148);B.preview=En((B.close?1:0)-s/r,0,1),B.held=s<-8&&!B.close?B.selected:0,lt=!0}}function iy(n,e,t){let i=n.leaf;if(B.preview=null,B.scrubbing=B.hover=B.held=0,t){es(i.origin);return}if(!n.moved)B.close||i.hit===B.selected?ji():i.hit&&No(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?En(s*76/i.pitch,-3,3):0;es(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(B.close?s>32:s<-32)&&ji()}lt=!0}async function sy(n){if(!Zt(n)||B.active||He.goal!=="out"||$e)return;let e={key:He.target,clock:Ht.clock,travel:Ht.travel,moving:He.moving,view:{...Lt}};B.select(n),B.leaf(n).back=!1,await ir("fan"),B.active&&B.layout==="fan"&&B.selected===Uo(n)&&!B.close&&(Ro=e,ji(n),Ki("Esc \u0438\u043B\u0438 \u0441\u0432\u0430\u0439\u043F \u0432\u043D\u0438\u0437 \u2014 \u043E\u0431\u0440\u0430\u0442\u043D\u043E \u043A \u0440\u0430\u0437\u043B\u0451\u0442\u0443 \xB7 Enter \u2014 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442"))}function es(n){let e=od(n,B.count,B.layout==="ring"),t=B.paired?B.sequence.rows[e-1][0]:e;t!==Ts()&&(sr(),B.paired||(B.leaf(t).back=!1),No(t))}nt("leafNext",()=>es(Va()+1));nt("leafPrev",()=>es(Va()-1));z("browseScrub").oninput=()=>es(rr("browseScrub"));z("shapeAmount").oninput=()=>{let n=oi("shapeAmount");B.layout==="ring"?B.incline=n:B.aperture=n,Bn("shapeAmount"),lt=!0};nt("lightBox",()=>{B.lit=!B.lit,Fo(),zt(!0)});nt("examine",()=>ji());nt("turnLeaf",jp);nt("toSpread",()=>jc());nt("tidy",()=>{sr(),Zs=null,Yc(Do),B.browsing?(B.close=B.hover=B.held=0,B.folded=!1,B.layout==="ring"?B.incline=.6:B.aperture=.68):B.clear(),Fo(),zt(!0)});nt("fpTable",()=>ns({mode:"orbit",page:Ei.page,angle:"table",look:1}));function Oo(n){z("lightMenu").hidden=!n,z("rigs").setAttribute("aria-expanded",String(n))}nt("rigs",()=>Oo(z("lightMenu").hidden));pn("[data-set]").forEach(n=>n.onclick=()=>{er(+n.dataset.set,!1),Oo(!1),zt()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Oo(!1)});function nm(){for(let n of pn(".sound"))n.innerHTML=Io(dn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(dn.active)),n.title=dn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438",n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await dn.toggle(),nm()}catch{kn("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}nm();function Wu(){z("pause40").innerHTML=Io($e.paused?"play":"pause"),z("pause40").title=$e.t===40?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":$e.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",z("pause40").setAttribute("aria-label",z("pause40").title),z("direct").classList.toggle("retain",$e.paused||$e.loading),z("time40").textContent=$e.loading?"\u2026 / 40":String(Math.floor($e.t)).padStart(2,"0")+" / 40",Bn("clock40",$e.t)}var Fu;function im(){$e&&(z("direct").classList.add("awake"),clearTimeout(Fu),Fu=setTimeout(()=>z("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",im);window.addEventListener("pointerdown",im);function Xu(){clearTimeout(Fu),z("direct").classList.remove("awake");let n=$e.before;$e=null,z("direct").hidden=!0,document.body.classList.remove("screening"),n&&Re==="orbit"&&(tr(n.angleKey),{yaw:yn,tilt:Mn,zoom:mt,panX:on,panY:an,view:Ni,rotateMode:xi}=n,Nr(n.flight),ko(),z("zoom").textContent=Math.round(100*mt)+"%"),z("stage").style.opacity="",_t?.light(rt,oi("exposure")),lt=!0}async function sm(){let n={angleKey:Ks,yaw:yn,tilt:Mn,zoom:mt,panX:on,panY:an,view:{...Ni},flight:Ms,rotateMode:xi};if($e||!ku())return;document.body.classList.contains("clean")&&Cs(),Jc(),tr("spread"),Zc();let e=$e={t:0,paused:!1,loading:!0,before:n};document.body.classList.add("screening"),z("direct").hidden=!1,Wu(),z("stage").style.opacity="0",zt(!0);let t=await zu();if($e===e){if(!t){Xu(),zt(!0),kn("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}_t.light(5,1.08),e.loading=!1,Ha(0),dn.play("seam",-.5)}}function Ha(n,e=!1){let t=$e.t,i=$e.t=En(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&dn.play(r,o);$e.frame=ud(i,ft),z("stage").style.opacity=String(1-$e.frame.dark),i===40&&($e.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?Wu():Bn("clock40",i),lt=!0}function Wc(n){!$e||$e.loading||Ha(n<0?lh.filter(e=>e<$e.t-.2).at(-1)||0:lh.find(e=>e>$e.t+.01)??40)}function rm(){$e&&(Xu(),Fr(),zt(!0),z("play40").focus())}nt("play40",sm);nt("exit40",rm);nt("pause40",()=>{!$e||$e.loading||($e.t>=40&&Ha(0),$e.paused=!$e.paused,Wu())});nt("prevCue",()=>Wc(-1));nt("nextCue",()=>Wc(1));z("clock40").oninput=()=>{$e&&!$e.loading&&Ha(rr("clock40"))};function ry(){try{let n=JSON.parse(localStorage.getItem("sdvig-paper-v1")||"{}");for(let e of["curve","open","flexLeaf","translucency","exposure"])Number.isFinite(n[e])&&Bn(e,En(n[e],+(z(e).min||0),+(z(e).max||100)))}catch{}}function om(){try{localStorage.setItem("sdvig-paper-v1",JSON.stringify(Object.fromEntries(["curve","open","flexLeaf","translucency","exposure"].map(n=>[n,rr(n)]))))}catch{}}var Ni={...Bu.case},li="case",Kt=null;function am(n,e=!0){li=n;let t=Bu[n];if(or("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-yn),Math.cos(t.yaw-yn));Kt={ms:0,from:{...Ni,yaw:t.yaw-i,tilt:Mn,panX:on,panY:an,zoom:mt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Kt=null,Ni={...t},yn=t.yaw,Mn=t.tilt,mt=t.zoom||1,on=an=0,z("zoom").textContent=Math.round(mt*100)+"%";lt=!0}var ts=n=>Zp()?ft+n:td(zn,ft,n),rr=n=>Number(z(n).value),oi=n=>rr(n)/100;function kn(n,e=3100){clearTimeout(Bp),z("notice").textContent=n,z("notice").hidden=!1,Bp=setTimeout(()=>z("notice").hidden=!0,e)}function Ki(n){clearTimeout(zp),z("caption").textContent=n,zp=setTimeout(()=>z("caption").textContent="",6200)}function Bn(n,e){let t=z(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function or(n,e,t){pn(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function oy(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function qu(n,e,t,i=1400){let s=oy(i,Math.round(i*1.4)),r=s.getContext("2d"),o=n.width/(e?2:1),a=n.height,l=Math.min(i/o,s.height/a);return r.fillStyle="white",r.fillRect(0,0,i,s.height),r.imageSmoothingQuality="high",r.drawImage(n,e&&t?o:0,0,o,a,(i-o*l)/2,(s.height-a*l)/2,o*l,a*l),s}function lm(n,e){let t=new Yt(n.image);t.userData.page=e,t.colorSpace=hn,t.anisotropy=Math.min(8,_t.maxAnisotropy),t.needsUpdate=!0,n.map=t}function Es(n){if(!Zt(n))return Promise.resolve();if(Tn.has(n))return Tn.get(n).load;let e=Pr,t=An,i=zn,s={};return Tn.set(n,s),s.load=(async()=>{let r;if(t){let{ix:o,pair:a,right:l}=Br(i,n),{canvas:c}=await t.render(o,a?3024:2048,{previewOnly:!0});if(e!==Pr)return;r=qu(c,a,l),c.width=c.height=1}else{r=new Image,r.src=Js[n-1];try{await r.decode()}catch{r.src=Js[n-1]+"&retry=1",await r.decode()}}if(!(e!==Pr||Tn.get(n)!==s))return s.image=r,_t&&lm(s,n),s})().catch(r=>{throw Tn.get(n)===s&&Tn.delete(n),r}),s.load}function cm(n){Tn.get(n)?.map?.dispose(),Tn.delete(n)}function ay(){let n=zn?.rows?ft:Cn(ft);for(let e of Tn.keys())e!==1&&(e<n-3||e>n+4)&&cm(e)}var Dr=0;async function hm(){let n=Cn(ft),e=++Dr;for(let t of[n+2,n+3,n-1,n-2].map(un)){if(e!==Dr||wt||ot)return;try{await Es(t),e===Dr&&!ot&&en()&&_i()}catch{}}}function za(n){return Tn.get(n)?.map||null}function _i(){if(!_t)return;let n=Cn(ft),e=ot,t=e?e.left:n,i=e?e.right:n+1,s=u=>za(un(u)),r=Eo(un(t)),o=Eo(un(i)),a=Eo(un(e&&(e.pos<.5?e.front:e.back))),l=e?Ye((1-e.pos)/.28):1,c=e?Ye(e.pos/.28):1,h=u=>En((Cn(u)-(zn===!0?1:0))/(zn?.slots?.length||2*Math.ceil(Qt/2)),0,1);_t.update({cover:za(1),binding:Re==="spine"||Zn(),left:s(t),right:s(i),front:s(e?.front),back:s(e?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:e?.dir,turn:e?e.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount*l,foldR:o.amount*c,upperL:r.upper,upperR:o.upper,grip:e?.grip,translucency:oi("translucency"),open:oi("open"),curve:oi("curve"),flexLeaf:oi("flexLeaf"),fraction:e?Ua(h(ft),h(e.target),e.progress):h(ft)}),lt=!0}function ly(n){let e=z("toc");if(e.replaceChildren(),e.hidden=!!An||!n.includes(2),e.hidden)return;let t=n.length;for(let[i,[s,r]]of Go.slice(2).entries()){let o=document.createElement("a"),[a,l,c]=i<4?[72,51,0]:i<11?[137,149,4]:i<18?[197,310,11]:[59,479,18],h=l+(i-c)*21.6,u=r+" \xB7 "+s;o.href=nh({mode:"read",page:s,one:Qi}),o.title=u,o.setAttribute("aria-label",u),o.draggable=!1,o.style.left=100*(n.indexOf(2)+a/432)/t+"%",o.style.top=100*h/605+"%",o.style.width=100*(408-a)/(432*t)+"%",o.style.height=100*21.5/605+"%",o.onclick=d=>{if(o.moved){o.moved=!1,d.preventDefault();return}d.ctrlKey||d.metaKey||d.altKey||d.shiftKey||(d.preventDefault(),ns({mode:"read",page:s,one:Qi}))},e.append(o)}}nt("contents",()=>ns({mode:"read",page:2,one:!0}));function cy(){let n=z("flat").firstElementChild;n.replaceChildren();let e=Ti(ft).filter(Zt),t=e.length===1;z("flat").classList.toggle("one",t),ly(e);for(let i of e){let s=Tn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.tagName==="IMG"&&(s.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}lt=!0}function um(){if(en()){let n=Re==="orbit"&&($e||nr())?{...Ht,...Lt,desk:js||B,anchor:js?.selected,hd:za,...$e?.frame,pointed:$e?0:Oa,page:un(Cn(ft))||ft-1,flex:oi("flexLeaf"),hinge:.47*oi("open")}:null;_t.render({yaw:yn,tilt:Mn,zoom:mt,panX:on,panY:an,wind:si,open:oi("open"),orbit:Re==="orbit",spine:Re==="spine"||Zn(),bindingTravel:Re==="orbit"&&!$e?Kt?.binding:null,view:Ni,show:n});return}if(Re==="read"){let n=z("flat").firstElementChild,e=Ti(ft).filter(Zt).length===1?5/7:10/7,t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+on+"px,"+an+"px) scale("+mt+")";let s=z("toc");s.hidden||(s.style.width=n.style.width,s.style.height=n.style.height,s.style.transform="translate(-50%,-50%) "+n.style.transform)}else z("shot").style.transform="translate("+on+"px,"+an+"px) scale("+mt+")"}function Ga(){return un(Cn(ft)+($s[0]==="R"?1:0))}function Bo(){let n=Ga(),e=Eo(n);Bn("fold",e.upper===($s[1]==="T")?Math.round(e.amount*100):0),z("fold").disabled=!Zt(n),or("[data-corner]","corner",$s)}function Yu(){let n=Ti(ft).filter(Zt);z("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Qt+"</small>",z("prev").disabled=!Zt(ts(-1)),z("next").disabled=!Zt(ts(1)),z("play").disabled=z("prev").disabled&&z("next").disabled,z("scrub").max=Qt,z("goto").max=Qt,Bn("scrub",ft),z("layout").hidden=Re!=="read",z("physical").hidden=!en(),z("original").hidden=!An,z("contents").hidden=!!An,z("zoom").textContent=Math.round(100*mt)+"%",or("[data-view]","view",Qi?"one":"pair"),Zt(Ga())||($s=Zt(un(Cn(ft)))?"LB":"RB"),Bo()}function zo(){ot=null,Hc=0,ay(),Yu(),Re==="read"?cy():en()&&(_i(),za(1)||Es(1).then(_i).catch(()=>kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),lt=!0,Re!=="shot"&&hm(),zt(Na)}function hi(n){Na=n,Hc=0,z("play").innerHTML=Io(n?"pause":"play"),z("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",z("play").setAttribute("aria-label",z("play").title)}function ko(){for(let[n,e]of[["topView",Oi],["rotateView",xi]])z(n).classList.toggle("on",e),z(n).setAttribute("aria-pressed",e)}function Wa(){if(ai()){Zc();return}if(Kt=null,xi=!1,ko(),Re==="spine"){am(li,!1);return}if(Re==="orbit"){tr(Ks);return}on=an=0,mt=1;let n=So[rt]||So[1];Mn=Oi?0:n.tilt,yn=Oi?0:n.yaw,z("zoom").textContent="100%",Ms=!0,lt=!0}function dm(){if(Re!=="studio"||wt||ot)return;let n={yaw:yn,tilt:Mn,panX:on,panY:an,zoom:mt};if(Oi=!Oi,Wa(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=yn-n.yaw;n.yaw=yn-Math.atan2(Math.sin(e),Math.cos(e)),Kt={ms:0,duration:460,from:n,to:{yaw:yn,tilt:Mn,panX:on,panY:an,zoom:mt}}}zt()}function Qc(){Ss("studio",!1,li==="top")}function eh(){Kt&&((Re==="studio"||Re==="orbit"||Re==="spine"&&li==="top")&&((Re==="spine"||Zn())&&(Ni={...Kt.to}),{yaw:yn,tilt:Mn,panX:on,panY:an,zoom:mt}=Kt.to,z("zoom").textContent=Math.round(mt*100)+"%",Kt=null,um()),Kt=null)}function As(n,e=innerWidth/2,t=innerHeight/2){if(ai()){$p(Lt.zoom*n/mt,e,t);return}if(Kt){let r=n/mt;eh(),n=mt*r}Re==="orbit"&&Nr(!1);let i=En(n,.55,Re==="orbit"||Re==="spine"?12:6),s=i/mt;on=on*s+(e-innerWidth/2)*(1-s),an=an*s+(t-innerHeight/2)*(1-s),i<=1&&(on=0,an=0),mt=i,z("zoom").textContent=Math.round(100*mt)+"%",lt=!0}function er(n,e=!0){let t=Re==="shot"?Uu.length:8;rt=(n+t)%t;let i=So[rt]||{name:Re!=="shot"?Up[rt-4]:rt===4?"\u0428\u043E\u0432":rt===5?"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442":"\u041B\u0451\u043D \xB7 \u043E\u0431\u043E\u0440\u043E\u0442"};z("lit").textContent=i.name,or("[data-set]","set",rt),z("rigs").classList.toggle("on",rt>=4),document.body.classList.toggle("galleryLight",Re!=="shot"&&rt===4),pn("[data-light]").forEach((s,r)=>{s.classList.toggle("here",+s.dataset.light===rt),s.setAttribute("aria-pressed",+s.dataset.light===rt),s.setAttribute("aria-label",s.title)}),_t?.light(Re==="shot"&&rt>=4?1:rt,oi("exposure")),Re==="shot"&&(z("shot").src=Uu[rt],z("snap").querySelector("p").textContent=rt===4||rt===5?"Blender Cycles \xB7 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A":"Blender Cycles \xB7 "+(rt===3||rt===6?"116\u2013117":rt===0?"114\u2013117":"114\u2013115")+" \xB7 \u0421\u0434\u0432\u0438\u0433",z("snap").querySelector("h2").textContent="0"+(rt+1)+"  /  "+i.name),e&&Wa(),lt=!0}function fm(n,e=!1){let t=Cn(ft),i=Cn(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return dn.play("lift",o*.53),{front:s+1,back:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:1080,grip:.18,held:e}}function pm(n,e){n.progress<.43&&e>=.43&&dn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,_i()}var mm=n=>Ti(n).every(e=>!Zt(e)||!!za(e));function Zu(n){n.pending=!1,!(wt||!Zt(n.target)||!mm(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(ot||(ot=fm(n.target,!0),ot.grip=n.hit.v),ot.held&&pm(ot,xd(n.distance,n.span)))}async function Po(n,e=!0,t=!1){if(Re==="shot"||!Zt(n)||ot||wt||nr())return;Zn()&&tr("spread");let i=Cn(ft),s=Cn(n),r=s>i?1:-1,o=++ri;wt=!0,Dr++;try{let a=new Set([un(s),un(s+1),...Ti(ft)]);for(let l of[s,s+1])if(Eo(un(l)).amount)for(let c of[1,2])a.add(un(l+(l===s?-c:c)));for(let l of a)if(await Es(l),o!==ri)return;e&&en()&&Math.abs(s-i)===2&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(ot=fm(n),t&&(ot.duration=168),_i()):(ft=n,zo())}catch(a){o===ri&&(console.error(a),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),hi(!1),Yu())}finally{o===ri&&(wt=!1,ot||hm())}}function Fi(n,e=!0){if(!Yn){if(B.active){es(Va()+n);return}if(He.goal==="closed"){Qs();return}if(ai()){Hu(n);return}if(!He.finale){if(Re==="shot"){er(rt+n),zt();return}if(Re==="spine"){Qc();return}if(Zn()){tr("spread",!0),zt();return}e&&hi(!1),Zt(ts(n))?Po(ts(n)):e||hi(!1)}}}function Ss(n,e=!1,t=!1){Jc(),!e&&(n==="shot"||Re==="shot")&&rt>=4&&n!==Re&&(rt=1),n==="orbit"&&!e&&(Ks="spread"),rn=null,vi.clear(),gi=null,Kt=null,!_t&&n==="spine"&&(n="shot",rt=4),!_t&&(n==="studio"||n==="orbit")&&(n="read"),!e&&_t&&n==="shot"&&Re==="spine"&&(rt=li==="seam"?4:5),!e&&n==="shot"&&rt===1&&ft>=116&&ft<118&&!An&&(rt=6),ot&&(!ot.held&&ot.finish!==0&&(ft=ot.target),ot=null),wt&&(ri++,wt=!1),Re=n,Oi=n==="studio"&&t,xi=!1,fn.style.cursor="",document.body.dataset.mode=n,n!=="read"&&(z("toc").hidden=!0),pn("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),z("stage").hidden=!en(),z("flat").hidden=n!=="read",z("shot").hidden=z("snap").hidden=n!=="shot",n==="shot"?(hi(!1),$n("tweak"),Ki("\u0421\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u0435 \u0440\u0435\u043D\u0434\u0435\u0440\u044B \xB7 \u043C\u0435\u043D\u044F\u0439 \u0441\u0432\u0435\u0442 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u0441\u043B\u0435\u0432\u0430")):n==="spine"?(hi(!1),$n("tweak"),Ki("\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \xB7 \u0432\u044B\u0431\u0435\u0440\u0438 \xAB\u0428\u043E\u0432\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):Ki(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),er(rt),zo(),n==="orbit"&&!An&&zu()}function ka(n){Ys=null;let e=Ga();Zt(e)&&(n>0?Co.set(e,{amount:En(n,0,1),upper:$s[1]==="T"}):Co.delete(e),Bo(),_i())}function Xc(n){Yn=n,z("freeze").hidden=!n}var Gp=0;function gm(n){let e=n-Gp,t=Math.min(66,e);if(Gp=n,!ci&&!Yn&&z("thumbs").hidden&&!document.hidden){if(en()&&!$e?.paused&&_t?.step(t)&&(lt=!0),$e?!$e.loading&&!$e.paused&&Ha($e.t+Math.min(500,e)/1e3,!0):Re==="orbit"&&ty(t),en()&&!$e){if(wo&&!ot&&!wt&&!nr()){let i=Math.sign(wo);Zt(ts(i))?(wo-=i,Po(ts(i),!0,!0)):wo=0}if(Ys){let i=Ys;if(i.p!==Ga()||ot)Ys=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);ka(Ua(i.from,i.to,1-(1-s)**3)),s<1&&(Ys=i)}}if(si[0]+si[1]>1e-4){si[2]+=t*.016;for(let i=0;i<2;i++)si[i]*=Math.exp(-t/163);si[0]+si[1]<=1e-4&&si.fill(0),lt=!0}if(ot&&!Bi){let i=ot.dir>0?1:0;si[i]=Math.max(si[i],.074*Math.sin(Math.PI*ot.progress)**2)}}if(rn?.pending&&Zu(rn),Kt){let i=Kt;i.ms+=t;let s=En(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=i.binding?cd(i.from,i.to,s):Re==="spine"||Zn()?Ni:{};if(i.binding)i.binding=o,Ni={...o,top:0};else for(let a of Object.keys(i.to))o[a]=Ua(i.from[a],i.to[a],r);({yaw:yn,tilt:Mn,panX:on,panY:an,zoom:mt}=o),z("zoom").textContent=Math.round(100*mt)+"%",lt=!0,s===1&&(i.release&&dn.play("sweep",-.18),Kt=null)}if(ot){let i=ot;if(!i.held){i.ms+=t;let s=En(i.ms/i.duration,0,1);if(s>=1){i.finish&&(ft=i.target);let r=i.dir*(i.finish?-1:1);Bi||(si[r>0?1:0]=i.duration<200?.126:.068),dn.play("land",r*.51,i.duration<200?.7:1),zo()}else pm(i,Ua(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else Na&&!wt&&(Hc+=t)>=rr("interval")*1e3&&(Hc=0,Fi(1,!1));if(Re==="orbit"&&Ms&&Pa&&!ot?.held){let i=(Pa.ms+=t)*22e-5;yn=Pa.yaw+.37*Math.sin(i)+.5*i,Mn=Pa.tilt+i,lt=!0}}if(lt&&!ci&&z("thumbs").hidden){lt=!1;try{um()}catch(i){console.error(i),en()&&Ju()}}requestAnimationFrame(gm)}function Ju(){_t=null,Fa=!0,pn("#modes [data-mode=studio],#modes [data-mode=orbit]").forEach(n=>n.setAttribute("aria-disabled","true")),rt=1,Ss("shot"),kn("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u0435\u043C\u044C \u0440\u0430\u043A\u0443\u0440\u0441\u043E\u0432 \u0435\u0441\u0442\u044C \u0432 \xAB\u041A\u0430\u0434\u0440\u0430\u0445\xBB, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432 \xAB\u0427\u0442\u0435\u043D\u0438\u0438\xBB.",8e3)}var Lr={tweak:"gear",handpanel:"gesture",help:"info",import:null};function $n(n){let e=z(n);e.hidden||(e.hidden=!0,Lr[n]&&z(Lr[n]).classList.remove("on"),n==="handpanel"&&(La=!1,ws.stop(),Xc(!1),Ao(!1)),n==="import"&&bs&&(bs.close().catch(()=>{}),bs=null,Gc=null))}function th(n,e=z(n).hidden){if(Object.keys(Lr).forEach(t=>{t!==n&&t!=="handpanel"&&$n(t)}),!e){$n(n);return}z(n).hidden=!1,Lr[n]&&z(Lr[n]).classList.add("on"),z("panels").scrollTop=n==="handpanel"?z("panels").scrollHeight:0}pn(".close").forEach(n=>n.onclick=()=>$n(n.closest("section").id));nt("gesture",()=>th("handpanel"));nt("gear",()=>th("tweak"));nt("info",()=>th("help"));pn("[data-closeup]").forEach(n=>n.onclick=()=>{am(n.dataset.closeup),zt()});pn("[data-detail]").forEach(n=>n.querySelector("i").style.backgroundImage="url("+Uu[n.dataset.light].replace("still-","mini-").replace(".jpg",".webp")+")");nt("openbook",Qc);pn("[data-flight]").forEach(n=>n.onclick=()=>{wt||ot||(hi(!1),tr(n.dataset.flight,!0),zt())});nt("circle",()=>{eh(),Nr(!Ms)});nt("topView",dm);nt("rotateView",()=>{Re==="orbit"&&Nr(!1),xi=!xi,ko(),fn.style.cursor=xi?"grab":"",Ki(xi?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});pn("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Xa();return}if(t===Re&&!ci){B.active?jc():nr()&&Qs();return}if(B.active){ns({mode:t,page:Ts(),one:Qi,look:t==="shot"&&rt>=4?1:rt,focus:li});return}!_t&&["studio","orbit","spine"].includes(t)||wt||ci||Re==="shot"?ns({mode:t,page:ft,one:Qi,look:(t==="shot"||Re==="shot")&&rt>=4?1:rt,focus:li}):Ss(t,!1,Re==="spine"&&li==="top")});pn("[data-light]").forEach(n=>n.onclick=()=>{Oo(!1),er(+n.dataset.light,Re!=="spine"&&Re!=="orbit"),zt()});pn("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{$s=n.dataset.corner,Bo()}});pn("[data-view]").forEach(n=>n.onclick=()=>{Qi=n.dataset.view==="one",Wa(),zo()});pn("[data-format]").forEach(n=>n.onclick=()=>{Li=n.dataset.format,or("[data-format]","format",Li)});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])Bn(n),z(n).oninput=()=>{Bn(n),n!=="interval"&&n!=="fold"&&om(),n==="fold"?ka(oi(n)):n==="exposure"?er(rt,!1):n==="interval"?z("seconds").textContent=rr(n)+" \u0441":_i()};nt("unfold",()=>{Ys=null,Co.delete(un(Cn(ft))),Co.delete(un(Cn(ft)+1)),Bo(),_i()});nt("reset",()=>{Bn("open",0),Bn("curve",19),Bn("flexLeaf",72),Bn("translucency",38),Bn("exposure",100),om(),er(rt),_i()});nt("zoom",()=>{Wa()});nt("plus",()=>As(mt*1.24));nt("minus",()=>As(mt/1.24));nt("prev",()=>Fi(-1));nt("next",()=>Fi(1));nt("play",()=>{Yn&&ws.resume(),hi(!Na),Na&&!Zt(ts(1))&&Po(1,!1)});function Cs(){document.body.classList.toggle("clean"),lt=!0}nt("hide",Cs);nt("restore",Cs);nt("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():Cs()}catch{Cs()}});z("scrub").oninput=()=>{Bn("scrub"),z("number").textContent=rr("scrub")+" / "+Qt};z("scrub").onchange=()=>{if(hi(!1),ot||wt){Yu();return}Po(rr("scrub"),!1)};var ci=!1,Vc=0,Da=!1,qc=null,$u=!1;function Ku(){return Ei.active()?{mode:"plan",page:Ei.page,individual:Ei.individual}:{mode:Re,page:Ts(),look:rt,one:Qi,angle:$e?"show":Jn||(B.active?B.lit?"glass":B.layout:He.goal==="out"?He.target:Ks),focus:li,top:Oi}}function nh(n){return Ka(n,Qt,zn)}function Nu(){let n=Ts();for(let e of pn("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:Oi||Re==="spine"&&li==="top",look:rt>3&&t==="shot"!=(Re==="shot")?1:rt,one:Qi,focus:li};e.href=nh(i),Re===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of pn(".share"))e.hidden=!!An}function zt(n=!1){if(!Da||ci||(Nu(),An))return;let e=Ku(),t=nh(e),i=e.mode==="plan"||e.mode==="spine"?"":e.mode==="shot"?" \xB7 "+(rt+1):" \xB7 "+Ti(e.page).filter(Zt).join("\u2013");document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+ch[e.mode]+i,t!==location.hash&&(n?history.replaceState({sdvig:!0},"",t):history.pushState({sdvig:!0},"",t))}function ih(){Ei.hide(),$u=!1}function xm(){if(Ei.active()){if($u&&!An){history.back();return}ih(),qc?(qc=null,zt(!0)):ns({mode:"read",page:Ei.page,one:Ou(),look:1},!0)}}function Xa(n=!1,e=!1,t=Ts(),i=!1,s=!0){Ei.active()||(qc=e?null:Ku()),Qu(),ot&&(ot=null,_i()),hi(!1),wt&&(ri++,wt=!1),Object.keys(Lr).forEach($n),document.body.classList.contains("clean")&&Cs(),Ei.show({pages:Js,sourceLayer:Br,total:Qt,pdf:An,split:zn,page:t,individual:i,center:s},n),e||($u=!An,zt())}var Ei=yd({pages:Js,fit:qu,close:xm,changed:()=>zt(!0),open:n=>ns(n)});nt("gallerybtn",()=>Xa());nt("number",()=>Xa(!0));async function hy(){if(An)return;let n=new URL(location.href);n.hash=nh(Ku());try{await navigator.clipboard.writeText(n.href),kn("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{z("address").value=n.href,z("linkSheet").showModal(),z("address").select()}}pn(".share").forEach(n=>n.onclick=hy);nt("closeLink",()=>z("linkSheet").close());var Lu,Fa=!1;async function uy(){_t||Fa||(Lu||(Lu=(async()=>{try{_t=Fp(z("stage"),await Q_(),()=>{lt=!0});for(let[n,e]of Tn)e.image&&!e.map&&lm(e,n);z("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),Fa=!0,Ju()})}catch(n){console.warn(n),Fa=!0}})()),await Lu)}async function ns(n,e=!1,t=!1){Jc();let i=++Vc,s=n.mode==="plan"?0:n.page||1;if(ci=!0,hi(!1),ri++,Dr++,wt=!1,ot=null,Kt=null,rn=null,vi.clear(),gi=null,z("movie").open&&z("movie").close(),z("linkSheet").open&&z("linkSheet").close(),$n("tweak"),$n("help"),n.mode==="plan"){Xa(!1,t,n.page,n.individual,n.page>1),Da=!0,ci=!1,z("loading").hidden=!0,t?(Nu(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"):zt(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!_t&&!Fa&&!Ei.active()&&(z("loading").hidden=!1),wt=!0;try{let o=[];if(r&&o.push(uy().then(()=>_t?.ready(n.look??rt))),n.mode!=="shot"){let a=Ja(s,Qt,zn);for(let l of a)o.push(Es(l));r&&o.push(Es(1))}if(await Promise.all(o),i!==Vc)return;ih(),qc=null,ft=s,n.one!==void 0&&(Qi=n.one),n.focus&&(li=n.focus),n.mode==="orbit"&&(Ks=Qn.includes(n.angle)||ld(n.angle)?"spread":n.angle||"spread"),rt=n.look??(rt>3?1:rt),wt=!1,r&&!_t?!Da&&n.mode==="studio"&&!location.hash?Ju():(Ss(n.mode==="spine"?"shot":"read"),kn("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041C\u043E\u0436\u043D\u043E \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0430\u0434\u0440\u044B.")):(Ss(n.mode,!0,n.top),n.mode==="orbit"&&(Qn.includes(n.angle)||Ya(n.angle))&&ir(n.angle),n.mode==="orbit"&&n.angle==="show"&&sm())}catch(o){if(i!==Vc)return;wt=!1,console.error(o),(!Da||!_t&&en())&&Ss("shot"),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===Vc&&(Da=!0,ci=!1,wt=!1,z("loading").hidden=!0,t?(Nu(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+ch[Re]+(["read","studio","orbit"].includes(Re)?" \xB7 "+Ti(ft).filter(Zt).join("\u2013"):"")):zt(e))}}function vm(){let n=md(location.hash,Js.length,Ou());if(An){let e=location.hash;ih(),ci=!0,ju(null,!1).then(()=>{ci=!1,!An&&location.hash===e&&ns(n,!0,!0)});return}ns(n,!0,!0)}window.addEventListener("hashchange",vm);async function _m(n){if(!n)return;if(!/\.pdf$/i.test(n.name)&&n.type!=="application/pdf"){kn("\u0412\u044B\u0431\u0435\u0440\u0438 PDF-\u0444\u0430\u0439\u043B");return}hi(!1),Ei.active()&&(ih(),!_t&&en()&&Ss("read"),zt(!0)),$n("import");let e=++Du,t;try{kn("\u0427\u0438\u0442\u0430\u044E PDF\u2026",3e4),window.PDFEngine||await Xp("viewer/pdf_engine.js"),t=await window.PDFEngine.open(new Uint8Array(await n.arrayBuffer()));let i=await ed(t,()=>e===Du);if(!i||e!==Du){await t.close();return}z("notice").hidden=!0,bs&&bs.close().catch(()=>{}),Gc=i,Li=i.format,z("asSheets").hidden=Li!=="rows",z("pdfmode").classList.toggle("mixedRows",Li==="rows"),z("sheetHint").hidden=Li!=="rows",z("titleHint").hidden=Li==="rows",or("[data-format]","format",Li),Yp=n.name,z("filedesc").textContent=n.name+" \xB7 "+t.count+" \u043B. PDF",bs=t,th("import",!0)}catch(i){console.error(i),t&&t.close().catch(()=>{}),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0444\u0430\u0439\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E PDF \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F.")}}async function ju(n,e){Jc(!0);let t={source:An,split:zn,total:Qt,page:ft,store:new Map(Tn),mode:Re},i=++Pr;ri++,Dr++,wt=!0,ot=null,hi(!1),An=n,zn=e,Qt=n?e?.total??(e==="mixed"?n.count*2-1:n.count*(e?2:1)):Js.length,ft=n?1:114,Tn.clear(),z("loading").hidden=!1;try{for(let s of new Set([1,un(Cn(ft)),un(Cn(ft)+1)]))await Es(s);if(i!==Pr)return;t.store.forEach(s=>s.map?.dispose()),t.source?.close().catch(()=>{}),Co.clear(),wt=!1,(Re==="shot"||!_t&&en())&&(Re=_t?"studio":"read"),Ss(Re),kn((n?Yp:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D")+" \xB7 "+Qt+" \u0441\u0442\u0440.")}catch(s){if(console.error(s),i!==Pr)return;Pr++,An=t.source,zn=t.split,Qt=t.total,ft=t.page,n?.close().catch(()=>{}),Tn.forEach(r=>r.map?.dispose()),Tn.clear(),t.store.forEach((r,o)=>{r.image&&Tn.set(o,r)}),wt=!1,zo(),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442. \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.")}finally{z("loading").hidden=!0}}nt("pdf",()=>z("file").click());nt("sourcebtn",()=>z("file").click());nt("original",()=>{$n("tweak"),ju(null,!1)});z("file").onchange=n=>{_m(n.target.files[0]),n.target.value=""};nt("applyPDF",()=>{if(bs){let n=bs,e=Li==="rows"?Gc:Li==="mixed"?"mixed":Li==="spread";bs=null,Gc=null,$n("import"),ju(n,e)}});window.addEventListener("dragover",n=>n.preventDefault());window.addEventListener("drop",n=>{n.preventDefault(),wt||_m(n.dataTransfer.files[0])});function Ao(n){z("cam").hidden=!n,z("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var ws=window.SdvigHands.create({video:z("video"),canvas:z("pose"),landmarks(n,e,t){if(_t?.hands(n),lt=!0,n.length!==1||$e||!Ia()||!en()||Yn)return mi&&Ba(),B.active&&(B.hover=0),!!$e;let i=n[0],s=Za(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(B.active){if(mi)return s.pinch>.57?(mi.closed&&ji(),Ba(),!0):(!B.close&&s.size>mi.size*1.36&&ji(mi.p),B.close||em(mi,r,o),!0);if(B.hover=Kc()&&!B.close?Uo(_t.leafAt(r,o)?.page||0):0,s.pinch<.3){if(B.close)return mi={p:B.close,size:s.size,closed:!0},!0;let a=Qp(r,o);return a&&(mi={...a,size:s.size}),!0}return!1}if(!nr()&&!Zn()&&Re!=="spine"&&!Bi){let a=_t.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(si[a.side>0?1:0]=.085*a.u)}return!1},next:()=>kp(1),prev:()=>kp(-1),spread:n=>{Ia()&&(n?ir():$c())},finish:()=>{Ia()&&He.goal!=="closed"&&Vu()},zoom:n=>{Ia()&&!Yn&&!He.finale&&As(mt*n)},paused:Xc,status:(n,e)=>{z("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(Ao(!1),Xc(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(Ao(!0),ws.active&&document.body.classList.add("camera-live"))}}),La=!1;nt("startcam",async()=>{if(La||ws.active){ws.stop(),La=!1,Ao(!1),Xc(!1);return}La=!0,z("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await ws.start();Ao(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),Ao(!1),z("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{La=!1}});nt("freeze",()=>ws.resume());nt("stopmini",()=>$n("handpanel"));nt("rehearse",async()=>{Re!=="orbit"&&await ns({mode:"orbit",page:ft,look:rt>3?1:rt}),Re==="orbit"&&!document.body.classList.contains("clean")&&Cs()});var fn=z("touch"),vi=new Map,dy=_d(),rn=null,gi=null,To=0;function ym(){let[n,e]=Array.from(vi.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function Qu(){Lo(),(B.held||B.scrubbing||B.preview!=null)&&Ba(),ot?.held&&(ot=null,_i()),rn?.link&&(rn.link.moved=!0),rn=null,gi=null,vi.clear(),fn.style.cursor=""}function fy(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?hh(i,s,n.hit.axis):{across:i,down:s}}fn.oncontextmenu=n=>n.preventDefault();fn.onpointerdown=n=>{if($e)return;if(He.finale){He.goal==="closed"&&Qs();return}if(Yn||wt||ci||ot&&!ot.held)return;let e=n.clientX,t=n.clientY;eh();let i=n.target?.closest?.("#toc a");if(i&&(i.moved=!1),(i||fn).setPointerCapture(n.pointerId),vi.set(n.pointerId,{x:e,y:t}),vi.size===2){(B.held||B.scrubbing||B.preview!=null)&&Ba(),ot?.held&&(ot=null,_i()),rn?.link&&(rn.link.moved=!0),gi=ym(),rn=null,To=0;return}if(vi.size!==1)return;let s=Re==="spine"&&li==="top"||Zn(),r=en()&&!ai()&&(Re!=="spine"||s)?_t.hit(e,t,s,n.pointerType==="touch"?14:7):null,o=n.button===2||n.shiftKey||n.button===1,a=en()&&(n.altKey||xi),l="orbit";o||!en()?l="pan":!a&&r?l=s?Zn()?"orbit":"cover":"paper":!a&&mt>=1.55&&Re!=="orbit"&&(l="pan"),Re==="orbit"&&Nr(!1);let c=performance.now();rn={id:n.pointerId,link:i,x:e,y:t,lastX:e,lastY:t,pan:o,sample:c,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:l,hit:r,moved:!1},B.browsing&&!o&&Kc()?rn.leaf=tm(e,t,B.close||_t.leafAt(e,t)?.page):B.active&&!o?rn.leaf=Qp(e,t):ai()&&!o&&Ht.expanded===1&&He.goal==="out"&&(rn.print=_t.leafAt(e,t)?.facing,Lo()),(l==="paper"||l==="cover")&&hi(!1)};function Mm(n){if(Yn||$e)return;let e=n.clientX,t=n.clientY;if(!vi.has(n.pointerId)){if(Kc()&&!B.close&&!mi){B.hover=Uo(_t.leafAt(e,t)?.page||0),fn.style.cursor=B.hover?"pointer":"grab",lt=!0;return}if(!B.active&&ai()&&Ht.expanded===1&&He.goal==="out"&&n.pointerType!=="touch"){ys={x:e,y:t,ms:ys?.ms??42};return}if(en()&&!ot&&n.pointerType==="mouse"){let l=Re==="spine"&&li==="top"||Zn(),c=!nr()&&!xi&&!n.altKey&&(Re!=="spine"||l)?_t.hit(e,t,l):null;fn.style.cursor=n.shiftKey?"move":c?!l&&Wo(c)?c.side*(c.v-.5)>0?"nesw-resize":"nwse-resize":l||c.u>.75?"pointer":"ew-resize":"grab"}return}if(vi.set(n.pointerId,{x:e,y:t}),vi.size===2&&gi){let l=ym();As(mt*l.d/Math.max(1,gi.d),l.x,l.y),ai()?(Lt.panX+=l.x-gi.x,Lt.panY+=l.y-gi.y):(on+=l.x-gi.x,an+=l.y-gi.y),gi=l,lt=!0;return}let i=rn;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=fy(i,e,t);if(!i.moved){if(To=0,i.print&&He.goal==="out"&&!B.active&&!n.altKey){let l=He.target==="wave"&&Ht.weights[2]===1,c=He.target==="tunnel"&&Ht.weights[1]===1,h=c||innerWidth/innerHeight<.88;(l||c)&&(h?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:l?Ht.clock:Ht.travel,vertical:h,span:l?9.52:Math.PI/.236})}i.type==="paper"?(i.type=gd(i.hit,s,r),i.type==="fold"?(dn.play("fold",i.hit.side*.7),$s=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Bo(),i.start=oi("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=ts(i.dir),Zt(i.target)&&!mm(i.target)&&Promise.all(Ti(i.target).filter(Zt).map(Es)).then(()=>{rn===i&&!wt&&Zu(i)}).catch(()=>{}))):i.type==="orbit"&&Oi&&(Oi=!1,ko(),zt(!0))}if(i.moved=!0,i.link&&(i.link.moved=!0),ai()){if(i.seeking){let l=i.seeking;He.seek(l.start+l.span*(l.vertical?-r/innerHeight:s/innerWidth)),Ht=He.tick(0),fn.style.cursor="grabbing"}else i.leaf?em(i.leaf,e,t):i.pan||B.active?(Ui=null,Lt.panX+=e-i.lastX,Lt.panY+=t-i.lastY):(Lt.ry+=(e-i.lastX)*.004,Lt.rx+=(t-i.lastY)*.004);lt=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),Bi||(si[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let l=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;ka(i.start+l/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let l=performance.now(),c=-o*i.dir;if(c!==i.distance){let h=Math.max(8,l-i.sample);i.speed=(c-i.distance)/h,i.sample=l,i.distance=c}i.pending=!0,fn.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||mt>1.01)&&(on+=e-i.lastX,an+=t-i.lastY,lt=!0);else if(i.type==="orbit"){if(!Bi){let l=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));si[e>i.lastX?0:1]=l}Ms=!1,yn-=(e-i.lastX)*.007,Mn=Re==="orbit"?Mn+(t-i.lastY)*.006:En(Mn+(t-i.lastY)*.006,0,1.374),lt=!0}i.lastX=e,i.lastY=t}fn.onpointermove=Mm;fn.onpointerleave=()=>{Lo(),!B.held&&B.hover&&(B.hover=0,fn.style.cursor="",lt=!0)};function bm(n,e=!1){if(!vi.has(n.pointerId))return;let t=rn;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&Mm(n),vi.delete(n.pointerId),vi.size<2&&(gi=null),!t||n.pointerId!==t.id)return;if(rn=null,fn.style.cursor="",t.seeking){e&&(He.seek(t.seeking.start),Ht=He.tick(0),lt=!0);return}if(B.active){if(t.leaf?.browse){iy(t,n,e);return}if(e&&t.leaf){let a=B.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&Ba(),!t.moved&&!e&&!t.pan&&(B.close||t.leaf)&&ji(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&ai()){sy(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(wo=t.steps*t.hit.side,dn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=oi("fold"),l=e?t.start:a<.34?0:a*.82;Bi?ka(l):Ys={p:Ga(),from:a,to:l,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,l=!e&&!Yn&&Zt(t.target)&&vd(t.distance,t.span,a);if(!e&&t.pending&&!Yn&&Zu(t),ot?.held){let c=ot;if(e||Yn){ot=null,_i();return}c.held=!1,c.start=c.progress,c.finish=l?1:0,c.duration=135+Math.abs(c.finish-c.progress)*(l?465:370)}else l&&Fi(t.dir);return}if(e||Yn)return;if(t.type==="cover"&&(!t.moved||r)){Qc();return}if(t.type==="paper"){if(Wo(t.hit)){dn.play("fold",t.hit.side*.65),$s=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Bo(),ka(oi("fold")>.4?0:.77);return}if(t.hit.u>.75){Fi(t.hit.side);return}}if(!en()&&mt<=1&&r){on=an=0,lt=!0,Fi(i<0?1:-1);return}if(t.moved||t.link)return;let o=performance.now();if(To&&o-To<340){To=0,ai()?Lt.zoom>1.01?Zc():$p(2.1,n.clientX,n.clientY):mt>1.01?As(1):As(2.05,n.clientX,n.clientY);return}To=o,!en()&&mt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&Fi(t.x<innerWidth/2?-1:1)}fn.onpointerup=n=>bm(n);fn.onpointercancel=fn.onlostpointercapture=n=>bm(n,!0);window.addEventListener("blur",Qu);var Ra=0,Wp=0;fn.addEventListener("wheel",n=>{if(n.preventDefault(),$e||Yn||rn||gi||ci||He.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(B.browsing&&!B.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-Wp>180||i*Ra<0)&&(Ra=0),Wp=t,Ra+=En(i,-104,104);let s=Math.trunc(Ra/64);s&&(Ra-=64*s,es(Va()+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=dy(n.deltaX*e,performance.now());t&&Fi(t);return}ot||As(mt*Math.exp(En(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{_t?.resize(),lt=!0});window.addEventListener("keydown",n=>{if(z("movie").open||z("linkSheet").open||ci)return;if($e){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?rm():n.key===" "?z("pause40").click():n.key==="ArrowRight"?Wc(1):n.key==="ArrowLeft"&&Wc(-1);return}if(n.key==="Escape"){z("thumbs").hidden?z("lightMenu").hidden?B.close?ji():He.goal==="closed"||ai()?Qs():document.body.classList.contains("clean")?Cs():Object.keys(Lr).forEach($n):Oo(!1):xm();return}let e=n.key.toLowerCase(),t=B.active&&["f","\u0430","enter"," "].includes(e),i=B.browsing&&t&&(n.target===z("browseScrub")||n.target===z("shapeAmount"));if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!nr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!z("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?jc():e===" "?ji():jp();return}if(en()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?Vu():ey());return}if(He.finale){He.goal==="closed"&&!n.repeat&&Qs();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Re==="spine"&&(e===" "||e==="enter")){Qc();return}e==="arrowright"||e==="pagedown"?Fi(1):e==="arrowleft"||e==="pageup"?Fi(-1):e==="home"?B.active?es(1):Po(1,!1):e==="end"?B.active?es(B.count):Po(Qt,!1):e===" "&&Re!=="shot"?z(ai()?"motion":"play").click():e==="0"?(Oi=!1,Wa(),Re==="studio"&&zt(!0)):e==="t"||e==="\u0435"?dm():e==="="||e==="+"?As(mt*1.23):e==="-"?As(mt/1.23):e==="h"||e==="\u0440"?Cs():e==="g"||e==="\u043F"?Xa():/^[1-8]$/.test(e)&&en()?(er(+e-1,!1),zt()):/^[1-7]$/.test(e)&&Re==="shot"&&(er(+e-1),zt())}});function py(){ry(),vm(),requestAnimationFrame(gm)}var Ur=z("movie");z("startMovie").onclick=()=>{Ur.open||Ur.showModal(),z("clip").play().catch(()=>{})};z("endMovie").onclick=()=>Ur.close();Ur.onclose=()=>{z("clip").pause(),z("startMovie").focus()};Ur.onclick=n=>{n.target===Ur&&Ur.close()};py();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
