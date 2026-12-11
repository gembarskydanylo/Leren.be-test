/* lerenbe.com: loaded before every other script (end of <body>), so it sees their errors. */
// Clickjacking guard: GitHub Pages cannot send X-Frame-Options / frame-ancestors (and <meta> CSP ignores frame-ancestors),
// so a page on another site that puts the app in an <iframe> gets only a link that opens lerenbe.com in the whole tab.
// Same-origin frames (our own widgets, tests) are left alone.
(()=>{if(window.top===window.self)return;let same=false;try{same=!!window.top.location.href}catch(e){}if(same)return;
 try{window.top.location.replace(location.href)}catch(e){}
 const st=document.createElement("style");st.textContent="body>*:not(#lbeFramed){display:none!important}#lbeFramed{display:block;margin:40px 16px;font:600 18px/1.4 system-ui,sans-serif;text-align:center}";
 const a=document.createElement("a");a.id="lbeFramed";a.href=location.href;a.target="_top";a.rel="noopener";a.textContent="lerenbe.com ↗";
 document.head.appendChild(st);document.body.appendChild(a)})();
// Error reports: uncaught errors, unhandled promise rejections and CSP violations on lerenbe.com go to the AI server's
// log (POST /errors), at most 5 different ones per page. Only technical text: no answers, names, e-mail or progress.
(()=>{let on=/^(www\.)?lerenbe\.com$/.test(location.hostname);try{on=on||localStorage.getItem("leren_err_test")==="1"}catch(e){}if(!on)return;
const seen=new Set();
const send=(kind,msg,src,stack)=>{msg=String(msg==null?"":msg).slice(0,300);src=String(src||"").slice(0,200);
 if(seen.size>=5||!msg||msg==="Script error."||/ResizeObserver loop|extension:\/\//.test(msg+" "+src))return;
 const k=kind+"|"+msg+"|"+src;if(seen.has(k))return;seen.add(k);
 try{fetch("https://leren-ai.gembarsky-d.workers.dev/errors",{method:"POST",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify({kind,msg,src,stack:String(stack||"").slice(0,1500),
  v:typeof RELEASE_VERSION==="string"?RELEASE_VERSION:"",page:location.pathname,ui:document.documentElement.lang,online:navigator.onLine,ua:navigator.userAgent.slice(0,200)})}).catch(()=>{})}catch(e){}};
addEventListener("error",e=>{if(e instanceof ErrorEvent)send("error",e.message,(e.filename||"")+":"+(e.lineno||0)+":"+(e.colno||0),e.error&&e.error.stack)});
addEventListener("unhandledrejection",e=>{const r=e.reason;send("rejection",r&&r.message||r,"",r&&r.stack)});
addEventListener("securitypolicyviolation",e=>send("csp",e.effectiveDirective+" "+e.blockedURI,(e.sourceFile||"")+":"+(e.lineNumber||0),""));
})()
// Release 283: files that only some screens need load when that screen opens, not with the first screen. A stylesheet
// stands in index.html at its place in the cascade as <link rel="stylesheet" … data-lazy="key" disabled> (a disabled
// stylesheet is not downloaded); scripts are listed by the module that needs them (LerenCourses.FILES). The Service
// Worker keeps all of them, so these screens open offline as before.
//   LerenLazy.style(key) → Promise<boolean>: switches that stylesheet on (once); true when it is applied (false: failed, 4 s);
//   LerenLazy.gate(node, key): the node stays invisible until that stylesheet is applied (no unstyled flash);
//   LerenLazy.script(src) → Promise<boolean>: adds a script once; scripts run in the order they were asked for.
globalThis.LerenLazy=(()=>{const css=new Map(),js=new Map(),held=new WeakMap();
 function style(key){let r=css.get(key);if(r)return r.p;r={ok:false};css.set(key,r);
  const l=document.querySelector('link[rel="stylesheet"][data-lazy="'+key+'"]');
  r.p=!l?Promise.resolve(false):new Promise(res=>{let poll=0,stop=0;
   const done=ok=>{if(r.ok)return;r.ok=true;clearInterval(poll);clearTimeout(stop);res(ok)};
   const applied=()=>{try{return !l.disabled&&!!l.sheet&&l.sheet.cssRules.length>0}catch(e){return false}};
   l.addEventListener("load",()=>done(true),{once:true});l.addEventListener("error",()=>done(false),{once:true});
   if(l.disabled)l.disabled=false;if(applied()){done(true);return}
   poll=setInterval(()=>{if(applied())done(true)},50);stop=setTimeout(()=>done(applied()),4000)});
  return r.p}
 const ready=key=>!!css.get(key)?.ok;
 function gate(node,key){const p=style(key);if(ready(key)||!node||!node.style)return p;
  const n=held.get(node)||0;if(!n)node.style.visibility="hidden";held.set(node,n+1);
  p.then(()=>{const m=(held.get(node)||1)-1;held.set(node,m);if(!m)node.style.visibility=""});return p}
 function script(src){let p=js.get(src);if(p)return p;
  p=new Promise(res=>{const s=document.createElement("script");s.src=src;s.async=false;
   s.onload=()=>res(true);s.onerror=()=>{js.delete(src);s.remove();res(false)};document.head.appendChild(s)});
  js.set(src,p);return p}
 return {style,ready,gate,script}})();
