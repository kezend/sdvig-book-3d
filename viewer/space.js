(()=>{function Fp(n){if(!n.length)throw Error("\u041F\u0443\u0441\u0442\u043E\u0439 PDF");if(n.every(s=>!s))return{format:"single",total:n.length};if(n.every(Boolean))return{format:"spread",total:n.length*2};if(!n[0]&&n.slice(1).every(Boolean))return{format:"mixed",total:n.length*2-1};let e=[],t=[null],i=[];for(let[s,r]of n.entries()){let o=t.length,a=r?[o,o+1]:[o],l=e.length;e.push(r?o:0,a.at(-1)),i.push(a);for(let c of a)t.push({ix:s,pair:r,right:c!==o,slot:l})}return{format:"rows",rows:i,layers:t,slots:e,total:t.length-1}}async function wu(n,e=()=>!0){let t=[];for(let i=0;i<n.count;i++){if(!e())return null;let{width:s,height:r}=await n.size(i);t.push(s/r>1.13)}return Fp(t)}function _r(n,e){return n?.layers?n.layers[e]:n==="mixed"?{ix:Math.floor(e/2),pair:e>1,right:e%2===1&&e>1}:{ix:n?Math.floor((e-1)/2):e-1,pair:!!n,right:!!n&&e%2===0}}function xo(n,e){return n?.layers?n.layers[e].slot:n===!0?e-(e-1)%2:e-e%2}function _o(n,e){return n?.slots?n.slots[e]||0:e}function Tu(n,e,t){let i=xo(n,e);return n?.rows?n.rows[i/2+t]?.[0]||0:t>0?i+2:i<=1?0:Math.max(1,i-2)}var Dn=["archive","tunnel","wave"];var ds=n=>Math.min(1,Math.max(0,n));function yt(n){let e=ds(n);return e*e*(3-2*e)}function Eu(n=!1){let e="wave",t=0,i=0,s=0,r=0,o="book",a=!n,l=1,c=[0,0,1],h=c;return{get target(){return e},get goal(){return o},get moving(){return a},get active(){return o==="out"||s>0},get finale(){return o==="closed"||r>0},get running(){return o==="closed"?r<1:o==="out"?r>0||s<1||l<1||a:s>0||r>0},pause(){a=!a},show(u){Dn.indexOf(u)!==-1&&(u!==e&&(h=c.slice(),l=s>0&&!n?0:1,e=u,l===1&&(c=Dn.map(p=>+(p===u)))),o!=="out"&&(a=!n),o="out",n&&(s=1,r=0))},gather(u=!1){o=u?"closed":"book",n&&(s=0,r=u?1:0)},reset(){s=r=t=i=0,o="book",l=1,c=Dn.map(u=>+(u===e))},tick(u){if(o!=="closed"&&r>0?r=ds(r-u/1380):o!=="out"&&s>0?s=ds(s-u/1760):o==="closed"?r=ds(r+u/2380):o==="out"&&(s=ds(s+u/2350)),l<1){l=ds(l+u/1450);let f=yt(l);c=h.map((p,g)=>p+(+(Dn[g]===e)-p)*f)}return a&&s>0&&(t+=u/1e3,i+=u/1e3*yt((c[1]-.7)/.3)*yt((s-.7)/.3)),(!s||!c[1])&&(i=0),!s&&o!=="out"&&(t=0,l=1,c=Dn.map(f=>+(f===e))),{expanded:s,clock:t,travel:i,weights:c,shut:yt(r/.52),dark:yt((r-.67)/.33)}}}}function Au(n,e,t){let i=Math.min(n.length,Math.max(1,Math.round(Math.sqrt(n.length*e/t*3.55/4.58)))),s=Math.ceil(n.length/i),r=Math.min(15.96*e*.935/(4.58*i+.5),15.96*t/(3.55*s+.5)),o=[];for(let a=0;a<n.length;a++){let l=Math.floor(a/i),c=a%i,h=Math.min(i,n.length-l*i),u=(c+(l%2?i-h:0)-(i-1)/2)*4.58;for(let[f,p]of n[a].entries()){let g=n[a].length>1?f*2-1:p===1&&n.length>1?1:0;o.push({p,x:(u+g*1.012)*r,y:((s-1)/2-l)*3.55*r,row:l,scale:r})}}return o}var Ru=["case","seam","reverse","table","glass","show",...Dn],Iu={read:"reading",studio:"studio",spine:"binding",orbit:"flight",shot:"frames",plan:"flatplan"},Pc={read:"\u0427\u0442\u0435\u043D\u0438\u0435",studio:"\u0421\u0442\u0443\u0434\u0438\u044F",spine:"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442",orbit:"\u041F\u043E\u043B\u0451\u0442",shot:"\u041A\u0430\u0434\u0440\u044B",plan:"\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"},Cu={read:"read",page:"read",spread:"read",spine:"spine",orbit:"orbit",shot:"shot",gallery:"plan",plan:"plan",contents:"read",toc:"read",...Object.fromEntries(Object.entries(Iu).map(([n,e])=>[e,n]))},vo=[[1,"\u0422\u0438\u0442\u0443\u043B"],[2,"\u0421\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435"],[3,"\u0412\u0432\u0435\u0434\u0435\u043D\u0438\u0435"],[5,"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438 \u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430"],[7,"\u0427\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0433\u0435\u043D\u0435\u0440\u0430\u0446\u0438\u0438"],[9,"\u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u0444\u043E\u0440\u043C\u044B"],[11,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D"],[13,"\u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C"],[21,"\u0410\u043B\u0433\u043E\u0440\u0438\u0442\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430"],[30,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0438 \u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u044B"],[41,"\u0412\u043D\u0435\u0448\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0435"],[49,"\u041C\u0430\u0448\u0438\u043D\u043D\u043E\u0435 \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"],[59,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u0433\u043B\u0430\u0432\u0435"],[60,"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C \u0432 \u0442\u0438\u043F\u043E\u0433\u0440\u0430\u0444\u0438\u043A\u0435"],[61,"\u041F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435 \u0438 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0441\u0442\u044C"],[67,"\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0431\u0443\u043A\u0432"],[77,"\u041C\u043E\u0434\u0443\u043B\u0438 \u0438 \u0442\u0435\u043A\u0441\u0442"],[89,"\u0423\u0447\u0430\u0441\u0442\u0438\u0435 \u0447\u0438\u0442\u0430\u0442\u0435\u043B\u044F"],[99,"\u041D\u0435\u0439\u0440\u043E\u0441\u0435\u0442\u0438 \u0438 \u0437\u043D\u0430\u043A\u0438"],[110,"\u0412\u044B\u0432\u043E\u0434\u044B \u043F\u043E \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0433\u043B\u0430\u0432\u0435"],[111,"\u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0435 \u0432\u044B\u0432\u043E\u0434\u044B"],[114,"\u0412\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0442\u043E\u0433"],[117,"\u0422\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438"],[121,"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439"]];function ya(n,e,t=!1){if(t?.rows)return t.rows[t.layers[n]?.slot/2]||[];let i=t===!0?n-(n-1)%2:n-n%2;return[i,i+1].filter(s=>s>=1&&s<=e)}function Ma(n,e=!1,t=!1){let i=[];for(let s=1;s<=n;){let r=e?[s]:ya(s,n,t);i.push(r),s=r[r.length-1]+1}return i}function Sa({mode:n,page:e=1,one:t=!1,look:i=1,focus:s="case",individual:r=!1,top:o=!1,angle:a="spread"},l=125,c=!1){let h="#"+Iu[n];if(n==="plan")return h+(e>1?"/"+e:"")+(r?"?view=pages":"");if(n==="shot")return h+"/"+(i+1);let u=i>=0&&i<8&&i!==1?"?light="+(i+1):"";if(n==="spine")return h+"/"+s+u+(e===114?"":(u?"&":"?")+"page="+e);if(n==="orbit"&&Ru.includes(a))return h+"/"+e+u+(u?"&":"?")+"view="+a;if(n==="read"){if(t)return h+"/"+e;let p=ya(e,l,c);return p.length===1?e===1?h:h+"/spread/"+e:h+"/"+p.join("-")}let f=n==="studio"&&o?(u?"&":"?")+"view=top":"";return h+"/"+e+u+f}function Pu(n,e=125,t=!1){let[i,s=""]=n.replace(/^#\/?/,"").toLowerCase().split("?"),[r,o,a]=i.split("/"),l=Object.hasOwn(Cu,r)?Cu[r]:"studio",c=new URLSearchParams(s),h=a||o||c.get("page")||"",u=(w,b,y)=>/^\d+$/.test(w)?Math.min(b,Math.max(1,Number(w))):Math.min(y,b),f=r==="contents"||r==="toc"?Math.min(e,2):u(h.split(/[-–]/)[0],e,["plan","read"].includes(l)?1:114),p=r==="spread"||o==="spread"||/^[0-9]+[-–][0-9]+$/.test(h)||c.get("view")==="spread",g=l==="read"?!p&&(!!h||r==="page"||r==="toc"||r==="contents"||t):t,_=l==="shot"?u(o,7,2)-1:u(c.get("light"),8,2)-1,m=["case","seam","macro","top"].includes(o)?o:"case",d=l==="orbit"&&Ru.includes(c.get("view"))?c.get("view"):"spread";return{mode:l,angle:d,top:l==="studio"&&c.get("view")==="top",page:l==="spine"?u(c.get("page")||"",e,114):l==="shot"?Math.min(e,114):f,one:g,look:_,focus:m,individual:c.get("view")==="pages"}}function Dc(n,e,t){let{x:i,y:s}=t;return{across:i*n+s*e,down:i*e-s*n}}var yo=n=>!!n&&n.u>.8&&(n.v>.86||n.v<.14);function Du(n,e,t){let{across:i,down:s}=Dc(e,t,n.axis);return yo(n)&&-i*n.side>0&&s*(n.v>.5?1:-1)>Math.abs(i)*.52?"fold":n.u>.875&&!yo(n)&&Math.abs(s)>Math.abs(i)*1.75?"riffle":Math.abs(i)>=Math.abs(s)*.72?"flip":"pan"}function Lu(n,e){let t=Math.min(.998,Math.max(0,n/Math.max(1,e)));return Math.acos(1-2*t)/Math.PI}function Uu(n,e,t){let i=Math.max(28,Math.min(82,e*.15));return n>=i||n>=Math.max(14,i*.36)&&t>.33}function Nu(){let n=-1/0,e=0,t=!1;return(i,s)=>(s-n>185&&(e=0,t=!1),n=s,t||(e*i<0&&(e=0),e+=i,Math.abs(e)<32)?0:(t=!0,Math.sign(e)))}var Et=n=>document.getElementById(n),fs=(n,e,t="")=>{let i=document.createElement(n);return i.className=e,i.textContent=t,i};function Fu({pages:n,fit:e,open:t,changed:i,close:s}){let r=Et("thumbs"),o=Et("gallery"),a=Et("goto"),l=Et("chapter"),c=0,h,u,f=!1,p=0,g=1,_,m=()=>!r.hidden;function d(R,D,S){let M=fs("a",S);return M.href=Sa(R,u.total,u.split),M.setAttribute("aria-label",D),M.title=D,u.pdf&&(M.removeAttribute("href"),M.tabIndex=0,M.setAttribute("role","button")),M.onclick=P=>{!u.pdf&&(P.ctrlKey||P.metaKey||P.shiftKey||P.altKey)||(P.preventDefault(),g=R.page,i(g,f),t(R))},u.pdf&&(M.onkeydown=P=>{(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),M.click())}),M}function w(){let R=innerWidth<610,D=innerWidth-2*parseFloat(getComputedStyle(r).paddingLeft),S=R?f?4:2:Math.max(2,Math.floor((D+14)/(f?121:195))),M=Math.max(f?2:1,Math.min(f?20:12,Math.floor(D/(f?72:112)))),P=Math.min(M,Math.max(f?2:1,S-p*(f?2:1)));o.style.setProperty("--cols",P),Et("fpMinus").disabled=p<=-2||P>=M,Et("fpPlus").disabled=P<=(f?2:1)}function b(R,D=!0){g=Math.max(1,Math.min(u.total,Math.round(R)||1)),a.value=g;for(let M of o.querySelectorAll(".current"))M.classList.remove("current");let S=Et("leaf-"+g)?.closest(".fp-tile");if(S&&(S.classList.add("current"),D)){let M=S.getBoundingClientRect(),P=Et("fpHead").getBoundingClientRect().height;r.scrollTop+=M.top-(r.clientHeight+P-M.height)/2}u.pdf||(l.value=String(vo.filter(([M])=>M<=g).at(-1)[0]))}function y(R){h?.disconnect();let D=++c,{total:S,pdf:M,split:P}=u,z=Ma(S,f,P),$=[],ne=!1;async function oe(){if(!ne){for(ne=!0;D===c&&$.length;){let ee=$.shift(),F=Number(ee.dataset.p);if(ee.isConnected)try{let{ix:ue,pair:de,right:ye}=u.sourceLayer(P,F),{canvas:Ie}=await M.render(ue,de?620:440,{previewOnly:!0});D===c&&ee.replaceWith(e(Ie,de,ye,304)),Ie.width=Ie.height=1}catch{ee.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+F}}ne=!1}}M&&(h=new IntersectionObserver(ee=>{for(let F of ee)F.isIntersecting&&(h.unobserve(F.target),$.push(F.target));oe()},{root:r,rootMargin:"180px"})),o.replaceChildren(),o.classList.toggle("leaves",f),Et("overview").textContent="\u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D",Et("fpCount").textContent=S+" \u0441\u0442\u0440.";for(let ee of[Et("fpPages"),Et("fpPairs")]){let F=f===(ee.id==="fpPages");ee.classList.toggle("on",F),ee.setAttribute("aria-pressed",F)}let G=document.createDocumentFragment();for(let ee of z){let F=ee[0],ue=ee.length===1,de=F===1||!!P?.rows,ye=fs("article","fp-tile"),Ie=d({mode:"read",page:F,one:f},ue?"\u0427\u0438\u0442\u0430\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+F:"\u0427\u0438\u0442\u0430\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442 "+ee.join("\u2013"),"fp-image"),Ve=fs("div","fp-line");!f&&ue&&de&&Ie.append(fs("span","fp-empty"));for(let Fe of ee){let j=fs("span","fp-leaf");j.id="leaf-"+Fe;let ce=fs("img","");ce.src=M?"icon.svg":n[Fe-1].replace("pages/","small/"),ce.alt="",ce.dataset.p=Fe,ce.loading="lazy",ce.decoding="async",j.append(ce),Ie.append(j),M&&h.observe(ce);let Ce=d({mode:"read",page:Fe,one:!0},"\u0422\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+Fe,"fp-page");Ce.textContent=Fe,Ve.append(Ce)}!f&&ue&&!de&&Ie.append(fs("span","fp-empty"));let ze=d({mode:"studio",page:F},"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 3D \xB7 "+ee.join("\u2013"),"fp-3d");ze.textContent="3D",Ve.insertBefore(ze,Ve.children[1]||null),ue&&!f&&de&&Ve.prepend(ze),ye.append(Ie,Ve),G.append(ye)}o.append(G),w(),r.scrollTop=0,b(g,R)}function I(R){b(R),i(g,f)}function A(R){R!==f&&(f=R,p=0,y(!0),i(g,f))}Et("fpPairs").onclick=()=>A(!1),Et("fpPages").onclick=()=>A(!0),Et("fpMinus").onclick=()=>{p--,w(),b(g)},Et("fpPlus").onclick=()=>{p++,w(),b(g)},Et("jump").onclick=()=>t({mode:"read",page:Math.min(u.total,Math.max(1,Math.round(+a.value)||1)),one:!0}),a.onkeydown=R=>{R.key==="Enter"&&(R.preventDefault(),Et("jump").click())},a.oninput=()=>{if(+a.value>0&&+a.value<=u.total){let R=a.value;I(+R),a.value=R}},l.onchange=()=>I(+l.value),Et("closethumbs").onclick=s;for(let[R,D]of vo){let S=fs("option","",R+"   \xB7   "+D);S.value=R,l.append(S)}return window.addEventListener("resize",()=>{m()&&w()}),{active:m,show(R,D=!1){m()||(_=document.activeElement),u=R,g=R.page,f=R.individual,p=0,l.hidden=!!R.pdf,a.max=R.total,r.hidden=!1,Et("hud").inert=!0,Et("scene").inert=!0,y(R.center),D?(a.focus(),a.select()):Et("closethumbs").focus({preventScroll:!0})},hide(){m()&&(c++,h?.disconnect(),r.hidden=!0,o.replaceChildren(),Et("hud").inert=!1,Et("scene").inert=!1,_?.isConnected&&_.focus?.({preventScroll:!0}))},get page(){return g},get individual(){return f}}}var cd=0,ph=1,hd=2;var Yo=1,ud=2,Ri=3,_i=0,on=1,Wt=2,Zi=0,Hs=1,mh=2,gh=3,xh=4,dd=5,Ss=100,fd=101,pd=102,md=103,gd=104,xd=200,_d=201,vd=202,yd=203,Xa=204,qa=205,Md=206,Sd=207,bd=208,wd=209,Td=210,Ed=211,Ad=212,Cd=213,Rd=214,ml=0,gl=1,xl=2,Gs=3,_l=4,vl=5,yl=6,Ml=7,_h=0,Id=1,Pd=2,Ji=0,Dd=1,Ld=2,Ud=3,Nd=4,Fd=5,Od=6,Bd=7;var vh=300,$s=301,Ks=302,Sl=303,bl=304,Zo=306,Wi=1e3,Ms=1001,Lr=1002,Ln=1003,zd=1004;var Jo=1005;var An=1006,wl=1007;var Ii=1008;var yi=1009,yh=1010,Mh=1011,Gr=1012,Tl=1013,As=1014,Pi=1015,Wr=1016,El=1017,Al=1018,Xr=1020,Sh=35902,bh=35899,wh=1021,Th=1022,Un=1023,Ur=1026,qr=1027,Eh=1028,Cl=1029,Ah=1030,Rl=1031;var Il=1033,$o=33776,Ko=33777,jo=33778,Qo=33779,Pl=35840,Dl=35841,Ll=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,Bl=37808,zl=37809,kl=37810,Vl=37811,Hl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,Kl=37821,jl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,ic=36285,sc=36286;var Co=2300,Ya=2301,Wa=2302,rh=2400,oh=2401,ah=2402;var kd=3200,Vd=3201;var Ch=0,Hd=1,$i="",zt="srgb",Ws="srgb-linear",Ro="linear",gt="srgb";var Vs=7680;var lh=519,Gd=512,Wd=513,Xd=514,Rh=515,qd=516,Yd=517,Zd=518,Jd=519,ch=35044,Yr=35048;var Ih="300 es",xi=2e3,Io=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,Eo=Math.PI/180,Nr=180/Math.PI;function Zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Ph(n,e){return(n%e+e)%e}function Op(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Bp(n,e,t){return n!==e?(t-n)/(e-n):0}function Ao(n,e,t){return(1-t)*n+t*e}function zp(n,e,t,i){return Ao(n,e,1-Math.exp(-t*i))}function kp(n,e=1){return e-Math.abs(Ph(n,e*2)-e)}function Vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wp(n,e){return n+Math.random()*(e-n)}function Xp(n){return n*(.5-Math.random())}function qp(n){n!==void 0&&(Ou=n);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yp(n){return n*Eo}function Zp(n){return n*Nr}function Jp(n){return(n&n-1)===0&&n!==0}function $p(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jp(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var rc={DEG2RAD:Eo,RAD2DEG:Nr,generateUUID:Zr,clamp:rt,euclideanModulo:Ph,mapLinear:Op,inverseLerp:Bp,lerp:Ao,damp:zp,pingpong:kp,smoothstep:Vp,smootherstep:Hp,randInt:Gp,randFloat:Wp,randFloatSpread:Xp,seededRandom:qp,degToRad:Yp,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:$p,floorPowerOfTwo:Kp,setQuaternionFromProperEuler:jp,normalize:En,denormalize:Pr},nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*_,w=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,d*w);m=Math.sin(m*A)/I,a=Math.sin(a*A)/I}let y=a*w;if(l=l*m+f*y,c=c*m+p*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-a*p,e[t+2]=c*g+h*p+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new B,Bu=new vi,tt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],w=s[1],b=s[4],y=s[7],I=s[2],A=s[5],R=s[8];return r[0]=o*_+a*w+l*I,r[3]=o*m+a*b+l*A,r[6]=o*d+a*y+l*R,r[1]=c*_+h*w+u*I,r[4]=c*m+h*b+u*A,r[7]=c*d+h*y+u*R,r[2]=f*_+p*w+g*I,r[5]=f*m+p*b+g*A,r[8]=f*d+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=t*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new tt;function Dh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $d(){let n=Po("canvas");return n.style.display="block",n}var zu={};function Fr(n){n in zu||(zu[n]=!0,console.warn(n))}function Kd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ku=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:e,whitePoint:i,transfer:Ro,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:ku,fromXYZ:Vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var ct=Qp();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vr===void 0&&(vr=Po("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tm=0,Fc=new B,At=class n extends Xi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=An,o=Ii,a=Un,l=yi,c=n.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Zr(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Ms:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Ms:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};At.DEFAULT_IMAGE=null;At.DEFAULT_MAPPING=vh;At.DEFAULT_ANISOTROPY=1;var St=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(p+1)/2,I=(d+1)/2,A=(h+f)/4,R=(u+_)/4,D=(g+m)/4;return b>y&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=R/i):y>I?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=D/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=D/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new At(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Do=class extends At{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends At{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),wa.subVectors(this.max,Mo),yr.subVectors(e.a,Mo),Mr.subVectors(e.b,Mo),Sr.subVectors(e.c,Mo),ps.subVectors(Mr,yr),ms.subVectors(Sr,Mr),Os.subVectors(yr,Sr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return!Oc(t,yr,Mr,Sr,wa)||(t=[1,0,0,0,1,0,0,0,1],!Oc(t,yr,Mr,Sr,wa))?!1:(Ta.crossVectors(ps,ms),t=[Ta.x,Ta.y,Ta.z],Oc(t,yr,Mr,Sr,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new B,new B,new B,new B,new B,new B,new B,new B],pi=new B,ba=new bs,yr=new B,Mr=new B,Sr=new B,ps=new B,ms=new B,Os=new B,Mo=new B,wa=new B,Ta=new B,Bs=new B;function Oc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nm=new bs,So=new B,Bc=new B,Xs=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):nm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Bc)),this.expandByPoint(So.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zi=new B,zc=new B,Ea=new B,gs=new B,kc=new B,Aa=new B,Vc=new B,Br=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){zc.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ea),a=gs.dot(this.direction),l=-gs.dot(Ea),c=gs.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(Ea,f),p}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,s,r){kc.subVectors(t,e),Aa.subVectors(i,e),Vc.crossVectors(kc,Aa);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,e);let l=a*this.direction.dot(Aa.crossVectors(gs,Aa));if(l<0)return null;let c=a*this.direction.dot(kc.cross(gs));if(c<0||l+c>o)return null;let h=-a*gs.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,_,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,p,g,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),r=1/br.setFromMatrixColumn(e,1).length(),o=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(im,e,sm)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),xs.crossVectors(i,Gn),xs.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),xs.crossVectors(i,Gn)),xs.normalize(),Ca.crossVectors(Gn,xs),s[0]=xs.x,s[4]=Ca.x,s[8]=Gn.x,s[1]=xs.y,s[5]=Ca.y,s[9]=Gn.y,s[2]=xs.z,s[6]=Ca.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],w=i[3],b=i[7],y=i[11],I=i[15],A=s[0],R=s[4],D=s[8],S=s[12],M=s[1],P=s[5],z=s[9],$=s[13],ne=s[2],oe=s[6],G=s[10],ee=s[14],F=s[3],ue=s[7],de=s[11],ye=s[15];return r[0]=o*A+a*M+l*ne+c*F,r[4]=o*R+a*P+l*oe+c*ue,r[8]=o*D+a*z+l*G+c*de,r[12]=o*S+a*$+l*ee+c*ye,r[1]=h*A+u*M+f*ne+p*F,r[5]=h*R+u*P+f*oe+p*ue,r[9]=h*D+u*z+f*G+p*de,r[13]=h*S+u*$+f*ee+p*ye,r[2]=g*A+_*M+m*ne+d*F,r[6]=g*R+_*P+m*oe+d*ue,r[10]=g*D+_*z+m*G+d*de,r[14]=g*S+_*$+m*ee+d*ye,r[3]=w*A+b*M+y*ne+I*F,r[7]=w*R+b*P+y*oe+I*ue,r[11]=w*D+b*z+y*G+I*de,r[15]=w*S+b*$+y*ee+I*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*p-i*l*p)+_*(+t*l*p-t*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+d*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],d=e[15],w=u*m*c-_*f*c+_*l*p-a*m*p-u*l*d+a*f*d,b=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,y=h*_*c-g*u*c+g*a*p-o*_*p-h*a*d+o*u*d,I=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,A=t*w+i*b+s*y+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=w*R,e[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*R,e[2]=(a*m*r-_*l*r+_*s*c-i*m*c-a*s*d+i*l*d)*R,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*p-i*l*p)*R,e[4]=b*R,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*R,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*d-t*l*d)*R,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*p+t*l*p)*R,e[8]=y*R,e[9]=(g*u*r-h*_*r-g*i*p+t*_*p+h*i*d-t*u*d)*R,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*d+t*a*d)*R,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*p-t*a*p)*R,e[12]=I*R,e[13]=(h*_*s-g*u*s+g*i*f-t*_*f-h*i*m+t*u*m)*R,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,w=l*c,b=l*h,y=l*u,I=i.x,A=i.y,R=i.z;return s[0]=(1-(_+d))*I,s[1]=(p+y)*I,s[2]=(g-b)*I,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+d))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+b)*R,s[9]=(m-w)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),a=br.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let c=1/r,h=1/o,u=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=xi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===xi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Io)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=xi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===xi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Io)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new B,mi=new _t,im=new B(0,0,0),sm=new B(1,1,1),xs=new B,Ca=new B,Gn=new B,Hu=new _t,Gu=new vi,Xn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rm=0,Wu=new B,wr=new vi,ki=new _t,Ra=new B,bo=new B,om=new B,am=new vi,Xu=new B(1,0,0),qu=new B(0,1,0),Yu=new B(0,0,1),Zu={type:"added"},lm={type:"removed"},Tr={type:"childadded",child:null},Hc={type:"childremoved",child:null},rn=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Xn,i=new vi,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new tt}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ra.copy(e):Ra.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(bo,Ra,this.up):ki.lookAt(Ra,bo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(ki),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new B(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new B,Vi=new B,Gc=new B,Hi=new B,Er=new B,Ar=new B,Ju=new B,Wc=new B,Xc=new B,qc=new B,Yc=new St,Zc=new St,Jc=new St,ys=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),Vi.subVectors(i,t),Gc.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Vi),l=gi.dot(Gc),c=Vi.dot(Vi),h=Vi.dot(Gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),Yc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,i),Jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Jc,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Vi.subVectors(e,t),gi.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),gi.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Ar.subVectors(r,i),Wc.subVectors(e,i);let l=Er.dot(Wc),c=Ar.dot(Wc);if(l<=0&&c<=0)return t.copy(i);Xc.subVectors(e,s);let h=Er.dot(Xc),u=Ar.dot(Xc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Er,o);qc.subVectors(e,r);let p=Er.dot(qc),g=Ar.dot(qc);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ar,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Ju.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Ju,a);let d=1/(m+_+f);return o=_*d,a=f*d,t.copy(i).addScaledVector(Er,o).addScaledVector(Ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function $c(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Ph(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return ct.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=zt){ct.workingToColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(Ia);let i=Ao(_s.h,Ia.h,t),s=Ao(_s.s,Ia.s,t),r=Ao(_s.l,Ia.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Je;Je.NAMES=jd;var cm=0,qi=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Hs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==qa&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qs=class extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new B,Pa=new nt,hm=0,Dt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ch,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=En(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),i=En(i,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var Lo=class extends Dt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Uo=class extends Dt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var jt=class extends Dt{constructor(e,t,i){super(new Float32Array(e),t,i)}},um=0,oi=new _t,Kc=new rn,Cr=new B,Wn=new bs,wo=new bs,Kt=new B,Cn=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dh(e)?Uo:Lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Wn.min,wo.min),Wn.expandByPoint(Kt),Kt.addVectors(Wn.max,wo.max),Wn.expandByPoint(Kt)):(Wn.expandByPoint(wo.min),Wn.expandByPoint(wo.max))}Wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Kt.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),Kt.add(Cr)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new B,l[D]=new B;let c=new B,h=new B,u=new B,f=new nt,p=new nt,g=new nt,_=new B,m=new B;function d(D,S,M){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[D].add(_),a[S].add(_),a[M].add(_),l[D].add(m),l[S].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,S=w.length;D<S;++D){let M=w[D],P=M.start,z=M.count;for(let $=P,ne=P+z;$<ne;$+=3)d(e.getX($+0),e.getX($+1),e.getX($+2))}let b=new B,y=new B,I=new B,A=new B;function R(D){I.fromBufferAttribute(s,D),A.copy(I);let S=a[D];b.copy(S),b.sub(I.multiplyScalar(I.dot(S))).normalize(),y.crossVectors(A,S);let P=y.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,P)}for(let D=0,S=w.length;D<S;++D){let M=w[D],P=M.start,z=M.count;for(let $=P,ne=P+z;$<ne;$+=3)R(e.getX($+0)),R(e.getX($+1)),R(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$u=new _t,zs=new Br,Da=new Xs,Ku=new B,La=new B,Ua=new B,Na=new B,jc=new B,Fa=new B,ju=new B,Oa=new B,Ft=class extends rn{constructor(e=new Cn,t=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(jc.fromBufferAttribute(u,e),o?Fa.addScaledVector(jc,h):Fa.addScaledVector(jc.sub(t),h))}t.add(Fa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Da.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Da,Ku)===null||zs.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&($u.copy(r).invert(),zs.copy(e.ray).applyMatrix4($u),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,I=b;y<I;y+=3){let A=a.getX(y),R=a.getX(y+1),D=a.getX(y+2);s=Ba(this,d,e,i,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Ba(this,o,e,i,c,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,I=b;y<I;y+=3){let A=y,R=y+1,D=y+2;s=Ba(this,d,e,i,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let w=m,b=m+1,y=m+2;s=Ba(this,o,e,i,c,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dm(n,e,t,i,s,r,o,a){let l;if(e.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_i,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Oa);return c<t.near||c>t.far?null:{distance:c,point:Oa.clone(),object:n}}function Ba(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,La),n.getVertexPosition(l,Ua),n.getVertexPosition(c,Na);let h=dm(n,e,t,i,La,Ua,Na,ju);if(h){let u=new B;ys.getBarycoord(ju,La,Ua,Na,u),s&&(h.uv=ys.getInterpolatedAttribute(s,a,l,c,u,new nt)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,l,c,u,new nt)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};ys.getNormal(La,Ua,Na,f.normal),h.face=f,h.barycoord=u}return h}var ws=class n extends Cn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(_,m,d,w,b,y,I,A,R,D,S){let M=y/R,P=I/D,z=y/2,$=I/2,ne=A/2,oe=R+1,G=D+1,ee=0,F=0,ue=new B;for(let de=0;de<G;de++){let ye=de*P-$;for(let Ie=0;Ie<oe;Ie++){let Ve=Ie*M-z;ue[_]=Ve*w,ue[m]=ye*b,ue[d]=ne,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[d]=A>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Ie/R),u.push(1-de/D),ee+=1}}for(let de=0;de<D;de++)for(let ye=0;ye<R;ye++){let Ie=f+ye+oe*de,Ve=f+ye+oe*(de+1),ze=f+(ye+1)+oe*(de+1),Fe=f+(ye+1)+oe*de;l.push(Ie,Ve,Fe),l.push(Ve,ze,Fe),F+=6}a.addGroup(p,F,S),p+=F,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function fm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Lh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Qd={clone:js,merge:_n},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},No=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new B,Qu=new nt,ed=new nt,gn=class extends No{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,ed),t.subVectors(ed,Qu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rr=-90,Ir=1,Ka=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Rr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new gn(Rr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new gn(Rr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new gn(Rr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new gn(Rr,Ir,e,t);l.layers=this.layers,this.add(l);let c=new gn(Rr,Ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fo=class extends At{constructor(e=[],t=$s,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Zi});r.uniforms.tEquirect.value=t;let o=new Ft(s,r),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=An),new Ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ai=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),d=this._getHandJoint(c,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ai;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Oo=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Bo=class extends At{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ln,h=Ln,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qc=new B,xm=new B,_m=new tt,Ai=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qc.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_m.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new Xs,vm=new nt(.5,.5),za=new B,Vr=class{constructor(e=new Ai,t=new Ai,i=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],m=r[10],d=r[11],w=r[12],b=r[13],y=r[14],I=r[15];if(s[0].setComponents(c-o,p-h,d-g,I-w).normalize(),s[1].setComponents(c+o,p+h,d+g,I+w).normalize(),s[2].setComponents(c+a,p+u,d+_,I+b).normalize(),s[3].setComponents(c-a,p-u,d-_,I-b).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,p-f,d-m,I-y).normalize();else if(s[4].setComponents(c-l,p-f,d-m,I-y).normalize(),t===xi)s[5].setComponents(c+l,p+f,d+m,I+y).normalize();else if(t===Io)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=vm.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hr=class extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qa=new B,el=new B,td=new _t,To=new Br,ka=new Xs,eh=new B,nd=new B,tl=class extends rn{constructor(e=new Cn,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Qa.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Qa.distanceTo(el);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;td.copy(s).invert(),To.copy(e.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=h.getX(_),w=h.getX(_+1),b=Va(this,e,To,l,d,w,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(p),d=Va(this,e,To,l,_,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){let d=Va(this,e,To,l,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){let _=Va(this,e,To,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Qa.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),t.distanceSqToSegment(Qa,el,eh,nd)>i)return;eh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:nd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var id=new B,sd=new B,zo=class extends tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)id.fromBufferAttribute(t,s),sd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+id.distanceTo(sd);e.setAttribute("lineDistance",new jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Yi=class extends At{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ko=class extends At{constructor(e,t,i=As,s,r,o,a=Ln,l=Ln,c,h=Ur,u=1){if(h!==Ur&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vo=class extends At{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new nt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new _t;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Uh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Ha=new B,th=new Uh,nh=new Uh,ih=new Uh,Ys=class extends nl{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),c=Ha);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),th.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),nh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),ih.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(th.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),nh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ih.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(th.calc(l),nh.calc(l),ih.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var li=class n extends Cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let w=d*f-o;for(let b=0;b<c;b++){let y=b*u-r;g.push(y,-w,0),_.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<a;w++){let b=w+c*d,y=w+c*(d+1),I=w+1+c*(d+1),A=w+1+c*d;p.push(b,y,A),p.push(y,I,A)}this.setIndex(p),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ci=class extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var il=class extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ga(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ym(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=e,a=2*t-i;break;case ah:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oh:o=e,l=2*i-t;break;case ah:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let I=0;I!==a;++I)r[I]=d*o[h+I]+w*o[c+I]+b*o[l+I]+y*o[u+I];return r}},ol=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},al=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ga(t,this.TimeBufferType),this.values=Ga(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ga(e.times,Array),values:Ga(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Co:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ym(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ya;var Ts=class extends qn{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Co;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="color";var cl=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};cl.prototype.ValueTypeName="number";var hl=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)vi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ho=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends qn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Co;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends qn{constructor(e,t,i,s){super(e,t,i,s)}};ul.prototype.ValueTypeName="vector";var dl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ef=new dl,fl=class{constructor(e){this.manager=e!==void 0?e:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wo=class extends Go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sh=new _t,rd=new B,od=new B,hh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xo=class extends No{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends hh{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Nh="\\[\\]\\.:\\/",Mm=new RegExp("["+Nh+"]","g"),Fh="[^"+Nh+"]",Sm="[^"+Nh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",Fh),wm=/(WCOD+)?/.source.replace("WCOD",Sm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Am=new RegExp("^"+bm+wm+Tm+Em+"$"),Cm=["material","materials","bones","map"],dh=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=dh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lv=new Float32Array(1);var ad=new _t,qo=class{constructor(e,t,i=0,s=1/0){this.ray=new Br(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ad.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ad),this}intersectObject(e,t=!0,i=[]){return fh(e,this,i,t),i.sort(ld),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)fh(e[s],this,i,t);return i.sort(ld),i}};function ld(n,e){return n.distance-e.distance}function fh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)fh(r[o],e,t,!0)}}function Oh(n,e,t,i){let s=Rm(i);switch(t){case wh:return n*e;case Eh:return n*e/s.components*s.byteLength;case Cl:return n*e/s.components*s.byteLength;case Ah:return n*e*2/s.components*s.byteLength;case Rl:return n*e*2/s.components*s.byteLength;case Th:return n*e*3/s.components*s.byteLength;case Un:return n*e*4/s.components*s.byteLength;case Il:return n*e*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case jl:case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(n){switch(n){case yi:case yh:return{byteLength:1,components:1};case Gr:case Mh:case Wr:return{byteLength:2,components:1};case El:case Al:return{byteLength:2,components:4};case As:case Tl:case Pi:return{byteLength:4,components:1};case Sh:case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pm(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,Pg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,B0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,$0=`#define MATCAP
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
}`,K0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,ex=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,nx=`#define STANDARD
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
}`,ix=`#define TOON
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
}`,sx=`#define TOON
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
}`,rx=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 color;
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
}`,cx=`uniform float rotation;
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
}`,hx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Dm,alphahash_pars_fragment:Lm,alphamap_fragment:Um,alphamap_pars_fragment:Nm,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:km,batching_vertex:Vm,begin_vertex:Hm,beginnormal_vertex:Gm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:$m,color_fragment:Km,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:_g,gradientmap_pars_fragment:vg,lightmap_pars_fragment:yg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Eg,lights_phong_fragment:Ag,lights_phong_pars_fragment:Cg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Dg,lights_fragment_end:Lg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:Kg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:x0,skinning_pars_vertex:_0,skinning_vertex:v0,skinnormal_vertex:y0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:C0,uv_vertex:R0,worldpos_vertex:I0,background_vert:P0,background_frag:D0,backgroundCube_vert:L0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:F0,depth_vert:O0,depth_frag:B0,distanceRGBA_vert:z0,distanceRGBA_frag:k0,equirect_vert:V0,equirect_frag:H0,linedashed_vert:G0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:$0,meshnormal_vert:K0,meshnormal_frag:j0,meshphong_vert:Q0,meshphong_frag:ex,meshphysical_vert:tx,meshphysical_frag:nx,meshtoon_vert:ix,meshtoon_frag:sx,points_vert:rx,points_frag:ox,shadow_vert:ax,shadow_frag:lx,sprite_vert:cx,sprite_frag:hx},Te={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Di={basic:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:_n([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:_n([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:_n([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:_n([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:_n([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:_n([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:_n([Te.common,Te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:_n([Te.lights,Te.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Di.physical={uniforms:_n([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var oc={r:0,b:0,g:0},Qs=new Xn,ux=new _t;function dx(n,e,t,i,s,r,o){let a=new Je(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,I=g(b);I===null?d(a,l):I&&I.isColor&&(d(I,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let I=g(y);I&&(I.isCubeTexture||I.mapping===Zo)?(h===void 0&&(h=new Ft(new ws(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:js(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(y.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Qs)),h.material.toneMapped=ct.getTransfer(I.colorSpace)!==gt,(u!==I||f!==I.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Ft(new li(2,2),new xn({name:"BackgroundMaterial",uniforms:js(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ct.getTransfer(I.colorSpace)!==gt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=I,f=I.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,y){b.getRGB(oc,Lh(n)),i.buffers.color.setClear(oc.r,oc.g,oc.b,y,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:_,addToRenderList:m,dispose:w}}function fx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,P,z,$,ne){let oe=!1,G=u($,z,P);r!==G&&(r=G,c(r.object)),oe=p(M,$,z,ne),oe&&g(M,$,z,ne),ne!==null&&e.update(ne,n.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,y(M,P,z,$),ne!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,z){let $=z.wireframe===!0,ne=i[M.id];ne===void 0&&(ne={},i[M.id]=ne);let oe=ne[P.id];oe===void 0&&(oe={},ne[P.id]=oe);let G=oe[$];return G===void 0&&(G=f(l()),oe[$]=G),G}function f(M){let P=[],z=[],$=[];for(let ne=0;ne<t;ne++)P[ne]=0,z[ne]=0,$[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:$,object:M,attributes:{},index:null}}function p(M,P,z,$){let ne=r.attributes,oe=P.attributes,G=0,ee=z.getAttributes();for(let F in ee)if(ee[F].location>=0){let de=ne[F],ye=oe[F];if(ye===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),de===void 0||de.attribute!==ye||ye&&de.data!==ye.data)return!0;G++}return r.attributesNum!==G||r.index!==$}function g(M,P,z,$){let ne={},oe=P.attributes,G=0,ee=z.getAttributes();for(let F in ee)if(ee[F].location>=0){let de=oe[F];de===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));let ye={};ye.attribute=de,de&&de.data&&(ye.data=de.data),ne[F]=ye,G++}r.attributes=ne,r.attributesNum=G,r.index=$}function _(){let M=r.newAttributes;for(let P=0,z=M.length;P<z;P++)M[P]=0}function m(M){d(M,0)}function d(M,P){let z=r.newAttributes,$=r.enabledAttributes,ne=r.attributeDivisors;z[M]=1,$[M]===0&&(n.enableVertexAttribArray(M),$[M]=1),ne[M]!==P&&(n.vertexAttribDivisor(M,P),ne[M]=P)}function w(){let M=r.newAttributes,P=r.enabledAttributes;for(let z=0,$=P.length;z<$;z++)P[z]!==M[z]&&(n.disableVertexAttribArray(z),P[z]=0)}function b(M,P,z,$,ne,oe,G){G===!0?n.vertexAttribIPointer(M,P,z,ne,oe):n.vertexAttribPointer(M,P,z,$,ne,oe)}function y(M,P,z,$){_();let ne=$.attributes,oe=z.getAttributes(),G=P.defaultAttributeValues;for(let ee in oe){let F=oe[ee];if(F.location>=0){let ue=ne[ee];if(ue===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let de=ue.normalized,ye=ue.itemSize,Ie=e.get(ue);if(Ie===void 0)continue;let Ve=Ie.buffer,ze=Ie.type,Fe=Ie.bytesPerElement,j=ze===n.INT||ze===n.UNSIGNED_INT||ue.gpuType===Tl;if(ue.isInterleavedBufferAttribute){let ce=ue.data,Ce=ce.stride,Be=ue.offset;if(ce.isInstancedInterleavedBuffer){for(let Re=0;Re<F.locationSize;Re++)d(F.location+Re,ce.meshPerAttribute);M.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Re=0;Re<F.locationSize;Re++)m(F.location+Re);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let Re=0;Re<F.locationSize;Re++)b(F.location+Re,ye/F.locationSize,ze,de,Ce*Fe,(Be+ye/F.locationSize*Re)*Fe,j)}else{if(ue.isInstancedBufferAttribute){for(let ce=0;ce<F.locationSize;ce++)d(F.location+ce,ue.meshPerAttribute);M.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ce=0;ce<F.locationSize;ce++)m(F.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Ve);for(let ce=0;ce<F.locationSize;ce++)b(F.location+ce,ye/F.locationSize,ze,de,ye*Fe,ye/F.locationSize*ce*Fe,j)}}else if(G!==void 0){let de=G[ee];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(F.location,de);break;case 3:n.vertexAttrib3fv(F.location,de);break;case 4:n.vertexAttrib4fv(F.location,de);break;default:n.vertexAttrib1fv(F.location,de)}}}}w()}function I(){D();for(let M in i){let P=i[M];for(let z in P){let $=P[z];for(let ne in $)h($[ne].object),delete $[ne];delete P[z]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let z in P){let $=P[z];for(let ne in $)h($[ne].object),delete $[ne];delete P[z]}delete i[M.id]}function R(M){for(let P in i){let z=i[P];if(z[M.id]===void 0)continue;let $=z[M.id];for(let ne in $)h($[ne].object),delete $[ne];delete z[M.id]}}function D(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function px(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Un&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==yi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Pi&&!D)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:I,maxSamples:A}}function gx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ai,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,b=w*4,y=d.clippingState||null;l.value=y,y=h(g,f,b,p);for(let I=0;I!==b;++I)y[I]=t[I];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let d=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function xx(n){let e=new WeakMap;function t(o,a){return a===Sl?o.mapping=$s:a===bl&&(o.mapping=Ks),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sl||a===bl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ja(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $r=4,tf=[.125,.215,.35,.446,.526,.582],nr=20,Bh=new Xo,nf=new Je,zh=null,kh=0,Vh=0,Hh=!1,tr=(1+Math.sqrt(5))/2,Jr=1/tr,sf=[new B(-tr,Jr,0),new B(tr,Jr,0),new B(-Jr,0,tr),new B(Jr,0,tr),new B(0,tr,-Jr),new B(0,tr,Jr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],_x=new B,cc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=_x}=r;zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,kh,Vh),this._renderer.xr.enabled=Hh,e.scissorTest=!1,ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Vh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:Wr,format:Un,colorSpace:Ws,depthBuffer:!1},s=rf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vx(r)),this._blurMaterial=yx(r,e,t)}return s}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Bh)}_sceneToCubeUV(e,t,i,s,r){let l=new gn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(nf),u.toneMapping=Ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new qs({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),m=new Ft(new ws,_),d=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,d=!0):(_.color.copy(nf),d=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let I=this._cubeSize;ac(s,y*I,b>2?I:0,I,I),u.setRenderTarget(s),d&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===$s||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ac(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Bh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sf[(s-r-1)%sf.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ft(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*nr-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):nr;m>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${nr}`);let d=[],w=0;for(let R=0;R<nr;++R){let D=R/_,S=Math.exp(-D*D/2);d.push(S),R===0?w+=S:R<m&&(w+=2*S)}for(let R=0;R<d.length;R++)d[R]=d[R]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let y=this._sizeLods[s],I=3*y*(s>b-$r?s-b+$r:0),A=4*(this._cubeSize-y);ac(t,I,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Bh)}};function vx(n){let e=[],t=[],i=[],s=n,r=n-$r+1+tf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-$r?l=tf[o-n+$r-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,w=new Float32Array(_*g*p),b=new Float32Array(m*g*p),y=new Float32Array(d*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,D=A>2?0:-1,S=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];w.set(S,_*g*A),b.set(f,m*g*A);let M=[A,A,A,A,A,A];y.set(M,d*g*A)}let I=new Cn;I.setAttribute("position",new Dt(w,_)),I.setAttribute("uv",new Dt(b,m)),I.setAttribute("faceIndex",new Dt(y,d)),e.push(I),s>$r&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function rf(n,e,t){let i=new Ci(n,e,t);return i.texture.mapping=Zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ac(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function yx(n,e,t){let i=new Float32Array(nr),s=new B(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function of(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function af(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function jh(){return`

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
	`}function Mx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Sl||l===bl,h=l===$s||l===Ks;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new cc(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new cc(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Sx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function bx(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let b=0,y=w.length;b<y;b+=3){let I=w[b+0],A=w[b+1],R=w[b+2];f.push(I,A,A,R,R,I)}}else if(g!==void 0){let w=g.array;_=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let I=b+0,A=b+1,R=b+2;f.push(I,A,A,R,R,I)}}else return;let m=new(Dh(f)?Uo:Lo)(f,1);m.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function wx(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),t.update(p,i,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function u(f,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*_[w];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ex(n,e,t){let i=new WeakMap,s=new St;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*I*4*u),R=new Do(A,y,I,u);R.type=Pi,R.needsUpdate=!0;let D=b*4;for(let M=0;M<u;M++){let P=m[M],z=d[M],$=w[M],ne=y*I*4*M;for(let oe=0;oe<P.count;oe++){let G=oe*D;p===!0&&(s.fromBufferAttribute(P,oe),A[ne+G+0]=s.x,A[ne+G+1]=s.y,A[ne+G+2]=s.z,A[ne+G+3]=0),g===!0&&(s.fromBufferAttribute(z,oe),A[ne+G+4]=s.x,A[ne+G+5]=s.y,A[ne+G+6]=s.z,A[ne+G+7]=0),_===!0&&(s.fromBufferAttribute($,oe),A[ne+G+8]=s.x,A[ne+G+9]=s.y,A[ne+G+10]=s.z,A[ne+G+11]=$.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new nt(y,I)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ax(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ef=new At,lf=new ko(1,1),Af=new Do,Cf=new $a,Rf=new Fo,cf=[],hf=[],uf=new Float32Array(16),df=new Float32Array(9),ff=new Float32Array(4);function jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function uc(n,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function Dx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;ff.set(i),n.uniformMatrix2fv(this.addr,!1,ff),qt(t,i)}}function Lx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),qt(t,i)}}function Ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;uf.set(i),n.uniformMatrix4fv(this.addr,!1,uf),qt(t,i)}}function Nx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function zx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function Gx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(lf.compareFunction=Rh,r=lf):r=Ef,t.setTexture2D(e||r,s)}function Wx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cf,s)}function Xx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Rf,s)}function qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Af,s)}function Yx(n){switch(n){case 5126:return Cx;case 35664:return Rx;case 35665:return Ix;case 35666:return Px;case 35674:return Dx;case 35675:return Lx;case 35676:return Ux;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zx(n,e){n.uniform1fv(this.addr,e)}function Jx(n,e){let t=jr(e,this.size,2);n.uniform2fv(this.addr,t)}function $x(n,e){let t=jr(e,this.size,3);n.uniform3fv(this.addr,t)}function Kx(n,e){let t=jr(e,this.size,4);n.uniform4fv(this.addr,t)}function jx(n,e){let t=jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Qx(n,e){let t=jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function e_(n,e){let t=jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function t_(n,e){n.uniform1iv(this.addr,e)}function n_(n,e){n.uniform2iv(this.addr,e)}function i_(n,e){n.uniform3iv(this.addr,e)}function s_(n,e){n.uniform4iv(this.addr,e)}function r_(n,e){n.uniform1uiv(this.addr,e)}function o_(n,e){n.uniform2uiv(this.addr,e)}function a_(n,e){n.uniform3uiv(this.addr,e)}function l_(n,e){n.uniform4uiv(this.addr,e)}function c_(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ef,r[o])}function h_(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cf,r[o])}function u_(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rf,r[o])}function d_(n,e,t){let i=this.cache,s=e.length,r=uc(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Af,r[o])}function f_(n){switch(n){case 5126:return Zx;case 35664:return Jx;case 35665:return $x;case 35666:return Kx;case 35674:return jx;case 35675:return Qx;case 35676:return e_;case 5124:case 35670:return t_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}var Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},Xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f_(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function pf(n,e){n.seq.push(e),n.map[e.id]=e}function p_(n,e,t){let i=n.name,s=i.length;for(Gh.lastIndex=0;;){let r=Gh.exec(i),o=Gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pf(t,c===void 0?new Wh(a,n,e):new Xh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new qh(a),pf(t,u)),t=u}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);p_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var m_=37297,g_=0;function x_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var gf=new tt;function __(n){ct._getMatrix(gf,ct.workingColorSpace,n);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Ro:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+x_(n.getShaderSource(e),a)}else return r}function v_(n,e){let t=__(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function y_(n,e){let t;switch(e){case Dd:t="Linear";break;case Ld:t="Reinhard";break;case Ud:t="Cineon";break;case Nd:t="ACESFilmic";break;case Od:t="AgX";break;case Bd:t="Neutral";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new B;function M_(){ct.getLuminanceCoefficients(lc);let n=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function b_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ea(n){return n!==""}function _f(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(n){return n.replace(T_,A_)}var E_=new Map;function A_(n,e){let t=it[e];if(t===void 0){let i=E_.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Yh(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(n){return n.replace(C_,R_)}function R_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function I_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ud?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function P_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case Zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function L_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case Id:e="ENVMAP_BLENDING_MIX";break;case Pd:e="ENVMAP_BLENDING_ADD";break}return e}function U_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function N_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=I_(t),c=P_(t),h=D_(t),u=L_(t),f=U_(t),p=S_(t),g=b_(r),_=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ea).join(`
`),d.length>0&&(d+=`
`)):(m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),d=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?it.tonemapping_pars_fragment:"",t.toneMapping!==Ji?y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),M_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=Yh(o),o=_f(o,t),o=vf(o,t),a=Yh(a),a=_f(a,t),a=vf(a,t),o=yf(o),a=yf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=w+m+o,y=w+d+a,I=mf(s,s.VERTEX_SHADER,b),A=mf(s,s.FRAGMENT_SHADER,y);s.attachShader(_,I),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(I)||"",ne=s.getShaderInfoLog(A)||"",oe=z.trim(),G=$.trim(),ee=ne.trim(),F=!0,ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,A);else{let de=xf(s,I,"vertex"),ye=xf(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+oe+`
`+de+`
`+ye)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(G===""||ee==="")&&(ue=!1);ue&&(P.diagnostics={runnable:F,programLog:oe,vertexShader:{log:G,prefix:m},fragmentShader:{log:ee,prefix:d}})}s.deleteShader(I),s.deleteShader(A),D=new Kr(s,_),S=w_(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,m_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=A,this}var F_=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jh(e),t.set(e,i)),i}},Jh=class{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}};function O_(n,e,t,i,s,r,o){let a=new zr,l=new Zh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,z,$){let ne=z.fog,oe=$.geometry,G=S.isMeshStandardMaterial?z.environment:null,ee=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),F=ee&&ee.mapping===Zo?ee.image.height:null,ue=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let de=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ye=de!==void 0?de.length:0,Ie=0;oe.morphAttributes.position!==void 0&&(Ie=1),oe.morphAttributes.normal!==void 0&&(Ie=2),oe.morphAttributes.color!==void 0&&(Ie=3);let Ve,ze,Fe,j;if(ue){let Ye=Di[ue];Ve=Ye.vertexShader,ze=Ye.fragmentShader}else Ve=S.vertexShader,ze=S.fragmentShader,l.update(S),Fe=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let ce=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Be=$.isInstancedMesh===!0,Re=$.isBatchedMesh===!0,Qe=!!S.map,ut=!!S.matcap,C=!!ee,le=!!S.aoMap,me=!!S.lightMap,ae=!!S.bumpMap,xe=!!S.normalMap,Pe=!!S.displacementMap,ve=!!S.emissiveMap,Le=!!S.metalnessMap,we=!!S.roughnessMap,De=S.anisotropy>0,T=S.clearcoat>0,x=S.dispersion>0,L=S.iridescence>0,W=S.sheen>0,Q=S.transmission>0,X=De&&!!S.anisotropyMap,U=T&&!!S.clearcoatMap,k=T&&!!S.clearcoatNormalMap,K=T&&!!S.clearcoatRoughnessMap,se=L&&!!S.iridescenceMap,V=L&&!!S.iridescenceThicknessMap,te=W&&!!S.sheenColorMap,fe=W&&!!S.sheenRoughnessMap,ie=!!S.specularMap,Y=!!S.specularColorMap,ge=!!S.specularIntensityMap,E=Q&&!!S.transmissionMap,q=Q&&!!S.thicknessMap,pe=!!S.gradientMap,Me=!!S.alphaMap,he=S.alphaTest>0,re=!!S.alphaHash,be=!!S.extensions,Ne=Ji;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let We={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:Ve,fragmentShader:ze,defines:S.defines,customVertexShaderID:Fe,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Re,batchingColor:Re&&$._colorsTexture!==null,instancing:Be,instancingColor:Be&&$.instanceColor!==null,instancingMorph:Be&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ws,alphaToCoverage:!!S.alphaToCoverage,map:Qe,matcap:ut,envMap:C,envMapMode:C&&ee.mapping,envMapCubeUVHeight:F,aoMap:le,lightMap:me,bumpMap:ae,normalMap:xe,displacementMap:f&&Pe,emissiveMap:ve,normalMapObjectSpace:xe&&S.normalMapType===Hd,normalMapTangentSpace:xe&&S.normalMapType===Ch,metalnessMap:Le,roughnessMap:we,anisotropy:De,anisotropyMap:X,clearcoat:T,clearcoatMap:U,clearcoatNormalMap:k,clearcoatRoughnessMap:K,dispersion:x,iridescence:L,iridescenceMap:se,iridescenceThicknessMap:V,sheen:W,sheenColorMap:te,sheenRoughnessMap:fe,specularMap:ie,specularColorMap:Y,specularIntensityMap:ge,transmission:Q,transmissionMap:E,thicknessMap:q,gradientMap:pe,opaque:S.transparent===!1&&S.blending===Hs&&S.alphaToCoverage===!1,alphaMap:Me,alphaTest:he,alphaHash:re,combine:S.combine,mapUv:Qe&&_(S.map.channel),aoMapUv:le&&_(S.aoMap.channel),lightMapUv:me&&_(S.lightMap.channel),bumpMapUv:ae&&_(S.bumpMap.channel),normalMapUv:xe&&_(S.normalMap.channel),displacementMapUv:Pe&&_(S.displacementMap.channel),emissiveMapUv:ve&&_(S.emissiveMap.channel),metalnessMapUv:Le&&_(S.metalnessMap.channel),roughnessMapUv:we&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:U&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:k&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:V&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:te&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(S.sheenRoughnessMap.channel),specularMapUv:ie&&_(S.specularMap.channel),specularColorMapUv:Y&&_(S.specularColorMap.channel),specularIntensityMapUv:ge&&_(S.specularIntensityMap.channel),transmissionMapUv:E&&_(S.transmissionMap.channel),thicknessMapUv:q&&_(S.thicknessMap.channel),alphaMapUv:Me&&_(S.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(xe||De),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!oe.attributes.uv&&(Qe||Me),fog:!!ne,useFog:S.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ce,skinning:$.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Qe&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===gt,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Wt,flipSided:S.side===on,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:be&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function d(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(M,S),b(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],P;if(M){let z=Di[M];P=Qd.clone(z.uniforms)}else P=S.uniforms;return P}function I(S,M){let P;for(let z=0,$=h.length;z<$;z++){let ne=h[z];if(ne.cacheKey===M){P=ne,++P.usedTimes;break}}return P===void 0&&(P=new N_(n,M,S,r),h.push(P)),P}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function B_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function z_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,g,_,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),e++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||z_),i.length>1&&i.sort(f||Sf),s.length>1&&s.sort(f||Sf)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function k_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new bf,n.set(i,[o])):s>=r.length?(o=new bf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function V_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Je};break;case"SpotLight":t={position:new B,direction:new B,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function H_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var G_=0;function W_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function X_(n){let e=new V_,t=H_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new _t,o=new _t;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,w=0,b=0,y=0,I=0,A=0,R=0;c.sort(W_);for(let S=0,M=c.length;S<M;S++){let P=c[S],z=P.color,$=P.intensity,ne=P.distance,oe=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*$,u+=z.g*$,f+=z.b*$;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],$);R++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ee=P.shadow,F=t.get(P);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=oe,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=G,p++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(z).multiplyScalar($),G.distance=ne,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[_]=G;let ee=P.shadow;if(P.map&&(i.spotLightMap[I]=P.map,I++,ee.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[_]=ee.matrix,P.castShadow){let F=t.get(P);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=oe,y++}_++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(z).multiplyScalar($),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=G,m++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let ee=P.shadow,F=t.get(P);F.shadowIntensity=ee.intensity,F.shadowBias=ee.bias,F.shadowNormalBias=ee.normalBias,F.shadowRadius=ee.radius,F.shadowMapSize=ee.mapSize,F.shadowCameraNear=ee.camera.near,F.shadowCameraFar=ee.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=oe,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=G,g++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar($),G.groundColor.copy(P.groundColor).multiplyScalar($),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==y||D.numSpotMaps!==I||D.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=y,D.numSpotMaps=I,D.numLightProbes=R,i.version=G_++)}function l(c,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let b=c[d];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:i}}function wf(n){let e=new X_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function q_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wf(n),e.set(s,[a])):r>=o.length?(a=new wf(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(n,e,t){let i=new Vr,s=new nt,r=new nt,o=new St,a=new il({depthPacking:Vd}),l=new sl,c={},h=t.maxTextureSize,u={[_i]:on,[on]:_i,[Wt]:Wt},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Cn;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ft(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let d=this.type;this.render=function(A,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Zi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let $=d!==Ri&&this.type===Ri,ne=d===Ri&&this.type!==Ri;for(let oe=0,G=A.length;oe<G;oe++){let ee=A[oe],F=ee.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let ue=F.getFrameExtents();if(s.multiply(ue),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,F.mapSize.y=r.y)),F.map===null||$===!0||ne===!0){let ye=this.type!==Ri?{minFilter:Ln,magFilter:Ln}:{};F.map!==null&&F.map.dispose(),F.map=new Ci(s.x,s.y,ye),F.map.texture.name=ee.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let de=F.getViewportCount();for(let ye=0;ye<de;ye++){let Ie=F.getViewport(ye);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),z.viewport(o),F.updateMatrices(ee,ye),i=F.getFrustum(),y(R,D,F.camera,ee,this.type)}F.isPointLightShadow!==!0&&this.type===Ri&&w(F,D),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,P)};function w(A,R){let D=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,D,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,D,p,_,null)}function b(A,R,D,S){let M=null,P=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=D.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=M.uuid,$=R.uuid,ne=c[z];ne===void 0&&(ne={},c[z]=ne);let oe=ne[$];oe===void 0&&(oe=M.clone(),ne[$]=oe,R.addEventListener("dispose",I)),M=oe}if(M.visible=R.visible,M.wireframe=R.wireframe,S===Ri?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=D}return M}function y(A,R,D,S,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let $=e.update(A),ne=A.material;if(Array.isArray(ne)){let oe=$.groups;for(let G=0,ee=oe.length;G<ee;G++){let F=oe[G],ue=ne[F.materialIndex];if(ue&&ue.visible){let de=b(A,ue,S,M);A.onBeforeShadow(n,A,R,D,$,de,F),n.renderBufferDirect(D,null,$,de,A,F),A.onAfterShadow(n,A,R,D,$,de,F)}}}else if(ne.visible){let oe=b(A,ne,S,M);A.onBeforeShadow(n,A,R,D,$,oe,null),n.renderBufferDirect(D,null,$,oe,A,null),A.onAfterShadow(n,A,R,D,$,oe,null)}}let z=A.children;for(let $=0,ne=z.length;$<ne;$++)y(z[$],R,D,S,M)}function I(A){A.target.removeEventListener("dispose",I);for(let D in c){let S=c[D],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var $_={[ml]:gl,[xl]:yl,[_l]:Ml,[Gs]:vl,[gl]:ml,[yl]:xl,[Ml]:_l,[vl]:Gs};function K_(n,e){function t(){let E=!1,q=new St,pe=null,Me=new St(0,0,0,0);return{setMask:function(he){pe!==he&&!E&&(n.colorMask(he,he,he,he),pe=he)},setLocked:function(he){E=he},setClear:function(he,re,be,Ne,We){We===!0&&(he*=Ne,re*=Ne,be*=Ne),q.set(he,re,be,Ne),Me.equals(q)===!1&&(n.clearColor(he,re,be,Ne),Me.copy(q))},reset:function(){E=!1,pe=null,Me.set(-1,0,0,0)}}}function i(){let E=!1,q=!1,pe=null,Me=null,he=null;return{setReversed:function(re){if(q!==re){let be=e.get("EXT_clip_control");re?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),q=re;let Ne=he;he=null,this.setClear(Ne)}},getReversed:function(){return q},setTest:function(re){re?ce(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(re){pe!==re&&!E&&(n.depthMask(re),pe=re)},setFunc:function(re){if(q&&(re=$_[re]),Me!==re){switch(re){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case vl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=re}},setLocked:function(re){E=re},setClear:function(re){he!==re&&(q&&(re=1-re),n.clearDepth(re),he=re)},reset:function(){E=!1,pe=null,Me=null,he=null,q=!1}}}function s(){let E=!1,q=null,pe=null,Me=null,he=null,re=null,be=null,Ne=null,We=null;return{setTest:function(Ye){E||(Ye?ce(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(Ye){q!==Ye&&!E&&(n.stencilMask(Ye),q=Ye)},setFunc:function(Ye,pt,Ot){(pe!==Ye||Me!==pt||he!==Ot)&&(n.stencilFunc(Ye,pt,Ot),pe=Ye,Me=pt,he=Ot)},setOp:function(Ye,pt,Ot){(re!==Ye||be!==pt||Ne!==Ot)&&(n.stencilOp(Ye,pt,Ot),re=Ye,be=pt,Ne=Ot)},setLocked:function(Ye){E=Ye},setClear:function(Ye){We!==Ye&&(n.clearStencil(Ye),We=Ye)},reset:function(){E=!1,q=null,pe=null,Me=null,he=null,re=null,be=null,Ne=null,We=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,b=null,y=null,I=null,A=null,R=new Je(0,0,0),D=0,S=!1,M=null,P=null,z=null,$=null,ne=null,oe=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(F)[1]),G=ee>=1):F.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),G=ee>=2);let ue=null,de={},ye=n.getParameter(n.SCISSOR_BOX),Ie=n.getParameter(n.VIEWPORT),Ve=new St().fromArray(ye),ze=new St().fromArray(Ie);function Fe(E,q,pe,Me){let he=new Uint8Array(4),re=n.createTexture();n.bindTexture(E,re),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<pe;be++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(q+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return re}let j={};j[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Gs),ae(!1),xe(ph),ce(n.CULL_FACE),le(Zi);function ce(E){h[E]!==!0&&(n.enable(E),h[E]=!0)}function Ce(E){h[E]!==!1&&(n.disable(E),h[E]=!1)}function Be(E,q){return u[E]!==q?(n.bindFramebuffer(E,q),u[E]=q,E===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=q),E===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=q),!0):!1}function Re(E,q){let pe=p,Me=!1;if(E){pe=f.get(q),pe===void 0&&(pe=[],f.set(q,pe));let he=E.textures;if(pe.length!==he.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let re=0,be=he.length;re<be;re++)pe[re]=n.COLOR_ATTACHMENT0+re;pe.length=he.length,Me=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(pe)}function Qe(E){return g!==E?(n.useProgram(E),g=E,!0):!1}let ut={[Ss]:n.FUNC_ADD,[fd]:n.FUNC_SUBTRACT,[pd]:n.FUNC_REVERSE_SUBTRACT};ut[md]=n.MIN,ut[gd]=n.MAX;let C={[xd]:n.ZERO,[_d]:n.ONE,[vd]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[bd]:n.DST_COLOR,[Md]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[qa]:n.ONE_MINUS_SRC_ALPHA,[wd]:n.ONE_MINUS_DST_COLOR,[Sd]:n.ONE_MINUS_DST_ALPHA,[Ed]:n.CONSTANT_COLOR,[Ad]:n.ONE_MINUS_CONSTANT_COLOR,[Cd]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function le(E,q,pe,Me,he,re,be,Ne,We,Ye){if(E===Zi){_===!0&&(Ce(n.BLEND),_=!1);return}if(_===!1&&(ce(n.BLEND),_=!0),E!==dd){if(E!==m||Ye!==S){if((d!==Ss||y!==Ss)&&(n.blendEquation(n.FUNC_ADD),d=Ss,y=Ss),Ye)switch(E){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mh:n.blendFunc(n.ONE,n.ONE);break;case gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}w=null,b=null,I=null,A=null,R.set(0,0,0),D=0,m=E,S=Ye}return}he=he||q,re=re||pe,be=be||Me,(q!==d||he!==y)&&(n.blendEquationSeparate(ut[q],ut[he]),d=q,y=he),(pe!==w||Me!==b||re!==I||be!==A)&&(n.blendFuncSeparate(C[pe],C[Me],C[re],C[be]),w=pe,b=Me,I=re,A=be),(Ne.equals(R)===!1||We!==D)&&(n.blendColor(Ne.r,Ne.g,Ne.b,We),R.copy(Ne),D=We),m=E,S=!1}function me(E,q){E.side===Wt?Ce(n.CULL_FACE):ce(n.CULL_FACE);let pe=E.side===on;q&&(pe=!pe),ae(pe),E.blending===Hs&&E.transparent===!1?le(Zi):le(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),r.setMask(E.colorWrite);let Me=E.stencilWrite;a.setTest(Me),Me&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),ve(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function ae(E){M!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),M=E)}function xe(E){E!==cd?(ce(n.CULL_FACE),E!==P&&(E===ph?n.cullFace(n.BACK):E===hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),P=E}function Pe(E){E!==z&&(G&&n.lineWidth(E),z=E)}function ve(E,q,pe){E?(ce(n.POLYGON_OFFSET_FILL),($!==q||ne!==pe)&&(n.polygonOffset(q,pe),$=q,ne=pe)):Ce(n.POLYGON_OFFSET_FILL)}function Le(E){E?ce(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function we(E){E===void 0&&(E=n.TEXTURE0+oe-1),ue!==E&&(n.activeTexture(E),ue=E)}function De(E,q,pe){pe===void 0&&(ue===null?pe=n.TEXTURE0+oe-1:pe=ue);let Me=de[pe];Me===void 0&&(Me={type:void 0,texture:void 0},de[pe]=Me),(Me.type!==E||Me.texture!==q)&&(ue!==pe&&(n.activeTexture(pe),ue=pe),n.bindTexture(E,q||j[E]),Me.type=E,Me.texture=q)}function T(){let E=de[ue];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function L(){try{n.compressedTexImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function W(){try{n.texSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Q(){try{n.texSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function U(){try{n.compressedTexSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function k(){try{n.texStorage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function K(){try{n.texStorage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function se(){try{n.texImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function V(){try{n.texImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function te(E){Ve.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),Ve.copy(E))}function fe(E){ze.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),ze.copy(E))}function ie(E,q){let pe=c.get(q);pe===void 0&&(pe=new WeakMap,c.set(q,pe));let Me=pe.get(E);Me===void 0&&(Me=n.getUniformBlockIndex(q,E.name),pe.set(E,Me))}function Y(E,q){let Me=c.get(q).get(E);l.get(q)!==Me&&(n.uniformBlockBinding(q,Me,E.__bindingPointIndex),l.set(q,Me))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,de={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,w=null,b=null,y=null,I=null,A=null,R=new Je(0,0,0),D=0,S=!1,M=null,P=null,z=null,$=null,ne=null,Ve.set(0,0,n.canvas.width,n.canvas.height),ze.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Ce,bindFramebuffer:Be,drawBuffers:Re,useProgram:Qe,setBlending:le,setMaterial:me,setFlipSided:ae,setCullFace:xe,setLineWidth:Pe,setPolygonOffset:ve,setScissorTest:Le,activeTexture:we,bindTexture:De,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:L,texImage2D:se,texImage3D:V,updateUBOMapping:ie,uniformBlockBinding:Y,texStorage2D:k,texStorage3D:K,texSubImage2D:W,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:U,scissor:te,viewport:fe,reset:ge}}function j_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return p?new OffscreenCanvas(T,x):Po("canvas")}function _(T,x,L){let W=1,Q=De(T);if((Q.width>L||Q.height>L)&&(W=L/Math.max(Q.width,Q.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(W*Q.width),U=Math.floor(W*Q.height);u===void 0&&(u=g(X,U));let k=x?g(X,U):u;return k.width=X,k.height=U,k.getContext("2d").drawImage(T,0,0,X,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+U+")."),k}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,x,L,W,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=x;if(x===n.RED&&(L===n.FLOAT&&(X=n.R32F),L===n.HALF_FLOAT&&(X=n.R16F),L===n.UNSIGNED_BYTE&&(X=n.R8)),x===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.R8UI),L===n.UNSIGNED_SHORT&&(X=n.R16UI),L===n.UNSIGNED_INT&&(X=n.R32UI),L===n.BYTE&&(X=n.R8I),L===n.SHORT&&(X=n.R16I),L===n.INT&&(X=n.R32I)),x===n.RG&&(L===n.FLOAT&&(X=n.RG32F),L===n.HALF_FLOAT&&(X=n.RG16F),L===n.UNSIGNED_BYTE&&(X=n.RG8)),x===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RG8UI),L===n.UNSIGNED_SHORT&&(X=n.RG16UI),L===n.UNSIGNED_INT&&(X=n.RG32UI),L===n.BYTE&&(X=n.RG8I),L===n.SHORT&&(X=n.RG16I),L===n.INT&&(X=n.RG32I)),x===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGB8UI),L===n.UNSIGNED_SHORT&&(X=n.RGB16UI),L===n.UNSIGNED_INT&&(X=n.RGB32UI),L===n.BYTE&&(X=n.RGB8I),L===n.SHORT&&(X=n.RGB16I),L===n.INT&&(X=n.RGB32I)),x===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),L===n.UNSIGNED_INT&&(X=n.RGBA32UI),L===n.BYTE&&(X=n.RGBA8I),L===n.SHORT&&(X=n.RGBA16I),L===n.INT&&(X=n.RGBA32I)),x===n.RGB&&(L===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),x===n.RGBA){let U=Q?Ro:ct.getTransfer(W);L===n.FLOAT&&(X=n.RGBA32F),L===n.HALF_FLOAT&&(X=n.RGBA16F),L===n.UNSIGNED_BYTE&&(X=U===gt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(T,x){let L;return T?x===null||x===As||x===Xr?L=n.DEPTH24_STENCIL8:x===Pi?L=n.DEPTH32F_STENCIL8:x===Gr&&(L=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===As||x===Xr?L=n.DEPTH_COMPONENT24:x===Pi?L=n.DEPTH_COMPONENT32F:x===Gr&&(L=n.DEPTH_COMPONENT16),L}function I(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ln&&T.minFilter!==An?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){let x=T.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&h.delete(x)}function R(T){let x=T.target;x.removeEventListener("dispose",R),M(x)}function D(T){let x=i.get(T);if(x.__webglInit===void 0)return;let L=T.source,W=f.get(L);if(W){let Q=W[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(T),Object.keys(W).length===0&&f.delete(L)}i.remove(T)}function S(T){let x=i.get(T);n.deleteTexture(x.__webglTexture);let L=T.source,W=f.get(L);delete W[x.__cacheKey],o.memory.textures--}function M(T){let x=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let Q=0;Q<x.__webglFramebuffer[W].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[W][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)n.deleteFramebuffer(x.__webglFramebuffer[W]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let L=T.textures;for(let W=0,Q=L.length;W<Q;W++){let X=i.get(L[W]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(L[W])}i.remove(T)}let P=0;function z(){P=0}function $(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function ne(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function oe(T,x){let L=i.get(T);if(T.isVideoTexture&&Le(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(L,T,x);return}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+x)}function G(T,x){let L=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){j(L,T,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+x)}function ee(T,x){let L=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version){j(L,T,x);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+x)}function F(T,x){let L=i.get(T);if(T.version>0&&L.__version!==T.version){ce(L,T,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+x)}let ue={[Wi]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Lr]:n.MIRRORED_REPEAT},de={[Ln]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},ye={[Gd]:n.NEVER,[Jd]:n.ALWAYS,[Wd]:n.LESS,[Rh]:n.LEQUAL,[Xd]:n.EQUAL,[Zd]:n.GEQUAL,[qd]:n.GREATER,[Yd]:n.NOTEQUAL};function Ie(T,x){if(x.type===Pi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===An||x.magFilter===wl||x.magFilter===Jo||x.magFilter===Ii||x.minFilter===An||x.minFilter===wl||x.minFilter===Jo||x.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ue[x.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ue[x.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ue[x.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,de[x.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,de[x.minFilter]),x.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ye[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ln||x.minFilter!==Jo&&x.minFilter!==Ii||x.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ve(T,x){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));let W=x.source,Q=f.get(W);Q===void 0&&(Q={},f.set(W,Q));let X=ne(x);if(X!==T.__cacheKey){Q[X]===void 0&&(Q[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),Q[X].usedTimes++;let U=Q[T.__cacheKey];U!==void 0&&(Q[T.__cacheKey].usedTimes--,U.usedTimes===0&&S(x)),T.__cacheKey=X,T.__webglTexture=Q[X].texture}return L}function ze(T,x,L){return Math.floor(Math.floor(T/L)/x)}function Fe(T,x,L,W){let X=T.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,L,W,x.data);else{X.sort((V,te)=>V.start-te.start);let U=0;for(let V=1;V<X.length;V++){let te=X[U],fe=X[V],ie=te.start+te.count,Y=ze(fe.start,x.width,4),ge=ze(te.start,x.width,4);fe.start<=ie+1&&Y===ge&&ze(fe.start+fe.count-1,x.width,4)===Y?te.count=Math.max(te.count,fe.start+fe.count-te.start):(++U,X[U]=fe)}X.length=U+1;let k=n.getParameter(n.UNPACK_ROW_LENGTH),K=n.getParameter(n.UNPACK_SKIP_PIXELS),se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let V=0,te=X.length;V<te;V++){let fe=X[V],ie=Math.floor(fe.start/4),Y=Math.ceil(fe.count/4),ge=ie%x.width,E=Math.floor(ie/x.width),q=Y,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(n.UNPACK_SKIP_ROWS,E),t.texSubImage2D(n.TEXTURE_2D,0,ge,E,q,pe,L,W,x.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,k),n.pixelStorei(n.UNPACK_SKIP_PIXELS,K),n.pixelStorei(n.UNPACK_SKIP_ROWS,se)}}function j(T,x,L){let W=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=n.TEXTURE_3D);let Q=Ve(T,x),X=x.source;t.bindTexture(W,T.__webglTexture,n.TEXTURE0+L);let U=i.get(X);if(X.version!==U.__version||Q===!0){t.activeTexture(n.TEXTURE0+L);let k=ct.getPrimaries(ct.workingColorSpace),K=x.colorSpace===$i?null:ct.getPrimaries(x.colorSpace),se=x.colorSpace===$i||k===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let V=_(x.image,!1,s.maxTextureSize);V=we(x,V);let te=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),ie=b(x.internalFormat,te,fe,x.colorSpace,x.isVideoTexture);Ie(W,x);let Y,ge=x.mipmaps,E=x.isVideoTexture!==!0,q=U.__version===void 0||Q===!0,pe=X.dataReady,Me=I(x,V);if(x.isDepthTexture)ie=y(x.format===qr,x.type),q&&(E?t.texStorage2D(n.TEXTURE_2D,1,ie,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,ie,V.width,V.height,0,te,fe,null));else if(x.isDataTexture)if(ge.length>0){E&&q&&t.texStorage2D(n.TEXTURE_2D,Me,ie,ge[0].width,ge[0].height);for(let he=0,re=ge.length;he<re;he++)Y=ge[he],E?pe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Y.width,Y.height,te,fe,Y.data):t.texImage2D(n.TEXTURE_2D,he,ie,Y.width,Y.height,0,te,fe,Y.data);x.generateMipmaps=!1}else E?(q&&t.texStorage2D(n.TEXTURE_2D,Me,ie,V.width,V.height),pe&&Fe(x,V,te,fe)):t.texImage2D(n.TEXTURE_2D,0,ie,V.width,V.height,0,te,fe,V.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){E&&q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ie,ge[0].width,ge[0].height,V.depth);for(let he=0,re=ge.length;he<re;he++)if(Y=ge[he],x.format!==Un)if(te!==null)if(E){if(pe)if(x.layerUpdates.size>0){let be=Oh(Y.width,Y.height,x.format,x.type);for(let Ne of x.layerUpdates){let We=Y.data.subarray(Ne*be/Y.data.BYTES_PER_ELEMENT,(Ne+1)*be/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ne,Y.width,Y.height,1,te,We)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,V.depth,te,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,ie,Y.width,Y.height,V.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,Y.width,Y.height,V.depth,te,fe,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,ie,Y.width,Y.height,V.depth,0,te,fe,Y.data)}else{E&&q&&t.texStorage2D(n.TEXTURE_2D,Me,ie,ge[0].width,ge[0].height);for(let he=0,re=ge.length;he<re;he++)Y=ge[he],x.format!==Un?te!==null?E?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,Y.width,Y.height,te,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,he,ie,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?pe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,Y.width,Y.height,te,fe,Y.data):t.texImage2D(n.TEXTURE_2D,he,ie,Y.width,Y.height,0,te,fe,Y.data)}else if(x.isDataArrayTexture)if(E){if(q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Me,ie,V.width,V.height,V.depth),pe)if(x.layerUpdates.size>0){let he=Oh(V.width,V.height,x.format,x.type);for(let re of x.layerUpdates){let be=V.data.subarray(re*he/V.data.BYTES_PER_ELEMENT,(re+1)*he/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,V.width,V.height,1,te,fe,be)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,te,fe,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,V.width,V.height,V.depth,0,te,fe,V.data);else if(x.isData3DTexture)E?(q&&t.texStorage3D(n.TEXTURE_3D,Me,ie,V.width,V.height,V.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,te,fe,V.data)):t.texImage3D(n.TEXTURE_3D,0,ie,V.width,V.height,V.depth,0,te,fe,V.data);else if(x.isFramebufferTexture){if(q)if(E)t.texStorage2D(n.TEXTURE_2D,Me,ie,V.width,V.height);else{let he=V.width,re=V.height;for(let be=0;be<Me;be++)t.texImage2D(n.TEXTURE_2D,be,ie,he,re,0,te,fe,null),he>>=1,re>>=1}}else if(ge.length>0){if(E&&q){let he=De(ge[0]);t.texStorage2D(n.TEXTURE_2D,Me,ie,he.width,he.height)}for(let he=0,re=ge.length;he<re;he++)Y=ge[he],E?pe&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,te,fe,Y):t.texImage2D(n.TEXTURE_2D,he,ie,te,fe,Y);x.generateMipmaps=!1}else if(E){if(q){let he=De(V);t.texStorage2D(n.TEXTURE_2D,Me,ie,he.width,he.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,fe,V)}else t.texImage2D(n.TEXTURE_2D,0,ie,te,fe,V);m(x)&&d(W),U.__version=X.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ce(T,x,L){if(x.image.length!==6)return;let W=Ve(T,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+L);let X=i.get(Q);if(Q.version!==X.__version||W===!0){t.activeTexture(n.TEXTURE0+L);let U=ct.getPrimaries(ct.workingColorSpace),k=x.colorSpace===$i?null:ct.getPrimaries(x.colorSpace),K=x.colorSpace===$i||U===k?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let se=x.isCompressedTexture||x.image[0].isCompressedTexture,V=x.image[0]&&x.image[0].isDataTexture,te=[];for(let re=0;re<6;re++)!se&&!V?te[re]=_(x.image[re],!0,s.maxCubemapSize):te[re]=V?x.image[re].image:x.image[re],te[re]=we(x,te[re]);let fe=te[0],ie=r.convert(x.format,x.colorSpace),Y=r.convert(x.type),ge=b(x.internalFormat,ie,Y,x.colorSpace),E=x.isVideoTexture!==!0,q=X.__version===void 0||W===!0,pe=Q.dataReady,Me=I(x,fe);Ie(n.TEXTURE_CUBE_MAP,x);let he;if(se){E&&q&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,ge,fe.width,fe.height);for(let re=0;re<6;re++){he=te[re].mipmaps;for(let be=0;be<he.length;be++){let Ne=he[be];x.format!==Un?ie!==null?E?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,Ne.width,Ne.height,ie,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,ge,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,0,0,Ne.width,Ne.height,ie,Y,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be,ge,Ne.width,Ne.height,0,ie,Y,Ne.data)}}}else{if(he=x.mipmaps,E&&q){he.length>0&&Me++;let re=De(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Me,ge,re.width,re.height)}for(let re=0;re<6;re++)if(V){E?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,te[re].width,te[re].height,ie,Y,te[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ge,te[re].width,te[re].height,0,ie,Y,te[re].data);for(let be=0;be<he.length;be++){let We=he[be].image[re].image;E?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,We.width,We.height,ie,Y,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,ge,We.width,We.height,0,ie,Y,We.data)}}else{E?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ie,Y,te[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ge,ie,Y,te[re]);for(let be=0;be<he.length;be++){let Ne=he[be];E?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,0,0,ie,Y,Ne.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,be+1,ge,ie,Y,Ne.image[re])}}}m(x)&&d(n.TEXTURE_CUBE_MAP),X.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function Ce(T,x,L,W,Q,X){let U=r.convert(L.format,L.colorSpace),k=r.convert(L.type),K=b(L.internalFormat,U,k,L.colorSpace),se=i.get(x),V=i.get(L);if(V.__renderTarget=x,!se.__hasExternalTextures){let te=Math.max(1,x.width>>X),fe=Math.max(1,x.height>>X);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,K,te,fe,x.depth,0,U,k,null):t.texImage2D(Q,X,K,te,fe,0,U,k,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ve(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,Q,V.__webglTexture,0,Pe(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,Q,V.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(T,x,L){if(n.bindRenderbuffer(n.RENDERBUFFER,T),x.depthBuffer){let W=x.depthTexture,Q=W&&W.isDepthTexture?W.type:null,X=y(x.stencilBuffer,Q),U=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=Pe(x);ve(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,k,X,x.width,x.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,k,X,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,X,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,T)}else{let W=x.textures;for(let Q=0;Q<W.length;Q++){let X=W[Q],U=r.convert(X.format,X.colorSpace),k=r.convert(X.type),K=b(X.internalFormat,U,k,X.colorSpace),se=Pe(x);L&&ve(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,K,x.width,x.height):ve(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Re(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=i.get(x.depthTexture);W.__renderTarget=x,(!W.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),oe(x.depthTexture,0);let Q=W.__webglTexture,X=Pe(x);if(x.depthTexture.format===Ur)ve(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(x.depthTexture.format===qr)ve(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Qe(T){let x=i.get(T),L=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",Q)};W.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=W}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let W=T.texture.mipmaps;W&&W.length>0?Re(x.__webglFramebuffer[0],T):Re(x.__webglFramebuffer,T)}else if(L){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=n.createRenderbuffer(),Be(x.__webglDepthbuffer[W],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,X)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Be(x.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(T,x,L){let W=i.get(T);x!==void 0&&Ce(W.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Qe(T)}function C(T){let x=T.texture,L=i.get(T),W=i.get(x);T.addEventListener("dispose",R);let Q=T.textures,X=T.isWebGLCubeRenderTarget===!0,U=Q.length>1;if(U||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=x.version,o.memory.textures++),X){L.__webglFramebuffer=[];for(let k=0;k<6;k++)if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer[k]=[];for(let K=0;K<x.mipmaps.length;K++)L.__webglFramebuffer[k][K]=n.createFramebuffer()}else L.__webglFramebuffer[k]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer=[];for(let k=0;k<x.mipmaps.length;k++)L.__webglFramebuffer[k]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(U)for(let k=0,K=Q.length;k<K;k++){let se=i.get(Q[k]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&ve(T)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let k=0;k<Q.length;k++){let K=Q[k];L.__webglColorRenderbuffer[k]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[k]);let se=r.convert(K.format,K.colorSpace),V=r.convert(K.type),te=b(K.internalFormat,se,V,K.colorSpace,T.isXRRenderTarget===!0),fe=Pe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+k,n.RENDERBUFFER,L.__webglColorRenderbuffer[k])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,x);for(let k=0;k<6;k++)if(x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Ce(L.__webglFramebuffer[k][K],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,K);else Ce(L.__webglFramebuffer[k],T,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);m(x)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let k=0,K=Q.length;k<K;k++){let se=Q[k],V=i.get(se),te=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(te=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,V.__webglTexture),Ie(te,se),Ce(L.__webglFramebuffer,T,se,n.COLOR_ATTACHMENT0+k,te,0),m(se)&&d(te)}t.unbindTexture()}else{let k=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(k=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,W.__webglTexture),Ie(k,x),x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Ce(L.__webglFramebuffer[K],T,x,n.COLOR_ATTACHMENT0,k,K);else Ce(L.__webglFramebuffer,T,x,n.COLOR_ATTACHMENT0,k,0);m(x)&&d(k),t.unbindTexture()}T.depthBuffer&&Qe(T)}function le(T){let x=T.textures;for(let L=0,W=x.length;L<W;L++){let Q=x[L];if(m(Q)){let X=w(T),U=i.get(Q).__webglTexture;t.bindTexture(X,U),d(X),t.unbindTexture()}}}let me=[],ae=[];function xe(T){if(T.samples>0){if(ve(T)===!1){let x=T.textures,L=T.width,W=T.height,Q=n.COLOR_BUFFER_BIT,X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=i.get(T),k=x.length>1;if(k)for(let se=0;se<x.length;se++)t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let K=T.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let se=0;se<x.length;se++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),k){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,U.__webglColorRenderbuffer[se]);let V=i.get(x[se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,L,W,0,0,L,W,Q,n.NEAREST),l===!0&&(me.length=0,ae.length=0,me.push(n.COLOR_ATTACHMENT0+se),T.depthBuffer&&T.resolveDepthBuffer===!1&&(me.push(X),ae.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),k)for(let se=0;se<x.length;se++){t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,U.__webglColorRenderbuffer[se]);let V=i.get(x[se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Pe(T){return Math.min(s.maxSamples,T.samples)}function ve(T){let x=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Le(T){let x=o.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function we(T,x){let L=T.colorSpace,W=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==Ws&&L!==$i&&(ct.getTransfer(L)===gt?(W!==Un||Q!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),x}function De(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=z,this.setTexture2D=oe,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=F,this.rebindTextures=ut,this.setupRenderTarget=C,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ve}function Q_(n,e){function t(i,s=$i){let r,o=ct.getTransfer(s);if(i===yi)return n.UNSIGNED_BYTE;if(i===El)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return n.BYTE;if(i===Mh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===As)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===wh)return n.ALPHA;if(i===Th)return n.RGB;if(i===Un)return n.RGBA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===Eh)return n.RED;if(i===Cl)return n.RED_INTEGER;if(i===Ah)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Il)return n.RGBA_INTEGER;if(i===$o||i===Ko||i===jo||i===Qo)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Dl||i===Ll||i===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Fl||i===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nl||i===Fl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ol)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===zl||i===kl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jl||i===Ql||i===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===jl)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===ic||i===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Xi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new $h,d={},w=t.getContextAttributes(),b=null,y=null,I=[],A=[],R=new nt,D=null,S=new gn;S.viewport=new St;let M=new gn;M.viewport=new St;let P=[S,M],z=new pl,$=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=I[j];return ce===void 0&&(ce=new kr,I[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=I[j];return ce===void 0&&(ce=new kr,I[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=I[j];return ce===void 0&&(ce=new kr,I[j]=ce),ce.getHandSpace()};function oe(j){let ce=A.indexOf(j.inputSource);if(ce===-1)return;let Ce=I[ce];Ce!==void 0&&(Ce.update(j.inputSource,j.frame,c||o),Ce.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let j=0;j<I.length;j++){let ce=A[j];ce!==null&&(A[j]=null,I[j].disconnect(ce))}$=null,ne=null,m.reset();for(let j in d)delete d[j];e.setRenderTarget(b),p=null,f=null,u=null,s=null,y=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),w.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Be=null,Re=null;w.depth&&(Re=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=w.stencil?qr:Ur,Be=w.stencil?Xr:As);let Qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ci(f.textureWidth,f.textureHeight,{format:Un,type:yi,depthTexture:new ko(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ce={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ci(p.framebufferWidth,p.framebufferHeight,{format:Un,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(j){for(let ce=0;ce<j.removed.length;ce++){let Ce=j.removed[ce],Be=A.indexOf(Ce);Be>=0&&(A[Be]=null,I[Be].disconnect(Ce))}for(let ce=0;ce<j.added.length;ce++){let Ce=j.added[ce],Be=A.indexOf(Ce);if(Be===-1){for(let Qe=0;Qe<I.length;Qe++)if(Qe>=A.length){A.push(Ce),Be=Qe;break}else if(A[Qe]===null){A[Qe]=Ce,Be=Qe;break}if(Be===-1)break}let Re=I[Be];Re&&Re.connect(Ce)}}let F=new B,ue=new B;function de(j,ce,Ce){F.setFromMatrixPosition(ce.matrixWorld),ue.setFromMatrixPosition(Ce.matrixWorld);let Be=F.distanceTo(ue),Re=ce.projectionMatrix.elements,Qe=Ce.projectionMatrix.elements,ut=Re[14]/(Re[10]-1),C=Re[14]/(Re[10]+1),le=(Re[9]+1)/Re[5],me=(Re[9]-1)/Re[5],ae=(Re[8]-1)/Re[0],xe=(Qe[8]+1)/Qe[0],Pe=ut*ae,ve=ut*xe,Le=Be/(-ae+xe),we=Le*-ae;if(ce.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(we),j.translateZ(Le),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Re[10]===-1)j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let De=ut+Le,T=C+Le,x=Pe-we,L=ve+(Be-we),W=le*C/T*De,Q=me*C/T*De;j.projectionMatrix.makePerspective(x,L,W,Q,De,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ye(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ce=j.near,Ce=j.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),z.near=M.near=S.near=ce,z.far=M.far=S.far=Ce,($!==z.near||ne!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),$=z.near,ne=z.far),z.layers.mask=j.layers.mask|6,S.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let Be=j.parent,Re=z.cameras;ye(z,Be);for(let Qe=0;Qe<Re.length;Qe++)ye(Re[Qe],Be);Re.length===2?de(z,S,M):z.projectionMatrix.copy(S.projectionMatrix),Ie(j,z,Be)};function Ie(j,ce,Ce){Ce===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(Ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Nr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(j){return d[j]};let Ve=null;function ze(j,ce){if(h=ce.getViewerPose(c||o),g=ce,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Be=!1;Ce.length!==z.cameras.length&&(z.cameras.length=0,Be=!0);for(let C=0;C<Ce.length;C++){let le=Ce[C],me=null;if(p!==null)me=p.getViewport(le);else{let xe=u.getViewSubImage(f,le);me=xe.viewport,C===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let ae=P[C];ae===void 0&&(ae=new gn,ae.layers.enable(C),ae.viewport=new St,P[C]=ae),ae.matrix.fromArray(le.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(le.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(me.x,me.y,me.width,me.height),C===0&&(z.matrix.copy(ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Be===!0&&z.cameras.push(ae)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let C=u.getDepthInformation(Ce[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Re&&Re.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let C=0;C<Ce.length;C++){let le=Ce[C].camera;if(le){let me=d[le];me||(me=new Vo,d[le]=me);let ae=u.getCameraImage(le);me.sourceTexture=ae}}}}for(let Ce=0;Ce<I.length;Ce++){let Be=A[Ce],Re=I[Ce];Be!==null&&Re!==void 0&&Re.update(Be,ce,c||o)}Ve&&Ve(j,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Fe=new Tf;Fe.setAnimationLoop(ze),this.setAnimationLoop=function(j){Ve=j},this.dispose=function(){}}},er=new Xn,nv=new _t;function iv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Lh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,b,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,w,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===on&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===on&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,er.copy(y),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(er)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===on&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let y=b.program;i.uniformBlockBinding(w,y)}function c(w,b){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let I=b.program;i.updateUBOMapping(w,I);let A=e.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function h(w){let b=u();w.__bindingPointIndex=b;let y=n.createBuffer(),I=w.__size,A=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=s[w.id],y=w.uniforms,I=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,R=y.length;A<R;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=D.length;S<M;S++){let P=D[S];if(p(P,A,S,I)===!0){let z=P.__offset,$=Array.isArray(P.value)?P.value:[P.value],ne=0;for(let oe=0;oe<$.length;oe++){let G=$[oe],ee=_(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,z+ne,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,ne),ne+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,b,y,I){let A=w.value,R=b+"_"+y;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{let D=I[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return I[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(w){let b=w.uniforms,y=0,I=16;for(let R=0,D=b.length;R<D;R++){let S=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,P=S.length;M<P;M++){let z=S[M],$=Array.isArray(z.value)?z.value:[z.value];for(let ne=0,oe=$.length;ne<oe;ne++){let G=$[ne],ee=_(G),F=y%I,ue=F%ee.boundary,de=F+ue;y+=ue,de!==0&&I-de<ee.storage&&(y+=I-de),z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=ee.storage}}}let A=y%I;return A>0&&(y+=I-A),w.__size=y,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var hc=class{constructor(e={}){let{canvas:t=$d(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,I=!1;this._outputColorSpace=zt;let A=0,R=0,D=null,S=-1,M=null,P=new St,z=new St,$=null,ne=new Je(0),oe=0,G=t.width,ee=t.height,F=1,ue=null,de=null,ye=new St(0,0,G,ee),Ie=new St(0,0,G,ee),Ve=!1,ze=new Vr,Fe=!1,j=!1,ce=new _t,Ce=new B,Be=new St,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ut(){return D===null?F:1}let C=i;function le(v,N){return t.getContext(v,N)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",he,!1),C===null){let N="webgl2";if(C=le(N,v),C===null)throw le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let me,ae,xe,Pe,ve,Le,we,De,T,x,L,W,Q,X,U,k,K,se,V,te,fe,ie,Y,ge;function E(){me=new Sx(C),me.init(),ie=new Q_(C,me),ae=new mx(C,me,e,ie),xe=new K_(C,me),ae.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),Pe=new Tx(C),ve=new B_,Le=new j_(C,me,xe,ve,ae,ie,Pe),we=new xx(y),De=new Mx(y),T=new Pm(C),Y=new fx(C,T),x=new bx(C,T,Pe,Y),L=new Ax(C,x,T,Pe),V=new Ex(C,ae,Le),k=new gx(ve),W=new O_(y,we,De,me,ae,Y,k),Q=new iv(y,ve),X=new k_,U=new q_(me),se=new dx(y,we,De,xe,L,p,l),K=new J_(y,L,ae),ge=new sv(C,Pe,ae,xe),te=new px(C,me,Pe),fe=new wx(C,me,Pe),Pe.programs=W.programs,y.capabilities=ae,y.extensions=me,y.properties=ve,y.renderLists=X,y.shadowMap=K,y.state=xe,y.info=Pe}E();let q=new Kh(y,C);this.xr=q,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=me.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=me.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(v){v!==void 0&&(F=v,this.setSize(G,ee,!1))},this.getSize=function(v){return v.set(G,ee)},this.setSize=function(v,N,Z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=v,ee=N,t.width=Math.floor(v*F),t.height=Math.floor(N*F),Z===!0&&(t.style.width=v+"px",t.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(G*F,ee*F).floor()},this.setDrawingBufferSize=function(v,N,Z){G=v,ee=N,F=Z,t.width=Math.floor(v*Z),t.height=Math.floor(N*Z),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(P)},this.getViewport=function(v){return v.copy(ye)},this.setViewport=function(v,N,Z,J){v.isVector4?ye.set(v.x,v.y,v.z,v.w):ye.set(v,N,Z,J),xe.viewport(P.copy(ye).multiplyScalar(F).round())},this.getScissor=function(v){return v.copy(Ie)},this.setScissor=function(v,N,Z,J){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,N,Z,J),xe.scissor(z.copy(Ie).multiplyScalar(F).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(v){xe.setScissorTest(Ve=v)},this.setOpaqueSort=function(v){ue=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,Z=!0){let J=0;if(v){let O=!1;if(D!==null){let _e=D.texture.format;O=_e===Il||_e===Rl||_e===Cl}if(O){let _e=D.texture.type,Ee=_e===yi||_e===As||_e===Gr||_e===Xr||_e===El||_e===Al,Oe=se.getClearColor(),Ue=se.getClearAlpha(),qe=Oe.r,Ze=Oe.g,ke=Oe.b;Ee?(g[0]=qe,g[1]=Ze,g[2]=ke,g[3]=Ue,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=qe,_[1]=Ze,_[2]=ke,_[3]=Ue,C.clearBufferiv(C.COLOR,0,_))}else J|=C.COLOR_BUFFER_BIT}N&&(J|=C.DEPTH_BUFFER_BIT),Z&&(J|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",he,!1),se.dispose(),X.dispose(),U.dispose(),ve.dispose(),we.dispose(),De.dispose(),L.dispose(),Y.dispose(),ge.dispose(),W.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ot),q.removeEventListener("sessionend",Jt),Tt.stop()};function pe(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let v=Pe.autoReset,N=K.enabled,Z=K.autoUpdate,J=K.needsUpdate,O=K.type;E(),Pe.autoReset=v,K.enabled=N,K.autoUpdate=Z,K.needsUpdate=J,K.type=O}function he(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function re(v){let N=v.target;N.removeEventListener("dispose",re),be(N)}function be(v){Ne(v),ve.remove(v)}function Ne(v){let N=ve.get(v).programs;N!==void 0&&(N.forEach(function(Z){W.releaseProgram(Z)}),v.isShaderMaterial&&W.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,Z,J,O,_e){N===null&&(N=Re);let Ee=O.isMesh&&O.matrixWorld.determinant()<0,Oe=fn(v,N,Z,J,O);xe.setMaterial(J,Ee);let Ue=Z.index,qe=1;if(J.wireframe===!0){if(Ue=x.getWireframeAttribute(Z),Ue===void 0)return;qe=2}let Ze=Z.drawRange,ke=Z.attributes.position,ot=Ze.start*qe,xt=(Ze.start+Ze.count)*qe;_e!==null&&(ot=Math.max(ot,_e.start*qe),xt=Math.min(xt,(_e.start+_e.count)*qe)),Ue!==null?(ot=Math.max(ot,0),xt=Math.min(xt,Ue.count)):ke!=null&&(ot=Math.max(ot,0),xt=Math.min(xt,ke.count));let Pt=xt-ot;if(Pt<0||Pt===1/0)return;Y.setup(O,J,Oe,Z,Ue);let bt,vt=te;if(Ue!==null&&(bt=T.get(Ue),vt=fe,vt.setIndex(bt)),O.isMesh)J.wireframe===!0?(xe.setLineWidth(J.wireframeLinewidth*ut()),vt.setMode(C.LINES)):vt.setMode(C.TRIANGLES);else if(O.isLine){let He=J.linewidth;He===void 0&&(He=1),xe.setLineWidth(He*ut()),O.isLineSegments?vt.setMode(C.LINES):O.isLineLoop?vt.setMode(C.LINE_LOOP):vt.setMode(C.LINE_STRIP)}else O.isPoints?vt.setMode(C.POINTS):O.isSprite&&vt.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))vt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let He=O._multiDrawStarts,Ct=O._multiDrawCounts,dt=O._multiDrawCount,Vn=Ue?T.get(Ue).bytesPerElement:1,xr=ve.get(J).currentProgram.getUniforms();for(let Hn=0;Hn<dt;Hn++)xr.setValue(C,"_gl_DrawID",Hn),vt.render(He[Hn]/Vn,Ct[Hn])}else if(O.isInstancedMesh)vt.renderInstances(ot,Pt,O.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,He);vt.renderInstances(ot,Pt,Ct)}else vt.render(ot,Pt)};function We(v,N,Z){v.transparent===!0&&v.side===Wt&&v.forceSinglePass===!1?(v.side=on,v.needsUpdate=!0,Nt(v,N,Z),v.side=_i,v.needsUpdate=!0,Nt(v,N,Z),v.side=Wt):Nt(v,N,Z)}this.compile=function(v,N,Z=null){Z===null&&(Z=v),d=U.get(Z),d.init(N),b.push(d),Z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),v!==Z&&v.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let J=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let _e=O.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let Oe=_e[Ee];We(Oe,Z,O),J.add(Oe)}else We(_e,Z,O),J.add(_e)}),d=b.pop(),J},this.compileAsync=function(v,N,Z=null){let J=this.compile(v,N,Z);return new Promise(O=>{function _e(){if(J.forEach(function(Ee){ve.get(Ee).currentProgram.isReady()&&J.delete(Ee)}),J.size===0){O(v);return}setTimeout(_e,10)}me.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ye=null;function pt(v){Ye&&Ye(v)}function Ot(){Tt.stop()}function Jt(){Tt.start()}let Tt=new Tf;Tt.setAnimationLoop(pt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(v){Ye=v,q.setAnimationLoop(v),v===null?Tt.stop():Tt.start()},q.addEventListener("sessionstart",Ot),q.addEventListener("sessionend",Jt),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,N,D),d=U.get(v,b.length),d.init(N),b.push(d),ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ze.setFromProjectionMatrix(ce,xi,N.reversedDepth),j=this.localClippingEnabled,Fe=k.init(this.clippingPlanes,j),m=X.get(v,w.length),m.init(),w.push(m),q.enabled===!0&&q.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&dn(_e,N,-1/0,y.sortObjects)}dn(v,N,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ue,de),Qe=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Qe&&se.addToRenderList(m,v),this.info.render.frame++,Fe===!0&&k.beginShadows();let Z=d.state.shadowsArray;K.render(Z,v,N),Fe===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,O=m.transmissive;if(d.setupLights(),N.isArrayCamera){let _e=N.cameras;if(O.length>0)for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++){let Ue=_e[Ee];Fi(J,O,v,Ue)}Qe&&se.render(v);for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++){let Ue=_e[Ee];bn(m,v,Ue,Ue.viewport)}}else O.length>0&&Fi(J,O,v,N),Qe&&se.render(v),bn(m,v,N);D!==null&&R===0&&(Le.updateMultisampleRenderTarget(D),Le.updateRenderTargetMipmap(D)),v.isScene===!0&&v.onAfterRender(y,v,N),Y.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(d=b[b.length-1],Fe===!0&&k.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function dn(v,N,Z,J){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)Z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)d.pushLight(v),v.castShadow&&d.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||ze.intersectsSprite(v)){J&&Be.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ce);let Ee=L.update(v),Oe=v.material;Oe.visible&&m.push(v,Ee,Oe,Z,Be.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||ze.intersectsObject(v))){let Ee=L.update(v),Oe=v.material;if(J&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Be.copy(v.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Be.copy(Ee.boundingSphere.center)),Be.applyMatrix4(v.matrixWorld).applyMatrix4(ce)),Array.isArray(Oe)){let Ue=Ee.groups;for(let qe=0,Ze=Ue.length;qe<Ze;qe++){let ke=Ue[qe],ot=Oe[ke.materialIndex];ot&&ot.visible&&m.push(v,Ee,ot,Z,Be.z,ke)}}else Oe.visible&&m.push(v,Ee,Oe,Z,Be.z,null)}}let _e=v.children;for(let Ee=0,Oe=_e.length;Ee<Oe;Ee++)dn(_e[Ee],N,Z,J)}function bn(v,N,Z,J){let O=v.opaque,_e=v.transmissive,Ee=v.transparent;d.setupLightsView(Z),Fe===!0&&k.setGlobalState(y.clippingPlanes,Z),J&&xe.viewport(P.copy(J)),O.length>0&&wn(O,N,Z),_e.length>0&&wn(_e,N,Z),Ee.length>0&&wn(Ee,N,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Fi(v,N,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[J.id]===void 0&&(d.state.transmissionRenderTarget[J.id]=new Ci(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Wr:yi,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let _e=d.state.transmissionRenderTarget[J.id],Ee=J.viewport||P;_e.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);let Oe=y.getRenderTarget(),Ue=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(ne),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),Qe&&se.render(Z);let Ze=y.toneMapping;y.toneMapping=Ji;let ke=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),d.setupLightsView(J),Fe===!0&&k.setGlobalState(y.clippingPlanes,J),wn(v,Z,J),Le.updateMultisampleRenderTarget(_e),Le.updateRenderTargetMipmap(_e),me.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let xt=0,Pt=N.length;xt<Pt;xt++){let bt=N[xt],vt=bt.object,He=bt.geometry,Ct=bt.material,dt=bt.group;if(Ct.side===Wt&&vt.layers.test(J.layers)){let Vn=Ct.side;Ct.side=on,Ct.needsUpdate=!0,Oi(vt,Z,J,He,Ct,dt),Ct.side=Vn,Ct.needsUpdate=!0,ot=!0}}ot===!0&&(Le.updateMultisampleRenderTarget(_e),Le.updateRenderTargetMipmap(_e))}y.setRenderTarget(Oe,Ue,qe),y.setClearColor(ne,oe),ke!==void 0&&(J.viewport=ke),y.toneMapping=Ze}function wn(v,N,Z){let J=N.isScene===!0?N.overrideMaterial:null;for(let O=0,_e=v.length;O<_e;O++){let Ee=v[O],Oe=Ee.object,Ue=Ee.geometry,qe=Ee.group,Ze=Ee.material;Ze.allowOverride===!0&&J!==null&&(Ze=J),Oe.layers.test(Z.layers)&&Oi(Oe,N,Z,Ue,Ze,qe)}}function Oi(v,N,Z,J,O,_e){v.onBeforeRender(y,N,Z,J,O,_e),v.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(y,N,Z,J,v,_e),O.transparent===!0&&O.side===Wt&&O.forceSinglePass===!1?(O.side=on,O.needsUpdate=!0,y.renderBufferDirect(Z,N,J,O,v,_e),O.side=_i,O.needsUpdate=!0,y.renderBufferDirect(Z,N,J,O,v,_e),O.side=Wt):y.renderBufferDirect(Z,N,J,O,v,_e),v.onAfterRender(y,N,Z,J,O,_e)}function Nt(v,N,Z){N.isScene!==!0&&(N=Re);let J=ve.get(v),O=d.state.lights,_e=d.state.shadowsArray,Ee=O.state.version,Oe=W.getParameters(v,O.state,_e,N,Z),Ue=W.getProgramCacheKey(Oe),qe=J.programs;J.environment=v.isMeshStandardMaterial?N.environment:null,J.fog=N.fog,J.envMap=(v.isMeshStandardMaterial?De:we).get(v.envMap||J.environment),J.envMapRotation=J.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,qe===void 0&&(v.addEventListener("dispose",re),qe=new Map,J.programs=qe);let Ze=qe.get(Ue);if(Ze!==void 0){if(J.currentProgram===Ze&&J.lightsStateVersion===Ee)return $t(v,Oe),Ze}else Oe.uniforms=W.getUniforms(v),v.onBeforeCompile(Oe,y),Ze=W.acquireProgram(Oe,Ue),qe.set(Ue,Ze),J.uniforms=Oe.uniforms;let ke=J.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(ke.clippingPlanes=k.uniform),$t(v,Oe),J.needsLights=sn(v),J.lightsStateVersion=Ee,J.needsLights&&(ke.ambientLightColor.value=O.state.ambient,ke.lightProbe.value=O.state.probe,ke.directionalLights.value=O.state.directional,ke.directionalLightShadows.value=O.state.directionalShadow,ke.spotLights.value=O.state.spot,ke.spotLightShadows.value=O.state.spotShadow,ke.rectAreaLights.value=O.state.rectArea,ke.ltc_1.value=O.state.rectAreaLTC1,ke.ltc_2.value=O.state.rectAreaLTC2,ke.pointLights.value=O.state.point,ke.pointLightShadows.value=O.state.pointShadow,ke.hemisphereLights.value=O.state.hemi,ke.directionalShadowMap.value=O.state.directionalShadowMap,ke.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ke.spotShadowMap.value=O.state.spotShadowMap,ke.spotLightMatrix.value=O.state.spotLightMatrix,ke.spotLightMap.value=O.state.spotLightMap,ke.pointShadowMap.value=O.state.pointShadowMap,ke.pointShadowMatrix.value=O.state.pointShadowMatrix),J.currentProgram=Ze,J.uniformsList=null,Ze}function kn(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Kr.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function $t(v,N){let Z=ve.get(v);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function fn(v,N,Z,J,O){N.isScene!==!0&&(N=Re),Le.resetTextureUnits();let _e=N.fog,Ee=J.isMeshStandardMaterial?N.environment:null,Oe=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ws,Ue=(J.isMeshStandardMaterial?De:we).get(J.envMap||Ee),qe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ze=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ke=!!Z.morphAttributes.position,ot=!!Z.morphAttributes.normal,xt=!!Z.morphAttributes.color,Pt=Ji;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pt=y.toneMapping);let bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=bt!==void 0?bt.length:0,He=ve.get(J),Ct=d.state.lights;if(Fe===!0&&(j===!0||v!==M)){let Tn=v===M&&J.id===S;k.setState(J,v,Tn)}let dt=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ct.state.version||He.outputColorSpace!==Oe||O.isBatchedMesh&&He.batching===!1||!O.isBatchedMesh&&He.batching===!0||O.isBatchedMesh&&He.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&He.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&He.instancing===!1||!O.isInstancedMesh&&He.instancing===!0||O.isSkinnedMesh&&He.skinning===!1||!O.isSkinnedMesh&&He.skinning===!0||O.isInstancedMesh&&He.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&He.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&He.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&He.instancingMorph===!1&&O.morphTexture!==null||He.envMap!==Ue||J.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==k.numPlanes||He.numIntersection!==k.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==Ze||He.morphTargets!==ke||He.morphNormals!==ot||He.morphColors!==xt||He.toneMapping!==Pt||He.morphTargetsCount!==vt)&&(dt=!0):(dt=!0,He.__version=J.version);let Vn=He.currentProgram;dt===!0&&(Vn=Nt(J,N,O));let xr=!1,Hn=!1,go=!1,Rt=Vn.getUniforms(),si=He.uniforms;if(xe.useProgram(Vn.program)&&(xr=!0,Hn=!0,go=!0),J.id!==S&&(S=J.id,Hn=!0),xr||M!==v){xe.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Rt.setValue(C,"projectionMatrix",v.projectionMatrix),Rt.setValue(C,"viewMatrix",v.matrixWorldInverse);let Pn=Rt.map.cameraPosition;Pn!==void 0&&Pn.setValue(C,Ce.setFromMatrixPosition(v.matrixWorld)),ae.logarithmicDepthBuffer&&Rt.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Rt.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,Hn=!0,go=!0)}if(O.isSkinnedMesh){Rt.setOptional(C,O,"bindMatrix"),Rt.setOptional(C,O,"bindMatrixInverse");let Tn=O.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Rt.setValue(C,"boneTexture",Tn.boneTexture,Le))}O.isBatchedMesh&&(Rt.setOptional(C,O,"batchingTexture"),Rt.setValue(C,"batchingTexture",O._matricesTexture,Le),Rt.setOptional(C,O,"batchingIdTexture"),Rt.setValue(C,"batchingIdTexture",O._indirectTexture,Le),Rt.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&Rt.setValue(C,"batchingColorTexture",O._colorsTexture,Le));let ri=Z.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&V.update(O,Z,Vn),(Hn||He.receiveShadow!==O.receiveShadow)&&(He.receiveShadow=O.receiveShadow,Rt.setValue(C,"receiveShadow",O.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(si.envMap.value=Ue,si.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&N.environment!==null&&(si.envMapIntensity.value=N.environmentIntensity),Hn&&(Rt.setValue(C,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&mt(si,go),_e&&J.fog===!0&&Q.refreshFogUniforms(si,_e),Q.refreshMaterialUniforms(si,J,F,ee,d.state.transmissionRenderTarget[v.id]),Kr.upload(C,kn(He),si,Le)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Kr.upload(C,kn(He),si,Le),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Rt.setValue(C,"center",O.center),Rt.setValue(C,"modelViewMatrix",O.modelViewMatrix),Rt.setValue(C,"normalMatrix",O.normalMatrix),Rt.setValue(C,"modelMatrix",O.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Tn=J.uniformsGroups;for(let Pn=0,Ic=Tn.length;Pn<Ic;Pn++){let Fs=Tn[Pn];ge.update(Fs,Vn),ge.bind(Fs,Vn)}}return Vn}function mt(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function sn(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,N,Z){let J=ve.get(v);J.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ve.get(v.texture).__webglTexture=N,ve.get(v.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let Z=ve.get(v);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0};let ii=C.createFramebuffer();this.setRenderTarget=function(v,N=0,Z=0){D=v,A=N,R=Z;let J=!0,O=null,_e=!1,Ee=!1;if(v){let Ue=ve.get(v);if(Ue.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(C.FRAMEBUFFER,null),J=!1;else if(Ue.__webglFramebuffer===void 0)Le.setupRenderTarget(v);else if(Ue.__hasExternalTextures)Le.rebindTextures(v,ve.get(v.texture).__webglTexture,ve.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let ke=v.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&ve.has(ke)&&(v.width!==ke.image.width||v.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(v)}}let qe=v.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ee=!0);let Ze=ve.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ze[N])?O=Ze[N][Z]:O=Ze[N],_e=!0):v.samples>0&&Le.useMultisampledRTT(v)===!1?O=ve.get(v).__webglMultisampledFramebuffer:Array.isArray(Ze)?O=Ze[Z]:O=Ze,P.copy(v.viewport),z.copy(v.scissor),$=v.scissorTest}else P.copy(ye).multiplyScalar(F).floor(),z.copy(Ie).multiplyScalar(F).floor(),$=Ve;if(Z!==0&&(O=ii),xe.bindFramebuffer(C.FRAMEBUFFER,O)&&J&&xe.drawBuffers(v,O),xe.viewport(P),xe.scissor(z),xe.setScissorTest($),_e){let Ue=ve.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ue.__webglTexture,Z)}else if(Ee){let Ue=N;for(let qe=0;qe<v.textures.length;qe++){let Ze=ve.get(v.textures[qe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+qe,Ze.__webglTexture,Z,Ue)}}else if(v!==null&&Z!==0){let Ue=ve.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ue.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(v,N,Z,J,O,_e,Ee,Oe=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ve.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ue=Ue[Ee]),Ue){xe.bindFramebuffer(C.FRAMEBUFFER,Ue);try{let qe=v.textures[Oe],Ze=qe.format,ke=qe.type;if(!ae.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ae.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-J&&Z>=0&&Z<=v.height-O&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Oe),C.readPixels(N,Z,J,O,ie.convert(Ze),ie.convert(ke),_e))}finally{let qe=D!==null?ve.get(D).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(v,N,Z,J,O,_e,Ee,Oe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ve.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ue=Ue[Ee]),Ue)if(N>=0&&N<=v.width-J&&Z>=0&&Z<=v.height-O){xe.bindFramebuffer(C.FRAMEBUFFER,Ue);let qe=v.textures[Oe],Ze=qe.format,ke=qe.type;if(!ae.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ae.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ot),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Oe),C.readPixels(N,Z,J,O,ie.convert(Ze),ie.convert(ke),0);let xt=D!==null?ve.get(D).__webglFramebuffer:null;xe.bindFramebuffer(C.FRAMEBUFFER,xt);let Pt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Kd(C,Pt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ot),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(ot),C.deleteSync(Pt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,Z=0){let J=Math.pow(2,-Z),O=Math.floor(v.image.width*J),_e=Math.floor(v.image.height*J),Ee=N!==null?N.x:0,Oe=N!==null?N.y:0;Le.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,Ee,Oe,O,_e),xe.unbindTexture()};let Ei=C.createFramebuffer(),us=C.createFramebuffer();this.copyTextureToTexture=function(v,N,Z=null,J=null,O=0,_e=null){_e===null&&(O!==0?(Fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=O,O=0):_e=0);let Ee,Oe,Ue,qe,Ze,ke,ot,xt,Pt,bt=v.isCompressedTexture?v.mipmaps[_e]:v.image;if(Z!==null)Ee=Z.max.x-Z.min.x,Oe=Z.max.y-Z.min.y,Ue=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,Ze=Z.min.y,ke=Z.isBox3?Z.min.z:0;else{let ri=Math.pow(2,-O);Ee=Math.floor(bt.width*ri),Oe=Math.floor(bt.height*ri),v.isDataArrayTexture?Ue=bt.depth:v.isData3DTexture?Ue=Math.floor(bt.depth*ri):Ue=1,qe=0,Ze=0,ke=0}J!==null?(ot=J.x,xt=J.y,Pt=J.z):(ot=0,xt=0,Pt=0);let vt=ie.convert(N.format),He=ie.convert(N.type),Ct;N.isData3DTexture?(Le.setTexture3D(N,0),Ct=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Le.setTexture2DArray(N,0),Ct=C.TEXTURE_2D_ARRAY):(Le.setTexture2D(N,0),Ct=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let dt=C.getParameter(C.UNPACK_ROW_LENGTH),Vn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),xr=C.getParameter(C.UNPACK_SKIP_PIXELS),Hn=C.getParameter(C.UNPACK_SKIP_ROWS),go=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,bt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,bt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,qe),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ze),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ke);let Rt=v.isDataArrayTexture||v.isData3DTexture,si=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let ri=ve.get(v),Tn=ve.get(N),Pn=ve.get(ri.__renderTarget),Ic=ve.get(Tn.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Pn.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ic.__webglFramebuffer);for(let Fs=0;Fs<Ue;Fs++)Rt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(v).__webglTexture,O,ke+Fs),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ve.get(N).__webglTexture,_e,Pt+Fs)),C.blitFramebuffer(qe,Ze,Ee,Oe,ot,xt,Ee,Oe,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||ve.has(v)){let ri=ve.get(v),Tn=ve.get(N);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Ei),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,us);for(let Pn=0;Pn<Ue;Pn++)Rt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ri.__webglTexture,O,ke+Pn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ri.__webglTexture,O),si?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Tn.__webglTexture,_e,Pt+Pn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Tn.__webglTexture,_e),O!==0?C.blitFramebuffer(qe,Ze,Ee,Oe,ot,xt,Ee,Oe,C.COLOR_BUFFER_BIT,C.NEAREST):si?C.copyTexSubImage3D(Ct,_e,ot,xt,Pt+Pn,qe,Ze,Ee,Oe):C.copyTexSubImage2D(Ct,_e,ot,xt,qe,Ze,Ee,Oe);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else si?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(Ct,_e,ot,xt,Pt,Ee,Oe,Ue,vt,He,bt.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(Ct,_e,ot,xt,Pt,Ee,Oe,Ue,vt,bt.data):C.texSubImage3D(Ct,_e,ot,xt,Pt,Ee,Oe,Ue,vt,He,bt):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_e,ot,xt,Ee,Oe,vt,He,bt.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_e,ot,xt,bt.width,bt.height,vt,bt.data):C.texSubImage2D(C.TEXTURE_2D,_e,ot,xt,Ee,Oe,vt,He,bt);C.pixelStorei(C.UNPACK_ROW_LENGTH,dt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Vn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Hn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,go),_e===0&&N.generateMipmaps&&C.generateMipmap(Ct),xe.unbindTexture()},this.initRenderTarget=function(v){ve.get(v).__webglFramebuffer===void 0&&Le.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Le.setTextureCube(v,0):v.isData3DTexture?Le.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Le.setTexture2DArray(v,0):Le.setTexture2D(v,0),xe.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,xe.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Qr=`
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
`;function If(n){let e=Qr.indexOf("#if defined( SHADOWMAP_TYPE_PCF )"),t=Qr.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",e);if(e<0||t<0)return Qr;let i=n?10:14,s=n?16:28;return Qr.slice(0,e)+`#if defined( SHADOWMAP_TYPE_PCF )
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
 `+Qr.slice(t)}var Pf=`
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
`;function Df(n){let e=document.createElement("canvas");e.width=2048,e.height=160;let t=e.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.lineCap=t.lineJoin="round";for(let[s,r]of[[7,.055],[4,.09],[2.5,.16],[1.45,.23]])for(let o of n.threadpaths.closed)t.beginPath(),t.strokeStyle="rgba(0,0,0,"+r+")",t.lineWidth=s*o.r*1024,o.pts.forEach(([,a,l],c)=>t[c?"lineTo":"moveTo"]((a+1.4)/2.8*e.width,(1-l/.18)*e.height)),t.stroke();let i=new Yi(e);return i.anisotropy=4,i}var Lf=`
 uniform vec2 pileHeight;
 uniform float flax,layerRise,caseMode,brightness,turnLight;
 uniform vec3 flatRef,outerColor;
 uniform sampler2D floorTex,lightTex,surfaceTex,stitchMap;
 uniform float opacityPaper,turnPhase;
 uniform vec2 raySlope;
 varying vec3 worldSheet;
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
`,Uf=`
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
`,Nf=`
 #include <roughnessmap_fragment>
 float inkDepth=clamp(1.-dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),0.,1.);
 float grain=texture2D(surfaceTex,vBumpMapUv).r-.53;
 roughnessFactor=clamp(.81-.295*inkDepth+grain*.27,.43,.94);
`,Ff=`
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
 outgoingLight+=gleam+incoming*.046*fibreSheen;
 float hinge=abs(worldSheet.x);
 float gutter=exp(-hinge*10.4)*(1.-caseMode);
 float ridge=exp(-pow(abs(hinge-.155)*7.5,2.))*(1.-caseMode);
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
 outgoingLight+=vec3(.008,.006,.003)*fibreSheen*detail;
`,Of=`
 vec2 sideUV=vec2(worldSheet.x+worldSheet.y,worldSheet.z);
 float lint=texture2D(surfaceTex,sideUV*1.4).r-.52;
 outgoingLight*=1.+.47*lint;
`;function Bf(n){let e=n.bindings.filter(o=>!["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),t=n.closed.filter(o=>["\u041F\u043E\u043B\u043E\u0442\u043D\u043E","\u0424\u043E\u0440\u0437\u0430\u0446","\u041A\u0430\u0440\u0442\u043E\u043D","\u041F\u0435\u0447\u0430\u0442\u044C"].includes(o.mat)),i=t.find(o=>o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"),s=Math.min(...i.p.filter((o,a)=>a%3===0)),r=i.p[2]+7e-4;for(let o of t){let a=o.p[2]>.1,l=a?-1:1,c=o.p.map((h,u)=>u%3===0?l*(h-s+.111):u%3===2&&a?r-h:h);e.push({...o,p:c,side:l,print:o.mat==="\u041F\u0435\u0447\u0430\u0442\u044C"?o.p:null})}return e}function zf(n,e=!1){let i=e?2:4,s=n.N,r=n.M,o=s*2,a=r*i,l=n.right.p,c=new Float32Array((o+1)*(r+1)*3);function h(p,g,_,m,d,w){let b=p[g],y=p[g+_],I=m===0?2*b-y:p[g-_],A=m+2>d?2*y-b:p[g+_*2];return b+.5*w*(y-I+w*(2*I-5*b+4*y-A+w*(3*(b-y)+A-I)))}let u={p:new Float32Array((o+1)*(a+1)*3),i:[]},f={p:new Float32Array(u.p.length),i:[]};for(let[p,g]of[[u,l],[f,n.left.p]]){for(let _=0;_<=r;_++)for(let m=0;m<=o;m++){let d=Math.min(s-1,Math.floor(m/2));for(let w=0;w<3;w++)c[(_*(o+1)+m)*3+w]=h(g,(_*(s+1)+d)*3+w,3,d,s,m/2-d)}for(let _=0;_<=a;_++){let m=Math.min(r-1,Math.floor(_/i));for(let d=0;d<=o;d++){let w=_*(o+1)+d;for(let b=0;b<3;b++)p.p[3*w+b]=h(c,(m*(o+1)+d)*3+b,(o+1)*3,m,r,_/i-m);if(d<o&&_<a){let b=w+o+1;p===u?p.i.push(w,w+1,b+1,w,b+1,b):p.i.push(w,b+1,w+1,w,b,b+1)}}}}return{N:o,M:a,right:u,left:f,split:n.split,rx:2,ry:i}}var{PI:an,sin:ht,cos:Yt,exp:ji,max:sr,min:Qi,sqrt:dc}=Math,Ki=n=>sr(0,Qi(1,+n||0)),kf=16776696;function rv(n,e,t){let i=new Uint8Array(4*n*e),s=51519526,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let l=0;l<n;l++){let c=(l+a*n)*4,h=t(l,a,r);i[c]=i[c+1]=i[c+2]=Qi(255,sr(0,h)),i[c+3]=255}let o=new Bo(i,n,e,Un);return o.wrapS=o.wrapT=Wi,o.generateMipmaps=!0,o.magFilter=An,o.minFilter=Ii,o.anisotropy=4,o.needsUpdate=!0,o}function na(n,e){let t=n.material;n.material.userData.printLink=e||null,(e||null)!==t.map&&(!!e!=!!t.map&&(t.needsUpdate=!0),t.map=e||null)}function ia(n,e){let t=new Cn;return t.setAttribute("position",new jt(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function Qh(n,e,t,i){let s=n.attributes.position.array,r=n.attributes.normal.array;for(let o=0;o<t;o++)for(let a=0;a<e;a++){let l=(o*e+a)*3,c=a?l-3:l,h=a===e-1?l:l+3,u=o?l-3*e:l,f=o===t-1?l:l+3*e,p=s[h]-s[c],g=s[h+1]-s[c+1],_=s[h+2]-s[c+2],m=s[f]-s[u],d=s[f+1]-s[u+1],w=s[f+2]-s[u+2],b=g*w-_*d,y=_*m-p*w,I=p*d-g*m,A=i/dc(sr(1e-22,b*b+y*y+I*I));r[l]=b*A,r[l+1]=y*A,r[l+2]=I*A}n.attributes.position.needsUpdate=n.attributes.normal.needsUpdate=!0,n.boundingSphere=null}function ir(n,e,t,i,s=!0){let r=new Ft(t,i);return r.name=e,r.castShadow=s,r.receiveShadow=!0,n.add(r),r}var ov={\u041F\u043E\u043B\u043E\u0442\u043D\u043E:1320260,\u0424\u043E\u0440\u0437\u0430\u0446:15328208,\u0424\u0430\u043B\u044C\u0446:4798771,\u041A\u0430\u0440\u0442\u043E\u043D:11639936,\u0421\u0440\u0435\u0437:15262934,\u0421\u0433\u0438\u0431\u044B:15920092,\u041A\u0440\u0430\u0439:14011070,\u041F\u0440\u043E\u043A\u043E\u043B\u044B:4988948,\u041D\u0438\u0442\u044C:13444107,\u041F\u0435\u0447\u0430\u0442\u044C:16381422};function Vf(n,e,t){let i=new Map,s=[];function r(h,u){let f=u+"-"+h;return i.has(f)||i.set(f,{key:h,side:u,p:[],i:[]}),i.get(f)}for(let h of e==="bindings"?Bf(n):n[e]){let u=h.side||0,f=r(h.mat,u),p=f.p.length/3;h.print&&(f.print=h.print);for(let g of h.p)f.p.push(g);for(let g of h.i)f.i.push(g+p)}let o=r("\u041D\u0438\u0442\u044C",0),a=[],l=[];o.shading=[];for(let h of n.threadpaths[e]){let u=new Ys(h.pts.map(w=>new B(...w)),!1,"catmullrom",.5),f=u.getLength(),p=3,g=Math.max(10,Math.ceil(f/(e==="closed"?.00182:.00245))),_=u.computeFrenetFrames(g,!1),m=u.getSpacedPoints(g),d=e==="closed"?12:9;if(e==="closed"){f<.1&&l.push(m[0],m[g]);for(let w=2;w<g-1;w+=5){let b=m[w],y=ht(b.y*1317+b.z*728)*an,I=_.normals[w],A=_.binormals[w],R=_.tangents[w],D=I.clone().multiplyScalar(Yt(y)).addScaledVector(A,ht(y)),S=b.clone().addScaledVector(D,h.r*.88),M=S.clone().addScaledVector(D,h.r*(.64+.31*ht(b.y*2574))),P=M.clone().lerp(S,.34).addScaledVector(R,.0013);M.addScaledVector(R,.0031+.0017*Yt(y)),a.push(...S.toArray(),...P.toArray(),...P.toArray(),...M.toArray())}}for(let w=0;w<p;w++){let b=o.p.length/3;for(let y=0;y<=g;y++){let I=y*f/g,A=I*an*2/.0164+2*an*w/p+.082*ht(I*136),R=h.r*(1+.036*ht(I*184)+.017*ht(I*563)),D=.962+.045*Yt(4.1*w+.7)+.026*ht(I*97+w),S=.47*R,M=.58*R,P=m[y],z=_.normals[y],$=_.binormals[y];for(let ne=0;ne<d;ne++){let oe=ne*2*an/d+A,G=S*Yt(A)+M*Yt(oe),ee=S*ht(A)+M*ht(oe);o.p.push(P.x+G*z.x+ee*$.x,P.y+G*z.y+ee*$.y,P.z+G*z.z+ee*$.z);let ue=(.76+.24*Yt(oe-A))*D;if(o.shading.push(ue,ue*(1+.07*ht(w*2)),ue),y){let de=b+y*d+ne,ye=b+y*d+(ne+1)%d;o.i.push(de-d,ye-d,de,ye-d,ye,de)}}}}}if(a.length){let h=new Cn;h.setAttribute("position",new jt(a,3));let u=new zo(h,new Hr({color:12530459,transparent:!0,opacity:.27,depthWrite:!1}));u.name="\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438",t.add(u)}let c;for(let{side:h,key:u,p:f,i:p,shading:g,print:_}of i.values()){let m=new ci({color:ov[u]||kf,roughness:u==="\u041D\u0438\u0442\u044C"?.73:.87,side:Wt});if(u==="\u0421\u0433\u0438\u0431\u044B"&&l.length)for(let b=0;b<f.length;b+=3){if(f[b]>-.99)continue;let y=16;for(let I of l){let A=(f[b+1]-I.y)*102,R=(f[b+2]-I.z)*131;y=Qi(y,A*A+R*R)}f[b]+=.00106*ji(-y)*Qi(1,(-.99-f[b])*170)}let d=ia(f,p);if(g&&(d.setAttribute("color",new jt(g,3)),m.vertexColors=!0),u==="\u041F\u0435\u0447\u0430\u0442\u044C"){let b=[],y=_||f;for(let I=0;I<y.length;I+=3)b.push((y[I]-.031)/1.979+.5,y[I+1]/2.846+.5);d.setAttribute("uv",new jt(b,2))}if(u==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E"){let b=[];for(let y=0;y<f.length;y+=3)b.push((h||1)*f[y]*2.85+f[y+2],f[y+1]*2.85+f[y+2]);d.setAttribute("uv",new jt(b,2))}let w=ir(t,u,d,m,!0);w.userData.board=h,u==="\u041F\u0435\u0447\u0430\u0442\u044C"&&(c=w),h&&s.push({obj:w,side:h})}return{boards:s,title:c}}function Hf(n){let e=new ai;e.name="\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A";let{title:t}=Vf(n,"closed",e);return{group:e,cover:i=>i&&na(t,i),hit:i=>i.intersectObject(t,!1)[0]}}function Gf(n,e=!1){let t=new ai;t.name="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0411\u043B\u043E\u043A";let{N:i,M:s,left:r,right:o,split:a,rx:l,ry:c}=zf(n,e),h=(s+1)*(i+1),{boards:u,title:f}=Vf(n,"bindings",t),p=[-1,1].map(U=>{let K=new li(1,1,12,1),se=ir(t,"\u0428\u0430\u0440\u043D\u0438\u0440",K,new ci({color:13220516,side:Wt,roughness:.9}));return se.userData.board=U,()=>{let V=K.attributes.position;for(let te=0;te<=12;te++){let fe=te/12,ie=.084*(1-fe)+(.119*de+.004*ye)*fe,Y=.046*(1-fe)+(g+.119*ye-.004*de)*fe+.003*ht(fe*an);V.setXYZ(te,U*ie,1.398,Y),V.setXYZ(te+12+1,U*ie,-1.398,Y)}V.needsUpdate=!0,K.computeVertexNormals(),K.boundingSphere=null}}),g=n.base,_=n.pulp;function m(U){return new ci({color:kf,roughness:.84,side:U,shadowSide:Wt,vertexColors:!0})}function d(U,k,K){let se=U<0?r:o,V=ia(se.p,se.i);V.attributes.position.setUsage(Yr);let te=new Float32Array(2*h),fe=new Float32Array(2*h),ie=new Float32Array(3*h);for(let E=0;E<h;E++){let q=E%(i+1)/i,pe=Math.floor(E/(i+1))/s;te[2*E]=U<0?1-q:q,fe[2*E]=1-te[2*E],te[2*E+1]=fe[2*E+1]=pe;let Me=1-.32*ji(-60*q)-.045*ji(-15*q)-.018*Math.pow(q,15);ie[3*E]=ie[3*E+1]=ie[3*E+2]=Me}V.setAttribute("color",new Dt(ie,3)),V.setAttribute("uv",new Dt(te,2));let Y=ir(t,k,V,m(_i)),ge={s:U,geo:V,face:Y};if(Y.material.userData.paper=!0,Y.userData.board=U,K){let E=new Cn;E.setIndex(V.getIndex());for(let q of["position","normal","color"])E.setAttribute(q,V.attributes[q]);E.setAttribute("uv",new Dt(fe,2)),ge.verso=ir(t,k+" \xB7 \u043E\u0431\u043E\u0440\u043E\u0442",E,m(on),!1),ge.verso.userData.board=U,Y.material.userData.back={value:null},ge.verso.material.userData.back={value:null},ge.verso.material.userData.paper=!0}return ge}let w=d(-1,"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),b=d(1,"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",!0),y=d(-1,"\u041B\u0435\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),I=d(1,"\u041F\u0440\u0430\u0432\u044B\u0439 \u0431\u043B\u043E\u043A",!1),A=d(1,"\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435",!0);function R(U,k,K){na(U.face,k),na(U.verso,K),U.face.material.userData.back.value=K||null,U.verso.material.userData.back.value=k||null}let D=[w.face,b.face,w.verso,b.verso],S=[];for(let U=0;U<i;U++)S.push(U);for(let U=0;U<s;U++)S.push(U*(i+1)+i);for(let U=i;U>=0;U--)S.push(s*(i+1)+U);let M=S.length,P=S.filter(U=>U%(i+1)%l===0&&Math.floor(U/(i+1))%c===0),z=P.length,$=189,ne=rv(256,512,(U,k,K)=>{let se=k>>3;return[168,202,225,239,242,228,220,181][k%8]+15*(K()-.5)+9*ht(se*2.455)+3*Yt(.5*U+se)});function oe(U){let k=new Float32Array(3*z*($+1)),K=new Float32Array(2*z*($+1)),se=[],V=new Float32Array(k.length);for(let ie=0;ie<=$;ie++)for(let Y=0;Y<z;Y++){let ge=ie*z+Y;K[2*ge]=Y/(z-1)*7,K[2*ge+1]=ie/192;let E=Math.floor(ie/3),q=[.54,1,.92][ie%3]*(.96+.04*Yt(1.32*E))*(E%8===0&&ie%3===0?.79:1);V[3*ge]=q,V[3*ge+1]=q*.989,V[3*ge+2]=q*.953,ie<$&&Y<z-1&&(U>0?se.push(ge,ge+1,ge+1+z,ge,ge+1+z,ge+z):se.push(ge,ge+1+z,ge+1,ge,ge+z,ge+1+z))}let te=ia(k,se);te.setAttribute("uv",new Dt(K,2)),te.setAttribute("color",new Dt(V,3));let fe=new ci({map:ne,color:16775661,roughness:.86,vertexColors:!0,side:Wt});return ir(t,"\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",te,fe).userData.board=U,{g:te,s:U}}let G=[oe(-1),oe(1)];function ee(U){let k=[],K=new Float32Array(M*6);for(let ie=1;ie<M;ie++){let Y=ie*2;k.push(Y-2,Y-1,Y,Y,Y-1,Y+1)}let se=ia(K,k),V=new ci({color:16776175,roughness:.84,side:Wt}),te=ir(t,"\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",se,V,!1);te.userData.board=U.s;let fe=U.verso.geometry;fe.setAttribute("position",U.geo.attributes.position.clone().setUsage(Yr)),U.rim=te,U.thicken=()=>{let ie=U.geo.attributes.position.array,Y=U.geo.attributes.normal.array,ge=fe.attributes.position.array,E=se.attributes.position.array;for(let q=0;q<ie.length;q++)ge[q]=ie[q]-.00152*Y[q];for(let q=0;q<M;q++){let pe=3*S[q];for(let Me=0;Me<3;Me++)E[q*6+Me]=ie[pe+Me],E[q*6+3+Me]=ge[pe+Me]}se.attributes.position.needsUpdate=fe.attributes.position.needsUpdate=!0,se.computeVertexNormals(),se.boundingSphere=fe.boundingSphere=null}}[w,b,A].forEach(ee);let F,ue,de,ye,Ie,Ve=new Float32Array(h),ze=new Float32Array(h),Fe=new Float32Array(h),j=new Float32Array(h),ce=G.flatMap(({s:U})=>[0,.47].map(k=>{let K=U<0?r:o,se=ia(K.p,K.i),V=new ci({color:k?16775660:16117727,roughness:.87,side:Wt}),te=ir(t,"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",se,V);return te.userData.board=U,te.userData.wind=k?.69:.36,{g:se,s:U,lift:k,slip:te}}));function Ce({g:U,s:k,lift:K,slip:se}){let V=k>0?Ve:ze,te=k>0?Fe:j,fe=k<0?F:1-F;if(se.visible=fe>.024&&Ie>0,!se.visible)return;let ie=U.attributes.position.array;for(let Y=0;Y<h;Y++){let ge=Y%(i+1)/i,E=o.p[Y*3],q=o.p[Y*3+1],pe=te[Y],Me=pe*(K?.11:.23),he=Me*ge;ie[Y*3]=k*(E+he)*de,ie[Y*3+1]=q*(1+Me*.33),ie[Y*3+2]=V[Y]+ye*(E+he)-.0036-(1-K)*pe}Qh(U,i+1,s+1,k)}function Be(U,k,K){let se=k/1.4,V=(1-K*se)*.5,te=2.3*K+F*7,fe=.019*U**4*(.7+.3*ht(4*k+te))+(.053*V**5+.026*(1-V)**6)*U**3+.011*se**8*(1-ji(-4*U)),ie=Qi(1,(K>0?1-F:F)*18)*Qi(1,Ie*3.9)*(1+.34*Ie);return fe*ie}function Re(){let U=i+1;for(let k=0;k<=i;k++){let K=k/i,se=(F-a)*_*(1-ji(-10*K)),V=Ie*.115*ht(an*K)*(1.25-.65*K),te=de+(1-de)*ji(-12*K);for(let fe=k;fe<h;fe+=U){let ie=o.p[fe*3+1],Y=an*F*10,E=(.65*Ie+.23*Math.abs(F-a))*K*K*(.017*ht(5.4*ie+2*K+Y)+.007*Yt(11*ie-K*3)+.003*ht(17*ie+Y));Fe[fe]=Be(K,ie,1),j[fe]=Be(K,ie,-1),Ve[fe]=g+sr(.003,(o.p[fe*3+2]-g-se+V+E+Fe[fe])*te),ze[fe]=g+sr(.003,(r.p[fe*3+2]-g+se+V-.86*E+j[fe])*te)}}}function Qe({g:U,s:k}){let K=U.attributes.position.array,se=k<0?ze:Ve,V=k<0?j:Fe,te=k<0?F:1-F,fe=3*sr(1,Math.round(te*63));U.setDrawRange(0,6*(z-1)*fe);for(let ie=0;ie<=fe;ie++){let Y=Math.floor(ie/3),ge=ie%3,E=(Y+[0,.19,.82][ge])/(fe/3),q=E+.0017*ht(Y*.785398)*ht(E*an),pe=(1-q)*(.008+.014*te),Me=.0041*ht(Y*.77)+.0022*Yt(Y*2.71)+.0031*ht(q*11)+83e-5*(Y%8-3.5),he=ie===fe?0:ge===0?-87e-5:42e-5,re=.116*(1-q),be=Me*(1-q*q*q*q);for(let Ne=0;Ne<z;Ne++){let We=P[Ne],Ye=3*(ie*z+Ne),pt=o.p[We*3],Ot=o.p[We*3+1],Jt=We%(i+1)/i,Tt=q*V[We]*.23,dn=re*ji(-8*Jt)+Jt*(pe+be+he+Tt);K[Ye]=k*(pt+dn)*de,K[Ye+1]=Ot*(1+Tt*.33+.58*he+5e-4*(1-q)+.53*be+46e-5*ht(Y*1.2+3*pt)*(1-q));let bn=Qi(.55*(se[We]-g),.004*(1-ji(-4*pt))+.014*Jt**4);K[Ye+2]=g+ye*(pt+dn)+q*(se[We]-g-V[We]-.0036*Qi(1,V[We]*1e3))+(q**5-q)*bn}}Qh(U,z,fe+1,k)}let ut=new Float32Array(153),C=!1,le=0,me=1,ae=.18;function xe(U){if(!n.elastic)return;let k=Math.acos(1-2*(C?1-U:U))*48/an,K=Math.min(47,Math.floor(k)),se=k-K,V=n.elastic[K],te=n.elastic[K+1],fe=C?-1:1;for(let ie=0;ie<153;ie++)ut[ie]=fe*(V[ie]+se*(te[ie]-V[ie]))}function Pe(U,k){let K=U*16,se=k*8,V=Math.min(15,K|0),te=Math.min(7,se|0),fe=K-V,ie=se-te,Y=te*17+V,ge=ut;return(ge[Y]*(1-fe)+ge[Y+1]*fe)*(1-ie)+(ge[Y+17]*(1-fe)+ge[Y+18]*fe)*ie}function ve({s:U,geo:k,verso:K,thicken:se},V,te,fe,ie,Y){let ge=k.attributes.position.array,E=ht(an*V),q=an*V,pe=fe?1:-1;ie&&(te*=Math.abs(Yt(q)),xe(V));let Me=.66*dc(te),he=.052,re=an*.952*Math.pow(te,.53);for(let be=0;be<=s;be++){let Ne=be/s,We=0,Ye=0,pt=0;for(let Ot=0;Ot<=i;Ot++){let Jt=Ot+be*(i+1),Tt=Jt*3,dn=Ot/i,bn=o.p[Tt],Fi=o.p[Tt+1],wn=0,Oi=(bn+pe*Fi-3.371+Me)*Math.SQRT1_2;if(te>0&&Oi>0){let Nt=Qi(re,Oi/he),kn=sr(0,Oi-he*Nt),$t=(he*ht(Nt)+kn*Yt(Nt)-Oi)*Math.SQRT1_2;bn+=$t,Fi+=pe*$t,wn=he*(1-Yt(Nt))+kn*ht(Nt)}if(ie){if(!Ot)We=bn*de*(1-2*V),Ye=Ve[Jt]*(1-V)+ze[Jt]*V+bn*ye,pt=ue;else{let $t=o.p[Tt]-o.p[Tt-3],fn=dn-.5/i,mt=(Ve[Jt]-Ve[Jt-1])/$t+ye,sn=(ze[Jt]-ze[Jt-1])/$t+ye,ii=Math.atan2(mt,de),Ei=an-Math.atan2(sn,de),us=E*((1.67*Yt(q)+.94)*(fn-.44)+.37*ht(an*(1.45*fn-.48*V))-.17),v=(ae-.5)*2*(Ne-.5),N=C?1-V:V,Z=E*((.24+.49*fn)*v+.086*ht(3*q+1.4*fn)),J=.175*E*fn**2*ht(16*N-4.2*fn-3*v)*Math.exp(-2.9*(N-.73)**2),O=.062*E*fn**3*ht(6*q+3*Ne+2*fn);pt=ii*(1-V)+Ei*V+me*(.87*us+(C?-1:1)*(.87*Z+J)+O+Pe(fn,Ne)*(.24+.76*fn))*(1-ji(-8*fn))*(1-.48*ue),pt=Math.max(ii,Math.min(Ei,pt));let _e=$t*((1-V)*dc(de*de+mt*mt)+V*dc(de*de+sn*sn));We+=_e*Yt(pt),Ye+=_e*ht(pt)}let Nt=ue+(an-2*ue)*V,kn=bn-o.p[Tt];V>.5&&(wn=-wn),ge[Tt]=We+kn*Yt(Nt)-wn*ht(Nt),ge[Tt+1]=Fi+(.5-ae)*.125*E*dn**1.65*(.68+.18*Yt(an*Ne))+.012*ht(2*q)*dn*dn,ge[Tt+2]=Ye+kn*ht(Nt)+wn*Yt(Nt)+Y}else{if(!Y&&U===(C?-1:1)&&le){let Nt=1-Math.abs(Ne-ae);wn+=le*(.078*dn**4*Nt**3+.015*dn**3*Nt),bn-=le*.0031*dn**4*Nt**4}ge[Tt]=U*(bn*de-wn*ye),ge[Tt+1]=Fi,ge[Tt+2]=(U<0?ze[Jt]:Ve[Jt])+bn*ye+wn*de+Y}}}Qh(k,i+1,s+1,U),K&&se()}let Le={};function we(U){U.cover&&na(f,U.cover);let k=Ki(U.fraction),K=Ki(U.open),se=Ki(U.curve),V=F!==k||Le.open!==K||Ie!==se,te=Ki(U.foldL),fe=Ki(U.foldR),ie=U.turn!=null;F=k,Ie=se,ue=.47*K,de=Yt(ue),ye=ht(ue),ae=Ki(U.grip??.18),C=U.direction===-1,me=.36+Ki(U.flexLeaf??.64);let Y=ie?C?1-U.turn:U.turn:0,ge=le;if(le=ie?me*(Math.min(1,Y*17)*Math.exp(-((Y-.105)**2)/.0067)+.15*Math.exp(-((Y-.29)**2)/.0012)):0,V){for(let{obj:E,side:q}of u)E.rotation.y=-q*ue,E.position.set(q*g*ye,0,g*(1-de));p.forEach(E=>E()),Re(),G.forEach(Qe),ce.forEach(Ce)}for(let[E,q,pe,Me,he,re,be,Ne,We,Ye]of[[w,y,te,!!U.upperL,Le.l,Le.ul,U.left,U.leftBack,U.leftUnder,1],[b,I,fe,!!U.upperR,Le.r,Le.ur,U.right,U.rightBack,U.rightUnder,0]]){R(E,be,Ne),(V||ge!==le||pe!==he||Me!==re)&&ve(E,Ye,pe,Me,!1,0);let pt=pe>0||!!(le&&E.s===(C?-1:1));q.face.visible=pt,pt&&(na(q.face,We),(V||!he||ge!==le)&&ve(q,Ye,0,!1,!1,-.0035))}A.rim.visible=A.face.visible=A.verso.visible=ie,ie&&(R(A,U.front,U.back),ve(A,Ki(U.turn),Ki(U.turnFold),!!U.turnUpper,!0,.00195)),Le={open:K,l:te,r:fe,ul:!!U.upperL,ur:!!U.upperR}}function De(U){t.updateWorldMatrix(!0,!0);let k=U.intersectObjects(D,!1)[0];if(!k)return null;if(U.ray.direction.z>0){let V=U.intersectObjects(u.map(te=>te.obj),!1)[0];if(V&&V.distance<k.distance)return null}let K=k.object===w.face||k.object===w.verso?-1:1,se=K<0?1-k.uv.x:k.uv.x;return(k.object===w.verso||k.object===b.verso)&&(se=1-se),{side:K,u:se,v:k.uv.y,point:k.point}}function T(U){let k=A.geo.attributes.position.array;for(let K=0;K<3;K++)for(let se=0;se<7;se++){let V=3*(Math.round(K*s/2)*(i+1)+Math.round(se*i/6));U[7*K+se].set(k[V],k[V+2])}}function x(U){let k=Math.round(s/2)*(i+1)+i;U.set(ze[k]-j[k],Ve[k]-Fe[k])}let L=[new _t,new _t],W=new _t,Q=!1;function X(U){if(!U&&!Q)return;Q=U>0;let k=.0875;for(let K=0;K<2;K++){let se=L[K].makeRotationY((K?ue:an-ue)*U);se.premultiply(W.makeTranslation(-1.07*U,0,k)),se.multiply(W.makeTranslation(0,0,-k))}for(let K of t.children)if(K.updateMatrix(),K.matrixAutoUpdate=!Q,Q){let se=K.userData.board;se?K.matrix.premultiply(L[se>0?1:0]):K.matrix.elements[12]-=.993*U}}return{group:t,update:we,hit:De,sampleLeaf:T,sampleBlock:x,shut:X}}var av=["table","glass"],fc=n=>av.includes(n),Wf=n=>fc(n)||n==="show";function eu(n,e,t){if(n<1||n>e)return 0;let i=xo(t,n),s=_o(t,_o(t,i)===n?i-1:i+2);return s>=1&&s<=e?s:0}function Xf(n=!1){let e=0,t=new Map;function i(o){return t.has(o)||t.set(o,{x:0,y:0,dx:0,dy:0,order:0,lift:0,turn:0,back:!1,focus:0}),t.get(o)}let s={level:0,glass:0,selected:0,hover:0,held:0,close:0,active:!1,lit:!1},r={...s,marks:t,leaf:i,enter(o,a){r.active=!0,r.lit=o==="glass",r.selected||r.select(a)},select(o){if(!o)return;r.selected=o;let a=i(o);a.order=++e,r.close&&(r.close=o)},flip(){if(!r.selected)return;let o=i(r.selected);o.back=!o.back},clear(){r.close=r.held=r.hover=0;for(let o of t.values())o.dx=o.dy=0,o.back=!1},leave(){r.active=!1,r.lit=!1,r.held=r.hover=r.close=0},reset(){t.clear(),e=0,Object.assign(r,s)},step(o){let a=!1,l=(c,h,u,f)=>{let p=u-c[h];if(p===0)return;let g=n?1:1-Math.exp(-o/f);c[h]=Math.abs(p)<6e-4?u:c[h]+p*g,a=!0};l(r,"level",+r.active,135),l(r,"glass",+r.lit,120),r.hover&&i(r.hover);for(let[c,h]of t)l(h,"x",h.dx,c===r.held?23:110),l(h,"y",h.dy,c===r.held?23:110),l(h,"turn",+h.back,126),l(h,"focus",+(r.close===c),108),l(h,"lift",c===r.held?1:c===r.hover&&!r.close?.68:c===r.selected?.19:0,96);return a}};return r}var tu=[0,5,10,15,22,28,34,40];function qf(n,e){n=ds(n/40)*40;let t=(l,c)=>yt((n-l)/(c-l)),i=t(20.3,22.9)*(1-t(26.9,29.4)),s=t(26.9,29.4),r=t(27.5,29.5),o=t(30,32),a={level:r,glass:t(28,30)*(1-t(34,35.7)),selected:e,marks:new Map([[e,{x:0,y:0,order:2,turn:0,lift:o,focus:o}]]),hover:0};return{t:n,weights:[s,i,Math.max(0,1-i-s)],clock:n,expanded:t(15,18.55)*(1-t(34,36.98)),travel:Math.max(0,n-21.7)*1.47,shut:1-t(11.25,14.55)+t(37,39.02),dark:1-t(.14,2.25)+t(39.15,40),macro:1-t(4.55,9.95),shadow:t(9.7,10.7)*(1-t(12,13.85)),rx:.18*Math.sin(n*.63)*(1-t(20.3,21.98)),ry:.32*Math.sin((n-16)*.49)*(1-t(20.3,21.98)),panX:0,panY:0,zoom:1,desk:a,anchor:n>=34?e:0}}function pc(n,e=4/3){let t=(i,s)=>Math.hypot((n[i].x-n[s].x)*e,n[i].y-n[s].y);return{x:1-(n[8].x+n[4].x)*.5,y:(n[8].y+n[4].y)*.5,size:t(0,9),pinch:t(4,8)/Math.max(.02,t(5,17))}}var sa=`
 uniform sampler2D palmMask;
 uniform vec2 bufferSize;
 uniform float handAmount;
 uniform vec4 rig;
 uniform float beam;
 float handShade(float height){
  if(handAmount<.001)return 1.;
  vec2 st=gl_FragCoord.xy/bufferSize;
  st+=vec2(.024,-.017)*height;
  return 1.-.69*handAmount*texture2D(palmMask,st).r;
 }
`,Yf=`
 float band=abs(coord.x+.32*coord.y-beam);
 float slit=exp(-band*band*19.);
 float spill=exp(-band*band*1.35);
 float lightSum=dot(rig,vec4(1.));
`,Zf=`
 vec3 rimNormal=normalize(inverseTransformDirection(normal,viewMatrix));
 float grazingEdge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
 float lip=smoothstep(.04,1.,dot(rimNormal,normalize(vec3(.84,.72,.24))));
 vec3 cleanLight=regular*brightness;
 vec3 studioBase=mix(outgoingLight,cleanLight,.44);
 vec3 gallery=mix(outgoingLight,cleanLight,.84)*vec3(1.,1.02,1.04);
 vec3 blackRoom=studioBase*(.69+.67*lip)+vec3(.23,.29,.36)*(grazingEdge+.095*lip);
 vec3 scan=studioBase*(.135+.46*spill+1.32*slit)+vec3(.16,.18,.21)*slit*(.2+grazingEdge);
 vec3 redRoom=studioBase*vec3(1.15,.095,.073)+vec3(.24,.006,.003)*(lip+grazingEdge);
 outgoingLight=outgoingLight*(1.-lightSum)+gallery*rig.x+blackRoom*rig.y+scan*rig.z+redRoom*rig.w;
`,Jf=`
 vec3 galleryFloor=regular*ao*vec3(.805,.829,.865)*brightness;
 vec3 scanFloor=ao*vec3(.052,.074,.10)*(.12+slit+.3*spill);
 vec3 darkroom=ao*vec3(.25,.002,.006)*exp(-length(coord-vec2(1.,.98))*.58);
 outgoingLight=outgoingLight*(1.-lightSum)+galleryFloor*rig.x+scanFloor*rig.z+darkroom*rig.w;
`;function lv(n,e){let t=.24*Math.sin(n*1.8),i=1.13-(n-9.7)*.285;return[[0,.4],[-.23,.25],[-.39,.12],[-.5,-.02],[-.57,-.16],[-.22,-.08],[-.25,-.32],[-.28,-.48],[-.29,-.61],[-.065,-.14],[-.06,-.41],[-.06,-.59],[-.05,-.74],[.105,-.12],[.13,-.37],[.15,-.54],[.17,-.66],[.248,-.055],[.31,-.23],[.35,-.34],[.39,-.45]].map(([r,o],a)=>{let l=r+.027*Math.sin(a*.45+n*3),c=o+.04*Math.cos(a*.23+n*3);return{x:1-i-.55*(l*Math.cos(t)-c*Math.sin(t))/e,y:.61+.55*(c*Math.cos(t)+l*Math.sin(t))}})}function $f(){let n=document.createElement("canvas"),e=document.createElement("canvas"),t=n.getContext("2d"),i=e.getContext("2d"),s=new Yi(n);s.generateMipmaps=!1,s.minFilter=An;let r={value:new St(0,0,0,0)},o={value:0},a={value:new nt},l={value:s},c={value:0},h=new St(0,0,0,0),u=0,f=[],p=!1,g=!1;function _(d){d.getDrawingBufferSize(a.value),n.width=e.width=Math.max(112,Math.round(270*innerWidth/innerHeight)),n.height=e.height=270,s.needsUpdate=!0,m(f)}function m(d){let w=n.width,b=n.height;t.fillStyle="black",t.fillRect(0,0,w,b);for(let y of d){if(y?.length!==21)continue;let I=Math.max(.4,Math.min(1.65,pc(y,w/b).size*4.8)),A=S=>(1-y[S].x)*w,R=S=>y[S].y*b;i.clearRect(0,0,w,b),i.fillStyle=i.strokeStyle="white",i.lineCap=i.lineJoin="round";let D=(S,M,P=!1)=>{i.lineWidth=M*I,i.beginPath();for(let z of S)i.lineTo(A(z),R(z));P&&(i.closePath(),i.fill()),i.stroke()};D([0,1,2,5,9,13,17],18,!0);for(let S of[1,5,9,13,17])D([S,S+1,S+2],S===1?15:12),D([S+2,S+3],S===17?8:10);i.lineWidth=35*I,i.beginPath(),i.moveTo(A(0),R(0)),i.lineTo(A(0)+(A(0)-A(9))*4,R(0)+(R(0)-R(9))*4),i.stroke(),t.filter="blur("+(1.6+Math.max(0,1.55-I)*6)+"px)",t.drawImage(e,0,0),t.filter="none"}s.needsUpdate=!0}return{uniforms:{rig:r,beam:o,bufferSize:a,palmMask:l,handAmount:c},resize:_,hands(d){f=d,m(d),c.value=d.length?1:0},light(d){h.set(+(d===4),+(d===5),+(d===6),+(d===7)),g||(r.value.copy(h),g=!0)},step(d){let w=r.value.clone().sub(h).length();return w>0&&r.value.lerp(h,w<5e-4?1:1-Math.exp(-d/163)),u+=d/1e3,o.value=2.86*Math.sin(u*.74),w>0||r.value.z>0},demo(d){!f.length&&d?.shadow?(m([lv(d.t,innerWidth/innerHeight)]),c.value=d.shadow,p=!0):p&&(p=!1,m(f),c.value=f.length?1:0)}}}var{sin:kt,cos:Cs,PI:hi,max:mc,min:rr}=Math,Yn=(n,e,t)=>n+(e-n)*t,es=B,cv=`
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
 }`,hv=`
 ${sa}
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
 }`;function uv(n){let t=mc(24,n*6),i=Array.from({length:mc(2,n)},()=>new es),s=new Ys(i,!1,"catmullrom",.42),r=new Cn,o=[],a=new Dt(new Float32Array((t+1)*6*3),3).setUsage(Yr),l=new Dt(new Float32Array(a.array.length),3);for(let m=0;m<=t;m++)for(let d=0;d<6;d++){let w=m*6+d,b=m*6+(d+1)%6,y=.74+.25*Cs(d*2*hi/6+m*.21);l.setXYZ(w,y,.027*y,.006*y),m&&o.push(w-6,b-6,w,b-6,b,w)}r.setAttribute("position",a),r.setAttribute("color",l),r.setIndex(o);let c=new Ft(r,new qs({side:Wt,vertexColors:!0}));c.name="\u041D\u0438\u0442\u044C \xB7 \u0440\u0430\u0437\u043B\u0451\u0442",c.frustumCulled=!1;let h=new es,u=new es,f=new es,p=new es,g=new es;function _(m){if(c.visible=m>1e-4&&n>1,!!c.visible){s.getPoint(0,h),p.set(0,0,1);for(let d=0;d<=t;d++){s.getPoint(rr(1,(d+1)/t),u),d<t&&f.subVectors(u,h).normalize(),Math.abs(f.dot(p))>.99&&p.set(0,1,0),g.crossVectors(f,p).normalize(),p.crossVectors(g,f);for(let w=0;w<6;w++){let b=m*Cs(2*hi*w/6),y=m*kt(2*hi*w/6);a.setXYZ(d*6+w,h.x+b*p.x+y*g.x,h.y+b*p.y+y*g.y,h.z+b*p.z+y*g.z)}h.copy(u)}a.needsUpdate=!0}}return{mesh:c,points:i,update:_}}function Kf(n,e,{uniforms:t={},fibres:i=null,reverse:s=[]}={}){let r=new ai;r.name="\u0420\u0430\u0437\u043B\u0451\u0442";let o=new ws(2,2.8,.005,24,16,1),a=new li(2.56,3.36),l=new xn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){vec2 q=abs(v-.5)*vec2(2.56,3.36)-vec2(.996,1.4);float d=max(q.x,q.y);gl_FragColor=vec4(0.,0.,0.,.37*(1.-smoothstep(-.097,.23,d)));}"}),c={value:0},h={value:0},u={value:new es},f={value:new Je},p={value:1},g={value:0},_=e.map(G=>{let ee=new At(G);return ee.colorSpace=zt,ee.anisotropy=4,ee.needsUpdate=!0,ee}),m=n.flat().map(G=>{let ee=_[G-1],F=_[s[G]-1],ue=new xn({vertexShader:cv,fragmentShader:hv,uniforms:{...t,onTable:c,glass:h,verso:{value:F||ee},hasBack:{value:+!!F},fibres:{value:i},picked:{value:0},ink:{value:ee},curl:{value:0},twist:{value:0},shade:{value:1},focal:{value:0},defocus:{value:0},lightDir:u,tint:f,gain:p,mist:g}}),de=new Ft(o,ue);return de.name="\u041B\u0438\u0441\u0442 "+G,de.userData.page=G,r.add(de),de}),d=m.map(()=>{let G=new Ft(a,l);return G.visible=!1,r.add(G),G}),w=m.length,b=uv(w);r.add(b.mesh);let y=new es,I=new es,A=new vi,R=new Xn(0,0,0,"ZYX"),D,S,M,P,z=new Float32Array(w).fill(NaN);function $(G,ee,F,ue,de){let{expanded:ye,clock:Ie,travel:Ve=0,weights:[ze,Fe,j],page:ce,rx:Ce,ry:Be,flex:Re}=G,Qe=yt(ye),ut=G.desk,C=(ut?.level||0)*ze;c.value=C*Qe,h.value=(ut?.glass||0)*c.value,(ee!==S||F!==M)&&(S=ee,M=F,D=Au(n,ee,F),P=D.map((we,De)=>De).sort((we,De)=>D[we].row-D[De].row||(D[we].row%2?De-we:we-De))),u.value.fromArray(ue.loc).normalize(),f.value.set(ue.key).lerp(new Je(ue.edge),.11),p.value=de,g.value=.91*Fe,r.rotation.set(Ce*Qe,Be*Qe,0,"YXZ");let le=ee<.88,me=le?rr(F*.6,ee*.88):rr(1.36,F*1.34,ee*.536),ae=rr(1,ee/.95),xe=yt((rr(Fe,ye)-.73)/.27),Pe=mc(0,w-28)*.5*(1-Cs(Ve*.236))*xe,ve=D[(ut?.held||ut?.hover)-1],Le=yt(ut?.marks.get(ut.selected)?.focus||0);for(let we=0;we<w;we++){let De=m[we],T=we/mc(1,w-1),x=we+1,L=D[we],W=De.material.uniforms,Q=ut?.marks.get(x),X=ut?.selected===x,U=yt(Q?.focus||0),k=Q?.lift||0,K=L.x+(Q?.x||0)*L.scale,se=L.y+(Q?.y||0)*L.scale,V=ve&&!ut.close?Math.exp(-((ve.x-K)**2+(ve.y-se)**2)/(L.scale**2*9)):0,te=s[x],fe=d[we];W.ink.value=X&&G.hd?.(x)||_[we],W.verso.value=X&&G.hd?.(te)||_[te-1]||_[we],W.focal.value=c.value*U,W.defocus.value=c.value*Le*(1-U)*yt((ye-.58)/.42),W.picked.value=X&&!G.t?c.value*(1-U):0,De.material.transparent=h.value>.001,De.material.depthWrite=!De.material.transparent;let ie=.225*Math.abs(x-ce)/w+.032*(1+kt(we*4.716)),Y=yt((ye-ie)/.705);De.visible=Y>2e-4;let ge=x<=ce?-1:1,E=kt(hi*Y),q=T*hi*2.35-Ie*.66-.91,pe=Cs(q),Me=.35*kt(Ie*.71+L.x*.22+L.row*.63),he=we*.604+Ve*.19,re=(1-xe)*(1-yt((we-Pe)/18)),be=4.72+.38*kt(we*.158+Ie*.55)+re*3.1,Ne=36-(12.4+(we-Pe)*.765)*ae,We=he-hi/2;(Fe===0||Fe===1||Number.isNaN(z[we]))&&(z[we]=Math.round(We/(2*hi)));let Ye=(T-.5)*(le?17.1:20.1)+.72*kt(q),pt=3.1*kt(q)+.59*kt(2*q+.34),Ot=4.05*pe,Jt=(le?-pt:Ye)*me,Tt=(le?Ye:pt)*me,dn=L.x,bn=L.y+Me*.21;y.set(dn*ze+be*Cs(he)*ae*Fe+Jt*j,bn*ze+be*kt(he)*ae*Fe+Tt*j,(Me-L.x**2*.008)*ze+(Ne-16*re)*Fe+Ot*j);let Fi=ze*L.scale+Fe*ae*1.29+j*me*1.32,wn=.07*kt(Ie+L.row)*ze-.46*Fe+(.33*kt(q)-.14)*j,Oi=-L.x*.015*ze+.2*Fe+(-1.04+.42*pe)*j,Nt=.012*kt(Ie+L.x*.21)*ze+j*((le?hi/2:0)+.72*pe+.18*Cs(2*q));A.setFromEuler(R.set(wn,Oi,Nt+(We-2*hi*z[we])*Fe));let kn=kt(we*2.77+4.4*Y);De.position.set(Yn(ge,y.x,Y)+E*(ge*1.7+1.3*kn),y.y*Y+E*2.01*kt(we*.53+Y*3),Yn(.084+.025*(1-Math.abs(ce-x)/w),y.z,Y)+E*(1.9+1.4*kn)),De.scale.setScalar(Yn(.984,Fi,Y)),De.quaternion.setFromEuler(R.set(0,-ge*(G.hinge||0),0)).slerp(A,Y),E&&De.rotateY(E*(-ge*.88+.65*kn)),W.curl.value=(.13*ze+.33*Fe+.41*j+.105*kt(we*.31+1.45*Ie))*Y+E*ge*.91*Re,W.twist.value=(.057+.09*j)*kt(Ie*1.18+we*.28)*Y+E*.28*kn*Re,W.shade.value=Yn(.66,1,Y)*(.97-.19*j*(1-pe)-.042*Cs(we*.84));let $t=C*Y;if(fe.visible=$t>.95,De.renderOrder=$t>.8?2+(Q?.order||0)+(U>.05?1e6:0):0,$t>0){let mt=k*.58+V*.121,sn=yt(Q?.turn||0),ii=kt(sn*hi),Ei=.012+L.scale*(mt+1.15*ii+.003*Math.min(36,Q?.order||0)),us=11.4*U;y.set(Yn(K,0,U),Yn(se,0,U),Ei+us),De.position.lerp(y,$t);let v=Yn(L.scale,rr(15.96*F*.918/2.8,15.96*ee*.84/2)*(1-us/36),U);De.scale.setScalar(Yn(De.scale.x,v,$t)),A.setFromEuler(R.set((-.12*mt-.023*V)*(1-U),hi*sn+.08*k*(1-U),.016*kt(we*3.1)*(k+V)*(1-U))),De.quaternion.slerp(A,$t),W.curl.value=Yn(W.curl.value,(.025+.015*Cs(we*7)+mt*.24+ii*.34)*(1-.68*U),$t),W.twist.value=Yn(W.twist.value,(.019+.061*V)*kt(we*.28)*(1-U),$t),fe.scale.set(v*(1+.11*mt),v*(1+.09*mt),1),fe.position.set(y.x+v*(.048+.21*mt),y.y-v*(.068+.26*mt),-.04),fe.renderOrder=1}if(G.anchor===x){let mt=yt((1-ye)/.29),sn=yt((ye-.145)/.47),ii=G.hinge||0,Ei=Q?.back?hi:0;De.position.lerp(y.set(ge*(1-.59*sn),0,.14+ii+4.9*sn),mt),De.scale.setScalar(Yn(De.scale.x,.984+sn*(rr(1.86,ee*3.1)-.984),mt)),A.setFromEuler(R.set(-.12*sn,Ei-ge*(ii+.13*sn),0)),De.quaternion.slerp(A,mt),De.renderOrder=1000001,W.curl.value=Yn(W.curl.value,.086*sn,mt),W.twist.value*=1-mt,W.shade.value=Yn(W.shade.value,1,mt),De.visible=ye>.136,te&&Q?.back&&te!==x&&(W.verso.value=G.hd?.(te)||_[te-1])}I.set(0,-1.43,.04).applyQuaternion(De.quaternion).multiplyScalar(De.scale.x).add(De.position);let fn=b.points[we];if(fn.set(0,-.55+1.1*T,.108),ze){let mt=D[P[we]],sn=D[P[we-1]],ii=D[P[we+1]],Ei=mt.row%2?-1:1,us=sn?.row!==mt.row?-1:ii?.row!==mt.row?1:0,v=mt.x+Ei*us*mt.scale*1.34,N=.35*kt(Ie*.71+v*.22+mt.row*.63);I.lerp(y.set(v,mt.y-1.76*mt.scale+N*.21,N-v*v*.008),ze)}fn.lerp(I,yt(ye))}b.update((.023*j+.018*Fe+.021*ze)*yt(ye*3)*(1-C))}function ne(G){if(!D)return null;let F=G.intersectObjects(m,!1).filter(ue=>ue.object.visible).sort((ue,de)=>de.object.renderOrder-ue.object.renderOrder||ue.distance-de.distance)[0];return F?{page:F.object.userData.page,scale:D[0].scale}:null}function oe(){for(let G of _)G.dispose();for(let G of m)G.material.dispose();a.dispose(),l.dispose(),o.dispose(),b.mesh.geometry.dispose(),b.mesh.material.dispose(),r.removeFromParent()}return{group:r,update:$,pick:ne,dispose:oe}}var jf=["\u0413\u0430\u043B\u0435\u0440\u0435\u044F","\u0411\u0435\u0437\u0434\u043D\u0430","\u0421\u043A\u0430\u043D\u0435\u0440","\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430"],eo=[{name:"\u041B\u0443\u0447",base:4473930,key:16772824,loc:[-3.9,1.39,3.91],power:2.12,sky:14412799,fill:1.06,edge:9156095,rim:.8,bg:1053725,yaw:.37,tilt:.63},{name:"\u041B\u0451\u043D",base:12889229,key:16773086,loc:[-3.4,2.13,3.1],power:1.76,sky:16775935,fill:1.32,edge:14806015,rim:.84,bg:7561547,yaw:-.255,tilt:.757},{name:"\u041A\u043E\u0431\u0430\u043B\u044C\u0442",base:1653661,key:14149631,loc:[2.3,-2.48,3.82],power:2.32,sky:10533887,fill:1.03,edge:4684799,rim:1.56,bg:396850,yaw:.23,tilt:.77},{name:"\u041A\u0438\u043D\u043E\u0432\u0430\u0440\u044C",base:13839897,key:16768974,loc:[-3.46,1.18,2.55],power:2.18,sky:16770009,fill:1.05,edge:16728348,rim:1.34,bg:4460037,yaw:-.18,tilt:.46}];function Qf(n,e,t=()=>{}){let i=new hc({antialias:!0,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Yo,i.outputColorSpace=zt;let s=new Oo,r=new gn(25,1,.24,120),o=$f(),a={value:new B},l=new Ft(new li(460,460),new xn({depthWrite:!1,uniforms:{...o.uniforms,lit:{value:0},visibleGlass:{value:0}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${sa}
   uniform float lit,visibleGlass;
   void main(){
    vec2 p=gl_FragCoord.xy/bufferSize-.5;
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
    float glow=1.-.44*dot(p,p);
    vec3 surface=mix(vec3(.006,.006,.0065),vec3(.86,.884,.896),lit);
    gl_FragColor=vec4((surface*glow+grain*(.0012+.019*lit))*visibleGlass*handShade(-.05),1.);
    #include <colorspace_fragment>
   }`}));l.position.z=-.42,l.visible=!1,l.renderOrder=-2,s.add(l);let c=Gf(e,innerWidth<700);s.add(c.group);let h=new Wo(16777215,11575956,1);h.position.set(0,0,10);let u=new Js,f=new Js;u.castShadow=!0,u.shadow.mapSize.set(innerWidth<760?1024:2048,innerWidth<760?1024:2048),Object.assign(u.shadow.camera,{left:-3.65,right:3.65,top:3.65,bottom:-3.65,near:.05,far:20}),u.shadow.camera.updateProjectionMatrix(),u.shadow.bias=-43e-6,u.shadow.normalBias=.00175;let p=If(innerWidth<760),g={value:Df(e)},_={value:Array.from({length:21},()=>new nt)},m={value:new nt(.14,.14)},d={value:.38},w={value:0};i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,f.position.set(1.3,3.9,1.58);let b=new Js(16774889,0);b.position.set(-1.8,1.1,-3.8),s.add(h,u,f,b);let y=document.createElement("canvas");y.width=y.height=512;let I=y.getContext("2d");I.fillStyle="#eee",I.fillRect(0,0,512,512);let A=445,R=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;for(let le of[8,28,100,512]){let me=document.createElement("canvas");me.width=me.height=le;let ae=me.getContext("2d"),xe=ae.createImageData(le,le);for(let Pe=0;Pe<le*le;Pe++){let ve=255*R();xe.data.set([ve,ve,ve,255],4*Pe)}ae.putImageData(xe,0,0),I.globalAlpha=le===512?.145:.058,I.drawImage(me,0,0,512,512)}let D=new Yi(y);D.wrapS=D.wrapT=Lr,D.repeat.set(54,54),D.anisotropy=4;let S=new Ft(new li(110,110),new ci({roughness:.92,map:D,bumpMap:D,bumpScale:.0035}));S.position.z=-.003,S.receiveShadow=!0,s.add(S);let M=Hf(e),P=M.group.getObjectByName("\u0412\u043E\u043B\u043E\u043A\u043D\u0430 \u043D\u0438\u0442\u0438");M.group.visible=!1,s.add(M.group);let z=[],$={value:new B(1,1,1)},ne={value:0},oe={value:0},G={value:new nt},ee={value:1},F={value:null},ue={value:null},de={value:new Je},ye={value:0},Ie=Array.from({length:4},()=>[]);for(let le of["surface","flux"])for(let me=0;me<4;me++){let ae=new Image,xe=new At(ae);ae.src=e.maps[le][me],xe.colorSpace=zt,xe.anisotropy=4,Ie[me].push(ae.decode().then(()=>{xe.needsUpdate=!0,t()}).catch(()=>{})),z[me]||(z[me]={}),z[me][le]=xe}let Ve={},ze={value:0},Fe=[];for(let le of["linen","pulp"]){let me=new Image,ae=new At(me);ae.wrapS=ae.wrapT=Wi,ae.anisotropy=6,me.src=e.surface3[le],Fe.push(me.decode().then(()=>{ae.needsUpdate=!0,t()}).catch(()=>{})),Ve[le]=ae}let j=new At(Ve.pulp.image),ce=new At(Ve.linen.image);for(let le of[j,ce])le.wrapS=le.wrapT=Wi,le.anisotropy=6,Fe.push(le.image.decode().then(()=>{le.needsUpdate=!0,t()}).catch(()=>{}));j.repeat.set(4.18,5.852);let Ce=(le,me=!1)=>{let ae=le.material,xe=!!ae.userData.paper,Pe=!!ae.userData.back,ve=le.name==="\u041D\u0438\u0442\u044C",Le=le.name==="\u041F\u043E\u043B\u043E\u0442\u043D\u043E",we=le.name==="\u0422\u0438\u0442\u0443\u043B \u2022 \u043E\u0431\u043B\u043E\u0436\u043A\u0430"||le.name==="\u041F\u0435\u0447\u0430\u0442\u044C",De=le.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435"),T=le.name==="\u0421\u0440\u0435\u0437 \u043B\u0438\u0441\u0442\u043E\u0432",x=le.name==="\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043A\u0440\u0430\u0439",L=le.name==="\u0421\u0433\u0438\u0431\u044B"||le.name==="\u041A\u0440\u0430\u0439",W=xe&&!De;ve&&(ae.roughness=.89),xe&&(ae.roughness=.77),(xe||we)&&(ae.bumpMap=j,ae.bumpScale=we?.032:.019),Le&&(ae.bumpMap=ce,ae.bumpScale=.024,ae.roughness=.81);let Q=me?"ground":ve?"cotton":Le?"case":xe?Pe?De?"turn":"leaf":"under":we?"cover":L?"fold":T?"edges":x?"slip":"board";ae.customProgramCacheKey=()=>Q,Pe&&(ae.userData.show={value:0}),ae.onBeforeCompile=X=>{Object.assign(X.uniforms,o.uniforms,{air:a,windWeight:{value:x?le.userData.wind:1}}),(me||W)&&(X.fragmentShader=X.fragmentShader.replace("#include <shadowmap_pars_fragment>",p)),Object.assign(X.uniforms,{pileHeight:m,stitchMap:g,paperTrace:_,opacityPaper:d,turnPhase:w,floorTex:F,lightTex:ue,surfaceTex:{value:me||Le?Ve.linen:Ve.pulp},flax:ze,flatRef:$,layerRise:ne,caseMode:oe,raySlope:G,brightness:ee,outerColor:de,turnLight:ye}),Pe&&(X.uniforms.reversePrint=ae.userData.back,X.uniforms.reverseAmount=ae.userData.show),X.vertexShader=`varying vec3 worldSheet;
`+X.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
worldSheet=(modelMatrix*vec4(transformed,1.)).xyz;`),(xe&&!De||x||le.name==="\u0422\u043E\u0440\u0435\u0446 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B")&&(X.vertexShader=`uniform vec3 air;uniform float windWeight;
`+X.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float freeTip=smoothstep(.22,1.97,abs(position.x));
     float push=position.x<0.?air.x:air.y;
     float flutter=.66+.34*sin(air.z+position.y*3.+windWeight*2.7);
     transformed.z+=push*freeTip*freeTip*windWeight*flutter;
    `)),X.fragmentShader=[Lf,sa,W?Pf:"",Pe?"uniform sampler2D reversePrint; uniform float reverseAmount;":""].join(`
`)+`
`+X.fragmentShader,(xe||we)&&(X.fragmentShader=X.fragmentShader.replace("#include <roughnessmap_fragment>",Nf)),Pe&&(X.fragmentShader=X.fragmentShader.replace("#include <map_fragment>",["#include <map_fragment>","#ifdef USE_MAP","vec3 verso=texture2D(reversePrint,vec2(1.-vMapUv.x,vMapUv.y),1.65).rgb;","float versoDensity=1.-dot(verso,vec3(.2126,.7152,.0722));","float formation=texture2D(surfaceTex,vMapUv*vec2(2.4,3.35)).r-.5;","diffuseColor.rgb*=mix(vec3(1.),vec3(.08)+.92*verso,reverseAmount*(.76+.24*versoDensity)*(1.-formation*.64));","#endif"].join(`
`))),X.fragmentShader=X.fragmentShader.replace("#include <opaque_fragment>",["vec2 coord=worldSheet.xy;","vec3 regular=clamp(outgoingLight / max(flatRef,vec3(.05)),vec3(0.),vec3(3.));","float tooth=fineFibre(floor(coord*vec2(2400.,3500.)))-.5;",...me?[Uf]:["vec2 projection=coord-(worldSheet.z-.123)*raySlope;","vec3 incoming=texture2D(lightTex,clamp(projection/7.6+.5,.002,.998)).rgb;","incoming=mix(incoming,vec3(.85),.053)*daylight(projection);","outgoingLight=regular*incoming*brightness;",...xe||we?[Ff,De?`
        float glow=max(0.,-dot(nWorld,lamp));
        float wrap=1.-smoothstep(.0,1.28,worldSheet.z);
        vec3 scatter=vec3(1.,.929,.82)*(.05+.085*wrap+.49*glow);
        outgoingLight+=turnLight*diffuseColor.rgb*incoming*brightness*(.048+opacityPaper*scatter);
      `:"",W?`
        if(turnPhase>0.){
          vec2 occ=sheetOcclusion(worldSheet)*smoothstep(.0,.235,turnLight);
          outgoingLight*=1.-occ.x*vec3(.37,.399,.43)-occ.y*vec3(.218,.241,.26);
          outgoingLight+=diffuseColor.rgb*incoming*occ.y*opacityPaper*vec3(.094,.068,.05);
        }
      `:""]:[],...!Le&&!ve&&!xe&&!we?[Of]:[],...T?[`
       // Groups of folded signatures give a varying cut, brighter along
       // the projecting edges and occluded near the endpaper.
       float seamPitch=vMapUv.y*64.;
       float rows=1.-smoothstep(.45,1.2,fwidth(seamPitch));
       float valleys=pow(.5+.5*cos(seamPitch*6.283185),4.);
       float section=.5+.5*cos(.78539816*seamPitch);
       float foot=exp(-abs(worldSheet.z-.034-.47*layerRise*abs(coord.x))*63.);
       outgoingLight*=1.22-.24*valleys*rows-.1*section-.26*foot;
       outgoingLight+=incoming*vec3(.055,.048,.034)*(1.-foot)*brightness;
     `]:[],...x?["outgoingLight*=vec3(.78,.75,.71);"]:[],...L?[`
       // Eight gatherings are separated by recessed folds. The atlas follows
       // the actual sewing holes and the occlusion fades on the end caps.
       float stitchAO=texture2D(stitchMap,vec2(worldSheet.y/2.8+.5,worldSheet.z/.18)).r;
       float depth=caseMode*(1.-smoothstep(-.997,-.966,worldSheet.x));
       float fold=(worldSheet.z-.031)/.01435;
       float groove=pow(.5+.5*cos(fold*6.283185),4.)*(1.-smoothstep(.3,.95,fwidth(fold)));
       float fibreInk=texture2D(surfaceTex,worldSheet.yz*vec2(4.4,11.9)).r-.51;
       outgoingLight*=mix(vec3(1.),pow(stitchAO,1.58)*(vec3(1.)-vec3(.28,.31,.34)*groove),depth);
       outgoingLight*=1.+.45*fibreInk+.047*tooth;
     `]:[],...ve?[`
       float pile=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
       float loose=fineFibre(floor((worldSheet.yz+worldSheet.xx*.43)*vec2(1870.,2640.)));
       outgoingLight*=vec3(1.21,.94,.83)*(.87+.26*loose);
       outgoingLight+=vec3(.175,.043,.021)*pile*brightness*(.7+.6*loose);
     `]:[],...Le?[`
       float weave=texture2D(surfaceTex,vBumpMapUv).r;
       float nap=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
       outgoingLight*=.66+.85*weave;
       outgoingLight+=vec3(.032,.043,.062)*nap*(.8+weave)*brightness;
     `]:[]],Yf,me?Jf:Zf,...xe||we?[`
      float film=pow(max(0.,dot(reflected,normalize(vec3(beam*.34,.26,.92)))),22.);
      outgoingLight+=rig.z*slit*film*vec3(.28,.29,.34)*(.16+.84*inkDepth);
      outgoingLight+=inkDepth*.024*windowLight*brightness*max(0.,1.-rig.z);
    `]:[],"outgoingLight=shoulder(outgoingLight)*handShade(worldSheet.z);","#include <opaque_fragment>"].join(`
`))}};Ce(S,!0);for(let le of[c.group,M.group])le.traverse(me=>{me.isMesh&&Ce(me)});let Be=new qo,Re=null,Qe=eo[1],ut=0;n.appendChild(i.domElement);let C={ready:le=>Promise.all([...Fe,...Ie[le]||Ie[1]]),mount(le,me,ae){Re?.dispose(),Re=Kf(le,me,{reverse:ae,uniforms:o.uniforms,fibres:Ve.pulp}),Re.group.visible=!1,s.add(Re.group)},hands:o.hands,step:o.step,leafAt(le,me){return Be.setFromCamera(new nt(2*le/innerWidth-1,1-2*me/innerHeight),r),Re?.pick(Be)},unmount(){Re?.dispose(),Re=null},maxAnisotropy:i.capabilities.getMaxAnisotropy(),resize(){i.setPixelRatio(Math.min(devicePixelRatio||1,2,Math.sqrt(52e5/innerWidth/innerHeight))),i.setSize(innerWidth,innerHeight,!1),o.resize(i),r.aspect=innerWidth/innerHeight,r.updateProjectionMatrix()},update(le){c.update(le),c.sampleBlock(m.value),M.cover(le.cover),ne.value=le.binding?0:le.open,i.shadowMap.needsUpdate=!0,d.value=le.translucency??.38,w.value=le.turn==null?0:1,w.value&&c.sampleLeaf(_.value),ye.value=le.turn==null?0:Math.sin(Math.PI*le.turn);for(let me of c.group.children){let ae=me.material?.userData;ae?.show&&(ae.show.value=ae.back.value?d.value*(me.name.includes("\u041F\u0435\u0440\u0435\u043B\u0438\u0441\u0442\u044B\u0432\u0430\u043D\u0438\u0435")?.086+.31*ye.value:.083):0)}},light(le,me){o.light(le),le>=4&&(le=1);let ae=eo[le];Qe=ae,ee.value=me,ze.value=le===1?1:0;let xe=S.material;xe.bumpMap=le===1?Ve.linen:D,le===1&&xe.bumpMap.repeat.set(124.3,124.3),xe.bumpScale=le===1?.09:.047,xe.needsUpdate=!0,F.value=z[le].surface,ue.value=z[le].flux,G.value.set(ae.loc[0]/ae.loc[2],ae.loc[1]/ae.loc[2]),de.value.set(ae.bg),u.shadow.radius=[1.42,3.55,2.65,2.94][le],i.shadowMap.needsUpdate=!0,h.color.set(ae.sky),h.groundColor.set(ae.base).lerp(new Je(14931660),.45),h.intensity=ae.fill,u.color.set(ae.key),u.position.set(...ae.loc),u.intensity=ae.power,f.color.set(ae.edge),f.intensity=ae.rim;let Pe=new Je(ae.key).multiplyScalar(ae.power*u.position.z/u.position.length());Pe.add(new Je(ae.sky).multiplyScalar(ae.fill)),Pe.add(new Je(ae.edge).multiplyScalar(ae.rim*f.position.z/f.position.length())),$.value.set(Pe.r/Math.PI,Pe.g/Math.PI,Pe.b/Math.PI),S.material.color.set(16777215),s.background=new Je(ae.bg)},hit(le,me,ae=!1,xe=0){let Pe=(L,W)=>(Be.setFromCamera(new nt(2*L/innerWidth-1,1-2*W/innerHeight),r),ae?M.hit(Be):c.hit(Be)),ve=Pe(le,me);if(!ve&&xe&&(ve=Pe(le+xe,me)||Pe(le-xe,me)||Pe(le,me+xe)||Pe(le,me-xe)),!ve)return null;let Le=new B(-1.97,ve.point.y,ve.point.z).project(r),we=new B(1.97,ve.point.y,ve.point.z).project(r),De=(we.x-Le.x)*innerWidth*.5,T=(Le.y-we.y)*innerHeight*.5,x=Math.hypot(De,T);return{...ve,axis:x>1?{x:De/x,y:T/x,span:x}:{x:1,y:0,span:innerWidth}}},render(le){let{orbit:me,open:ae,view:xe,show:Pe}=le;o.demo(Pe),a.value.set(...le.wind||[0,0,0]);let ve=Pe?.macro||0,{yaw:Le,tilt:we,zoom:De,panX:T,panY:x}=le,L=Pe?.expanded||0,W=yt(L),Q=Pe?.shut||0,X=le.spine||Q>=.995,U=1-.047*yt((Q-.82)/.18),k=1-yt((L-.115)/.45);(c.group.visible!==(!X&&k>0)||ut!==Q||k!==c.group.scale.x)&&(i.shadowMap.needsUpdate=!0),c.shut(Q),ut=Q,c.group.scale.set(k,k,k*U),c.group.position.z=-5*(1-k),b.intensity=me?2.38:0,s.background.set(me?0:de.value),c.group.visible=!X&&k>0,M.group.visible=!!X,oe.value=X?1:0;let K=innerWidth<=860&&innerHeight>590,se=document.body.classList.contains("clean")||Pe?.t!=null,V=se?.93:Math.max(.4,Math.min(.82,1-((K?251:156)+(me?52:0))/innerHeight)),te=(Pe?.desk?.level||0)*yt(L)*Pe?.weights[0]||0;l.visible=te>.005,l.material.uniforms.lit.value=Pe?.desk?.glass||0,l.material.uniforms.visibleGlass.value=te,Re&&(Re.group.visible=L>0,L&&Re.update(Pe,r.aspect,se?.96:V,Qe,ee.value));let fe=le.spine?xe.seam:0,ie=le.spine?xe.top:0,Y=Math.max((2.29+.76*ie)/V,(3.98-1.62*ie)/r.aspect),ge=le.spine?rc.lerp(me?Math.max(3.52/V,3.84/r.aspect):Y,Math.max(.76/V,1.34/r.aspect),fe):Math.max((me?3.99:3.71)/V,(me?r.aspect<1?5.61:5.06:r.aspect<1?5.22:4.69)/r.aspect),E=rc.lerp,q=E(ge,Math.max(3.56/V,3.8/r.aspect),Q)/(2*Math.tan(r.fov*Math.PI/360));if(W||Q){let We=(Ye,pt)=>Ye+Math.atan2(Math.sin(pt-Ye),Math.cos(pt-Ye))*(W||Q);Le=We(Le,Q?-.61:0),we=We(we,Q?.67:0),De=E(De,Q?1.05:Pe.zoom,W||Q),T=E(T,Q?0:Pe.panX,W||Q),x=E(x,Q?0:Pe.panY,W||Q)}if(ve>0&&(Le=E(Le,-1.09+.025*Math.sin(Pe.t*.61),ve),we=E(we,1.27,ve)),Q>0){let We=Math.sin(Math.PI*Q);De*=1-.23*We,x+=innerHeight*.085*We*Math.min(1,r.aspect)}Pe?.anchor&&(we*=1-yt((L-.065)/.31),Le*=1-yt((L-.08)/.41));let pe=Math.sin(Le),Me=Math.cos(Le),he=Math.cos(we),re=Math.sin(we),be=le.spine?new B(-.061-.931*fe,-.048-.487*fe,.087):new B(0,-.061,.12+.47*ae);be.lerp(new B(-.061,-.048,.087),Q).multiplyScalar(1-W),ve>0&&be.lerp(new B(-.992,-.62+.043*Pe.t,.087),ve);let Ne=E(E(q,36,W),Math.max(.92,.51/r.aspect),ve);P&&(P.visible=Ne/De<2.8),r.up.set(-pe*he,Me*he,re),r.position.set(pe*re*Ne,-Me*re*Ne,he*Ne).add(be),r.lookAt(be),r.zoom=De,r.setViewOffset(innerWidth,innerHeight,-T,-x-(me&&!se?18:0),innerWidth,innerHeight),r.updateProjectionMatrix(),S.visible=!me,i.render(s,r)}};return C.resize(),C}function ep(){let n,e,t,i=!1,s={lift:[.26,1350,4200,.12],brush:[.16,3500,1800,.058],fold:[.18,5800,2400,.12],seam:[.49,940,380,.16],land:[.23,1660,550,.2],sweep:[.84,350,3800,.18],shut:[.46,540,125,.31]};function r(o,a=0,l=1){if(!i||!s[o]||n.state!=="running")return;let[c,h,u,f]=s[o],p=n.currentTime,g=n.createGain(),_=n.createStereoPanner(),m=n.createBiquadFilter(),d=n.createBufferSource();m.type="bandpass",m.Q.value=o==="seam"?2.9:.82,m.frequency.setValueAtTime(h,p),m.frequency.exponentialRampToValueAtTime(u,p+c),_.pan.value=Math.max(-.95,Math.min(.95,a));let w=o==="sweep"?.26:o==="lift"?.073:.015;if(g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(f*l,p+w),g.gain.exponentialRampToValueAtTime(1e-4,p+c),d.buffer=e,d.connect(m).connect(g).connect(_).connect(t),d.start(p,Math.random()*.73,c),o==="shut"||o==="land"){let b=n.createOscillator(),y=n.createGain();b.frequency.setValueAtTime(o==="shut"?123:272,p),b.frequency.exponentialRampToValueAtTime(65,p+.123),y.gain.setValueAtTime((o==="shut"?.14:.022)*l,p),y.gain.exponentialRampToValueAtTime(1e-4,p+.22),b.connect(y).connect(_),b.start(p),b.stop(p+.23)}}return{play:r,get active(){return i},async toggle(){if(!n){n=new AudioContext,t=n.createGain(),t.connect(n.destination),e=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let o=e.getChannelData(0);for(let a=0;a<o.length;a++)o[a]=(Math.random()*2-1)*(.78+.18*Math.sin(a*.0019)+.04*Math.sin(a*.072))}await n.resume(),i=!i,t.gain.setTargetAtTime(+i,n.currentTime,.008),i&&r("lift",-.37)}}}async function tp({pages:n,total:e,source:t,split:i,fit:s,current:r,progress:o}){let a=Ma(e,!1,i),l=new Array(e),c=0,h=0,u=Math.min(300,Math.max(64,Math.floor(Math.sqrt(1125e4/e))));async function f(){for(;r()&&h<a.length;){let p=a[h++];if(t){let{ix:g,pair:_}=_r(i,p[0]),{canvas:m}=await t.render(g,_?u*2:u,{previewOnly:!0});try{if(!r())return;for(let d of p)l[d-1]=s(m,_,_r(i,d).right,u)}finally{m.width=m.height=1}}else for(let g of p){if(!r())return;let _=new Image;_.src=n[g-1].replace("pages/","small/");try{await _.decode()}catch{_.src+="&retry=1",await _.decode()}l[g-1]=_}r()&&o(c+=p.length)}}if(await Promise.all(Array.from({length:t?1:6},f)),r())return{rows:a,images:l}}var H=n=>document.getElementById(n),Gt=n=>Array.from(document.querySelectorAll(n)),Xe=(n,e)=>H(n).onclick=e,dv={sun:"M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",flip:"M3 8a10 5 0 0 1 18 2m-4-1 4 2 1-4M21 16a10 5 0 0 1-18-2m4 1-4-2-1 4M12 7v10",sound:"M3 9h4l5-4v14l-5-4H3ZM16 8c2 2 2 6 0 8M19 5a10 10 0 0 1 0 14",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",scatter:"M5 8 2 5l4-3 4 5ZM15 9l2-6 5 2-2 6ZM3 15l6-3 3 6-6 3ZM14 15l6-1 1 7-6 1Z",archive:"M2 4h5v7H2ZM10 4h4v7h-4ZM17 4h5v7h-5ZM2 14h5v6H2ZM10 14h4v6h-4ZM17 14h5v6h-5Z",tunnel:"M22 12a10 10 0 1 1-10-10 8 8 0 1 1-8 8 6 6 0 1 1 6 6 4 4 0 1 1 4-4",wave:"M2 9c6-14 14 14 20 0M2 14c6-14 14 14 20 0M2 19c6-14 14 14 20 0",overhead:"M3 4h18v16H3ZM12 4v16M6 8h3m6 0h3M6 11h3m6 0h3",link:"M10 13a5 5 0 0 0 7 .1l3.1-3.1a5 5 0 0 0-7.1-7.1l-1.8 1.8M14 11a5 5 0 0 0-7-.1L3.9 14A5 5 0 0 0 11 21.1l1.8-1.8",page:"M5 3h10l4 4v14H5ZM14 3v5h5",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",spine:"M6 3h12l2 2v14l-2 2H6l-2-2V5l2-2ZM9 3v18M3 7h3m-3 5h3m-3 5h3",box:"M12 2 2.5 7v10l9.5 5 9.5-5V7L12 2Zm0 10L2.5 7M12 12l9.5-5M12 12v10M7 4.6l9.5 5",read:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",orbit:"M18 9a7 7 0 1 0 1 6M3 12c-5 6 1 9 11 4s11-12 4-10M17 6l3-2m-3 2 3 2",camera:"M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Zm13 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0",upload:"M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 15V3m-5 5 5-5 5 5",hand:"M8 12V5a1.6 1.6 0 1 1 3.2 0v6-8a1.6 1.6 0 1 1 3.2 0v8-6a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7c0 8-10 10-14.3 4.5L2.4 14a1.8 1.8 0 1 1 2.8-2.3L8 14Z",help:"M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.8q-1 .4-1 2.2m0 3h.01",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",grid:"M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",left:"M21 12H3m8-8-8 8 8 8",right:"M3 12h18m-8-8 8 8-8 8",play:"M6 4v16l14-8Z",pause:"M8 5v14m8-14v14",plus:"M4 12h16M12 4v16",minus:"M4 12h16",x:"M5 5l14 14M19 5 5 19",sliders:"M3 7h3m6 0h9M3 17h9m6 0h3M12 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm6 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",eye:"M2 12c5-10 15-10 20 0-5 10-15 10-20 0Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function ma(n){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+dv[n]+'"/></svg>'}Gt("[data-i]").forEach(n=>{n.insertAdjacentHTML("afterbegin",ma(n.dataset.i)),n.title&&n.setAttribute("aria-label",n.title)});var op=n=>new Promise((e,t)=>{let i=document.createElement("script");i.src=n,i.onload=e,i.onerror=t,document.head.append(i)});async function fv(){let n=await fetch("viewer/book.bin");if(!n.ok)throw new Error("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0430\u0441\u044C \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043A\u043D\u0438\u0433\u0438");let e=await n.blob();if("DecompressionStream"in window)try{return await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).json()}catch{console.info("gzip fallback")}return await op("viewer/zip.js"),JSON.parse(new TextDecoder().decode(window.fflate.gunzipSync(new Uint8Array(await e.arrayBuffer()))))}function ap(n){let e=H(n),t=JSON.parse(e.textContent);return e.remove(),t}var Is=ap("prints"),su=ap("photos"),Li=(n,e,t)=>Math.min(t,Math.max(e,n)),xc=(n,e,t)=>n+(e-n)*t,lu=()=>innerWidth<680&&innerHeight>innerWidth,lt=null,Ae="studio",Ke=1,nn=null,yn=!1,Lt=Is.length,je=114,os=lu(),st=1,Vt=0,Ht=0,en=.31,hn=.54,at=!0,Rn=!1,ua=!1,_c=0,$e=null,Ps="RB",ns=!0,or=0,ui=0,ft=!1,np,ip,lp="",is=null,vc=null,Mi="single",nu=0,so=new Map,Qt=new Map,ca=n=>so.get(n)||{amount:0,upper:!1},Ut=()=>Ae==="studio"||Ae==="orbit"||Ae==="spine",cp=()=>Ae==="read"&&os,un=n=>xo(yn,n),tn=n=>_o(yn,n),It=n=>n>=1&&n<=Lt,di=n=>cp()?[n]:[tn(un(n)),tn(un(n)+1)],cu={case:{yaw:-1.115,tilt:1.022,seam:0,top:0},seam:{yaw:-1.016,tilt:1.286,seam:1,top:0},macro:{yaw:-1.09,tilt:1.27,seam:1,top:0,zoom:3.72},top:{yaw:-.016,tilt:.018,seam:0,top:1}},bi=!1,Kn=!1,Ds="spread",ra=null,On=()=>Ae==="orbit"&&(Ds==="case"||Ds==="seam");function fr(n){ns=!!n,ra=n?{yaw:en,tilt:hn,ms:0}:null,H("circle").classList.toggle("on",ns),H("circle").setAttribute("aria-pressed",String(ns)),H("circle").title=ns?"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043E\u0431\u043B\u0451\u0442"}function pr(n,e=!1){let t=On();Ds=n,fr(!1),vn=null,Kn=!1,mo();let i={spread:{yaw:-.32,tilt:.62,zoom:1.08},reverse:{yaw:-2.97,tilt:2.82,zoom:1.06},case:{yaw:-.61,tilt:.67,zoom:1.03,seam:0,top:0},seam:{...cu.seam,zoom:1.76}}[n],s={...i,panX:0,panY:0};if(Ns("[data-flight]","flight",n),e&&t===On()&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let r=s.yaw-en;vn={ms:0,duration:660,from:{...as,panX:Vt,panY:Ht,yaw:s.yaw-Math.atan2(Math.sin(r),Math.cos(r)),tilt:hn,zoom:st},to:s}}else On()&&(as={...i}),{yaw:en,tilt:hn,panX:Vt,panY:Ht,zoom:st}=s,H("zoom").textContent=Math.round(100*st)+"%";at=!0}var Ls=matchMedia("(prefers-reduced-motion: reduce)").matches,et=Eu(Ls),Se=Xf(Ls),Zt=ep(),Ge=null,Zn=null,ar=null,to=0,ur=null,Nn=[0,0,0],ln={rx:0,ry:0,panX:0,panY:0,zoom:1},Fn=et.tick(0),ts=null,Qn=null,wi=()=>!!Qn||et.active,mr=()=>wi()||et.finale;function ao(){Object.assign(ln,{rx:0,ry:0,panX:0,panY:0,zoom:1}),H("zoom").textContent="100%",at=!0}function hp(n,e=innerWidth/2,t=innerHeight/2){let i=Li(n,.42,7),s=i/ln.zoom;ln.panX=ln.panX*s+(e-innerWidth/2)*(1-s),ln.panY=ln.panY*s+(t-innerHeight/2)*(1-s),ln.zoom=i,H("zoom").textContent=Math.round(100*i)+"%",at=!0}function dr(){let n=wi(),e=et.goal==="closed";document.body.classList.toggle("performing",n),document.body.classList.toggle("ending",e),H("formations").hidden=!n,H("showplay").hidden=!n||Se.active,co(),H("motion").disabled=!!Qn||et.goal!=="out",Qn?H("motion").textContent=(ts?.count||0)+" / "+Lt:H("motion").innerHTML=ma(et.moving?"pause":"play")+(et.moving?"\u041F\u0430\u0443\u0437\u0430":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C"),Ns("[data-form]","form",Se.active?"table":Qn||et.target),n||(H("zoom").textContent=Math.round(100*st)+"%"),H("stage").style.opacity=Fn.dark?String(1-Fn.dark):"",at=!0}function bc(n=!1){Ge&&mu(),Se.reset(),Zn=null,to=0,ar=null,ur=null,uo(!1),Qn=null,et.reset(),Fn=et.tick(0),n&&(ts=null,lt?.unmount()),dr()}function hu(){if(ts)return ts.ready;let n=ts={count:0};return n.ready=tp({pages:Is,total:Lt,source:nn,split:yn,fit:gu,current:()=>ts===n,progress:e=>{n.count=e,Qn&&(H("motion").textContent=e+" / "+Lt),Ge?.loading&&(H("time40").textContent=e+" / "+Lt)}}).then(e=>!e||ts!==n?!1:(lt.mount(e.rows,e.images,Array.from({length:Lt+1},(t,i)=>eu(i,Lt,yn))),!0)).catch(e=>(ts===n&&(ts=null,console.warn("\u0420\u0430\u0437\u043B\u0451\u0442",e)),!1)),n.ready}function uu(){return!lt||!Ut()||ft||$e||fi.active()||!H("import").hidden?!1:(Rn&&rs.resume(),zn(!1),bu(),In("tweak"),In("help"),Ae!=="orbit"&&ss("orbit"),Ec(),fr(!1),On()&&pr("spread"),Rs(""),Kn=!1,mo(),!0)}async function lo(n=et.target){if(Ge||!uu())return;Se.leave(),Zn=null,ur=null,Qn=n,ao(),dr();let e=await hu();Qn!==n||Ae!=="orbit"||(Qn=null,e?(fc(n)?(Se.enter(n,je),ho(Se.selected),Rs("\u041F\u043E\u0442\u044F\u043D\u0438 \u043B\u0438\u0441\u0442, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C \xB7 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \xB7 F \u043F\u0435\u0440\u0435\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442"),et.show("archive")):et.show(n),Zt.play("sweep",-.18)):Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u0440\u0430\u0437\u043B\u0451\u0442."),Fn=et.tick(0),dr(),Mt(!0))}function Ti(n=!1){Ge||!mr()&&!n||uu()&&(Se.active&&((wc()||Se.selected)===je&&(ur={...Se,marks:new Map([...Se.marks].map(([e,t])=>[e,{...t}]))}),Se.leave(),Zn=null),Qn=null,et.gather(n),et.active||(ur=null,Se.reset()),Zt.play(et.active?"sweep":"seam",.24),Fn=et.tick(0),dr(),Mt(!0))}function up(){Ti(et.goal!=="closed")}function pv(){Qn||et.goal==="out"?Ti():lo()}function du(n){let e=Dn.indexOf(Qn||et.target);lo(Dn[(e+n+Dn.length)%Dn.length])}function mv(n){if(Se.step(n)&&(at=!0),Se.active&&Fn.expanded===1&&Fn.weights[0]===1||!et.running)return;let e=et.active,t=et.finale,i=Fn.shut;Fn=et.tick(n),!et.active&&e&&(ur=null,Se.reset()),i<.96&&Fn.shut>=.96&&Zt.play("shut"),H("stage").style.opacity=Fn.dark?String(1-Fn.dark):"",(e!==et.active||t!==et.finale)&&dr(),at=!0}function sp(n){if(oa()){if(et.goal==="closed"){Ti();return}Si(n)}}function oa(){return!Ge&&!Bn&&H("thumbs").hidden&&!H("movie").open&&!H("linkSheet").open&&H("import").hidden&&!document.hidden}Xe("scatter",()=>lo());Xe("gather",()=>Se.active?fu():Ti());Xe("backForm",()=>du(-1));Xe("nextForm",()=>du(1));Xe("curtain",up);Xe("motion",()=>{Rn&&rs.resume(),et.pause(),dr()});Gt("[data-form]").forEach(n=>n.onclick=()=>lo(n.dataset.form));var ru=n=>eu(n,Lt,yn),wc=()=>Se.selected&&Se.leaf(Se.selected).back?ru(Se.selected):Se.selected;function co(){let n=Se.active,e=Se.selected;if(document.body.classList.toggle("atDesk",n),document.body.classList.toggle("glassDesk",n&&Se.lit),H("deskbar").hidden=!n,!n)return;let t=wc();H("lightBox").classList.toggle("on",Se.lit),H("lightBox").setAttribute("aria-pressed",String(Se.lit)),H("examine").textContent=(Se.close?"\u2212 ":"+ ")+(t||"\u041F\u0443\u0441\u0442\u043E"),H("examine").title=Se.close?"\u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C \u043B\u0438\u0441\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043B\u0438\u0441\u0442",H("leafPrev").disabled=e<=1,H("leafNext").disabled=e>=Lt,H("turnLeaf").classList.toggle("on",!!Se.leaf(e).back),H("toSpread").title="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043A\u043D\u0438\u0433\u0435 \xB7 "+(t||e),at=!0}function ho(n){if(!It(n)||!Se.active)return;Se.select(n),co(),Mt(!0);let e=new Set([1,n,ru(n),...di(je),...di(Ui(1)),...di(Ui(-1))]);for(let t of Qt.keys())e.has(t)||Sp(t);Promise.all([Ni(n),Ni(ru(n))]).then(()=>{at=!0}).catch(()=>{Se.active&&Se.selected===n&&Mn("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u0430")})}function ro(n=Se.selected){if(!Se.active)return;let e=Se.close===n;e||ho(n),Se.close=e?0:n,Se.held=0,ao(),co(),Zt.play(e?"land":"lift")}function dp(){Se.active&&(Se.flip(),co(),Mt(!0),Zt.play("fold",.22))}async function fu(){if(!Se.active||ft||et.goal!=="out")return;let n=wc()||Se.selected,e=++ui;ft=!0,lr++;try{if(await Promise.all(di(n).filter(It).map(Ni)),e!==ui||!Se.active)return;je=n,ft=!1,po(),Ti()}catch{e===ui&&Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0440\u0430\u0437\u0432\u043E\u0440\u043E\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{e===ui&&(ft=!1)}}function fp(n,e){if(!Se.active||Se.close||Fn.expanded<.93)return null;let t=lt.leafAt(n,e);if(!t)return null;ho(t.page);let i=Se.leaf(t.page);return Se.held=t.page,Zt.play("lift",n/innerWidth*2-1),{x:n,y:e,p:t.page,ox:i.x,oy:i.y,scale:t.scale*innerHeight*ln.zoom/15.96}}function pp(n,e,t){let i=Se.leaf(n.p);i.dx=n.ox+(e-n.x)/n.scale,i.dy=n.oy-(t-n.y)/n.scale,at=!0}function da(){Se.held&&Zt.play("land",0,.52),Zn=null,Se.held=0,at=!0}Xe("leafNext",()=>ho(Se.selected+1));Xe("leafPrev",()=>ho(Se.selected-1));Xe("lightBox",()=>{Se.lit=!Se.lit,co(),Mt(!0)});Xe("examine",()=>ro());Xe("turnLeaf",dp);Xe("toSpread",fu);Xe("tidy",()=>{ao(),Se.clear(),co(),Mt(!0)});Xe("fpTable",()=>hs({mode:"orbit",page:fi.page,angle:"table",look:1}));function uo(n){H("lightMenu").hidden=!n,H("rigs").setAttribute("aria-expanded",String(n))}Xe("rigs",()=>uo(H("lightMenu").hidden));Gt("[data-set]").forEach(n=>n.onclick=()=>{Us(+n.dataset.set,!1),uo(!1),Mt()});window.addEventListener("pointerdown",n=>{n.target.closest?.("#lights")||uo(!1)});function mp(){for(let n of Gt(".sound"))n.innerHTML=ma(Zt.active?"sound":"mute"),n.setAttribute("aria-pressed",String(Zt.active)),n.title=Zt.active?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A \u0431\u0443\u043C\u0430\u0433\u0438",n.setAttribute("aria-label",n.title),n.onclick=async()=>{try{await Zt.toggle(),mp()}catch{Mn("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A.")}}}mp();function pu(){H("pause40").innerHTML=ma(Ge.paused?"play":"pause"),H("pause40").title=Ge.t===40?"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437":Ge.paused?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430",H("pause40").setAttribute("aria-label",H("pause40").title),H("direct").classList.toggle("retain",Ge.paused||Ge.loading),H("time40").textContent=Ge.loading?"\u2026 / 40":String(Math.floor(Ge.t)).padStart(2,"0")+" / 40",$n("clock40",Ge.t)}var ou;function gp(){Ge&&(H("direct").classList.add("awake"),clearTimeout(ou),ou=setTimeout(()=>H("direct").classList.remove("awake"),1500))}window.addEventListener("pointermove",gp);window.addEventListener("pointerdown",gp);function mu(){clearTimeout(ou),H("direct").classList.remove("awake");let n=Ge.before;Ge=null,H("direct").hidden=!0,document.body.classList.remove("screening"),n&&Ae==="orbit"&&(pr(n.angleKey),{yaw:en,tilt:hn,zoom:st,panX:Vt,panY:Ht,view:as,rotateMode:Kn}=n,fr(n.flight),mo(),H("zoom").textContent=Math.round(100*st)+"%"),H("stage").style.opacity="",lt?.light(Ke,jn("exposure")),at=!0}async function xp(){let n={angleKey:Ds,yaw:en,tilt:hn,zoom:st,panX:Vt,panY:Ht,view:{...as},flight:ns,rotateMode:Kn};if(Ge||!uu())return;document.body.classList.contains("clean")&&cs(),bc(),pr("spread"),ao();let e=Ge={t:0,paused:!1,loading:!0,before:n};document.body.classList.add("screening"),H("direct").hidden=!1,pu(),H("stage").style.opacity="0",Mt(!0);let t=await hu();if(Ge===e){if(!t){mu(),Mt(!0),Mn("\u041D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0438\u0441\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430.");return}lt.light(5,1.08),e.loading=!1,ga(0),Zt.play("seam",-.5)}}function ga(n,e=!1){let t=Ge.t,i=Ge.t=Li(n,0,40);if(e)for(let[s,r,o]of[[.42,"brush",-.5],[4.9,"seam",-.3],[10.5,"lift",.36],[12.1,"seam",-.53],[14.5,"land",-.6],[15,"sweep",-.65],[15.6,"sweep",.65],[20.7,"sweep",.48],[22.6,"brush",-.7],[23.6,"lift",.6],[24.1,"brush",-.53],[25.3,"lift",.46],[27.5,"sweep",.3],[29.42,"land",0],[30.4,"lift",-.37],[34.3,"sweep",-.47],[35.3,"sweep",.63],[36.7,"land",0],[37.4,"seam",-.7],[38.94,"shut",0]])t<s&&i>=s&&Zt.play(r,o);Ge.frame=qf(i,je),H("stage").style.opacity=String(1-Ge.frame.dark),i===40&&(Ge.paused=!0),!e||i===40||Math.floor(t)!==Math.floor(i)?pu():$n("clock40",i),at=!0}function yc(n){!Ge||Ge.loading||ga(n<0?tu.filter(e=>e<Ge.t-.2).at(-1)||0:tu.find(e=>e>Ge.t+.01)??40)}function _p(){Ge&&(mu(),dr(),Mt(!0),H("play40").focus())}Xe("play40",xp);Xe("exit40",_p);Xe("pause40",()=>{!Ge||Ge.loading||(Ge.t>=40&&ga(0),Ge.paused=!Ge.paused,pu())});Xe("prevCue",()=>yc(-1));Xe("nextCue",()=>yc(1));H("clock40").oninput=()=>{Ge&&!Ge.loading&&ga(gr("clock40"))};function gv(){try{let n=JSON.parse(localStorage.getItem("sdvig-paper-v1")||"{}");for(let e of["curve","open","flexLeaf","translucency","exposure"])Number.isFinite(n[e])&&$n(e,Li(n[e],+(H(e).min||0),+(H(e).max||100)))}catch{}}function vp(){try{localStorage.setItem("sdvig-paper-v1",JSON.stringify(Object.fromEntries(["curve","open","flexLeaf","translucency","exposure"].map(n=>[n,gr(n)]))))}catch{}}var as={...cu.case},ti="case",vn=null;function yp(n,e=!0){ti=n;let t=cu[n];if(Ns("[data-closeup]","closeup",n),e&&!matchMedia("(prefers-reduced-motion: reduce)").matches){let i=Math.atan2(Math.sin(t.yaw-en),Math.cos(t.yaw-en));vn={ms:0,from:{...as,yaw:t.yaw-i,tilt:hn,panX:Vt,panY:Ht,zoom:st},to:{...t,panX:0,panY:0,zoom:t.zoom||1}}}else vn=null,as={...t},en=t.yaw,hn=t.tilt,st=t.zoom||1,Vt=Ht=0,H("zoom").textContent=Math.round(st*100)+"%";at=!0}var Ui=n=>cp()?je+n:Tu(yn,je,n),gr=n=>Number(H(n).value),jn=n=>gr(n)/100;function Mn(n,e=3100){clearTimeout(np),H("notice").textContent=n,H("notice").hidden=!1,np=setTimeout(()=>H("notice").hidden=!0,e)}function Rs(n){clearTimeout(ip),H("caption").textContent=n,ip=setTimeout(()=>H("caption").textContent="",6200)}function $n(n,e){let t=H(n);e!=null&&(t.value=e);let i=Number(t.getAttribute("min")||0),s=Number(t.getAttribute("max")||100);t.style.setProperty("--pct",100*(Number(t.value)-i)/Math.max(s-i,1)+"%");let r=t.previousElementSibling?.querySelector("output");r&&(r.textContent=t.value+"%")}function Ns(n,e,t){Gt(n).forEach(i=>{let s=i.dataset[e]===String(t);i.classList.toggle("on",s),i.setAttribute("aria-pressed",s)})}function xv(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function gu(n,e,t,i=1400){let s=xv(i,Math.round(i*1.4)),r=s.getContext("2d"),o=n.width/(e?2:1),a=n.height,l=Math.min(i/o,s.height/a);return r.fillStyle="white",r.fillRect(0,0,i,s.height),r.imageSmoothingQuality="high",r.drawImage(n,e&&t?o:0,0,o,a,(i-o*l)/2,(s.height-a*l)/2,o*l,a*l),s}function Mp(n,e){let t=new At(n.image);t.userData.page=e,t.colorSpace=zt,t.anisotropy=Math.min(8,lt.maxAnisotropy),t.needsUpdate=!0,n.map=t}function Ni(n){if(!It(n))return Promise.resolve();if(Qt.has(n))return Qt.get(n).load;let e=or,t=nn,i=yn,s={};return Qt.set(n,s),s.load=(async()=>{let r;if(t){let{ix:o,pair:a,right:l}=_r(i,n),{canvas:c}=await t.render(o,a?3024:2048,{previewOnly:!0});if(e!==or)return;r=gu(c,a,l),c.width=c.height=1}else{r=new Image,r.src=Is[n-1];try{await r.decode()}catch{r.src=Is[n-1]+"&retry=1",await r.decode()}}if(!(e!==or||Qt.get(n)!==s))return s.image=r,lt&&Mp(s,n),s})().catch(r=>{throw Qt.get(n)===s&&Qt.delete(n),r}),s.load}function Sp(n){Qt.get(n)?.map?.dispose(),Qt.delete(n)}function _v(){let n=yn?.rows?je:un(je);for(let e of Qt.keys())e!==1&&(e<n-3||e>n+4)&&Sp(e)}var lr=0;async function bp(){let n=un(je),e=++lr;for(let t of[n+2,n+3,n-1,n-2].map(tn)){if(e!==lr||ft||$e)return;try{await Ni(t),e===lr&&!$e&&Ut()&&ni()}catch{}}}function fa(n){return Qt.get(n)?.map||null}function ni(){if(!lt)return;let n=un(je),e=$e,t=e?e.left:n,i=e?e.right:n+1,s=c=>fa(tn(c)),r=ca(tn(t)),o=ca(tn(i)),a=ca(tn(e?.from)),l=c=>Li((un(c)-(yn===!0?1:0))/(yn?.slots?.length||2*Math.ceil(Lt/2)),0,1);lt.update({cover:fa(1),binding:Ae==="spine"||On(),left:s(t),right:s(i),front:s(e?.front),back:s(e?.back),leftUnder:s(t-2),rightUnder:s(i+2),leftBack:s(t-1),rightBack:s(i+1),direction:e?.dir,turn:e?e.pos:null,turnFold:a.amount,turnUpper:a.upper,foldL:r.amount,foldR:o.amount,upperL:r.upper,upperR:o.upper,grip:e?.grip,translucency:jn("translucency"),open:jn("open"),curve:jn("curve"),flexLeaf:jn("flexLeaf"),fraction:e?xc(l(je),l(e.target),e.progress):l(je)}),at=!0}function vv(n){let e=H("toc");if(e.replaceChildren(),e.hidden=!!nn||!n.includes(2),e.hidden)return;let t=n.length;for(let[i,[s,r]]of vo.slice(2).entries()){let o=document.createElement("a"),[a,l,c]=i<4?[72,51,0]:i<11?[137,149,4]:i<18?[197,310,11]:[59,479,18],h=l+(i-c)*21.6,u=r+" \xB7 "+s;o.href=Cc({mode:"read",page:s,one:os}),o.title=u,o.setAttribute("aria-label",u),o.draggable=!1,o.style.left=100*(n.indexOf(2)+a/432)/t+"%",o.style.top=100*h/605+"%",o.style.width=100*(408-a)/(432*t)+"%",o.style.height=100*21.5/605+"%",o.onclick=f=>{if(o.moved){o.moved=!1,f.preventDefault();return}f.ctrlKey||f.metaKey||f.altKey||f.shiftKey||(f.preventDefault(),hs({mode:"read",page:s,one:os}))},e.append(o)}}Xe("contents",()=>hs({mode:"read",page:2,one:!0}));function yv(){let n=H("flat").firstElementChild;n.replaceChildren();let e=di(je).filter(It),t=e.length===1;H("flat").classList.toggle("one",t),vv(e);for(let i of e){let s=Qt.get(i)?.image;if(!s){n.appendChild(document.createElement("span"));continue}s.tagName==="IMG"&&(s.alt="\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 "+i),s.style.width=t?"100%":"50%",s.style.height="100%",s.style.display="block",n.appendChild(s)}at=!0}function wp(){if(Ut()){let n=Ae==="orbit"&&(Ge||mr())?{...Fn,...ln,desk:ur||Se,anchor:ur?.selected,hd:fa,...Ge?.frame,page:tn(un(je))||je-1,flex:jn("flexLeaf"),hinge:.47*jn("open")}:null;lt.render({yaw:en,tilt:hn,zoom:st,panX:Vt,panY:Ht,wind:Nn,open:jn("open"),orbit:Ae==="orbit",spine:Ae==="spine"||On(),view:as,show:n});return}if(Ae==="read"){let n=H("flat").firstElementChild,e=di(je).filter(It).length===1?5/7:10/7,t=document.body.classList.contains("clean"),i=Math.max(120,Math.min(innerHeight-(t?18:innerWidth<=860&&innerHeight>590?253:innerHeight<590?132:177),(innerWidth-22)/e));n.style.width=i*e+"px",n.style.height=i+"px",n.style.transform="translate("+Vt+"px,"+Ht+"px) scale("+st+")";let s=H("toc");s.hidden||(s.style.width=n.style.width,s.style.height=n.style.height,s.style.transform="translate(-50%,-50%) "+n.style.transform)}else H("shot").style.transform="translate("+Vt+"px,"+Ht+"px) scale("+st+")"}function xa(){return tn(un(je)+(Ps[0]==="R"?1:0))}function fo(){let n=xa(),e=ca(n);$n("fold",e.upper===(Ps[1]==="T")?Math.round(e.amount*100):0),H("fold").disabled=!It(n),Ns("[data-corner]","corner",Ps)}function xu(){let n=di(je).filter(It);H("number").innerHTML=n.join(" \u2013 ")+"<small>/ "+Lt+"</small>",H("prev").disabled=!It(Ui(-1)),H("next").disabled=!It(Ui(1)),H("play").disabled=H("prev").disabled&&H("next").disabled,H("scrub").max=Lt,H("goto").max=Lt,$n("scrub",je),H("layout").hidden=Ae!=="read",H("physical").hidden=!Ut(),H("original").hidden=!nn,H("contents").hidden=!!nn,H("zoom").textContent=Math.round(100*st)+"%",Ns("[data-view]","view",os?"one":"pair"),It(xa())||(Ps=It(tn(un(je)))?"LB":"RB"),fo()}function po(){$e=null,_c=0,_v(),xu(),Ae==="read"?yv():Ut()&&(ni(),fa(1)||Ni(1).then(ni).catch(()=>Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443"))),at=!0,Ae!=="shot"&&bp(),Mt(ua)}function zn(n){ua=n,_c=0,H("play").innerHTML=ma(n?"pause":"play"),H("play").title=n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437",H("play").setAttribute("aria-label",H("play").title)}function mo(){for(let[n,e]of[["topView",bi],["rotateView",Kn]])H(n).classList.toggle("on",e),H(n).setAttribute("aria-pressed",e)}function _a(){if(wi()){ao();return}if(vn=null,Kn=!1,mo(),Ae==="spine"){yp(ti,!1);return}if(Ae==="orbit"){pr(Ds);return}Vt=Ht=0,st=1;let n=eo[Ke]||eo[1];hn=bi?0:n.tilt,en=bi?0:n.yaw,H("zoom").textContent="100%",ns=!0,at=!0}function Tp(){if(Ae!=="studio"||ft||$e)return;let n={yaw:en,tilt:hn,panX:Vt,panY:Ht,zoom:st};if(bi=!bi,_a(),!matchMedia("(prefers-reduced-motion: reduce)").matches){let e=en-n.yaw;n.yaw=en-Math.atan2(Math.sin(e),Math.cos(e)),vn={ms:0,duration:460,from:n,to:{yaw:en,tilt:hn,panX:Vt,panY:Ht,zoom:st}}}Mt()}function Tc(){ss("studio",!1,ti==="top")}function Ec(){vn&&((Ae==="studio"||Ae==="orbit"||Ae==="spine"&&ti==="top")&&((Ae==="spine"||On())&&(as={...vn.to}),{yaw:en,tilt:hn,panX:Vt,panY:Ht,zoom:st}=vn.to,H("zoom").textContent=Math.round(st*100)+"%",wp()),vn=null)}function ls(n,e=innerWidth/2,t=innerHeight/2){if(wi()){hp(ln.zoom*n/st,e,t);return}if(vn){let r=n/st;Ec(),n=st*r}Ae==="orbit"&&fr(!1);let i=Li(n,.55,Ae==="orbit"||Ae==="spine"?12:6),s=i/st;Vt=Vt*s+(e-innerWidth/2)*(1-s),Ht=Ht*s+(t-innerHeight/2)*(1-s),i<=1&&(Vt=0,Ht=0),st=i,H("zoom").textContent=Math.round(100*st)+"%",at=!0}function Us(n,e=!0){let t=Ae==="shot"?su.length:8;Ke=(n+t)%t;let i=eo[Ke]||{name:Ae!=="shot"?jf[Ke-4]:Ke===4?"\u0428\u043E\u0432":Ke===5?"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442":"\u041B\u0451\u043D \xB7 \u043E\u0431\u043E\u0440\u043E\u0442"};H("lit").textContent=i.name,Ns("[data-set]","set",Ke),H("rigs").classList.toggle("on",Ke>=4),document.body.classList.toggle("galleryLight",Ae!=="shot"&&Ke===4),Gt("[data-light]").forEach((s,r)=>{s.classList.toggle("here",+s.dataset.light===Ke),s.setAttribute("aria-pressed",+s.dataset.light===Ke),s.setAttribute("aria-label",s.title)}),lt?.light(Ae==="shot"&&Ke>=4?1:Ke,jn("exposure")),Ae==="shot"&&(H("shot").src=su[Ke],H("snap").querySelector("p").textContent=Ke===4||Ke===5?"Blender Cycles \xB7 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A":"Blender Cycles \xB7 "+(Ke===3||Ke===6?"116\u2013117":Ke===0?"114\u2013117":"114\u2013115")+" \xB7 \u0421\u0434\u0432\u0438\u0433",H("snap").querySelector("h2").textContent="0"+(Ke+1)+"  /  "+i.name),e&&_a(),at=!0}function Ep(n,e=!1){let t=un(je),i=un(n),s=Math.min(t,i),r=Math.max(t,i),o=i>t?1:-1;return Zt.play("lift",o*.53),{front:s+1,back:r,from:o===1?s+1:r,left:s,right:r+1,dir:o,pos:o===1?0:1,progress:0,start:0,finish:1,target:n,ms:0,duration:1080,grip:.18,held:e}}function Ap(n,e){n.progress<.43&&e>=.43&&Zt.play("brush",-n.dir*.21),n.progress=e,n.pos=n.dir>0?e:1-e,ni()}var Cp=n=>di(n).every(e=>!It(e)||!!fa(e));function _u(n){n.pending=!1,!(ft||!It(n.target)||!Cp(n.target)||matchMedia("(prefers-reduced-motion: reduce)").matches)&&($e||($e=Ep(n.target,!0),$e.grip=n.hit.v),$e.held&&Ap($e,Lu(n.distance,n.span)))}async function oo(n,e=!0,t=!1){if(Ae==="shot"||!It(n)||$e||ft||mr())return;On()&&pr("spread");let i=un(je),s=un(n),r=s>i?1:-1,o=++ui;ft=!0,lr++;try{let a=new Set([tn(s),tn(s+1),...di(je)]);for(let l of[s,s+1])if(ca(tn(l)).amount)for(let c of[1,2])a.add(tn(l+(l===s?-c:c)));for(let l of a)if(await Ni(l),o!==ui)return;e&&Ut()&&Math.abs(s-i)===2&&!matchMedia("(prefers-reduced-motion: reduce)").matches?($e=Ep(n),t&&($e.duration=168),ni()):(je=n,po())}catch(a){o===ui&&(console.error(a),Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 "+n),zn(!1),xu())}finally{o===ui&&(ft=!1,$e||bp())}}function Si(n,e=!0){if(!Rn){if(Se.active){ho(Se.selected+n);return}if(et.goal==="closed"){Ti();return}if(wi()){du(n);return}if(!et.finale){if(Ae==="shot"){Us(Ke+n),Mt();return}if(Ae==="spine"){Tc();return}if(On()){pr("spread"),Mt();return}e&&zn(!1),It(Ui(n))?oo(Ui(n)):e||zn(!1)}}}function ss(n,e=!1,t=!1){bc(),!e&&(n==="shot"||Ae==="shot")&&Ke>=4&&n!==Ae&&(Ke=1),n==="orbit"&&!e&&(Ds="spread"),cn=null,ei.clear(),Jn=null,vn=null,!lt&&n==="spine"&&(n="shot",Ke=4),!lt&&(n==="studio"||n==="orbit")&&(n="read"),!e&&lt&&n==="shot"&&Ae==="spine"&&(Ke=ti==="seam"?4:5),!e&&n==="shot"&&Ke===1&&je>=116&&je<118&&!nn&&(Ke=6),$e&&(!$e.held&&$e.finish!==0&&(je=$e.target),$e=null),ft&&(ui++,ft=!1),Ae=n,bi=n==="studio"&&t,Kn=!1,Sn.style.cursor="",document.body.dataset.mode=n,n!=="read"&&(H("toc").hidden=!0),Gt("#modes a").forEach(i=>i.classList.toggle("on",i.dataset.mode===n)),H("stage").hidden=!Ut(),H("flat").hidden=n!=="read",H("shot").hidden=H("snap").hidden=n!=="shot",n==="shot"?(zn(!1),In("tweak"),Rs("\u0421\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u0435 \u0440\u0435\u043D\u0434\u0435\u0440\u044B \xB7 \u043C\u0435\u043D\u044F\u0439 \u0441\u0432\u0435\u0442 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u0441\u043B\u0435\u0432\u0430")):n==="spine"?(zn(!1),In("tweak"),Rs("\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043A\u043E\u0440\u0435\u0448\u043E\u043A \xB7 \u0432\u044B\u0431\u0435\u0440\u0438 \xAB\u0428\u043E\u0432\xBB \u0438\u043B\u0438 \u043F\u043E\u0432\u0435\u0440\u043D\u0438 \u043A\u043D\u0438\u0433\u0443 \u043C\u044B\u0448\u044C\u044E")):Rs(n==="orbit"?"\u0420\u0430\u0437\u043B\u0451\u0442 \xB7 X     /     \u0424\u0438\u043D\u0430\u043B \xB7 C     /     \u0421\u043A\u0440\u044B\u0442\u044C \u043C\u0435\u043D\u044E \xB7 H":n==="read"?"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u043A\u043B\u0438\u043A \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \xB7 \u0442\u044F\u043D\u0438, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0432\u0438\u043D\u0443\u0442\u044C":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D \xB7 \u0442\u044F\u043D\u0438 \u0443\u0433\u043E\u043B\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438"),Us(Ke),po(),n==="orbit"&&!nn&&hu()}function pa(n){ar=null;let e=xa();It(e)&&(n>0?so.set(e,{amount:Li(n,0,1),upper:Ps[1]==="T"}):so.delete(e),fo(),ni())}function Mc(n){Rn=n,H("freeze").hidden=!n}var rp=0;function Rp(n){let e=n-rp,t=Math.min(66,e);if(rp=n,!Bn&&!Rn&&H("thumbs").hidden&&!document.hidden){if(Ut()&&!Ge?.paused&&lt?.step(t)&&(at=!0),Ge?!Ge.loading&&!Ge.paused&&ga(Ge.t+Math.min(500,e)/1e3,!0):Ae==="orbit"&&mv(t),Ut()&&!Ge){if(to&&!$e&&!ft&&!mr()){let i=Math.sign(to);It(Ui(i))?(to-=i,oo(Ui(i),!0,!0)):to=0}if(ar){let i=ar;if(i.p!==xa()||$e)ar=null;else{i.ms+=t;let s=Math.min(1,i.ms/580);pa(xc(i.from,i.to,1-(1-s)**3)),s<1&&(ar=i)}}if(Nn[0]+Nn[1]>1e-4){Nn[2]+=t*.016;for(let i=0;i<2;i++)Nn[i]*=Math.exp(-t/163);Nn[0]+Nn[1]<=1e-4&&Nn.fill(0),at=!0}if($e&&!Ls){let i=$e.dir>0?1:0;Nn[i]=Math.max(Nn[i],.074*Math.sin(Math.PI*$e.progress)**2)}}if(cn?.pending&&_u(cn),vn){let i=vn;i.ms+=t;let s=Li(i.ms/(i.duration||660),0,1),r=s*s*(3-2*s),o=Ae==="spine"||On()?as:{};for(let a of Object.keys(i.to))o[a]=xc(i.from[a],i.to[a],r);({yaw:en,tilt:hn,panX:Vt,panY:Ht,zoom:st}=o),H("zoom").textContent=Math.round(100*st)+"%",at=!0,s===1&&(vn=null)}if($e){let i=$e;if(!i.held){i.ms+=t;let s=Li(i.ms/i.duration,0,1);if(s>=1){i.finish&&(je=i.target);let r=i.dir*(i.finish?-1:1);Ls||(Nn[r>0?1:0]=i.duration<200?.126:.068),Zt.play("land",r*.51,i.duration<200?.7:1),po()}else Ap(i,xc(i.start,i.finish,.5-.5*Math.cos(s*Math.PI)))}}else ua&&!ft&&(_c+=t)>=gr("interval")*1e3&&(_c=0,Si(1,!1));if(Ae==="orbit"&&ns&&ra&&!$e?.held){let i=(ra.ms+=t)*22e-5;en=ra.yaw+.37*Math.sin(i)+.5*i,hn=ra.tilt+i,at=!0}}if(at&&!Bn&&H("thumbs").hidden){at=!1;try{wp()}catch(i){console.error(i),Ut()&&vu()}}requestAnimationFrame(Rp)}function vu(){lt=null,ha=!0,Gt("#modes [data-mode=studio],#modes [data-mode=orbit]").forEach(n=>n.setAttribute("aria-disabled","true")),Ke=1,ss("shot"),Mn("\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u0421\u0435\u043C\u044C \u0440\u0430\u043A\u0443\u0440\u0441\u043E\u0432 \u0435\u0441\u0442\u044C \u0432 \xAB\u041A\u0430\u0434\u0440\u0430\u0445\xBB, \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0432 \xAB\u0427\u0442\u0435\u043D\u0438\u0438\xBB.",8e3)}var cr={tweak:"gear",handpanel:"gesture",help:"info",import:null};function In(n){let e=H(n);e.hidden||(e.hidden=!0,cr[n]&&H(cr[n]).classList.remove("on"),n==="handpanel"&&(la=!1,rs.stop(),Mc(!1),io(!1)),n==="import"&&is&&(is.close().catch(()=>{}),is=null,vc=null))}function Ac(n,e=H(n).hidden){if(Object.keys(cr).forEach(t=>{t!==n&&t!=="handpanel"&&In(t)}),!e){In(n);return}H(n).hidden=!1,cr[n]&&H(cr[n]).classList.add("on"),H("panels").scrollTop=n==="handpanel"?H("panels").scrollHeight:0}Gt(".close").forEach(n=>n.onclick=()=>In(n.closest("section").id));Xe("gesture",()=>Ac("handpanel"));Xe("gear",()=>Ac("tweak"));Xe("info",()=>Ac("help"));Gt("[data-closeup]").forEach(n=>n.onclick=()=>{yp(n.dataset.closeup),Mt()});Gt("[data-detail]").forEach(n=>n.querySelector("i").style.backgroundImage="url("+su[n.dataset.light].replace("still-","mini-").replace(".jpg",".webp")+")");Xe("openbook",Tc);Gt("[data-flight]").forEach(n=>n.onclick=()=>{ft||$e||(zn(!1),pr(n.dataset.flight,!0),Mt())});Xe("circle",()=>{Ec(),fr(!ns)});Xe("topView",Tp);Xe("rotateView",()=>{Ae==="orbit"&&fr(!1),Kn=!Kn,mo(),Sn.style.cursor=Kn?"grab":"",Rs(Kn?"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E \xB7 \u043D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043B\u0438\u0441\u0442\u0430\u043D\u0438\u044F":"\u041B\u0438\u0441\u0442\u0430\u0439 \u043F\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \xB7 \u0432\u0440\u0430\u0449\u0430\u0439 \u0437\u0430 \u0444\u043E\u043D")});Gt("#modes a").forEach(n=>n.onclick=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();let t=n.dataset.mode;if(t==="plan"){va();return}t===Ae&&!Bn||(!lt&&["studio","orbit","spine"].includes(t)||ft||Bn||Ae==="shot"?hs({mode:t,page:je,one:os,look:(t==="shot"||Ae==="shot")&&Ke>=4?1:Ke,focus:ti}):ss(t,!1,Ae==="spine"&&ti==="top"))});Gt("[data-light]").forEach(n=>n.onclick=()=>{uo(!1),Us(+n.dataset.light,Ae!=="spine"&&Ae!=="orbit"),Mt()});Gt("[data-corner]").forEach(n=>{n.title={LT:"\u0421\u043B\u0435\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",LB:"\u0421\u043B\u0435\u0432\u0430 \u0441\u043D\u0438\u0437\u0443",RT:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u0432\u0435\u0440\u0445\u0443",RB:"\u0421\u043F\u0440\u0430\u0432\u0430 \u0441\u043D\u0438\u0437\u0443"}[n.dataset.corner],n.onclick=()=>{Ps=n.dataset.corner,fo()}});Gt("[data-view]").forEach(n=>n.onclick=()=>{os=n.dataset.view==="one",_a(),po()});Gt("[data-format]").forEach(n=>n.onclick=()=>{Mi=n.dataset.format,Ns("[data-format]","format",Mi)});for(let n of["open","curve","flexLeaf","translucency","exposure","fold","interval"])$n(n),H(n).oninput=()=>{$n(n),n!=="interval"&&n!=="fold"&&vp(),n==="fold"?pa(jn(n)):n==="exposure"?Us(Ke,!1):n==="interval"?H("seconds").textContent=gr(n)+" \u0441":ni()};Xe("unfold",()=>{so.delete(tn(un(je))),so.delete(tn(un(je)+1)),fo(),ni()});Xe("reset",()=>{$n("open",0),$n("curve",19),$n("flexLeaf",72),$n("translucency",38),$n("exposure",100),vp(),Us(Ke),ni()});Xe("zoom",()=>{_a()});Xe("plus",()=>ls(st*1.24));Xe("minus",()=>ls(st/1.24));Xe("prev",()=>Si(-1));Xe("next",()=>Si(1));Xe("play",()=>{Rn&&rs.resume(),zn(!ua),ua&&!It(Ui(1))&&oo(1,!1)});function cs(){document.body.classList.toggle("clean"),at=!0}Xe("hide",cs);Xe("restore",cs);Xe("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():cs()}catch{cs()}});H("scrub").oninput=()=>{$n("scrub"),H("number").textContent=gr("scrub")+" / "+Lt};H("scrub").onchange=()=>{if(zn(!1),$e||ft){xu();return}oo(gr("scrub"),!1)};var Bn=!1,gc=0,aa=!1,Sc=null,yu=!1;function Mu(){return fi.active()?{mode:"plan",page:fi.page,individual:fi.individual}:{mode:Ae,page:Se.active?wc()||Se.selected:je,look:Ke,one:os,angle:Ge?"show":Qn||(Se.active?Se.lit?"glass":"table":et.goal==="out"?et.target:Ds),focus:ti,top:bi}}function Cc(n){return Sa(n,Lt,yn)}function au(){for(let n of Gt("#modes a")){let e=n.dataset.mode,t=e==="plan"?{mode:e,page:je}:{mode:e,page:je,top:bi||Ae==="spine"&&ti==="top",look:Ke>3&&e==="shot"!=(Ae==="shot")?1:Ke,one:os,focus:ti};n.href=Cc(t),Ae===e?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")}for(let n of Gt(".share"))n.hidden=!!nn}function Mt(n=!1){if(!aa||Bn||(au(),nn))return;let e=Mu(),t=Cc(e),i=e.mode==="plan"||e.mode==="spine"?"":e.mode==="shot"?" \xB7 "+(Ke+1):" \xB7 "+di(e.page).filter(It).join("\u2013");document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+Pc[e.mode]+i,t!==location.hash&&(n?history.replaceState({sdvig:!0},"",t):history.pushState({sdvig:!0},"",t))}function Rc(){fi.hide(),yu=!1}function Ip(){if(fi.active()){if(yu&&!nn){history.back();return}Rc(),Sc?(Sc=null,Mt(!0)):hs({mode:"read",page:fi.page,one:lu(),look:1},!0)}}function va(n=!1,e=!1,t=je,i=!1,s=!0){fi.active()||(Sc=e?null:Mu()),bu(),$e&&($e=null,ni()),zn(!1),ft&&(ui++,ft=!1),Object.keys(cr).forEach(In),document.body.classList.contains("clean")&&cs(),fi.show({pages:Is,sourceLayer:_r,total:Lt,pdf:nn,split:yn,page:t,individual:i,center:s},n),e||(yu=!nn,Mt())}var fi=Fu({pages:Is,fit:gu,close:Ip,changed:()=>Mt(!0),open:n=>hs(n)});Xe("gallerybtn",()=>va());Xe("number",()=>va(!0));async function Mv(){if(nn)return;let n=new URL(location.href);n.hash=Cc(Mu());try{await navigator.clipboard.writeText(n.href),Mn("\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430",1750)}catch{H("address").value=n.href,H("linkSheet").showModal(),H("address").select()}}Gt(".share").forEach(n=>n.onclick=Mv);Xe("closeLink",()=>H("linkSheet").close());var iu,ha=!1;async function Sv(){lt||ha||(iu||(iu=(async()=>{try{lt=Qf(H("stage"),await fv(),()=>{at=!0});for(let[n,e]of Qt)e.image&&!e.map&&Mp(e,n);H("stage").firstElementChild.addEventListener("webglcontextlost",n=>{n.preventDefault(),ha=!0,vu()})}catch(n){console.warn(n),ha=!0}})()),await iu)}async function hs(n,e=!1,t=!1){bc();let i=++gc,s=n.mode==="plan"?0:n.page||1;if(Bn=!0,zn(!1),ui++,lr++,ft=!1,$e=null,vn=null,cn=null,ei.clear(),Jn=null,H("movie").open&&H("movie").close(),H("linkSheet").open&&H("linkSheet").close(),In("tweak"),In("help"),n.mode==="plan"){va(!1,t,n.page,n.individual,n.page>1),aa=!0,Bn=!1,H("loading").hidden=!0,t?(au(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 \u0424\u043B\u044D\u0442\u043F\u043B\u0430\u043D"):Mt(e);return}let r=["spine","studio","orbit"].includes(n.mode);r&&!lt&&!ha&&!fi.active()&&(H("loading").hidden=!1),ft=!0;try{let o=[];if(r&&o.push(Sv().then(()=>lt?.ready(n.look??Ke))),n.mode!=="shot"){let a=ya(s,Lt,yn);for(let l of a)o.push(Ni(l));r&&o.push(Ni(1))}if(await Promise.all(o),i!==gc)return;Rc(),Sc=null,je=s,n.one!==void 0&&(os=n.one),n.focus&&(ti=n.focus),n.mode==="orbit"&&(Ds=Dn.includes(n.angle)||Wf(n.angle)?"spread":n.angle||"spread"),Ke=n.look??(Ke>3?1:Ke),ft=!1,r&&!lt?!aa&&n.mode==="studio"&&!location.hash?vu():(ss(n.mode==="spine"?"shot":"read"),Mn("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u041C\u043E\u0436\u043D\u043E \u0447\u0438\u0442\u0430\u0442\u044C \u0438 \u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0430\u0434\u0440\u044B.")):(ss(n.mode,!0,n.top),n.mode==="orbit"&&(Dn.includes(n.angle)||fc(n.angle))&&lo(n.angle),n.mode==="orbit"&&n.angle==="show"&&xp())}catch(o){if(i!==gc)return;ft=!1,console.error(o),(!aa||!lt&&Ut())&&ss("shot"),Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}finally{i===gc&&(aa=!0,Bn=!1,ft=!1,H("loading").hidden=!0,t?(au(),document.title="\u0421\u0434\u0432\u0438\u0433 \xB7 "+Pc[Ae]+(["read","studio","orbit"].includes(Ae)?" \xB7 "+di(je).filter(It).join("\u2013"):"")):Mt(e))}}function Pp(){let n=Pu(location.hash,Is.length,lu());if(nn){let e=location.hash;Rc(),Bn=!0,Su(null,!1).then(()=>{Bn=!1,!nn&&location.hash===e&&hs(n,!0,!0)});return}hs(n,!0,!0)}window.addEventListener("hashchange",Pp);async function Dp(n){if(!n)return;if(!/\.pdf$/i.test(n.name)&&n.type!=="application/pdf"){Mn("\u0412\u044B\u0431\u0435\u0440\u0438 PDF-\u0444\u0430\u0439\u043B");return}zn(!1),fi.active()&&(Rc(),!lt&&Ut()&&ss("read"),Mt(!0)),In("import");let e=++nu,t;try{Mn("\u0427\u0438\u0442\u0430\u044E PDF\u2026",3e4),window.PDFEngine||await op("viewer/pdf_engine.js"),t=await window.PDFEngine.open(new Uint8Array(await n.arrayBuffer()));let i=await wu(t,()=>e===nu);if(!i||e!==nu){await t.close();return}H("notice").hidden=!0,is&&is.close().catch(()=>{}),vc=i,Mi=i.format,H("asSheets").hidden=Mi!=="rows",H("pdfmode").classList.toggle("mixedRows",Mi==="rows"),H("sheetHint").hidden=Mi!=="rows",H("titleHint").hidden=Mi==="rows",Ns("[data-format]","format",Mi),lp=n.name,H("filedesc").textContent=n.name+" \xB7 "+t.count+" \u043B. PDF",is=t,Ac("import",!0)}catch(i){console.error(i),t&&t.close().catch(()=>{}),Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0444\u0430\u0439\u043B. \u041F\u0440\u043E\u0432\u0435\u0440\u044C, \u0447\u0442\u043E PDF \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0431\u0435\u0437 \u043F\u0430\u0440\u043E\u043B\u044F.")}}async function Su(n,e){bc(!0);let t={source:nn,split:yn,total:Lt,page:je,store:new Map(Qt),mode:Ae},i=++or;ui++,lr++,ft=!0,$e=null,zn(!1),nn=n,yn=e,Lt=n?e?.total??(e==="mixed"?n.count*2-1:n.count*(e?2:1)):Is.length,je=n?1:114,Qt.clear(),H("loading").hidden=!1;try{for(let s of new Set([1,tn(un(je)),tn(un(je)+1)]))await Ni(s);if(i!==or)return;t.store.forEach(s=>s.map?.dispose()),t.source?.close().catch(()=>{}),so.clear(),ft=!1,(Ae==="shot"||!lt&&Ut())&&(Ae=lt?"studio":"read"),ss(Ae),Mn((n?lp:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u044B\u0439 \u0434\u0438\u0437\u0430\u0439\u043D")+" \xB7 "+Lt+" \u0441\u0442\u0440.")}catch(s){if(console.error(s),i!==or)return;or++,nn=t.source,yn=t.split,Lt=t.total,je=t.page,n?.close().catch(()=>{}),Qt.forEach(r=>r.map?.dispose()),Qt.clear(),t.store.forEach((r,o)=>{r.image&&Qt.set(o,r)}),ft=!1,po(),Mn("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442. \u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.")}finally{H("loading").hidden=!0}}Xe("pdf",()=>H("file").click());Xe("sourcebtn",()=>H("file").click());Xe("original",()=>{In("tweak"),Su(null,!1)});H("file").onchange=n=>{Dp(n.target.files[0]),n.target.value=""};Xe("applyPDF",()=>{if(is){let n=is,e=Mi==="rows"?vc:Mi==="mixed"?"mixed":Mi==="spread";is=null,vc=null,In("import"),Su(n,e)}});window.addEventListener("dragover",n=>n.preventDefault());window.addEventListener("drop",n=>{n.preventDefault(),ft||Dp(n.dataTransfer.files[0])});function io(n){H("cam").hidden=!n,H("startcam").textContent=n?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443"}var rs=window.SdvigHands.create({video:H("video"),canvas:H("pose"),landmarks(n,e,t){if(lt?.hands(n),at=!0,n.length!==1||Ge||!oa()||!Ut()||Rn)return Zn&&da(),Se.active&&(Se.hover=0),!!Ge;let i=n[0],s=pc(i,t),r=s.x*innerWidth,o=s.y*innerHeight;if(Se.active){if(Zn)return s.pinch>.57?(Zn.closed&&ro(),da(),!0):(!Se.close&&s.size>Zn.size*1.36&&ro(Zn.p),Se.close||pp(Zn,r,o),!0);if(Se.hover=lt.leafAt(r,o)?.page||0,s.pinch<.3){if(Se.close)return Zn={p:Se.close,size:s.size,closed:!0},!0;let a=fp(r,o);return a&&(Zn={...a,size:s.size}),!0}return!1}if(!mr()&&!On()&&Ae!=="spine"&&!Ls){let a=lt.hit((1-i[8].x)*innerWidth,i[8].y*innerHeight);a&&(Nn[a.side>0?1:0]=.085*a.u)}return!1},next:()=>sp(1),prev:()=>sp(-1),spread:n=>{oa()&&(n?lo():Ti())},finish:()=>{oa()&&et.goal!=="closed"&&Ti(!0)},zoom:n=>{oa()&&!Rn&&!et.finale&&ls(st*n)},paused:Mc,status:(n,e)=>{H("handstatus").textContent=n||"\u041A\u0430\u043C\u0435\u0440\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430",(e==="off"||e==="error")&&(io(!1),Mc(!1),document.body.classList.remove("camera-live")),(e==="ready"||e==="tracking")&&(io(!0),rs.active&&document.body.classList.add("camera-live"))}}),la=!1;Xe("startcam",async()=>{if(la||rs.active){rs.stop(),la=!1,io(!1),Mc(!1);return}la=!0,H("startcam").textContent="\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C";try{let n=await rs.start();io(n),n&&document.body.classList.add("camera-live")}catch(n){console.error(n),io(!1),H("handstatus").textContent="\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."}finally{la=!1}});Xe("freeze",()=>rs.resume());Xe("stopmini",()=>In("handpanel"));Xe("rehearse",async()=>{Ae!=="orbit"&&await hs({mode:"orbit",page:je,look:Ke>3?1:Ke}),Ae==="orbit"&&!document.body.classList.contains("clean")&&cs()});var Sn=H("touch"),ei=new Map,bv=Nu(),cn=null,Jn=null,no=0;function Lp(){let[n,e]=Array.from(ei.values());return{d:Math.hypot(n.x-e.x,n.y-e.y),x:(n.x+e.x)/2,y:(n.y+e.y)/2}}function bu(){Se.held&&da(),$e?.held&&($e=null,ni()),cn?.link&&(cn.link.moved=!0),cn=null,Jn=null,ei.clear(),Sn.style.cursor=""}function wv(n,e,t){let i=e-n.x,s=t-n.y;return n.hit?Dc(i,s,n.hit.axis):{across:i,down:s}}Sn.oncontextmenu=n=>n.preventDefault();Sn.onpointerdown=n=>{if(Ge)return;if(et.finale){et.goal==="closed"&&Ti();return}if(Rn||ft||Bn||$e&&!$e.held)return;let e=n.clientX,t=n.clientY;Ec();let i=n.target?.closest?.("#toc a");if(i&&(i.moved=!1),(i||Sn).setPointerCapture(n.pointerId),ei.set(n.pointerId,{x:e,y:t}),ei.size===2){Se.held&&da(),$e?.held&&($e=null,ni()),cn?.link&&(cn.link.moved=!0),Jn=Lp(),cn=null,no=0;return}if(ei.size!==1)return;let s=Ae==="spine"&&ti==="top"||On(),r=Ut()&&!wi()&&(Ae!=="spine"||s)?lt.hit(e,t,s,n.pointerType==="touch"?14:7):null,o=n.button===2||n.shiftKey||n.button===1,a=Ut()&&(n.altKey||Kn),l="orbit";o||!Ut()?l="pan":!a&&r?l=s?On()?"orbit":"cover":"paper":!a&&st>=1.55&&Ae!=="orbit"&&(l="pan"),Ae==="orbit"&&fr(!1);let c=performance.now();cn={id:n.pointerId,link:i,x:e,y:t,lastX:e,lastY:t,pan:o,sample:c,distance:0,speed:0,threshold:n.pointerType==="touch"?7:4,type:l,hit:r,moved:!1},Se.active&&!o&&(cn.leaf=fp(e,t)),(l==="paper"||l==="cover")&&zn(!1)};function Up(n){if(Rn||Ge)return;let e=n.clientX,t=n.clientY;if(!ei.has(n.pointerId)){if(Se.active&&!Se.close&&!Zn){Se.hover=lt.leafAt(e,t)?.page||0,Sn.style.cursor=Se.hover?"pointer":"grab",at=!0;return}if(Ut()&&!$e&&n.pointerType==="mouse"){let l=Ae==="spine"&&ti==="top"||On(),c=!mr()&&!Kn&&!n.altKey&&(Ae!=="spine"||l)?lt.hit(e,t,l):null;Sn.style.cursor=n.shiftKey?"move":c?!l&&yo(c)?c.side*(c.v-.5)>0?"nesw-resize":"nwse-resize":l||c.u>.75?"pointer":"ew-resize":"grab"}return}if(ei.set(n.pointerId,{x:e,y:t}),ei.size===2&&Jn){let l=Lp();ls(st*l.d/Math.max(1,Jn.d),l.x,l.y),wi()?(ln.panX+=l.x-Jn.x,ln.panY+=l.y-Jn.y):(Vt+=l.x-Jn.x,Ht+=l.y-Jn.y),Jn=l,at=!0;return}let i=cn;if(!i||n.pointerId!==i.id)return;let s=e-i.x,r=t-i.y;if(!i.moved&&Math.hypot(s,r)<i.threshold)return;let{across:o,down:a}=wv(i,e,t);if(i.moved||(no=0,i.type==="paper"?(i.type=Du(i.hit,s,r),i.type==="fold"?(Zt.play("fold",i.hit.side*.7),Ps=(i.hit.side<0?"L":"R")+(i.hit.v>.5?"T":"B"),fo(),i.start=jn("fold")):i.type==="flip"&&(i.dir=o<0?1:-1,i.span=Math.max(100,Math.min(i.hit.axis.span,innerWidth*1.2)),i.target=Ui(i.dir),It(i.target)&&!Cp(i.target)&&Promise.all(di(i.target).filter(It).map(Ni)).then(()=>{cn===i&&!ft&&_u(i)}).catch(()=>{}))):i.type==="orbit"&&bi&&(bi=!1,mo(),Mt(!0))),i.moved=!0,i.link&&(i.link.moved=!0),wi())i.leaf?pp(i.leaf,e,t):i.pan||Se.active?(ln.panX+=e-i.lastX,ln.panY+=t-i.lastY):(ln.ry+=(e-i.lastX)*.004,ln.rx+=(t-i.lastY)*.004),at=!0;else if(i.type==="riffle")i.steps=Math.min(9,Math.floor(Math.abs(a)/21)),Ls||(Nn[i.hit.side>0?1:0]=.135);else if(i.type==="fold"){let l=-i.hit.side*o+(i.hit.v>.5?1:-1)*a;pa(i.start+l/Math.max(58,i.hit.axis.span*.245))}else if(i.type==="flip"){let l=performance.now(),c=-o*i.dir;if(c!==i.distance){let h=Math.max(8,l-i.sample);i.speed=(c-i.distance)/h,i.sample=l,i.distance=c}i.pending=!0,Sn.style.cursor="grabbing"}else if(i.type==="pan")(!i.hit||i.pan||st>1.01)&&(Vt+=e-i.lastX,Ht+=t-i.lastY,at=!0);else if(i.type==="orbit"){if(!Ls){let l=Math.min(.09,.0027*Math.hypot(e-i.lastX,t-i.lastY));Nn[e>i.lastX?0:1]=l}ns=!1,en-=(e-i.lastX)*.007,hn=Ae==="orbit"?hn+(t-i.lastY)*.006:Li(hn+(t-i.lastY)*.006,0,1.374),at=!0}i.lastX=e,i.lastY=t}Sn.onpointermove=Up;Sn.onpointerleave=()=>{Se.held||(Se.hover=0)};function Np(n,e=!1){if(!ei.has(n.pointerId))return;let t=cn;if(!e&&t&&t.id===n.pointerId&&(n.clientX!==t.lastX||n.clientY!==t.lastY)&&Up(n),ei.delete(n.pointerId),ei.size<2&&(Jn=null),!t||n.pointerId!==t.id)return;if(cn=null,Sn.style.cursor="",Se.active){if(e&&t.leaf){let a=Se.leaf(t.leaf.p);a.dx=t.leaf.ox,a.dy=t.leaf.oy}t.leaf&&da(),!t.moved&&!e&&!t.pan&&(Se.close||t.leaf)&&ro(t.leaf?.p);return}if(t.type==="riffle"){!e&&t.steps&&(to=t.steps*t.hit.side,Zt.play("brush",t.hit.side*.53));return}if(t.type==="fold"){let a=jn("fold"),l=e?t.start:a<.34?0:a*.82;Ls?pa(l):ar={p:xa(),from:a,to:l,ms:0};return}let i=n.clientX-t.x,s=n.clientY-t.y,r=Math.abs(i)>36&&Math.abs(i)>Math.abs(s)*1.3;if(t.type==="flip"){let a=performance.now()-t.sample<100?t.speed:0,l=!e&&!Rn&&It(t.target)&&Uu(t.distance,t.span,a);if(!e&&t.pending&&!Rn&&_u(t),$e?.held){let c=$e;if(e||Rn){$e=null,ni();return}c.held=!1,c.start=c.progress,c.finish=l?1:0,c.duration=135+Math.abs(c.finish-c.progress)*(l?465:370)}else l&&Si(t.dir);return}if(e||Rn)return;if(t.type==="cover"&&(!t.moved||r)){Tc();return}if(t.type==="paper"){if(yo(t.hit)){Zt.play("fold",t.hit.side*.65),Ps=(t.hit.side<0?"L":"R")+(t.hit.v>.5?"T":"B"),fo(),pa(jn("fold")>.4?0:.77);return}if(t.hit.u>.75){Si(t.hit.side);return}}if(!Ut()&&st<=1&&r){Vt=Ht=0,at=!0,Si(i<0?1:-1);return}if(t.moved||t.link)return;let o=performance.now();if(no&&o-no<340){no=0,wi()?ln.zoom>1.01?ao():hp(2.1,n.clientX,n.clientY):st>1.01?ls(1):ls(2.05,n.clientX,n.clientY);return}no=o,!Ut()&&st<=1&&(t.x<innerWidth*.18||t.x>innerWidth*.82)&&Si(t.x<innerWidth/2?-1:1)}Sn.onpointerup=n=>Np(n);Sn.onpointercancel=Sn.onlostpointercapture=n=>Np(n,!0);window.addEventListener("blur",bu);Sn.addEventListener("wheel",n=>{if(n.preventDefault(),Ge||Rn||cn||Jn||Bn||et.finale)return;let e=n.deltaMode===1?16:n.deltaMode===2?innerHeight:1;if(!n.ctrlKey&&Math.abs(n.deltaX)>Math.abs(n.deltaY)*1.25){let t=bv(n.deltaX*e,performance.now());t&&Si(t);return}$e||ls(st*Math.exp(Li(-n.deltaY*e*(n.ctrlKey?.009:.0015),-.4,.4)),n.clientX,n.clientY)},{passive:!1});window.addEventListener("resize",()=>{lt?.resize(),at=!0});window.addEventListener("keydown",n=>{if(H("movie").open||H("linkSheet").open||Bn)return;if(Ge){[" ","Escape","ArrowLeft","ArrowRight"].includes(n.key)&&n.preventDefault(),n.key==="Escape"?_p():n.key===" "?H("pause40").click():n.key==="ArrowRight"?yc(1):n.key==="ArrowLeft"&&yc(-1);return}if(n.key==="Escape"){H("thumbs").hidden?H("lightMenu").hidden?Se.close?ro():et.goal==="closed"||wi()?Ti():document.body.classList.contains("clean")?cs():Object.keys(cr).forEach(In):uo(!1):Ip();return}if(n.key===" "&&n.target?.tagName==="BUTTON"&&!mr()||n.target?.tagName==="INPUT"||!H("thumbs").hidden||n.ctrlKey||n.metaKey||n.altKey)return;let e=n.key.toLowerCase();if(Se.active&&["f","\u0430","enter"," "].includes(e)){n.preventDefault(),e==="enter"?fu():e===" "?ro():dp();return}if(Ut()&&(n.code==="KeyC"||e==="c"||e==="\u0441"||n.code==="KeyX"||e==="x"||e==="\u0447")){n.preventDefault(),n.repeat||(n.code==="KeyC"||e==="c"||e==="\u0441"?up():pv());return}if(et.finale){et.goal==="closed"&&!n.repeat&&Ti();return}if(["arrowleft","arrowright","pageup","pagedown"," ","home","end"].includes(e)&&n.preventDefault(),Ae==="spine"&&(e===" "||e==="enter")){Tc();return}e==="arrowright"||e==="pagedown"?Si(1):e==="arrowleft"||e==="pageup"?Si(-1):e==="home"?oo(1,!1):e==="end"?oo(Lt,!1):e===" "&&Ae!=="shot"?H(wi()?"motion":"play").click():e==="0"?(bi=!1,_a(),Ae==="studio"&&Mt(!0)):e==="t"||e==="\u0435"?Tp():e==="="||e==="+"?ls(st*1.23):e==="-"?ls(st/1.23):e==="h"||e==="\u0440"?cs():e==="g"||e==="\u043F"?va():/^[1-8]$/.test(e)&&Ut()?(Us(+e-1,!1),Mt()):/^[1-7]$/.test(e)&&Ae==="shot"&&(Us(+e-1),Mt())});function Tv(){gv(),Pp(),requestAnimationFrame(Rp)}var hr=H("movie");H("startMovie").onclick=()=>{hr.open||hr.showModal(),H("clip").play().catch(()=>{})};H("endMovie").onclick=()=>hr.close();hr.onclose=()=>{H("clip").pause(),H("startMovie").focus()};hr.onclick=n=>{n.target===hr&&hr.close()};Tv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
