(()=>{function Fm(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let a=t.length,o=r?[a,a+1]:[a],l=e.length;e.push(r?a:0,o.at(-1)),i.push(o);for(let c of o)t.push({ix:s,pair:r,right:c!==a,slot:l})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}async function ad(n,e=()=>!0){let t=[];for(let i=0;i<n.count;i++){if(!e())return null;let{width:s,height:r}=await n.size(i);t.push(s/r>1.13)}return Fm(t)}function Ha(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function Ga(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function Wa(n,e){return n?.slots?n.slots[e]||0:e}function od(n,e,t){let i=Ga(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}var Qn=["archive","tunnel","wave"];var ss=n=>Math.min(1,Math.max(0,n)),Vi=n=>Math.atan2(Math.sin(n),Math.cos(n)),ld=(n,e)=>Math.max(3.99/e,5.68/n);function Ko(n,e,t){let i=n<=860&&(e>590||e>=n);return Math.max(.4,Math.min(.82,1-((i?251:156)+(t?52:0))/e))}function Ze(n){let e=ss(n);return e*e*(3-2*e)}function cd(n,e){let t=1-Ze(e/.26),i=Math.min(1.08,n),s=i*Math.pow(n/i,t);return{zoom:s,pan:t*s/n}}function hd(n=!1){let e="wave",t=0,i=0,s=0,r=0,a="book",o=!n,l=1,c=[0,0,1],h=c,u=!1;return{get target(){return e},get goal(){return a},get moving(){return o},get active(){return a==="out"||s>0},get finale(){return a==="closed"||r>0},get running(){return u?!1:a==="closed"?r<1:a==="out"?r>0||s<1||l<1||o:s>0||r>0},pause(){o=!o,u=!o&&a==="out"},show(d,p=null){Qn.indexOf(d)!==-1&&(u=!1,d!==e&&(h=c.slice(),l=s>0&&!n?0:1,e=d,l===1&&(c=Qn.map(x=>+(x===d)))),a!=="out"&&(o=!n),a="out",p&&(t=p.clock,i=d==="tunnel"?p.travel:0,o=p.moving),n&&(s=1,r=0))},seek(d){a!=="out"||s<1||l<1||!Number.isFinite(d)||(e==="wave"&&(t=d),e==="tunnel"&&(i=d))},gather(d=!1){u=!1,a=d?"closed":"book",n&&(s=0,r=d?1:0)},reset(){s=r=t=i=0,a="book",l=1,u=!1,c=Qn.map(d=>+(d===e))},tick(d){if(u&&(d=0),a!=="closed"&&r>0?r=ss(r-d/1380):a!=="out"&&s>0?s=ss(s-d/1760):a==="closed"?r=ss(r+d/2380):a==="out"&&(s=ss(s+d/2350)),l<1){l=ss(l+d/1450);let p=Ze(l);c=h.map((g,x)=>g+(+(Qn[x]===e)-g)*p)}return o&&s>0&&(t+=d/1e3,i+=d/1e3*Ze((c[1]-.7)/.3)*Ze((s-.7)/.3)),(!s||!c[1]&&e!=="tunnel")&&(i=0),!s&&a!=="out"&&(t=0,l=1,c=Qn.map(p=>+(p===e))),{expanded:s,clock:t,travel:i,weights:c,shut:Ze(r/.52),dark:Ze((r-.67)/.33)}}}}function ud(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),a=[];for(let o=0;o<n.length;o++){let l=Math.floor(o/i),c=o%i,h=Math.min(i,n.length-l*i),u=(c+(l%2?i-h:0)-(i-1)/2)*4.58;for(let[d,p]of n[o].entries()){let g=n[o].length>1?d*2-1:p===1&&n.length>1?1:0;a.push({p,x:(u+g*1.012)*r,y:((s-1)/2-l)*3.55*r,row:l,scale:r})}}return a}var hh=["table","glass","fan","ring"],jo=n=>n==="fan"||n==="ring",Qo=n=>hh.includes(n),dd=(n,e,t=!1)=>t?((Math.round(n)-1)%e+e)%e+1:Math.max(1,Math.min(e,Math.round(n))),uh=(n,e)=>n-e*Math.round(n/e);function fd(n){let e=[];return n.forEach((t,i)=>{let s=t[0],r=t.at(-1),a=t.join("\u2013");t.forEach((o,l)=>e[o]={first:s,last:r,label:a,number:i+1,side:t.length===1?0:l===0?-1:1})}),{rows:n,pages:e}}var pd=n=>Qo(n)||n==="show";function md(n,e,t){let i=ss(t),s=n.seam*.38,r=1-e.seam*.38,a=Ze((i-s)/(r-s)),o=n.seam>0?1-Ze(i/Math.max(.001,s)):Ze((i-r)/Math.max(.001,1-r)),l=n.seam>0?n.seam*o:e.seam*o,c={zoom:1.03,yaw:-.61,tilt:.67,panX:0,panY:0},h={shut:n.shut+(e.shut-n.shut)*a,seam:l};for(let u in c){let d=n.seam?c[u]:n[u],p=e.seam?c[u]:e[u],g=u==="yaw"||u==="tilt",x=d+(g?Vi(p-d):p-d)*a,m=(n.seam?n:e)[u]-x;h[u]=x+(g?Vi(m):m)*o}return i===0?{...n}:i===1?{...e}:h}function gd(n,e,t){if(n<1||n>e)return 0;let i=Ga(t,n),s=Wa(t,Wa(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function xd(n=!1){let e=[],t=new Map;function i(a){return t.has(a)||t.set(a,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(a)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1,layout:"table",count:0,fan:0,ring:0,fanAt:0,ringAt:0,spread:.68,pitch:.6,aperture:.68,incline:.6,scrubbing:0,preview:null,sequence:null,folded:!1,crease:0,seek:null},r={...s,marks:t,leaf:i,get browsing(){return r.active&&jo(r.layout)},get paired(){return!!r.sequence},get index(){return r.paired?r.sequence.pages[r.selected]?.number||1:r.selected},enter(a,o,l=0,c=null){r.layout=jo(a)?a:"table",r.active=!0,r.lit=a==="glass",c&&(r.sequence=c),r.count=r.paired?r.sequence.rows.length:l,(r.paired||!r.selected)&&r.select(o),r.fan||(r.fanAt=r.index),r.ring||(r.ringAt=r.index)},select(a){if(!a)return;r.paired&&(a=r.sequence.pages[a].first),r.selected=a;let o=e.indexOf(a);if(o!==e.length-1||o<0){o>=0&&e.splice(o,1),e.push(a);for(let l=Math.max(0,o<0?e.length-1:o);l<e.length;l++)i(e[l]).order=l+1}r.close&&(r.close=a)},flip(){if(!r.selected)return;if(r.paired){r.sequence.pages[r.selected].side&&(r.folded=!r.folded);return}let a=i(r.selected);a.back=!a.back},clear(){r.close=r.held=r.hover=0,r.folded=!1;for(let a of t.values())a.dx=a.dy=0,a.back=!1},leave(){r.active=!1,r.lit=!1,r.preview=null,r.scrubbing=r.held=r.hover=r.close=0},reset(){t.clear(),e.length=0,Object.assign(r,s)},step(a){let o=!1,l=(u,d,p,g,x=1/0)=>{let m=p-u[d];if(m===0)return;let f=n?1:1-Math.exp(-a/g),w=n?m:Math.max(-x,Math.min(x,m*f));u[d]=Math.abs(m)<6e-4?p:u[d]+w,o=!0};if(l(r,"level",+r.active,r.active?135:210),l(r,"glass",+r.lit,120),l(r,"fan",+(r.active&&r.layout==="fan"),153),l(r,"ring",+(r.active&&r.layout==="ring"),153),l(r,"crease",+r.folded,142),r.seek&&(r.seek.phase+=Math.min(a,50)/440,r.seek.phase>=1&&(r.seek=null),o=!0),r.fan||r.ring){let u=r.scrubbing||r.sequence?.pages[r.selected]?.number||r.selected,d=r.sequence?.rows.length||r.count,p=Math.min(1,a/26),g=d?uh(u-r.ringAt,d):u-r.ringAt,x=r.layout==="ring"?g:u-r.fanAt;r.browsing&&!n&&Math.abs(x)>6?(r.seek={phase:0},r.fanAt=u,r.ringAt+=g,o=!0):(r.fan?l(r,"fanAt",u,r.scrubbing?36:116,p*1.14):r.fanAt=u,r.ring?l(r,"ringAt",r.ringAt+g,r.scrubbing?36:122,p*.88):r.ringAt+=g),l(r,"spread",r.aperture,90),l(r,"pitch",r.incline,90)}r.hover&&i(r.hover);let c=r.close||(r.preview!=null?r.selected:0),h=c&&[...t].some(([u,d])=>u!==c&&d.focus>.012);for(let[u,d]of t){l(d,"x",d.dx,u===r.held?23:110),l(d,"y",d.dy,u===r.held?23:110),l(d,"turn",+d.back,174);let p=r.browsing&&u===r.selected&&r.preview!=null,g=h?0:p?r.preview:+(r.close===u);l(d,"focus",g,p?32:c!==u&&c?49:108),l(d,"lift",u===r.held?1:u===(r.held||r.hover)&&!r.close?.68:u===r.selected?.19:0,96)}return o}};return r}var dh=[0,5,10,15,22,28,34,40];function vd(n,e,t=null){t&&(e=t.pages[e].first),n=ss(n/40)*40;let i=(c,h)=>Ze((n-c)/(h-c)),s=i(20.3,22.9)*(1-i(26.9,29.4)),r=i(26.9,29.4),a=i(27.5,29.5),o=i(30,32),l={sequence:t,paired:!!t,level:a,glass:i(28,30)*(1-i(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:o,focus:o}]]),hover:0};return{t:n,weights:[r,s,Math.max(0,1-s-r)],clock:n,expanded:i(15,18.55)*(1-i(34,36.98)),travel:Math.max(0,Math.min(n,26.9)-21.7)*1.47,shut:1-i(11.25,14.55)+i(37,39.02),dark:1-i(.14,2.25)+i(39.15,40),macro:1-i(4.55,9.95),shadow:i(9.7,10.7)*(1-i(12,13.85)),rx:.18*Math.sin(n*.63)*(1-i(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-i(20.3,21.98)),panX:0,panY:0,zoom:1,desk:l,anchor:n>=34?e:0}}function el(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var yd=["case","seam","reverse",...hh,"show",...Qn],Md={read:"reading",studio:"studio",spine:"binding",orbit:"flight",shot:"frames",plan:"flatplan"},fh={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",shot:"\u041A\u0430\u0434\u0440\u044B",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},_d={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",shot:"shot",gallery:"plan",plan:"plan",contents:"read",toc:"read",...Object.fromEntries(Object.entries(Md).map(([n,e])=>[e,n]))},Xa=[[1,"\u0422\u0438\u0442\u0443\u043B"],[2,"\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435"],[3,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435"],[5,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430"],[7,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"],[9,"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0444\u043E\u0440\u043C\u044B"],[11,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D"],[13,"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C"],[21,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430"],[30,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B"],[41,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"],[49,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"],[59,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435"],[60,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435"],[61,"\u041F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0441\u0442\u044C"],[67,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432"],[77,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0442\u0435\u043A\u0441\u0442"],[89,"\u0423\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"],[99,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0437\u043D\u0430\u043A\u0438"],[110,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435"],[111,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B"],[114,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433"],[117,"\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438"],[121,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439"]];function tl(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function hr(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:tl(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function nl({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:a=!1,angle:o="spread"},l=125,c=!1){let h="#"+Md[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");if(n==="shot")return h+"/"+(i+1);let u=i>=0&&i<8&&i!==1?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+u+(e===114?"":(u?"&":"?")+"page="+e);if(n==="orbit"&&yd.includes(o))return h+"/"+e+u+(u?"&":"?")+"view="+o;if(n==="read"){if(t)return h+"/"+e;let p=tl(e,l,c);return p.length===1?e===1?h:h+"/spread/"+e:h+"/"+p.join("-")}let d=n==="studio"&&a?(u?"&":"?")+"view=top":"";return h+"/"+e+u+d}function bd(n,e=125,t=!1){let[i,s=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[r,a,o]=i.split("/"),l=Object.hasOwn(_d,r)?_d[r]:"studio",c=new URLSearchParams(s),h=o||a||c.get("page")||"",u=(w,S,y)=>/^\d+$/.test(w)?Math.min(S,Math.max(1,Number(w))):Math.min(y,S),d=r==="contents"||r==="toc"?Math.min(e,2):u(h.split(/[-–]/)[0],e,["plan","read"].includes(l)?1:114),p=r==="spread"||a==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||c.get("view")==="spread",g=l==="read"?!p&&(!!h||r==="page"||r==="toc"||r==="contents"||t):t,x=l==="shot"?u(a,7,2)-1:u(c.get("light"),8,2)-1,m=["case","seam","macro","top"].includes(a)?a:"case",f=l==="orbit"&&yd.includes(c.get("view"))?c.get("view"):"spread";return{mode:l,angle:f,top:l==="studio"&&c.get("view")==="top",page:l==="spine"?u(c.get("page")||"",e,114):l==="shot"?Math.min(e,114):d,one:g,look:x,focus:m,individual:c.get("view")==="pages"}}function ph(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var qa=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function Sd(n,e,t){let{across:i,down:s}=ph(e,t,n.axis);return qa(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!qa(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function wd(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function Td(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function Ed(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Yt=n=>document.getElementById(n),Us=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function Ad({pages:n,fit:e,open:t,changed:i,close:s}){let r=Yt("thumbs"),a=Yt("gallery"),o=Yt("goto"),l=Yt("chapter"),c=0,h,u,d=!1,p=0,g=1,x,m=()=>!r.hidden;function f(C,L,b){let _=Us("a",b);return _.href=nl(C,u.total,u.split),_.setAttribute("aria-label",L),_.title=L,u.pdf&&(_.removeAttribute("href"),_.tabIndex=0,_.setAttribute("role","button")),_.onclick=P=>{!u.pdf&&(P.ctrlKey||P.metaKey||P.shiftKey||P.altKey)||(P.preventDefault(),g=C.page,i(g,d),t(C))},u.pdf&&(_.onkeydown=P=>{(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),_.click())}),_}function w(){let C=innerWidth<610,L=innerWidth-2*parseFloat(getComputedStyle(r).paddingLeft),b=C?d?4:2:Math.max(2,Math.floor((L+14)/(d?121:195))),_=Math.max(d?2:1,Math.min(d?20:12,Math.floor(L/(d?72:112)))),P=Math.min(_,Math.max(d?2:1,b-p*(d?2:1)));a.style.setProperty("--cols",P),Yt("fpMinus").disabled=p<=-2||P>=_,Yt("fpPlus").disabled=P<=(d?2:1)}function S(C,L=!0){g=Math.max(1,Math.min(u.total,Math.round(C)||1)),o.value=g;for(let _ of a.querySelectorAll(".current"))_.classList.remove("current");let b=Yt("leaf-"+g)?.closest(".fp-tile");if(b&&(b.classList.add("current"),L)){let _=b.getBoundingClientRect(),P=Yt("fpHead").getBoundingClientRect().height;r.scrollTop+=_.top-(r.clientHeight+P-_.height)/2}u.pdf||(l.value=String(Xa.filter(([_])=>_<=g).at(-1)[0]))}function y(C){h?.disconnect();let L=++c,{total:b,pdf:_,split:P}=u,G=hr(b,d,P),$=[],ee=!1;async function re(){if(!ee){for(ee=!0;L===c&&$.length;){let he=$.shift(),X=Number(he.dataset.p);if(he.isConnected)try{let{ix:me,pair:de,right:Se}=u.sourceLayer(P,X),{canvas:Re}=await _.render(me,de?620:440,{previewOnly:!0});L===c&&he.replaceWith(e(Re,de,Se,304)),Re.width=Re.height=1}catch{he.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+X}}ee=!1}}_&&(h=new IntersectionObserver(he=>{for(let X of he)X.isIntersecting&&(h.unobserve(X.target),$.push(X.target));re()},{root:r,rootMargin:"180px"})),a.replaceChildren(),a.classList.toggle("leaves",d),Yt("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Yt("fpCount").textContent=b+" \u0441\u0442\u0440.";for(let he of[Yt("fpPages"),Yt("fpPairs")]){let X=d===(he.id==="fpPages");he.classList.toggle("on",X),he.setAttribute("aria-pressed",X)}let te=document.createDocumentFragment();for(let he of G){let X=he[0],me=he.length===1,de=X===1||!!P?.rows,Se=Us("article","fp-tile"),Re=f({mode:"read",page:X,one:d},me?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+X:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+he.join("\u2013"),"fp-image"),Qe=Us("div","fp-line");!d&&me&&de&&Re.append(Us("span","fp-empty"));for(let nt of he){let ne=Us("span","fp-leaf");ne.id="leaf-"+nt;let se=Us("img","");se.src=_?"icon.svg":n[nt-1].replace("pages/","small/"),se.alt="",se.dataset.p=nt,se.loading="lazy",se.decoding="async",ne.append(se),Re.append(ne),_&&h.observe(se);let De=f({mode:"read",page:nt,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+nt,"fp-page");De.textContent=nt,Qe.append(De)}!d&&me&&!de&&Re.append(Us("span","fp-empty"));let tt=f({mode:"studio",page:X},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+he.join("\u2013"),"fp-3d");tt.textContent="3D",Qe.insertBefore(tt,Qe.children[1]||null),me&&!d&&de&&Qe.prepend(tt),Se.append(Re,Qe),te.append(Se)}a.append(te),w(),r.scrollTop=0,S(g,C)}function E(C){S(C),i(g,d)}function A(C){C!==d&&(d=C,p=0,y(!0),i(g,d))}Yt("fpPairs").onclick=()=>A(!1),Yt("fpPages").onclick=()=>A(!0),Yt("fpMinus").onclick=()=>{p--,w(),S(g)},Yt("fpPlus").onclick=()=>{p++,w(),S(g)},Yt("jump").onclick=()=>t({mode:"read",page:Math.min(u.total,Math.max(1,Math.round(+o.value)||1)),one:!0}),o.onkeydown=C=>{C.key==="Enter"&&(C.preventDefault(),Yt("jump").click())},o.oninput=()=>{if(+o.value>0&&+o.value<=u.total){let C=o.value;E(+C),o.value=C}},l.onchange=()=>E(+l.value),Yt("closethumbs").onclick=s;for(let[C,L]of Xa){let b=Us("option","",C+"   \xB7   "+L);b.value=C,l.append(b)}return window.addEventListener("resize",()=>{m()&&w()}),{active:m,show(C,L=!1){m()||(x=document.activeElement),u=C,g=C.page,d=C.individual,p=0,l.hidden=!!C.pdf,o.max=C.total,r.hidden=!1,Yt("hud").inert=!0,Yt("scene").inert=!0,y(C.center),L?(o.focus(),o.select()):Yt("closethumbs").focus({preventScroll:!0})},hide(){m()&&(c++,h?.disconnect(),r.hidden=!0,a.replaceChildren(),Yt("hud").inert=!1,Yt("scene").inert=!1,x?.isConnected&&x.focus?.({preventScroll:!0}))},get page(){return g},get individual(){return d}}}var ef=0,$h=1,tf=2;var Mo=1,nf=2,Wi=3,Li=0,Rn=1,fn=2,ms=0,gr=1,Kh=2,jh=3,Qh=4,sf=5,Gs=100,rf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,df=203,Tl=204,El=205,ff=206,pf=207,mf=208,gf=209,xf=210,vf=211,_f=212,yf=213,Mf=214,Jl=0,$l=1,Kl=2,xr=3,jl=4,Ql=5,ec=6,tc=7,eu=0,bf=1,Sf=2,gs=0,wf=1,Tf=2,Ef=3,Af=4,Cf=5,Rf=6,Pf=7;var tu=300,Sr=301,wr=302,nc=303,ic=304,bo=306,us=1e3,Hs=1001,ia=1002,ei=1003,If=1004;var So=1005;var Xn=1006,sc=1007;var Xi=1008;var Ui=1009,nu=1010,iu=1011,fa=1012,rc=1013,Zs=1014,qi=1015,pa=1016,ac=1017,oc=1018,ma=1020,su=35902,ru=35899,au=1021,ou=1022,ni=1023,sa=1026,ga=1027,lu=1028,lc=1029,cu=1030,cc=1031;var hc=1033,wo=33776,To=33777,Eo=33778,Ao=33779,uc=35840,dc=35841,fc=35842,pc=35843,mc=36196,gc=37492,xc=37496,vc=37808,_c=37809,yc=37810,Mc=37811,bc=37812,Sc=37813,wc=37814,Tc=37815,Ec=37816,Ac=37817,Cc=37818,Rc=37819,Pc=37820,Ic=37821,Dc=36492,Lc=36494,Uc=36495,Fc=36283,Nc=36284,Oc=36285,Bc=36286;var eo=2300,Al=2301,wl=2302,Vh=2400,Hh=2401,Gh=2402;var Df=3200,Lf=3201;var hu=0,Uf=1,xs="",on="srgb",vr="srgb-linear",to="linear",Ft="srgb";var mr=7680;var Wh=519,Ff=512,Nf=513,Of=514,uu=515,Bf=516,zf=517,kf=518,Vf=519,Xh=35044,Tr=35048;var du="300 es",Di=2e3,no=2001;var ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cd=1234567,ja=Math.PI/180,ra=180/Math.PI;function xa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function fu(n,e){return(n%e+e)%e}function Nm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Om(n,e,t){return n!==e?(t-n)/(e-n):0}function Qa(n,e,t){return(1-t)*n+t*e}function Bm(n,e,t,i){return Qa(n,e,1-Math.exp(-t*i))}function zm(n,e=1){return e-Math.abs(fu(n,e*2)-e)}function km(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gm(n,e){return n+Math.random()*(e-n)}function Wm(n){return n*(.5-Math.random())}function Xm(n){n!==void 0&&(Cd=n);let e=Cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qm(n){return n*ja}function Ym(n){return n*ra}function Zm(n){return(n&n-1)===0&&n!==0}function Jm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Km(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ta(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pu={DEG2RAD:ja,RAD2DEG:ra,generateUUID:xa,clamp:Mt,euclideanModulo:fu,mapLinear:Nm,inverseLerp:Om,lerp:Qa,damp:Bm,pingpong:zm,smoothstep:km,smootherstep:Vm,randInt:Hm,randFloat:Gm,randFloatSpread:Wm,seededRandom:Xm,degToRad:qm,radToDeg:Ym,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:$m,setQuaternionFromProperEuler:Km,normalize:Wn,denormalize:ta},dt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*x,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let E=Math.sqrt(S),A=Math.atan2(E,f*w);m=Math.sin(m*A)/E,o=Math.sin(o*A)/E}let y=o*w;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new W,Rd=new qn,ft=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],x=s[0],m=s[3],f=s[6],w=s[1],S=s[4],y=s[7],E=s[2],A=s[5],C=s[8];return r[0]=a*x+o*w+l*E,r[3]=a*m+o*S+l*A,r[6]=a*f+o*y+l*C,r[1]=c*x+h*w+u*E,r[4]=c*m+h*S+u*A,r[7]=c*f+h*y+u*C,r[2]=d*x+p*w+g*E,r[5]=d*m+p*S+g*A,r[8]=d*f+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(gh.makeScale(e,t)),this}rotate(e){return this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new ft;function mu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hf(){let n=io("canvas");return n.style.display="block",n}var Pd={};function aa(n){n in Pd||(Pd[n]=!0,console.warn(n))}function Gf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Id=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jm(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xs?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return aa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return aa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:e,whitePoint:i,transfer:to,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Id,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var Pt=jm();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gr,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=io("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=xa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xh(s[a].image)):r.push(xh(s[a]))}else r=xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var eg=0,vh=new W,Zt=class n extends ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hs,s=Hs,r=Xn,a=Xi,o=ni,l=Ui,c=n.DEFAULT_ANISOTROPY,h=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=xa(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case Hs:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case Hs:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=tu;Zt.DEFAULT_ANISOTROPY=1;var Nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(p+1)/2,E=(f+1)/2,A=(h+d)/4,C=(u+x)/4,L=(g+m)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=C/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=L/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=C/r,s=L/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-x)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Zt(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},so=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),sl.subVectors(this.max,Ya),Wr.subVectors(e.a,Ya),Xr.subVectors(e.b,Ya),qr.subVectors(e.c,Ya),Fs.subVectors(Xr,Wr),Ns.subVectors(qr,Xr),ur.subVectors(Wr,qr);let t=[0,-Fs.z,Fs.y,0,-Ns.z,Ns.y,0,-ur.z,ur.y,Fs.z,0,-Fs.x,Ns.z,0,-Ns.x,ur.z,0,-ur.x,-Fs.y,Fs.x,0,-Ns.y,Ns.x,0,-ur.y,ur.x,0];return!_h(t,Wr,Xr,qr,sl)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,Wr,Xr,qr,sl))?!1:(rl.crossVectors(Fs,Ns),t=[rl.x,rl.y,rl.z],_h(t,Wr,Xr,qr,sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new W,new W,new W,new W,new W,new W,new W,new W],Ri=new W,il=new Ws,Wr=new W,Xr=new W,qr=new W,Fs=new W,Ns=new W,ur=new W,Ya=new W,sl=new W,rl=new W,dr=new W;function _h(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){dr.fromArray(n,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=i.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tg=new Ws,Za=new W,yh=new W,_r=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(yh)),this.expandByPoint(Za.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},as=new W,Mh=new W,al=new W,Os=new W,bh=new W,ol=new W,Sh=new W,la=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mh.copy(e).add(t).multiplyScalar(.5),al.copy(t).sub(e).normalize(),Os.copy(this.origin).sub(Mh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(al),o=Os.dot(this.direction),l=-Os.dot(al),c=Os.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mh).addScaledVector(al,d),p}intersectSphere(e,t){as.subVectors(e.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,i,s,r){bh.subVectors(t,e),ol.subVectors(i,e),Sh.crossVectors(bh,ol);let a=this.direction.dot(Sh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Os.subVectors(this.origin,e);let l=o*this.direction.dot(ol.crossVectors(Os,ol));if(l<0)return null;let c=o*this.direction.dot(bh.cross(Os));if(c<0||l+c>a)return null;let h=-o*Os.dot(Sh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,ig)}lookAt(e,t,i){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Bs.crossVectors(i,di),Bs.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Bs.crossVectors(i,di)),Bs.normalize(),ll.crossVectors(di,Bs),s[0]=Bs.x,s[4]=ll.x,s[8]=di.x,s[1]=Bs.y,s[5]=ll.y,s[9]=di.y,s[2]=Bs.z,s[6]=ll.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],f=i[14],w=i[3],S=i[7],y=i[11],E=i[15],A=s[0],C=s[4],L=s[8],b=s[12],_=s[1],P=s[5],G=s[9],$=s[13],ee=s[2],re=s[6],te=s[10],he=s[14],X=s[3],me=s[7],de=s[11],Se=s[15];return r[0]=a*A+o*_+l*ee+c*X,r[4]=a*C+o*P+l*re+c*me,r[8]=a*L+o*G+l*te+c*de,r[12]=a*b+o*$+l*he+c*Se,r[1]=h*A+u*_+d*ee+p*X,r[5]=h*C+u*P+d*re+p*me,r[9]=h*L+u*G+d*te+p*de,r[13]=h*b+u*$+d*he+p*Se,r[2]=g*A+x*_+m*ee+f*X,r[6]=g*C+x*P+m*re+f*me,r[10]=g*L+x*G+m*te+f*de,r[14]=g*b+x*$+m*he+f*Se,r[3]=w*A+S*_+y*ee+E*X,r[7]=w*C+S*P+y*re+E*me,r[11]=w*L+S*G+y*te+E*de,r[15]=w*b+S*$+y*he+E*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],w=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,y=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,E=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=t*w+i*S+s*y+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=w*C,e[1]=(x*d*r-u*m*r-x*s*p+i*m*p+u*s*f-i*d*f)*C,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*f+i*l*f)*C,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*C,e[4]=S*C,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*C,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*C,e[8]=y*C,e[9]=(g*u*r-h*x*r-g*i*p+t*x*p+h*i*f-t*u*f)*C,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*f+t*o*f)*C,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*C,e[12]=E*C,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*m+t*u*m)*C,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,w=l*c,S=l*h,y=l*u,E=i.x,A=i.y,C=i.z;return s[0]=(1-(x+f))*E,s[1]=(p+y)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(d+f))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*C,s[9]=(m-w)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),o=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pi.copy(this);let c=1/r,h=1/a,u=1/o;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,t.setFromRotationMatrix(Pi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Di,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Di)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===no)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Di,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Di)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===no)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yr=new W,Pi=new Ct,ng=new W(0,0,0),ig=new W(1,1,1),Bs=new W,ll=new W,di=new W,Ld=new Ct,Ud=new qn,ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ud.setFromEuler(this),this.setFromQuaternion(Ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sg=0,Fd=new W,Zr=new qn,os=new Ct,cl=new W,Ja=new W,rg=new W,ag=new qn,Nd=new W(1,0,0),Od=new W(0,1,0),Bd=new W(0,0,1),zd={type:"added"},og={type:"removed"},Jr={type:"childadded",child:null},wh={type:"childremoved",child:null},An=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new ti,i=new qn,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ft}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Od,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Fd.copy(e).applyQuaternion(this.quaternion),this.position.add(Fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Od,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cl.copy(e):cl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Ja,cl,this.up):os.lookAt(cl,Ja,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(os),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(og),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};An.DEFAULT_UP=new W(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new W,ls=new W,Th=new W,cs=new W,$r=new W,Kr=new W,kd=new W,Eh=new W,Ah=new W,Ch=new W,Rh=new Nt,Ph=new Nt,Ih=new Nt,Vs=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ii.subVectors(s,t),ls.subVectors(i,t),Th.subVectors(e,t);let a=Ii.dot(Ii),o=Ii.dot(ls),l=Ii.dot(Th),c=ls.dot(ls),h=ls.dot(Th),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Rh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,i),Ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(e,t,i,s){return Ii.subVectors(i,t),ls.subVectors(e,t),Ii.cross(ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ii.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;$r.subVectors(s,i),Kr.subVectors(r,i),Eh.subVectors(e,i);let l=$r.dot(Eh),c=Kr.dot(Eh);if(l<=0&&c<=0)return t.copy(i);Ah.subVectors(e,s);let h=$r.dot(Ah),u=Kr.dot(Ah);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector($r,a);Ch.subVectors(e,r);let p=$r.dot(Ch),g=Kr.dot(Ch);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Kr,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return kd.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(kd,o);let f=1/(m+x+d);return a=x*f,o=d*f,t.copy(i).addScaledVector($r,a).addScaledVector(Kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Pt.workingColorSpace){if(e=fu(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Dh(a,r,e+1/3),this.g=Dh(a,r,e),this.b=Dh(a,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Pt.workingToColorSpace(Nn.copy(this),e),Math.round(Mt(Nn.r*255,0,255))*65536+Math.round(Mt(Nn.g*255,0,255))*256+Math.round(Mt(Nn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=on){Pt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,s=Nn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(hl);let i=Qa(zs.h,hl.h,t),s=Qa(zs.s,hl.s,t),r=Qa(zs.l,hl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new at;at.NAMES=Wf;var lg=0,fs=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=xa(),this.name="",this.type="Material",this.blending=gr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=El,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mr,this.stencilZFail=mr,this.stencilZPass=mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tl&&(i.blendSrc=this.blendSrc),this.blendDst!==El&&(i.blendDst=this.blendDst),this.blendEquation!==Gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ro=class extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new W,ul=new dt,cg=0,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xh,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ta(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ta(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ta(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ta(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ta(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Wn(t,this.array),i=Wn(i,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xh&&(e.usage=this.usage),e}};var ao=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var oo=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bn=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},hg=0,bi=new Ct,Lh=new An,jr=new W,fi=new Ws,$a=new Ws,Mn=new W,Yn=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?oo:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(fi.min,$a.min),fi.expandByPoint(Mn),Mn.addVectors(fi.max,$a.max),fi.expandByPoint(Mn)):(fi.expandByPoint($a.min),fi.expandByPoint($a.max))}fi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mn.fromBufferAttribute(o,c),l&&(jr.fromBufferAttribute(e,c),Mn.add(jr)),s=Math.max(s,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new W,l[L]=new W;let c=new W,h=new W,u=new W,d=new dt,p=new dt,g=new dt,x=new W,m=new W;function f(L,b,_){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),o[L].add(x),o[b].add(x),o[_].add(x),l[L].add(m),l[b].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,b=w.length;L<b;++L){let _=w[L],P=_.start,G=_.count;for(let $=P,ee=P+G;$<ee;$+=3)f(e.getX($+0),e.getX($+1),e.getX($+2))}let S=new W,y=new W,E=new W,A=new W;function C(L){E.fromBufferAttribute(s,L),A.copy(E);let b=o[L];S.copy(b),S.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(A,b);let P=y.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,P)}for(let L=0,b=w.length;L<b;++L){let _=w[L],P=_.start,G=_.count;for(let $=P,ee=P+G;$<ee;$+=3)C(e.getX($+0)),C(e.getX($+1)),C(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new $t(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vd=new Ct,fr=new la,dl=new _r,Hd=new W,fl=new W,pl=new W,ml=new W,Uh=new W,gl=new W,Gd=new W,xl=new W,en=class extends An{constructor(e=new Yn,t=new ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Uh.fromBufferAttribute(u,e),a?gl.addScaledVector(Uh,h):gl.addScaledVector(Uh.sub(t),h))}t.add(gl)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(dl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(dl,Hd)===null||fr.origin.distanceToSquared(Hd)>(e.far-e.near)**2))&&(Vd.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Vd),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,E=S;y<E;y+=3){let A=o.getX(y),C=o.getX(y+1),L=o.getX(y+2);s=vl(this,f,e,i,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=vl(this,a,e,i,c,h,u,w,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,E=S;y<E;y+=3){let A=y,C=y+1,L=y+2;s=vl(this,f,e,i,c,h,u,A,C,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let w=m,S=m+1,y=m+2;s=vl(this,a,e,i,c,h,u,w,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ug(n,e,t,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;xl.copy(o),xl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xl);return c<t.near||c>t.far?null:{distance:c,point:xl.clone(),object:n}}function vl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,fl),n.getVertexPosition(l,pl),n.getVertexPosition(c,ml);let h=ug(n,e,t,i,fl,pl,ml,Gd);if(h){let u=new W;Vs.getBarycoord(Gd,fl,pl,ml,u),s&&(h.uv=Vs.getInterpolatedAttribute(s,o,l,c,u,new dt)),r&&(h.uv1=Vs.getInterpolatedAttribute(r,o,l,c,u,new dt)),a&&(h.normal=Vs.getInterpolatedAttribute(a,o,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Vs.getNormal(fl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var Xs=class n extends Yn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new bn(c,3)),this.setAttribute("normal",new bn(h,3)),this.setAttribute("uv",new bn(u,2));function g(x,m,f,w,S,y,E,A,C,L,b){let _=y/C,P=E/L,G=y/2,$=E/2,ee=A/2,re=C+1,te=L+1,he=0,X=0,me=new W;for(let de=0;de<te;de++){let Se=de*P-$;for(let Re=0;Re<re;Re++){let Qe=Re*_-G;me[x]=Qe*w,me[m]=Se*S,me[f]=ee,c.push(me.x,me.y,me.z),me[x]=0,me[m]=0,me[f]=A>0?1:-1,h.push(me.x,me.y,me.z),u.push(Re/C),u.push(1-de/L),he+=1}}for(let de=0;de<L;de++)for(let Se=0;Se<C;Se++){let Re=d+Se+re*de,Qe=d+Se+re*(de+1),tt=d+(Se+1)+re*(de+1),nt=d+(Se+1)+re*de;l.push(Re,Qe,nt),l.push(Qe,tt,nt),X+=6}o.addGroup(p,X,b),p+=X,d+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=Er(n[t]);for(let s in i)e[s]=i[s]}return e}function dg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Xf={clone:Er,merge:Bn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},lo=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new W,Wd=new dt,Xd=new dt,On=class extends lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ja*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=-90,ea=1,Il=class extends An{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Qr,ea,e,t);s.layers=this.layers,this.add(s);let r=new On(Qr,ea,e,t);r.layers=this.layers,this.add(r);let a=new On(Qr,ea,e,t);a.layers=this.layers,this.add(a);let o=new On(Qr,ea,e,t);o.layers=this.layers,this.add(o);let l=new On(Qr,ea,e,t);l.layers=this.layers,this.add(l);let c=new On(Qr,ea,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===no)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},co=class extends Zt{constructor(e=[],t=Sr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dl=class extends Gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new co(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:ms});r.uniforms.tEquirect.value=t;let a=new en(s,r),o=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Xn),new Il(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Si=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},mg={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ho=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var uo=class extends Zt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=ei,h=ei,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fh=new W,gg=new W,xg=new ft,Hi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fh.subVectors(i,t).cross(gg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||xg.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pr=new _r,vg=new dt(.5,.5),_l=new W,ua=class{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,a=new Hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],w=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,p-h,f-g,E-w).normalize(),s[1].setComponents(c+a,p+h,f+g,E+w).normalize(),s[2].setComponents(c+o,p+u,f+x,E+S).normalize(),s[3].setComponents(c-o,p-u,f-x,E-S).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,p-d,f-m,E-y).normalize();else if(s[4].setComponents(c-l,p-d,f-m,E-y).normalize(),t===Di)s[5].setComponents(c+l,p+d,f+m,E+y).normalize();else if(t===no)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=vg.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(_l.x=s.normal.x>0?e.max.x:e.min.x,_l.y=s.normal.y>0?e.max.y:e.min.y,_l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var da=class extends fs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ll=new W,Ul=new W,qd=new Ct,Ka=new la,yl=new _r,Nh=new W,Yd=new W,Fl=class extends An{constructor(e=new Yn,t=new da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ll.fromBufferAttribute(t,s-1),Ul.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ll.distanceTo(Ul);e.setAttribute("lineDistance",new bn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;qd.copy(s).invert(),Ka.copy(e.ray).applyMatrix4(qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),w=h.getX(x+1),S=Ml(this,e,Ka,l,f,w,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Ml(this,e,Ka,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let f=Ml(this,e,Ka,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Ml(this,e,Ka,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ml(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),Ul.fromBufferAttribute(o,r),t.distanceSqToSegment(Ll,Ul,Nh,Yd)>i)return;Nh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nh);if(!(c<e.near||c>e.far))return{distance:c,point:Yd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Zd=new W,Jd=new W,fo=class extends Fl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Zd.fromBufferAttribute(t,s),Jd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Zd.distanceTo(Jd);e.setAttribute("lineDistance",new bn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ps=class extends Zt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},po=class extends Zt{constructor(e,t,i=Zs,s,r,a,o=ei,l=ei,c,h=sa,u=1){if(h!==sa&&h!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},mo=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new dt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,s=[],r=[],a=[],o=new W,l=new Ct;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function xu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var bl=new W,Oh=new xu,Bh=new xu,zh=new xu,yr=class extends Nl{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(bl.subVectors(s[0],s[1]).add(s[0]),c=bl);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Oh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Bh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),zh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Oh.calc(l),Bh.calc(l),zh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var wi=class n extends Yn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let w=f*d-a;for(let S=0;S<c;S++){let y=S*u-r;g.push(y,-w,0),x.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let S=w+c*f,y=w+c*(f+1),E=w+1+c*(f+1),A=w+1+c*f;p.push(S,y,A),p.push(y,E,A)}this.setIndex(p),this.setAttribute("position",new bn(g,3)),this.setAttribute("normal",new bn(x,3)),this.setAttribute("uv",new bn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ti=class extends fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ol=class extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _g(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends Mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hh:r=e,o=2*t-i;break;case Gh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hh:a=e,l=2*i-t;break;case Gh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,w=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let E=0;E!==o;++E)r[E]=f*a[h+E]+w*a[c+E]+S*a[l+E]+y*a[u+E];return r}},kl=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vl=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sl(t,this.TimeBufferType),this.values=Sl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sl(e.times,Array),values:Sl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case Al:t=this.InterpolantFactoryMethodLinear;break;case wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&_g(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Al;var qs=class extends pi{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=eo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Hl.prototype.ValueTypeName="color";var Gl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Gl.prototype.ValueTypeName="number";var Wl=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends pi{constructor(e,t,i){super(e,t,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=eo;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends pi{constructor(e,t,i,s){super(e,t,i,s)}};Xl.prototype.ValueTypeName="vector";var ql=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qf=new ql,Yl=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends An{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vo=class extends xo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kh=new Ct,$d=new W,Kd=new W,qh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ua,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),kh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var _o=class extends lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends qh{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zl=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vu="\\[\\]\\.:\\/",yg=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",Mg="[^"+vu.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",_u),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),Eg=new RegExp("^"+bg+Sg+wg+Tg+"$"),Ag=["material","materials","bones","map"],Zh=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ag.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Zh;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var jd=new Ct,yo=class{constructor(e,t,i=0,s=1/0){this.ray=new la(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,i=[]){return Jh(e,this,i,t),i.sort(Qd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Jh(e[s],this,i,t);return i.sort(Qd),i}};function Qd(n,e){return n.distance-e.distance}function Jh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Jh(r[a],e,t,!0)}}function yu(n,e,t,i){let s=Cg(i);switch(t){case au:return n*e;case lu:return n*e/s.components*s.byteLength;case lc:return n*e/s.components*s.byteLength;case cu:return n*e*2/s.components*s.byteLength;case cc:return n*e*2/s.components*s.byteLength;case ou:return n*e*3/s.components*s.byteLength;case ni:return n*e*4/s.components*s.byteLength;case hc:return n*e*4/s.components*s.byteLength;case wo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case pc:return Math.max(n,16)*Math.max(e,8)/4;case uc:case fc:return Math.max(n,8)*Math.max(e,8)/2;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Lc:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cg(n){switch(n){case Ui:case nu:return{byteLength:1,components:1};case fa:case iu:case pa:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case Zs:case rc:case qi:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pg(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dg=`#ifdef USE_ALPHAHASH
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
#endif`,Lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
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
#endif`,Bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,P0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Bx=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Kx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,sv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Ig,alphahash_pars_fragment:Dg,alphamap_fragment:Lg,alphamap_pars_fragment:Ug,alphatest_fragment:Fg,alphatest_pars_fragment:Ng,aomap_fragment:Og,aomap_pars_fragment:Bg,batching_pars_vertex:zg,batching_vertex:kg,begin_vertex:Vg,beginnormal_vertex:Hg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:Zg,clipping_planes_vertex:Jg,color_fragment:$g,color_pars_fragment:Kg,color_pars_vertex:jg,color_vertex:Qg,common:e0,cube_uv_reflection_fragment:t0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:_0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:A0,lights_physical_fragment:C0,lights_physical_pars_fragment:R0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:D0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:F0,logdepthbuf_vertex:N0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:z0,map_particle_pars_fragment:k0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:$0,normal_pars_vertex:K0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ax,project_vertex:ox,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:fx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:vx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:Mx,tonemapping_fragment:bx,tonemapping_pars_fragment:Sx,transmission_fragment:wx,transmission_pars_fragment:Tx,uv_pars_fragment:Ex,uv_pars_vertex:Ax,uv_vertex:Cx,worldpos_vertex:Rx,background_vert:Px,background_frag:Ix,backgroundCube_vert:Dx,backgroundCube_frag:Lx,cube_vert:Ux,cube_frag:Fx,depth_vert:Nx,depth_frag:Ox,distanceRGBA_vert:Bx,distanceRGBA_frag:zx,equirect_vert:kx,equirect_frag:Vx,linedashed_vert:Hx,linedashed_frag:Gx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:qx,meshlambert_frag:Yx,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:$x,meshnormal_frag:Kx,meshphong_vert:jx,meshphong_frag:Qx,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:sv,points_frag:rv,shadow_vert:av,shadow_frag:ov,sprite_vert:lv,sprite_frag:cv},Ie={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Yi={basic:{uniforms:Bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new at(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Bn([Ie.points,Ie.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Bn([Ie.common,Ie.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Bn([Ie.sprite,Ie.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Bn([Ie.lights,Ie.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Yi.physical={uniforms:Bn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var zc={r:0,b:0,g:0},Ar=new ti,hv=new Ct;function uv(n,e,t,i,s,r,a){let o=new at(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1,E=g(S);E===null?f(o,l):E&&E.isColor&&(f(E,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===bo)?(h===void 0&&(h=new en(new Xs(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Er(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ar.copy(y.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(Ar)),h.material.toneMapped=Pt.getTransfer(E.colorSpace)!==Ft,(u!==E||d!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new en(new wi(2,2),new Cn({name:"BackgroundMaterial",uniforms:Er(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(E.colorSpace)!==Ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,y){S.getRGB(zc,gu(n)),i.buffers.color.setClear(zc.r,zc.g,zc.b,y,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:x,addToRenderList:m,dispose:w}}function dv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(_,P,G,$,ee){let re=!1,te=u($,G,P);r!==te&&(r=te,c(r.object)),re=p(_,$,G,ee),re&&g(_,$,G,ee),ee!==null&&e.update(ee,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,y(_,P,G,$),ee!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,P,G){let $=G.wireframe===!0,ee=i[_.id];ee===void 0&&(ee={},i[_.id]=ee);let re=ee[P.id];re===void 0&&(re={},ee[P.id]=re);let te=re[$];return te===void 0&&(te=d(l()),re[$]=te),te}function d(_){let P=[],G=[],$=[];for(let ee=0;ee<t;ee++)P[ee]=0,G[ee]=0,$[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:$,object:_,attributes:{},index:null}}function p(_,P,G,$){let ee=r.attributes,re=P.attributes,te=0,he=G.getAttributes();for(let X in he)if(he[X].location>=0){let de=ee[X],Se=re[X];if(Se===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(Se=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(Se=_.instanceColor)),de===void 0||de.attribute!==Se||Se&&de.data!==Se.data)return!0;te++}return r.attributesNum!==te||r.index!==$}function g(_,P,G,$){let ee={},re=P.attributes,te=0,he=G.getAttributes();for(let X in he)if(he[X].location>=0){let de=re[X];de===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(de=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(de=_.instanceColor));let Se={};Se.attribute=de,de&&de.data&&(Se.data=de.data),ee[X]=Se,te++}r.attributes=ee,r.attributesNum=te,r.index=$}function x(){let _=r.newAttributes;for(let P=0,G=_.length;P<G;P++)_[P]=0}function m(_){f(_,0)}function f(_,P){let G=r.newAttributes,$=r.enabledAttributes,ee=r.attributeDivisors;G[_]=1,$[_]===0&&(n.enableVertexAttribArray(_),$[_]=1),ee[_]!==P&&(n.vertexAttribDivisor(_,P),ee[_]=P)}function w(){let _=r.newAttributes,P=r.enabledAttributes;for(let G=0,$=P.length;G<$;G++)P[G]!==_[G]&&(n.disableVertexAttribArray(G),P[G]=0)}function S(_,P,G,$,ee,re,te){te===!0?n.vertexAttribIPointer(_,P,G,ee,re):n.vertexAttribPointer(_,P,G,$,ee,re)}function y(_,P,G,$){x();let ee=$.attributes,re=G.getAttributes(),te=P.defaultAttributeValues;for(let he in re){let X=re[he];if(X.location>=0){let me=ee[he];if(me===void 0&&(he==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),he==="instanceColor"&&_.instanceColor&&(me=_.instanceColor)),me!==void 0){let de=me.normalized,Se=me.itemSize,Re=e.get(me);if(Re===void 0)continue;let Qe=Re.buffer,tt=Re.type,nt=Re.bytesPerElement,ne=tt===n.INT||tt===n.UNSIGNED_INT||me.gpuType===rc;if(me.isInterleavedBufferAttribute){let se=me.data,De=se.stride,$e=me.offset;if(se.isInstancedInterleavedBuffer){for(let Ve=0;Ve<X.locationSize;Ve++)f(X.location+Ve,se.meshPerAttribute);_.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ve=0;Ve<X.locationSize;Ve++)m(X.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let Ve=0;Ve<X.locationSize;Ve++)S(X.location+Ve,Se/X.locationSize,tt,de,De*nt,($e+Se/X.locationSize*Ve)*nt,ne)}else{if(me.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)f(X.location+se,me.meshPerAttribute);_.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let se=0;se<X.locationSize;se++)m(X.location+se);n.bindBuffer(n.ARRAY_BUFFER,Qe);for(let se=0;se<X.locationSize;se++)S(X.location+se,Se/X.locationSize,tt,de,Se*nt,Se/X.locationSize*se*nt,ne)}}else if(te!==void 0){let de=te[he];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(X.location,de);break;case 3:n.vertexAttrib3fv(X.location,de);break;case 4:n.vertexAttrib4fv(X.location,de);break;default:n.vertexAttrib1fv(X.location,de)}}}}w()}function E(){L();for(let _ in i){let P=i[_];for(let G in P){let $=P[G];for(let ee in $)h($[ee].object),delete $[ee];delete P[G]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let P=i[_.id];for(let G in P){let $=P[G];for(let ee in $)h($[ee].object),delete $[ee];delete P[G]}delete i[_.id]}function C(_){for(let P in i){let G=i[P];if(G[_.id]===void 0)continue;let $=G[_.id];for(let ee in $)h($[ee].object),delete $[ee];delete G[_.id]}}function L(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function fv(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==ni&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let L=C===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ui&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qi&&!L)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:E,maxSamples:A}}function mv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Hi,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,S=w*4,y=f.clippingState||null;l.value=y,y=h(g,d,S,p);for(let E=0;E!==S;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function gv(n){let e=new WeakMap;function t(a,o){return o===nc?a.mapping=Sr:o===ic&&(a.mapping=wr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nc||o===ic)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Dl(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var _a=4,Yf=[.125,.215,.35,.446,.526,.582],Pr=20,Mu=new _o,Zf=new at,bu=null,Su=0,wu=0,Tu=!1,Rr=(1+Math.sqrt(5))/2,va=1/Rr,Jf=[new W(-Rr,va,0),new W(Rr,va,0),new W(-va,0,Rr),new W(va,0,Rr),new W(0,Rr,-va),new W(0,Rr,va),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],xv=new W,Hc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=xv}=r;bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,Su,wu),this._renderer.xr.enabled=Tu,e.scissorTest=!1,kc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:pa,format:ni,colorSpace:vr,depthBuffer:!1},s=$f(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vv(r)),this._blurMaterial=_v(r,e,t)}return s}_compileMaterial(e){let t=new en(this._lodPlanes[0],e);this._renderer.compile(t,Mu)}_sceneToCubeUV(e,t,i,s,r){let l=new On(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Zf),u.toneMapping=gs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ro({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new en(new Xs,x),f=!1,w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,f=!0):(x.color.copy(Zf),f=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let E=this._cubeSize;kc(s,y*E,S>2?E:0,E,E),u.setRenderTarget(s),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Sr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new en(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;kc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Mu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jf[(s-r-1)%Jf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new en(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Pr;m>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let f=[],w=0;for(let C=0;C<Pr;++C){let L=C/x,b=Math.exp(-L*L/2);f.push(b),C===0?w+=b:C<m&&(w+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;let y=this._sizeLods[s],E=3*y*(s>S-_a?s-S+_a:0),A=4*(this._cubeSize-y);kc(t,E,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Mu)}};function vv(n){let e=[],t=[],i=[],s=n,r=n-_a+1+Yf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-_a?l=Yf[a-n+_a-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,w=new Float32Array(x*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,L=A>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];w.set(b,x*g*A),S.set(d,m*g*A);let _=[A,A,A,A,A,A];y.set(_,f*g*A)}let E=new Yn;E.setAttribute("position",new $t(w,x)),E.setAttribute("uv",new $t(S,m)),E.setAttribute("faceIndex",new $t(y,f)),e.push(E),s>_a&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $f(n,e,t){let i=new Gi(n,e,t);return i.texture.mapping=bo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function kc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _v(n,e,t){let i=new Float32Array(Pr),s=new W(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Kf(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function jf(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function yv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===nc||l===ic,h=l===Sr||l===wr;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Hc(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Hc(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&aa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bv(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let w=p.array;x=p.version;for(let S=0,y=w.length;S<y;S+=3){let E=w[S+0],A=w[S+1],C=w[S+2];d.push(E,A,A,C,C,E)}}else if(g!==void 0){let w=g.array;x=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){let E=S+0,A=S+1,C=S+2;d.push(E,A,A,C,C,E)}}else return;let m=new(mu(d)?oo:ao)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Sv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*x[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Tv(n,e,t){let i=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*E*4*u),C=new so(A,y,E,u);C.type=qi,C.needsUpdate=!0;let L=S*4;for(let _=0;_<u;_++){let P=m[_],G=f[_],$=w[_],ee=y*E*4*_;for(let re=0;re<P.count;re++){let te=re*L;p===!0&&(s.fromBufferAttribute(P,re),A[ee+te+0]=s.x,A[ee+te+1]=s.y,A[ee+te+2]=s.z,A[ee+te+3]=0),g===!0&&(s.fromBufferAttribute(G,re),A[ee+te+4]=s.x,A[ee+te+5]=s.y,A[ee+te+6]=s.z,A[ee+te+7]=0),x===!0&&(s.fromBufferAttribute($,re),A[ee+te+8]=s.x,A[ee+te+9]=s.y,A[ee+te+10]=s.z,A[ee+te+11]=$.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new dt(y,E)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ev(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var xp=new Zt,Qf=new po(1,1),vp=new so,_p=new Pl,yp=new co,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),sp=new Float32Array(4);function Ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Wc(n,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Av(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Iv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;sp.set(i),n.uniformMatrix2fv(this.addr,!1,sp),mn(t,i)}}function Dv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;ip.set(i),n.uniformMatrix3fv(this.addr,!1,ip),mn(t,i)}}function Lv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;np.set(i),n.uniformMatrix4fv(this.addr,!1,np),mn(t,i)}}function Uv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function Hv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qf.compareFunction=uu,r=Qf):r=xp,t.setTexture2D(e||r,s)}function Gv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_p,s)}function Wv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||yp,s)}function Xv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||vp,s)}function qv(n){switch(n){case 5126:return Av;case 35664:return Cv;case 35665:return Rv;case 35666:return Pv;case 35674:return Iv;case 35675:return Dv;case 35676:return Lv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Nv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return kv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function Yv(n,e){n.uniform1fv(this.addr,e)}function Zv(n,e){let t=Ma(e,this.size,2);n.uniform2fv(this.addr,t)}function Jv(n,e){let t=Ma(e,this.size,3);n.uniform3fv(this.addr,t)}function $v(n,e){let t=Ma(e,this.size,4);n.uniform4fv(this.addr,t)}function Kv(n,e){let t=Ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jv(n,e){let t=Ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Qv(n,e){let t=Ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e_(n,e){n.uniform1iv(this.addr,e)}function t_(n,e){n.uniform2iv(this.addr,e)}function n_(n,e){n.uniform3iv(this.addr,e)}function i_(n,e){n.uniform4iv(this.addr,e)}function s_(n,e){n.uniform1uiv(this.addr,e)}function r_(n,e){n.uniform2uiv(this.addr,e)}function a_(n,e){n.uniform3uiv(this.addr,e)}function o_(n,e){n.uniform4uiv(this.addr,e)}function l_(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||xp,r[a])}function c_(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_p,r[a])}function h_(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||yp,r[a])}function u_(n,e,t){let i=this.cache,s=e.length,r=Wc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vp,r[a])}function d_(n){switch(n){case 5126:return Yv;case 35664:return Zv;case 35665:return Jv;case 35666:return $v;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return e_;case 35667:case 35671:return t_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return a_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var Au=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=qv(t.type)}},Cu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=d_(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function rp(n,e){n.seq.push(e),n.map[e.id]=e}function f_(n,e,t){let i=n.name,s=i.length;for(Eu.lastIndex=0;;){let r=Eu.exec(i),a=Eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rp(t,c===void 0?new Au(o,n,e):new Cu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Ru(o),rp(t,u)),t=u}}}var ya=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);f_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function ap(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var p_=37297,m_=0;function g_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var op=new ft;function x_(n){Pt._getMatrix(op,Pt.workingColorSpace,n);let e=`mat3( ${op.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case to:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+g_(n.getShaderSource(e),o)}else return r}function v_(n,e){let t=x_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function __(n,e){let t;switch(e){case wf:t="Linear";break;case Tf:t="Reinhard";break;case Ef:t="Cineon";break;case Af:t="ACESFilmic";break;case Rf:t="AgX";break;case Pf:t="Neutral";break;case Cf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new W;function y_(){Pt.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function b_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function S_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Co(n){return n!==""}function cp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(w_,E_)}var T_=new Map;function E_(n,e){let t=mt[e];if(t===void 0){let i=T_.get(e);if(i!==void 0)t=mt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pu(t)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(n){return n.replace(A_,C_)}function C_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function R_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function P_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case wr:e="ENVMAP_TYPE_CUBE";break;case bo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wr:e="ENVMAP_MODE_REFRACTION";break}return e}function D_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case eu:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case Sf:e="ENVMAP_BLENDING_ADD";break}return e}function L_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function U_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=R_(t),c=P_(t),h=I_(t),u=D_(t),d=L_(t),p=M_(t),g=b_(r),x=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Co).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Co).join(`
`),f.length>0&&(f+=`
`)):(m=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),f=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gs?"#define TONE_MAPPING":"",t.toneMapping!==gs?mt.tonemapping_pars_fragment:"",t.toneMapping!==gs?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),a=Pu(a),a=cp(a,t),a=hp(a,t),o=Pu(o),o=cp(o,t),o=hp(o,t),a=up(a),o=up(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+a,y=w+f+o,E=ap(s,s.VERTEX_SHADER,S),A=ap(s,s.FRAGMENT_SHADER,y);s.attachShader(x,E),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(E)||"",ee=s.getShaderInfoLog(A)||"",re=G.trim(),te=$.trim(),he=ee.trim(),X=!0,me=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,E,A);else{let de=lp(s,E,"vertex"),Se=lp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+re+`
`+de+`
`+Se)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(te===""||he==="")&&(me=!1);me&&(P.diagnostics={runnable:X,programLog:re,vertexShader:{log:te,prefix:m},fragmentShader:{log:he,prefix:f}})}s.deleteShader(E),s.deleteShader(A),L=new ya(s,x),b=S_(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,p_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var F_=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Du(e),t.set(e,i)),i}},Du=class{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}};function N_(n,e,t,i,s,r,a){let o=new ca,l=new Iu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,P,G,$){let ee=G.fog,re=$.geometry,te=b.isMeshStandardMaterial?G.environment:null,he=(b.isMeshStandardMaterial?t:e).get(b.envMap||te),X=he&&he.mapping===bo?he.image.height:null,me=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let de=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Se=de!==void 0?de.length:0,Re=0;re.morphAttributes.position!==void 0&&(Re=1),re.morphAttributes.normal!==void 0&&(Re=2),re.morphAttributes.color!==void 0&&(Re=3);let Qe,tt,nt,ne;if(me){let ue=Yi[me];Qe=ue.vertexShader,tt=ue.fragmentShader}else Qe=b.vertexShader,tt=b.fragmentShader,l.update(b),nt=l.getVertexShaderID(b),ne=l.getFragmentShaderID(b);let se=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),$e=$.isInstancedMesh===!0,Ve=$.isBatchedMesh===!0,rt=!!b.map,qt=!!b.matcap,R=!!he,yt=!!b.aoMap,it=!!b.lightMap,H=!!b.bumpMap,j=!!b.normalMap,le=!!b.displacementMap,oe=!!b.emissiveMap,fe=!!b.metalnessMap,Be=!!b.roughnessMap,Ue=b.anisotropy>0,T=b.clearcoat>0,v=b.dispersion>0,U=b.iridescence>0,q=b.sheen>0,Q=b.transmission>0,K=Ue&&!!b.anisotropyMap,Ae=T&&!!b.clearcoatMap,ie=T&&!!b.clearcoatNormalMap,Fe=T&&!!b.clearcoatRoughnessMap,Pe=U&&!!b.iridescenceMap,ce=U&&!!b.iridescenceThicknessMap,Te=q&&!!b.sheenColorMap,He=q&&!!b.sheenRoughnessMap,ze=!!b.specularMap,_e=!!b.specularColorMap,qe=!!b.specularIntensityMap,D=Q&&!!b.transmissionMap,xe=Q&&!!b.thicknessMap,I=!!b.gradientMap,k=!!b.alphaMap,B=b.alphaTest>0,F=!!b.alphaHash,Z=!!b.extensions,pe=gs;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Me={shaderID:me,shaderType:b.type,shaderName:b.name,vertexShader:Qe,fragmentShader:tt,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ve,batchingColor:Ve&&$._colorsTexture!==null,instancing:$e,instancingColor:$e&&$.instanceColor!==null,instancingMorph:$e&&$.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:vr,alphaToCoverage:!!b.alphaToCoverage,map:rt,matcap:qt,envMap:R,envMapMode:R&&he.mapping,envMapCubeUVHeight:X,aoMap:yt,lightMap:it,bumpMap:H,normalMap:j,displacementMap:d&&le,emissiveMap:oe,normalMapObjectSpace:j&&b.normalMapType===Uf,normalMapTangentSpace:j&&b.normalMapType===hu,metalnessMap:fe,roughnessMap:Be,anisotropy:Ue,anisotropyMap:K,clearcoat:T,clearcoatMap:Ae,clearcoatNormalMap:ie,clearcoatRoughnessMap:Fe,dispersion:v,iridescence:U,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:q,sheenColorMap:Te,sheenRoughnessMap:He,specularMap:ze,specularColorMap:_e,specularIntensityMap:qe,transmission:Q,transmissionMap:D,thicknessMap:xe,gradientMap:I,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:k,alphaTest:B,alphaHash:F,combine:b.combine,mapUv:rt&&x(b.map.channel),aoMapUv:yt&&x(b.aoMap.channel),lightMapUv:it&&x(b.lightMap.channel),bumpMapUv:H&&x(b.bumpMap.channel),normalMapUv:j&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:oe&&x(b.emissiveMap.channel),metalnessMapUv:fe&&x(b.metalnessMap.channel),roughnessMapUv:Be&&x(b.roughnessMap.channel),anisotropyMapUv:K&&x(b.anisotropyMap.channel),clearcoatMapUv:Ae&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(b.sheenRoughnessMap.channel),specularMapUv:ze&&x(b.specularMap.channel),specularColorMapUv:_e&&x(b.specularColorMap.channel),specularIntensityMapUv:qe&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:xe&&x(b.thicknessMap.channel),alphaMapUv:k&&x(b.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(j||Ue),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!re.attributes.uv&&(rt||k),fog:!!ee,useFog:b.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:$.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Re,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:rt&&b.map.isVideoTexture===!0&&Pt.getTransfer(b.map.colorSpace)===Ft,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(b.emissiveMap.colorSpace)===Ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Z&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Z&&b.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function f(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)_.push(P),_.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(w(_,b),S(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function S(b,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let _=g[b.type],P;if(_){let G=Yi[_];P=Xf.clone(G.uniforms)}else P=b.uniforms;return P}function E(b,_){let P;for(let G=0,$=h.length;G<$;G++){let ee=h[G];if(ee.cacheKey===_){P=ee,++P.usedTimes;break}}return P===void 0&&(P=new U_(n,_,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function O_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function B_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function fp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,g,x,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function o(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=a(u,d,p,g,x,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||B_),i.length>1&&i.sort(d||fp),s.length>1&&s.sort(d||fp)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function z_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new pp,n.set(i,[a])):s>=r.length?(a=new pp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new at};break;case"SpotLight":t={position:new W,direction:new W,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function V_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var H_=0;function G_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W_(n){let e=new k_,t=V_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);let s=new W,r=new Ct,a=new Ct;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,w=0,S=0,y=0,E=0,A=0,C=0;c.sort(G_);for(let b=0,_=c.length;b<_;b++){let P=c[b],G=P.color,$=P.intensity,ee=P.distance,re=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=G.r*$,u+=G.g*$,d+=G.b*$;else if(P.isLightProbe){for(let te=0;te<9;te++)i.probe[te].addScaledVector(P.sh.coefficients[te],$);C++}else if(P.isDirectionalLight){let te=e.get(P);if(te.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let he=P.shadow,X=t.get(P);X.shadowIntensity=he.intensity,X.shadowBias=he.bias,X.shadowNormalBias=he.normalBias,X.shadowRadius=he.radius,X.shadowMapSize=he.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=re,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=te,p++}else if(P.isSpotLight){let te=e.get(P);te.position.setFromMatrixPosition(P.matrixWorld),te.color.copy(G).multiplyScalar($),te.distance=ee,te.coneCos=Math.cos(P.angle),te.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),te.decay=P.decay,i.spot[x]=te;let he=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,he.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=he.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=he.intensity,X.shadowBias=he.bias,X.shadowNormalBias=he.normalBias,X.shadowRadius=he.radius,X.shadowMapSize=he.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=re,y++}x++}else if(P.isRectAreaLight){let te=e.get(P);te.color.copy(G).multiplyScalar($),te.halfWidth.set(P.width*.5,0,0),te.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=te,m++}else if(P.isPointLight){let te=e.get(P);if(te.color.copy(P.color).multiplyScalar(P.intensity),te.distance=P.distance,te.decay=P.decay,P.castShadow){let he=P.shadow,X=t.get(P);X.shadowIntensity=he.intensity,X.shadowBias=he.bias,X.shadowNormalBias=he.normalBias,X.shadowRadius=he.radius,X.shadowMapSize=he.mapSize,X.shadowCameraNear=he.camera.near,X.shadowCameraFar=he.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=re,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=te,g++}else if(P.isHemisphereLight){let te=e.get(P);te.skyColor.copy(P.color).multiplyScalar($),te.groundColor.copy(P.groundColor).multiplyScalar($),i.hemi[f]=te,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==E||L.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=E,L.numLightProbes=C,i.version=H_++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let S=c[f];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function mp(n){let e=new W_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function X_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mp(n),e.set(s,[o])):r>=a.length?(o=new mp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function Z_(n,e,t){let i=new ua,s=new dt,r=new dt,a=new Nt,o=new Ol({depthPacking:Lf}),l=new Bl,c={},h=t.maxTextureSize,u={[Li]:Rn,[Rn]:Li,[fn]:fn},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Yn;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new en(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let f=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),G=n.state;G.setBlending(ms),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let $=f!==Wi&&this.type===Wi,ee=f===Wi&&this.type!==Wi;for(let re=0,te=A.length;re<te;re++){let he=A[re],X=he.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let me=X.getFrameExtents();if(s.multiply(me),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/me.x),s.x=r.x*me.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/me.y),s.y=r.y*me.y,X.mapSize.y=r.y)),X.map===null||$===!0||ee===!0){let Se=this.type!==Wi?{minFilter:ei,magFilter:ei}:{};X.map!==null&&X.map.dispose(),X.map=new Gi(s.x,s.y,Se),X.map.texture.name=he.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let de=X.getViewportCount();for(let Se=0;Se<de;Se++){let Re=X.getViewport(Se);a.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),G.viewport(a),X.updateMatrices(he,Se),i=X.getFrustum(),y(C,L,X.camera,he,this.type)}X.isPointLightShadow!==!0&&this.type===Wi&&w(X,L),X.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,_,P)};function w(A,C){let L=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,L,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,L,p,x,null)}function S(A,C,L,b){let _=null,P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)_=P;else if(_=L.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=_.uuid,$=C.uuid,ee=c[G];ee===void 0&&(ee={},c[G]=ee);let re=ee[$];re===void 0&&(re=_.clone(),ee[$]=re,C.addEventListener("dispose",E)),_=re}if(_.visible=C.visible,_.wireframe=C.wireframe,b===Wi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let G=n.properties.get(_);G.light=L}return _}function y(A,C,L,b,_){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Wi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let $=e.update(A),ee=A.material;if(Array.isArray(ee)){let re=$.groups;for(let te=0,he=re.length;te<he;te++){let X=re[te],me=ee[X.materialIndex];if(me&&me.visible){let de=S(A,me,b,_);A.onBeforeShadow(n,A,C,L,$,de,X),n.renderBufferDirect(L,null,$,de,A,X),A.onAfterShadow(n,A,C,L,$,de,X)}}}else if(ee.visible){let re=S(A,ee,b,_);A.onBeforeShadow(n,A,C,L,$,re,null),n.renderBufferDirect(L,null,$,re,A,null),A.onAfterShadow(n,A,C,L,$,re,null)}}let G=A.children;for(let $=0,ee=G.length;$<ee;$++)y(G[$],C,L,b,_)}function E(A){A.target.removeEventListener("dispose",E);for(let L in c){let b=c[L],_=A.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var J_={[Jl]:$l,[Kl]:ec,[jl]:tc,[xr]:Ql,[$l]:Jl,[ec]:Kl,[tc]:jl,[Ql]:xr};function $_(n,e){function t(){let D=!1,xe=new Nt,I=null,k=new Nt(0,0,0,0);return{setMask:function(B){I!==B&&!D&&(n.colorMask(B,B,B,B),I=B)},setLocked:function(B){D=B},setClear:function(B,F,Z,pe,Me){Me===!0&&(B*=pe,F*=pe,Z*=pe),xe.set(B,F,Z,pe),k.equals(xe)===!1&&(n.clearColor(B,F,Z,pe),k.copy(xe))},reset:function(){D=!1,I=null,k.set(-1,0,0,0)}}}function i(){let D=!1,xe=!1,I=null,k=null,B=null;return{setReversed:function(F){if(xe!==F){let Z=e.get("EXT_clip_control");F?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT),xe=F;let pe=B;B=null,this.setClear(pe)}},getReversed:function(){return xe},setTest:function(F){F?se(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(F){I!==F&&!D&&(n.depthMask(F),I=F)},setFunc:function(F){if(xe&&(F=J_[F]),k!==F){switch(F){case Jl:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case xr:n.depthFunc(n.LEQUAL);break;case jl:n.depthFunc(n.EQUAL);break;case Ql:n.depthFunc(n.GEQUAL);break;case ec:n.depthFunc(n.GREATER);break;case tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}k=F}},setLocked:function(F){D=F},setClear:function(F){B!==F&&(xe&&(F=1-F),n.clearDepth(F),B=F)},reset:function(){D=!1,I=null,k=null,B=null,xe=!1}}}function s(){let D=!1,xe=null,I=null,k=null,B=null,F=null,Z=null,pe=null,Me=null;return{setTest:function(ue){D||(ue?se(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(ue){xe!==ue&&!D&&(n.stencilMask(ue),xe=ue)},setFunc:function(ue,be,Ee){(I!==ue||k!==be||B!==Ee)&&(n.stencilFunc(ue,be,Ee),I=ue,k=be,B=Ee)},setOp:function(ue,be,Ee){(F!==ue||Z!==be||pe!==Ee)&&(n.stencilOp(ue,be,Ee),F=ue,Z=be,pe=Ee)},setLocked:function(ue){D=ue},setClear:function(ue){Me!==ue&&(n.clearStencil(ue),Me=ue)},reset:function(){D=!1,xe=null,I=null,k=null,B=null,F=null,Z=null,pe=null,Me=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,S=null,y=null,E=null,A=null,C=new at(0,0,0),L=0,b=!1,_=null,P=null,G=null,$=null,ee=null,re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,he=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(X)[1]),te=he>=1):X.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),te=he>=2);let me=null,de={},Se=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Qe=new Nt().fromArray(Se),tt=new Nt().fromArray(Re);function nt(D,xe,I,k){let B=new Uint8Array(4),F=n.createTexture();n.bindTexture(D,F),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<I;Z++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,k,0,n.RGBA,n.UNSIGNED_BYTE,B):n.texImage2D(xe+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,B);return F}let ne={};ne[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(xr),H(!1),j($h),se(n.CULL_FACE),yt(ms);function se(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function De(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function $e(D,xe){return u[D]!==xe?(n.bindFramebuffer(D,xe),u[D]=xe,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xe),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ve(D,xe){let I=p,k=!1;if(D){I=d.get(xe),I===void 0&&(I=[],d.set(xe,I));let B=D.textures;if(I.length!==B.length||I[0]!==n.COLOR_ATTACHMENT0){for(let F=0,Z=B.length;F<Z;F++)I[F]=n.COLOR_ATTACHMENT0+F;I.length=B.length,k=!0}}else I[0]!==n.BACK&&(I[0]=n.BACK,k=!0);k&&n.drawBuffers(I)}function rt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let qt={[Gs]:n.FUNC_ADD,[rf]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};qt[of]=n.MIN,qt[lf]=n.MAX;let R={[cf]:n.ZERO,[hf]:n.ONE,[uf]:n.SRC_COLOR,[Tl]:n.SRC_ALPHA,[xf]:n.SRC_ALPHA_SATURATE,[mf]:n.DST_COLOR,[ff]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[El]:n.ONE_MINUS_SRC_ALPHA,[gf]:n.ONE_MINUS_DST_COLOR,[pf]:n.ONE_MINUS_DST_ALPHA,[vf]:n.CONSTANT_COLOR,[_f]:n.ONE_MINUS_CONSTANT_COLOR,[yf]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(D,xe,I,k,B,F,Z,pe,Me,ue){if(D===ms){x===!0&&(De(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),D!==sf){if(D!==m||ue!==b){if((f!==Gs||y!==Gs)&&(n.blendEquation(n.FUNC_ADD),f=Gs,y=Gs),ue)switch(D){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,S=null,E=null,A=null,C.set(0,0,0),L=0,m=D,b=ue}return}B=B||xe,F=F||I,Z=Z||k,(xe!==f||B!==y)&&(n.blendEquationSeparate(qt[xe],qt[B]),f=xe,y=B),(I!==w||k!==S||F!==E||Z!==A)&&(n.blendFuncSeparate(R[I],R[k],R[F],R[Z]),w=I,S=k,E=F,A=Z),(pe.equals(C)===!1||Me!==L)&&(n.blendColor(pe.r,pe.g,pe.b,Me),C.copy(pe),L=Me),m=D,b=!1}function it(D,xe){D.side===fn?De(n.CULL_FACE):se(n.CULL_FACE);let I=D.side===Rn;xe&&(I=!I),H(I),D.blending===gr&&D.transparent===!1?yt(ms):yt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let k=D.stencilWrite;o.setTest(k),k&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(D){_!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),_=D)}function j(D){D!==ef?(se(n.CULL_FACE),D!==P&&(D===$h?n.cullFace(n.BACK):D===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),P=D}function le(D){D!==G&&(te&&n.lineWidth(D),G=D)}function oe(D,xe,I){D?(se(n.POLYGON_OFFSET_FILL),($!==xe||ee!==I)&&(n.polygonOffset(xe,I),$=xe,ee=I)):De(n.POLYGON_OFFSET_FILL)}function fe(D){D?se(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function Be(D){D===void 0&&(D=n.TEXTURE0+re-1),me!==D&&(n.activeTexture(D),me=D)}function Ue(D,xe,I){I===void 0&&(me===null?I=n.TEXTURE0+re-1:I=me);let k=de[I];k===void 0&&(k={type:void 0,texture:void 0},de[I]=k),(k.type!==D||k.texture!==xe)&&(me!==I&&(n.activeTexture(I),me=I),n.bindTexture(D,xe||ne[D]),k.type=D,k.texture=xe)}function T(){let D=de[me];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(D){Qe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Qe.copy(D))}function He(D){tt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),tt.copy(D))}function ze(D,xe){let I=c.get(xe);I===void 0&&(I=new WeakMap,c.set(xe,I));let k=I.get(D);k===void 0&&(k=n.getUniformBlockIndex(xe,D.name),I.set(D,k))}function _e(D,xe){let k=c.get(xe).get(D);l.get(xe)!==k&&(n.uniformBlockBinding(xe,k,D.__bindingPointIndex),l.set(xe,k))}function qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},me=null,de={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,w=null,S=null,y=null,E=null,A=null,C=new at(0,0,0),L=0,b=!1,_=null,P=null,G=null,$=null,ee=null,Qe.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:De,bindFramebuffer:$e,drawBuffers:Ve,useProgram:rt,setBlending:yt,setMaterial:it,setFlipSided:H,setCullFace:j,setLineWidth:le,setPolygonOffset:oe,setScissorTest:fe,activeTexture:Be,bindTexture:Ue,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:U,texImage2D:Pe,texImage3D:ce,updateUBOMapping:ze,uniformBlockBinding:_e,texStorage2D:ie,texStorage3D:Fe,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:K,compressedTexSubImage3D:Ae,scissor:Te,viewport:He,reset:qe}}function K_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):io("canvas")}function x(T,v,U){let q=1,Q=Ue(T);if((Q.width>U||Q.height>U)&&(q=U/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(q*Q.width),Ae=Math.floor(q*Q.height);u===void 0&&(u=g(K,Ae));let ie=v?g(K,Ae):u;return ie.width=K,ie.height=Ae,ie.getContext("2d").drawImage(T,0,0,K,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Ae+")."),ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,v,U,q,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=v;if(v===n.RED&&(U===n.FLOAT&&(K=n.R32F),U===n.HALF_FLOAT&&(K=n.R16F),U===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.R8UI),U===n.UNSIGNED_SHORT&&(K=n.R16UI),U===n.UNSIGNED_INT&&(K=n.R32UI),U===n.BYTE&&(K=n.R8I),U===n.SHORT&&(K=n.R16I),U===n.INT&&(K=n.R32I)),v===n.RG&&(U===n.FLOAT&&(K=n.RG32F),U===n.HALF_FLOAT&&(K=n.RG16F),U===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RG8UI),U===n.UNSIGNED_SHORT&&(K=n.RG16UI),U===n.UNSIGNED_INT&&(K=n.RG32UI),U===n.BYTE&&(K=n.RG8I),U===n.SHORT&&(K=n.RG16I),U===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RGB8UI),U===n.UNSIGNED_SHORT&&(K=n.RGB16UI),U===n.UNSIGNED_INT&&(K=n.RGB32UI),U===n.BYTE&&(K=n.RGB8I),U===n.SHORT&&(K=n.RGB16I),U===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),U===n.UNSIGNED_INT&&(K=n.RGBA32UI),U===n.BYTE&&(K=n.RGBA8I),U===n.SHORT&&(K=n.RGBA16I),U===n.INT&&(K=n.RGBA32I)),v===n.RGB&&(U===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),v===n.RGBA){let Ae=Q?to:Pt.getTransfer(q);U===n.FLOAT&&(K=n.RGBA32F),U===n.HALF_FLOAT&&(K=n.RGBA16F),U===n.UNSIGNED_BYTE&&(K=Ae===Ft?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(T,v){let U;return T?v===null||v===Zs||v===ma?U=n.DEPTH24_STENCIL8:v===qi?U=n.DEPTH32F_STENCIL8:v===fa&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zs||v===ma?U=n.DEPTH_COMPONENT24:v===qi?U=n.DEPTH_COMPONENT32F:v===fa&&(U=n.DEPTH_COMPONENT16),U}function E(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ei&&T.minFilter!==Xn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function A(T){let v=T.target;v.removeEventListener("dispose",A),L(v),v.isVideoTexture&&h.delete(v)}function C(T){let v=T.target;v.removeEventListener("dispose",C),_(v)}function L(T){let v=i.get(T);if(v.__webglInit===void 0)return;let U=T.source,q=d.get(U);if(q){let Q=q[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(T),Object.keys(q).length===0&&d.delete(U)}i.remove(T)}function b(T){let v=i.get(T);n.deleteTexture(v.__webglTexture);let U=T.source,q=d.get(U);delete q[v.__cacheKey],a.memory.textures--}function _(T){let v=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let Q=0;Q<v.__webglFramebuffer[q].length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[q][Q]);else n.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)n.deleteFramebuffer(v.__webglFramebuffer[q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let U=T.textures;for(let q=0,Q=U.length;q<Q;q++){let K=i.get(U[q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(U[q])}i.remove(T)}let P=0;function G(){P=0}function $(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function ee(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){let U=i.get(T);if(T.isVideoTexture&&fe(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&U.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(U,T,v);return}}else T.isExternalTexture&&(U.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+v)}function te(T,v){let U=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){ne(U,T,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+v)}function he(T,v){let U=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){ne(U,T,v);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+v)}function X(T,v){let U=i.get(T);if(T.version>0&&U.__version!==T.version){se(U,T,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+v)}let me={[us]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},de={[ei]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[So]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},Se={[Ff]:n.NEVER,[Vf]:n.ALWAYS,[Nf]:n.LESS,[uu]:n.LEQUAL,[Of]:n.EQUAL,[kf]:n.GEQUAL,[Bf]:n.GREATER,[zf]:n.NOTEQUAL};function Re(T,v){if(v.type===qi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Xn||v.magFilter===sc||v.magFilter===So||v.magFilter===Xi||v.minFilter===Xn||v.minFilter===sc||v.minFilter===So||v.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,me[v.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,me[v.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,me[v.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[v.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Se[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ei||v.minFilter!==So&&v.minFilter!==Xi||v.type===qi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Qe(T,v){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",A));let q=v.source,Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));let K=ee(v);if(K!==T.__cacheKey){Q[K]===void 0&&(Q[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Q[K].usedTimes++;let Ae=Q[T.__cacheKey];Ae!==void 0&&(Q[T.__cacheKey].usedTimes--,Ae.usedTimes===0&&b(v)),T.__cacheKey=K,T.__webglTexture=Q[K].texture}return U}function tt(T,v,U){return Math.floor(Math.floor(T/U)/v)}function nt(T,v,U,q){let K=T.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,U,q,v.data);else{K.sort((ce,Te)=>ce.start-Te.start);let Ae=0;for(let ce=1;ce<K.length;ce++){let Te=K[Ae],He=K[ce],ze=Te.start+Te.count,_e=tt(He.start,v.width,4),qe=tt(Te.start,v.width,4);He.start<=ze+1&&_e===qe&&tt(He.start+He.count-1,v.width,4)===_e?Te.count=Math.max(Te.count,He.start+He.count-Te.start):(++Ae,K[Ae]=He)}K.length=Ae+1;let ie=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),Pe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ce=0,Te=K.length;ce<Te;ce++){let He=K[ce],ze=Math.floor(He.start/4),_e=Math.ceil(He.count/4),qe=ze%v.width,D=Math.floor(ze/v.width),xe=_e,I=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,qe,D,xe,I,U,q,v.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ie),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pe)}}function ne(T,v,U){let q=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=n.TEXTURE_3D);let Q=Qe(T,v),K=v.source;t.bindTexture(q,T.__webglTexture,n.TEXTURE0+U);let Ae=i.get(K);if(K.version!==Ae.__version||Q===!0){t.activeTexture(n.TEXTURE0+U);let ie=Pt.getPrimaries(Pt.workingColorSpace),Fe=v.colorSpace===xs?null:Pt.getPrimaries(v.colorSpace),Pe=v.colorSpace===xs||ie===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=x(v.image,!1,s.maxTextureSize);ce=Be(v,ce);let Te=r.convert(v.format,v.colorSpace),He=r.convert(v.type),ze=S(v.internalFormat,Te,He,v.colorSpace,v.isVideoTexture);Re(q,v);let _e,qe=v.mipmaps,D=v.isVideoTexture!==!0,xe=Ae.__version===void 0||Q===!0,I=K.dataReady,k=E(v,ce);if(v.isDepthTexture)ze=y(v.format===ga,v.type),xe&&(D?t.texStorage2D(n.TEXTURE_2D,1,ze,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,ze,ce.width,ce.height,0,Te,He,null));else if(v.isDataTexture)if(qe.length>0){D&&xe&&t.texStorage2D(n.TEXTURE_2D,k,ze,qe[0].width,qe[0].height);for(let B=0,F=qe.length;B<F;B++)_e=qe[B],D?I&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,_e.width,_e.height,Te,He,_e.data):t.texImage2D(n.TEXTURE_2D,B,ze,_e.width,_e.height,0,Te,He,_e.data);v.generateMipmaps=!1}else D?(xe&&t.texStorage2D(n.TEXTURE_2D,k,ze,ce.width,ce.height),I&&nt(v,ce,Te,He)):t.texImage2D(n.TEXTURE_2D,0,ze,ce.width,ce.height,0,Te,He,ce.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){D&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,k,ze,qe[0].width,qe[0].height,ce.depth);for(let B=0,F=qe.length;B<F;B++)if(_e=qe[B],v.format!==ni)if(Te!==null)if(D){if(I)if(v.layerUpdates.size>0){let Z=yu(_e.width,_e.height,v.format,v.type);for(let pe of v.layerUpdates){let Me=_e.data.subarray(pe*Z/_e.data.BYTES_PER_ELEMENT,(pe+1)*Z/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,pe,_e.width,_e.height,1,Te,Me)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,_e.width,_e.height,ce.depth,Te,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,B,ze,_e.width,_e.height,ce.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,_e.width,_e.height,ce.depth,Te,He,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,B,ze,_e.width,_e.height,ce.depth,0,Te,He,_e.data)}else{D&&xe&&t.texStorage2D(n.TEXTURE_2D,k,ze,qe[0].width,qe[0].height);for(let B=0,F=qe.length;B<F;B++)_e=qe[B],v.format!==ni?Te!==null?D?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,B,0,0,_e.width,_e.height,Te,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,B,ze,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?I&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,_e.width,_e.height,Te,He,_e.data):t.texImage2D(n.TEXTURE_2D,B,ze,_e.width,_e.height,0,Te,He,_e.data)}else if(v.isDataArrayTexture)if(D){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,k,ze,ce.width,ce.height,ce.depth),I)if(v.layerUpdates.size>0){let B=yu(ce.width,ce.height,v.format,v.type);for(let F of v.layerUpdates){let Z=ce.data.subarray(F*B/ce.data.BYTES_PER_ELEMENT,(F+1)*B/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,F,ce.width,ce.height,1,Te,He,Z)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Te,He,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,ce.width,ce.height,ce.depth,0,Te,He,ce.data);else if(v.isData3DTexture)D?(xe&&t.texStorage3D(n.TEXTURE_3D,k,ze,ce.width,ce.height,ce.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Te,He,ce.data)):t.texImage3D(n.TEXTURE_3D,0,ze,ce.width,ce.height,ce.depth,0,Te,He,ce.data);else if(v.isFramebufferTexture){if(xe)if(D)t.texStorage2D(n.TEXTURE_2D,k,ze,ce.width,ce.height);else{let B=ce.width,F=ce.height;for(let Z=0;Z<k;Z++)t.texImage2D(n.TEXTURE_2D,Z,ze,B,F,0,Te,He,null),B>>=1,F>>=1}}else if(qe.length>0){if(D&&xe){let B=Ue(qe[0]);t.texStorage2D(n.TEXTURE_2D,k,ze,B.width,B.height)}for(let B=0,F=qe.length;B<F;B++)_e=qe[B],D?I&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,Te,He,_e):t.texImage2D(n.TEXTURE_2D,B,ze,Te,He,_e);v.generateMipmaps=!1}else if(D){if(xe){let B=Ue(ce);t.texStorage2D(n.TEXTURE_2D,k,ze,B.width,B.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,He,ce)}else t.texImage2D(n.TEXTURE_2D,0,ze,Te,He,ce);m(v)&&f(q),Ae.__version=K.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function se(T,v,U){if(v.image.length!==6)return;let q=Qe(T,v),Q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+U);let K=i.get(Q);if(Q.version!==K.__version||q===!0){t.activeTexture(n.TEXTURE0+U);let Ae=Pt.getPrimaries(Pt.workingColorSpace),ie=v.colorSpace===xs?null:Pt.getPrimaries(v.colorSpace),Fe=v.colorSpace===xs||Ae===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Pe=v.isCompressedTexture||v.image[0].isCompressedTexture,ce=v.image[0]&&v.image[0].isDataTexture,Te=[];for(let F=0;F<6;F++)!Pe&&!ce?Te[F]=x(v.image[F],!0,s.maxCubemapSize):Te[F]=ce?v.image[F].image:v.image[F],Te[F]=Be(v,Te[F]);let He=Te[0],ze=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),qe=S(v.internalFormat,ze,_e,v.colorSpace),D=v.isVideoTexture!==!0,xe=K.__version===void 0||q===!0,I=Q.dataReady,k=E(v,He);Re(n.TEXTURE_CUBE_MAP,v);let B;if(Pe){D&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,k,qe,He.width,He.height);for(let F=0;F<6;F++){B=Te[F].mipmaps;for(let Z=0;Z<B.length;Z++){let pe=B[Z];v.format!==ni?ze!==null?D?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z,0,0,pe.width,pe.height,ze,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z,qe,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z,0,0,pe.width,pe.height,ze,_e,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z,qe,pe.width,pe.height,0,ze,_e,pe.data)}}}else{if(B=v.mipmaps,D&&xe){B.length>0&&k++;let F=Ue(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,k,qe,F.width,F.height)}for(let F=0;F<6;F++)if(ce){D?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Te[F].width,Te[F].height,ze,_e,Te[F].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,qe,Te[F].width,Te[F].height,0,ze,_e,Te[F].data);for(let Z=0;Z<B.length;Z++){let Me=B[Z].image[F].image;D?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z+1,0,0,Me.width,Me.height,ze,_e,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z+1,qe,Me.width,Me.height,0,ze,_e,Me.data)}}else{D?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,ze,_e,Te[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,qe,ze,_e,Te[F]);for(let Z=0;Z<B.length;Z++){let pe=B[Z];D?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z+1,0,0,ze,_e,pe.image[F]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+F,Z+1,qe,ze,_e,pe.image[F])}}}m(v)&&f(n.TEXTURE_CUBE_MAP),K.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function De(T,v,U,q,Q,K){let Ae=r.convert(U.format,U.colorSpace),ie=r.convert(U.type),Fe=S(U.internalFormat,Ae,ie,U.colorSpace),Pe=i.get(v),ce=i.get(U);if(ce.__renderTarget=v,!Pe.__hasExternalTextures){let Te=Math.max(1,v.width>>K),He=Math.max(1,v.height>>K);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,Fe,Te,He,v.depth,0,Ae,ie,null):t.texImage2D(Q,K,Fe,Te,He,0,Ae,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),oe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Q,ce.__webglTexture,0,le(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,Q,ce.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(T,v,U){if(n.bindRenderbuffer(n.RENDERBUFFER,T),v.depthBuffer){let q=v.depthTexture,Q=q&&q.isDepthTexture?q.type:null,K=y(v.stencilBuffer,Q),Ae=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=le(v);oe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie,K,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,T)}else{let q=v.textures;for(let Q=0;Q<q.length;Q++){let K=q[Q],Ae=r.convert(K.format,K.colorSpace),ie=r.convert(K.type),Fe=S(K.internalFormat,Ae,ie,K.colorSpace),Pe=le(v);U&&oe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,Fe,v.width,v.height):oe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,Fe,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),re(v.depthTexture,0);let Q=q.__webglTexture,K=le(v);if(v.depthTexture.format===sa)oe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(v.depthTexture.format===ga)oe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function rt(T){let v=i.get(T),U=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");let q=T.texture.mipmaps;q&&q.length>0?Ve(v.__webglFramebuffer[0],T):Ve(v.__webglFramebuffer,T)}else if(U){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=n.createRenderbuffer(),$e(v.__webglDepthbuffer[q],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),$e(v.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(T,v,U){let q=i.get(T);v!==void 0&&De(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&rt(T)}function R(T){let v=T.texture,U=i.get(T),q=i.get(v);T.addEventListener("dispose",C);let Q=T.textures,K=T.isWebGLCubeRenderTarget===!0,Ae=Q.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=v.version,a.memory.textures++),K){U.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer[ie]=[];for(let Fe=0;Fe<v.mipmaps.length;Fe++)U.__webglFramebuffer[ie][Fe]=n.createFramebuffer()}else U.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)U.__webglFramebuffer[ie]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ie=0,Fe=Q.length;ie<Fe;ie++){let Pe=i.get(Q[ie]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&oe(T)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ie=0;ie<Q.length;ie++){let Fe=Q[ie];U.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[ie]);let Pe=r.convert(Fe.format,Fe.colorSpace),ce=r.convert(Fe.type),Te=S(Fe.internalFormat,Pe,ce,Fe.colorSpace,T.isXRRenderTarget===!0),He=le(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,U.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),Re(n.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps&&v.mipmaps.length>0)for(let Fe=0;Fe<v.mipmaps.length;Fe++)De(U.__webglFramebuffer[ie][Fe],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Fe);else De(U.__webglFramebuffer[ie],T,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(v)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ie=0,Fe=Q.length;ie<Fe;ie++){let Pe=Q[ie],ce=i.get(Pe),Te=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,ce.__webglTexture),Re(Te,Pe),De(U.__webglFramebuffer,T,Pe,n.COLOR_ATTACHMENT0+ie,Te,0),m(Pe)&&f(Te)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),Re(ie,v),v.mipmaps&&v.mipmaps.length>0)for(let Fe=0;Fe<v.mipmaps.length;Fe++)De(U.__webglFramebuffer[Fe],T,v,n.COLOR_ATTACHMENT0,ie,Fe);else De(U.__webglFramebuffer,T,v,n.COLOR_ATTACHMENT0,ie,0);m(v)&&f(ie),t.unbindTexture()}T.depthBuffer&&rt(T)}function yt(T){let v=T.textures;for(let U=0,q=v.length;U<q;U++){let Q=v[U];if(m(Q)){let K=w(T),Ae=i.get(Q).__webglTexture;t.bindTexture(K,Ae),f(K),t.unbindTexture()}}}let it=[],H=[];function j(T){if(T.samples>0){if(oe(T)===!1){let v=T.textures,U=T.width,q=T.height,Q=n.COLOR_BUFFER_BIT,K=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(T),ie=v.length>1;if(ie)for(let Pe=0;Pe<v.length;Pe++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Fe=T.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Pe=0;Pe<v.length;Pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);let ce=i.get(v[Pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,U,q,0,0,U,q,Q,n.NEAREST),l===!0&&(it.length=0,H.length=0,it.push(n.COLOR_ATTACHMENT0+Pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(it.push(K),H.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let Pe=0;Pe<v.length;Pe++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);let ce=i.get(v[Pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let v=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function le(T){return Math.min(s.maxSamples,T.samples)}function oe(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function fe(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Be(T,v){let U=T.colorSpace,q=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==vr&&U!==xs&&(Pt.getTransfer(U)===Ft?(q!==ni||Q!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),v}function Ue(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=G,this.setTexture2D=re,this.setTexture2DArray=te,this.setTexture3D=he,this.setTextureCube=X,this.rebindTextures=qt,this.setupRenderTarget=R,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=De,this.useMultisampledRTT=oe}function j_(n,e){function t(i,s=xs){let r,a=Pt.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nu)return n.BYTE;if(i===iu)return n.SHORT;if(i===fa)return n.UNSIGNED_SHORT;if(i===rc)return n.INT;if(i===Zs)return n.UNSIGNED_INT;if(i===qi)return n.FLOAT;if(i===pa)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===ou)return n.RGB;if(i===ni)return n.RGBA;if(i===sa)return n.DEPTH_COMPONENT;if(i===ga)return n.DEPTH_STENCIL;if(i===lu)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===cu)return n.RG;if(i===cc)return n.RG_INTEGER;if(i===hc)return n.RGBA_INTEGER;if(i===wo||i===To||i===Eo||i===Ao)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uc||i===dc||i===fc||i===pc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mc||i===gc||i===xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mc||i===gc)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vc||i===_c||i===yc||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Pc||i===Ic)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_c)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===Lc||i===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Dc)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Nc||i===Oc||i===Bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ey=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Cn({vertexShader:Q_,fragmentShader:ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new en(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends ds{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Lu,f={},w=t.getContextAttributes(),S=null,y=null,E=[],A=[],C=new dt,L=null,b=new On;b.viewport=new Nt;let _=new On;_.viewport=new Nt;let P=[b,_],G=new Zl,$=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let se=E[ne];return se===void 0&&(se=new ha,E[ne]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ne){let se=E[ne];return se===void 0&&(se=new ha,E[ne]=se),se.getGripSpace()},this.getHand=function(ne){let se=E[ne];return se===void 0&&(se=new ha,E[ne]=se),se.getHandSpace()};function re(ne){let se=A.indexOf(ne.inputSource);if(se===-1)return;let De=E[se];De!==void 0&&(De.update(ne.inputSource,ne.frame,c||a),De.dispatchEvent({type:ne.type,data:ne.inputSource}))}function te(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",he);for(let ne=0;ne<E.length;ne++){let se=A[ne];se!==null&&(A[ne]=null,E[ne].disconnect(se))}$=null,ee=null,m.reset();for(let ne in f)delete f[ne];e.setRenderTarget(S),p=null,d=null,u=null,s=null,y=null,nt.stop(),i.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",te),s.addEventListener("inputsourceschange",he),w.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,$e=null,Ve=null;w.depth&&(Ve=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=w.stencil?ga:sa,$e=w.stencil?ma:Zs);let rt={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gi(d.textureWidth,d.textureHeight,{format:ni,type:Ui,depthTexture:new po(d.textureWidth,d.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Gi(p.framebufferWidth,p.framebufferHeight,{format:ni,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(ne){for(let se=0;se<ne.removed.length;se++){let De=ne.removed[se],$e=A.indexOf(De);$e>=0&&(A[$e]=null,E[$e].disconnect(De))}for(let se=0;se<ne.added.length;se++){let De=ne.added[se],$e=A.indexOf(De);if($e===-1){for(let rt=0;rt<E.length;rt++)if(rt>=A.length){A.push(De),$e=rt;break}else if(A[rt]===null){A[rt]=De,$e=rt;break}if($e===-1)break}let Ve=E[$e];Ve&&Ve.connect(De)}}let X=new W,me=new W;function de(ne,se,De){X.setFromMatrixPosition(se.matrixWorld),me.setFromMatrixPosition(De.matrixWorld);let $e=X.distanceTo(me),Ve=se.projectionMatrix.elements,rt=De.projectionMatrix.elements,qt=Ve[14]/(Ve[10]-1),R=Ve[14]/(Ve[10]+1),yt=(Ve[9]+1)/Ve[5],it=(Ve[9]-1)/Ve[5],H=(Ve[8]-1)/Ve[0],j=(rt[8]+1)/rt[0],le=qt*H,oe=qt*j,fe=$e/(-H+j),Be=fe*-H;if(se.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Be),ne.translateZ(fe),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ve[10]===-1)ne.projectionMatrix.copy(se.projectionMatrix),ne.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Ue=qt+fe,T=R+fe,v=le-Be,U=oe+($e-Be),q=yt*R/T*Ue,Q=it*R/T*Ue;ne.projectionMatrix.makePerspective(v,U,q,Q,Ue,T),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function Se(ne,se){se===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(se.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let se=ne.near,De=ne.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(De=m.depthFar)),G.near=_.near=b.near=se,G.far=_.far=b.far=De,($!==G.near||ee!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),$=G.near,ee=G.far),G.layers.mask=ne.layers.mask|6,b.layers.mask=G.layers.mask&3,_.layers.mask=G.layers.mask&5;let $e=ne.parent,Ve=G.cameras;Se(G,$e);for(let rt=0;rt<Ve.length;rt++)Se(Ve[rt],$e);Ve.length===2?de(G,b,_):G.projectionMatrix.copy(b.projectionMatrix),Re(ne,G,$e)};function Re(ne,se,De){De===null?ne.matrix.copy(se.matrixWorld):(ne.matrix.copy(De.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(se.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(se.projectionMatrix),ne.projectionMatrixInverse.copy(se.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ra*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ne){return f[ne]};let Qe=null;function tt(ne,se){if(h=se.getViewerPose(c||a),g=se,h!==null){let De=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let $e=!1;De.length!==G.cameras.length&&(G.cameras.length=0,$e=!0);for(let R=0;R<De.length;R++){let yt=De[R],it=null;if(p!==null)it=p.getViewport(yt);else{let j=u.getViewSubImage(d,yt);it=j.viewport,R===0&&(e.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(y))}let H=P[R];H===void 0&&(H=new On,H.layers.enable(R),H.viewport=new Nt,P[R]=H),H.matrix.fromArray(yt.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(yt.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(it.x,it.y,it.width,it.height),R===0&&(G.matrix.copy(H.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),$e===!0&&G.cameras.push(H)}let Ve=s.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let R=u.getDepthInformation(De[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Ve&&Ve.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let R=0;R<De.length;R++){let yt=De[R].camera;if(yt){let it=f[yt];it||(it=new mo,f[yt]=it);let H=u.getCameraImage(yt);it.sourceTexture=H}}}}for(let De=0;De<E.length;De++){let $e=A[De],Ve=E[De];$e!==null&&Ve!==void 0&&Ve.update($e,se,c||a)}Qe&&Qe(ne,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let nt=new gp;nt.setAnimationLoop(tt),this.setAnimationLoop=function(ne){Qe=ne},this.dispose=function(){}}},Cr=new ti,ty=new Ct;function ny(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,gu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Rn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Rn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,Cr.copy(y),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(ty.makeRotationFromEuler(Cr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Rn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iy(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let y=S.program;i.uniformBlockBinding(w,y)}function c(w,S){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(w,E);let A=e.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let S=u();w.__bindingPointIndex=S;let y=n.createBuffer(),E=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],y=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,C=y.length;A<C;A++){let L=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,_=L.length;b<_;b++){let P=L[b];if(p(P,A,b,E)===!0){let G=P.__offset,$=Array.isArray(P.value)?P.value:[P.value],ee=0;for(let re=0;re<$.length;re++){let te=$[re],he=x(te);typeof te=="number"||typeof te=="boolean"?(P.__data[0]=te,n.bufferSubData(n.UNIFORM_BUFFER,G+ee,P.__data)):te.isMatrix3?(P.__data[0]=te.elements[0],P.__data[1]=te.elements[1],P.__data[2]=te.elements[2],P.__data[3]=0,P.__data[4]=te.elements[3],P.__data[5]=te.elements[4],P.__data[6]=te.elements[5],P.__data[7]=0,P.__data[8]=te.elements[6],P.__data[9]=te.elements[7],P.__data[10]=te.elements[8],P.__data[11]=0):(te.toArray(P.__data,ee),ee+=he.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,S,y,E){let A=w.value,C=S+"_"+y;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{let L=E[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return E[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(w){let S=w.uniforms,y=0,E=16;for(let C=0,L=S.length;C<L;C++){let b=Array.isArray(S[C])?S[C]:[S[C]];for(let _=0,P=b.length;_<P;_++){let G=b[_],$=Array.isArray(G.value)?G.value:[G.value];for(let ee=0,re=$.length;ee<re;ee++){let te=$[ee],he=x(te),X=y%E,me=X%he.boundary,de=X+me;y+=me,de!==0&&E-de<he.storage&&(y+=E-de),G.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=y,y+=he.storage}}}let A=y%E;return A>0&&(y+=E-A),w.__size=y,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Gc=class{constructor(e={}){let{canvas:t=Hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=on;let A=0,C=0,L=null,b=-1,_=null,P=new Nt,G=new Nt,$=null,ee=new at(0),re=0,te=t.width,he=t.height,X=1,me=null,de=null,Se=new Nt(0,0,te,he),Re=new Nt(0,0,te,he),Qe=!1,tt=new ua,nt=!1,ne=!1,se=new Ct,De=new W,$e=new Nt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function qt(){return L===null?X:1}let R=i;function yt(M,z){return t.getContext(M,z)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",I,!1),t.addEventListener("webglcontextrestored",k,!1),t.addEventListener("webglcontextcreationerror",B,!1),R===null){let z="webgl2";if(R=yt(z,M),R===null)throw yt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let it,H,j,le,oe,fe,Be,Ue,T,v,U,q,Q,K,Ae,ie,Fe,Pe,ce,Te,He,ze,_e,qe;function D(){it=new Mv(R),it.init(),ze=new j_(R,it),H=new pv(R,it,e,ze),j=new $_(R,it),H.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),le=new wv(R),oe=new O_,fe=new K_(R,it,j,oe,H,ze,le),Be=new gv(y),Ue=new yv(y),T=new Pg(R),_e=new dv(R,T),v=new bv(R,T,le,_e),U=new Ev(R,v,T,le),ce=new Tv(R,H,fe),ie=new mv(oe),q=new N_(y,Be,Ue,it,H,_e,ie),Q=new ny(y,oe),K=new z_,Ae=new X_(it),Pe=new uv(y,Be,Ue,j,U,p,l),Fe=new Z_(y,U,H),qe=new iy(R,le,H,j),Te=new fv(R,it,le),He=new Sv(R,it,le),le.programs=q.programs,y.capabilities=H,y.extensions=it,y.properties=oe,y.renderLists=K,y.shadowMap=Fe,y.state=j,y.info=le}D();let xe=new Uu(y,R);this.xr=xe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=it.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=it.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(te,he,!1))},this.getSize=function(M){return M.set(te,he)},this.setSize=function(M,z,J=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=M,he=z,t.width=Math.floor(M*X),t.height=Math.floor(z*X),J===!0&&(t.style.width=M+"px",t.style.height=z+"px"),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(te*X,he*X).floor()},this.setDrawingBufferSize=function(M,z,J){te=M,he=z,X=J,t.width=Math.floor(M*J),t.height=Math.floor(z*J),this.setViewport(0,0,M,z)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(Se)},this.setViewport=function(M,z,J,Y){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,z,J,Y),j.viewport(P.copy(Se).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(Re)},this.setScissor=function(M,z,J,Y){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,z,J,Y),j.scissor(G.copy(Re).multiplyScalar(X).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(M){j.setScissorTest(Qe=M)},this.setOpaqueSort=function(M){me=M},this.setTransparentSort=function(M){de=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,J=!0){let Y=0;if(M){let O=!1;if(L!==null){let ge=L.texture.format;O=ge===hc||ge===cc||ge===lc}if(O){let ge=L.texture.type,ye=ge===Ui||ge===Zs||ge===fa||ge===ma||ge===ac||ge===oc,Oe=Pe.getClearColor(),Ne=Pe.getClearAlpha(),we=Oe.r,Ke=Oe.g,Je=Oe.b;ye?(g[0]=we,g[1]=Ke,g[2]=Je,g[3]=Ne,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=we,x[1]=Ke,x[2]=Je,x[3]=Ne,R.clearBufferiv(R.COLOR,0,x))}else Y|=R.COLOR_BUFFER_BIT}z&&(Y|=R.DEPTH_BUFFER_BIT),J&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",I,!1),t.removeEventListener("webglcontextrestored",k,!1),t.removeEventListener("webglcontextcreationerror",B,!1),Pe.dispose(),K.dispose(),Ae.dispose(),oe.dispose(),Be.dispose(),Ue.dispose(),U.dispose(),_e.dispose(),qe.dispose(),q.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ee),xe.removeEventListener("sessionend",ke),ae.stop()};function I(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function k(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=le.autoReset,z=Fe.enabled,J=Fe.autoUpdate,Y=Fe.needsUpdate,O=Fe.type;D(),le.autoReset=M,Fe.enabled=z,Fe.autoUpdate=J,Fe.needsUpdate=Y,Fe.type=O}function B(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function F(M){let z=M.target;z.removeEventListener("dispose",F),Z(z)}function Z(M){pe(M),oe.remove(M)}function pe(M){let z=oe.get(M).programs;z!==void 0&&(z.forEach(function(J){q.releaseProgram(J)}),M.isShaderMaterial&&q.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,J,Y,O,ge){z===null&&(z=Ve);let ye=O.isMesh&&O.matrixWorld.determinant()<0,Oe=Wt(M,z,J,Y,O);j.setMaterial(Y,ye);let Ne=J.index,we=1;if(Y.wireframe===!0){if(Ne=v.getWireframeAttribute(J),Ne===void 0)return;we=2}let Ke=J.drawRange,Je=J.attributes.position,ct=Ke.start*we,vt=(Ke.start+Ke.count)*we;ge!==null&&(ct=Math.max(ct,ge.start*we),vt=Math.min(vt,(ge.start+ge.count)*we)),Ne!==null?(ct=Math.max(ct,0),vt=Math.min(vt,Ne.count)):Je!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,Je.count));let Ut=vt-ct;if(Ut<0||Ut===1/0)return;_e.setup(O,Y,Oe,J,Ne);let St,wt=Te;if(Ne!==null&&(St=T.get(Ne),wt=He,wt.setIndex(St)),O.isMesh)Y.wireframe===!0?(j.setLineWidth(Y.wireframeLinewidth*qt()),wt.setMode(R.LINES)):wt.setMode(R.TRIANGLES);else if(O.isLine){let Xe=Y.linewidth;Xe===void 0&&(Xe=1),j.setLineWidth(Xe*qt()),O.isLineSegments?wt.setMode(R.LINES):O.isLineLoop?wt.setMode(R.LINE_LOOP):wt.setMode(R.LINE_STRIP)}else O.isPoints?wt.setMode(R.POINTS):O.isSprite&&wt.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)aa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))wt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Xe=O._multiDrawStarts,zt=O._multiDrawCounts,At=O._multiDrawCount,Ln=Ne?T.get(Ne).bytesPerElement:1,ns=oe.get(Y).currentProgram.getUniforms();for(let Vn=0;Vn<At;Vn++)ns.setValue(R,"_gl_DrawID",Vn),wt.render(Xe[Vn]/Ln,zt[Vn])}else if(O.isInstancedMesh)wt.renderInstances(ct,Ut,O.count);else if(J.isInstancedBufferGeometry){let Xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,Xe);wt.renderInstances(ct,Ut,zt)}else wt.render(ct,Ut)};function Me(M,z,J){M.transparent===!0&&M.side===fn&&M.forceSinglePass===!1?(M.side=Rn,M.needsUpdate=!0,bt(M,z,J),M.side=Li,M.needsUpdate=!0,bt(M,z,J),M.side=fn):bt(M,z,J)}this.compile=function(M,z,J=null){J===null&&(J=M),f=Ae.get(J),f.init(z),S.push(f),J.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),M!==J&&M.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();let Y=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ge=O.material;if(ge)if(Array.isArray(ge))for(let ye=0;ye<ge.length;ye++){let Oe=ge[ye];Me(Oe,J,O),Y.add(Oe)}else Me(ge,J,O),Y.add(ge)}),f=S.pop(),Y},this.compileAsync=function(M,z,J=null){let Y=this.compile(M,z,J);return new Promise(O=>{function ge(){if(Y.forEach(function(ye){oe.get(ye).currentProgram.isReady()&&Y.delete(ye)}),Y.size===0){O(M);return}setTimeout(ge,10)}it.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ue=null;function be(M){ue&&ue(M)}function Ee(){ae.stop()}function ke(){ae.start()}let ae=new gp;ae.setAnimationLoop(be),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(M){ue=M,xe.setAnimationLoop(M),M===null?ae.stop():ae.start()},xe.addEventListener("sessionstart",Ee),xe.addEventListener("sessionend",ke),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(z),z=xe.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,z,L),f=Ae.get(M,S.length),f.init(z),S.push(f),se.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),tt.setFromProjectionMatrix(se,Di,z.reversedDepth),ne=this.localClippingEnabled,nt=ie.init(this.clippingPlanes,ne),m=K.get(M,w.length),m.init(),w.push(m),xe.enabled===!0&&xe.isPresenting===!0){let ge=y.xr.getDepthSensingMesh();ge!==null&&ve(ge,z,-1/0,y.sortObjects)}ve(M,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(me,de),rt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,rt&&Pe.addToRenderList(m,M),this.info.render.frame++,nt===!0&&ie.beginShadows();let J=f.state.shadowsArray;Fe.render(J,M,z),nt===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,O=m.transmissive;if(f.setupLights(),z.isArrayCamera){let ge=z.cameras;if(O.length>0)for(let ye=0,Oe=ge.length;ye<Oe;ye++){let Ne=ge[ye];Ce(Y,O,M,Ne)}rt&&Pe.render(M);for(let ye=0,Oe=ge.length;ye<Oe;ye++){let Ne=ge[ye];Ge(m,M,Ne,Ne.viewport)}}else O.length>0&&Ce(Y,O,M,z),rt&&Pe.render(M),Ge(m,M,z);L!==null&&C===0&&(fe.updateMultisampleRenderTarget(L),fe.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(y,M,z),_e.resetDefaultState(),b=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],nt===!0&&ie.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ve(M,z,J,Y){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||tt.intersectsSprite(M)){Y&&$e.setFromMatrixPosition(M.matrixWorld).applyMatrix4(se);let ye=U.update(M),Oe=M.material;Oe.visible&&m.push(M,ye,Oe,J,$e.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||tt.intersectsObject(M))){let ye=U.update(M),Oe=M.material;if(Y&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),$e.copy(M.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),$e.copy(ye.boundingSphere.center)),$e.applyMatrix4(M.matrixWorld).applyMatrix4(se)),Array.isArray(Oe)){let Ne=ye.groups;for(let we=0,Ke=Ne.length;we<Ke;we++){let Je=Ne[we],ct=Oe[Je.materialIndex];ct&&ct.visible&&m.push(M,ye,ct,J,$e.z,Je)}}else Oe.visible&&m.push(M,ye,Oe,J,$e.z,null)}}let ge=M.children;for(let ye=0,Oe=ge.length;ye<Oe;ye++)ve(ge[ye],z,J,Y)}function Ge(M,z,J,Y){let O=M.opaque,ge=M.transmissive,ye=M.transparent;f.setupLightsView(J),nt===!0&&ie.setGlobalState(y.clippingPlanes,J),Y&&j.viewport(P.copy(Y)),O.length>0&&xt(O,z,J),ge.length>0&&xt(ge,z,J),ye.length>0&&xt(ye,z,J),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Ce(M,z,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Y.id]===void 0&&(f.state.transmissionRenderTarget[Y.id]=new Gi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?pa:Ui,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let ge=f.state.transmissionRenderTarget[Y.id],ye=Y.viewport||P;ge.setSize(ye.z*y.transmissionResolutionScale,ye.w*y.transmissionResolutionScale);let Oe=y.getRenderTarget(),Ne=y.getActiveCubeFace(),we=y.getActiveMipmapLevel();y.setRenderTarget(ge),y.getClearColor(ee),re=y.getClearAlpha(),re<1&&y.setClearColor(16777215,.5),y.clear(),rt&&Pe.render(J);let Ke=y.toneMapping;y.toneMapping=gs;let Je=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),f.setupLightsView(Y),nt===!0&&ie.setGlobalState(y.clippingPlanes,Y),xt(M,J,Y),fe.updateMultisampleRenderTarget(ge),fe.updateRenderTargetMipmap(ge),it.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let vt=0,Ut=z.length;vt<Ut;vt++){let St=z[vt],wt=St.object,Xe=St.geometry,zt=St.material,At=St.group;if(zt.side===fn&&wt.layers.test(Y.layers)){let Ln=zt.side;zt.side=Rn,zt.needsUpdate=!0,et(wt,J,Y,Xe,zt,At),zt.side=Ln,zt.needsUpdate=!0,ct=!0}}ct===!0&&(fe.updateMultisampleRenderTarget(ge),fe.updateRenderTargetMipmap(ge))}y.setRenderTarget(Oe,Ne,we),y.setClearColor(ee,re),Je!==void 0&&(Y.viewport=Je),y.toneMapping=Ke}function xt(M,z,J){let Y=z.isScene===!0?z.overrideMaterial:null;for(let O=0,ge=M.length;O<ge;O++){let ye=M[O],Oe=ye.object,Ne=ye.geometry,we=ye.group,Ke=ye.material;Ke.allowOverride===!0&&Y!==null&&(Ke=Y),Oe.layers.test(J.layers)&&et(Oe,z,J,Ne,Ke,we)}}function et(M,z,J,Y,O,ge){M.onBeforeRender(y,z,J,Y,O,ge),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(y,z,J,Y,M,ge),O.transparent===!0&&O.side===fn&&O.forceSinglePass===!1?(O.side=Rn,O.needsUpdate=!0,y.renderBufferDirect(J,z,Y,O,M,ge),O.side=Li,O.needsUpdate=!0,y.renderBufferDirect(J,z,Y,O,M,ge),O.side=fn):y.renderBufferDirect(J,z,Y,O,M,ge),M.onAfterRender(y,z,J,Y,O,ge)}function bt(M,z,J){z.isScene!==!0&&(z=Ve);let Y=oe.get(M),O=f.state.lights,ge=f.state.shadowsArray,ye=O.state.version,Oe=q.getParameters(M,O.state,ge,z,J),Ne=q.getProgramCacheKey(Oe),we=Y.programs;Y.environment=M.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(M.isMeshStandardMaterial?Ue:Be).get(M.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",F),we=new Map,Y.programs=we);let Ke=we.get(Ne);if(Ke!==void 0){if(Y.currentProgram===Ke&&Y.lightsStateVersion===ye)return Dt(M,Oe),Ke}else Oe.uniforms=q.getUniforms(M),M.onBeforeCompile(Oe,y),Ke=q.acquireProgram(Oe,Ne),we.set(Ne,Ke),Y.uniforms=Oe.uniforms;let Je=Y.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Je.clippingPlanes=ie.uniform),Dt(M,Oe),Y.needsLights=Bt(M),Y.lightsStateVersion=ye,Y.needsLights&&(Je.ambientLightColor.value=O.state.ambient,Je.lightProbe.value=O.state.probe,Je.directionalLights.value=O.state.directional,Je.directionalLightShadows.value=O.state.directionalShadow,Je.spotLights.value=O.state.spot,Je.spotLightShadows.value=O.state.spotShadow,Je.rectAreaLights.value=O.state.rectArea,Je.ltc_1.value=O.state.rectAreaLTC1,Je.ltc_2.value=O.state.rectAreaLTC2,Je.pointLights.value=O.state.point,Je.pointLightShadows.value=O.state.pointShadow,Je.hemisphereLights.value=O.state.hemi,Je.directionalShadowMap.value=O.state.directionalShadowMap,Je.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Je.spotShadowMap.value=O.state.spotShadowMap,Je.spotLightMatrix.value=O.state.spotLightMatrix,Je.spotLightMap.value=O.state.spotLightMap,Je.pointShadowMap.value=O.state.pointShadowMap,Je.pointShadowMatrix.value=O.state.pointShadowMatrix),Y.currentProgram=Ke,Y.uniformsList=null,Ke}function lt(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=ya.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function Dt(M,z){let J=oe.get(M);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Wt(M,z,J,Y,O){z.isScene!==!0&&(z=Ve),fe.resetTextureUnits();let ge=z.fog,ye=Y.isMeshStandardMaterial?z.environment:null,Oe=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:vr,Ne=(Y.isMeshStandardMaterial?Ue:Be).get(Y.envMap||ye),we=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ke=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Je=!!J.morphAttributes.position,ct=!!J.morphAttributes.normal,vt=!!J.morphAttributes.color,Ut=gs;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let St=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,wt=St!==void 0?St.length:0,Xe=oe.get(Y),zt=f.state.lights;if(nt===!0&&(ne===!0||M!==_)){let En=M===_&&Y.id===b;ie.setState(Y,M,En)}let At=!1;Y.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==zt.state.version||Xe.outputColorSpace!==Oe||O.isBatchedMesh&&Xe.batching===!1||!O.isBatchedMesh&&Xe.batching===!0||O.isBatchedMesh&&Xe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Xe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Xe.instancing===!1||!O.isInstancedMesh&&Xe.instancing===!0||O.isSkinnedMesh&&Xe.skinning===!1||!O.isSkinnedMesh&&Xe.skinning===!0||O.isInstancedMesh&&Xe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Xe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Xe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Xe.instancingMorph===!1&&O.morphTexture!==null||Xe.envMap!==Ne||Y.fog===!0&&Xe.fog!==ge||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ie.numPlanes||Xe.numIntersection!==ie.numIntersection)||Xe.vertexAlphas!==we||Xe.vertexTangents!==Ke||Xe.morphTargets!==Je||Xe.morphNormals!==ct||Xe.morphColors!==vt||Xe.toneMapping!==Ut||Xe.morphTargetsCount!==wt)&&(At=!0):(At=!0,Xe.__version=Y.version);let Ln=Xe.currentProgram;At===!0&&(Ln=bt(Y,z,O));let ns=!1,Vn=!1,Rs=!1,kt=Ln.getUniforms(),Hn=Xe.uniforms;if(j.useProgram(Ln.program)&&(ns=!0,Vn=!0,Rs=!0),Y.id!==b&&(b=Y.id,Vn=!0),ns||_!==M){j.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),kt.setValue(R,"projectionMatrix",M.projectionMatrix),kt.setValue(R,"viewMatrix",M.matrixWorldInverse);let Un=kt.map.cameraPosition;Un!==void 0&&Un.setValue(R,De.setFromMatrixPosition(M.matrixWorld)),H.logarithmicDepthBuffer&&kt.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&kt.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),_!==M&&(_=M,Vn=!0,Rs=!0)}if(O.isSkinnedMesh){kt.setOptional(R,O,"bindMatrix"),kt.setOptional(R,O,"bindMatrixInverse");let En=O.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),kt.setValue(R,"boneTexture",En.boneTexture,fe))}O.isBatchedMesh&&(kt.setOptional(R,O,"batchingTexture"),kt.setValue(R,"batchingTexture",O._matricesTexture,fe),kt.setOptional(R,O,"batchingIdTexture"),kt.setValue(R,"batchingIdTexture",O._indirectTexture,fe),kt.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&kt.setValue(R,"batchingColorTexture",O._colorsTexture,fe));let Gn=J.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&ce.update(O,J,Ln),(Vn||Xe.receiveShadow!==O.receiveShadow)&&(Xe.receiveShadow=O.receiveShadow,kt.setValue(R,"receiveShadow",O.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Hn.envMap.value=Ne,Hn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Hn.envMapIntensity.value=z.environmentIntensity),Vn&&(kt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&Qt(Hn,Rs),ge&&Y.fog===!0&&Q.refreshFogUniforms(Hn,ge),Q.refreshMaterialUniforms(Hn,Y,X,he,f.state.transmissionRenderTarget[M.id]),ya.upload(R,lt(Xe),Hn,fe)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ya.upload(R,lt(Xe),Hn,fe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&kt.setValue(R,"center",O.center),kt.setValue(R,"modelViewMatrix",O.modelViewMatrix),kt.setValue(R,"normalMatrix",O.normalMatrix),kt.setValue(R,"modelMatrix",O.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let En=Y.uniformsGroups;for(let Un=0,Va=En.length;Un<Va;Un++){let is=En[Un];qe.update(is,Ln),qe.bind(is,Ln)}}return Ln}function Qt(M,z){M.ambientLightColor.needsUpdate=z,M.lightProbe.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Bt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,z,J){let Y=oe.get(M);Y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),oe.get(M.texture).__webglTexture=z,oe.get(M.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let J=oe.get(M);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0};let Ye=R.createFramebuffer();this.setRenderTarget=function(M,z=0,J=0){L=M,A=z,C=J;let Y=!0,O=null,ge=!1,ye=!1;if(M){let Ne=oe.get(M);if(Ne.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(Ne.__webglFramebuffer===void 0)fe.setupRenderTarget(M);else if(Ne.__hasExternalTextures)fe.rebindTextures(M,oe.get(M.texture).__webglTexture,oe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Je=M.depthTexture;if(Ne.__boundDepthTexture!==Je){if(Je!==null&&oe.has(Je)&&(M.width!==Je.image.width||M.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(M)}}let we=M.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ye=!0);let Ke=oe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ke[z])?O=Ke[z][J]:O=Ke[z],ge=!0):M.samples>0&&fe.useMultisampledRTT(M)===!1?O=oe.get(M).__webglMultisampledFramebuffer:Array.isArray(Ke)?O=Ke[J]:O=Ke,P.copy(M.viewport),G.copy(M.scissor),$=M.scissorTest}else P.copy(Se).multiplyScalar(X).floor(),G.copy(Re).multiplyScalar(X).floor(),$=Qe;if(J!==0&&(O=Ye),j.bindFramebuffer(R.FRAMEBUFFER,O)&&Y&&j.drawBuffers(M,O),j.viewport(P),j.scissor(G),j.setScissorTest($),ge){let Ne=oe.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ne.__webglTexture,J)}else if(ye){let Ne=z;for(let we=0;we<M.textures.length;we++){let Ke=oe.get(M.textures[we]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+we,Ke.__webglTexture,J,Ne)}}else if(M!==null&&J!==0){let Ne=oe.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ne.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(M,z,J,Y,O,ge,ye,Oe=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Ne=Ne[ye]),Ne){j.bindFramebuffer(R.FRAMEBUFFER,Ne);try{let we=M.textures[Oe],Ke=we.format,Je=we.type;if(!H.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-Y&&J>=0&&J<=M.height-O&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),R.readPixels(z,J,Y,O,ze.convert(Ke),ze.convert(Je),ge))}finally{let we=L!==null?oe.get(L).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,z,J,Y,O,ge,ye,Oe=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=oe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ye!==void 0&&(Ne=Ne[ye]),Ne)if(z>=0&&z<=M.width-Y&&J>=0&&J<=M.height-O){j.bindFramebuffer(R.FRAMEBUFFER,Ne);let we=M.textures[Oe],Ke=we.format,Je=we.type;if(!H.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.bufferData(R.PIXEL_PACK_BUFFER,ge.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Oe),R.readPixels(z,J,Y,O,ze.convert(Ke),ze.convert(Je),0);let vt=L!==null?oe.get(L).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,vt);let Ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Gf(R,Ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ge),R.deleteBuffer(ct),R.deleteSync(Ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,J=0){let Y=Math.pow(2,-J),O=Math.floor(M.image.width*Y),ge=Math.floor(M.image.height*Y),ye=z!==null?z.x:0,Oe=z!==null?z.y:0;fe.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,J,0,0,ye,Oe,O,ge),j.unbindTexture()};let In=R.createFramebuffer(),Dn=R.createFramebuffer();this.copyTextureToTexture=function(M,z,J=null,Y=null,O=0,ge=null){ge===null&&(O!==0?(aa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=O,O=0):ge=0);let ye,Oe,Ne,we,Ke,Je,ct,vt,Ut,St=M.isCompressedTexture?M.mipmaps[ge]:M.image;if(J!==null)ye=J.max.x-J.min.x,Oe=J.max.y-J.min.y,Ne=J.isBox3?J.max.z-J.min.z:1,we=J.min.x,Ke=J.min.y,Je=J.isBox3?J.min.z:0;else{let Gn=Math.pow(2,-O);ye=Math.floor(St.width*Gn),Oe=Math.floor(St.height*Gn),M.isDataArrayTexture?Ne=St.depth:M.isData3DTexture?Ne=Math.floor(St.depth*Gn):Ne=1,we=0,Ke=0,Je=0}Y!==null?(ct=Y.x,vt=Y.y,Ut=Y.z):(ct=0,vt=0,Ut=0);let wt=ze.convert(z.format),Xe=ze.convert(z.type),zt;z.isData3DTexture?(fe.setTexture3D(z,0),zt=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(fe.setTexture2DArray(z,0),zt=R.TEXTURE_2D_ARRAY):(fe.setTexture2D(z,0),zt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);let At=R.getParameter(R.UNPACK_ROW_LENGTH),Ln=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ns=R.getParameter(R.UNPACK_SKIP_PIXELS),Vn=R.getParameter(R.UNPACK_SKIP_ROWS),Rs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,St.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,St.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,we),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Je);let kt=M.isDataArrayTexture||M.isData3DTexture,Hn=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let Gn=oe.get(M),En=oe.get(z),Un=oe.get(Gn.__renderTarget),Va=oe.get(En.__renderTarget);j.bindFramebuffer(R.READ_FRAMEBUFFER,Un.__webglFramebuffer),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,Va.__webglFramebuffer);for(let is=0;is<Ne;is++)kt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,oe.get(M).__webglTexture,O,Je+is),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,ge,Ut+is)),R.blitFramebuffer(we,Ke,ye,Oe,ct,vt,ye,Oe,R.DEPTH_BUFFER_BIT,R.NEAREST);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||oe.has(M)){let Gn=oe.get(M),En=oe.get(z);j.bindFramebuffer(R.READ_FRAMEBUFFER,In),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,Dn);for(let Un=0;Un<Ne;Un++)kt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gn.__webglTexture,O,Je+Un):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gn.__webglTexture,O),Hn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,En.__webglTexture,ge,Ut+Un):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,En.__webglTexture,ge),O!==0?R.blitFramebuffer(we,Ke,ye,Oe,ct,vt,ye,Oe,R.COLOR_BUFFER_BIT,R.NEAREST):Hn?R.copyTexSubImage3D(zt,ge,ct,vt,Ut+Un,we,Ke,ye,Oe):R.copyTexSubImage2D(zt,ge,ct,vt,we,Ke,ye,Oe);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Hn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(zt,ge,ct,vt,Ut,ye,Oe,Ne,wt,Xe,St.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(zt,ge,ct,vt,Ut,ye,Oe,Ne,wt,St.data):R.texSubImage3D(zt,ge,ct,vt,Ut,ye,Oe,Ne,wt,Xe,St):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ge,ct,vt,ye,Oe,wt,Xe,St.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ge,ct,vt,St.width,St.height,wt,St.data):R.texSubImage2D(R.TEXTURE_2D,ge,ct,vt,ye,Oe,wt,Xe,St);R.pixelStorei(R.UNPACK_ROW_LENGTH,At),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ln),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ns),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Rs),ge===0&&z.generateMipmaps&&R.generateMipmap(zt),j.unbindTexture()},this.initRenderTarget=function(M){oe.get(M).__webglFramebuffer===void 0&&fe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?fe.setTextureCube(M,0):M.isData3DTexture?fe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?fe.setTexture2DArray(M,0):fe.setTexture2D(M,0),j.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,j.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var ba=`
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
`;function Mp(n){let e=ba.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=ba.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return ba;let i=n?10:14,s=n?16:28;return ba.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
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
 `+ba.slice(t)}var bp=`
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
`;function Sp(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let a of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*a.r*1024,a.pts.forEach(([,o,l],c)=>t[c?"lineTo":"moveTo"]((o+1.4)/2.8*e.width,(1-l/.18)*e.height)),t.stroke();let i=new ps(e);return i.anisotropy=4,i}var wp=`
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
`,Tp=`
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
`,Ep=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,Ap=`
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
`,Cp=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function Rp(n){let e=n.bindings.filter(a=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(a.mat)),t=n.closed.filter(a=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(a.mat)),i=t.find(a=>a.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((a,o)=>o%3===0)),r=i.p[2]+7e-4;for(let a of t){let o=a.p[2]>.1,l=o?-1:1,c=a.p.map((h,u)=>u%3===0?l*(h-s+.111):u%3===2&&o?r-h:h);e.push({...a,p:c,side:l,print:a.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?a.p:null})}return e}function Pp(n,e=!1){let i=e?2:4,s=n.N,r=n.M,a=s*2,o=r*i,l=n.right.p,c=new Float32Array((a+1)*(r+1)*3);function h(p,g,x,m,f,w){let S=p[g],y=p[g+x],E=m===0?2*S-y:p[g-x],A=m+2>f?2*y-S:p[g+x*2];return S+.5*w*(y-E+w*(2*E-5*S+4*y-A+w*(3*(S-y)+A-E)))}let u={p:new Float32Array((a+1)*(o+1)*3),i:[]},d={p:new Float32Array(u.p.length),i:[]};for(let[p,g]of[[u,l],[d,n.left.p]]){for(let x=0;x<=r;x++)for(let m=0;m<=a;m++){let f=Math.min(s-1,Math.floor(m/2));for(let w=0;w<3;w++)c[(x*(a+1)+m)*3+w]=h(g,(x*(s+1)+f)*3+w,3,f,s,m/2-f)}for(let x=0;x<=o;x++){let m=Math.min(r-1,Math.floor(x/i));for(let f=0;f<=a;f++){let w=x*(a+1)+f;for(let S=0;S<3;S++)p.p[3*w+S]=h(c,(m*(a+1)+f)*3+S,(a+1)*3,m,r,x/i-m);if(f<a&&x<o){let S=w+a+1;p===u?p.i.push(w,w+1,S+1,w,S+1,S):p.i.push(w,S+1,w+1,w,S,S+1)}}}}return{N:a,M:o,right:u,left:d,split:n.split,rx:2,ry:i}}var{PI:gn,sin:Tt,cos:xn,exp:vs,max:Dr,min:_s,sqrt:Xc}=Math,Zi=n=>Dr(0,_s(1,+n||0)),Ip=16776696;function sy(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<e;o++)for(let l=0;l<n;l++){let c=(l+o*n)*4,h=t(l,o,r);i[c]=i[c+1]=i[c+2]=_s(255,Dr(0,h)),i[c+3]=255}let a=new uo(i,n,e,ni);return a.wrapS=a.wrapT=us,a.generateMipmaps=!0,a.magFilter=Xn,a.minFilter=Xi,a.anisotropy=4,a.needsUpdate=!0,a}function wa(n,e){let t=n.material;n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function Po(n,e){let t=new Yn;return t.setAttribute("position",new bn(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function Sa(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=(a*e+o)*3,c=o?l-3:l,h=o===e-1?l:l+3,u=a?l-3*e:l,d=a===t-1?l:l+3*e,p=s[h]-s[c],g=s[h+1]-s[c+1],x=s[h+2]-s[c+2],m=s[d]-s[u],f=s[d+1]-s[u+1],w=s[d+2]-s[u+2],S=g*w-x*f,y=x*m-p*w,E=p*f-g*m,A=i/Xc(Dr(1e-22,S*S+y*y+E*E));r[l]=S*A,r[l+1]=y*A,r[l+2]=E*A}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function Ir(n,e,t,i,s=!0){let r=new en(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var ry={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function Dp(n,e,t){let i=new Map,s=[];function r(h,u){let d=u+"-"+h;return i.has(d)||i.set(d,{key:h,side:u,p:[],i:[]}),i.get(d)}for(let h of e==="bindings"?Rp(n):n[e]){let u=h.side||0,d=r(h.mat,u),p=d.p.length/3;h.print&&(d.print=h.print);for(let g of h.p)d.p.push(g);for(let g of h.i)d.i.push(g+p)}let a=r("\u041D\u0438\u0442\u044C",0),o=[],l=[];a.shading=[];for(let h of n.threadpaths[e]){let u=new yr(h.pts.map(w=>new W(...w)),!1,"catmullrom",.5),d=u.getLength(),p=3,g=Math.max(10,Math.ceil(d/(e==="closed"?.00182:.00245))),x=u.computeFrenetFrames(g,!1),m=u.getSpacedPoints(g),f=e==="closed"?12:9;if(e==="closed"){d<.1&&l.push(m[0],m[g]);for(let w=2;w<g-1;w+=5){let S=m[w],y=Tt(S.y*1317+S.z*728)*gn,E=x.normals[w],A=x.binormals[w],C=x.tangents[w],L=E.clone().multiplyScalar(xn(y)).addScaledVector(A,Tt(y)),b=S.clone().addScaledVector(L,h.r*.88),_=b.clone().addScaledVector(L,h.r*(.64+.31*Tt(S.y*2574))),P=_.clone().lerp(b,.34).addScaledVector(C,.0013);_.addScaledVector(C,.0031+.0017*xn(y)),o.push(...b.toArray(),...P.toArray(),...P.toArray(),..._.toArray())}}for(let w=0;w<p;w++){let S=a.p.length/3;for(let y=0;y<=g;y++){let E=y*d/g,A=E*gn*2/.0164+2*gn*w/p+.082*Tt(E*136),C=h.r*(1+.036*Tt(E*184)+.017*Tt(E*563)),L=.962+.045*xn(4.1*w+.7)+.026*Tt(E*97+w),b=.47*C,_=.58*C,P=m[y],G=x.normals[y],$=x.binormals[y];for(let ee=0;ee<f;ee++){let re=ee*2*gn/f+A,te=b*xn(A)+_*xn(re),he=b*Tt(A)+_*Tt(re);a.p.push(P.x+te*G.x+he*$.x,P.y+te*G.y+he*$.y,P.z+te*G.z+he*$.z);let me=(.76+.24*xn(re-A))*L;if(a.shading.push(me,me*(1+.07*Tt(w*2)),me),y){let de=S+y*f+ee,Se=S+y*f+(ee+1)%f;a.i.push(de-f,Se-f,de,Se-f,Se,de)}}}}}if(o.length){let h=new Yn;h.setAttribute("position",new bn(o,3));let u=new fo(h,new da({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));u.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(u)}let c;for(let{side:h,key:u,p:d,i:p,shading:g,print:x}of i.values()){let m=new Ti({color:ry[u]||Ip,roughness:u==="\u041D\u0438\u0442\u044C"?.73:.87,side:fn});if(u==="\u0421\u0433\u0438\u0431\u044B"&&l.length)for(let S=0;S<d.length;S+=3){if(d[S]>-.99)continue;let y=16;for(let E of l){let A=(d[S+1]-E.y)*102,C=(d[S+2]-E.z)*131;y=_s(y,A*A+C*C)}d[S]+=.00106*vs(-y)*_s(1,(-.99-d[S])*170)}let f=Po(d,p);if(g&&(f.setAttribute("color",new bn(g,3)),m.vertexColors=!0),u==="\u041F\u0435\u0447\u0430\u0442\u044C"){let S=[],y=x||d;for(let E=0;E<y.length;E+=3)S.push((y[E]-.031)/1.979+.5,y[E+1]/2.846+.5);f.setAttribute("uv",new bn(S,2))}if(u==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let S=[];for(let y=0;y<d.length;y+=3)S.push((h||1)*d[y]*2.85+d[y+2],d[y+1]*2.85+d[y+2]);f.setAttribute("uv",new bn(S,2))}let w=Ir(t,u,f,m,!0);w.userData.board=h,u==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(c=w),h&&s.push({obj:w,side:h})}return{boards:s,title:c}}function Lp(n){let e=new Si;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=Dp(n,"closed",e);return{group:e,cover:i=>i&&wa(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function Up(n,e=!1){let t=new Si;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:a,split:o,rx:l,ry:c}=Pp(n,e),h=(s+1)*(i+1),{boards:u,title:d}=Dp(n,"bindings",t),p=[-1,1].map(I=>{let B=new wi(1,1,12,1),F=Ir(t,"\u0428\u0430\u0440\u043D\u0438\u0440",B,new Ti({color:13220516,side:fn,roughness:.9}));return F.userData.board=I,()=>{let Z=B.attributes.position;for(let pe=0;pe<=12;pe++){let Me=pe/12,ue=.084*(1-Me)+(.119*de+.004*Se)*Me,be=.046*(1-Me)+(g+.119*Se-.004*de)*Me+.003*Tt(Me*gn);Z.setXYZ(pe,I*ue,1.398,be),Z.setXYZ(pe+12+1,I*ue,-1.398,be)}Z.needsUpdate=!0,B.computeVertexNormals(),B.boundingSphere=null}}),g=n.base,x=n.pulp;function m(I){return new Ti({color:Ip,roughness:.84,side:I,shadowSide:fn,vertexColors:!0})}function f(I,k,B){let F=I<0?r:a,Z=Po(F.p,F.i);Z.attributes.position.setUsage(Tr);let pe=new Float32Array(2*h),Me=new Float32Array(2*h),ue=new Float32Array(3*h);for(let ke=0;ke<h;ke++){let ae=ke%(i+1)/i,ve=Math.floor(ke/(i+1))/s;pe[2*ke]=I<0?1-ae:ae,Me[2*ke]=1-pe[2*ke],pe[2*ke+1]=Me[2*ke+1]=ve;let Ge=1-.32*vs(-60*ae)-.045*vs(-15*ae)-.018*Math.pow(ae,15);ue[3*ke]=ue[3*ke+1]=ue[3*ke+2]=Ge}Z.setAttribute("color",new $t(ue,3)),Z.setAttribute("uv",new $t(pe,2));let be=Ir(t,k,Z,m(Li)),Ee={s:I,geo:Z,face:be};if(be.material.userData.paper=!0,be.userData.board=I,B){let ke=new Yn;ke.setIndex(Z.getIndex());for(let ae of["position","normal","color"])ke.setAttribute(ae,Z.attributes[ae]);ke.setAttribute("uv",new $t(Me,2)),Ee.verso=Ir(t,k+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",ke,m(Rn),!1),Ee.verso.userData.board=I,be.material.userData.back={value:null},Ee.verso.material.userData.back={value:null},Ee.verso.material.userData.paper=!0}return Ee}let w=f(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),S=f(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=f(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),E=f(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),A=f(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0);function C(I,k,B){wa(I.face,k),wa(I.verso,B),I.face.material.userData.back.value=B||null,I.verso.material.userData.back.value=k||null}let L=[w.face,S.face,w.verso,S.verso],b=[];for(let I=0;I<i;I++)b.push(I);for(let I=0;I<s;I++)b.push(I*(i+1)+i);for(let I=i;I>=0;I--)b.push(s*(i+1)+I);let _=b.length,P=b.filter(I=>I%(i+1)%l===0&&Math.floor(I/(i+1))%c===0),G=P.length,$=189,ee=sy(256,512,(I,k,B)=>{let F=k>>3;return[168,202,225,239,242,228,220,181][k%8]+15*(B()-.5)+9*Tt(F*2.455)+3*xn(.5*I+F)});function re(I){let k=new Float32Array(3*G*($+1)),B=new Float32Array(2*G*($+1)),F=[],Z=new Float32Array(k.length);for(let ue=0;ue<=$;ue++)for(let be=0;be<G;be++){let Ee=ue*G+be;B[2*Ee]=be/(G-1)*7,B[2*Ee+1]=ue/192;let ke=Math.floor(ue/3),ae=[.54,1,.92][ue%3]*(.96+.04*xn(1.32*ke))*(ke%8===0&&ue%3===0?.79:1);Z[3*Ee]=ae,Z[3*Ee+1]=ae*.989,Z[3*Ee+2]=ae*.953,ue<$&&be<G-1&&(I>0?F.push(Ee,Ee+1,Ee+1+G,Ee,Ee+1+G,Ee+G):F.push(Ee,Ee+1+G,Ee+1,Ee,Ee+G,Ee+1+G))}let pe=Po(k,F);pe.setAttribute("uv",new $t(B,2)),pe.setAttribute("color",new $t(Z,3));let Me=new Ti({map:ee,color:16775661,roughness:.86,vertexColors:!0,side:fn});return Ir(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",pe,Me).userData.board=I,{g:pe,s:I}}let te=[re(-1),re(1)];function he(I){let k=[],B=new Float32Array(_*6);for(let ue=1;ue<_;ue++){let be=ue*2;k.push(be-2,be-1,be,be,be-1,be+1)}let F=Po(B,k),Z=new Ti({color:16776175,roughness:.84,side:fn}),pe=Ir(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",F,Z,!1);pe.userData.board=I.s,pe.userData.moving=I===A;let Me=I.verso.geometry;Me.setAttribute("position",I.geo.attributes.position.clone().setUsage(Tr)),I.rim=pe,I.thicken=()=>{let ue=I.geo.attributes.position.array,be=I.geo.attributes.normal.array,Ee=Me.attributes.position.array,ke=F.attributes.position.array;for(let ae=0;ae<ue.length;ae++)Ee[ae]=ue[ae]-.00152*be[ae];for(let ae=0;ae<_;ae++){let ve=3*b[ae];for(let Ge=0;Ge<3;Ge++)ke[ae*6+Ge]=ue[ve+Ge],ke[ae*6+3+Ge]=Ee[ve+Ge]}F.attributes.position.needsUpdate=Me.attributes.position.needsUpdate=!0,F.computeVertexNormals(),F.boundingSphere=Me.boundingSphere=null}}[w,S,A].forEach(he);let X,me,de,Se,Re,Qe=new Float32Array(h),tt=new Float32Array(h),nt=new Float32Array(h),ne=new Float32Array(h),se=te.flatMap(({s:I})=>[0,.47].map(k=>{let B=I<0?r:a,F=Po(B.p,B.i),Z=new Ti({color:k?16775660:16117727,roughness:.87,side:fn}),pe=Ir(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",F,Z);return pe.userData.board=I,pe.userData.wind=k?.69:.36,{g:F,s:I,lift:k,slip:pe}}));function De({g:I,s:k,lift:B,slip:F}){let Z=k>0?Qe:tt,pe=k>0?nt:ne,Me=k<0?X:1-X;if(F.visible=Me>.024&&Re>0,!F.visible)return;let ue=I.attributes.position.array;for(let be=0;be<h;be++){let Ee=be%(i+1)/i,ke=a.p[be*3],ae=a.p[be*3+1],ve=pe[be],Ge=ve*(B?.11:.23),Ce=Ge*Ee;ue[be*3]=k*(ke+Ce)*de,ue[be*3+1]=ae*(1+Ge*.33),ue[be*3+2]=Z[be]+Se*(ke+Ce)-.0036-(1-B)*ve}Sa(I,i+1,s+1,k)}function $e(I,k,B){let F=k/1.4,Z=(1-B*F)*.5,pe=2.3*B+X*7,Me=.019*I**4*(.7+.3*Tt(4*k+pe))+(.053*Z**5+.026*(1-Z)**6)*I**3+.011*F**8*(1-vs(-4*I)),ue=_s(1,(B>0?1-X:X)*18)*_s(1,Re*3.9)*(1+.34*Re);return Me*ue}function Ve(){let I=i+1;for(let k=0;k<=i;k++){let B=k/i,F=(X-o)*x*(1-vs(-10*B)),Z=Re*.115*Tt(gn*B)*(1.25-.65*B),pe=de+(1-de)*vs(-12*B);for(let Me=k;Me<h;Me+=I){let ue=a.p[Me*3+1],be=gn*X*10,ke=(.65*Re+.23*Math.abs(X-o))*B*B*(.017*Tt(5.4*ue+2*B+be)+.007*xn(11*ue-B*3)+.003*Tt(17*ue+be));nt[Me]=$e(B,ue,1),ne[Me]=$e(B,ue,-1),Qe[Me]=g+Dr(.003,(a.p[Me*3+2]-g-F+Z+ke+nt[Me])*pe),tt[Me]=g+Dr(.003,(r.p[Me*3+2]-g+F+Z-.86*ke+ne[Me])*pe)}}}function rt({g:I,s:k}){let B=I.attributes.position.array,F=k<0?tt:Qe,Z=k<0?ne:nt,pe=k<0?X:1-X,Me=3*Dr(1,Math.round(pe*63));I.setDrawRange(0,6*(G-1)*Me);for(let ue=0;ue<=Me;ue++){let be=Math.floor(ue/3),Ee=ue%3,ke=(be+[0,.19,.82][Ee])/(Me/3),ae=ke+.0017*Tt(be*.785398)*Tt(ke*gn),ve=(1-ae)*(.008+.014*pe),Ge=.0041*Tt(be*.77)+.0022*xn(be*2.71)+.0031*Tt(ae*11)+83e-5*(be%8-3.5),Ce=ue===Me?0:Ee===0?-87e-5:42e-5,xt=.116*(1-ae),et=Ge*(1-ae*ae*ae*ae);for(let bt=0;bt<G;bt++){let lt=P[bt],Dt=3*(ue*G+bt),Wt=a.p[lt*3],Qt=a.p[lt*3+1],Bt=lt%(i+1)/i,Ye=ae*Z[lt]*.23,In=xt*vs(-8*Bt)+Bt*(ve+et+Ce+Ye);B[Dt]=k*(Wt+In)*de,B[Dt+1]=Qt*(1+Ye*.33+.58*Ce+5e-4*(1-ae)+.53*et+46e-5*Tt(be*1.2+3*Wt)*(1-ae));let Dn=_s(.55*(F[lt]-g),.004*(1-vs(-4*Wt))+.014*Bt**4);B[Dt+2]=g+Se*(Wt+In)+ae*(F[lt]-g-Z[lt]-.0036*_s(1,Z[lt]*1e3))+(ae**5-ae)*Dn}}Sa(I,G,Me+1,k)}let qt=new Float32Array(153),R=!1,yt=0,it=1,H=.18;function j(I){if(!n.elastic)return;let k=Math.acos(1-2*(R?1-I:I))*48/gn,B=Math.min(47,Math.floor(k)),F=k-B,Z=n.elastic[B],pe=n.elastic[B+1],Me=R?-1:1;for(let ue=0;ue<153;ue++)qt[ue]=Me*(Z[ue]+F*(pe[ue]-Z[ue]))}function le(I,k){let B=I*16,F=k*8,Z=Math.min(15,B|0),pe=Math.min(7,F|0),Me=B-Z,ue=F-pe,be=pe*17+Z,Ee=qt;return(Ee[be]*(1-Me)+Ee[be+1]*Me)*(1-ue)+(Ee[be+17]*(1-Me)+Ee[be+18]*Me)*ue}function oe({s:I,geo:k,verso:B,thicken:F},Z,pe,Me,ue,be){let Ee=k.attributes.position.array,ke=Tt(gn*Z),ae=gn*Z,ve=Me?1:-1;ue&&(pe*=Math.abs(xn(ae)),j(Z));let Ge=.66*Xc(pe),Ce=.052,xt=gn*.952*Math.pow(pe,.53);for(let et=0;et<=s;et++){let bt=et/s,lt=0,Dt=0,Wt=0;for(let Qt=0;Qt<=i;Qt++){let Bt=Qt+et*(i+1),Ye=Bt*3,In=Qt/i,Dn=a.p[Ye],M=a.p[Ye+1],z=0,J=(Dn+ve*M-3.371+Ge)*Math.SQRT1_2;if(pe>0&&J>0){let Y=_s(xt,J/Ce),O=Dr(0,J-Ce*Y),ge=(Ce*Tt(Y)+O*xn(Y)-J)*Math.SQRT1_2;Dn+=ge,M+=ve*ge,z=Ce*(1-xn(Y))+O*Tt(Y)}if(ue){if(!Qt)lt=Dn*de*(1-2*Z),Dt=Qe[Bt]*(1-Z)+tt[Bt]*Z+Dn*Se,Wt=me;else{let ge=a.p[Ye]-a.p[Ye-3],ye=In-.5/i,Oe=(Qe[Bt]-Qe[Bt-1])/ge+Se,Ne=(tt[Bt]-tt[Bt-1])/ge+Se,we=Math.atan2(Oe,de),Ke=gn-Math.atan2(Ne,de),Je=ke*((1.67*xn(ae)+.94)*(ye-.44)+.37*Tt(gn*(1.45*ye-.48*Z))-.17),ct=(H-.5)*2*(bt-.5),vt=R?1-Z:Z,Ut=ke*((.24+.49*ye)*ct+.086*Tt(3*ae+1.4*ye)),St=.175*ke*ye**2*Tt(16*vt-4.2*ye-3*ct)*Math.exp(-2.9*(vt-.73)**2),wt=.062*ke*ye**3*Tt(6*ae+3*bt+2*ye);Wt=we*(1-Z)+Ke*Z+it*(.87*Je+(R?-1:1)*(.87*Ut+St)+wt+le(ye,bt)*(.24+.76*ye))*(1-vs(-8*ye))*(1-.48*me),Wt=Math.max(we,Math.min(Ke,Wt));let Xe=ge*((1-Z)*Xc(de*de+Oe*Oe)+Z*Xc(de*de+Ne*Ne));lt+=Xe*xn(Wt),Dt+=Xe*Tt(Wt)}let Y=me+(gn-2*me)*Z,O=Dn-a.p[Ye];Z>.5&&(z=-z),Ee[Ye]=lt+O*xn(Y)-z*Tt(Y),Ee[Ye+1]=M+(.5-H)*.125*ke*In**1.65*(.68+.18*xn(gn*bt))+.012*Tt(2*ae)*In*In,Ee[Ye+2]=Dt+O*Tt(Y)+z*xn(Y)+be}else{if(!be&&I===(R?-1:1)&&yt){let Y=1-Math.abs(bt-H);z+=yt*(.078*In**4*Y**3+.015*In**3*Y),Dn-=yt*.0031*In**4*Y**4}Ee[Ye]=I*(Dn*de-z*Se),Ee[Ye+1]=M,Ee[Ye+2]=(I<0?tt[Bt]:Qe[Bt])+Dn*Se+z*de+be}}}Sa(k,i+1,s+1,I),B&&F()}let fe={};function Be(I){Ae(),Pe&&He(0),I.cover&&wa(d,I.cover);let k=Zi(I.fraction),B=Zi(I.open),F=Zi(I.curve),Z=X!==k||fe.open!==B||Re!==F,pe=Zi(I.foldL),Me=Zi(I.foldR),ue=I.turn!=null;X=k,Re=F,me=.47*B,de=xn(me),Se=Tt(me),H=Zi(I.grip??.18),R=I.direction===-1,it=.36+Zi(I.flexLeaf??.64);let be=ue?R?1-I.turn:I.turn:0,Ee=yt;if(yt=ue?it*(Math.min(1,be*17)*Math.exp(-((be-.105)**2)/.0067)+.15*Math.exp(-((be-.29)**2)/.0012)):0,Z){for(let{obj:ke,side:ae}of u)ke.rotation.y=-ae*me,ke.position.set(ae*g*Se,0,g*(1-de));p.forEach(ke=>ke()),Ve(),te.forEach(rt),se.forEach(De)}for(let[ke,ae,ve,Ge,Ce,xt,et,bt,lt,Dt]of[[w,y,pe,!!I.upperL,fe.l,fe.ul,I.left,I.leftBack,I.leftUnder,1],[S,E,Me,!!I.upperR,fe.r,fe.ur,I.right,I.rightBack,I.rightUnder,0]]){C(ke,et,bt),(Z||Ee!==yt||ve!==Ce||Ge!==xt)&&oe(ke,Dt,ve,Ge,!1,0);let Wt=ve>0||!!(yt&&ke.s===(R?-1:1));ae.source=lt,ae.face.visible=Wt,Wt&&(wa(ae.face,lt),(Z||!Ce||Ee!==yt)&&oe(ae,Dt,0,!1,!1,-.0035))}A.rim.visible=A.face.visible=A.verso.visible=ue,ue&&(C(A,I.front,I.back),oe(A,Zi(I.turn),Zi(I.turnFold),!!I.turnUpper,!0,.00195)),fe={open:B,l:pe,r:Me,ul:!!I.upperL,ur:!!I.upperR}}function Ue(I){t.updateWorldMatrix(!0,!0);let k=I.intersectObjects(L,!1)[0];if(!k)return null;if(I.ray.direction.z>0){let Z=I.intersectObjects(u.map(pe=>pe.obj),!1)[0];if(Z&&Z.distance<k.distance)return null}let B=k.object===w.face||k.object===w.verso?-1:1,F=B<0?1-k.uv.x:k.uv.x;return(k.object===w.verso||k.object===S.verso)&&(F=1-F),{side:B,u:F,v:k.uv.y,point:k.point}}function T(I){let k=A.geo.attributes.position.array;for(let B=0;B<3;B++)for(let F=0;F<7;F++){let Z=3*(Math.round(B*s/2)*(i+1)+Math.round(F*i/6));I[7*B+F].set(k[Z],k[Z+2])}}function v(I){let k=Math.round(s/2)*(i+1)+i;I.set(tt[k]-ne[k],Qe[k]-nt[k])}let U=new Map,q=[new Float32Array(3*h),new Float32Array(3*h)],Q=new W,K=new Ct;function Ae(I){for(let[k,{page:B,under:F,visible:Z,saved:pe}]of U)I&&I!==k||(B.geo.attributes.position.array.set(pe),Sa(B.geo,i+1,s+1,B.s),B.thicken(),F.face.visible=Z,U.delete(k))}function ie(I){if(!I){Ae();return}let k=Array.isArray(I)?I:[I];for(let B of U.keys())k.some(F=>F.side===B)||Ae(B);for(let B of k)Fe(B)}function Fe(I){if(I.progress<=.078||I.progress>=.53){Ae(I.side);return}let{side:k,reversed:B,matrix:F,twist:Z,curl:pe,progress:Me}=I,ue=k<0?w:S,be=k<0?y:E,Ee=ue.geo.attributes.position.array,ke=ue.geo.attributes.uv.array,ae=q[k<0?0:1];U.has(k)||(ae.set(Ee),U.set(k,{page:ue,under:be,visible:be.face.visible,saved:ae}),be.face.visible||(wa(be.face,be.source),oe(be,0,0,!1,!1,-.0035)),be.face.visible=!0),t.updateWorldMatrix(!0,!1),K.copy(t.matrixWorld).invert().multiply(F);let ve=B?-1:1;for(let Ge=0;Ge<h;Ge++){let Ce=ve*(2*ke[Ge*2]-1),xt=2.8*(ke[Ge*2+1]-.5),et=pe+Z*xt,bt=Ce*et,lt=Math.abs(et)<1e-4?Ce:Tt(bt)/et,Dt=Math.abs(et)<1e-4?0:2*Tt(bt*.5)**2/et;Q.set(lt,xt,Dt+ve*.0025).applyMatrix4(K);let Wt=Ge%(i+1)/i,Qt=.078+.055*(1-Wt),Bt=Ze((Me-Qt)/(.35-Qt)),Ye=3*Ge;Ee[Ye]=ae[Ye]+(Q.x-ae[Ye])*Bt,Ee[Ye+1]=ae[Ye+1]+(Q.y-ae[Ye+1])*Bt,Ee[Ye+2]=ae[Ye+2]+(Q.z-ae[Ye+2])*Bt+.075*Wt*Wt*Tt(gn*Bt)}Sa(ue.geo,i+1,s+1,k),ue.thicken()}let Pe=0,ce=[];function Te(){let I=(k,B,F=0,Z=!1,pe=null)=>{let Me=k.attributes.position.array,ue=Z?k.drawRange.count/(6*(G-1))+1:s+1,be=Z?G:i+1,Ee=Me.slice(0,ue*be*3),ke=new Float32Array(Ee.length),ae=.005+.095*(B<0?X:1-X);for(let ve=0;ve<ue*be;ve++){let Ge=ve*3,Ce=Z?P[ve%G]*3:Ge,xt=Z?Math.floor(ve/be)/(ue-1):1,et=(ae-F)*xt,bt=a.p[Ce]+.082+(Z?.003*Tt(5.2*xt*ue)*(1-xt):0);ke[Ge]=B*(bt*de-et*Se),ke[Ge+1]=a.p[Ce+1],ke[Ge+2]=g+bt*Se+et*de}ce.push({g:k,s:B,original:Ee,target:ke,width:be,rows:ue,page:pe})};for(let{g:k,s:B}of te)I(k,B,0,!0);for(let{g:k,s:B,slip:F,lift:Z}of se)F.visible&&I(k,B,.0027-.001*Z);for(let k of[w,S,y,E])k.face.visible&&I(k.geo,k.s,k.verso?0:.0035,!1,k)}function He(I){if(Pe!==I){Pe||Te(),Pe=I;for(let{g:k,s:B,original:F,target:Z,width:pe,rows:Me,page:ue}of ce){let be=k.attributes.position.array;if(!I)be.set(F);else for(let Ee=0;Ee<F.length;Ee++)be[Ee]=F[Ee]+(Z[Ee]-F[Ee])*I;Sa(k,pe,Me,B),ue?.verso&&ue.thicken()}I||(ce.length=0)}}let ze=[new Ct,new Ct],_e=new Ct,qe=new Ct,D=!1;function xe(I){if(I&&Ae(),!I&&!D)return;D=I>0;let k=.0873,B=Zi((I-.05)/.78);He(B*B*(3-2*B)),qe.makeTranslation(-.987*I,0,.068+.0204*I),qe.multiply(_e.makeRotationY(gn*I*.5)),qe.multiply(_e.makeScale(1-(1-.01435/.027)*Pe,1,1-.42*Pe)),qe.multiply(_e.makeTranslation(0,0,-.068));for(let F=0;F<2;F++){let Z=ze[F].makeTranslation(-1.0695*I,0,k);Z.multiply(_e.makeRotationY(F?0:gn*I)),Z.multiply(_e.makeTranslation(0,0,g-k)),Z.multiply(_e.makeRotationY((F?1:-1)*me*I)),Z.multiply(_e.makeTranslation(0,0,-g))}for(let F of t.children)if(F.updateMatrix(),F.matrixAutoUpdate=!D,D){let Z=F.userData.board;Z?F.matrix.premultiply(ze[Z>0?1:0]):F.matrix.premultiply(qe)}}return{group:t,update:Be,hit:Ue,sampleLeaf:T,sampleBlock:v,shut:xe,land:ie}}var Io=`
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
`,Fp=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,Np=`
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
`,Op=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function ay(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,a],o)=>{let l=r+.027*Math.sin(o*.45+n*3),c=a+.04*Math.cos(o*.23+n*3);return{x:1-i-.55*(l*Math.cos(t)-c*Math.sin(t))/e,y:.61+.55*(c*Math.cos(t)+l*Math.sin(t))}})}function Bp(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new ps(n);s.generateMipmaps=!1,s.minFilter=Xn;let r={value:new Nt(0,0,0,0)},a={value:0},o={value:new dt},l={value:s},c={value:0},h=new Nt(0,0,0,0),u={value:new dt},d=0,p=[],g=!1,x=!1;function m(w){w.getDrawingBufferSize(o.value),n.width=e.width=Math.max(112,Math.round(270*innerWidth/innerHeight)),n.height=e.height=270,s.needsUpdate=!0,f(p)}function f(w){let S=n.width,y=n.height;t.fillStyle="black",t.fillRect(0,0,S,y);for(let E of w){if(E?.length!==21)continue;let A=Math.max(.4,Math.min(1.65,el(E,S/y).size*4.8)),C=_=>(1-E[_].x)*S,L=_=>E[_].y*y;i.clearRect(0,0,S,y),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let b=(_,P,G=!1)=>{i.lineWidth=P*A,i.beginPath();for(let $ of _)i.lineTo(C($),L($));G&&(i.closePath(),i.fill()),i.stroke()};b([0,1,2,5,9,13,17],21,!0);for(let _ of[1,5,9,13,17])b([_,_+1,_+2],_===1?15:12),b([_+2,_+3],_===17?8:10);i.lineWidth=35*A,i.beginPath(),i.moveTo(C(0),L(0)),i.lineTo(C(0)+(C(0)-C(9))*4,L(0)+(L(0)-L(9))*4),i.stroke(),t.filter="blur("+(3.6+Math.max(0,1.55-A)*5.5)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:a,bufferSize:o,palmMask:l,handAmount:c,seamLight:u},resize:m,hands(w){p=w,f(w),c.value=w.length?1:0},light(w){h.set(+(w===4),+(w===5),+(w===6),+(w===7)),x||(r.value.copy(h),x=!0)},step(w){let S=r.value.clone().sub(h).length();return S>0&&r.value.lerp(h,S<5e-4?1:1-Math.exp(-w/163)),d+=w/1e3,a.value=2.86*Math.sin(d*.74),S>0||r.value.z>0},demo(w){let S=Math.min(1,(w?.t||0)/7.6);u.value.set(w?.macro||0,-1.12+1.88*S*S*(3-2*S)),!p.length&&w?.shadow?(f([ay(w.t,innerWidth/innerHeight)]),c.value=w.shadow,g=!0):g&&(g=!1,f(p),c.value=p.length?1:0)}}}var qc=(n,e,t,i,s)=>Math.min(e*(.918-.065*i)/2.8,n*(s?.88:.84)/(t?4:2));function zp(n,e,t,i,s,r,a){let o=t*qc(e/t,a?.96:Ko(e,t,!0),i,s,r),l=Math.max(0,n.zoom-1)*o,c=l*(i?2:1),h=l*1.4;n.panX=Math.min(c,Math.max(-c,n.panX)),n.panY=Math.min(h,Math.max(-h,n.panY))}function kp(n){let e=Array.from({length:n},()=>({})),t=Array.from({length:n},()=>({})),i=new Array(n).fill(null);return(s,r,a,o,l)=>{let c=l.number-1,h=e[c];if(l.side>0)return h;let u=s.seek,d=t[c];if(i[c]!==u&&(u&&Object.assign(d,h),i[c]=u),Nu(h,s,c+1,r,a,o,l),u&&d.scale){let p=Ze(u.phase);for(let g in h)h[g]=d[g]+(h[g]-d[g])*p}return h}}function Nu(n,e,t,i,s,r,a=null){let o=15.96*s*.91,l=15.96*r,c=e.fan,h=e.ring,u=Ze(h/(c+h||1)),d=e.spread,p=e.pitch,g=t-e.fanAt,x=Math.abs(g),m=1-Math.exp(-x*(.19+.23*d)),f=Math.sign(g)*(.74*m+.26*x/Math.max(1,i-1)),w=Math.min(l*(a?.68:.74),o*(a?.491:.78)),S=(o*.5-w*(a?.53:.38))*(.58+.42*d),y=f*S,E=w*(.096-(.19+.16*d)*f*f),A=6.4-(a?8.2:5.3)*m-.071*x,C=w*(1-.32*Math.abs(f)),L=i/2,b=uh(t-e.ringAt,i),P=1.48*(Math.tanh(.276*b)/Math.tanh(.276*L))+(Math.PI-1.48)*b/L,G=Math.sin(P),$=Math.cos(P),ee=(1-$)/2,re=Math.min(l*(a?.51:.56),o*(a?.47:.735))*(1-.66*Math.tanh(Math.abs(b)*.19)),te=G*o*(.37+.03*p),he=l*(-.14+ee*(.26+.26*p)),X=6.4-ee*21-(a?3.5*Math.tanh(Math.abs(b)*.55):0),me=1-Ze((Math.abs(b)-.2)/2.8),de=(nt,ne)=>nt+(ne-nt)*u,Se=de(Math.exp(-x*1.1),me),Re=e.marks.get(a?.first||t)?.lift||0,Qe=Math.max(0,Re-.19);n.z=de(A,X)+Qe*1.45;let tt=1-n.z/36;return n.x=de(y,te)*tt,n.y=(de(E,he)+Qe*l*.073)*tt,n.scale=de(C,re)/2.8*tt,n.rx=de(.055+.135*f*f,.04+ee*(.09+.38*p)),n.ry=de(-f*(.65+.37*d),-1.16*G),n.rz=de(-f*(.49+.54*d),-.14*G),n.curl=.047+.124*(1-Se),n.focus=Se,n.shade=de(.51+.49*Math.exp(-x*.34),.39+.34*(1-ee)+.27*me)+Qe*.27,n}var{sin:Ht,cos:Fi,PI:tn,max:Js,min:Ji,abs:Ta}=Math,Lt=(n,e,t)=>n+(e-n)*t,ii=W,oy=`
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
 }`,ly=`
 ${Io}
 uniform sampler2D ink,verso,fibres,otherHalf;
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
   // The reverse of a floating spread reads left to right too.
   if(back&&abs(joinSide)>.5)printRGB=texture2D(otherHalf,st,1.55*defocus).rgb;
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
   if(joinSide*(paperUV.x-.5)<0.)edge.x=10000.;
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
 }`;function cy(n,e,t){let s=Js(24,n*6),r=Array.from({length:Js(2,n)},()=>new ii),a=new yr(r,!1,"catmullrom",.42),o=new Yn,l=[],c=new $t(new Float32Array((s+1)*9*3),3).setUsage(Tr),h=new $t(new Float32Array(c.array.length),3).setUsage(Tr),u=new $t(new Float32Array(c.array.length),3),d=[],p=[];for(let E=0;E<9;E++)d.push(Fi(2*tn*E/9)),p.push(Ht(2*tn*E/9));for(let E=0;E<=s;E++)for(let A=0;A<9;A++){let C=E*9+A,L=E*9+(A+1)%9,b=.9+.1*Fi(A*6*tn/9+E*.89);u.setXYZ(C,b,.027*b,.006*b),E&&l.push(C-9,L-9,C,L-9,L,C)}o.setAttribute("position",c),o.setAttribute("color",u),o.setAttribute("normal",h),o.setIndex(l);let g=new en(o,new Cn({side:fn,vertexColors:!0,uniforms:{lightDir:e,mist:t},vertexShader:`varying vec3 yarn,axis; varying float depth;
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
   }`}));g.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",g.frustumCulled=!1;let x=new ii,m=new ii,f=new ii,w=new ii,S=new ii;function y(E,A=n){if(g.visible=E>1e-4&&A>1,!!g.visible){a.points.length!==A&&(a.points=r.slice(0,A)),a.getPoint(0,x),w.set(0,0,1);for(let C=0;C<=s;C++){a.getPoint(Ji(1,(C+1)/s),m),C<s&&f.subVectors(m,x).normalize(),Math.abs(f.dot(w))>.99&&w.set(0,1,0),S.crossVectors(f,w).normalize(),w.crossVectors(S,f);for(let L=0;L<9;L++){let b=d[L],_=p[L],P=b*w.x+_*S.x,G=b*w.y+_*S.y,$=b*w.z+_*S.z;h.setXYZ(C*9+L,P,G,$),c.setXYZ(C*9+L,x.x+E*P,x.y+E*G,x.z+E*$)}x.copy(m)}c.needsUpdate=h.needsUpdate=!0}}return{mesh:g,points:r,update:y}}function Vp(n,e,{uniforms:t={},fibres:i=null,reverse:s=[]}={}){let r=new Si;r.name="\u0420\u0430\u0437\u043B\u0451\u0442";let a=new Xs(2,2.8,.005,24,16,1),o=new wi(4,4.8);function l(){return new Cn({transparent:!0,depthWrite:!1,uniforms:{penumbra:{value:0},opacity:{value:0},width:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;
   uniform float opacity,width,penumbra;
   void main(){
    vec2 q=abs(v-.5)*vec2(4.,4.8)-vec2(width,1.394);
    float d=length(max(q,0.))+min(0.,max(q.x,q.y));
    float radius=max(penumbra,fwidth(d));
    float contact=1.-smoothstep(-.52*radius,.58*radius,d);
    float ambient=1.-smoothstep(-radius,1.6*radius,d);
    gl_FragColor=vec4(0.,0.,0.,opacity*mix(ambient,contact,.52));
   }`})}let c={value:0},h={value:0},u={value:new ii},d={value:new at},p={value:1},g={value:0},x=e.map(H=>{let j=new Zt(H);return j.colorSpace=on,j.anisotropy=4,j.needsUpdate=!0,j}),m=n.flat().map(H=>{let j=x[H-1],le=x[s[H]-1],oe=new Cn({vertexShader:oy,fragmentShader:ly,uniforms:{beforeLeaf:{value:new Ct},afterLeaf:{value:new Ct},bendPair:{value:new Nt},proximity:{value:new dt},...t,onTable:c,glass:h,verso:{value:le||j},otherHalf:{value:j},hasBack:{value:+!!le},fibres:{value:i},picked:{value:0},ink:{value:j},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},opacity:{value:1},joinSide:{value:0},lightDir:u,tint:d,gain:p,mist:g}}),fe=new en(a,oe);return fe.name="\u041B\u0438\u0441\u0442 "+H,fe.userData.page=H,r.add(fe),fe}),f=m.map(()=>{let H=new en(o,l());return H.visible=!1,r.add(H),H}),w=m.length,S=cy(w,u,g);r.add(S.mesh);let y=new ii,E=new ii,A=new qn,C=new ti(0,0,0,"ZYX"),L=new ti(0,0,0,"YXZ"),b=new qn,_=new qn,P=new ii(0,0,1),G=m.map(()=>new Ct),$=new at,ee={},re=new qn,te=new ii,he=kp(n.length),X=new ii,me=new ii(0,1,0),de=new qn;function Se(H,j,le,oe,fe,Be){j.multiply(de.setFromAxisAngle(me,-le*oe));let Ue=Ta(Be)<1e-4?1:Ht(Be)/Be,T=Ta(Be)<1e-4?0:(1-Fi(Be))/Be;H.add(X.set(le*(Ue+6e-4),0,-T).applyQuaternion(j).multiplyScalar(fe))}let Re,Qe,tt,nt,ne,se,De=new Float32Array(w).fill(NaN),$e=new Float32Array(w),Ve=Array.from({length:w},(H,j)=>j),rt=n.map(H=>H[0]-1);function qt(H){let j=H.marks,le=se?rt:Ve,oe=se?Qe:Re;le.sort((fe,Be)=>(j.get(fe+1)?.order||0)-(j.get(Be+1)?.order||0)||fe-Be);for(let fe=0;fe<le.length;fe++){let Be=le[fe],Ue=oe[Be],T=j.get(Be+1),v=0;if(T?.order)for(let U=0;U<fe;U++){let q=le[U],Q=j.get(q+1),K=se?Ue.span+oe[q].span+.02:2.02,Ae=Ta((Ue.x-oe[q].x)/Ue.scale+T.x-(Q?.x||0));if(Ae>=K)continue;let ie=Ta((Ue.y-oe[q].y)/Ue.scale+T.y-(Q?.y||0));if(ie>=2.82)continue;let Fe=Ze(Ji(K-Ae,2.82-ie)/.08);v=Js(v,Fe*($e[q]+.035+.19*(Q?.lift||0)))}$e[Be]=v+.56*(T?.lift||0)+1.2*Ht(tn*Ze(T?.turn||0))}}function R(H,j,le,oe,fe){let Be=null,{expanded:Ue,clock:T,travel:v=0,weights:[U,q,Q],page:K,rx:Ae,ry:ie,flex:Fe}=H,Pe=Ze(Ue),ce=H.desk,Te=(ce?.level||0)*U;se=ce?.sequence;let He=se?n.length:w,ze=se&&U<.5,_e=Ze((ce?.fan||0)+(ce?.ring||0));c.value=Te*Pe*(1-_e),h.value=(ce?.glass||0)*c.value,(j!==tt||le!==nt)&&(tt=j,nt=le,Re=ud(n,j,le),Qe=n.flatMap(ae=>{let ve=Re[ae[0]-1],Ge=Re[ae.at(-1)-1],Ce={...ve,x:(ve.x+Ge.x)*.5,span:ae.length};return ae.map(()=>Ce)}),ne=Re.map((ae,ve)=>ve).sort((ae,ve)=>Re[ae].row-Re[ve].row||(Re[ae].row%2?ve-ae:ae-ve))),u.value.fromArray(oe.loc).normalize(),d.value.set(oe.key).lerp($.set(oe.edge),.11),p.value=fe,g.value=.91*q,r.rotation.set(Ae*Pe,ie*Pe,0,"YXZ");let qe=j<.88,D=qe?Ji(le*.695,j*.88):Ji(1.28,le*1.32,j*.536),xe=Ji(1,j/.95),I=Ze((Ji(q,Ue)-.45)/.55),k=Js(0,He-(se?16:28))*.5*(1-Fi(v*.236))*I,B=1-(1-q)**2,F=4*q*(1-q),Z=1-.19*Ht(tn*Ue)**2,pe=ce?.held||ce?.hover,Me=(se?Qe:Re)[pe-1],ue=ce?.marks.get(pe),be=0;if(Te>0){qt(ce);for(let ae of ce.marks.values())be=Js(be,Ze(ae.focus))}for(let ae=0;ae<w;ae++){let ve=m[ae],Ge=ae+1,Ce=ve.material.uniforms,xt=se?.pages[Ge],et=xt?Qe[ae]:Re[ae],bt=xt?.first||Ge,lt=xt?.side||0,Dt=(xt?.number||Ge)-1,Wt=Dt/Js(1,He-1),Qt=ce?.marks.get(bt),Bt=ce?.selected===bt,Ye=Ze(Qt?.focus||0),In=Qt?.lift||0,Dn=lt&&Bt&&ce.crease||0;Ce.joinSide.value=lt;let M=et.x+(Qt?.x||0)*et.scale,z=et.y+(Qt?.y||0)*et.scale,J=Me&&!ce.close?Math.exp(-((Me.x+(ue?.x||0)*et.scale-M)**2+(Me.y+(ue?.y||0)*et.scale-z)**2)/(et.scale**2*9)):0,Y=s[Ge],O=f[ae];Ce.ink.value=(Bt||Ye)&&H.hd?.(Ge)||x[ae],Ce.otherHalf.value=(Bt||Ye)&&lt&&H.hd?.(Ge-lt)||x[ae-lt],Ce.verso.value=(Bt||Ye)&&Y&&H.hd?.(Y)||x[Y-1]||x[ae],Ce.focal.value=c.value*Ye,Ce.defocus.value=Te*Pe*be*(1-Ye)*Ze((Ue-.58)/.42),Ce.picked.value=H.pointed===bt?1:Bt&&H.t==null?c.value*(1-Ye)*Ze((Ue-.7)/.3):0,Ce.opacity.value=1,ve.material.polygonOffset=!1,Ce.proximity.value.set(0,0),ve.material.transparent=h.value>.001,ve.material.depthWrite=!ve.material.transparent;let ge=H.anchor===bt,ye=Ta(bt-K)/w,Oe=H.anchor&&!ge,Ne=Oe?.32+.27*ye:.035+.257*ye,we=Ze((Ue-Ne)/(Oe?.635-.25*ye:.68));ve.visible=we>2e-4;let Ke=!!(!xt&&Qt?.back&&Y),ct=ge?lt||((Ke?Y:Ge)===K?-1:1):bt<=K?-1:1,vt=lt?bt<K?-1:1:ct,Ut=lt?0:ct,St=Ht(tn*we),wt=Wt*tn*2.35-T*.66-.91,Xe=Fi(wt),zt=.35*Ht(T*.71+et.x*.22+et.row*.63),At=Dt*.604+v*.19,Ln=(1-I)*(1-Ze((Dt-k)/18)),ns=4.72+.38*Ht(Dt*.158+T*.55)+Ln*3.1,Vn=36-(12.4+(Dt-k)*(se?1.19:.765))*xe,Rs=At-tn/2;if(H.t!=null){let _t=H.t<26.9?0:7.643999999999999;De[ae]=Math.round((Dt*.604+_t*.19-tn/2)/(2*tn))}else(q===0||q===1&&we===1||Number.isNaN(De[ae]))&&(De[ae]=Math.round(Rs/(2*tn)));let kt=qe?17.1:20.1,Hn=(Wt-.5)*kt+.55*Ht(wt),Gn=3.1*Ht(wt)+.41*Ht(2*wt+.34),En=4.05*Xe,Un=(qe?-Gn:Hn)*D*Z,Va=(qe?Hn:Gn)*D*Z,is=et.x,Pm=et.y+zt*.21;y.set((is*U+Un*Q)*(1-q)+ns*Fi(At)*xe*B,(Pm*U+Va*Q)*(1-q)+ns*Ht(At)*xe*B,(zt-et.x**2*.008)*U+(Vn-16*Ln)*q+En*Q);let Im=(U*et.scale+q*xe*(se?1.035:1.29)+Q*D*Z*(se?1.02:1.27))*(1-.44*F),Dm=.07*Ht(T+et.row)*U-.46*q,Lm=-et.x*.015*U+.2*q,Um=.012*Ht(T+et.x*.21)*U;if(A.setFromEuler(C.set(Dm*we,Lm*we,(Um+(Rs-2*tn*De[ae])*q)*we)),Q){let _t=kt/(2.35*tn)+.55*Xe,Vt=3.1*Xe+.82*Fi(2*wt+.34),jn=-4.05*Ht(wt);b.setFromEuler(L.set(Math.atan2(Vt,Math.hypot(_t,jn))*Q*we,Math.atan2(-_t,-jn)*Q*we,(.54*Xe+.19*Ht(wt+.73))*Q*we)),qe&&b.premultiply(_.setFromAxisAngle(P,tn/2*Q*we)),A.premultiply(b)}let $o=Ht(Dt*.145+4.4*we);ve.position.set(Lt(Ut,y.x,we)+St*(vt*(qe?.31:.92)+.24*$o),y.y*we+St*.69*Ht(Dt*.112+we*2),Lt(.084+.025*(1-ye),y.z,we)+St*(.93+.49*$o)),ve.scale.setScalar(Lt(.984,Im,we)*(1-(qe?.21:.07)*St)),ve.quaternion.setFromEuler(C.set(0,-Ut*(H.hinge||0)*(1-we),0)).multiply(A),St&&ve.rotateY(St*(-vt*.62+.17*$o));let Ps=Lt(H.hinge||0,.04*U+.11*q+.07*Q,we)+St*.15*Fe;Ce.curl.value=(.13*U+.33*q+.21*Q+.082*Ht(Dt*.17+1.45*T))*we+St*vt*.56*Fe,lt&&(Ce.curl.value*=.45),Ce.twist.value=(.057+.035*Q)*Ht(T*1.18+Dt*.122)*we+St*.13*$o*Fe,Ce.shade.value=Lt(.59,1,we)*(.97-.21*Q*(1-Xe)-.035*Fi(Dt*.84)),H.pointed===bt&&(Ce.shade.value+=.22);let Mi=Te*we,cr=0,sd=(H.anchor?Ze((Ue-.94)/.06):Ze((Mi-.84)/.16))*(1-_e);if(O.visible=sd>.001&&Ye<.56,ve.renderOrder=Mi>.8?2+(Qt?.order||0)+(Ye>.05?1e6:0):0,Mi>0){let _t=In*.56+J*.047,Vt=Ze(Qt?.turn||0),jn=Ht(Vt*tn),Is=.012+et.scale*($e[bt-1]+.047*J),Ds=11.4*Ye;y.set(Lt(M,0,Ye),Lt(z,0,Ye),Is+Ds),ve.position.lerp(y,Mi);let Ls=Lt(et.scale,15.96*qc(j,le,lt,Dn,!1)*(1-Ds/36),Ye);if(Ps=Lt(Ps,.018+.04*Ye+.48*Dn,Mi),ve.scale.setScalar(Lt(ve.scale.x,Ls,Mi)),cr=tn*Vt*Ze(Mi),A.setFromEuler(C.set((-.12*_t-.023*J)*(1-Ye),.08*In*(1-Ye),.016*Ht(Dt*3.1)*(In+J)*(1-Ye))),ve.quaternion.slerp(A,Mi),Ce.curl.value=Lt(Ce.curl.value,(.013+.006*Fi(Dt*7)+_t*.24+jn*.34)*(1-.68*Ye),Mi),Ce.twist.value=Lt(Ce.twist.value,(.009+.028*J)*Ht(ae*.28)*(1-Ye),Mi),O.visible){let ui=Ji(1,Is/et.scale+Ye*4),ch=O.material.uniforms;ch.width.value=Js(.07,Ta(Fi(tn*Vt))),ch.penumbra.value=.067+.54*ui,ch.opacity.value=(.39-.23*ui)*sd*(1-Ze(Ye/.56))*(1-.65*jn),O.scale.set(et.scale,et.scale,1),O.position.set(ve.position.x+et.scale*(.029+.22*ui),ve.position.y-et.scale*(.041+.31*ui),-.04),O.renderOrder=1}if(Oe){let ui=Ht(tn*we);ve.position.set(Lt(Ut,y.x,we)+vt*ui*((lt?2.1:1.17)+.46*ye),y.y*we+ui*(.28*Ht(et.row*1.17)+.29*vt),Lt(.078+.042*(1-ye),Ji(y.z,1.65),we)+ui*(.55+.48*ye)),ve.scale.setScalar(Lt(.984,et.scale,we)),ve.quaternion.setFromEuler(C.set(0,-Ut*(H.hinge||0),0)).slerp(A,we),cr=tn*Vt*we,ve.rotateY(-vt*ui*.62),O.visible&&(O.position.x=ve.position.x+et.scale*.03,O.position.y=ve.position.y-et.scale*.04),Ce.curl.value=Lt(.04,Ce.curl.value,we)+ui*.28*vt*Fe,Ce.twist.value*=we}}if(_e>0&&Mi>0){let _t=xt?he(ce,He,j,le,xt):Nu(ee,ce,Dt+1,He,j,le),Vt=_e*(Oe?Ze((we-.33)/.67):Mi),jn=xt?0:Math.sin(Ze(Qt?.turn||0)*tn);xt&&(cr*=1-Vt),te.set(_t.x*(1-Ye),_t.y*(1-Ye),Lt(_t.z+jn*3.25,11.4,Ye));let Is=15.96*qc(j,le,lt,Dn,!0)*(1-11.4/36),Ds=Lt(_t.scale,Is,Ye),Ls=Lt(lt?.048:_t.curl+.16*jn,.011,Ye);re.setFromEuler(C.set(_t.rx*(1-Ye),_t.ry*(1-Ye),_t.rz*(1-Ye))),Ps=Lt(Ps,.06+.48*ce.crease*_t.focus,Vt),ve.position.lerp(te,Vt),ve.scale.setScalar(Lt(ve.scale.x,Ds,Vt)),ve.quaternion.slerp(re,Vt),_e>.5&&(ve.renderOrder=Ye>.05?1e6:2),Ce.curl.value=Lt(Ce.curl.value,Ls,Vt),Ce.twist.value=Lt(Ce.twist.value,.03*Ht(Ge*.48)*(1-Ye),Vt),Ce.shade.value=Lt(Ce.shade.value,Lt(_t.shade,1,Ye),Vt)}if(ge){let _t=Ze((1-Ue)/.29),Vt=Ze((Ue-.145)/.47),jn=H.hinge||0,Is=Ke?tn:0,Ds=Lt(.984,lt?Ji(1.38,j*2.15):Ji(1.86,j*3.1),Vt);y.set(0,0,.14+jn+4.9*Vt),lt?(A.setFromEuler(C.set(-.12*Vt,0,0)),Ps=Lt(Ps,jn+.13*Vt,_t)):(y.x=ct*(1-.59*Vt),A.setFromEuler(C.set(-.12*Vt,-ct*(jn+.13*Vt),0))),ve.position.lerp(y,_t),ve.scale.setScalar(Lt(ve.scale.x,Ds,_t)),ve.quaternion.slerp(A,_t),cr=Lt(cr,Is,_t),ve.renderOrder=1000001,Ce.curl.value=Lt(Ce.curl.value,.086*Vt,_t),Ce.twist.value*=1-_t,Ce.shade.value=Lt(Ce.shade.value,1,_t),ve.visible=Ue>.136,Ke&&Y!==Ge&&(Ce.verso.value=H.hd?.(Y)||x[Y-1])}if(cr&&ve.rotateY(cr),ze&&lt<=0&&(E.set(0,-1.391,0).applyQuaternion(ve.quaternion).multiplyScalar(ve.scale.x).add(ve.position),S.points[Dt].set(0,-.55+1.1*Wt,.108).lerp(E,Pe)),lt&&(Ce.twist.value=0,Se(ve.position,ve.quaternion,lt,Ps,ve.scale.x,Ce.curl.value),O.visible&&(O.position.x+=X.x,O.position.y+=X.y,O.material.uniforms.width.value=Fi(Ps))),ge&&Ue<.53&&Ue>.078){ve.updateWorldMatrix(!0,!1);let _t={sheet:ve,side:ct,reversed:Ke,progress:Ue,matrix:ve.matrixWorld,curl:Ce.curl.value,twist:Ce.twist.value};Be=Be?[Be,_t]:_t}if(ze)continue;E.set(0,-1.388,0).applyQuaternion(ve.quaternion).multiplyScalar(ve.scale.x).add(ve.position);let rd=S.points[ae];if(rd.set(0,-.55+1.1*Wt,.108),U){let _t=Re[ne[ae]],Vt=Re[ne[ae-1]],jn=Re[ne[ae+1]],Is=_t.row%2?-1:1,Ds=Vt?.row!==_t.row?-1:jn?.row!==_t.row?1:0,Ls=_t.x+Is*Ds*_t.scale*1.34,ui=.35*Ht(T*.71+Ls*.22+_t.row*.63);E.lerp(y.set(Ls,_t.y-1.76*_t.scale+ui*.21,ui-Ls*Ls*.008),U)}rd.lerp(E,Ze(Ue))}let Ee=(.36*Q+.44*q)*Ze((Ue-.44)/.43);if(Ee>.001){for(let ae=0;ae<w;ae++)m[ae].updateMatrix(),G[ae].copy(m[ae].matrix).invert();for(let ae=0;ae<w;ae++){let ve=m[ae],Ge=ve.material.uniforms;if(!ve.visible)continue;let Ce=se?.pages[ae+1],xt=Ce?.side>0?-1:0,et=Ce?n[Ce.number-2]?.at(xt)-1:ae-1,bt=Ce?n[Ce.number]?.at(xt)-1:ae+1;if(m[et]?.visible){let lt=m[et].material.uniforms;Ge.beforeLeaf.value.multiplyMatrices(G[et],ve.matrix),Ge.bendPair.value.x=lt.curl.value,Ge.bendPair.value.y=lt.twist.value,Ge.proximity.value.x=Ee}if(m[bt]?.visible){let lt=m[bt].material.uniforms;Ge.afterLeaf.value.multiplyMatrices(G[bt],ve.matrix),Ge.bendPair.value.z=lt.curl.value,Ge.bendPair.value.w=lt.twist.value,Ge.proximity.value.y=Ee}}}let ke=Ze((Js(U,q,Q)-.81)/.19);return S.update((.019*Q+.015*q+.017*U)*Ze((Ue-.8)/.18)*(1-Te)*ke,ze?He:w),Be}function yt(H){if(!Re)return null;let le=H.intersectObjects(m,!1).filter(Ue=>Ue.object.visible).sort((Ue,T)=>T.object.renderOrder-Ue.object.renderOrder||Ue.distance-T.distance)[0];if(!le)return null;let oe=le.object.userData.page,fe=se?oe-se.pages[oe].side:s[oe]||oe,Be=le.face.normal.z<-.5?fe:oe;return{page:oe,facing:Be,scale:Re[0].scale,center:le.object.getWorldPosition(new ii)}}function it(){for(let H of x)H.dispose();for(let H of m)H.material.dispose();o.dispose();for(let H of f)H.material.dispose();a.dispose(),S.mesh.geometry.dispose(),S.mesh.material.dispose(),r.removeFromParent()}return{group:r,update:R,pick:yt,dispose:it}}var Hp=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],Ea=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Gp(n,e,t=()=>{}){let i=new Gc({antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Mo,i.outputColorSpace=on;let s=new ho,r=new On(25,1,.24,120),a=Bp(),o={value:new W},l=new en(new wi(460,460),new Cn({depthWrite:!1,uniforms:{...a.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${Io}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));l.position.z=-.42,l.visible=!1,l.renderOrder=-2,s.add(l);let c=Up(e,innerWidth<700);s.add(c.group);let h=new vo(16777215,11575956,1);h.position.set(0,0,10);let u=new br,d=new br;u.castShadow=!0,u.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(u.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-43e-6,u.shadow.normalBias=.00175;let p=Mp(innerWidth<760),g={value:Sp(e)},x={value:Array.from({length:21},()=>new dt)},m={value:new dt(.14,.14)},f={value:0},w={value:.38},S={value:0};i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,d.position.set(1.3,3.9,1.58);let y=new br(16774889,0);y.position.set(-1.8,1.1,-3.8),s.add(h,u,d,y);let E=document.createElement("canvas");E.width=E.height=512;let A=E.getContext("2d");A.fillStyle="#eee",A.fillRect(0,0,512,512);let C=445,L=()=>(C=Math.imul(C,1664525)+1013904223>>>0)/4294967296;for(let H of[8,28,100,512]){let j=document.createElement("canvas");j.width=j.height=H;let le=j.getContext("2d"),oe=le.createImageData(H,H);for(let fe=0;fe<H*H;fe++){let Be=255*L();oe.data.set([Be,Be,Be,255],4*fe)}le.putImageData(oe,0,0),A.globalAlpha=H===512?.145:.058,A.drawImage(j,0,0,512,512)}let b=new ps(E);b.wrapS=b.wrapT=ia,b.repeat.set(54,54),b.anisotropy=4;let _=new en(new wi(110,110),new Ti({roughness:.92,map:b,bumpMap:b,bumpScale:.0035}));_.position.z=-.003,_.receiveShadow=!0,s.add(_);let P=Lp(e),G=P.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");P.group.visible=!1,s.add(P.group);let $=[],ee={value:new W(1,1,1)},re={value:0},te={value:0},he={value:new dt},X={value:1},me={value:null},de={value:null},Se={value:new at},Re={value:0},Qe=Array.from({length:4},()=>[]);for(let H of["surface","flux"])for(let j=0;j<4;j++){let le=new Image,oe=new Zt(le);le.src=e.maps[H][j],oe.colorSpace=on,oe.anisotropy=4,Qe[j].push(le.decode().then(()=>{oe.needsUpdate=!0,t()}).catch(()=>{})),$[j]||($[j]={}),$[j][H]=oe}let tt={},nt={value:0},ne=[];for(let H of["linen","pulp"]){let j=new Image,le=new Zt(j);le.wrapS=le.wrapT=us,le.anisotropy=6,j.src=e.surface3[H],ne.push(j.decode().then(()=>{le.needsUpdate=!0,t()}).catch(()=>{})),tt[H]=le}let se=new Zt(tt.pulp.image),De=new Zt(tt.linen.image);for(let H of[se,De])H.wrapS=H.wrapT=us,H.anisotropy=6,ne.push(H.image.decode().then(()=>{H.needsUpdate=!0,t()}).catch(()=>{}));se.repeat.set(4.18,5.852);let $e=(H,j=!1)=>{let le=H.material,oe=!!le.userData.paper,fe=!!le.userData.back,Be=H.name==="\u041D\u0438\u0442\u044C",Ue=H.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E",T=H.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||H.name==="\u041F\u0435\u0447\u0430\u0442\u044C",v=H.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")||H.userData.moving===!0,U=H.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",q=H.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",Q=H.name==="\u0421\u0433\u0438\u0431\u044B"||H.name==="\u041A\u0440\u0430\u0439",K=oe&&!v;Be&&(le.roughness=.89),oe&&(le.roughness=.77),(oe||T)&&(le.bumpMap=se,le.bumpScale=T?.032:.019),Ue&&(le.bumpMap=De,le.bumpScale=.024,le.roughness=.81);let Ae=j?"ground":Be?"cotton":Ue?"case":oe?fe?v?"turn":"leaf":"under":T?"cover":Q?"fold":U?"edges":q?"slip":"board";le.customProgramCacheKey=()=>H.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"?v?"turnEdge":"pageEdge":Ae,fe&&(le.userData.show={value:0}),le.onBeforeCompile=ie=>{Object.assign(ie.uniforms,a.uniforms,{air:o,closingAngle:f,windWeight:{value:q?H.userData.wind:1}}),(j||K)&&(ie.fragmentShader=ie.fragmentShader.replace("#include <shadowmap_pars_fragment>",p)),Object.assign(ie.uniforms,{pileHeight:m,stitchMap:g,paperTrace:x,opacityPaper:w,turnPhase:S,floorTex:me,lightTex:de,surfaceTex:{value:j||Ue?tt.linen:tt.pulp},flax:nt,flatRef:ee,layerRise:re,caseMode:te,raySlope:he,brightness:X,outerColor:Se,turnLight:Re}),fe&&(ie.uniforms.reversePrint=le.userData.back,ie.uniforms.reverseAmount=le.userData.show),ie.vertexShader=`varying vec3 worldSheet;varying float paperSpan;
`+ie.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz;paperSpan=abs(position.x);`),!v&&(oe||q||H.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(ie.vertexShader=`uniform vec3 air;uniform float windWeight;
`+ie.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),ie.fragmentShader=[wp,Io,K?bp:"",fe?"uniform sampler2D reversePrint; uniform float reverseAmount;":""].join(`
`)+`
`+ie.fragmentShader,(oe||T)&&(ie.fragmentShader=ie.fragmentShader.replace("#include <roughnessmap_fragment>",Ep)),fe&&(ie.fragmentShader=ie.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),ie.fragmentShader=ie.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...j?[Tp]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...oe||T?[Ap,v?`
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
      `:""]:[],...!Ue&&!Be&&!oe&&!T?[Cp]:[],...U?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.22-.24*valleys*rows-.1*section-.26*foot;
       outgoingLight+=incoming*vec3(.055,.048,.034)*(1.-foot)*brightness;
     `]:[],...q?["outgoingLight*=vec3(.78,.75,.71);"]:[],...Q?[`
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
     `]:[],...Ue?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],Fp,j?Op:Np,...K||q?[`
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
    `]:[],...oe||T?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
    `]:[],...T?[`
      float varnish=seamLight.x*reach*strip*(.78+.42*fibre+.32*grain);
      outgoingLight*=1.-.43*inkDepth*inkDepth*(rig.y+rig.x*.38);
      outgoingLight+=vec3(.029,.025,.02)*varnish*(.11+.89*inkDepth);
    `]:[],"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};$e(_,!0);for(let H of[c.group,P.group])H.traverse(j=>{j.isMesh&&$e(j)});let Ve=new yo,rt=null,qt=Ea[1],R=0,yt=!1;n.appendChild(i.domElement);let it={ready:H=>Promise.all([...ne,...Qe[H]||Qe[1]]),mount(H,j,le){rt?.dispose(),rt=Vp(H,j,{reverse:le,uniforms:a.uniforms,fibres:tt.pulp}),rt.group.visible=!1,s.add(rt.group)},hands:a.hands,step:a.step,leafAt(H,j){Ve.setFromCamera(new dt(2*H/innerWidth-1,1-2*j/innerHeight),r);let le=rt?.pick(Ve);if(!le)return null;let oe=le.center.project(r);return{page:le.page,facing:le.facing,scale:le.scale,x:(1+oe.x)*innerWidth/2,y:(1-oe.y)*innerHeight/2}},unmount(){rt?.dispose(),rt=null},maxAnisotropy:i.capabilities.getMaxAnisotropy(),resize(){i.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),i.setSize(innerWidth,innerHeight,!1),a.resize(i),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()},update(H){c.update(H),c.sampleBlock(m.value),P.cover(H.cover),re.value=H.binding?0:H.open,i.shadowMap.needsUpdate=!0,w.value=H.translucency??.38,S.value=H.turn==null?0:1,S.value&&c.sampleLeaf(x.value),Re.value=H.turn==null?0:Math.sin(Math.PI*H.turn);for(let j of c.group.children){let le=j.material?.userData;le?.show&&(le.show.value=le.back.value?w.value*(j.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.086+.31*Re.value:.083):0)}},light(H,j){a.light(H),H>=4&&(H=1);let le=Ea[H];qt=le,X.value=j,nt.value=H===1?1:0;let oe=_.material;oe.bumpMap=H===1?tt.linen:b,H===1&&oe.bumpMap.repeat.set(124.3,124.3),oe.bumpScale=H===1?.09:.047,oe.needsUpdate=!0,me.value=$[H].surface,de.value=$[H].flux,he.value.set(le.loc[0]/le.loc[2],le.loc[1]/le.loc[2]),Se.value.set(le.bg),u.shadow.radius=[1.42,3.55,2.65,2.94][H],i.shadowMap.needsUpdate=!0,h.color.set(le.sky),h.groundColor.set(le.base).lerp(new at(14931660),.45),h.intensity=le.fill,u.color.set(le.key),u.position.set(...le.loc),u.intensity=le.power,d.color.set(le.edge),d.intensity=le.rim;let fe=new at(le.key).multiplyScalar(le.power*u.position.z/u.position.length());fe.add(new at(le.sky).multiplyScalar(le.fill)),fe.add(new at(le.edge).multiplyScalar(le.rim*d.position.z/d.position.length())),ee.value.set(fe.r/Math.PI,fe.g/Math.PI,fe.b/Math.PI),_.material.color.set(16777215),s.background=new at(le.bg)},hit(H,j,le=!1,oe=0){let fe=(Q,K)=>(Ve.setFromCamera(new dt(2*Q/innerWidth-1,1-2*K/innerHeight),r),le?P.hit(Ve):c.hit(Ve)),Be=fe(H,j);if(!Be&&oe&&(Be=fe(H+oe,j)||fe(H-oe,j)||fe(H,j+oe)||fe(H,j-oe)),!Be)return null;let Ue=new W(-1.97,Be.point.y,Be.point.z).project(r),T=new W(1.97,Be.point.y,Be.point.z).project(r),v=(T.x-Ue.x)*innerWidth*.5,U=(Ue.y-T.y)*innerHeight*.5,q=Math.hypot(v,U);return{...Be,axis:q>1?{x:v/q,y:U/q,span:q}:{x:1,y:0,span:innerWidth}}},render(H){let{orbit:j,open:le,view:oe,show:fe}=H;a.demo(fe),o.value.set(...H.wind||[0,0,0]);let Be=fe?.macro||0,{yaw:Ue,tilt:T,zoom:v,panX:U,panY:q}=H,Q=fe?.expanded||0,K=Ze(Q),Ae=H.bindingTravel,ie=Ae?.shut??fe?.shut??0;f.value=ie,ie>0&&o.value.multiplyScalar(1-Ze(ie*3));let Fe=!Ae&&H.spine||ie>=.999,Pe=1-Ze((Q-.115)/.45),ce=!Fe&&Pe>.044;(c.group.visible!==ce||R!==ie||Pe!==c.group.scale.x)&&(i.shadowMap.needsUpdate=!0),c.shut(ie),R=ie,c.group.scale.setScalar(Pe),c.group.position.z=-5*(1-Pe),y.intensity=j?2.38:0,s.background.set(j?0:Se.value),c.group.visible=ce,P.group.visible=!!Fe,te.value=Fe?1:0;let Te=document.body.classList.contains("clean")||fe?.t!=null,He=Te?.93:Ko(innerWidth,innerHeight,j),ze=(fe?.desk?.level||0)*Ze(Q)*fe?.weights[0]*(1-Ze((fe?.desk?.fan||0)+(fe?.desk?.ring||0)))||0;l.visible=ze>.005,l.material.uniforms.lit.value=fe?.desk?.glass||0,l.material.uniforms.visibleGlass.value=ze;let _e=null;if(rt&&(rt.group.visible=Q>0,Q&&(_e=rt.update(fe,r.aspect,Te?.96:He,qt,X.value))),c.land(ce?_e:null),yt&&(i.shadowMap.needsUpdate=!0),yt=!!_e&&ce,_e&&ce)for(let Ge of Array.isArray(_e)?_e:[_e]){let Ce=Ge.sheet,xt=Ce.material;xt.uniforms.opacity.value=Ze((Q-.35)/.09),Q<.44&&(Ce.visible=Q>.35,xt.transparent=!0,xt.depthWrite=!1,xt.polygonOffset=!0,xt.polygonOffsetFactor=-2,xt.polygonOffsetUnits=-4),i.shadowMap.needsUpdate=!0}let qe=Ae?ie:+!!H.spine,D=Ae?.seam??(H.spine?oe.seam:0),xe=Ae?0:H.spine?oe.top:0,I=Math.max((2.29+.76*xe)/He,(3.98-1.62*xe)/r.aspect),k=pu.lerp,B=k(j?Math.max(3.52/He,3.93/r.aspect):I,Math.max(.76/He,1.34/r.aspect),D),F=j?ld(r.aspect,He):Math.max(3.71/He,(r.aspect<1?5.22:4.69)/r.aspect),Z=k(F,B,qe),pe=k(Z,Math.max(3.56/He,3.93/r.aspect),Ae?0:ie)/(2*Math.tan(r.fov*Math.PI/360));if(!Ae&&(K||ie)){if(Q>0){let Ce=cd(v,Q);v=Ce.zoom,U*=Ce.pan,q*=Ce.pan}let Ge=(Ce,xt)=>Ce+Vi(xt-Ce)*(K||ie);Ue=Ge(Ue,ie?-.61:0),T=Ge(T,ie?.67:0),v=k(v,ie?1.05:fe.zoom,K||ie),U=k(U,ie?0:fe.panX,K||ie),q=k(q,ie?0:fe.panY,K||ie)}if(Be>0){let Ge=Ze(fe.t/7);Ue=k(Ue,-1.29+.29*Ge,Be),T=k(T,1.351-.125*Ge,Be)}if(ie>0){let Ge=Math.sin(Math.PI*ie);v*=1-.23*Ge,q+=innerHeight*.085*Ge*Math.min(1,r.aspect)}fe?.anchor&&(T=Vi(T)*(1-Ze((Q-.065)/.31)),Ue=Vi(Ue)*(1-Ze((Q-.08)/.41)));let Me=Math.sin(Ue),ue=Math.cos(Ue),be=Math.cos(T),Ee=Math.sin(T),ke=new W(0,-.061,.12+.47*le);ke.lerp(new W(-.061-.931*D,-.048-.487*D,.087),qe),Ae||ke.lerp(new W(-.061,-.048,.087),ie).multiplyScalar(1-K),Be>0&&ke.lerp(new W(-.992,-.82+1.09*Ze(fe.t/7.9),.087),Be);let ae=.81+.18*Ze((fe?.t||0)/7.9),ve=k(k(pe,36,K),Math.max(ae,.49/r.aspect),Be);G&&(G.visible=ve/v<2.8),r.up.set(-Me*be,ue*be,Ee),r.position.set(Me*Ee*ve,-ue*Ee*ve,be*ve).add(ke),r.lookAt(ke),r.zoom=v,r.setViewOffset(innerWidth,innerHeight,-U,-q-(j&&!Te?18:0),innerWidth,innerHeight),r.updateProjectionMatrix(),_.visible=!j,i.render(s,r)}};return it.resize(),it}function Wp(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(a,o=0,l=1){if(!i||!s[a]||n.state!=="running")return;let[c,h,u,d]=s[a],p=n.currentTime,g=n.createGain(),x=n.createStereoPanner(),m=n.createBiquadFilter(),f=n.createBufferSource();m.type="bandpass",m.Q.value=a==="seam"?2.9:.82,m.frequency.setValueAtTime(h,p),m.frequency.exponentialRampToValueAtTime(u,p+c),x.pan.value=Math.max(-.95,Math.min(.95,o));let w=a==="sweep"?.26:a==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(d*l,p+w),g.gain.exponentialRampToValueAtTime(1e-4,p+c),f.buffer=e,f.connect(m).connect(g).connect(x).connect(t),f.start(p,Math.random()*.73,c),a==="shut"||a==="land"){let S=n.createOscillator(),y=n.createGain();S.frequency.setValueAtTime(a==="shut"?123:272,p),S.frequency.exponentialRampToValueAtTime(65,p+.123),y.gain.setValueAtTime((a==="shut"?.14:.022)*l,p),y.gain.exponentialRampToValueAtTime(1e-4,p+.22),S.connect(y).connect(x),S.start(p),S.stop(p+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let a=e.getChannelData(0);for(let o=0;o<a.length;o++)a[o]=(Math.random()*2-1)*(.78+.18*Math.sin(o*.0019)+.04*Math.sin(o*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}async function Xp({pages:n,total:e,source:t,split:i,fit:s,current:r,progress:a}){let o=hr(e,!1,i),l=new Array(e),c=0,h=0,u=Math.min(300,Math.max(64,Math.floor(Math.sqrt(1125e4/e))));async function d(){for(;r()&&h<o.length;){let p=o[h++];if(t){let g,x=-1;try{for(let m of p){let{ix:f,pair:w,right:S}=Ha(i,m);if(f!==x){if(g&&(g.width=g.height=1),{canvas:g}=await t.render(f,w?u*2:u,{previewOnly:!0}),!r())return;x=f}l[m-1]=s(g,w,S,u)}}finally{g&&(g.width=g.height=1)}}else for(let g of p){if(!r())return;let x=new Image;x.src=n[g-1].replace("pages/","small/");try{await x.decode()}catch{x.src+="&retry=1",await x.decode()}l[g-1]=x}r()&&a(++c,o.length)}}if(await Promise.all(Array.from({length:t?1:6},d)),r())return{rows:o,images:l}}var V=n=>document.getElementById(n),dn=n=>Array.from(document.querySelectorAll(n)),st=(n,e)=>V(n).onclick=e,hy={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",crease:"M2 5l10 4 10-4v12l-10 4-10-4ZM12 3v2m0 4v2m0 3v2m0 3v2",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",fan:"M10 3h7v17h-7zM10 18 5 5l-3 2 6 13M17 7l4 2-3 11",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function Wo(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+hy[n]+'"/></svg>'}dn("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",Wo(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var Qp=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function uy(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await Qp("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}function em(n){let e=V(n),t=JSON.parse(e.textContent);return e.remove(),t}var js=em("prints"),zu=em("photos"),Sn=(n,e,t)=>Math.min(t,Math.max(e,n)),Oo=(n,e,t)=>n+(e-n)*t,Hu=()=>innerWidth<680&&innerHeight>innerWidth,Et=null,Le="studio",ot=1,wn=null,Pn=!1,ln=js.length,pt=114,ji=Hu(),gt=1,sn=0,rn=0,_n=.31,yn=.54,ut=!0,Zn=!1,zo=!1,Zc=0,ht=null,Qs="RB",Ms=!0,Lr=0,ri=0,Rt=!1,qp,Yp,tm="",bs=null,Jc=null,Ni="single",Ou=0,Ia=new Map,vn=new Map,Ra=n=>Ia.get(n)||{amount:0,upper:!1},jt=()=>Le==="studio"||Le==="orbit"||Le==="spine",nm=()=>Le==="read"&&ji,Tn=n=>Ga(Pn,n),cn=n=>Wa(Pn,n),Jt=n=>n>=1&&n<=ln,Ai=n=>nm()?[n]:[cn(Tn(n)),cn(Tn(n)+1)],Gu={case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},zi=!1,xi=!1,er="spread",Lo=null,Jn=()=>Le==="orbit"&&(er==="case"||er==="seam");function kr(n){Ms=!!n,Lo=n?{yaw:_n,tilt:yn,ms:0}:null,V("circle").classList.toggle("on",Ms),V("circle").setAttribute("aria-pressed",String(Ms)),V("circle").title=Ms?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function sr(n,e=!1){let t=Jn(),i=Kt?.binding||{shut:+t,seam:t?Bi.seam:0,panX:sn,panY:rn,yaw:_n,tilt:yn,zoom:gt};er=n,kr(!1),Kt=null,xi=!1,ka();let s={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...Gu.seam,zoom:1.76}}[n],r={...s,panX:0,panY:0};if(lr("[data-flight]","flight",n),e&&!ki&&i.shut!==+Jn()){let a={...r,shut:+Jn(),seam:s.seam||0};Kt={ms:0,duration:1080+580*(i.seam+a.seam),from:i,to:a,binding:i}}else e&&!ki?Kt={ms:0,duration:660,from:{...Bi,panX:sn,panY:rn,yaw:r.yaw-Vi(r.yaw-_n),tilt:r.tilt-Vi(r.tilt-yn),zoom:gt},to:r}:(Jn()&&(Bi={...s}),{yaw:_n,tilt:yn,panX:sn,panY:rn,zoom:gt}=r,V("zoom").textContent=Math.round(100*gt)+"%");ut=!0}var ki=matchMedia("(prefers-reduced-motion: reduce)").matches,We=hd(ki),N=xd(ki),hn=Wp(),je=null,mi=null,$s=null,Aa=0,tr=null,si=[0,0,0],Vr={rx:0,ry:0,panX:0,panY:0,zoom:1},It={...Vr},Ks=null,vi=null,Ur=0;function Xo(n){vi={from:{...It},to:n,ms:0},im(ki?380:0)}function im(n){if(!vi)return;let{from:e,to:t}=vi,i=Ze((vi.ms+=n)/380);for(let s in It)It[s]=Oo(e[s],t[s],i);i===1&&(vi=null),V("zoom").textContent=Math.round(100*It.zoom)+"%",ut=!0}var Gt=We.tick(0),Ei=null,$n=null,Da=null,ko=0,ys=null;function Ua(){ko&&(ut=!0),ys=null,ko=0}var oi=()=>!!$n||We.active,rr=()=>oi()||We.finale;function Qc(){vi=null,Object.assign(It,Vr),V("zoom").textContent="100%",ut=!0}function dy(){if(!N.active||!N.close||vi)return;let n=N.sequence.pages[N.close].side;zp(It,innerWidth,innerHeight,n,n?N.crease:0,N.browsing,document.body.classList.contains("clean"))}function sm(n,e=innerWidth/2,t=innerHeight/2){vi=null;let i=Sn(n,.42,7),s=i/It.zoom;It.panX=It.panX*s+(e-innerWidth/2)*(1-s),It.panY=It.panY*s+(t-innerHeight/2)*(1-s),It.zoom=i,V("zoom").textContent=Math.round(100*i)+"%",ut=!0}function Br(){let n=oi(),e=We.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),V("formations").hidden=!n,V("showplay").hidden=!n||N.active||!!tr,Fa(),V("motion").disabled=!!$n||We.goal!=="out",$n?V("motion").textContent=(Ei?.count||0)+" / "+(Ei?.length||hr(ln,!1,Pn).length):V("motion").innerHTML=Wo(We.moving?"pause":"play")+(We.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C");let t=$n||(N.active?N.layout:We.target);lr("[data-form]","form",t==="glass"?"table":t),n||(V("zoom").textContent=Math.round(100*gt)+"%"),V("stage").style.opacity=Gt.dark?String(1-Gt.dark):"",ut=!0}function eh(n=!1){Da=null,Ua(),je&&Ju(),Ks=vi=null,Hr(),N.reset(),mi=null,Aa=0,$s=null,tr=null,Oa(!1),$n=null,We.reset(),Gt=We.tick(0),n&&(Ei=null,Et?.unmount()),Br()}function Wu(){if(Ei)return Ei.ready;let n=Ei={count:0,length:hr(ln,!1,Pn).length};return n.ready=Xp({pages:js,total:ln,source:wn,split:Pn,fit:$u,current:()=>Ei===n,progress:(e,t)=>{n.count=e,$n&&(V("motion").textContent=e+" / "+t),je?.loading&&(V("time40").textContent=e+" / "+t)}}).then(e=>!e||Ei!==n?!1:(n.sequence=fd(e.rows),Et.mount(e.rows,e.images,Array.from({length:ln+1},(t,i)=>gd(i,ln,Pn))),!0)).catch(e=>(Ei===n&&(Ei=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function Xu(n=!1){return!Et||!jt()||Rt||ht||Ci.active()||!V("import").hidden?!1:(Zn&&ws.resume(),hi(!1),id(),Kn("tweak"),Kn("help"),Le!=="orbit"&&Ss("orbit"),rh(),kr(!1),Jn()&&sr("spread",n),$i(""),xi=!1,ka(),!0)}async function ar(n=We.target,e=null){if(je||N.active&&n===N.layout||!N.active&&!$n&&We.goal==="out"&&n===We.target||(Hr(),!Xu(!0)))return;Da=null,Ua();let t=zr();N.leave(),mi=null,tr=Ks=null,$n=n,We.active?Xo(e?.view||Vr):Qc(),Br();let i=await Wu();$n!==n||Le!=="orbit"||($n=null,i?(N.sequence=Ei.sequence,Qo(n)?(N.enter(n,t,ln),Na(N.selected),$i(jo(n)?"\u0422\u044F\u043D\u0438 \u0432\u0431\u043E\u043A \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 \u0432\u0432\u0435\u0440\u0445 \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \xB7 F \u2014 \u0441\u0433\u0438\u0431":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u043B\u044E\u0431\u0443\u044E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F \u2014 \u0441\u0433\u0438\u0431"),We.show("archive")):(We.show(n,e),$i((n==="wave"?"\u0422\u044F\u043D\u0438 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u043B\u043D\u044B":n==="tunnel"?"\u0422\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438\u043B\u0438 \u0432\u043D\u0438\u0437":"\u0422\u044F\u043D\u0438 \u0437\u0430 \u0444\u043E\u043D \u0434\u043B\u044F \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F")+" \xB7 \u043A\u043B\u0438\u043A \u2014 \u0443\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442")),Kt?.binding?Kt.release=!0:hn.play("sweep",-.18)):kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),Gt=We.tick(0),Br(),Ot(!0))}function nr(n=!1){je||!rr()&&!n||(Hr(),Xu()&&(Ua(),Da=null,N.active&&(N.selected===Cs(pt)&&(tr={...N,marks:new Map([...N.marks].map(([e,t])=>[e,{...t}]))}),N.leave(),mi=null,Ks=null),(It.zoom!==1||It.panX||It.panY||vi)&&Xo({...Vr,rx:It.rx,ry:It.ry}),$n=null,We.gather(n),We.active||(tr=null,N.reset()),hn.play(We.active?"sweep":"seam",.24),Gt=We.tick(0),Br(),Ot(!0)))}function th(n=!1){N.active||N.selected&&We.goal==="out"&&!$n?ih(n):nr(n)}function qu(){th(We.goal!=="closed")}function fy(){$n||We.goal==="out"?th():ar()}function Yu(n){let e=Qn.indexOf($n||We.target);ar(Qn[(e+n+Qn.length)%Qn.length])}function py(n){if(im(n),dy(),Kt?.binding)return;if(ys&&We.goal==="out"&&!N.active&&!nn&&Gt.expanded===1&&(ys.ms+=n,ys.ms>=42)){ys.ms=0;let s=Cs(Et.leafAt(ys.x,ys.y)?.page||0);ko!==s&&(ko=s,ut=!0),un.style.cursor=s?"pointer":"grab"}if(N.step(n)&&(ut=!0),nn?.seeking||N.active&&Gt.expanded===1&&Gt.weights[0]===1||!We.running)return;let e=We.active,t=We.finale,i=Gt.shut;Gt=We.tick(n),!We.active&&e&&(tr=null,N.reset()),i<.96&&Gt.shut>=.96&&hn.play("shut"),V("stage").style.opacity=Gt.dark?String(1-Gt.dark):"",(e!==We.active||t!==We.finale)&&Br(),ut=!0}function Zp(n){if(Uo()){if(We.goal==="closed"){nr();return}Oi(n)}}function Uo(){return!je&&!ci&&V("thumbs").hidden&&!V("movie").open&&!V("linkSheet").open&&V("import").hidden&&!document.hidden}st("scatter",()=>ar());st("gather",()=>th());st("backForm",()=>Yu(-1));st("nextForm",()=>Yu(1));st("curtain",qu);st("motion",()=>{Zn&&ws.resume(),We.pause(),Br()});dn("[data-form]").forEach(n=>n.onclick=()=>ar(n.dataset.form));var Cs=n=>N.sequence?.pages[n]?.first??n,zr=()=>N.selected&&(N.active||We.goal==="out"&&!je)?N.selected:pt,nh=()=>N.active&&Gt.expanded===1&&Gt.weights[0]===1&&N.level>.96;function Hr(){Ur&&Ur===ri&&(ri++,Rt=!1),Ur=0}function Fa(){let n=N.active,e=N.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("browsing",N.browsing),document.body.classList.toggle("glassDesk",n&&N.lit),V("shapeTune").hidden=V("browseScrub").hidden=!N.browsing,V("deskbar").hidden=!n,!n)return;let{number:t,label:i,side:s}=N.sequence.pages[e];if(N.browsing){let o=N.layout==="ring";V("shapeTune").querySelector("span").textContent=o?"\u041D\u0430\u043A\u043B\u043E\u043D":"\u0420\u0430\u0437\u043C\u0430\u0445",zn("shapeAmount",Math.round((o?N.incline:N.aperture)*100)),V("browseScrub").max=N.count,zn("browseScrub",t),V("browseScrub").disabled=N.count===1,V("browseScrub").setAttribute("aria-valuetext",i+" \xB7 "+t+" \u0438\u0437 "+N.count)}V("tidy").title=N.browsing?"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0440\u0430\u043A\u0443\u0440\u0441 \u0438 \u0441\u0433\u0438\u0431":"\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0430",V("lightBox").classList.toggle("on",N.lit),V("lightBox").setAttribute("aria-pressed",String(N.lit)),V("examine").textContent=(N.close?"\u2212 ":"+ ")+i,V("examine").title=(N.close?"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C ":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C ")+(s?"\u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 ":"\u043B\u0438\u0441\u0442 ")+i,V("leafPrev").disabled=N.count<2||t<=1&&N.layout!=="ring",V("leafNext").disabled=N.count<2||t>=N.count&&N.layout!=="ring";let r=V("turnLeaf"),a=!!s&&N.folded;r.disabled=!s,r.title=s?a?"\u0420\u0430\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u0421\u043E\u0433\u043D\u0443\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 \xB7 F":"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043B\u0438\u0441\u0442 \u0431\u0435\u0437 \u0441\u0433\u0438\u0431\u0430",r.classList.toggle("on",a),r.setAttribute("aria-pressed",String(a)),V("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+i;for(let o of["turnLeaf","leafPrev","leafNext","examine","toSpread","tidy"])V(o).setAttribute("aria-label",V(o).title);ut=!0}var Jp;function Na(n){!Jt(n)||!N.active||(n=Cs(n),n!==N.selected&&Hr(),N.select(n),Fa(),Ot(!0),clearTimeout(Jp),N.browsing?Jp=setTimeout(()=>{N.active&&N.selected===n&&!Rt&&$p(n)},85):$p(n))}function $p(n){let e=i=>N.sequence.rows[N.sequence.pages[i].number-1],t=new Set([1,...e(n),...Ai(pt),...Ai(es(1)),...Ai(es(-1))]);for(let[i,s]of N.marks)if(s.focus>.012)for(let r of e(i))t.add(r);for(let i of vn.keys())t.has(i)||gm(i);Promise.all(e(n).map(i=>Ts(i))).then(()=>{ut=!0}).catch(()=>{N.active&&N.selected===n&&kn("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function Ki(n=N.selected){if(!N.active)return;$i(""),n=Cs(n),Hr();let e=N.close===n;if(e&&Da){let t=Da;ar(t.key,t);return}!e&&n!==N.selected&&Na(n),N.close||(Ks={...It}),N.close=e?0:n,N.held=N.hover=0,Xo(e&&Ks?Ks:Vr),e&&(Ks=null),Fa(),hn.play(e?"land":"lift")}function rm(){!N.active||!N.sequence.pages[N.selected].side||(Hr(),N.flip(),Fa(),Ot(!0),hn.play("fold",.22))}async function ih(n=!1){if(!N.selected||Rt||We.goal!=="out")return;let e=zr(),t=Ur=++ri;Rt=!0,Fr++;try{let i=new Set(Ai(e).filter(Jt)),s=Tn(e);for(let r of[s,s+1])if(Ra(cn(r)).amount)for(let a of[1,2])i.add(cn(r+(r===s?-a:a)));if(await Promise.all([...i].map(Ts)),t!==ri||zr()!==e||We.goal!=="out")return;(e!==pt||Math.cos(yn)<0)&&sr("spread"),pt=e,Ur=0,Rt=!1,za(),nr(n)}catch{t===ri&&kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{Ur===t&&(Ur=0),t===ri&&(Rt=!1)}}function am(n,e){if(!nh()||N.close||Rt||vi)return null;let t=Et.leafAt(n,e);if(!t)return null;if(N.browsing)return lm(n,e,t.page);Na(t.page);let i=Cs(t.page),s=N.leaf(i);return N.held=i,hn.play("lift",n/innerWidth*2-1),{x:n,y:e,p:i,ox:s.x,oy:s.y,scale:t.scale*innerHeight*It.zoom/15.96,cx:t.x,cy:t.y}}function om(n,e,t){if(n.browse){my(n,e,t);return}let i=N.leaf(n.p),s=Sn(e-n.x,12-n.cx,innerWidth-12-n.cx),r=Sn(t-n.y,12-n.cy,innerHeight-12-n.cy);i.dx=n.ox+s/n.scale,i.dy=n.oy-r/n.scale,ut=!0}function Vo(){N.held&&hn.play("land",0,.52),mi=null,N.preview=null,N.held=N.scrubbing=0,ut=!0}function lm(n,e,t=0){return N.hover=0,t=Cs(t),{browse:!0,x:n,y:e,p:t||N.selected,hit:t,origin:N.index,pitch:Sn(innerWidth*.064,31,96),axis:"",time:performance.now(),last:n,speed:0}}function my(n,e,t){let i=e-n.x,s=t-n.y;if(!n.axis&&Math.hypot(i,s)>6&&(n.axis=Math.abs(i)>=Math.abs(s)?"x":"y"),n.axis==="x"){let r=n.origin-i/n.pitch,a=N.count;N.scrubbing=N.layout==="ring"?((r-1)%a+a)%a+1:Sn(r,1,a),Qi(r);let o=performance.now();n.speed=(n.last-e)/Math.max(12,o-n.time),n.time=o,n.last=e,un.style.cursor="grabbing",ut=!0}else if(n.axis==="y"){!N.close&&n.hit&&N.selected!==n.hit&&Na(n.hit);let r=Sn(innerHeight*.155,72,148);N.preview=Sn((N.close?1:0)-s/r,0,1),N.held=s<-8&&!N.close?N.selected:0,ut=!0}}function gy(n,e,t){let i=n.leaf;if(N.preview=null,N.scrubbing=N.hover=N.held=0,t){Qi(i.origin);return}if(!n.moved)N.close||i.hit===N.selected?Ki():i.hit&&Na(i.hit);else if(i.axis==="x"){let s=performance.now()-i.time<85?i.speed:0,r=Math.abs(s)>.48?Sn(s*76/i.pitch,-3,3):0;Qi(i.origin-(e.clientX-i.x)/i.pitch+r)}else if(i.axis==="y"){let s=e.clientY-i.y;(N.close?s>32:s<-32)&&Ki()}ut=!0}async function xy(n){if(!Jt(n)||N.active||We.goal!=="out"||je)return;let e={key:We.target,clock:Gt.clock,travel:Gt.travel,moving:We.moving,view:{...It}};N.select(n),await ar("fan"),N.active&&N.layout==="fan"&&N.selected===Cs(n)&&!N.close&&(Da=e,Ki(n))}function Qi(n){if(!N.active)return;let e=dd(n,N.count,N.layout==="ring");e!==N.index&&Na(N.sequence.rows[e-1][0])}st("leafNext",()=>Qi(N.index+1));st("leafPrev",()=>Qi(N.index-1));V("browseScrub").oninput=()=>Qi(or("browseScrub"));V("shapeAmount").oninput=()=>{let n=ai("shapeAmount");N.layout==="ring"?N.incline=n:N.aperture=n,zn("shapeAmount"),ut=!0};st("lightBox",()=>{N.lit=!N.lit,Fa(),Ot(!0)});st("examine",()=>Ki());st("turnLeaf",rm);st("toSpread",()=>ih());st("tidy",()=>{Hr(),Ks=null,Xo(Vr),N.browsing?(N.close=N.hover=N.held=0,N.folded=!1,N.layout==="ring"?N.incline=.6:N.aperture=.68):N.clear(),Fa(),Ot(!0)});st("fpTable",()=>ts({mode:"orbit",page:Ci.page,angle:"table",look:1}));function Oa(n){V("lightMenu").hidden=!n,V("rigs").setAttribute("aria-expanded",String(n))}st("rigs",()=>Oa(V("lightMenu").hidden));dn("[data-set]").forEach(n=>n.onclick=()=>{ir(+n.dataset.set,!1),Oa(!1),Ot()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||Oa(!1)});function cm(){for(let n of dn(".sound"))n.innerHTML=Wo(hn.active?"sound":"mute"),n.setAttribute("aria-pressed",String(hn.active)),n.title=hn.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438",n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await hn.toggle(),cm()}catch{kn("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}cm();function Zu(){V("pause40").innerHTML=Wo(je.paused?"play":"pause"),V("pause40").title=je.t===40?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":je.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",V("pause40").setAttribute("aria-label",V("pause40").title),V("direct").classList.toggle("retain",je.paused||je.loading),V("time40").textContent=je.loading?"\u2026 / 40":String(Math.floor(je.t)).padStart(2,"0")+" / 40",zn("clock40",je.t)}var ku;function hm(){je&&(V("direct").classList.add("awake"),clearTimeout(ku),ku=setTimeout(()=>V("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",hm);window.addEventListener("pointerdown",hm);function Ju(){clearTimeout(ku),V("direct").classList.remove("awake");let n=je.before;je=null,V("direct").hidden=!0,document.body.classList.remove("screening"),n&&Le==="orbit"&&(sr(n.angleKey),{yaw:_n,tilt:yn,zoom:gt,panX:sn,panY:rn,view:Bi,rotateMode:xi}=n,kr(n.flight),ka(),V("zoom").textContent=Math.round(100*gt)+"%"),V("stage").style.opacity="",Et?.light(ot,ai("exposure")),ut=!0}async function um(){let n={angleKey:er,yaw:_n,tilt:yn,zoom:gt,panX:sn,panY:rn,view:{...Bi},flight:Ms,rotateMode:xi};if(je||!Xu())return;document.body.classList.contains("clean")&&As(),eh(),sr("spread"),Qc();let e=je={t:0,paused:!1,loading:!0,before:n};document.body.classList.add("screening"),V("direct").hidden=!1,Zu(),V("stage").style.opacity="0",Ot(!0);let t=await Wu();if(je===e){if(!t){Ju(),Ot(!0),kn("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}Et.light(5,1.08),e.loading=!1,qo(0),hn.play("seam",-.5)}}function qo(n,e=!1){let t=je.t,i=je.t=Sn(n,0,40);if(e)for(let[s,r,a]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&hn.play(r,a);je.frame=vd(i,pt,Ei.sequence),V("stage").style.opacity=String(1-je.frame.dark),i===40&&(je.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?Zu():zn("clock40",i),ut=!0}function $c(n){!je||je.loading||qo(n<0?dh.filter(e=>e<je.t-.2).at(-1)||0:dh.find(e=>e>je.t+.01)??40)}function dm(){je&&(Ju(),Br(),Ot(!0),V("play40").focus())}st("play40",um);st("exit40",dm);st("pause40",()=>{!je||je.loading||(je.t>=40&&qo(0),je.paused=!je.paused,Zu())});st("prevCue",()=>$c(-1));st("nextCue",()=>$c(1));V("clock40").oninput=()=>{je&&!je.loading&&qo(or("clock40"))};function vy(){try{let n=JSON.parse(localStorage.getItem("sdvig-paper-v1")||"{}");for(let e of["curve","open","flexLeaf","translucency","exposure"])Number.isFinite(n[e])&&zn(e,Sn(n[e],+(V(e).min||0),+(V(e).max||100)))}catch{}}function fm(){try{localStorage.setItem("sdvig-paper-v1",JSON.stringify(Object.fromEntries(["curve","open","flexLeaf","translucency","exposure"].map(n=>[n,or(n)]))))}catch{}}var Bi={...Gu.case},li="case",Kt=null;function pm(n,e=!0){li=n;let t=Gu[n];if(lr("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-_n),Math.cos(t.yaw-_n));Kt={ms:0,from:{...Bi,yaw:t.yaw-i,tilt:yn,panX:sn,panY:rn,zoom:gt},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else Kt=null,Bi={...t},_n=t.yaw,yn=t.tilt,gt=t.zoom||1,sn=rn=0,V("zoom").textContent=Math.round(gt*100)+"%";ut=!0}var es=n=>nm()?pt+n:od(Pn,pt,n),or=n=>Number(V(n).value),ai=n=>or(n)/100;function kn(n,e=3100){clearTimeout(qp),V("notice").textContent=n,V("notice").hidden=!1,qp=setTimeout(()=>V("notice").hidden=!0,e)}function $i(n){clearTimeout(Yp),V("caption").textContent=n,Yp=setTimeout(()=>V("caption").textContent="",6200)}function zn(n,e){let t=V(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function lr(n,e,t){dn(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function _y(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function $u(n,e,t,i=1400){let s=_y(i,Math.round(i*1.4)),r=s.getContext("2d"),a=n.width/(e?2:1),o=n.height,l=Math.min(i/a,s.height/o);return r.fillStyle="white",r.fillRect(0,0,i,s.height),r.imageSmoothingQuality="high",r.drawImage(n,e&&t?a:0,0,a,o,(i-a*l)/2,(s.height-o*l)/2,a*l,o*l),s}function mm(n,e){let t=new Zt(n.image);t.userData.page=e,t.colorSpace=on,t.anisotropy=Math.min(8,Et.maxAnisotropy),t.needsUpdate=!0,n.map=t}function Ts(n){if(!Jt(n))return Promise.resolve();if(vn.has(n))return vn.get(n).load;let e=Lr,t=wn,i=Pn,s={};return vn.set(n,s),s.load=(async()=>{let r;if(t){let{ix:a,pair:o,right:l}=Ha(i,n),{canvas:c}=await t.render(a,o?3024:2048,{previewOnly:!0});try{if(e!==Lr||vn.get(n)!==s)return;r=$u(c,o,l)}finally{c.width=c.height=1}}else{r=new Image,r.src=js[n-1];try{await r.decode()}catch{r.src=js[n-1]+"&retry=1",await r.decode()}}if(!(e!==Lr||vn.get(n)!==s))return s.image=r,Et&&mm(s,n),s})().catch(r=>{throw vn.get(n)===s&&vn.delete(n),r}),s.load}function gm(n){vn.get(n)?.map?.dispose(),vn.delete(n)}function yy(){let n=Pn?.rows?pt:Tn(pt);for(let e of vn.keys())e!==1&&(e<n-3||e>n+4)&&gm(e)}var Fr=0;async function xm(){let n=Tn(pt),e=++Fr;for(let t of[n+2,n+3,n-1,n-2].map(cn)){if(e!==Fr||Rt||ht)return;try{await Ts(t),e===Fr&&!ht&&jt()&&yi()}catch{}}}function Ho(n){return vn.get(n)?.map||null}function yi(){if(!Et)return;let n=Tn(pt),e=ht,t=e?e.left:n,i=e?e.right:n+1,s=u=>Ho(cn(u)),r=Ra(cn(t)),a=Ra(cn(i)),o=Ra(cn(e&&(e.pos<.5?e.front:e.back))),l=e?Ze((1-e.pos)/.28):1,c=e?Ze(e.pos/.28):1,h=u=>Sn((Tn(u)-(Pn===!0?1:0))/(Pn?.slots?.length||2*Math.ceil(ln/2)),0,1);Et.update({cover:Ho(1),binding:Le==="spine"||Jn(),left:s(t),right:s(i),front:s(e?.front),back:s(e?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:e?.dir,turn:e?e.pos:null,turnFold:o.amount,turnUpper:o.upper,foldL:r.amount*l,foldR:a.amount*c,upperL:r.upper,upperR:a.upper,grip:e?.grip,translucency:ai("translucency"),open:ai("open"),curve:ai("curve"),flexLeaf:ai("flexLeaf"),fraction:e?Oo(h(pt),h(e.target),e.progress):h(pt)}),ut=!0}function My(n){let e=V("toc");if(e.replaceChildren(),e.hidden=!!wn||!n.includes(2),e.hidden)return;let t=n.length;for(let[i,[s,r]]of Xa.slice(2).entries()){let a=document.createElement("a"),[o,l,c]=i<4?[72,51,0]:i<11?[137,149,4]:i<18?[197,310,11]:[59,479,18],h=l+(i-c)*21.6,u=r+" \xB7 "+s;a.href=oh({mode:"read",page:s,one:ji}),a.title=u,a.setAttribute("aria-label",u),a.draggable=!1,a.style.left=100*(n.indexOf(2)+o/432)/t+"%",a.style.top=100*h/605+"%",a.style.width=100*(408-o)/(432*t)+"%",a.style.height=100*21.5/605+"%",a.onclick=d=>{if(a.moved){a.moved=!1,d.preventDefault();return}d.ctrlKey||d.metaKey||d.altKey||d.shiftKey||(d.preventDefault(),ts({mode:"read",page:s,one:ji}))},e.append(a)}}st("contents",()=>ts({mode:"read",page:2,one:!0}));function by(){let n=V("flat").firstElementChild;n.replaceChildren();let e=Ai(pt).filter(Jt),t=e.length===1;V("flat").classList.toggle("one",t),My(e);for(let i of e){let s=vn.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.tagName==="IMG"&&(s.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}ut=!0}function vm(){if(jt()){let n=Le==="orbit"&&(je||rr())?{...Gt,...It,desk:tr||N,anchor:tr?.selected,hd:Ho,...je?.frame,pointed:je?0:ko,page:cn(Tn(pt))||pt-1,flex:ai("flexLeaf"),hinge:.47*ai("open")}:null;Et.render({yaw:_n,tilt:yn,zoom:gt,panX:sn,panY:rn,wind:si,open:ai("open"),orbit:Le==="orbit",spine:Le==="spine"||Jn(),bindingTravel:Le==="orbit"&&!je?Kt?.binding:null,view:Bi,show:n});return}if(Le==="read"){let n=V("flat").firstElementChild,e=Ai(pt).filter(Jt).length===1?5/7:10/7,t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+sn+"px,"+rn+"px) scale("+gt+")";let s=V("toc");s.hidden||(s.style.width=n.style.width,s.style.height=n.style.height,s.style.transform="translate(-50%,-50%) "+n.style.transform)}else V("shot").style.transform="translate("+sn+"px,"+rn+"px) scale("+gt+")"}function Yo(){return cn(Tn(pt)+(Qs[0]==="R"?1:0))}function Ba(){let n=Yo(),e=Ra(n);zn("fold",e.upper===(Qs[1]==="T")?Math.round(e.amount*100):0),V("fold").disabled=!Jt(n),lr("[data-corner]","corner",Qs)}function Ku(){let n=Ai(pt).filter(Jt);V("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+ln+"</small>",V("prev").disabled=!Jt(es(-1)),V("next").disabled=!Jt(es(1)),V("play").disabled=V("prev").disabled&&V("next").disabled,V("scrub").max=ln,V("goto").max=ln,zn("scrub",pt),V("layout").hidden=Le!=="read",V("physical").hidden=!jt(),V("original").hidden=!wn,V("contents").hidden=!!wn,V("zoom").textContent=Math.round(100*gt)+"%",lr("[data-view]","view",ji?"one":"pair"),Jt(Yo())||(Qs=Jt(cn(Tn(pt)))?"LB":"RB"),Ba()}function za(){ht=null,Zc=0,yy(),Ku(),Le==="read"?by():jt()&&(yi(),Ho(1)||Ts(1).then(yi).catch(()=>kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),ut=!0,Le!=="shot"&&xm(),Ot(zo)}function hi(n){zo=n,Zc=0,V("play").innerHTML=Wo(n?"pause":"play"),V("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",V("play").setAttribute("aria-label",V("play").title)}function ka(){for(let[n,e]of[["topView",zi],["rotateView",xi]])V(n).classList.toggle("on",e),V(n).setAttribute("aria-pressed",e)}function Zo(){if(oi()){Qc();return}if(Kt=null,xi=!1,ka(),Le==="spine"){pm(li,!1);return}if(Le==="orbit"){sr(er);return}sn=rn=0,gt=1;let n=Ea[ot]||Ea[1];yn=zi?0:n.tilt,_n=zi?0:n.yaw,V("zoom").textContent="100%",Ms=!0,ut=!0}function _m(){if(Le!=="studio"||Rt||ht)return;let n={yaw:_n,tilt:yn,panX:sn,panY:rn,zoom:gt};if(zi=!zi,Zo(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=_n-n.yaw;n.yaw=_n-Math.atan2(Math.sin(e),Math.cos(e)),Kt={ms:0,duration:460,from:n,to:{yaw:_n,tilt:yn,panX:sn,panY:rn,zoom:gt}}}Ot()}function sh(){Ss("studio",!1,li==="top")}function rh(){Kt&&((Le==="studio"||Le==="orbit"||Le==="spine"&&li==="top")&&((Le==="spine"||Jn())&&(Bi={...Kt.to}),{yaw:_n,tilt:yn,panX:sn,panY:rn,zoom:gt}=Kt.to,V("zoom").textContent=Math.round(gt*100)+"%",Kt=null,vm()),Kt=null)}function Es(n,e=innerWidth/2,t=innerHeight/2){if(oi()){sm(It.zoom*n/gt,e,t);return}if(Kt){let r=n/gt;rh(),n=gt*r}Le==="orbit"&&kr(!1);let i=Sn(n,.55,Le==="orbit"||Le==="spine"?12:6),s=i/gt;sn=sn*s+(e-innerWidth/2)*(1-s),rn=rn*s+(t-innerHeight/2)*(1-s),i<=1&&(sn=0,rn=0),gt=i,V("zoom").textContent=Math.round(100*gt)+"%",ut=!0}function ir(n,e=!0){let t=Le==="shot"?zu.length:8;ot=(n+t)%t;let i=Ea[ot]||{name:Le!=="shot"?Hp[ot-4]:ot===4?"\u0428\u043E\u0432":ot===5?"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442":"\u041B\u0451\u043D \xB7 \u043E\u0431\u043E\u0440\u043E\u0442"};V("lit").textContent=i.name,lr("[data-set]","set",ot),V("rigs").classList.toggle("on",ot>=4),document.body.classList.toggle("galleryLight",Le!=="shot"&&ot===4),dn("[data-light]").forEach((s,r)=>{s.classList.toggle("here",+s.dataset.light===ot),s.setAttribute("aria-pressed",+s.dataset.light===ot),s.setAttribute("aria-label",s.title)}),Et?.light(Le==="shot"&&ot>=4?1:ot,ai("exposure")),Le==="shot"&&(V("shot").src=zu[ot],V("snap").querySelector("p").textContent=ot===4||ot===5?"Blender Cycles \xB7 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A":"Blender Cycles \xB7 "+(ot===3||ot===6?"116\u2013117":ot===0?"114\u2013117":"114\u2013115")+" \xB7 \u0421\u0434\u0432\u0438\u0433",V("snap").querySelector("h2").textContent="0"+(ot+1)+"  /  "+i.name),e&&Zo(),ut=!0}function ym(n,e=!1){let t=Tn(pt),i=Tn(n),s=Math.min(t,i),r=Math.max(t,i),a=i>t?1:-1;return hn.play("lift",a*.53),{front:s+1,back:r,left:s,right:r+1,dir:a,pos:a===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:1080,grip:.18,held:e}}function Mm(n,e){n.progress<.43&&e>=.43&&hn.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,yi()}var bm=n=>Ai(n).every(e=>!Jt(e)||!!Ho(e));function ju(n){n.pending=!1,!(Rt||!Jt(n.target)||!bm(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(ht||(ht=ym(n.target,!0),ht.grip=n.hit.v),ht.held&&Mm(ht,wd(n.distance,n.span)))}async function La(n,e=!0,t=!1){if(Le==="shot"||!Jt(n)||ht||Rt||rr())return;Jn()&&sr("spread");let i=Tn(pt),s=Tn(n),r=s>i?1:-1,a=++ri;Rt=!0,Fr++;try{let o=new Set([cn(s),cn(s+1),...Ai(pt)]);for(let l of[s,s+1])if(Ra(cn(l)).amount)for(let c of[1,2])o.add(cn(l+(l===s?-c:c)));for(let l of o)if(await Ts(l),a!==ri)return;e&&jt()&&Math.abs(s-i)===2&&!matchMedia("(prefers-reduced-motion: reduce)").matches?(ht=ym(n),t&&(ht.duration=168),yi()):(pt=n,za())}catch(o){a===ri&&(console.error(o),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),hi(!1),Ku())}finally{a===ri&&(Rt=!1,ht||xm())}}function Oi(n,e=!0){if(!Zn){if(N.active){Qi(N.index+n);return}if(We.goal==="closed"){nr();return}if(oi()){Yu(n);return}if(!We.finale){if(Le==="shot"){ir(ot+n),Ot();return}if(Le==="spine"){sh();return}if(Jn()){sr("spread",!0),Ot();return}e&&hi(!1),Jt(es(n))?La(es(n)):e||hi(!1)}}}function Ss(n,e=!1,t=!1){eh(),!e&&(n==="shot"||Le==="shot")&&ot>=4&&n!==Le&&(ot=1),n==="orbit"&&!e&&(er="spread"),nn=null,_i.clear(),gi=null,Kt=null,!Et&&n==="spine"&&(n="shot",ot=4),!Et&&(n==="studio"||n==="orbit")&&(n="read"),!e&&Et&&n==="shot"&&Le==="spine"&&(ot=li==="seam"?4:5),!e&&n==="shot"&&ot===1&&pt>=116&&pt<118&&!wn&&(ot=6),ht&&(!ht.held&&ht.finish!==0&&(pt=ht.target),ht=null),Rt&&(ri++,Rt=!1),Le=n,zi=n==="studio"&&t,xi=!1,un.style.cursor="",document.body.dataset.mode=n,n!=="read"&&(V("toc").hidden=!0),dn("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),V("stage").hidden=!jt(),V("flat").hidden=n!=="read",V("shot").hidden=V("snap").hidden=n!=="shot",n==="shot"?(hi(!1),Kn("tweak"),$i("\u0421\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u0435 \u0440\u0435\u043D\u0434\u0435\u0440\u044B \xB7 \u043C\u0435\u043D\u044F\u0439 \u0441\u0432\u0435\u0442 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u0441\u043B\u0435\u0432\u0430")):n==="spine"?(hi(!1),Kn("tweak"),$i("\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \xB7 \u0432\u044B\u0431\u0435\u0440\u0438 \xAB\u0428\u043E\u0432\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):$i(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),ir(ot),za(),n==="orbit"&&!wn&&Wu()}function Go(n){$s=null;let e=Yo();Jt(e)&&(n>0?Ia.set(e,{amount:Sn(n,0,1),upper:Qs[1]==="T"}):Ia.delete(e),Ba(),yi())}function Kc(n){Zn=n,V("freeze").hidden=!n}var Kp=0;function Sm(n){let e=n-Kp,t=Math.min(66,e);if(Kp=n,!ci&&!Zn&&V("thumbs").hidden&&!document.hidden){if(jt()&&!je?.paused&&Et?.step(t)&&(ut=!0),je?!je.loading&&!je.paused&&qo(je.t+Math.min(500,e)/1e3,!0):Le==="orbit"&&py(t),jt()&&!je){if(Aa&&!ht&&!Rt&&!rr()){let i=Math.sign(Aa);Jt(es(i))?(Aa-=i,La(es(i),!0,!0)):Aa=0}if($s){let i=$s;if(i.p!==Yo()||ht)$s=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);Go(Oo(i.from,i.to,1-(1-s)**3)),s<1&&($s=i)}}if(si[0]+si[1]>1e-4){si[2]+=t*.016;for(let i=0;i<2;i++)si[i]*=Math.exp(-t/163);si[0]+si[1]<=1e-4&&si.fill(0),ut=!0}if(ht&&!ki){let i=ht.dir>0?1:0;si[i]=Math.max(si[i],.074*Math.sin(Math.PI*ht.progress)**2)}}if(nn?.pending&&ju(nn),Kt){let i=Kt;i.ms+=t;let s=Sn(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),a=i.binding?md(i.from,i.to,s):Le==="spine"||Jn()?Bi:{};if(i.binding)i.binding=a,Bi={...a,top:0};else for(let o of Object.keys(i.to))a[o]=Oo(i.from[o],i.to[o],r);({yaw:_n,tilt:yn,panX:sn,panY:rn,zoom:gt}=a),V("zoom").textContent=Math.round(100*gt)+"%",ut=!0,s===1&&(i.release&&hn.play("sweep",-.18),Kt=null)}if(ht){let i=ht;if(!i.held){i.ms+=t;let s=Sn(i.ms/i.duration,0,1);if(s>=1){i.finish&&(pt=i.target);let r=i.dir*(i.finish?-1:1);ki||(si[r>0?1:0]=i.duration<200?.126:.068),hn.play("land",r*.51,i.duration<200?.7:1),za()}else Mm(i,Oo(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else zo&&!Rt&&(Zc+=t)>=or("interval")*1e3&&(Zc=0,Oi(1,!1));if(Le==="orbit"&&Ms&&Lo&&!ht?.held){let i=(Lo.ms+=t)*22e-5;_n=Lo.yaw+.37*Math.sin(i)+.5*i,yn=Lo.tilt+i,ut=!0}}if(ut&&!ci&&V("thumbs").hidden){ut=!1;try{vm()}catch(i){console.error(i),jt()&&Qu()}}requestAnimationFrame(Sm)}function Qu(){Et=null,Bo=!0,dn("#modes [data-mode=studio],#modes [data-mode=orbit]").forEach(n=>n.setAttribute("aria-disabled","true")),ot=1,Ss("shot"),kn("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u0435\u043C\u044C \u0440\u0430\u043A\u0443\u0440\u0441\u043E\u0432 \u0435\u0441\u0442\u044C \u0432 \xAB\u041A\u0430\u0434\u0440\u0430\u0445\xBB, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432 \xAB\u0427\u0442\u0435\u043D\u0438\u0438\xBB.",8e3)}var Nr={tweak:"gear",handpanel:"gesture",help:"info",import:null};function Kn(n){let e=V(n);e.hidden||(e.hidden=!0,Nr[n]&&V(Nr[n]).classList.remove("on"),n==="handpanel"&&(No=!1,ws.stop(),Kc(!1),Pa(!1)),n==="import"&&bs&&(bs.close().catch(()=>{}),bs=null,Jc=null))}function ah(n,e=V(n).hidden){if(Object.keys(Nr).forEach(t=>{t!==n&&t!=="handpanel"&&Kn(t)}),!e){Kn(n);return}V(n).hidden=!1,Nr[n]&&V(Nr[n]).classList.add("on"),V("panels").scrollTop=n==="handpanel"?V("panels").scrollHeight:0}dn(".close").forEach(n=>n.onclick=()=>Kn(n.closest("section").id));st("gesture",()=>ah("handpanel"));st("gear",()=>ah("tweak"));st("info",()=>ah("help"));dn("[data-closeup]").forEach(n=>n.onclick=()=>{pm(n.dataset.closeup),Ot()});dn("[data-detail]").forEach(n=>n.querySelector("i").style.backgroundImage="url("+zu[n.dataset.light].replace("still-","mini-").replace(".jpg",".webp")+")");st("openbook",sh);dn("[data-flight]").forEach(n=>n.onclick=()=>{Rt||ht||(hi(!1),sr(n.dataset.flight,!0),Ot())});st("circle",()=>{rh(),kr(!Ms)});st("topView",_m);st("rotateView",()=>{Le==="orbit"&&kr(!1),xi=!xi,ka(),un.style.cursor=xi?"grab":"",$i(xi?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});dn("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){Jo();return}if(t===Le&&!ci){N.active?ih():rr()&&nr();return}if(N.active){ts({mode:t,page:zr(),one:ji,look:t==="shot"&&ot>=4?1:ot,focus:li});return}!Et&&["studio","orbit","spine"].includes(t)||Rt||ci||Le==="shot"?ts({mode:t,page:pt,one:ji,look:(t==="shot"||Le==="shot")&&ot>=4?1:ot,focus:li}):Ss(t,!1,Le==="spine"&&li==="top")});dn("[data-light]").forEach(n=>n.onclick=()=>{Oa(!1),ir(+n.dataset.light,Le!=="spine"&&Le!=="orbit"),Ot()});dn("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{Qs=n.dataset.corner,Ba()}});dn("[data-view]").forEach(n=>n.onclick=()=>{ji=n.dataset.view==="one",Zo(),za()});dn("[data-format]").forEach(n=>n.onclick=()=>{Ni=n.dataset.format,lr("[data-format]","format",Ni)});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])zn(n),V(n).oninput=()=>{zn(n),n!=="interval"&&n!=="fold"&&fm(),n==="fold"?Go(ai(n)):n==="exposure"?ir(ot,!1):n==="interval"?V("seconds").textContent=or(n)+" \u0441":yi()};st("unfold",()=>{$s=null,Ia.delete(cn(Tn(pt))),Ia.delete(cn(Tn(pt)+1)),Ba(),yi()});st("reset",()=>{zn("open",0),zn("curve",19),zn("flexLeaf",72),zn("translucency",38),zn("exposure",100),fm(),ir(ot),yi()});st("zoom",()=>{Zo()});st("plus",()=>Es(gt*1.24));st("minus",()=>Es(gt/1.24));st("prev",()=>Oi(-1));st("next",()=>Oi(1));st("play",()=>{Zn&&ws.resume(),hi(!zo),zo&&!Jt(es(1))&&La(1,!1)});function As(){document.body.classList.toggle("clean"),ut=!0}st("hide",As);st("restore",As);st("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():As()}catch{As()}});V("scrub").oninput=()=>{zn("scrub"),V("number").textContent=or("scrub")+" / "+ln};V("scrub").onchange=()=>{if(hi(!1),ht||Rt){Ku();return}La(or("scrub"),!1)};var ci=!1,Yc=0,Fo=!1,jc=null,ed=!1;function td(){return Ci.active()?{mode:"plan",page:Ci.page,individual:Ci.individual}:{mode:Le,page:zr(),look:ot,one:ji,angle:je?"show":$n||(N.active?N.lit?"glass":N.layout:We.goal==="out"?We.target:er),focus:li,top:zi}}function oh(n){return nl(n,ln,Pn)}function Vu(){let n=zr();for(let e of dn("#modes a")){let t=e.dataset.mode,i=t==="plan"?{mode:t,page:n}:{mode:t,page:n,top:zi||Le==="spine"&&li==="top",look:ot>3&&t==="shot"!=(Le==="shot")?1:ot,one:ji,focus:li};e.href=oh(i),Le===t?e.setAttribute("aria-current","page"):e.removeAttribute("aria-current")}for(let e of dn(".share"))e.hidden=!!wn}function Ot(n=!1){if(!Fo||ci||(Vu(),wn))return;let e=td(),t=oh(e),i=e.mode==="plan"||e.mode==="spine"?"":e.mode==="shot"?" \xB7 "+(ot+1):" \xB7 "+Ai(e.page).filter(Jt).join("\u2013");document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+fh[e.mode]+i,t!==location.hash&&(n?history.replaceState({sdvig:!0},"",t):history.pushState({sdvig:!0},"",t))}function lh(){Ci.hide(),ed=!1}function wm(){if(Ci.active()){if(ed&&!wn){history.back();return}lh(),jc?(jc=null,Ot(!0)):ts({mode:"read",page:Ci.page,one:Hu(),look:1},!0)}}function Jo(n=!1,e=!1,t=zr(),i=!1,s=!0){Ci.active()||(jc=e?null:td()),id(),ht&&(ht=null,yi()),hi(!1),Rt&&(ri++,Rt=!1),Object.keys(Nr).forEach(Kn),document.body.classList.contains("clean")&&As(),Ci.show({pages:js,sourceLayer:Ha,total:ln,pdf:wn,split:Pn,page:t,individual:i,center:s},n),e||(ed=!wn,Ot())}var Ci=Ad({pages:js,fit:$u,close:wm,changed:()=>Ot(!0),open:n=>ts(n)});st("gallerybtn",()=>Jo());st("number",()=>Jo(!0));async function Sy(){if(wn)return;let n=new URL(location.href);n.hash=oh(td());try{await navigator.clipboard.writeText(n.href),kn("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{V("address").value=n.href,V("linkSheet").showModal(),V("address").select()}}dn(".share").forEach(n=>n.onclick=Sy);st("closeLink",()=>V("linkSheet").close());var Bu,Bo=!1;async function wy(){Et||Bo||(Bu||(Bu=(async()=>{try{Et=Gp(V("stage"),await uy(),()=>{ut=!0});for(let[n,e]of vn)e.image&&!e.map&&mm(e,n);V("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),Bo=!0,Qu()})}catch(n){console.warn(n),Bo=!0}})()),await Bu)}async function ts(n,e=!1,t=!1){eh();let i=++Yc,s=n.mode==="plan"?0:n.page||1;if(ci=!0,hi(!1),ri++,Fr++,Rt=!1,ht=null,Kt=null,nn=null,_i.clear(),gi=null,V("movie").open&&V("movie").close(),V("linkSheet").open&&V("linkSheet").close(),Kn("tweak"),Kn("help"),n.mode==="plan"){Jo(!1,t,n.page,n.individual,n.page>1),Fo=!0,ci=!1,V("loading").hidden=!0,t?(Vu(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"):Ot(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!Et&&!Bo&&!Ci.active()&&(V("loading").hidden=!1),Rt=!0;try{let a=[];if(r&&a.push(wy().then(()=>Et?.ready(n.look??ot))),n.mode!=="shot"){let o=tl(s,ln,Pn);for(let l of o)a.push(Ts(l));r&&a.push(Ts(1))}if(await Promise.all(a),i!==Yc)return;lh(),jc=null,pt=s,n.one!==void 0&&(ji=n.one),n.focus&&(li=n.focus),n.mode==="orbit"&&(er=Qn.includes(n.angle)||pd(n.angle)?"spread":n.angle||"spread"),ot=n.look??(ot>3?1:ot),Rt=!1,r&&!Et?!Fo&&n.mode==="studio"&&!location.hash?Qu():(Ss(n.mode==="spine"?"shot":"read"),kn("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041C\u043E\u0436\u043D\u043E \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0430\u0434\u0440\u044B.")):(Ss(n.mode,!0,n.top),n.mode==="orbit"&&(Qn.includes(n.angle)||Qo(n.angle))&&ar(n.angle),n.mode==="orbit"&&n.angle==="show"&&um())}catch(a){if(i!==Yc)return;Rt=!1,console.error(a),(!Fo||!Et&&jt())&&Ss("shot"),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===Yc&&(Fo=!0,ci=!1,Rt=!1,V("loading").hidden=!0,t?(Vu(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+fh[Le]+(["read","studio","orbit"].includes(Le)?" \xB7 "+Ai(pt).filter(Jt).join("\u2013"):"")):Ot(e))}}function Tm(){let n=bd(location.hash,js.length,Hu());if(wn){let e=location.hash;lh(),ci=!0,nd(null,!1).then(()=>{ci=!1,!wn&&location.hash===e&&ts(n,!0,!0)});return}ts(n,!0,!0)}window.addEventListener("hashchange",Tm);async function Em(n){if(!n)return;if(!/\.pdf$/i.test(n.name)&&n.type!=="application/pdf"){kn("\u0412\u044B\u0431\u0435\u0440\u0438 PDF-\u0444\u0430\u0439\u043B");return}hi(!1),Ci.active()&&(lh(),!Et&&jt()&&Ss("read"),Ot(!0)),Kn("import");let e=++Ou,t;try{kn("\u0427\u0438\u0442\u0430\u044E PDF\u2026",3e4),window.PDFEngine||await Qp("viewer/pdf_engine.js"),t=await window.PDFEngine.open(new Uint8Array(await n.arrayBuffer()));let i=await ad(t,()=>e===Ou);if(!i||e!==Ou){await t.close();return}V("notice").hidden=!0,bs&&bs.close().catch(()=>{}),Jc=i,Ni=i.format,V("asSheets").hidden=Ni!=="rows",V("pdfmode").classList.toggle("mixedRows",Ni==="rows"),V("sheetHint").hidden=Ni!=="rows",V("titleHint").hidden=Ni==="rows",lr("[data-format]","format",Ni),tm=n.name,V("filedesc").textContent=n.name+" \xB7 "+t.count+" \u043B. PDF",bs=t,ah("import",!0)}catch(i){console.error(i),t&&t.close().catch(()=>{}),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0444\u0430\u0439\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E PDF \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F.")}}async function nd(n,e){eh(!0);let t={source:wn,split:Pn,total:ln,page:pt,store:new Map(vn),mode:Le},i=++Lr;ri++,Fr++,Rt=!0,ht=null,hi(!1),wn=n,Pn=e,ln=n?e?.total??(e==="mixed"?n.count*2-1:n.count*(e?2:1)):js.length,pt=n?1:114,vn.clear(),V("loading").hidden=!1;try{for(let s of new Set([1,cn(Tn(pt)),cn(Tn(pt)+1)]))await Ts(s);if(i!==Lr)return;t.store.forEach(s=>s.map?.dispose()),t.source?.close().catch(()=>{}),Ia.clear(),Rt=!1,(Le==="shot"||!Et&&jt())&&(Le=Et?"studio":"read"),Ss(Le),kn((n?tm:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D")+" \xB7 "+ln+" \u0441\u0442\u0440.")}catch(s){if(console.error(s),i!==Lr)return;Lr++,wn=t.source,Pn=t.split,ln=t.total,pt=t.page,n?.close().catch(()=>{}),vn.forEach(r=>r.map?.dispose()),vn.clear(),t.store.forEach((r,a)=>{r.image&&vn.set(a,r)}),Rt=!1,za(),kn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442. \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.")}finally{V("loading").hidden=!0}}st("pdf",()=>V("file").click());st("sourcebtn",()=>V("file").click());st("original",()=>{Kn("tweak"),nd(null,!1)});V("file").onchange=n=>{Em(n.target.files[0]),n.target.value=""};st("applyPDF",()=>{if(bs){let n=bs,e=Ni==="rows"?Jc:Ni==="mixed"?"mixed":Ni==="spread";bs=null,Jc=null,Kn("import"),nd(n,e)}});window.addEventListener("dragover",n=>n.preventDefault());window.addEventListener("drop",n=>{n.preventDefault(),Rt||Em(n.dataTransfer.files[0])});function Pa(n){V("cam").hidden=!n,V("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var ws=window.SdvigHands.create({video:V("video"),canvas:V("pose"),landmarks(n,e,t){if(Et?.hands(n),ut=!0,n.length!==1||je||!Uo()||!jt()||Zn)return mi&&Vo(),N.active&&(N.hover=0),!!je;let i=n[0],s=el(i,t),r=s.x*innerWidth,a=s.y*innerHeight;if(N.active){if(mi)return s.pinch>.57?(mi.closed&&Ki(),Vo(),!0):(!N.close&&s.size>mi.size*1.36&&Ki(mi.p),N.close||om(mi,r,a),!0);if(N.hover=nh()&&!N.close?Cs(Et.leafAt(r,a)?.page||0):0,s.pinch<.3){if(N.close)return mi={p:N.close,size:s.size,closed:!0},!0;let o=am(r,a);return o&&(mi={...o,size:s.size}),!0}return!1}if(!rr()&&!Jn()&&Le!=="spine"&&!ki){let o=Et.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);o&&(si[o.side>0?1:0]=.085*o.u)}return!1},next:()=>Zp(1),prev:()=>Zp(-1),spread:n=>{Uo()&&(n?ar():th())},finish:()=>{Uo()&&We.goal!=="closed"&&qu()},zoom:n=>{Uo()&&!Zn&&!We.finale&&Es(gt*n)},paused:Kc,status:(n,e)=>{V("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(Pa(!1),Kc(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(Pa(!0),ws.active&&document.body.classList.add("camera-live"))}}),No=!1;st("startcam",async()=>{if(No||ws.active){ws.stop(),No=!1,Pa(!1),Kc(!1);return}No=!0,V("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await ws.start();Pa(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),Pa(!1),V("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{No=!1}});st("freeze",()=>ws.resume());st("stopmini",()=>Kn("handpanel"));st("rehearse",async()=>{Le!=="orbit"&&await ts({mode:"orbit",page:pt,look:ot>3?1:ot}),Le==="orbit"&&!document.body.classList.contains("clean")&&As()});var un=V("touch"),_i=new Map,Ty=Ed(),nn=null,gi=null,Ca=0;function Am(){let[n,e]=Array.from(_i.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function id(){Ua(),(N.held||N.scrubbing||N.preview!=null)&&Vo(),ht?.held&&(ht=null,yi()),nn?.link&&(nn.link.moved=!0),nn=null,gi=null,_i.clear(),un.style.cursor=""}function Ey(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?ph(i,s,n.hit.axis):{across:i,down:s}}un.oncontextmenu=n=>n.preventDefault();un.onpointerdown=n=>{if(je)return;if(We.finale){We.goal==="closed"&&nr();return}if(Zn||Rt||ci||ht&&!ht.held)return;let e=n.clientX,t=n.clientY;rh();let i=n.target?.closest?.("#toc a");if(i&&(i.moved=!1),(i||un).setPointerCapture(n.pointerId),_i.set(n.pointerId,{x:e,y:t}),_i.size===2){(N.held||N.scrubbing||N.preview!=null)&&Vo(),ht?.held&&(ht=null,yi()),nn?.link&&(nn.link.moved=!0),gi=Am(),nn=null,Ca=0;return}if(_i.size!==1)return;let s=Le==="spine"&&li==="top"||Jn(),r=jt()&&!oi()&&(Le!=="spine"||s)?Et.hit(e,t,s,n.pointerType==="touch"?14:7):null,a=N.active&&!!N.close&&It.zoom>1.015,o=n.button===2||n.shiftKey||n.button===1||a,l=jt()&&(n.altKey||xi),c="orbit";o||!jt()?c="pan":!l&&r?c=s?Jn()?"orbit":"cover":"paper":!l&&gt>=1.55&&Le!=="orbit"&&(c="pan"),Le==="orbit"&&kr(!1);let h=performance.now();nn={id:n.pointerId,link:i,x:e,y:t,lastX:e,lastY:t,pan:o,detail:a,sample:h,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:c,hit:r,moved:!1},N.browsing&&!o&&nh()?nn.leaf=lm(e,t,N.close||Et.leafAt(e,t)?.page):N.active&&!o?nn.leaf=am(e,t):oi()&&!o&&Gt.expanded===1&&We.goal==="out"&&(nn.print=Et.leafAt(e,t)?.facing,Ua()),(c==="paper"||c==="cover")&&hi(!1)};function Cm(n){if(Zn||je)return;let e=n.clientX,t=n.clientY;if(!_i.has(n.pointerId)){if(nh()&&!N.close&&!mi){N.hover=Cs(Et.leafAt(e,t)?.page||0),un.style.cursor=N.hover?"pointer":"grab",ut=!0;return}if(!N.active&&oi()&&Gt.expanded===1&&We.goal==="out"&&n.pointerType!=="touch"){ys={x:e,y:t,ms:ys?.ms??42};return}if(jt()&&!ht&&n.pointerType==="mouse"){let l=Le==="spine"&&li==="top"||Jn(),c=!rr()&&!xi&&!n.altKey&&(Le!=="spine"||l)?Et.hit(e,t,l):null;un.style.cursor=n.shiftKey?"move":c?!l&&qa(c)?c.side*(c.v-.5)>0?"nesw-resize":"nwse-resize":l||c.u>.75?"pointer":"ew-resize":"grab"}return}if(_i.set(n.pointerId,{x:e,y:t}),_i.size===2&&gi){let l=Am();Es(gt*l.d/Math.max(1,gi.d),l.x,l.y),oi()?(It.panX+=l.x-gi.x,It.panY+=l.y-gi.y):(sn+=l.x-gi.x,rn+=l.y-gi.y),gi=l,ut=!0;return}let i=nn;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:a,down:o}=Ey(i,e,t);if(!i.moved){if(Ca=0,i.print&&We.goal==="out"&&!N.active&&!n.altKey){let l=We.target==="wave"&&Gt.weights[2]===1,c=We.target==="tunnel"&&Gt.weights[1]===1,h=c||innerWidth/innerHeight<.88;(l||c)&&(h?Math.abs(r)>=Math.abs(s):Math.abs(s)>=Math.abs(r))&&(i.seeking={start:l?Gt.clock:Gt.travel,vertical:h,span:l?9.52:Math.PI/.236})}i.type==="paper"?(i.type=Sd(i.hit,s,r),i.type==="fold"?(hn.play("fold",i.hit.side*.7),Qs=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),Ba(),i.start=ai("fold")):i.type==="flip"&&(i.dir=a<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=es(i.dir),Jt(i.target)&&!bm(i.target)&&Promise.all(Ai(i.target).filter(Jt).map(Ts)).then(()=>{nn===i&&!Rt&&ju(i)}).catch(()=>{}))):i.type==="orbit"&&zi&&(zi=!1,ka(),Ot(!0))}if(i.moved=!0,i.link&&(i.link.moved=!0),oi()){if(i.seeking){let l=i.seeking;We.seek(l.start+l.span*(l.vertical?-r/innerHeight:s/innerWidth)),Gt=We.tick(0),un.style.cursor="grabbing"}else i.leaf?om(i.leaf,e,t):i.pan||N.active?(vi=null,It.panX+=e-i.lastX,It.panY+=t-i.lastY):(It.ry+=(e-i.lastX)*.004,It.rx+=(t-i.lastY)*.004);ut=!0}else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(o)/21)),ki||(si[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let l=-i.hit.side*a+(i.hit.v>.5?1:-1)*o;Go(i.start+l/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let l=performance.now(),c=-a*i.dir;if(c!==i.distance){let h=Math.max(8,l-i.sample);i.speed=(c-i.distance)/h,i.sample=l,i.distance=c}i.pending=!0,un.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||gt>1.01)&&(sn+=e-i.lastX,rn+=t-i.lastY,ut=!0);else if(i.type==="orbit"){if(!ki){let l=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));si[e>i.lastX?0:1]=l}Ms=!1,_n-=(e-i.lastX)*.007,yn=Le==="orbit"?yn+(t-i.lastY)*.006:Sn(yn+(t-i.lastY)*.006,0,1.374),ut=!0}i.lastX=e,i.lastY=t}un.onpointermove=Cm;un.onpointerleave=()=>{Ua(),!N.held&&N.hover&&(N.hover=0,un.style.cursor="",ut=!0)};function Rm(n,e=!1){if(!_i.has(n.pointerId))return;let t=nn;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&Cm(n),_i.delete(n.pointerId),_i.size<2&&(gi=null),!t||n.pointerId!==t.id)return;if(nn=null,un.style.cursor="",t.seeking){e&&(We.seek(t.seeking.start),Gt=We.tick(0),ut=!0);return}if(N.active){if(t.detail&&!t.moved&&!e){Xo(Vr);return}if(t.leaf?.browse){gy(t,n,e);return}if(e&&t.leaf){let o=N.leaf(t.leaf.p);o.dx=t.leaf.ox,o.dy=t.leaf.oy}t.leaf&&Vo(),!t.moved&&!e&&!t.pan&&(N.close||t.leaf)&&Ki(t.leaf?.p);return}if(t.print&&!e&&!t.moved&&oi()){xy(t.print);return}if(t.type==="riffle"){!e&&t.steps&&(Aa=t.steps*t.hit.side,hn.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let o=ai("fold"),l=e?t.start:o<.34?0:o*.82;ki?Go(l):$s={p:Yo(),from:o,to:l,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let o=performance.now()-t.sample<100?t.speed:0,l=!e&&!Zn&&Jt(t.target)&&Td(t.distance,t.span,o);if(!e&&t.pending&&!Zn&&ju(t),ht?.held){let c=ht;if(e||Zn){ht=null,yi();return}c.held=!1,c.start=c.progress,c.finish=l?1:0,c.duration=135+Math.abs(c.finish-c.progress)*(l?465:370)}else l&&Oi(t.dir);return}if(e||Zn)return;if(t.type==="cover"&&(!t.moved||r)){sh();return}if(t.type==="paper"){if(qa(t.hit)){hn.play("fold",t.hit.side*.65),Qs=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),Ba(),Go(ai("fold")>.4?0:.77);return}if(t.hit.u>.75){Oi(t.hit.side);return}}if(!jt()&&gt<=1&&r){sn=rn=0,ut=!0,Oi(i<0?1:-1);return}if(t.moved||t.link)return;let a=performance.now();if(Ca&&a-Ca<340){Ca=0,oi()?It.zoom>1.01?Qc():sm(2.1,n.clientX,n.clientY):gt>1.01?Es(1):Es(2.05,n.clientX,n.clientY);return}Ca=a,!jt()&&gt<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&Oi(t.x<innerWidth/2?-1:1)}un.onpointerup=n=>Rm(n);un.onpointercancel=un.onlostpointercapture=n=>Rm(n,!0);window.addEventListener("blur",id);var Do=0,jp=0;un.addEventListener("wheel",n=>{if(n.preventDefault(),je||Zn||nn||gi||ci||We.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(N.active&&N.close&&It.zoom>1.015&&!n.ctrlKey&&!n.metaKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)){vi=null,It.panX-=n.deltaX*e,It.panY-=n.deltaY*e,ut=!0;return}if(N.browsing&&!N.close&&!n.ctrlKey&&!n.metaKey){let t=performance.now(),i=(Math.abs(n.deltaX)>Math.abs(n.deltaY)?n.deltaX:n.deltaY)*e;(t-jp>180||i*Do<0)&&(Do=0),jp=t,Do+=Sn(i,-104,104);let s=Math.trunc(Do/64);s&&(Do-=64*s,Qi(N.index+s));return}if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=Ty(n.deltaX*e,performance.now());t&&Oi(t);return}ht||Es(gt*Math.exp(Sn(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{Et?.resize(),ut=!0});window.addEventListener("keydown",n=>{if(V("movie").open||V("linkSheet").open||ci)return;if(je){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?dm():n.key===" "?V("pause40").click():n.key==="ArrowRight"?$c(1):n.key==="ArrowLeft"&&$c(-1);return}if(n.key==="Escape"){V("thumbs").hidden?V("lightMenu").hidden?N.close?Ki():We.goal==="closed"||oi()?nr():document.body.classList.contains("clean")?As():Object.keys(Nr).forEach(Kn):Oa(!1):wm();return}let e=n.key.toLowerCase(),t=N.active&&["f","\u0430","enter"," "].includes(e),i=N.browsing&&(n.target===V("browseScrub")&&(t||["arrowleft","arrowright","pageup","pagedown","home","end"].includes(e))||n.target===V("shapeAmount")&&t);if(!(n.key===" "&&n.target?.tagName==="BUTTON"&&!rr()||!i&&["INPUT","TEXTAREA","SELECT"].includes(n.target?.tagName)||n.target?.isContentEditable||!V("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)){if(t){if(n.preventDefault(),n.repeat)return;e==="enter"?ih():e===" "?Ki():rm();return}if(jt()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?qu():fy());return}if(We.finale){We.goal==="closed"&&!n.repeat&&nr();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Le==="spine"&&(e===" "||e==="enter")){sh();return}e==="arrowright"||e==="pagedown"?Oi(1):e==="arrowleft"||e==="pageup"?Oi(-1):e==="home"?N.active?Qi(1):La(1,!1):e==="end"?N.active?Qi(N.count):La(ln,!1):e===" "&&Le!=="shot"?V(oi()?"motion":"play").click():e==="0"?(zi=!1,Zo(),Le==="studio"&&Ot(!0)):e==="t"||e==="\u0435"?_m():e==="="||e==="+"?Es(gt*1.23):e==="-"?Es(gt/1.23):e==="h"||e==="\u0440"?As():e==="g"||e==="\u043F"?Jo():/^[1-8]$/.test(e)&&jt()?(ir(+e-1,!1),Ot()):/^[1-7]$/.test(e)&&Le==="shot"&&(ir(+e-1),Ot())}});function Ay(){vy(),Tm(),requestAnimationFrame(Sm)}var Or=V("movie");V("startMovie").onclick=()=>{Or.open||Or.showModal(),V("clip").play().catch(()=>{})};V("endMovie").onclick=()=>Or.close();Or.onclose=()=>{V("clip").pause(),V("startMovie").focus()};Or.onclick=n=>{n.target===Or&&Or.close()};Ay();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
