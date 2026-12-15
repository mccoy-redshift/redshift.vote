
/* 25 Oct (Rich: "during an install: A message that says, Redshift is temporarily unavialble while the latest features re being installed and then give them a rotation of 4 seconds of spalsh, 4 seconds pitstop and 4 seconds ohome pate"; "javascript that both checks the status and invokes thenext page on a timer"; "ask server.  keep a cached version for it, but the script needs to be smart enoubht o check to see if the server is ready"):
   the phone asks the server's front door (the loader's bootStatus: answered from the cache, with no app code, so it answers even while new code loads) whether an install is on, every 30 s and whenever a call is slow. During an install: the message on top, and /splash -> /pitstop -> /home, 4 s each, drawn from the copies kept on the phone (no calls to the server). At each step the phone asks again; when the install is over and the server answers a real call quickly, it goes back to the page it was on. */
window.RSINST=(function(){var K="rsInst",SEQ=["/splash/","/pitstop/","/home/"],APP0="https://script.google.com/macros/s/AKfycby2obxweLHic-kW3KuLjCF3aMjoR5-X5qFcR16vc3-geiIdK6RjO3M5E6xXSYySJ2Gc/exec",MSG="Redshift is temporarily unavailable while the latest features are being installed.";
 function ask(fn,args,ms,cb){var U,done=false,t=setTimeout(function(){if(!done){done=true;cb(U);}},ms);try{fetch(APP0,{method:"POST",body:JSON.stringify({fn:fn,args:args}),credentials:"omit"}).then(function(r){return r.json();}).then(function(j){if(done)return;done=true;clearTimeout(t);cb(j&&j.ok?j.result:U);},function(){if(!done){done=true;clearTimeout(t);cb(U);}});}catch(e){done=true;clearTimeout(t);cb(U);}}   /* undefined: no answer */
 /* on: true (an install is on), false (none), null (no answer) */
 function st(cb){ask("bootStatus",["rsinstall1"],5000,function(r){cb(r===undefined?null:!!(r&&r.installing));});}
 /* ready: no install, and the app itself answers within 4 s */
 function ready(cb){st(function(on){if(on!==false)return cb(false);ask("ping",[],4000,function(r){cb(!!(r&&r.ok));});});}
 function get(){try{return JSON.parse(sessionStorage.getItem(K)||"null");}catch(e){return null;}}
 function set(o){try{if(o)sessionStorage.setItem(K,JSON.stringify(o));else sessionStorage.removeItem(K);}catch(e){}}
 function bar(){var b=document.createElement("div");b.id="rsinstb";b.setAttribute("role","status");b.textContent=MSG;b.style.cssText="position:fixed;left:12px;right:12px;top:12px;z-index:100000;background:#ffd38a;color:#0B1A4F;border-radius:12px;padding:12px 14px;font:600 15px/1.35 Poppins,system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.35);text-align:center";(document.body||document.documentElement).appendChild(b);}
 function start(){if(get())return;set({back:location.href,i:0});location.replace(SEQ[0]);}
 var I=get();
 if(I){if(document.body)bar();else document.addEventListener("DOMContentLoaded",bar);
  setTimeout(function(){ready(function(ok){if(ok){set(null);location.replace(I.back||"/home/");return;}I.i=(I.i+1)%SEQ.length;set(I);location.replace(SEQ[I.i]);});},4000);}
 else{var poll=function(){if(document.hidden)return;st(function(on){if(on)start();});};setTimeout(poll,1500);setInterval(poll,30000);}
 return {on:!!I,start:start,check:st};})();
// RST (Rich, 23 Oct: "i m not sure why you are not 100 instrumented by now"; "instrument that code so we can see what is the hold up"): the phone's
// own timings, in ms from the moment the page was asked for: each mark, and each call to the app (start, end, and the app's own load and work
// time from its answer). Sent to the Perf log (perfPhone) in parts: what is new since the last part, with the calls still waiting for an answer.
window.RST=window.RST||(function(){var T=function(){return Math.round(performance.now());},R={ev:[],calls:[],fly:{},k:0,sent:0,e0:0,c0:0,url:"",page:location.pathname,id:Math.random().toString(36).slice(2,8),
 mark:function(n){if(R.ev.length<400)R.ev.push([String(n).slice(0,80),T()]);},
 call:function(fn){var s=T(),i=++R.k;R.fly[i]=[String(fn).slice(0,30),s];return function(sv){delete R.fly[i];if(R.calls.length<400)R.calls.push([String(fn).slice(0,30),s,T(),sv&&sv[0]||0,sv&&sv[1]||0]);};},
 send:function(why){if(R.sent>=40||!R.url)return;if(R.e0>=R.ev.length&&R.c0>=R.calls.length&&why!=="leave")return;R.sent++;
  var fly=[];for(var k in R.fly)fly.push([R.fly[k][0],R.fly[k][1]]);
  var o={p:R.page,id:R.id,part:R.sent,why:String(why||""),now:T(),ev:R.ev.slice(R.e0),calls:R.calls.slice(R.c0),fly:fly,tap:-1,nav:0};R.e0=R.ev.length;R.c0=R.calls.length;
  if(R.sent===1){try{var n=performance.getEntriesByType("navigation")[0];if(n)o.nav=[Math.round(n.responseStart),Math.round(n.domInteractive),Math.round(n.domContentLoadedEventEnd)];}catch(e){}
   try{var tp=sessionStorage.getItem("rs_tap");if(tp){o.tap=Math.max(-1,Date.now()-Number(tp)-T());sessionStorage.removeItem("rs_tap");}}catch(e){}}
  try{fetch(R.url,{method:"POST",body:JSON.stringify({fn:"perfPhone",args:[o]}),keepalive:true,credentials:"omit"}).catch(function(){});}catch(e){}}};
 document.addEventListener("DOMContentLoaded",function(){R.mark("page ready");});
 setInterval(function(){R.send("every 30 s");},30000);
 addEventListener("pagehide",function(){R.send("leave");});return R;})();

;

(function(){
var API="https://script.google.com/macros/s/AKfycby2obxweLHic-kW3KuLjCF3aMjoR5-X5qFcR16vc3-geiIdK6RjO3M5E6xXSYySJ2Gc/exec",SPF="1CbXFQlj7QkQTyhfyUQWHyZCr6r-If4OZ",DK="AIzaSyCvm-_NB3jtiHuiK9PxYXQaAJiWhPFBjM8";
if(window.RS_TEST)API=window.RS_TEST;window.RST.url=API;
// sign-in links belong to /admin (dashboard shares, invites, event links, one-time passes)
var Q0=new URLSearchParams(location.search);
/* 5 Nov (Rich: "the functions i want do not include any that i need to get through by going to /admin"): an invite (?ref) opens
   Register here; old event and assignment links (?pg, ?otp) open Home */
var REF0=(Q0.get("ref")||"").replace(/[^A-Za-z0-9]/g,"").slice(0,20);
if(REF0&&!/^\/register\/?$/.test(location.pathname)){location.replace("/register/?ref="+REF0);return;}
if(Q0.get("pg")||Q0.get("otp")){try{history.replaceState(null,"",location.pathname);}catch(e){}}
var $=function(i){return document.getElementById(i);};
var esc=function(t){return String(t===null||t===undefined?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];});};
var LS={get:function(k){try{return localStorage.getItem(k);}catch(e){return null;}},set:function(k,v){try{localStorage.setItem(k,v);}catch(e){}},del:function(k){try{localStorage.removeItem(k);}catch(e){}}};
// ---- the phone's ID: localStorage, else the cookie; a new one if neither
function pidOf(){var p=LS.get("rs_pid");if(!/^[a-f0-9]{32}$/.test(p||"")){var m=document.cookie.match(/(?:^|; )rs_pid=([a-f0-9]{32})/);p=m?m[1]:"";}
 if(!p){var a=new Uint8Array(16);try{crypto.getRandomValues(a);}catch(e){for(var i=0;i<16;i++)a[i]=Math.floor(Math.random()*256);}p=Array.prototype.map.call(a,function(x){return("0"+x.toString(16)).slice(-2);}).join("");}
 LS.set("rs_pid",p);try{document.cookie="rs_pid="+p+"; max-age=63072000; path=/; SameSite=Lax; Secure";}catch(e){}return p;}
// the Red Shift pass (rsPass): only a live one (24 h from its stamp, as /admin reads it)
function passOk(t){try{var f=atob(String(t).split(".")[1].replace(/-/g,"+").replace(/_/g,"/")).split("|");return f[0]==="rsp1"&&Number(f[2])+86400000>Date.now()+60000;}catch(e){return false;}}
var PID=pidOf(),PASS=LS.get("rsPass")||"";if(PASS&&!passOk(PASS))PASS="";
function passSet(t){if(!t)return;PASS=t;LS.set("rsPass",t);}
// ---- the server (the same answer shape as /admin)
/* 25 Oct (Rich: "an install aware message that suggests that the user should try again a bit later and that we are currently installing the latest revisions"): a call still waiting after 10 s asks the server's front door whether a new build is being installed (RSINST); during an install the phone says so */
var INSTM="We are installing the latest revisions to Red Shift. Please try again in a minute or two.";
function instCheck(cb){if(window.RSINST)window.RSINST.check(function(on){cb(!!on);});else cb(false);}
function instShow(on){var b=document.getElementById("instb");if(!on){if(b)b.parentNode.removeChild(b);return;}if(b)return;b=document.createElement("div");b.id="instb";b.setAttribute("role","status");b.style.cssText="position:fixed;left:12px;right:12px;top:12px;z-index:9999;background:#ffd38a;color:#0B1A4F;border-radius:12px;padding:12px 14px;font:600 15px/1.35 Poppins,system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.35)";b.textContent=INSTM;document.body.appendChild(b);}
var INSTN=0;
function call(fn,args,pw){INSTN++;var fin=false,it=setTimeout(function(){if(!fin)instCheck(function(on){if(on&&!fin){if(window.RSINST)window.RSINST.start();else instShow(true);}});},10000),end=function(){fin=true;clearTimeout(it);if(--INSTN<=0){INSTN=0;instShow(false);}};return call0(fn,args,pw).then(function(r){end();return r;},function(e){end();throw e;});}
function call0(fn,args,pw){if(window.RSINST&&window.RSINST.on)return new Promise(function(){});var done=window.RST.call(fn);return fetch(API,{method:"POST",body:JSON.stringify({fn:fn,args:args||[],p:pw===undefined?PASS:pw}),credentials:"omit"}).then(function(r){return r.text();}).then(function(t){var j;try{j=JSON.parse(t);}catch(e){done(null);throw new Error("Red Shift is busy. Please try again.");}done(j.sv);if(!j.ok)throw new Error(j.error||"Server error");return j.result;});}
window.RUN=function(){var ok,no,o={withSuccessHandler:function(f){ok=f;return o;},withFailureHandler:function(f){no=f;return o;},rpc:function(fn,a){call(fn,a).then(function(r){if(ok)ok(r);},function(e){if(no)no(e);});}};return o;};
// ---- the measured screen; phone or laptop
function fit(){var vv=window.visualViewport,h=Math.round((vv&&vv.height)||innerHeight||0),S=screen.height||h;if(!h||h>S)h=(screen.availHeight||S)-100;h=Math.max(320,h);
 document.documentElement.style.setProperty("--H",h+"px");
 var fine=false;try{fine=matchMedia("(pointer:fine)").matches;}catch(e){}
 document.body.classList.toggle("wide",innerWidth>innerHeight&&innerWidth>=900&&fine);}
fit();addEventListener("resize",fit);try{visualViewport.addEventListener("resize",fit);}catch(e){}addEventListener("orientationchange",function(){setTimeout(fit,250);});
// ---- the address
/* 25 Oct (Rich: "please start using rest thinking so like   .vote\\sjps\\ca"): redshift.vote/<campaign>/<role>/<page>, e.g. /sjps/ca/newbooks; the address names the
   role, the server decides it (99zzzzh: a role you do not hold there is put right) */
var RCODES={o:1,aa:1,ca:1,c:1,v:1};
function where(){var p0=location.pathname.replace(/\/+$/,"").replace(/^\/+/,"").split("/"),cp=null;
 if(p0.length>=2&&RCODES[(p0[1]||"").toLowerCase()]&&/^[a-z0-9]{2,30}$/i.test(p0[0]||"")){cp={camp:p0[0].toLowerCase(),role:p0[1].toLowerCase()};p0=p0.slice(2);}
 var w=where0(p0);if(cp){w.camp=cp.camp;w.role=cp.role;if(w.land&&!p0.length){delete w.land;w.home=1;}}return w;}
function where0(p){var a=(p[0]||"").toLowerCase(),q=p.slice(1).join("/");if(a==="configure")return{page:"cfg"};if(a==="register")return{page:"reg"};
 try{q=decodeURIComponent(q);}catch(e){}
 /* Rich, 23 Oct ("you should be restful  ..  /splash  /pitstop /admin"; "just build it"): /splash keeps the splash up; /pitstop shows the pit stop alone and keeps it up, live */if(a==="splash")return{splash:1,land:1,page:"home",q:""};if(a==="pitstop")return{pit:1,land:1,page:"home",q:""};/* Rich, 25 Oct ("rs.v/spash  rs.v/pitstop  rs.v/home   etc"): /home is the home screen alone: no splash, no pit stop */if(a==="home")return{home:1,page:"home",q:""};if(a==="qr")return{land:1,page:"new",q:q};if(a==="newbooks")return{page:"new",q:q};if(a==="mybooks")return{page:"mine"};if(a==="dashboard")return{page:"dash"};if(a==="links")return{page:"links"};
 return{land:1,page:"home",q:""};}
var W=where(),S={act:false,books:[],named:false,first:"",q:""};
// a book link (/b/ a call or text book, /m/ a walk book): its own end of the one way in (below, entry)
var BOOKQ=/^\/m(\/|$)/.test(location.pathname)?"walk":/^\/b(\/|$)/.test(location.pathname)?"book":"";
if(W.q!==undefined&&W.page==="new"){if(W.q)LS.set("rs_q",W.q);else LS.del("rs_q");}
var QN=W.q||LS.get("rs_q")||"",CODE=(Q0.get("c")||"").replace(/[^a-f0-9e]/g,"").slice(0,24);
if(CODE)try{history.replaceState(null,"",location.pathname);}catch(e){}
// ---- icons (the approved mockups, 19 Oct)
var IC={dash:'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 54h44" stroke="#0B1A4F" stroke-width="5"/><path d="M16 46V32M28 46V22" stroke="#0B1A4F" stroke-width="6"/><path d="M40 46V12" stroke="#C8102E" stroke-width="6"/><path d="M52 46V28" stroke="#0B1A4F" stroke-width="6"/></svg>',
 mine:'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="10" width="40" height="48" rx="6" stroke="#0B1A4F" stroke-width="5"/><rect x="24" y="5" width="16" height="9" rx="3" fill="#C8102E"/><path d="M22 35l7 7 14-15" stroke="#C8102E" stroke-width="5"/></svg>',
 "new":'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="10" width="40" height="48" rx="6" stroke="#0B1A4F" stroke-width="5"/><rect x="24" y="5" width="16" height="9" rx="3" fill="#C8102E"/><path d="M32 26v20M22 36h20" stroke="#C8102E" stroke-width="5"/></svg>',
 door:'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8 30L32 10l24 20" stroke="#0B1A4F" stroke-width="5"/><path d="M15 26v28h34V26" stroke="#0B1A4F" stroke-width="5"/><rect x="27" y="36" width="10" height="18" rx="2" fill="#C8102E"/></svg>',
 call:'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="18" y="6" width="28" height="52" rx="6" stroke="#0B1A4F" stroke-width="5"/><path d="M28 48h8" stroke="#C8102E" stroke-width="5"/></svg>',
 text:'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14h44v28H30l-12 10V42h-8z" stroke="#0B1A4F" stroke-width="5"/><path d="M22 28h2M32 28h2M42 28h2" stroke="#C8102E" stroke-width="5"/></svg>',
 // Rich, 20 Oct: "a small icon of a QR with a door or arrow that is clickable to goto the QR page" (the Owner's home page)
 qr:'<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="18" height="18" rx="3" stroke="#0B1A4F" stroke-width="4"/><rect x="12" y="12" width="6" height="6" fill="#0B1A4F"/><rect x="40" y="6" width="18" height="18" rx="3" stroke="#0B1A4F" stroke-width="4"/><rect x="46" y="12" width="6" height="6" fill="#0B1A4F"/><rect x="6" y="40" width="18" height="18" rx="3" stroke="#0B1A4F" stroke-width="4"/><rect x="12" y="46" width="6" height="6" fill="#0B1A4F"/><path d="M33 49h21M46 41l8 8-8 8" stroke="#C8102E" stroke-width="5"/></svg>'};
var ML={door:"Walk",call:"Call",text:"Text"};
function card(id,label,ic,sub,n){return '<button class="card" data-go="'+esc(id)+'"><span><span class="label">'+esc(label)+'</span>'+(sub?'<span class="sub">'+esc(sub)+'</span>':"")+'</span><span class="ic">'+IC[ic]+(n?'<b class="bub">'+n+'</b>':"")+'</span></button>';}
var FOOT='';   // no sponsor line under the screens (Rich, 19 Oct: "since we have the splash.  remove the BCGOP stuff from the bottom")
// Register, subtle, at the foot of every screen for anyone not registered (Rich, 19 Oct: "put a subtle registere at the bottom for all non0registered")
function foot(){return S.reg||S.nonew?'':'<div class="reg"><a href="'+esc(S.regUrl||"/register/")+'">Register</a></div>';}
function regBtn(){return S.nonew&&S.regUrl?'<a class="btn" href="'+esc(S.regUrl)+'" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box;margin:0 0 14px">Register</a>':"";}
function frame(inner,back,title){$("app").innerHTML='<div class="top"><div class="word"><span class="r">Red</span><span class="s">shift</span></div>'+'</div>'+(title?'<div class="ttl">'+esc(title)+'</div>':"")+inner+foot();
 // 22 Oct (Rich: "a 2nd click was qued and use went from QR to call book"): a tap made while the screen before was still up (a second tap
 // on Continue as guest, or on the QR) lands on whatever is drawn under the finger next; the screen's buttons take no tap for its first 700 ms
 var t0=Date.now();[].forEach.call(document.querySelectorAll("#app [data-go]"),function(b){b.onclick=function(){if(Date.now()-t0<700)return;go(b.getAttribute("data-go"));};});}
// ---- the bottom bar (Rich, 20 Oct: "a tool bar similiar to chrome bottom bar"; "nice large and very simple outline icons"): Back, Home;
// the Owner: the QR (not on the QR page) and Tests (Rich, 21 Oct: "put a test page on the tool bar"); admins: Admin
var TBI={back:'<path d="M15 4l-8 8 8 8"/>',home:'<path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/>',
 qr:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><path d="M13.5 13.5h3v3h-3zM19.5 13.5v.01M13.5 19.5h7"/>',
 admin:'<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/>',
 test:'<path d="M9 3h6M10 3v6l-5 9.5c-.6 1.1.2 2.5 1.5 2.5h11c1.3 0 2.1-1.4 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>'};
var NAVN=0,ONQR=false,TVID=0,CUR="";
function tbar(){var t=$("tb");if(!t)return;var b=function(k,lab,extra){return '<button type="button" data-tb="'+k+'" aria-label="'+lab+'"'+(extra||"")+'><svg viewBox="0 0 24 24">'+TBI[k]+'</svg></button>';};
 t.innerHTML=b("back","Back",NAVN>0?"":' class="off"')+b("home","Home","")+((S.owner||S.qrm)&&!ONQR?b("qr","Event QR code"):"");
 t.hidden=false;document.body.classList.add("tbon");}
document.addEventListener("click",function(e){var x=e.target&&e.target.closest&&e.target.closest("#tb [data-tb]");if(!x)return;var k=x.getAttribute("data-tb");
 if(k==="back"){if(NAVN>0)history.back();}else if(k==="home"){if(ONQR)return location.assign("/home");go("home");}else if(k==="qr")go("qr");});
var PATHS={home:"/",new:"/newbooks",mine:"/mybooks",dash:"/dashboard",links:"/links",cfg:"/configure"};
function go(id){if(/^(walk|call|text)$/.test(id))return tap(id);if(/^b:/.test(id))return openBook(id.slice(2));
 if(id==="qr"){if(location.pathname.replace(/\/+$/,"")!=="/qr"){history.pushState({p:"qr"},"","/qr");NAVN++;}return qrTry();}
 if(PATHS[id]){var p=csWant(id)||(PATHS[id]+(id==="new"&&W.q?"/"+encodeURIComponent(W.q):""));if(location.pathname!==p){history.pushState({p:id},"",p);NAVN++;}show(id);}}
addEventListener("popstate",function(){NAVN=Math.max(0,NAVN-1);W=where();/* 26 Oct: Back closes a menu or spinner left open (it stayed over every screen after it) */if(!$("sh").hidden){window.RST.mark("Back: menu closed");BUSY=0;shut();}try{if(W.camp){var cw=csByCode(W.camp),cn=csCur();if(cw&&(!cn||cw.id!==cn.id))csUse(cw);}}catch(e){}/* 25 Oct (Rich: "end up on QR code screen some how"): Back never opens the QR screen again; only the QR icon does */if(/^\/qr\/?$/.test(location.pathname)){try{history.replaceState(null,"","/home");}catch(e){}W=where();return show("home");}show(W.page);});
var NOTE="";
function show(id){QG++;window.RST.mark("show "+id);window.scrollTo(0,0);/* 21 Oct (Rich: "did you chanage the color scheme ?"): the pit stop poster turns the page navy and locks scrolling while it is up; once it is gone, every screen gets the page back */if(!document.getElementById("lnd")){var de0=document.documentElement.style,bd0=document.body.style;de0.overflow="";de0.background="";bd0.overflow="";bd0.background="";bd0.height="";}if(ONQR){ONQR=false;TVID++;document.body.classList.remove("tvm");}setTimeout(tbar,0);
 if(id==="cfg"){CUR=id;csPath(id);return cfgOpen();}if(id==="reg"){CUR=id;return regOpen(REF0);}
 if(!S.adm&&id!=="links")id="new";
 CUR=id;try{csPath(id);}catch(e){}
 /* 26 Oct (Rich: "a trusted guest ... should have access to mybooks and to dashboard. but not new until they register"; "and a register button"): S.nonew (99zzzzx): no New Books; a Register button */
if(id==="home")return frame(csBar()+(NOTE?'<div class="note">'+esc(NOTE)+'</div>':"")+'<div class="list">'+card("dash","Dashboard","dash")+card("mine","My Books","mine","",csBooks().length)+(S.nonew?"":card("new","New Books","new","Call \u00b7 Walk \u00b7 Text"))+'</div>'+regBtn());
 if(id==="new"&&S.nonew){id="home";CUR="home";return show("home");}
if(id==="new"){var cg=csGate();if(cg)return frame(csBar()+cg,S.act,S.act?"New Books":"");statGet();var have={};S.books.forEach(function(b){have[b.mode]=b;});
  return frame(csBar()+(S.code==="used"||S.code==="bad"?'<div class="note">This code was already used. Register to join the team.</div>':"")+(S.qbad?'<div class="note bad">That list is not available. These books come from the main list.</div>':"")+'<div class="list">'+["walk","call","text"].map(function(m){var k=m==="walk"?"door":m,b=have[k]&&!have[k].done?have[k]:null;return card(m,ML[k],k,b?"Open your "+ML[k]+" book":"");}).join("")+'</div>'+bcBox(),S.act,S.act?"New Books":"");}
 // Rich, 24 Oct: finished books and "Give back this book" (99zzzye): each book shows Finished or how many are left, with a Give back button
 /* 25 Oct (Rich: "when i have  bunch of books and i take a new one   it should be first, and in general the ones that i shared should be after the ones i have not shared"): not sent first, newest taken first (b.on: when taken) */
 if(id==="mine"){sndApply();/* 26 Oct (Rich: "please keep them in the order last sent"): sent books after the others, the last sent first */var sAt=function(x){return x.sent&&x.sent.until?x.sent.until-(Number(x.sent.h)||0)*3600000:0;};S.books=S.books.slice().sort(function(a,b){return (a.sent?1:0)-(b.sent?1:0)||(a.sent&&b.sent?sAt(b)-sAt(a):0)||(b.on||0)-(a.on||0);});var MB=csBooks();frame(csBar()+regBtn()+(MB.length?'<div class="list">'+MB.map(function(b){var u=b.mode==="door"?"doors":"people";wpFix(b);/* 7 Nov (Rich: "it should basically be the text book with the 4 icons under with is X for give back, share, i and edit"): one cell per book, the card and its icons; the Give back button became the X */return '<div class="bkc">'+card("b:"+b.id,ML[b.mode]+" book",b.mode,/* 28 Oct (Rich: "that is the tile"): the code and X/Y complete; the rest is in the circle i */(b.code||b.id)+" · "+(function(){var T=b.total!=null?b.total:(b.mode==="door"?b.doors:b.people);T=Number(T)||0;return (b.left!=null?Math.max(0,T-b.left):(b.done?T:0))+"/"+T+" complete";})())+bkIcons(b)+'</div>';}).join("")+'</div>'
  :"")+sentOut(),true,"My Books");
  [].forEach.call(document.querySelectorAll("[data-gb]"),function(x){x.onclick=function(){giveBack(x.getAttribute("data-gb"));};});bkWire();soWire();return;}
 if(id==="dash"){frame('<div class="list"><div class="spin"></div></div>',true,"Dashboard");var dq=QG;return call("vDash",[PID,PASS]).then(function(r){if(dq===QG&&CUR==="dash")dash(r);},function(e){if(dq!==QG||CUR!=="dash")return;frame('<div class="note bad">'+esc(e.message)+'</div>',true,"Dashboard");});}
 if(id==="links"){frame('<div class="list"><div class="spin"></div></div>',true,"Links");return call("vLinks",[PASS]).then(function(r){
  frame(r.links.map(function(l){var real=l.path.indexOf("<")<0;return '<div class="lk">'+(real?'<a href="'+esc(l.path)+'">redshift.vote'+esc(l.path)+'</a>':'<b>redshift.vote'+esc(l.path)+'</b>')+(l.admin?'<i>ADMIN</i>':"")+'<p>'+esc(l.what)+'</p></div>';}).join(""),true,"Links");},function(e){frame('<div class="note bad">'+esc(e.message)+'</div>',true,"Links");});}
 show("home");}
function dash(r){
 if(r.full){frame('<iframe id="dashf" title="Dashboard"></iframe>',true,"Dashboard");var f=$("dashf");f.setAttribute("sandbox","allow-scripts allow-popups");f.srcdoc=r.html;return;}
 var m=r.mine||{},n=function(x,d){x=Number(x)||0;return d?(Math.round(x*10)/10).toLocaleString("en-US"):Math.round(x).toLocaleString("en-US");};
 frame('<div class="stat"><div><b>'+n(m.doors)+'</b><span>Doors</span></div><div><b>'+n(m.con)+'</b><span>Talked to</span></div><div><b>'+n(m.votes,1)+'</b><span>Votes</span></div><div><b>'+n((m.mins||0)/60,1)+'</b><span>Hours</span></div></div>'+
  '<div class="note">Your own numbers. The whole dashboard opens once you register and are approved, or are marked Trusted.</div>',true,"Dashboard");}
// ---- sheets
// ---- Who the app thinks you are (Rich, 21 Oct: "it would be nice to know if it actually knows me.  should we put up a little provile circle
// in the upper right w a pic?"; "build teh circle w sign out and i can test the round trip"): signed in with Google -> the Google photo
// (kept from the sign-in) or initials; a guest let in -> grey initials; tap -> name, email, Sign out (or Sign in with Google)
function meInfo(){var w=S.who||null,k=null;try{k=JSON.parse(LS.get("rsMe")||"null");}catch(e){}
 if(PASS&&w&&w.email){var pic=k&&k.email===String(w.email).toLowerCase()?k.pic:"";return {signed:true,name:w.name||(k&&k.name)||w.email,email:w.email,pic:pic};}
 if(S.adm)return {signed:false,name:S.name||S.first||"Guest",email:"",pic:""};return null;}
function meIni(n){var p=String(n||"").replace(/@.*/,"").split(/[\s._-]+/).filter(Boolean);return ((p[0]||"G").charAt(0)+(p.length>1?p[p.length-1].charAt(0):"")).toUpperCase();}
function meFace(m){return m.pic?'<img src="'+esc(m.pic)+'" alt="" referrerpolicy="no-referrer">':esc(meIni(m.name));}
function meDraw(){var m=meInfo(),b=$("me");if(!m){if(b)b.hidden=true;return;}
 if(!b){b=document.createElement("button");b.id="me";b.type="button";b.setAttribute("aria-label","Who is signed in");document.body.appendChild(b);b.onclick=mePanel;}
 b.className=m.signed?"in":"";b.innerHTML=meFace(m);b.hidden=false;var im=b.querySelector("img");if(im)im.onerror=function(){b.textContent=meIni(m.name);};meDot(m);}
/* 27 Oct (Rich: "a red dot on her profile icon with an accept County Admin button underneath"; 99zzzzzc promote.js): an open promotion offer */
function meDot(m){var d=$("med"),on=!!(m&&m.signed&&S&&S.offers&&S.offers.length);if(on&&!d){d=document.createElement("span");d.id="med";d.setAttribute("aria-hidden","true");d.style.cssText="position:fixed;top:max(10px,env(safe-area-inset-top));right:12px;width:13px;height:13px;border-radius:50%;background:#E0242B;border:2px solid #fff;z-index:52;pointer-events:none;box-sizing:border-box";document.body.appendChild(d);}if(d)d.hidden=!on;}
function meOffers(m){if(!m.signed||!S||!S.offers||!S.offers.length)return "";return S.offers.map(function(o){return '<p style="margin:4px 0 10px">Congratulations! Would you accept a promotion from '+esc(o.from)+' to '+esc(o.label)+' in Red Shift?</p><button class="btn" data-of="'+esc(o.code)+'">Accept '+esc(o.label)+'</button>';}).join("");}
function mePanel(){var m=meInfo();if(!m)return;
 sheet('<div class="mew"><div class="mec"'+(m.signed?' style="background:var(--navy)"':'')+'>'+meFace(m)+'</div><div><b>'+esc(m.name)+'</b><span>'+(m.signed?esc(m.email)+'<br>Signed in with Google':'Guest on this phone')+'</span></div></div>'+meOffers(m)+
  (m.signed?'<button class="btn" id="meo">Sign out</button>':'<button class="btn" id="mei">Sign in with Google</button>')+(m.signed?'<button class="btn alt" id="meinv">Invite</button><button class="btn alt" id="mecfg"'+(S&&S.cs&&!S.cs.list.some(function(x){return x.adm;})?' hidden':'')+'>Configure Campaign</button>':'')+'<button class="btn alt" id="meoc">Record DNC / DNT</button><button class="btn alt" id="mex">Close</button>');
 $("mex").onclick=shut;$("meoc").onclick=optSheet;[].forEach.call(document.querySelectorAll("[data-of]"),function(x){x.onclick=function(){busy("One moment...");call("sOfferAccept",[x.getAttribute("data-of")]).then(function(r){if(!r||!r.ok)return oops((r&&r.msg)||"Please try again.");location.reload();},function(e){oops(e.message);});};});if($("meinv"))$("meinv").onclick=invSheet;if($("mecfg"))$("mecfg").onclick=function(){shut();var c=csCur();if(c&&c.adm)CFGC=c.id;if(S&&S.cs)go("cfg");else cfgOpen();};
 if($("meo"))$("meo").onclick=function(){try{if(window.google&&google.accounts&&google.accounts.id)google.accounts.id.disableAutoSelect();}catch(e){}LS.del("rsPass");LS.del("rsMe");PASS="";location.href="/";};
 if($("mei"))$("mei").onclick=function(){shut();signIn(function(){location.reload();});};}
// Rich, 24 Oct: "logging a DNC or DNT for a book the person no longer has ... a drop down even better so the user can enter their code";
// "call it DNC and DNT"; then "take the number and write it to the outbox and be done" and a pop-up "no matter what screen the user is on" when
// the server finds the code was not good (99zzzyk ocPost). DNC = no calls, DNT = no texts.
// ---- Invite, under the profile (Rich, 25 Oct: "i want (under my profile) the invite functionality that use to be in admin.  do not cache
// anyting"; 99zzzyz siteinvite.js): the kinds this person may send, the campaign, their name and email, the message; sent by text, by
// Red Shift's email, or as a group link. Every step asks the server (nothing kept on the phone).
var INV=null,IKT={V:"Volunteer",TV:"Volunteer",CA:"Campaign Admin",AA:"App Admin"};
/* 25 Oct: the Campaign Admin invite says so, and where to set up the campaign ([their name], [campaigns], [link] are filled by Red Shift) */
function IKCA(){return "Hey, this is "+String((INV&&INV.first)||"").trim()+" from Red Shift. [their name], I'd like you to be the Campaign Admin for [campaigns] in Red Shift. Sign in with your Google account: [link] Then tap your profile (the circle at the top) and choose Configure Campaign to set up your campaign.";}
function invShare(t,ph){if(ph){/* 26 Oct: opened the way the call / text book's Text button does (a link tapped), which works on your iPhone */var A=document.createElement("a");A.href=anSms("sms:"+ph+"?&body="+encodeURIComponent(t));A.target="_top";document.body.appendChild(A);A.click();A.remove();window.RST.mark("text opened");return;}if(navigator.share){navigator.share({text:t}).catch(function(){});return;}location.href="sms:?&body="+encodeURIComponent(t);}
// the share sheet needs a fresh tap (iPhone refuses it after waiting on the server): one button that opens it
function shareSheet(t,title,ph){BUSY=0;sheet((title?'<h3>'+esc(title)+'</h3>':'')+'<button class="btn" id="shs">Send</button><button class="btn alt" id="shx">Close</button>');$("shs").onclick=function(){invShare(t,ph);shut();};$("shx").onclick=shut;}
function invSheet(){busy("One moment...");call("sInvite",[]).then(function(r){if(!r.ok)return oops(r.msg||"Please try again.");INV=r;BUSY=0;
 sheet('<h3>Invite</h3>'+r.kinds.map(function(k){return '<button class="btn alt" data-ik="'+esc(k.k)+'">'+esc(k.label)+'</button>';}).join("")+'<button class="btn alt" id="ikx">Close</button>');
 $("ikx").onclick=shut;[].forEach.call(document.querySelectorAll("[data-ik]"),function(b){b.onclick=function(){invKind(b.getAttribute("data-ik"));};});},function(e){oops(e.message);});}
/* 27 Oct (Rich: "in all invite screens, that drop down should be standard size"): a drop-down the size of the boxes around it */
var SELST="width:100%;box-sizing:border-box;font:500 17px Poppins,system-ui,sans-serif;padding:12px 40px 12px 14px;border:2px solid var(--line);border-radius:14px;color:var(--navy);background:#fff url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2714%27%20height=%279%27%3E%3Cpath%20d=%27M1%201l6%206%206-6%27%20fill=%27none%27%20stroke=%27%230B1A4F%27%20stroke-width=%272%27/%3E%3C/svg%3E) no-repeat right 14px center;-webkit-appearance:none;appearance:none;outline:none;margin:0;line-height:26px";
function invKind(k){var K=INV.kinds.filter(function(x){return x.k===k;})[0];if(!K)return;
 if(k==="DI"){busy("One moment...");return call("sDashLink",[]).then(function(r){var u=r&&r.url;if(!u)return oops((r&&r.msg)||"No link. Please try again.");BUSY=0;
   sheet('<h3>Dashboard Invite</h3><button class="btn" id="dit">Text</button><button class="btn alt" id="dig">Gmail</button><button class="btn alt" id="dix">Close</button>');
   $("dit").onclick=function(){invShare(u);};/* tapped here: the share sheet is allowed */$("dig").onclick=function(){window.open("https://mail.google.com/mail/?view=cm&fs=1&su="+encodeURIComponent("Red Shift dashboard")+"&body="+encodeURIComponent(u),"_blank");};$("dix").onclick=shut;},function(e){oops(e.message);});}
 var cs=K.camps||[],grp=k==="V"||k==="TV",tpl=(INV.msgs&&INV.msgs[IKT[k]])||(k==="CA"?IKCA():INV.def);
 /* 25 Oct (Rich: "you just picked a random campaign and did not explain they were being invited to be a campaign admin ... there was no search ... you should ask me which campaign im inviting the person to admin on"): Find first; the campaign is chosen, never assumed; the phone found shows */
 sheet('<h3>'+esc(K.label)+'</h3>'+'<label>Find</label><input id="iks" maxlength="60" autocomplete="off" placeholder="Start typing a name"><div id="ikl"></div>'+
  (cs.length>1?'<label>Campaign</label><select id="ikc" style="'+SELST+'"><option value="">Choose the campaign</option>'+cs.map(function(c){return '<option value="'+esc(c.id)+'">'+esc(c.label)+'</option>';}).join("")+'</select>':'')+
  (k==="AA"?'<label>County</label><select id="ikco" style="'+SELST+'"><option value="">Choose the county</option>'+(INV.counties||[]).map(function(c){return '<option>'+esc(c)+'</option>';}).join("")+'</select>':'')+
  '<label>Their name</label><input id="ikn" maxlength="60"><label>Their phone</label><input id="ikp" type="tel" maxlength="20"><label>Their email</label><input id="ike" type="email" maxlength="120"><label>Message</label><textarea id="ikm" rows="5" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:12px;border:1px solid #DDE2EE"></textarea><div class="msg" id="ikmsg"></div>'+
  '<button class="btn" id="ikt">Text</button><button class="btn alt" id="ikr">Email from Red Shift</button>'+(grp?'<button class="btn alt" id="ikg">Group link</button>':'')+'<button class="btn alt" id="ikb">Back</button>');
 $("ikm").value=tpl;$("ikb").onclick=invSheet;
 /* 27 Oct (99zzzzzc promote.js): a County Admin invite to someone already registered is a promotion: the message becomes the promotion words while it is not edited */
 var PRB=tpl,PRC=tpl,PRT=null,PRQ=0,prWho=function(){if(k!=="AA")return;clearTimeout(PRT);PRT=setTimeout(function(){var em=$("ike").value.trim(),g=++PRQ;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){if($("ikm").value===PRC)$("ikm").value=PRB;PRC=PRB;return;}call("sInviteWho",[em]).then(function(r){if(g!==PRQ)return;var nt=r&&r.ok&&r.promo?r.promo:PRB;if($("ikm").value===PRC)$("ikm").value=nt;PRC=nt;},function(){});},400);};
 $("ike").oninput=prWho;$("ike").onchange=prWho;
 /* 25 Oct (Rich: "in the invite, i need the search feature...many invites are to our PDs"): find the person by name (99zzzyz sInvitePeople); a pick fills their name and email, and Text goes to their phone */
 var IST=null,ISQ=0;$("iks").oninput=function(){clearTimeout(IST);var v=$("iks").value.trim();if(v.length<2){$("ikl").innerHTML="";return;}/* 27 Oct (Rich: "you should indicate while you are kachunking") */$("ikl").innerHTML='<div class="msg" style="color:var(--navy);opacity:.6">Searching...</div>';IST=setTimeout(function(){var g=++ISQ;call("sInvitePeople",[v]).then(function(r){if(g!==ISQ)return;if(!r||!r.ok){$("ikl").innerHTML="";return;}
   $("ikl").innerHTML=(r.people||[]).map(function(x,i){return '<button type="button" class="btn alt" data-ip="'+i+'" style="text-align:left;font-size:15px;padding:10px 14px">'+esc(x.name)+' <small style="opacity:.6">'+esc(x.badge)+(x.where?' · '+esc(x.where):'')+'</small></button>';}).join("");
   [].forEach.call(document.querySelectorAll("[data-ip]"),function(b){b.onclick=function(){var x=r.people[Number(b.getAttribute("data-ip"))];$("ikn").value=x.name;$("ike").value=x.email||"";$("ikp").value=x.phone||"";$("ikl").innerHTML="";$("iks").value="";prWho();};});});},300);};
 var camp=function(){return cs.length>1?$("ikc").value:(cs[0]?cs[0].id:"");};
 var make=function(ch,then){var em=$("ike").value.trim();if(cs.length>1&&!camp()){$("ikmsg").textContent="Choose the campaign.";$("ikc").focus();return;}if(k==="AA"&&!$("ikco").value){$("ikmsg").textContent="Choose the county.";$("ikco").focus();return;}if(ch==="red"&&!em){$("ikmsg").textContent="Add their email.";return;}$("ikmsg").textContent="One moment...";
  call("sNewInvite",[{kind:k,campaign:camp(),county:k==="AA"?$("ikco").value:"",name:$("ikn").value.trim(),email:em,channel:ch,text:$("ikm").value}]).then(function(r){if(!r.ok){$("ikmsg").textContent=r.msg||"Please try again.";return;}$("ikmsg").textContent=r.msg||"";if(then)then(r);},function(e){$("ikmsg").textContent=e.message;});};
 $("ikt").onclick=function(){make("text",function(r){shareSheet(r.text,K.label,$("ikp").value.replace(/[^0-9+]/g,""));});};
 $("ikr").onclick=function(){make("red");};
 if($("ikg"))$("ikg").onclick=function(){if(cs.length>1&&!camp()){$("ikmsg").textContent="Choose the campaign.";return;}$("ikmsg").textContent="One moment...";call("sInviteGroup",[{kind:k,campaign:camp()}]).then(function(r){if(!r.ok){$("ikmsg").textContent=r.msg||"Please try again.";return;}$("ikmsg").textContent=(r.uses||0)+" signed up with this link.";shareSheet(r.link,K.label);},function(e){$("ikmsg").textContent=e.message;});};}
// ---- My Books: send a book, a personal nickname (Rich, 25 Oct; 99zzzza booksend.js). The share icon (Trusted only) reserves the book for
// 4, 8, 12 or 24 hours and opens the phone's share sheet with the message and the link (the link last, so the text app shows its card); the
// book stays here, Pending, until someone opens the link; the small x takes the send back. The pencil sets this person's own name for it.
var BKI={info:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.5"/></svg>',share:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7h14v-7"/></svg>',
 pen:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
function bkIcons(b){var h=b.sent?Math.max(0,Math.ceil((b.sent.until-Date.now())/3600000)):0,nk=b&&('own' in b)&&b.nick?String(b.nick):'';/* 28 Oct (Rich: "the book nickname ... i use that as a way to inidcated who i gave the book to when they are not in our database. so could you put the nickname under the book where you usually put the assignee if there is no assignee"): this person's own nickname for the book */
 return '<div class="bki" style="display:flex;align-items:center;gap:14px;justify-content:flex-end;margin:-4px 18px 8px;color:var(--navy);font-size:14px">'+
  (!b.sent&&nk?'<span style="opacity:.75;margin-right:auto">'+esc(nk)+'</span>':'')+(!b.sent?'<button type="button" data-gb="'+esc(b.id)+'" aria-label="Give back this book" style="border:0;background:none;padding:4px;color:inherit;opacity:.7">'+BKI.x+'</button>':'')+(b.sent?'<span style="opacity:.75">Pending · '+(b.sent.to?esc(b.sent.to)+' · ':(nk?esc(nk)+' · ':''))+(h>=48?Math.round(h/24)+' days':h+' h')+'</span><button type="button" data-bx="'+esc(b.id)+'" aria-label="Take the send back" style="border:0;background:none;padding:4px;color:inherit;opacity:.6">'+BKI.x+'</button>':
   (S.canSend?'<button type="button" data-bs="'+esc(b.id)+'" aria-label="Send this book" style="border:0;background:none;padding:4px;color:inherit">'+BKI.share+'</button>':''))+
  (b.info&&b.info.length?'<button type="button" data-bi="'+esc(b.id)+'" aria-label="About this book" style="border:0;background:none;padding:4px;color:inherit;opacity:.7">'+BKI.info+'</button>':'')+
  '<button type="button" data-bn="'+esc(b.id)+'" aria-label="Nickname" style="border:0;background:none;padding:4px;color:inherit;opacity:.7">'+BKI.pen+'</button></div>';}
/* 26 Oct (Rich: "the text sent but the book library does not show it pending to a person"; "make a client side change and put the command to assign it on the pipe and change the icon to cancel vs share"): a send or a take-back made on this phone is kept here (rs_snd:<PID>) and shown at once (Pending with the cancel icon, or back to the share icon), whatever Home answers before the outbox has reached the server; a send is kept until its time is up, a take-back for 10 minutes, a refused send is dropped */
function sndG(){try{return JSON.parse(LS.get("rs_snd:"+(PID||""))||"{}")||{};}catch(e){return {};}}
function sndS(o){try{if(Object.keys(o).length)LS.set("rs_snd:"+(PID||""),JSON.stringify(o));else LS.del("rs_snd:"+(PID||""));}catch(e){}}
function sndPut(id,v){var o=sndG();o[id]=v;sndS(o);}
function sndDel(id){var o=sndG();if(o[id]){delete o[id];sndS(o);}}
function sndApply(){var o=sndG(),now=Date.now(),ch=false;Object.keys(o).forEach(function(k){if(!o[k]||!(o[k].until>now)){delete o[k];ch=true;}});if(ch)sndS(o);
 (S.books||[]).forEach(function(b){var v=o[b.id];if(!v)return;if(v.x)delete b.sent;else b.sent={until:v.until,h:v.h,to:v.to||""};});}
/* 27 Oct (Rich: "keep books that have gone out as an invite in mybooks so that this can be managed and so we can see progress as it goes"; "add that [team] to the my books tile for the inviter so it can be changed after the invitation"): Home's sentOut, the books this phone sent that were opened (7 days) */
function sentOut(){var c=csCur(),L=((S&&S.sentOut)||[]).filter(function(x){if(!c)return true;var e=x.els&&x.els.length?x.els:(x.el?[x.el]:null);return !e||e.indexOf(c.id)>=0;});if(!L.length)return "";/* 28 Oct (Rich: "if they are complete, they should fall off my books or at least be in an archive"; "a finished list is fine"): finished ones (x.fin) fold away under Finished */var F=L.filter(function(x){return x.fin;});L=L.filter(function(x){return !x.fin;});var one=function(x){var n=(x.who||[]).length+(x.keep?1:0);return '<div style="background:#fff;border-radius:14px;padding:12px 16px;margin:8px 18px;color:var(--navy);box-shadow:0 1px 3px rgba(0,0,0,.12)"><div style="display:flex;align-items:center;justify-content:space-between"><div style="font-weight:600">'+esc(x.code||x.id)+'</div>'+(x.fin?'':'<button data-tbk="'+esc(x.id)+'" aria-label="Take back" title="Take back" style="border:0;background:none;color:var(--navy);font-size:22px;line-height:1;padding:0 4px;cursor:pointer">&times;</button>')+'</div>'+(x.passed||x.fin?'':'<div style="display:flex;align-items:center;gap:10px;margin:6px 0;font-size:15px">Team '+n+' of '+(x.mode==="text"?'<select data-tms="'+esc(x.id)+'" aria-label="Team size" style="border:1px solid var(--navy);background:#fff;border-radius:8px;height:32px;padding:0 8px;font-size:15px;color:inherit">'+[1,2,3].map(function(k){return '<option value="'+k+'"'+(k===(x.team||1)?' selected':'')+(k<n?' disabled':'')+'>'+k+'</option>';}).join("")+'</select>':(x.team||1))+'</div>')+'<div style="font-size:15px">'+esc(x.path&&x.path.length>1?x.path.join(" \u2192 "):(x.who||[]).join(", "))+'</div><div style="font-size:15px;opacity:.8">'+x.done+'/'+x.people+' complete</div><div class="msg" id="tmm-'+esc(x.id)+'"></div></div>';};return (L.length?'<h3 style="margin:18px 18px 6px;color:var(--navy)">Sent out</h3><div class="list">'+L.map(one).join("")+'</div>':'')+(F.length?'<details style="margin:10px 18px;color:var(--navy)"><summary style="cursor:pointer;font-weight:600;padding:6px 0">Finished ('+F.length+')</summary><div class="list" style="margin:0 -18px">'+F.map(one).join("")+'</div></details>':'');}
/* 27 Oct (Rich: "the button do sort of work, but they are not responsive and becaus of lag, then the user hits them more than needed"; "make it a drop down"; "there should be a default to 1"): the team size is a drop down (default 1); a pick shows at once and goes to the server through the outbox */
/* 1 Nov (Rich: "T3 worked.  so whatever that was is the solution"): on Android a text with a number opens through the intent link, as test T3 */window.anSms=function(h){try{var m=/^sms:([^?&]*)[?&]*(.*)$/.exec(h);if(!m||!/Android/i.test(navigator.userAgent||""))return h;var n=decodeURIComponent(m[1]).replace(/[^0-9+]/g,"");if(!n)return h;var q=m[2].split("&"),b="";for(var i=0;i<q.length;i++)if(/^body=/.test(q[i])){b=q[i].slice(5);break;}return "intent://"+n+"#Intent;scheme=smsto;action=android.intent.action.SENDTO;S.sms_body="+b+";end";}catch(e){return h;}};
function soWire(){/* 1 Nov (Rich: "i want the tax back x on all books sent.  then if i take them back, they show up in mybooks and i can do a give back"): the X takes the book back (rpc vTakeBack through the outbox); it leaves Sent out at once and is in My Books on the next refresh */[].forEach.call(document.querySelectorAll("[data-tbk]"),function(btn){btn.onclick=function(){var id=btn.getAttribute("data-tbk");obAdd("vTakeBack",[PID,id]);if(S&&S.sentOut)S.sentOut=S.sentOut.filter(function(y){return y.id!==id;});show("mine");};});[].forEach.call(document.querySelectorAll("[data-tms]"),function(sel){sel.onchange=function(){var id=sel.getAttribute("data-tms"),k=Number(sel.value)||1,x=((S&&S.sentOut)||[]).filter(function(y){return y.id===id;})[0];if(!x||x.team===k)return;x.team=k;obAdd("vSendTeam",[PID,id,k]);};});}
function bkOf(id){return (S.books||[]).filter(function(b){return b.id===id;})[0];}
function bkWire(){[].forEach.call(document.querySelectorAll("[data-bs]"),function(x){x.onclick=function(){bkSend(x.getAttribute("data-bs"));};});
 [].forEach.call(document.querySelectorAll("[data-bx]"),function(x){x.onclick=function(){var b=bkOf(x.getAttribute("data-bx"));if(!b)return;obAdd("vSendCancel",[PID,b.id]);delete b.sent;sndPut(b.id,{x:1,until:Date.now()+600000});show("mine");};});
 [].forEach.call(document.querySelectorAll("[data-bn]"),function(x){x.onclick=function(){bkNick(x.getAttribute("data-bn"));};});
 /* 28 Oct (Rich: "make the circle i complete"): everything about the book, as the server lists it */
 [].forEach.call(document.querySelectorAll("[data-bi]"),function(x){x.onclick=function(){var b=bkOf(x.getAttribute("data-bi"));if(!b||!b.info)return;sheet('<h3>'+esc((ML[b.mode]||"")+" book")+'</h3><div style="font-size:15px;line-height:1.45;text-align:left">'+b.info.map(function(r){return '<div style="display:flex;gap:10px;padding:6px 0;border-bottom:1px solid rgba(0,0,0,.08)"><span style="min-width:96px;opacity:.65">'+esc(r[0])+'</span><span style="flex:1;word-break:break-word">'+esc(r[1])+'</span></div>';}).join("")+'</div><button class="btn alt" id="bix">Close</button>');var c=$("bix");if(c)c.onclick=shut;};});}
/* 26 Oct (Rich: "caching the people search ... better if it was instant"): the whole list comes once when Send opens (sPeopleAll, 99zzzzy), kept
   in this page's memory only, and each name typed is found in it at once; until it is here the box says Loading names (and if it cannot come,
   the search asks the server as before) */
var PPLA=null,PPLP=null;
function ppLoad(){if(PPLA||PPLP)return PPLP;PPLP=call("sPeopleAll",[]).then(function(r){if(r&&r.ok&&Array.isArray(r.people)){PPLA=r.people;window.RST.mark("names in "+PPLA.length);}else PPLP=null;return PPLA;},function(){PPLP=null;return null;});return PPLP;}
function ppHit(v){var ws=String(v||"").toLowerCase().replace(/\s+/g," ").trim().split(" ");return PPLA.filter(function(p){var n=(String(p.name||"")+" "+String(p.first||"")).toLowerCase();return ws.every(function(w){return n.indexOf(w)>=0;});}).slice(0,12);}
function ppFind(v){if(PPLA)return Promise.resolve({ok:true,people:ppHit(v)});var w=ppLoad();return (w||Promise.resolve(null)).then(function(L){return L?{ok:true,people:ppHit(v)}:call("sInvitePeople",[v]);});}
function bkSend(id){var b=bkOf(id);if(!b)return;BUSY=0;if(PASS)ppLoad();
 /* 26 Oct (Rich: "use the people search on the share so that (1) you can prepopulate the # in the text and (2) ... who it was sent to"; "link to a person object"): find the person (sInvitePeople, signed in); their key goes with the send, their cell into the text */var PK=null;
 /* 26 Oct (Rich: "you have a number in your hand and this should work exactly the same way" as the text blast book; "update the client graphic immediately and let status update sync later"): with a person picked, each hours button is the text link itself (as the book's Text button): the tap opens the text app, the send goes into the outbox (vSendRec), the book shows Pending at once. The send link is in hand (b.sk, from Home or the new book; else asked now, 99zzzzo) */
 var SKE="";if(!b.sk)call("vSendKey",[PID,b.id]).then(function(r){if(r&&r.ok&&r.sk){b.sk=r.sk;hrefs();if($("bsm")&&$("bsm").textContent==="One moment...")$("bsm").textContent="";return;}SKE=(r&&r.msg)||"Please try again.";if($("bsm"))$("bsm").textContent=SKE;window.RST.mark("send: no link ("+SKE+")");},function(e){SKE=(e&&e.message)||"Please try again.";if($("bsm"))$("bsm").textContent=SKE;window.RST.mark("send: no link ("+SKE+")");});
 sheet('<h3>Send this book</h3>'+(PASS?'<label>Find</label><input id="bsf" maxlength="60" autocomplete="off" placeholder="Start typing a name"><div id="bsl"></div><label id="bst" hidden style="display:flex;align-items:center;gap:10px;margin:10px 0;font-size:16px"><input type="checkbox" id="bstc" style="width:22px;height:22px;margin:0"> Trusted</label>':'')+'<div style="display:flex;gap:6px;align-items:center;margin:12px 0 8px;font-size:15px"><span style="white-space:nowrap">Expires</span>'+[24,72,120,240].map(function(h){return '<button type="button" class="btn'+(h===24?'':' alt')+'" data-bh="'+h+'" style="flex:1;margin:0;padding:6px 0;min-height:0;font-size:14px">'+(h/24)+' day</button>';}).join("")+'</div>'+(b.mode==="text"?'<div style="display:flex;align-items:center;gap:10px;margin:8px 0 12px;font-size:15px">Team size <select id="btm" style="height:32px;border:1px solid var(--navy);background:#fff;border-radius:8px;padding:0 8px;font-size:15px;color:inherit"><option value="1" selected>1</option><option value="2">2</option><option value="3">3</option></select></div>':'')+'<a class="btn" id="bgo" target="_top" href="#" style="display:block;text-align:center;text-decoration:none;box-sizing:border-box">Send text</a><div class="msg" id="bsm"></div><button class="btn alt" id="bsx">Cancel</button>');
 $("bsx").onclick=shut;
 /* 27 Oct (Rich: "make a simple drop down default to 1 called team size"; "make the duration row into 1 day, 3 day, 5 day, 10 day. get it on one line"; "1 day is default"; "when I hit 3 days, you actually put the text link on that button"): the duration is chosen on one row (1 day first), Team size is a drop down (1), and only Send text opens the text app */
 var H=24;[].forEach.call(document.querySelectorAll("[data-bh]"),function(x){x.onclick=function(e){e.preventDefault();H=Number(x.getAttribute("data-bh"))||24;[].forEach.call(document.querySelectorAll("[data-bh]"),function(y){y.className="btn"+(y===x?"":" alt");});hrefs();};});
 function txt(h){var nm=String(S.sf||S.first||"").trim(),cy=String(S.scty||"").trim();/* 26 Oct (Rich: "make the message Hi, Rich from the <County Name> County GOP"; "how about This is Rich from..."): the sender's county from Home (99zzzzu); none for a guest */return "Hi! "+(nm?"This is "+nm+(cy?" from the "+cy+" County GOP":"")+". I'm":"I'm")+" inviting you to help save Michigan by reaching Republicans who tend to skip midterms.\n\nTap the card to start.\n\nThis invite expires in "+(h>=72?h/24+" days":h+" hours")+" because we are running out of time.\n\n"+(b.id?"Book ID = "+(b.code||b.id)+"\n\n":"")+location.origin+"/r/?s="+b.sk;}  /* 26 Oct (Rich: "book id = xxxxx"; "please move the book id to above the link"; on "Book ID = 38-sjps Text Rich": "that is not a book id"): the Book ID itself (its key), never a name, then the link last */
 function ph(){return PK&&PK.phone?String(PK.phone).replace(/[^0-9+]/g,""):"";}
 function hrefs(){var a=$("bgo");if(a)a.href=b.sk&&ph()?anSms("sms:"+ph()+"?&body="+encodeURIComponent(txt(H))):"#";}
 hrefs();
 if($("bsf")){var BST=null,BSQ=0;$("bsf").oninput=function(){PK=null;hrefs();if($("bst")){$("bst").hidden=true;$("bstc").checked=false;}clearTimeout(BST);var v=$("bsf").value.trim();if(v.length<2){$("bsl").innerHTML="";return;}/* 27 Oct (Rich: "you should indicate while you are kachunking") */$("bsl").innerHTML='<div class="msg" style="color:var(--navy);opacity:.6">Searching...</div>';BST=setTimeout(function(){var g=++BSQ;ppFind(v).then(function(r){if(g!==BSQ)return;if(!r||!r.ok){$("bsl").innerHTML='<div class="msg">'+esc((r&&r.msg)||"Search did not work. Try again.")+'</div>';return;}var L=(r.people||[]).filter(function(x){return x.k;});
   $("bsl").innerHTML=L.map(function(x,i){return '<button type="button" class="btn alt" data-sp="'+i+'" style="text-align:left;font-size:15px;padding:10px 14px">'+esc(x.name)+' <small style="opacity:.6">'+esc(x.badge)+(x.where?' · '+esc(x.where):'')+'</small></button>';}).join("");
   [].forEach.call(document.querySelectorAll("[data-sp]"),function(b2){b2.onclick=function(){var x=L[Number(b2.getAttribute("data-sp"))];PK={k:x.k,name:x.name,phone:x.phone||""};$("bsf").value=x.name;$("bsl").innerHTML="";hrefs();if($("bst")){var tg=x.badge==="TG"||x.trusted===true;$("bst").hidden=false;$("bst").style.display=tg?"none":"flex";$("bstc").checked=tg;}/* 27 Oct (Rich: "the check box should pop up either prefilled or only popup if they are not trusted"): a Trusted person's box is ticked and not shown */window.RST.mark("person picked"+(ph()?"":" (no cell)"));};});},function(e){if(g===BSQ)$("bsl").innerHTML='<div class="msg">Search did not work. Try again.</div>';});},PPLA?0:300);if(!PPLA&&v.length>=2)$("bsl").innerHTML='<div class="msg" style="display:flex;align-items:center;gap:8px"><span class="spin" style="width:16px;height:16px;border-width:3px;margin:0"></span>Loading names\u2026</div>';};}
 (function(x){x.onclick=function(e){var h=H,TM=$("btm")?Number($("btm").value)||1:1;
  if(!b.sk){e.preventDefault();$("bsm").textContent=SKE||"One moment...";window.RST.mark("send: no link yet");return;}
  if(b.sent){e.preventDefault();return;}
  var sk=b.sk,t=txt(h),p=ph(),pk=PK,tr=!!(PK&&$("bstc")&&$("bstc").checked);
  /* 26 Oct (Rich: "i ... hit send wo a number or a person and then hit close and it put it in pending state instead of available"; "do not assume the happy path"): the book is Pending only when the text goes: a number tapped (the text app opens, as the book's Text button), or the share sheet's Send that shares; Close, Cancel, or a share cancelled leaves it as it was */
  var put=function(){if(b.sent)return;delete b.sk;var kp=false;obAdd("vSendRec",[PID,sk,h,pk?pk.k:"",tr,TM,kp],"send:"+b.id);b.sent={until:Date.now()+h*3600000,h:h,to:pk?pk.name:"",team:TM,keep:kp};sndPut(b.id,b.sent);};
  if(p){put();window.RST.mark("text tapped");setTimeout(function(){shut();show("mine");},400);return;}   /* the tap opens the text app (the href) */
  e.preventDefault();window.RST.mark("send: share sheet");BUSY=0;
  sheet('<h3>Send this book</h3><button class="btn" id="shs">Send</button><button class="btn alt" id="shx">Close</button>');
  $("shx").onclick=function(){window.RST.mark("send: closed, not sent");shut();};
  $("shs").onclick=function(){if(navigator.share){navigator.share({text:t}).then(function(){put();window.RST.mark("send: shared");show("mine");},function(){window.RST.mark("send: share cancelled, not sent");});shut();return;}
   put();window.RST.mark("send: text app (no share)");shut();show("mine");location.href="sms:?&body="+encodeURIComponent(t);};};})($("bgo"));}
function bkNick(id){var b=bkOf(id);if(!b)return;BUSY=0;
 sheet('<h3>Nickname</h3><input id="bnn" maxlength="40" value="'+esc(b.nick||"")+'"><button class="btn" id="bns">Save</button><button class="btn alt" id="bnx">Cancel</button>');
 $("bnx").onclick=shut;$("bnn").focus();
 $("bns").onclick=function(){var n=$("bnn").value.replace(/\s+/g," ").trim().slice(0,40);obAdd("vNick",[PID,b.id,n]);if(!b.own)b.own=b.nick;b.nick=n||b.own;shut();show("mine");};}
// ---- Configure Campaign, under the profile (Rich, 25 Oct; 99zzzzc configure.js): a campaign's admins send their files (each button with its
// (i)) and write About [Candidate]. Files go up in 4 MiB pieces, one after another (the pipe), into Imported Files; the Owner is emailed. About
// goes to the Owner for approval: this phone texts the Owner the link.
/* Rich, 25 Oct: "put it in the cirlce i and limit to 1 line of short explain" (every (i): one short line) */
var CFGI={ABEV:"In GOP Data Center, export your district as List Style: ABEV List, CSV."};   /* Voter Book: its line says it all (its (i), "voter ID or full address", no longer matched) */
/* 25 Oct (Rich: "get rid of all that junk under DCE  and just put under the title:  Select all,  No Filters.   Then under Target put Optional Filtered List form GOP Data Center"): a line under the title; the (i) only where there is more to say */
var CFGS={GOPX:"Select all, No Filters.",TGT:"Optional Filtered List from GOP Data Center",ABEV:"Used for Ballot Chasing",VBK:"Optional: upload any file with voters contacted already. Must include the GOP Data Center Voter Key."};   /* Rich, 25 Oct: "in the biline:  must include gop data center voter key" */   /* Rich, 25 Oct: "under Latest ABEV, the biline is 'Used for Ballot Chasing'" */
/* 5 Nov (Rich: "the code must live on, but it does not need to be associated with those pages...it is part of user management"):
   Register on redshift.vote. The registration wizard is the server's own (1 register.js, through 99zzzzzzzzzzzzzzzz regpage.js regPage),
   drawn in a frame on this page with the site's pass; its calls go to the server the same way this page's do. */
function regOpen(ref){if(!PASS)return signIn(function(){regOpen(ref);});
 frame('<div class="list"><div class="spin"></div></div>',true,"Register");
 call("regPage",[ref||""]).then(function(r){
  if(!r||!r.ok)return frame('<div class="note bad">'+esc((r&&r.msg)||"Please try again.")+'</div>',true,"Register");
  if(r.done){try{history.replaceState(null,"","/");}catch(e){}return location.replace("/");}
  if(r.pending)return frame('<div class="note">'+esc(r.msg)+'</div>',true,"Register");
  frame('<div id="regw"></div>',true,"Register");var f=document.createElement("iframe");f.title="Register";f.style.cssText="display:block;width:100%;border:0;min-height:70vh;border-radius:12px;background:#000";$("regw").appendChild(f);
  var shim='<script>var RS_API='+JSON.stringify(API)+',RS_P='+JSON.stringify(PASS)+';function busy(){}function RUN(){var ok,no,o={withSuccessHandler:function(x){ok=x;return o;},withFailureHandler:function(x){no=x;return o;},rpc:function(fn,args){fetch(RS_API,{method:"POST",body:JSON.stringify({fn:fn,args:args||[],p:RS_P}),credentials:"omit"}).then(function(x){return x.text();}).then(function(t){var j=null;try{j=JSON.parse(t);}catch(e){}if(!j){var er=new Error("Red Shift is busy. Please try again.");er.busy=1;if(no)no(er);return;}if(j.ok){if(ok)ok(j.result);}else if(no)no(new Error(j.error||"Server error"));},function(e){e.busy=1;if(no)no(e);});}};return o;}<\/script>';
  f.srcdoc='<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><base href="https://redshift.vote/" target="_top">'+shim+'</head><body>'+r.html+'</body></html>';
  var fit=function(){try{var h=f.contentDocument&&f.contentDocument.body?f.contentDocument.body.scrollHeight:0;if(h)f.style.height=Math.max(420,h+24)+"px";}catch(e){}};f.onload=function(){fit();setInterval(fit,800);};
 },function(e){frame('<div class="note bad">'+esc(e.message)+'</div>',true,"Register");});}
var CFG=null,CFGC=null;
/* 5 Nov (Rich: "so why would you not be planning to move the scoring constants"; "if home has the dashboard and the dashboard depends on
   those, why are we even having this discussion"): Campaign Analytics, the campaign's scoring and dashboard constants (2 Momentos > Walk
   Settings, 99zzzzzzzzzzzzzzz analytics.js sAnalyticsSave), each with its source under a circle i */
/* 5 Nov (Rich: "keep hidden until we are ready"): set cfgAnHtml.on=true to show it */
function cfgAnHtml(c){var a=c.an;if(!cfgAnHtml.on||!a||!a.length)return "";var sec=null,h='';
 a.forEach(function(x,i){if(x.sec!==sec){var was=sec;sec=x.sec;if(sec)h+='<div style="font-size:13px;font-weight:700;opacity:.7;margin:14px 0 2px">'+esc(sec)+'</div>';else if(was)h+='<div style="border-top:1px solid #DDE2EE;margin:14px 0 2px"></div>';}
  h+='<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><div style="flex:1;font-size:14px">'+esc(x.k)+'</div>'+(x.src?'<button type="button" data-ai="'+i+'" aria-label="Source" style="width:24px;height:24px;border-radius:50%;border:1px solid var(--navy);background:#fff;color:var(--navy);font:700 13px Georgia,serif;flex:none">i</button>':'')+
   '<input data-an="'+i+'" inputmode="decimal" value="'+esc(x.v===null||x.v===undefined?"":String(x.v))+'" style="width:96px;flex:none;text-align:right;margin:0"></div>'+
   (x.src?'<div data-ax="'+i+'" hidden style="font-size:13px;line-height:1.4;color:#333;margin-top:4px">'+esc(x.src)+'</div>':'');});
 return '<details class="lk" style="padding:12px 16px"><summary style="cursor:pointer"><b style="display:inline">Campaign Analytics</b></summary>'+h+'<div class="msg" id="anm"></div><button class="btn" id="ans" style="margin-top:12px">Save</button></details>';}
function cfgAnWire(c){var a=c.an;if(!a||!$("ans"))return;
 [].forEach.call(document.querySelectorAll("[data-ai]"),function(b){b.onclick=function(){var x=document.querySelector('[data-ax="'+b.getAttribute("data-ai")+'"]');if(x)x.hidden=!x.hidden;};});
 $("ans").onclick=function(){var ch=[];[].forEach.call(document.querySelectorAll("[data-an]"),function(inp){var x=a[Number(inp.getAttribute("data-an"))],v=inp.value.trim(),o=x.v===null||x.v===undefined?"":String(x.v);if(v!==o)ch.push({k:x.k,v:v});});
  if(!ch.length){$("anm").textContent="Nothing changed.";return;}$("anm").textContent="Saving...";
  call("sAnalyticsSave",[c.id,ch]).then(function(r){if(r&&r.an)c.an=r.an;if(!r||!r.ok){cfgDraw();$("anm").textContent=(r&&r.msg)||"Please try again.";var d=document.querySelector("details.lk");if(d)d.open=true;return;}cfgDraw();var d2=document.querySelector("details.lk");if(d2)d2.open=true;$("anm").textContent="Saved.";},function(e){$("anm").textContent=e.message;});};}

function cfgOpen(){frame('<div class="list"><div class="spin"></div></div>',true,"Configure Campaign");call("sConfig",[]).then(function(r){if(!r.ok)return frame('<div class="note bad">'+esc(r.msg||"Please try again.")+'</div>',true,"Configure Campaign");CFG=r;var c0=CFGC||LS.get("rs_el");CFGC=c0&&r.camps.some(function(c){return c.id===c0;})?c0:r.camps[0].id;cfgDraw();},function(e){frame('<div class="note bad">'+esc(e.message)+'</div>',true,"Configure Campaign");});}
function cfgDraw(){var c=CFG.camps.filter(function(x){return x.id===CFGC;})[0],A=c.about||{};
 var row=function(t){return '<div class="lk" style="padding:12px 16px"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><b>'+esc(t.label)+'</b>'+(CFGS[t.k]?'<div style="font-size:14px;opacity:.75;margin-top:2px">'+esc(CFGS[t.k])+'</div>':'')+'</div>'+(CFGI[t.k]?'<button type="button" class="ii" data-ci="'+t.k+'" aria-label="How" style="width:28px;height:28px;border-radius:50%;border:1px solid var(--navy);background:#fff;color:var(--navy);font:700 15px Georgia,serif">i</button>':'')+'<label class="btn alt" style="width:auto;margin:0;padding:8px 14px;font-size:15px">Upload<input type="file" data-cu="'+t.k+'" hidden></label></div><div data-cx="'+t.k+'" hidden style="white-space:pre-line;font-size:14px;line-height:1.45;margin-top:8px;color:#333">'+esc(CFGI[t.k]||"")+'</div><div class="msg" data-cm="'+t.k+'"></div>'+(t.k==="GOPX"?'<button type="button" class="lnk" id="cfh">Or use a file Red Shift already has</button>':'')+'</div>';};
 frame('<div class="cfgv"><style>#app .reg{display:none}.cfgv label:not(.btn){display:block;margin:12px 0 4px;font-size:14px;font-weight:600}.cfgv input:not([type=file]),.cfgv select,.cfgv textarea{display:block;width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #DDE2EE;border-radius:12px;font:inherit;font-size:16px;background:#fff}.cfgv input[type=file]:not([hidden]){display:block;margin:4px 0}.cfgv .msg:empty{display:none}.cfgv .lk>b{display:block}</style>'+(CFG.camps.length>1?'<div class="lk" style="padding:12px 16px"><label style="margin-top:0">Campaign</label><select id="cfc">'+CFG.camps.map(function(x){return '<option value="'+esc(x.id)+'"'+(x.id===CFGC?' selected':'')+'>'+esc(x.label)+'</option>';}).join("")+'</select></div>':'<div class="note">'+esc(c.label)+'</div>')+
  CFG.types.map(row).join("")+cfgAnHtml(c)+
  (c.candidate?'':'<div class="lk" style="padding:12px 16px"><b>Candidate</b><div style="font-size:14px;opacity:.75;margin-top:2px">No candidate is set for this campaign yet.</div><label>Candidate\'s full name</label><input id="ccn" maxlength="80"><div class="msg" id="ccm"></div><button class="btn" id="ccs">Save</button></div>')+'<div class="lk" style="padding:12px 16px"><b>About '+esc(c.candidate||'the candidate')+'</b>'+(A.status?'<div style="font-size:13px;opacity:.7;margin-top:2px">'+esc(A.status)+(A.notes?': '+esc(A.notes):'')+'</div>':'')+
  '<label>Photo</label>'+(A.photo?'<img src="'+esc(A.photo)+'" alt="" style="max-width:120px;border-radius:10px;display:block;margin:4px 0">':'')+'<input type="file" id="cap" accept="image/*">'+
  '<label>About the candidate</label><textarea id="cat" rows="5" maxlength="1500" style="width:100%;box-sizing:border-box;font:inherit;padding:10px;border-radius:12px;border:1px solid #DDE2EE">'+esc(A.text||"")+'</textarea>'+
  '<label>Website</label><input id="caw" maxlength="300" value="'+esc(A.web||"")+'" placeholder="https://"><label>Facebook page</label><input id="caf" maxlength="300" value="'+esc(A.fb||"")+'" placeholder="https://facebook.com/">'+
  '<div class="msg" id="cam"></div><button class="btn" id="cas">Send for approval</button></div>'+
  (c.files.length?'<div class="lk" style="padding:12px 16px"><b>Sent</b>'+c.files.map(function(f){return '<div style="font-size:14px;margin-top:6px">'+esc(f.file)+' <small style="opacity:.65">'+esc(f.type)+' · '+esc(f.status)+(f.on?' · '+esc(f.on):'')+'</small></div>';}).join("")+'</div>':'')+'</div>',true,"Configure Campaign");
 if($("cfc"))$("cfc").onchange=function(){CFGC=$("cfc").value;cfgDraw();};
 [].forEach.call(document.querySelectorAll("[data-ci]"),function(b){b.onclick=function(){var x=document.querySelector('[data-cx="'+b.getAttribute("data-ci")+'"]');x.hidden=!x.hidden;};});
 [].forEach.call(document.querySelectorAll("[data-cu]"),function(inp){inp.onchange=function(){var f=inp.files&&inp.files[0],k=inp.getAttribute("data-cu");inp.value="";if(!f)return;
  /* 25 Oct (Rich: "an export wo voter key is kinda not cool"; "if a a CA imports an export file wo a voter key, they get a dialog saying try again"): the file is looked at on the phone first */
  if(!CFGK[k])return cfgUp(c.id,k,f);var m=document.querySelector('[data-cm="'+k+'"]');m.textContent="Checking the file...";
  cfgHasKey(f).then(function(ok){m.textContent="";if(ok!==false)return cfgUp(c.id,k,f);BUSY=0;
   sheet('<h3>No Voter Key</h3><p>'+esc(f.name)+' has no GOP Data Center Voter Key column. Export it again from GOP Data Center with the Voter Key, then upload that file.</p><button class="btn" id="cky">Try again</button><button class="btn alt" id="ckn">Cancel</button>');
   $("ckn").onclick=shut;$("cky").onclick=function(){shut();inp.click();};});};});
 $("cas").onclick=function(){cfgAbout(c);};if($("cfh"))$("cfh").onclick=function(){cfgHave(c);};
 /* 25 Oct (Rich: "if it has not been configured, allow the CA to specifiy name"): a campaign with no candidate gets one here (99zzzzc sCandidate) */
 if($("ccs"))$("ccs").onclick=function(){var n=$("ccn").value.trim();if(n.length<3){$("ccm").textContent="Type the candidate's full name.";return;}$("ccm").textContent="One moment...";call("sCandidate",[c.id,n]).then(function(r){if(!r.ok){$("ccm").textContent=r.msg||"Please try again.";return;}c.candidate=r.candidate;cfgDraw();},function(e){$("ccm").textContent=e.message;});};cfgAnWire(c);}
/* 25 Oct (Rich: "they at least much approve the use of a file we have if they choose not to import an export"; "do a warning and encourage the CA
   to do their own import...or at least flag them"): the exports Red Shift has; the admin approves one after the warning (99zzzzh sCfgUseFile) */
function cfgHave(c){busy("One moment...");call("sCfgFiles",[c.id]).then(function(r){if(!r.ok)return oops(r.msg||"Please try again.");BUSY=0;
 if(!r.files.length)return oops("Red Shift has no files to offer. Please import your export.");
 sheet('<h3>Files Red Shift has</h3>'+r.files.map(function(f){return '<button class="btn alt" data-cf="'+esc(f.id)+'">'+esc(f.name)+'<br><small style="opacity:.7">'+esc(f.mb+" MB \u00b7 "+f.when)+'</small></button>';}).join("")+'<button class="btn alt" id="cfx">Close</button>');
 $("cfx").onclick=shut;[].forEach.call(document.querySelectorAll("[data-cf]"),function(b){b.onclick=function(){var f=r.files.filter(function(x){return x.id===b.getAttribute("data-cf");})[0];
  sheet('<h3>Use '+esc(f.name)+'?</h3><p>Your own GOP Data Center export is best: it is current and covers exactly your district. If you use this file instead, your campaign is marked as not using its own import.</p><button class="btn" id="cfy">Use this file</button><button class="btn alt" id="cfn">Cancel</button>');
  $("cfn").onclick=shut;$("cfy").onclick=function(){busy("One moment...");call("sCfgUseFile",[c.id,f.id]).then(function(x){BUSY=0;if(!x.ok)return oops(x.msg||"Please try again.");
   try{if(S&&S.cs)S.cs.list.forEach(function(y){if(y.id===c.id&&x.ready){y.ready=true;y.q=x.q||"";if(LS.get("rs_el")===c.id&&y.q){LS.set("rs_q",y.q);QN=y.q;}}});}catch(e){}
   sheet('<h3>'+(x.ready?'Ready':'Done')+'</h3><p style="text-align:center">'+esc(x.msg)+'</p><button class="btn" id="cfok">OK</button>');$("cfok").onclick=function(){shut();cfgOpen();};},function(e){oops(e.message);});};};});},function(e){oops(e.message);});}
/* the uploads that must carry the GOP Data Center Voter Key; cfgHasKey(file) -> true | false | null (could not tell: the upload goes on) */
var CFGK={GOPX:1,TGT:1,VBK:1};
function cfgKeyIn(t){var l=String(t||"").split(/\r?\n/)[0]||"";return l.split(/[,\t;|]/).some(function(h){return h.replace(/["'\s_\-]/g,"").toLowerCase()==="voterkey";});}
function cfgZip(done){if(window.JSZip)return done(true);var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=function(){done(true);};s.onerror=function(){done(false);};document.head.appendChild(s);}
function cfgHasKey(f){var n=String(f.name||"").toLowerCase();
 if(/\.(csv|txt|tsv)$/.test(n))return f.slice(0,65536).text().then(cfgKeyIn,function(){return null;});
 if(/\.(zip|xlsx)$/.test(n))return new Promise(function(res){cfgZip(function(ok){if(!ok)return res(null);JSZip.loadAsync(f).then(function(z){
   if(/\.zip$/.test(n)){var c=Object.keys(z.files).filter(function(k){return /\.(csv|txt)$/i.test(k);})[0];if(!c)return res(null);
    var got="",st=z.file(c).internalStream("string");st.on("data",function(t){got+=t;if(got.indexOf("\n")>=0){st.pause();res(cfgKeyIn(got));}}).on("end",function(){res(cfgKeyIn(got));}).on("error",function(){res(null);}).resume();return;}
   /* a workbook: the header words are in its shared strings (or written inline in the first sheet) */
   var ss=z.file("xl/sharedStrings.xml"),s1=z.file("xl/worksheets/sheet1.xml");
   Promise.all([ss?ss.async("string"):"",s1?s1.async("string"):""]).then(function(a){var t=(a[0]+a[1]).replace(/<[^>]+>/g," ");res(/(^|\s)voter\s?_?key(\s|$)/i.test(t));},function(){res(null);});
  },function(){res(null);});});});
 return Promise.resolve(null);}
// the pipe: 4 MiB pieces, one after another; a piece that fails is sent again (3 tries, then the upload stops and says so)
function cfgUp(el,k,f){var m=document.querySelector('[data-cm="'+k+'"]'),PS=4194304,t0=Date.now();m.textContent="Starting...";
 call("sCfgUpStart",[{el:el,type:k,name:f.name,size:f.size,mime:f.type||"application/octet-stream"}]).then(function(r){if(!r.ok){m.textContent=r.msg||"Please try again.";return;}
  var send=function(at,tries){var b=f.slice(at,Math.min(f.size,at+PS)),rd=new FileReader();rd.onload=function(){var b64=String(rd.result).replace(/^data:[^,]*,/,"");
    call("sCfgUpPart",[at,b64]).then(function(x){if(!x.ok){if(tries<3)return setTimeout(function(){send(at,tries+1);},2000);m.textContent=x.msg||"The upload stopped. Please try again.";return;}
     if(x.done){m.textContent="Received.";BUSY=0;sheet('<h3>Received</h3><p style="text-align:center">We will send you a message when your campaign is ready.</p><button class="btn" id="cfok">OK</button>');$("cfok").onclick=function(){shut();cfgOpen();};return;}
     var nx=x.next||at+b.size;m.textContent=Math.floor(nx*100/f.size)+"% sent";send(nx,0);},function(){if(tries<3)return setTimeout(function(){send(at,tries+1);},3000);m.textContent="No connection. The upload stopped; please try again.";});};
   rd.onerror=function(){m.textContent="This file could not be read.";};rd.readAsDataURL(b);};
  send(0,0);},function(e){m.textContent=e.message;});}
// a photo: made 800 px wide at most (a JPEG), then About goes for approval; the Owner gets the link by text from this phone
function cfgAbout(c){var m=$("cam"),pf=$("cap").files&&$("cap").files[0];m.textContent="One moment...";
 var go=function(ph){call("sAboutSave",[c.id,{text:$("cat").value,web:$("caw").value,fb:$("caf").value,photo:ph}]).then(function(r){if(!r.ok){m.textContent=r.msg||"Please try again.";return;}m.textContent="";
   var t=r.body+"\n\n"+r.link;BUSY=0;sheet('<h3>Send for approval</h3><button class="btn" id="cat2">Text it</button><button class="btn alt" id="catx">Close</button>');
   $("cat2").onclick=function(){location.href=anSms("sms:"+(r.to||"")+"?&body="+encodeURIComponent(t));shut();cfgOpen();};$("catx").onclick=function(){shut();cfgOpen();};},function(e){m.textContent=e.message;});};
 if(!pf)return go("");
 var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var w=Math.min(800,im.width),h=Math.round(im.height*w/im.width),cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(im,0,0,w,h);go(cv.toDataURL("image/jpeg",0.85));};im.onerror=function(){m.textContent="This photo could not be read.";};im.src=rd.result;};rd.readAsDataURL(pf);}
function optSheet(){BUSY=0;sheet('<h3>Record DNC / DNT</h3><label>Ref code (at the bottom of the text)</label><input id="ocx" maxlength="5" autocapitalize="characters" autocomplete="off" style="text-transform:uppercase"><div class="msg" id="ocm"></div><div class="szs"><button type="button" class="btn alt" data-oc="dnc">DNC</button><button type="button" class="btn alt" data-oc="dnt">DNT</button></div><button class="btn alt" id="ocb">Close</button>');
 $("ocb").onclick=shut;$("ocx").focus();
 [].forEach.call(document.querySelectorAll("[data-oc]"),function(b){b.onclick=function(){var kind=b.getAttribute("data-oc"),code=$("ocx").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,""),L=kind==="dnc"?"DNC":"DNT";
  if(!/^[A-Z0-9]{5}$/.test(code)){$("ocm").textContent="The Ref code is 5 letters and numbers.";return;}
  var q=ocQ();q.push({id:(Date.now().toString(36)+Math.random().toString(36).slice(2,8)),code:code,kind:kind});ocSet(q);
  sheet('<h3>Recorded</h3><p style="text-align:center">'+esc(L)+' for Ref code '+esc(code)+'.</p><button class="btn" id="ocd">OK</button>');$("ocd").onclick=shut;ocDrain();};});}
function ocQ(){try{return JSON.parse(LS.get("rs_ocq")||"[]")||[];}catch(e){return [];}}
function ocSet(q){try{if(q.length)LS.set("rs_ocq",JSON.stringify(q));else LS.del("rs_ocq");}catch(e){}}
var OCB=0;
function ocDrain(){var q=ocQ();if(!q.length||OCB)return;OCB=1;
 call("ocPost",[PID,q.slice(0,20)]).then(function(r){OCB=0;var res=(r&&r.res)||[],done={},bad=[];res.forEach(function(x){if(x.ok||x.bad){done[x.id]=1;if(x.bad)bad.push(x);}});
  ocSet(ocQ().filter(function(x){return !done[x.id];}));
  if(bad.length){var x=bad[0];BUSY=0;sheet('<h3>Check the Ref code</h3><p style="text-align:center">'+esc(x.code)+': '+esc(x.msg||"That code was not found.")+'</p><button class="btn" id="ocr">Try again</button><button class="btn alt" id="ocz">Close</button>');$("ocz").onclick=shut;$("ocr").onclick=function(){optSheet();$("ocx").value=x.code;};}
 },function(){OCB=0;});}
setTimeout(ocDrain,3000);document.addEventListener("visibilitychange",function(){if(!document.hidden)ocDrain();});
// Rich, 24 Oct: "fininished books should be auto released from mybooks"; "i had to go in and out for the CWT page to realize the book was
// actually done": a book page on this phone flags its book done (rs_bookdone:<id>, 97q) the moment nobody is left to text; here the flagged
// books leave this phone's list at once (and are let go on the server, 99zzzye vGiveBack), when the app opens or comes back to the front
// Rich, 24 Oct: "the mybook shows 4 doors left, but inside the book is 21/21": a walk book's count on My Books is the walk app's own count
// on this phone (34 qrwalk paint() writes rs_walkprog:<k>; rs_bookdone:k:<k> when every stop is done).
function wkOf(b){var m=/[?&]k=([A-Za-z0-9]+)/.exec(String(b.launch||""));return m?m[1]:"";}
function wpFix(b){if(b.mode!=="door")return;var k=wkOf(b),w=null;if(!k)return;try{w=JSON.parse(LS.get("rs_walkprog:"+k)||"null");}catch(e){w=null;}
 if(w&&w.t>0){b.total=w.t;b.left=Math.max(0,w.t-w.n);b.unit="doors";b.done=b.left===0;}}
function doneSweep(quiet){if(!S||!S.books||!S.books.length)return;var gone=[];
 S.books=S.books.filter(function(b){var k="rs_bookdone:"+b.id,wk=wkOf(b),k2=wk?"rs_bookdone:k:"+wk:"",f=null;try{f=localStorage.getItem(k)||(k2&&localStorage.getItem(k2));}catch(e){}if(!f)return true;gone.push(b.id);try{localStorage.removeItem(k);if(k2)localStorage.removeItem(k2);}catch(e){}return false;});
 gone.forEach(function(id){gbAdd(id);});
 if(gone.length&&!quiet&&CUR&&/^(home|new|mine)$/.test(CUR))show(CUR);}
document.addEventListener("visibilitychange",function(){if(!document.hidden)doneSweep();});addEventListener("pageshow",function(e){if(e&&e.persisted&&!$("sh").hidden){window.RST.mark("page restored: menu closed");BUSY=0;shut();}doneSweep();});
function sheet(h){$("shb").innerHTML=h;$("sh").hidden=false;}
/* 26 Oct (Rich: "the size picker on the new book menu is still stuck"; the Perf log, 6:29 PM: "touch 25" then "tap HTML", twice): the iPhone
   took the touch on the size button but sent the click to the page, so the button never ran. A touch that lifts on a menu's button or link
   and brings no click to it within 350 ms runs that button (once): every menu, not only the sizes */
/* 26 Oct (Rich: "my home page took 10 taps to go.  this happens when i share a book"): the bottom bar too (#tb), with or without a menu open;
   its touches and taps are marked, so the log shows where they went */
(function(){var P=null,lab=function(t){return t.id||t.getAttribute("data-sz")||t.getAttribute("data-bh")||(t.getAttribute("data-tb")?"bar "+t.getAttribute("data-tb"):"")||String(t.textContent||"").trim().slice(0,12);};
 var mine=function(x){if(!x||!x.closest)return null;var o=$("sh")&&!$("sh").hidden;return (o&&x.closest("#shb button,#shb a"))||x.closest("#tb button");};
 document.addEventListener("touchstart",function(e){try{var t=e.target&&e.target.closest?e.target.closest("#tb button"):null;if(t)window.RST.mark("touch "+lab(t));}catch(x){}},{capture:true,passive:true});
 document.addEventListener("pointerup",function(e){if(e.pointerType!=="touch")return;var t=mine(e.target);if(!t)return;var me=P={t:t};
  setTimeout(function(){if(P!==me)return;P=null;if(!t.isConnected||t.disabled)return;window.RST.mark("tap lost, run: "+lab(t));t.click();},350);},true);
 document.addEventListener("click",function(e){try{var t=e.target&&e.target.closest?e.target.closest("#tb button"):null;if(t)window.RST.mark("tap "+lab(t));else if(P&&P.t.closest("#tb"))window.RST.mark("tap "+((e.target||{}).id||(e.target||{}).tagName));}catch(x){}if(!P)return;var u=mine(e.target);if(u===P.t)P=null;},true);})();
function shut(){if(!$("sh").hidden)window.RST.mark("menu closed");$("sh").hidden=true;$("shb").innerHTML="";}
$("sh").onclick=function(e){if(e.target===$("sh")&&!BUSY)shut();};
var BUSY=0;
/* 26 Oct (Rich: "the size menue is stuck and i cannot do anything"): a spinner with no answer in 20 s closes with the busy message (the answer, if it comes later, still goes on) */
var BUSYN=0;function busy(t){BUSY=1;var n=++BUSYN;window.RST.mark("spinner: "+t);sheet('<div class="spin"></div><p style="text-align:center">'+esc(t)+'</p>');setTimeout(function(){if(BUSY&&BUSYN===n&&!$("sh").hidden&&$("shb").querySelector(".spin")){window.RST.mark("spinner: no answer in 20 s");oops("Red Shift is busy. Please try again.");}},20000);}
function oops(t){BUSY=0;sheet('<h3>Sorry</h3><p>'+esc(t)+'</p><button class="btn" id="sx">OK</button>');$("sx").onclick=shut;}
// ---- New Books: a name first (first name, last name, last 4 of the phone), then the book
/* 25 Oct (Rich: "a switch to switch to a campaitn and become that role"; "he cannot have the get book until he imports the export file"): the campaign
   bar on Home and New Books (the current campaign and your role there; tap to switch); a campaign with no list yet has no books (99zzzzh) */
function csCur(){var C=S&&S.cs;if(!C||!C.list.length)return null;var id=LS.get("rs_el")||C.cur;return C.list.filter(function(c){return c.id===id;})[0]||C.list.filter(function(c){return c.id===C.cur;})[0]||C.list[0];}
function csByCode(k){var C=S&&S.cs;return C?C.list.filter(function(c){return c.code===k;})[0]||null:null;}
function csUse(c){if(!c)return;LS.set("rs_el",c.id);if(c.q){LS.set("rs_q",c.q);QN=c.q;}else{LS.del("rs_q");QN="";}S.qbad=false;STAT=null;STATASK=0;}
/* the campaign the address names (if it is one of yours), else a list link's campaign */
function csRoute(){var C=S&&S.cs;if(!C||!C.list.length)return;if(W.camp){var c=csByCode(W.camp);if(c){if(W.q)LS.set("rs_el",c.id);else csUse(c);}}else if(W.q&&C.cur)LS.set("rs_el",C.cur);}
var CSUB={home:"",new:"/newbooks",mine:"/mybooks",dash:"/dashboard",links:"/links",cfg:"/configure"};
function csWant(id){var c=csCur();if(!c||!c.code||!(id in CSUB))return "";return "/"+c.code+"/"+c.rc+CSUB[id]+(id==="new"&&W.q?"/"+encodeURIComponent(W.q):"");}
/* every screen shows its address: /<campaign>/<role>/<page> */
function csPath(id,push){if(W.splash||W.pit)return;var u=csWant(id);if(!u||location.pathname.replace(/\/+$/,"")===u)return;try{if(push){history.pushState({p:id},"",u);NAVN++;}else history.replaceState(history.state,"",u);}catch(e){}}
/* 27 Oct (Rich: "i think my books needs to be per campaign"): My Books shows the books of the campaign in the bar (a book says its campaigns: b.els) */
function csBooks(){var c=csCur(),L=S.books||[];if(!c)return L;return L.filter(function(b){var e=b.els&&b.els.length?b.els:(b.el?[b.el]:null);return !e||e.indexOf(c.id)>=0;});}
function csBar(){var c=csCur();if(!c)return "";return '<button type="button" class="csb" id="csb">'+esc(c.label)+' \u00b7 '+esc(c.role)+(S.cs.list.length>1?' \u25be':'')+'</button>';}
function csGate(){var c=csCur();if(!c||c.ready)return "";return '<div class="note"><b>'+esc(c.label)+'</b> is not ready for books yet. '+(c.adm?'Import your GOP Data Center export in Configure Campaign, or choose a file Red Shift already has.</div><div class="list"><button class="btn" id="csg">Configure Campaign</button></div>':'Its Campaign Admin is setting it up.</div>');}
function csSheet(){var C=S.cs,c=csCur();if(!C||C.list.length<2)return;BUSY=0;
 sheet('<h3>Switch campaign</h3>'+C.list.map(function(x){return '<button class="btn'+(x.id===c.id?'':' alt')+'" data-cs="'+esc(x.id)+'">'+esc(x.label)+' <small style="opacity:.75">\u00b7 '+esc(x.role)+'</small></button>';}).join("")+'<button class="btn alt" id="csx">Close</button>');
 $("csx").onclick=shut;[].forEach.call(document.querySelectorAll("[data-cs]"),function(b){b.onclick=function(){var x=C.list.filter(function(y){return y.id===b.getAttribute("data-cs");})[0];if(!x)return;
  LS.set("rs_el",x.id);if(x.q){LS.set("rs_q",x.q);QN=x.q;}else{LS.del("rs_q");QN="";}S.qbad=false;STAT=null;STATASK=0;shut();csPath(CUR||"home",true);show(CUR||"home");};});}
document.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest("#csb,#csg");if(!t)return;if(t.id==="csb")csSheet();else{var c=csCur();if(c)CFGC=c.id;go("cfg");}});
function tap(m){var cc=csCur();if(cc&&!cc.ready)return show("new");if(!S.adm){if(PASS){location.href=S.regUrl||"/register/";return;}return signIn(function(){location.reload();});}
 // Rich, 19 Oct: "admin should get a pop up...is this a preview or are you taking this book as yours"; "admins can previuew the CWT scrresn wo claiming them"
 // 25 Oct (Rich: "get rid of book preview.  no need"): no Preview / Take a book choice for admins
 if(!S.named)return nameSheet(function(){tap(m);});size(m);}
// Rich, 24 Oct: "add a selection of 5, 25, 50, 75, 100 and let people choose what size of book they want ... The size of 5 is to be inviting":
// a book of this kind already held opens as before; otherwise the size first (the standard size, from the ready queue, is marked)
var SZ=[5,25,50,75,100],SZD={door:25,call:100,text:100};
function size(m,more){var k=m==="walk"?"door":m,hb=S.admin||more?null:S.books.filter(function(b){return b.mode===k&&!b.done;})[0];   /* 25 Oct (Rich: "n books of each kind for a total of 200 voters per kind"; "admin only.  non admin gets one of each"; the server holds the quota, 99zzzzb) */
 // Rich, 24 Oct: one book of each kind at a time; New Books with an unfinished one asks: open it, or give it back and get a new one ("that is smart")
 if(hb){sheet('<h3>Your '+esc(ML[k])+' book</h3><p style="text-align:center">'+(hb.left!=null?esc(hb.left+" "+(hb.unit||(k==="door"?"doors":"people"))+" left"):"")+'</p><button class="btn" id="hbo">Open my book</button><button class="btn alt" id="hbn">Give it back and get a new one</button>');
  $("hbo").onclick=function(){shut();build(m);};
  /* 6 Nov (Rich: "let's make it 3 total vs 1 of each"): under 3 books of their own, another; at 3, give one back first */
  if(S.max!=null&&(S.made||0)<S.max){$("hbn").textContent="Get another "+ML[k]+" book";$("hbn").onclick=function(){BUSY=0;shut();size(m,true);};return;}
  $("hbn").onclick=function(){if(!gbOk(hb.id))return;gbAdd(hb.id);BUSY=0;shut();size(m,true);};return;}
 sheet('<h3>'+esc(ML[k])+' book</h3><p style="text-align:center">'+(k==="door"?"How many doors?":"How many people?")+'</p><div class="szs">'+SZ.map(function(n){return '<button type="button" class="btn'+(n===SZD[k]?"":" alt")+'" data-sz="'+n+'">'+n+'</button>';}).join("")+'</div>');
 window.RST.mark("size menu: "+k);[].forEach.call(document.querySelectorAll("[data-sz]"),function(b){b.onclick=function(){window.RST.mark("size tapped: "+b.getAttribute("data-sz"));shut();build(m,Number(b.getAttribute("data-sz")));};});}
// give a book back (99zzzye vGiveBack): it comes off the phone and its voters not yet reached go back for other volunteers
var GBMSG="You have returned 2 books unfinished. To continue, please register";
function gbOk(id){var b=(S.books||[]).filter(function(x){return x.id===id;})[0],k=b&&b.mode;if(!b||b.done||!S.gbLeft||S.gbLeft[k]==null)return true;if(S.gbLeft[k]<=0){regSheet(GBMSG);return false;}S.gbLeft[k]--;return true;}
function giveBack(id){BUSY=0;sheet('<h3>Give back this book?</h3><p>The people you have not reached go back for other volunteers.</p><button class="btn" id="gby">Give it back</button><button class="btn alt" id="gbn">Keep it</button>');
 $("gbn").onclick=shut;$("gby").onclick=function(){if(!gbOk(id))return;gbAdd(id);BUSY=0;shut();show("mine");};}
// 25 Oct (Rich: "why does give back this book not just go into the outbox command que?  why does it wait on http"): a give-back is a command in
// the phone's outbox (rs_gbq), as DNC / DNT are (rs_ocq): the book leaves the phone at once and the outbox sends it, again until the server has
// it. A new book asked for meanwhile carries the give-backs still waiting, so the server lets them go first.
function gbQ(){try{return JSON.parse(LS.get("rs_gbq")||"[]")||[];}catch(e){return [];}}
function gbSet(q){try{if(q.length)LS.set("rs_gbq",JSON.stringify(q));else LS.del("rs_gbq");}catch(e){}}
function gbOut(){var q=gbQ();if(q.length&&S&&S.books)S.books=S.books.filter(function(b){return q.indexOf(b.id)<0;});}
var GBB=0;
/* 26 Oct (Rich: "that code is not in my books"; "i told you to update the client before putting on the slow pipe"): a book taken on this phone is
   kept here (rs_nb:<PID>) and stays in My Books whatever an older Home answer says, until Home lists it (then the server has it) or it is given back */
function nbG(){try{return JSON.parse(LS.get("rs_nb:"+(PID||""))||"{}")||{};}catch(e){return {};}}
function nbS(o){try{if(Object.keys(o).length)LS.set("rs_nb:"+(PID||""),JSON.stringify(o));else LS.del("rs_nb:"+(PID||""));}catch(e){}}
function nbPut(b){try{var o=nbG(),c={};Object.keys(b).forEach(function(k){if(k!=="walk")c[k]=b[k];});o[b.id]={b:c,at:Date.now()};nbS(o);}catch(e){}}
function nbDel(id){var o=nbG();if(o[id]){delete o[id];nbS(o);}}
function nbMerge(){var o=nbG(),now=Date.now(),ch=false,have={};(S.books||[]).forEach(function(x){have[x.id]=1;});var gq=[];try{gq=gbQ();}catch(e){}
 Object.keys(o).forEach(function(id){var x=o[id];if(!x||now-x.at>6*3600000||have[id]||gq.indexOf(id)>=0){delete o[id];ch=true;return;}
  S.books=[x.b].concat(S.books||[]);window.RST.mark("kept new book "+id);});
 if(ch)nbS(o);}
function gbAdd(id){nbDel(id);var q=gbQ();if(q.indexOf(id)<0)q.push(id);gbSet(q);gbOut();setTimeout(gbDrain,0);}
function gbDrain(){var q=gbQ();if(!q.length||GBB)return;GBB=1;var id=q[0];
 call("vGiveBack",[PID,id]).then(function(r){GBB=0;gbSet(gbQ().filter(function(x){return x!==id;}));if(r&&r.limit){regSheet(r.msg||GBMSG);return;}gbDrain();},function(){GBB=0;setTimeout(gbDrain,15000);});}
setTimeout(gbDrain,3000);document.addEventListener("visibilitychange",function(){if(!document.hidden)gbDrain();});
// 25 Oct (Rich: "so another button that does not use the outbox ?"): every command button (That's me, the Welcome back tie) goes into one outbox
// on the phone (rs_ob): the screen goes on at once; the outbox sends in order, again until the server has it. A new book waits for the
// outbox to be sent first (only while something is in it), so the server knows who is asking. then: "reload" = the page reloads once sent.
function obQ(){try{return JSON.parse(LS.get("rs_ob")||"[]")||[];}catch(e){return [];}}
function obSet(q){try{if(q.length)LS.set("rs_ob",JSON.stringify(q));else LS.del("rs_ob");}catch(e){}}
var OBB=0,OBW=[];
function obAdd(fn,args,then){var q=obQ();q.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),fn:fn,args:args,then:then||""});obSet(q);setTimeout(obDrain,0);}
/* 26 Oct (the Perf log: "WAITING vSendRec since 12445" for 15 minutes; Rich: "you have to fix these lockups"): a request the phone lost (the
   text app opened, the page put to sleep) never answers, and the outbox waited on it for good. Now a send with no answer in 25 s is sent again;
   an answer that comes after that is taken quietly (the server takes a repeat: the send, nickname, take-back and give-back are the same twice);
   a refusal of a repeat is not shown (the first one went in) */
var OBT=0;
function obDrain(){var q=obQ();if(!q.length){if(OBHOLD)return;var w=OBW;OBW=[];w.forEach(function(f){f();});return;}if(OBB)return;OBB=1;var x=q[0],tk=++OBT;
 var lost=setTimeout(function(){if(OBB&&OBT===tk){OBB=0;OBT++;window.RST.mark("outbox: no answer in 25 s, again: "+x.fn);obSet(obQ().map(function(y){if(y.id===x.id)y.n=(y.n||0)+1;return y;}));obDrain();}},25000);
 call(x.fn,x.args).then(function(r){clearTimeout(lost);if(OBT!==tk){obSet(obQ().filter(function(y){return y.id!==x.id;}));return;}OBB=0;obSet(obQ().filter(function(y){return y.id!==x.id;}));if(x.n&&r&&r.ok===false){window.RST.mark("outbox: repeat refused, not shown: "+x.fn);return obDrain();}if(x.then==="name"){obName(x,r);return obDrain();}if(x.then==="reload"&&r&&r.ok!==false){if(!obQ().length)return location.reload();}if(r&&r.ok===false&&/^send:/.test(x.then)){var sb=bkOf(x.then.slice(5));if(sb){delete sb.sent;sndDel(sb.id);window.RST.mark("send refused: "+(r.msg||""));if((CUR==="mine"||CUR==="home")&&$("sh").hidden)show(CUR);}}if(r&&r.ok===false&&r.msg)oops(r.msg);obDrain();},function(){clearTimeout(lost);if(OBT!==tk)return;OBB=0;setTimeout(obDrain,15000);});}
/* 26 Oct (Rich: "the book size selection is non responsive"; the Perf log shows the size menu opened and no tap after it): every tap while a
   menu is open is marked (what it landed on), so the next time a menu does not answer the log shows where the taps went */
document.addEventListener("click",function(e){try{if($("sh")&&!$("sh").hidden){var t=e.target||{},d=t.getAttribute?t.getAttribute("data-sz")||t.getAttribute("data-bh")||t.getAttribute("data-sp"):"";window.RST.mark("tap "+(t.id||d||String(t.className||"").slice(0,20)||t.tagName));}}catch(x){}},true);
document.addEventListener("touchstart",function(e){try{if($("sh")&&!$("sh").hidden){var t=e.target||{};window.RST.mark("touch "+(t.id||(t.getAttribute&&t.getAttribute("data-sz"))||String(t.className||"").slice(0,20)||t.tagName));}}catch(x){}},{capture:true,passive:true});
function obFlush(){return new Promise(function(res){if(!obQ().length)return res();OBW.push(res);setTimeout(function(){if(!OBHOLD)res();},10000);obDrain();});}
setTimeout(obDrain,3000);document.addEventListener("visibilitychange",function(){if(!document.hidden)obDrain();});
function nameSheet(then){BUSY=0;
 // Rich, 20 Oct: "do not add cute shit like that. Title that page as: Your info"
 sheet('<h3>Your info</h3><label>First name</label><input id="nf" autocomplete="given-name" maxlength="40"><label>Last name</label><input id="nl" autocomplete="family-name" maxlength="40"><label>Last 4 digits of your phone</label><input id="n4" inputmode="numeric" maxlength="4" pattern="[0-9]*"><div class="msg" id="nm"></div><button class="btn" id="ngo">Continue</button>');
 $("nf").focus();$("ngo").onclick=function(){var f=$("nf").value.trim(),l=$("nl").value.trim(),p=$("n4").value.replace(/\D/g,"");
  if(!f){$("nm").textContent="Add your first name.";return;}if(p.length!==4){$("nm").textContent="Add the last 4 digits of your phone number.";return;}
  /* 25 Oct (Rich: "yes"): the name goes into the outbox and the screen goes on; a match on file asks Welcome back when the server answers (obName) */
  obAdd("vName",[PID,f,l,p],"name");S.named=true;S.first=f;shut();then();};}
// the server's answer to a name in the outbox: a match asks Welcome back; the outbox (and a new book waiting on it) holds until answered
var OBHOLD=0;
function obName(x,r){if(!r||r.ok===false){S.named=false;return oops((r&&r.msg)||"Please try again.");}if(!r.ask)return;var f=x.args[1],l=x.args[2],p=x.args[3];OBHOLD=1;BUSY=0;
 sheet('<h3>Welcome back!</h3><p>Continue as '+esc(r.ask)+'?</p><button class="btn" id="ty">That\'s me</button><button class="btn alt" id="tn">Not me</button>');
 var tie=function(yes){obAdd("vTie",[PID,r.k,r.s,yes,f,l,p]);S.first=(yes?String(r.ask||f):f).split(" ")[0];OBHOLD=0;shut();obDrain();};
 $("ty").onclick=function(){tie(true);};$("tn").onclick=function(){tie(false);};}
// Rich, 19 Oct: "on the C W T page, put a checkbox for Ballot Chase. and put a Stat for XX contact YY Not Contacted"; "the check box switches the XX and YY totals"
// Rich, 19 Oct: "on the New Books page you will put one of those down up arrows that expands an info pane. It wil lbe called the Targets: The title
// will be Krieger Targets inside SJPS and then you will list the stats as bullets. So drop the checkbox ... But it starts with the total pool"
function statTxt(){var t=STAT;if(!t||!t.q)return '';var n=function(x){return (Number(x)||0).toLocaleString("en-US");};
 var wct=function(X){return '<div class="wct"><div><b>'+n(X.d)+'</b><span>Doors</span></div><div><b>'+n(X.c)+'</b><span>Calls</span></div><div><b>'+n(X.t)+'</b><span>Texts</span></div></div>';};
 var hd=function(lb,X){return '<h4>'+lb+' = '+n(X.n)+'</h4><p class="cn">Contacted <b>'+n(X.att)+'</b> · Not contacted <b>'+n(X.n-X.att)+'</b></p>';};
 return '<div class="tgx">'+esc(tgTitle())+'</div><div class="sec">'+hd("Target Voters",t.q)+wct(t.q)+'</div><div class="sec">'+hd("AB Target Voters",t.qa)+wct(t.qa)+'</div>';}
function tgTitle(){return (STAT&&STAT.query||S.q||"")==="38-sjps"?"SJPS within HD-38":"Target Voters";}
// Rich, 20 Oct: "if collapsed. only show target voters. The second line is the title of the expanded section, centered"
function bcBox(){return '<div class="bc'+(S.tgo?' open':'')+'"><button type="button" class="tgh" id="tgh" aria-expanded="'+(S.tgo?"true":"false")+'"><span><span>Target Voters</span></span><i aria-hidden="true">&#9662;</i></button><div class="bcs" id="bcs"'+(S.tgo?'':' hidden')+'>'+statTxt()+'</div></div>';}
// Rich, 20 Oct: "this needs to be cached during spash": asked for while the splash shows, kept in the page (no new cache)
var STAT=null,STATASK=0;function statGet(){if(STATASK)return;STATASK=1;call("vStat",[QN]).then(function(r){if(r&&r.ok){STAT=r;var e=$("bcs");if(e)e.innerHTML=statTxt();}else STATASK=0;},function(){STATASK=0;});}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#tgh");if(!b)return;S.tgo=!S.tgo;var x=$("bcs");if(x)x.hidden=!S.tgo;b.setAttribute("aria-expanded",S.tgo?"true":"false");b.parentNode.className="bc"+(S.tgo?" open":"");});
function build(m,sz){var k=m==="walk"?"door":m;busy("Getting your "+ML[k]+" book...");
 obFlush().then(function(){window.RST.mark("book asked");return call("vNew",[PID,m,QN,false,sz||SZD[k],null,gbQ(),LS.get("rs_wid")||""]);}).then(function(r){
  if(r.need==="name"){S.named=false;return nameSheet(function(){build(m,sz);});}
  if(r.reg)return regSheet(r.msg||"Register to make more books.");
  if(!r.ok)return oops(r.msg||"Please try again.");
  var b=r.book;b.on=Date.now();S.books=[b].concat(S.books.filter(function(x){return x.id!==b.id;}));S.act=true;nbPut(b);if(r.fresh&&S.max!=null)S.made=(S.made||0)+1;
  /* 26 Oct (Rich: "i build 2 books in a row and go to my books and the new books are not there yet"): the kept home screen gets the new book at once */try{var hk="rsHome:"+(PID||""),ho=JSON.parse(LS.get(hk)||"null");if(ho){ho.books=S.books;ho.act=true;LS.set(hk,JSON.stringify(ho));}}catch(e){}
  /* 25 Oct (Rich: "you are basically rendering the same mape in two different apps"; "i want it faster"): no route pop-up; a new walk book brings its walk page and its walk (99zzzyu), kept in the tab for the walk page on /m/ */
  if(k==="door"&&r.fresh&&r.walk&&r.walk.k){try{sessionStorage.setItem("rs_wp:"+r.walk.k,JSON.stringify(r.walk));}catch(e){}}
  /* 25 Oct: a Call / Text book just handed out carries its link: straight to it (the open call was a second round trip, about 3 s) */
  if(r.fresh&&b.launch){try{if(r.page&&r.page.t&&r.page.r)sessionStorage.setItem("rs_bp:"+r.page.t,JSON.stringify(r.page.r));}catch(e){}window.RST.mark("tap book");try{sessionStorage.setItem("rs_tap",String(Date.now()));sessionStorage.setItem("rs_inapp",String(Date.now()));}catch(e){}window.RST.mark("book link");window.RST.send("open book");return location.replace(b.launch);}
  openBook(b.id);
 },function(e){oops(e.message);});}
function openBook(id){busy("Opening your book...");window.RST.mark("tap book");try{sessionStorage.setItem("rs_tap",String(Date.now()));sessionStorage.setItem("rs_inapp",String(Date.now()));}catch(e){}call("vOpen",[PID,id,LS.get("rs_wid")||""]).then(function(r){if(!r.ok)return oops(r.msg);/* 26 Oct: a walk book opened here brings its walk (99zzzyu): kept in the tab for the walk page on /m/, as a new book does */if(r.walk&&r.walk.k){try{sessionStorage.setItem("rs_wp:"+r.walk.k,JSON.stringify(r.walk));}catch(e){}}window.RST.mark("book link");window.RST.send("open book");location.replace(r.launch);},function(e){oops(e.message);});}
// ---- the route pop-up
var LF=null;
function leaflet(done){if(window.L&&L.map)return done();if(LF)return LF.push(done);LF=[done];
 var c=document.createElement("link");c.rel="stylesheet";c.href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css";document.head.appendChild(c);
 var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js";s.onload=function(){var f=LF;LF=null;f.forEach(function(x){x();});};s.onerror=function(){var f=LF;LF=null;f.forEach(function(x){x(true);});};document.head.appendChild(s);}
function route(b){var R=$("rt"),ord=b.stops.slice(),mk=[],line=null,map=null;
 R.className="";R.hidden=false;
 R.innerHTML='<div class="rh"><b>Your route</b><span>'+ord.length+' doors</span></div><div id="rmap"></div><div id="rtc" hidden></div>'+
  '<div class="ra" id="ra1"><button class="btn red" id="rok">Approve</button><button class="btn alt" id="rch">Change order</button></div>'+
  '<div class="ra" id="ra2" hidden><button class="btn" id="rsv">Save</button><button class="btn alt" id="rcx">Cancel</button></div>';
 function pins(){if(!map)return;mk.forEach(function(m){map.removeLayer(m);});mk=[];if(line)map.removeLayer(line);var pts=[];
  ord.forEach(function(s,i){if(!s[2]||!s[3])return;pts.push([s[2],s[3]]);mk.push(L.marker([s[2],s[3]],{icon:L.divIcon({className:"",html:'<div class="pin'+(i===0?" f":"")+'">'+(i+1)+'</div>',iconSize:[26,26],iconAnchor:[13,13]})}).addTo(map));});
  line=L.polyline(pts,{color:"#0B1A4F",weight:3,opacity:.55}).addTo(map);return pts;}
 leaflet(function(bad){if(bad){$("rmap").innerHTML='<p style="padding:20px;color:#4a5578">The map could not load. The order is below.</p>';return;}
  map=L.map("rmap",{zoomControl:true,tap:true});L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
  var pts=pins();if(pts&&pts.length)map.fitBounds(pts,{padding:[24,24]});else map.setView([42.06,-86.5],13);});
 function chart(){$("rtc").innerHTML='<table><thead><tr><th>Address</th><th>Order</th><th>New order</th></tr></thead><tbody>'+
   ord.map(function(s,i){return '<tr><td>'+esc(s[1])+'</td><td class="n">'+s[0]+'</td><td><input inputmode="numeric" data-i="'+i+'" value="'+(i+1)+'"></td></tr>';}).join("")+'</tbody></table>';
  [].forEach.call(document.querySelectorAll("#rtc [data-i]"),function(x){x.onchange=function(){var i=Number(x.getAttribute("data-i")),n=Math.round(Number(x.value));
   if(!(n>=1))n=1;if(n>ord.length)n=ord.length;var s=ord.splice(i,1)[0];ord.splice(n-1,0,s);chart();pins();};});}
 $("rok").onclick=function(){R.hidden=true;openBook(b.id);};
 $("rch").onclick=function(){R.className="ch";$("rtc").hidden=false;$("ra1").hidden=true;$("ra2").hidden=false;chart();setTimeout(function(){if(map)map.invalidateSize();},60);};
 $("rcx").onclick=function(){ord=b.stops.slice();R.className="";$("rtc").hidden=true;$("ra1").hidden=false;$("ra2").hidden=true;pins();setTimeout(function(){if(map)map.invalidateSize();},60);};
 $("rsv").onclick=function(){var btn=this;btn.disabled=true;btn.textContent="Saving...";
  call("vOrder",[PID,b.id,ord.map(function(s){return s[4];})]).then(function(r){btn.disabled=false;btn.textContent="Save";
   if(!r.ok){alertIn(r.msg);return;}b=r.book||b;ord=b.stops.slice();R.className="";$("rtc").hidden=true;$("ra1").hidden=false;$("ra2").hidden=true;pins();setTimeout(function(){if(map)map.invalidateSize();},60);},
   function(e){btn.disabled=false;btn.textContent="Save";alertIn(e.message);});};
 function alertIn(t){var p=document.createElement("p");p.style.cssText="margin:0 18px;color:#C8102E;font-size:14px";p.textContent=t;R.insertBefore(p,$("ra2"));setTimeout(function(){p.remove();},4000);}}
// ---- the splash (every load), then New Books (a new phone), or the pit stop and home
var T0=Date.now(),SPL=null;
(function(){var put=function(h){if(!h||h===SPL)return;SPL=h;var w=$("spw");if(w&&!w.classList.contains("out"))w.innerHTML=h;};put(LS.get("rsSplash"));
 if(!window.RS_TEST)fetch("https://www.googleapis.com/drive/v3/files/"+SPF+"?alt=media&key="+DK).then(function(r){return r.ok?r.text():null;}).then(function(h){if(h){LS.set("rsSplash",h);put(h);}},function(){});})();
function splashOff(){if(W.splash)return;try{sessionStorage.setItem("rsSpl","1");}catch(e){}window.RST.mark("splash off");setTimeout(function(){window.RST.send("home");},4000);var w=$("spw");if(!w)return;w.classList.add("out");setTimeout(function(){if(w.parentNode)w.parentNode.removeChild(w);},700);}
// ---- the pit stop (5 Nov, Rich: "the entire thing should take amost no time at all"; "the http respose can have all 3 peiced of data"): one call,
// getPitstop, answers the graphic (only when this phone's copy is not the server's), the 3 numbers and the signed-in person's own numbers. The
// phone keeps all of it and draws it at once; while the pit stop is up the numbers are asked for again every 15 s. The graphic fits itself to
// the screen (its own script); the county site's version (/pitstop?embed) is the server's second graphic.
var PITE=W.pit&&Q0.get("embed")!==null,PITT=null,PITV="",PITC=0;
function pitKey(){return "rsPit2"+(PITE?":e":"");}
function pitKept(){var o=null;try{o=JSON.parse(LS.get(pitKey())||"null");}catch(e){}return o&&o.html?o:null;}
function pitAsk(){var k=pitKept();return call("getPitstop",[k?k.v:"",PASS,PITE?1:0]).then(function(r){if(!r||!r.ok)return k;var o={v:r.v,html:r.html||(k&&k.v===r.v?k.html:""),n:r.n,me:r.me||null,own:r.own?1:0};try{if(o.own&&PASS)LS.set("rsOwn","1");else LS.del("rsOwn");}catch(e){}if(o.html&&(r.html||JSON.stringify([k.n,k.me])!==JSON.stringify([o.n,o.me])))LS.set(pitKey(),JSON.stringify(o));return o.html?o:k;});}
function pitNums(n){if(!n)return;[["lnd-k",n.doors],["lnd-kc",n.calls],["lnd-kt",n.texts]].forEach(function(a){var e=$(a[0]);if(e)e.textContent=Math.max(0,Math.round(Number(a[1])||0)).toLocaleString("en-US");});if(window.lndFit)try{window.lndFit();}catch(e){}}
function pitMe(o){if(o&&o.me&&PASS&&!PITE&&!PITC&&window.lndCard&&$("ptc")){PITC=1;window.lndCard(o.me.first,o.me);}}
// a fresh answer: the graphic drawn again only when it is a new one; else the numbers and the card
function pitFresh(o){if(!o||!$("lnd"))return;if(o.v!==PITV)return pit(o);pitNums(o.n);pitMe(o);}
function pitLoop(){clearTimeout(PITT);PITT=setTimeout(function(){if(!$("lnd-k"))return;if(document.hidden)return pitLoop();pitAsk().then(function(o){pitFresh(o);pitLoop();},pitLoop);},15000);}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&$("lnd-k"))pitAsk().then(pitFresh,function(){});});
function pit(o){window.RST.mark("pit stop");var p=$("pit");if(!p||!o||!o.html)return;PITV=o.v;p.innerHTML=o.html;if(p.querySelector("#lnd"))document.body.classList.add("pitup");
 var rg=$("lnd-rg");if(rg){if(PASS)rg.parentNode.removeChild(rg);else rg.onclick=regTap;}
 [["lnd-k",o.n&&o.n.doors],["lnd-kc",o.n&&o.n.calls],["lnd-kt",o.n&&o.n.texts]].forEach(function(a){var e=$(a[0]);if(e)e.textContent=Math.max(0,Math.round(Number(a[1])||0)).toLocaleString("en-US");});
 [].forEach.call(p.querySelectorAll("script"),function(s){var n=document.createElement("script");n.text=s.text;s.parentNode.replaceChild(n,s);});
 /* 23 Nov (Rich: "i want all access to redshift except for my login to stop at the pitstop page.  do not provide the continue button."): no way on from the pit stop but the Owner's.
    14 Dec (Rich: "i want it to look like it did originally, and you can route it to the google login"): CONTINUE stays; for a browser the pit stop does not know as the Owner's it opens Google's sign-in (pitSign), and the server still lets only the Owner on. REGISTER stays away (the inquiry button has its place); the poster held up (/pitstop) has no CONTINUE */
 if(!o.own){var rg0=$("lnd-rg");if(rg0&&rg0.parentNode)rg0.parentNode.removeChild(rg0);var vt0=$("lnd-vt");if(vt0){if(W.pit||PITNO)vt0.parentNode.removeChild(vt0);else vt0.onclick=pitSign;}}
 var ps0=$("lnd-ps");if(ps0)ps0.onclick=inqSend;pitMe(o);pitLoop();
 try{if(!window.PITMO){window.PITMO=new MutationObserver(function(){if(document.getElementById("lnd"))return;document.body.classList.remove("pitup");var de0=document.documentElement.style,bd0=document.body.style;if(!de0.background&&!bd0.background&&!bd0.height)return;de0.overflow="";de0.background="";bd0.overflow="";bd0.background="";bd0.height="";});window.PITMO.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["style"]});}}catch(e){}}
// ---- Google sign-in on the volunteer pages (Rich, 20 Oct: the front door): no live pass -> the browser's Google account, the same check as /admin
var CID="40747318643-55gkq2jreqtaf9ec80qvtt35jrt81dpa.apps.googleusercontent.com",GSIQ=null,GSIDONE=null;
function gsiLoad(cb){if(window.google&&google.accounts&&google.accounts.id)return cb(true);if(GSIQ)return GSIQ.push(cb);GSIQ=[cb];
 var s=document.createElement("script");s.src="https://accounts.google.com/gsi/client";s.async=true;
 s.onload=function(){var q=GSIQ;GSIQ=null;q.forEach(function(f){f(true);});};s.onerror=function(){var q=GSIQ;GSIQ=null;q.forEach(function(f){f(false);});};document.head.appendChild(s);}
function gsiInit(){google.accounts.id.initialize({client_id:CID,callback:gsiCred,auto_select:true,cancel_on_tap_outside:false,itp_support:true,use_fedcm_for_prompt:true});}
/* 5 Nov (Rich: "it took me through the profile picker twice"): the sign-in panel stayed up, unchanged, while the server checked the Google
   answer (vPass, a few seconds), so a second tap brought a second picker and Home was asked for twice. The panel now gives way to the wait
   the moment Google answers, a second answer is ignored, and a refused sign-in brings the panel back with why */
var GSIBUSY=0;
function gsiCred(c){if(GSIBUSY)return;GSIBUSY=1;var gb0=$("gbtn"),hold=gb0?gb0.parentNode:null;if(hold){hold.style.display="none";var gw=document.createElement("div");gw.id="gwait";gw.className="spin";hold.parentNode.insertBefore(gw,hold);}
 var undo=function(){GSIBUSY=0;var w=$("gwait");if(w)w.parentNode.removeChild(w);if(hold)hold.style.display="";};try{var pl=JSON.parse(decodeURIComponent(escape(atob(String(c&&c.credential||"").split(".")[1].replace(/-/g,"+").replace(/_/g,"/")))));LS.set("rsMe",JSON.stringify({email:String(pl.email||"").toLowerCase(),name:pl.name||"",pic:pl.picture||""}));}catch(e){}call("vPass",[c&&c.credential||""]).then(function(r){if(!r||!r.ok){undo();return gsiBad(r&&r.msg);}GSIBUSY=0;passSet(r.pass);/* 5 Nov (Rich: "Putting me in a loop after i succussfully select my google profile"): the sign-in panel is taken down at once, so the pit stop's CONTINUE can never show it again while Home is still being asked for */BUSY=0;try{shut();}catch(e){}frame('<div class="list"><div class="spin"></div></div>',false);if(GSIDONE){var d=GSIDONE;GSIDONE=null;d();}else again();},function(e){undo();gsiBad(e&&e.message);});}
// 5 Nov: a refused Google sign-in says why, on the sign-in panel (it used to stop with no word)
function gsiBad(m){try{var g=$("gbtn");if(!g)return;var n=$("gbad");if(!n){n=document.createElement("div");n.id="gbad";n.className="note bad";g.parentNode.insertBefore(n,g);}n.textContent=m||"Google sign-in was not accepted. Please try again.";}catch(e){}}
// ---- /qr: the Owner's event code; a browser not signed in is told so, with Google's button (Rich, 20 Oct)
var ISQR=location.pathname.replace(/\/+$/,"")==="/qr"||/^\/qr\//.test(location.pathname);
// 22 Oct (Rich: "while waiting on QR code to render first page, a 2nd click was qued and use went from QR to call book"): the screen under
// the QR stayed up and could be tapped while the code was fetched; the wait now covers it, and an answer that comes after the person went
// elsewhere is dropped
var QG=0;
function qrTry(){var g=++QG;frame('<div class="list"><div class="spin"></div></div>',true);call("qrTv",[PASS,W.q||"",1]).then(function(r){if(g!==QG)return;if(r&&r.ok)return tv(r);if(r&&r.why==="signin"){PASS="";LS.del("rsPass");return qrSign();}play([STEP.app()]);},function(){if(g===QG)play([STEP.app()]);});}
function qrSign(){splashOff();frame('<div class="note">This browser is not signed in to Red Shift.</div><div id="gbtn" class="gbtn"></div>',true);
 gsiLoad(function(ok){if(!ok)return;try{gsiInit();google.accounts.id.renderButton($("gbtn"),{theme:"filled_blue",size:"large",shape:"pill",text:"signin_with",width:Math.max(200,Math.min(320,innerWidth-48))});}catch(e){}});}
// ---- the Perf Lab (Owner; redshift.vote/?lab): each mechanic 5 times cold and 5 times warm, best / middle / worst; Save keeps them
function lab(){splashOff();S.reg=true;var L=null,R=[],run=false;
 var draw=function(msg){frame('<div class="note">'+esc(msg||"Each mechanic runs 5 times cold (only its own kept copy dropped) and 5 times warm.")+'</div><div class="list"><button class="btn" id="lbgo"'+(run?" disabled":"")+'>Run</button>'+(R.length&&!run?'<button class="btn alt" id="lbsv">Save</button>':"")+'</div>'+
  (R.length?'<table class="lbt"><thead><tr><th>Mechanic</th><th></th><th>Best</th><th>Middle</th><th>Worst</th></tr></thead><tbody>'+R.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+'</td></tr>';}).join("")+'</tbody></table>':""),true,"Perf Lab");
  var g=$("lbgo");if(g)g.onclick=go;var v=$("lbsv");if(v)v.onclick=function(){v.disabled=true;call("perfLabSave",[PASS,R]).then(function(r){draw(r&&r.ok?"Saved to 1 Main > Perf Lab ("+r.n+" rows).":"Not saved.");});};};
 var one=function(name,how){return call("perfLab",[PASS,name,how]).then(function(r){return r&&r.ok?r.ms:-1;},function(){return -1;});};
 var go=function(){if(!L)return;run=true;R=[];var i=0,hows=["cold","warm"];
  var next=function(){if(i>=L.length*2){run=false;return draw("Done. "+R.length+" rows.");}var name=L[Math.floor(i/2)],how=hows[i%2],ms=[],k=0;draw("Running "+name+" ("+how+")...");
   var rep=function(){if(k>=5){var g=ms.filter(function(x){return x>=0;}).sort(function(a,b){return a-b;});R.push([name,how,g.length,g[0]||0,g[Math.floor(g.length/2)]||0,g[g.length-1]||0,ms.length-g.length?(ms.length-g.length)+" failed":""]);i++;return next();}
    one(name,how).then(function(x){ms.push(x);k++;rep();});};rep();};next();};
 call("perfLab",[PASS]).then(function(r){if(!r||!r.ok){frame('<div class="note bad">'+esc((r&&r.msg)||"For the Owner.")+'</div>',true,"Perf Lab");return;}L=r.list;draw();},function(e){frame('<div class="note bad">'+esc(e.message)+'</div>',true,"Perf Lab");});}
// ---- Sign in (Rich, 21 Oct: "i want our app to always challenge for the google login"; 5 Nov: "the google picker should still be the gate....you have
// the identity as the PD record but the google picker binds to google and that is a real login authentiation going forward"): one panel, ours, with
// Google's button (Google's automatic prompt alone does not work on iPhone: "the normal One Tap UX doesn't work on Chrome on iOS, Safari, or
// Firefox", Google's One Tap guide). Continue as guest is gone (Rich, 5 Nov: "i am not seeing any reason for this anymore"): a book link is
// worked from the link, and the pit stop has REGISTER.
function signIn(go){var done=0,fin=function(){if(done)return;done=1;GSIDONE=null;go();};GSIDONE=fin;
 setTimeout(function(){if(done)return;splashOff();
  frame('<div class="list"><div id="gbtn" class="gbtn" style="display:flex;justify-content:center;min-height:46px;margin-top:18px"></div></div>',false);
  gsiLoad(function(ok){if(!ok||done)return;try{gsiInit();google.accounts.id.renderButton($("gbtn"),{theme:"filled_blue",size:"large",shape:"pill",text:"signin_with",width:Math.max(200,Math.min(320,innerWidth-48))});google.accounts.id.cancel();}catch(e){}});   /* Rich, 21 Oct: one sign-in panel, ours; no Google prompt at the bottom */
 },Math.max(0,1500-(Date.now()-T0)));}
if(!BOOKQ)statGet();
// ---- Pre-approved registration (Rich, 27 Oct: "Your registration has been pre-approved 1. Choose the google account to use 2. confirm your cell
// phone number 3. confirm your email 4. check the boxes (for 2 adn 3 you pre-fill the values and let them edit"; "at the bottom it can say
// Continue as Guest"; 5 Nov: Continue as Guest is gone, "i am not seeing any reason for this anymore"): a Trusted Precinct Delegate's phone
// (vHome r.prereg, 99zzzzzu prereg.js); Register registers the Google account chosen in step 1
function preReg(pr){splashOff();
 if(!$("prgcss")){var st=document.createElement("style");st.id="prgcss";st.textContent='.prg{padding:4px 22px 28px;max-width:520px;margin:0 auto;box-sizing:border-box}.prg h3{font-size:20px;margin:6px 0 10px}.prg ol{padding:0;margin:0;list-style:none;counter-reset:s}.prg ol>li{counter-increment:s;position:relative;padding:14px 0 14px 42px;border-bottom:1px solid var(--line)}.prg ol>li:before{content:counter(s);position:absolute;left:0;top:13px;width:30px;height:30px;border-radius:50%;background:var(--navy);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center}.prg ol>li.dn:before{content:"\\2713";background:#1a8f4a}.prg h4{margin:4px 0 8px;font-size:16px}.prg label{display:block;font-size:13px;font-weight:600;color:var(--gray);margin:10px 0 4px}.prg input.f{width:100%;box-sizing:border-box;font:500 17px Poppins,system-ui,sans-serif;padding:12px 14px;border:2px solid var(--line);border-radius:14px;color:var(--navy);outline:none;background:#fff}.prg label.ck{display:flex;gap:10px;align-items:flex-start;margin:10px 0;font-size:15px;font-weight:500;color:var(--navy)}.prg label.ck input{width:22px;height:22px;flex:0 0 auto;margin:0}.prg .gbtn{justify-content:flex-start;margin:6px 0 0;min-height:44px}.prg .who{font-weight:700;margin:0 0 4px;word-break:break-all}.prg .sub{font-size:13px;color:var(--gray);margin:0 0 4px}.prg .more{margin-top:16px}.prg .msg{color:var(--red);font-weight:600;min-height:20px;margin:12px 0}.prg .gst{display:block;width:100%;text-align:center;margin:20px 0 0;padding:12px;color:var(--navy);font-weight:700;background:none;border:0;font-size:16px;text-decoration:underline;cursor:pointer}';document.head.appendChild(st);}
 var inp=function(k,l,t,ac,v){return '<label for="pr-'+k+'">'+esc(l)+'</label><input class="f" type="'+t+'" id="pr-'+k+'" autocomplete="'+ac+'" maxlength="120" value="'+esc(v||"")+'">';};
 frame('<div class="prg"><h3>Your registration has been pre-approved</h3><ol>'+
  '<li id="pr-s1"><h4>Choose the Google account to use</h4><div id="pr-who"></div><div id="gbtn" class="gbtn"></div></li>'+
  '<li><h4>Confirm your cell phone number</h4>'+inp("phone","Cell phone","tel","tel",pr.phone)+'</li>'+
  '<li><h4>Confirm your email address</h4>'+inp("email","Email address","email","email",pr.email)+'</li>'+
  '<li><h4>Check the boxes</h4><label class="ck"><input type="checkbox" id="pr-tos"><span>I agree to the <a href="https://redshift.vote/terms.html" target="_blank" rel="noopener">Terms of Service</a> and the <a href="https://redshift.vote/privacy.html" target="_blank" rel="noopener">Privacy Policy</a></span></label><label class="ck"><input type="checkbox" id="pr-age"><span>I am 18 or older</span></label></li></ol>'+
  '<div class="more">'+inp("first","First name","text","given-name",pr.first)+inp("last","Last name","text","family-name",pr.last)+inp("address","Street address","text","street-address",pr.address)+inp("town","City / town","text","address-level2",pr.town)+inp("state","State","text","address-level1",pr.state)+inp("zip","Zip","text","postal-code",pr.zip)+'</div>'+
  '<div class="msg" id="pr-m"></div><button class="btn" id="pr-go">Register</button></div>',false);
 var rf=document.querySelector("#app .reg");if(rf)rf.parentNode.removeChild(rf);
 var me=function(){if(!PASS)return null;try{return JSON.parse(LS.get("rsMe")||"null");}catch(e){return null;}};
 var who=function(){var m=me(),w=$("pr-who");if(!w)return;w.innerHTML=m&&m.email?'<div class="who">'+esc(m.email)+'</div><div class="sub">To use another Google account, choose again:</div>':"";$("pr-s1").className=m&&m.email?"dn":"";};
 var gb=function(){GSIDONE=function(){who();gb();};gsiLoad(function(ok){if(!$("pr-s1"))return;if(!ok){$("pr-m").textContent="Google sign-in did not load. Check your signal and reload.";return;}try{gsiInit();google.accounts.id.renderButton($("gbtn"),{theme:"filled_blue",size:"large",shape:"pill",text:"signin_with",width:Math.max(200,Math.min(300,innerWidth-110))});google.accounts.id.cancel();}catch(e){}});};
 who();gb();
 var busy=function(x){$("pr-go").disabled=x;};
 $("pr-go").onclick=function(){var m=$("pr-m"),bt=this;m.textContent="";
  if(!PASS||!me()){m.textContent="Choose your Google account first (step 1).";return;}
  var F={};["first","last","phone","email","address","town","state","zip"].forEach(function(k){F[k]=$("pr-"+k).value.trim();});
  if(F.phone.replace(/\D/g,"").length<10){m.textContent="Please give your cell phone number (10 digits).";return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(F.email)){m.textContent="Please give your email address.";return;}
  if(!$("pr-tos").checked){m.textContent="Please agree to the Terms of Service.";return;}
  if(!$("pr-age").checked){m.textContent="Please check that you are 18 or older.";return;}
  if(!F.first||!F.last||!F.address||!F.town||!F.state||!F.zip){m.textContent="Please fill in your name and address below.";return;}
  F.tos=true;F.adult=true;busy(true);bt.textContent="Registering...";
  call("vPreReg",[PID,PASS,F]).then(function(r){if(!r||!r.ok){m.textContent=(r&&r.msg)||"Please try again.";busy(false);bt.textContent="Register";return;}
   if(r.pass)passSet(r.pass);var nx=function(){location.href="/mybooks/";};
   if(r.fin){var t=setTimeout(nx,4000);call("registerFinish",[r.fin]).then(function(){clearTimeout(t);nx();},function(){clearTimeout(t);nx();});}else nx();},
   function(e){m.textContent=e.message;busy(false);bt.textContent="Register";});};}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a"):null;if(!a||!S||!S.prereg||!S.regUrl||a.getAttribute("href")!==S.regUrl)return;e.preventDefault();e.stopPropagation();shut&&$("sh")&&!$("sh").hidden&&shut();preReg(S.prereg);},true);
// ---- Confirm your info (a guest or a precinct delegate matched by the signed-in email; Rich, 20 Oct)
function confirmSheet(c){BUSY=1;sheet('<h3>Confirm your info</h3><label>First name</label><input value="'+esc(c.first)+'" readonly><label>Last name</label><input value="'+esc(c.last)+'" readonly><div class="msg" id="cm"></div><button class="btn" id="cy">That\'s me</button><button class="btn alt" id="cn">Not me</button>');
 var on=function(x){$("cy").disabled=$("cn").disabled=!x;};
 var ans=function(yes){on(false);call("vConfirm",[PID,yes,c.k,c.s]).then(function(r){if(!r.ok){$("cm").textContent=r.msg;on(true);return;}BUSY=0;shut();
   if(yes){location.reload();return;}if(!r.in){location.href=S.regUrl||"/register/";return;}nameSheet(function(){location.reload();});},function(e){$("cm").textContent=e.message;on(true);});};
 /* 25 Oct (Rich: "the yes it's me button does not work"): That's me closes at once; the page reloads when the server has it */
 $("cy").onclick=function(){BUSY=0;shut();obAdd("vConfirm",[PID,true,c.k,c.s],"reload");};$("cn").onclick=function(){ans(false);};}
// ---- One way in (Rich, 5 Nov: "my goal is to collapse down to a single entry path"; "do you see that this creates one path with 3 forks at the end?
// This can be done by composing the correct object array at invokation"; "this is how we will finally get peiple to register"). Every address is a
// list of steps, composed here and played in order by one runner: the splash (once per tab, Rich 24 Oct), the pit stop (REGISTER for anyone not
// signed in, CONTINUE for everyone), then the end:
//   the app: Home or the page asked for, behind Google's sign-in; a QR code (?c=) lets in without it and ends on New Books
//   a book: a book link (/b/?t= call or text, /m/?k= walk); the link is the key, no sign-in
//   the Owner's tools (/qr event code, ?lab), and /splash, /pitstop, /home, which are one step each
// Each step may start its fetch at once (prep), so the end is ready behind the pit stop and CONTINUE opens it with no wait.
// the Owner's sign-in, as the last pit stop answer said (23 Nov)
function OWN(){try{return !!PASS&&LS.get("rsOwn")==="1";}catch(e){return false;}}
function entry(){
 if(W.splash)return [];                                        // /splash: the splash alone, kept up
 if(W.pit)return [STEP.pit(true)];                             // /pitstop: the poster alone, kept up (the county site)
 /* 7 Nov (Rich: "i just clicked on the walk book and it went to pit stop before it opened. fix that"): a book opened from My Books or New Books
    (rs_inapp, set by the tap in this tab within the last 2 minutes) opens straight away; a book link from outside still gets the splash and pit stop */
 if(BOOKQ){var ia=0;try{ia=Number(sessionStorage.getItem("rs_inapp"))||0;sessionStorage.removeItem("rs_inapp");}catch(e){}if(ia&&Date.now()-ia<120000&&OWN())return [STEP.book()];}
 if(BOOKQ)return [STEP.splash(),STEP.pit(),STEP.book()];       // a book link
 if(ISQR&&!CODE&&PASS&&OWN())return [STEP.tv()];                       // the Owner's event code (a tool)
 if(Q0.get("lab")!==null&&PASS&&OWN())return [STEP.lab()];             // the Owner's Perf Lab
 if(W.home){if(OWN())return [STEP.app()];RS2ON=1;return [STEP.pit(),STEP.app()];}                                 // /home: the home screen alone (Rich, 25 Oct)
 RS2ON=1;return [STEP.splash(),STEP.pit(),STEP.app()];          // redshift.vote and its pages; a QR code ends on New Books
}
// 15 Dec (Rich, 14 Dec: "can we point the continue button at the redshift 2 codebase ?"; "we need the same exact landing screen. dashboard, my books , and new books";
// "everything works except we dont do any writes"; claude/RS2_LANDING_REQUIREMENTS.md): the Owner's CONTINUE on the pit stop, and his Google sign-in from it,
// go to 2.0's Home (redshift.vote/rs2/, the 2.0 web app's landing page, which writes nothing) instead of 1.0's; a book link still opens its book
var RS2ON=0;
function rs2Open(){["app","tb"].forEach(function(id){var e=$(id);if(e)e.style.visibility="hidden";});location.assign("/rs2/");}
function rs2Go(next){return function(){if(RS2ON)return rs2Open();next();};}
// the runner: every step's prep starts now; the steps then play in order, each calling next when it is done
function play(L){L.forEach(function(s){if(s.prep)s.prep();});var i=0;(function next(){var s=L[i++];if(s)s.run(next);})();}
// after a sign-in or a registration: the address's end again (no splash, no pit stop)
function again(){play(entry().slice(-1));}
// the pit stop's CONTINUE (its own script takes #lnd down)
function pitGone(cb){if(!$("lnd"))return cb();var mo=new MutationObserver(function(){if($("lnd"))return;mo.disconnect();cb();});mo.observe($("pit"),{childList:true,subtree:true});}
// REGISTER on the pit stop (6 Nov): the pit stop goes, and the app step opens the person's own register link or their pre-approved form
var REGWANT=0,REGAPP=0;
function regTap(){if(!REGAPP){location.href=(S&&S.regUrl)||("/register/"+(REF0?"?ref="+REF0:""));return;}REGWANT=1;var v=$("lnd-vt");if(v)v.click();}
// 14 Dec: CONTINUE on a browser the pit stop does not know as the Owner's: the pit stop goes, Google's sign-in comes up, and the pit stop is asked
// again with the new pass; the Owner goes on to the address's end, anyone else is back at the pit stop without CONTINUE
var PITNO=0;
function pitSign(){var l=$("lnd");if(l&&l.parentNode)l.parentNode.removeChild(l);signIn(function(){pitAsk().then(function(f){if(f&&f.own)return RS2ON?rs2Open():again();PITNO=1;if(f)pit(f);},function(){PITNO=1;location.reload();});});}
// 14 Dec (Rich: "i want the iquiry button on the pitstp sacren and it should goto mccoy.migop@gmail.com"): the inquiry page's SEND INQUIRY (the
// poster opens and closes the page; the server keeps the inquiry and mails it to Rich: rpc pitInquiry)
function inqSend(){var m=$("lnd-pm"),b=$("lnd-ps"),v=function(id){var e=$(id);return e?e.value:"";},ids=["lnd-y","lnd-e","lnd-ph","lnd-o","lnd-ty","lnd-co","lnd-nt"],
  x={name:v("lnd-y"),email:v("lnd-e"),phone:v("lnd-ph"),org:v("lnd-o"),type:v("lnd-ty"),county:v("lnd-co"),note:v("lnd-nt"),w:v("lnd-w")};
 if(!x.org.trim()){m.className="err";m.textContent="Add your team's name.";return;}
 if(!x.email.trim()&&!x.phone.trim()){m.className="err";m.textContent="Add your email or phone.";return;}
 m.className="";m.textContent="Sending...";b.disabled=true;
 call("pitInquiry",[x]).then(function(r){b.disabled=false;m.className=r&&r.ok?"":"err";m.textContent=(r&&r.msg)||"Sent.";if(r&&r.ok){ids.forEach(function(id){var e=$(id);if(e)e.value="";});setTimeout(function(){var p=$("lnd-pt");if(p)p.hidden=true;m.textContent="";},2200);}},
  function(e){b.disabled=false;m.className="err";m.textContent=String(e&&e.message||e);});}
// REGISTER from a sheet (a refused book or give-back)
function regGo(){shut();if(S&&S.prereg)return preReg(S.prereg);location.href=(S&&S.regUrl)||"/register/";}
function regSheet(t){BUSY=0;sheet('<p style="text-align:center">'+esc(t)+'</p><button class="btn" id="rgo">REGISTER</button><button class="btn alt" id="rgx">Not now</button>');$("rgo").onclick=regGo;$("rgx").onclick=shut;}
var STEP={
 // up at least 2.2 s from the page's start when it shows; the next step takes it down when it draws
 splash:function(){return {run:function(next){setTimeout(next,Math.max(0,($("spw")?2200:0)-(Date.now()-T0)));}};},
 // the phone's kept copy at once, else the server's answer (at most 8 s, else no pit stop); hold = kept up (/pitstop)
 pit:function(hold){var a=null;return {prep:function(){a=pitAsk();},
  run:function(next){var k=pitKept(),fail=function(){splashOff();if(hold||!OWN())return frame('<div class="note bad">The pit stop could not be reached. Reload.</div>');next();};
   var draw=function(o){if(!o)return fail();pit(o);splashOff();if(hold)return;if(o.own)return pitGone(rs2Go(next));a.then(function(f){if(f&&f.own){var v=$("lnd-vt");if(!v||v.onclick===pitSign)pit(f);pitGone(rs2Go(next));}},function(){});};
   if(k){draw(k);a.then(pitFresh,function(){});return;}
   var t=setTimeout(function(){t=0;fail();},hold?60000:8000);
   a.then(function(o){if(!t)return pitFresh(o);clearTimeout(t);draw(o);},function(){if(t){clearTimeout(t);fail();}});}};},
 // Home or the page asked for; drawn behind the pit stop as soon as it is in, unless a sign-in or a pre-approved registration must come first
 app:function(){var h=null,drawn=false,HG=-1;REGAPP=1;
  /* 6 Nov (Rich: "As long as you recogize the phone that a qr or book link was givien to. you can treat them as trusted"; claude/ACCESS_POLICY_6NOV.md):
     a phone let in (r.adm) is never sent to sign in; the pre-approved form opens only from REGISTER */
  var gate=function(r){if(REGWANT)return r&&r.prereg?"prereg":"reg";if(!PASS&&!CODE&&!(r&&r.adm))return "signin";return "";};
  var land=function(r){if(drawn)return;drawn=true;S=r;nbMerge();gbOut();if(r.reg){var rg0=$("lnd-rg");if(rg0)rg0.parentNode.removeChild(rg0);}
    try{if(r.adm){var r2={};Object.keys(r).forEach(function(k){if(k!=="pass"&&k!=="confirm"&&k!=="prereg")r2[k]=r[k];});LS.set("rsHome:"+(PID||""),JSON.stringify(r2));}}catch(e){}
    doneSweep(true);try{meDraw();}catch(e){}S.qbad=!!QN&&r.qok===false;try{csRoute();}catch(e){}NOTE=r.note||"";
    if(HG>=0&&QG!==HG){if((CUR==="mine"||CUR==="home")&&$("sh").hidden)show(CUR);}   // /home: already moved on from the kept screen (26 Oct)
    else if(W.page==="reg")show("reg");else if(!S.adm||(W.land&&!S.act&&!S.admin))show("new");else show(W.land?"home":W.page);};   // Rich, 19 Oct: "admins should goto the broader home page"
  var down=function(e){splashOff();frame('<div class="note bad">Red Shift could not be reached'+(e&&e.message?' ('+esc(e.message)+')':'')+'. Check your signal and reload.</div>');};
  return {prep:function(){
    // /home: the phone's last home screen at once; a tap made on it is not undone when the fresh one comes (Rich, 25 Oct)
    if(W.home&&PASS){var HK=null;try{HK=JSON.parse(LS.get("rsHome:"+(PID||""))||"null");}catch(e){}if(HK&&HK.adm){S=HK;gbOut();NOTE=HK.note||"";try{meDraw();}catch(e){}show("home");HG=QG;splashOff();}}
    h=call("vHome",[PID,QN,PASS,CODE]).then(function(r){if(r&&r.ok!==false){if(r.pass)passSet(r.pass);else if(PASS){PASS="";LS.del("rsPass");}}return r;});
    h.then(function(r){if(r&&!gate(r))land(r);},function(){});},
   run:function(next){h.then(function(r){if(!r)return down();var g=gate(r);splashOff();
     if(g==="prereg"){S=r;return preReg(r.prereg);}
     if(g==="reg"){location.href=r.regUrl||("/register/"+(REF0?"?ref="+REF0:""));return;}
     if(g==="signin")return signIn(again);
     land(r);if(S.confirm)confirmSheet(S.confirm);next();},down);}};},
 // the book's own page, from the server, drawn in place of this page
 book:function(){var a=null;return {prep:function(){a=bookGet();},
  run:function(){splashOff();var w=setTimeout(function(){frame('<div class="list"><div class="spin"></div></div>',false);},300);
   a.then(function(r){clearTimeout(w);bookDraw(r);},function(e){clearTimeout(w);frame('<div class="note bad">'+esc(e.message)+'</div>',false);});}};},
 tv:function(){return {run:function(){qrTry();}};},
 lab:function(){return {run:function(){lab();}};}
};
// ---- a book link (21 Oct, 99zzzd bookhost.js: the book's page is drawn on redshift.vote, so Google's banner never shows): /b/?t=... a call or text
// book (bookPage; its calls carry no pass, as its page always did), /m/?k=... a walk book (walkPage). The page that came with the book on New Books
// (rs_bp:, 25 Oct) or a walk just handed out (rs_wp:, Rich 25 Oct: "i want it faster") is drawn without asking.
function bookGet(){var p={};Q0.forEach(function(v,k){p[k]=v;});p.pid=PID;
 if(BOOKQ==="walk"){if(!/^[A-Za-z0-9]{16,40}$/.test(p.k||""))return Promise.reject(new Error("This map link is not complete."));
  var WP=null;try{WP=JSON.parse(sessionStorage.getItem("rs_wp:"+p.k)||"null");sessionStorage.removeItem("rs_wp:"+p.k);}catch(e){WP=null;}
  if(WP&&WP.html){window.RS_WO=WP.open||null;window.RST.mark("walk from the hand-out");return Promise.resolve({ok:true,html:WP.html,title:WP.title});}
  return call("walkPage",[p]);}
 if(!/^rso1\.[\w-]+=*\.[\w-]+=*$/.test(p.t||""))return Promise.reject(new Error("This link is not complete."));
 var pre=null;try{var ps=sessionStorage.getItem("rs_bp:"+p.t);if(ps){sessionStorage.removeItem("rs_bp:"+p.t);pre=JSON.parse(ps);}}catch(e){pre=null;}
 if(pre&&pre.ok&&pre.html){window.RST.mark("book page with the book");return Promise.resolve(pre);}
 return call("bookPage",[p]);}
function bookDraw(r){if(!r||!r.ok)return frame('<div class="note bad">'+esc((r&&r.msg)||"This link is not complete.")+'</div>',false);
 if(r.title)document.title=r.title;
 // the book's page has its own look: the app's style sheet, classes and page styles go
 [].forEach.call(document.querySelectorAll('link[href="/rs/app.css"]'),function(l){l.parentNode.removeChild(l);});document.body.className="";document.documentElement.removeAttribute("style");document.body.removeAttribute("style");
 // its google.script.run, as the server's own address gives it
 var pw=BOOKQ==="walk"?undefined:"",run=function(){var ok=null,bad=null,o={withSuccessHandler:function(f){ok=f;return o;},withFailureHandler:function(f){bad=f;return o;},withUserObject:function(){return o;},
  rpc:function(fn,args){call(fn,args,pw).then(function(x){if(ok)ok(x);},function(e){if(bad)bad(e);});}};return o;};
 window.google=window.google||{};window.google.script={history:{replace:function(){},push:function(){},setChangeHandler:function(){}},host:{close:function(){},setHeight:function(){},setWidth:function(){}}};
 Object.defineProperty(window.google.script,"run",{get:run});
 document.body.innerHTML=r.html;window.RST.mark("book html in");
 [].forEach.call(document.body.querySelectorAll("script"),function(x){var n=document.createElement("script");n.text=x.text;x.parentNode.replaceChild(n,x);});window.RST.mark("book scripts run");}
play(entry());
// the Owner's TV page (Rich, 19 Oct: "it will be rendered on a TV from my laptop"; "scan and burn"): one code on screen; when a phone uses it,
// a new one comes up within about 2 seconds
function tv(r){var QRC=null;try{QRC=new Function(r.lib+";return qrcode;")();}catch(e){}
 splashOff();document.body.classList.add("tvm");
 var me=++TVID;ONQR=true;if(NAVN>0||S.act!==undefined&&S.adm)tbar();else{$("tb").hidden=true;document.body.classList.remove("tbon");}
 var draw=function(x){var svg="";try{var q=QRC(0,"M");q.addData(x.url);q.make();svg=q.createSvgTag({cellSize:8,margin:2,scalable:true});}catch(e){svg='<p>'+esc(x.url)+'</p>';}
  $("app").innerHTML='<div class="tv"><div class="word"><span class="r">Red</span><span class="s">shift</span></div><div class="tvq">'+svg+'</div><div class="tvn">'+x.joined+(x.joined===1?' volunteer':' volunteers')+' today</div></div>';};
 var cur=r;draw(cur);
 var tick=function(){if(me!==TVID)return;call("qrTvSeen",[PASS,cur.code]).then(function(s){if(s&&s.used)return call("qrTv",[PASS,W.q||"",0]).then(function(n){if(n&&n.ok){cur=n;draw(cur);}});},function(){}).then(function(){setTimeout(tick,2000);},function(){setTimeout(tick,2000);});};
 setTimeout(tick,2000);}
})();
