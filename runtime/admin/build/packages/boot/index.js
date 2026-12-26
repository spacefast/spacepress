import '__i18n__';
var zJ=Object.create;var s0=Object.defineProperty;var UJ=Object.getOwnPropertyDescriptor;var WJ=Object.getOwnPropertyNames;var $J=Object.getPrototypeOf,GJ=Object.prototype.hasOwnProperty;var u=(e,t)=>()=>(e&&(t=e(e=0)),t);var bt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),jt=(e,t)=>{for(var n in t)s0(e,n,{get:t[n],enumerable:!0})},qJ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of WJ(t))!GJ.call(e,r)&&r!==n&&s0(e,r,{get:()=>t[r],enumerable:!(o=UJ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?zJ($J(e)):{},qJ(t||!e||!e.__esModule?s0(n,"default",{value:e,enumerable:!0}):n,e));var yr=bt((yme,JP)=>{"use strict";JP.exports=window.ReactDOM});var eI=bt(a0=>{"use strict";var QP=yr();a0.createRoot=QP.createRoot,a0.hydrateRoot=QP.hydrateRoot;var wme});var oo=bt((_me,tI)=>{"use strict";tI.exports=window.wp.apiFetch});var yt=bt((Sme,nI)=>{"use strict";nI.exports=window.wp.coreData});var Te=bt((kme,oI)=>{"use strict";oI.exports=window.wp.data});var l0=bt((Rme,rI)=>{"use strict";rI.exports=window.wp.url});function $g(e){return e!=="attachment"&&!e.startsWith("wp_")}var c0=u(()=>{"use strict"});var V=bt((Pme,cI)=>{"use strict";cI.exports=window.React});var Xc=bt((Ime,dI)=>{"use strict";dI.exports=window.wp.theme});var Ra=bt((Nme,pI)=>{"use strict";pI.exports=window.wp.hooks});function Ts(e){return d0.add(e),()=>{d0.delete(e)}}function fI(e){return p0.add(e),()=>{p0.delete(e)}}function Jc(e){let t=e.key===Es?{tab:Zc,...Ri}:{tab:Zc,away:!0,versions:Ri.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Es?e.selection:qg,spacepress:t}})}function YJ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Ca.get(a)?.doc===n)return Ca.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:qg,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(p,f)=>{if(p!=="editorState")return c(p,f);a===Es&&(d.selection=f?.selection??qg,Jc(d))},o.on("change",fu),n.on("afterTransaction",({origin:p,changed:f})=>{if(f.size&&d.changes++,p instanceof i.UndoManager&&f.size)for(let m of p0)m(a)}),Ca.set(a,d),Jc(d),fu(),d}function m0(e){if(e===Es)return;let t=Go(Es);Es=e,Ri={versions:Ri.versions};for(let n of[t,Go(e)])n&&(n.selection=qg,Jc(n));fu()}function g0(e){Ri={...Ri,...e};let t=Go(Es);t&&Jc(t)}function h0(){Ri={...Ri,versions:Date.now()};for(let e of Ca.values())Jc(e)}function mI(){Ri={...Ri,notes:Date.now()};let e=Go(Es);e&&Jc(e)}async function gI(){let e=()=>Array.from(Ca.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function hI(e){let t=Ca.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function bI(e){let t=Array.from(Go(Es)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)u0.set(n,n===Zc||e.includes(n)?0:(u0.get(n)??0)+1);fu()}function Yg(e){mu.has(e)||(mu.add(e),xI.has(e)||Ca.get(e)?.leave(),fu())}function Ea(e,t){let n=Go(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(u0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var uI,f0,qg,Ca,d0,p0,Es,Ri,Zc,gu,Sn,Go,fu,u0,mu,xI,b0,Gg,wr=u(()=>{"use strict";uI=l(oo(),1),f0=l(Ra(),1),qg={type:"none"},Ca=new Map,d0=new Set,p0=new Set,Es=null,Ri={},Zc=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),gu=()=>!!window.__experimentalEnableRealTimeCollaboration,Sn=e=>{let t=window._wpCollaborationDisabledPostTypes;return gu()&&!(Array.isArray(t)&&t.includes(e))},Go=e=>e===null?void 0:Ca.get(e),fu=()=>{for(let e of d0)e()};(0,f0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=YJ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),mu.has(o.key)&&o.leave()}),r}),100);(0,f0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));u0=new Map;mu=new Set,xI=new Set,b0=e=>mu.has(e);Gg=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");uI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=Gg(i);s&&xI.add(s)}let o=({room:i})=>!mu.has(Gg(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:p})=>p)).map(Gg);if(a!==403||!c.some(Boolean))throw s;for(let p of c)p&&Yg(p);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>Gg(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:p})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:p},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function yI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=yI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function KJ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=yI(e))&&(o&&(o+=" "),o+=t);return o}var ee,Me=u(()=>{"use strict";ee=KJ});var Pe=bt((Ome,wI)=>{"use strict";wI.exports=window.wp.i18n});function ft(e,t){let n=_I.useRef(vI);return n.current===vI&&(n.current=e(t)),n}var _I,vI,jn=u(()=>{"use strict";"use client";_I=l(V(),1),vI={}});function So(e,t,n,o){let r=ft(kI).current;return XJ(r,e,t,n,o)&&RI(r,[e,t,n,o]),r.callback}function SI(e){let t=ft(kI).current;return ZJ(t,e)&&RI(t,e),t.callback}function kI(){return{callback:null,cleanup:null,refs:[]}}function XJ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function ZJ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function RI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ol=u(()=>{"use strict";jn()});function Qc(e){return JJ>=e}var CI,JJ,Kg=u(()=>{"use strict";CI=l(V(),1),JJ=parseInt(CI.version,10)});function x0(e){if(!EI.isValidElement(e))return null;let t=e,n=t.props;return(Qc(19)?n?.ref:t.ref)??null}var EI,TI=u(()=>{"use strict";EI=l(V(),1);Kg()});function hu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var y0=u(()=>{"use strict"});function tt(){}var vr,nt,zt=u(()=>{"use strict";vr=Object.freeze([]),nt=Object.freeze({})});function PI(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var II=u(()=>{"use strict"});function NI(e,t){return typeof e=="function"?e(t):e}var MI=u(()=>{"use strict"});function AI(e,t){return typeof e=="function"?e(t):e}var OI=u(()=>{"use strict"});function _t(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Xg(t);let i=Xg(e);return t&&(i=bu(i,t)),n&&(i=bu(i,n)),o&&(i=bu(i,o)),r&&(i=bu(i,r)),i}function DI(e){if(e.length===0)return LI;if(e.length===1)return Xg(e[0]);let t=Xg(e[0]);for(let n=1;n<e.length;n+=1)t=bu(t,e[n]);return t}function Xg(e){return BI(e)?{...e(LI)}:QJ(e)}function bu(e,t){return BI(t)?t(e):eQ(e,t)}function QJ(e){let t={...e};for(let n in t){let o=t[n];VI(n,o)&&(t[n]=HI(o))}return t}function eQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=hu(e.style,o);break}case"className":{e[n]=w0(e.className,o);break}default:VI(n,o)?e[n]=tQ(e[n],o):e[n]=o}}return e}function VI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function BI(e){return typeof e=="function"}function tQ(e,t){return t?e?(...n)=>{let o=n[0];if(FI(o)){let i=o;xu(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:HI(t):e}function HI(e){return e&&((...t)=>{let n=t[0];return FI(n)&&xu(n),e(...t)})}function xu(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function w0(e,t){return t?e?t+" "+e:t:e}function FI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var LI,jI=u(()=>{"use strict";y0();LI={}});var Ta=u(()=>{"use strict";jI()});function ve(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=iQ(o));let r=nQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??nt;return sQ(e,o,r,i)}function nQ(e,t,n){let{className:o,style:r}=e,{state:i=nt,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,p=c?NI(o,i):void 0,f=c?AI(r,i):void 0,m=c?PI(i,d):nt,g=c&&a?oQ(a):void 0,h=c?hu(m,g)??{}:nt;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=SI([h.ref,x0(n),...s]):h.ref=So(h.ref,x0(n),s):So(null,null)),c?(p!==void 0&&(h.className=w0(h.className,p)),f!==void 0&&(h.style=hu(h.style,f)),h):nt}function oQ(e){return Array.isArray(e)?DI(e):_t(void 0,e)}function iQ(e){if(e?.$$typeof!==rQ)return e;let t=Pa.Children.toArray(e)[0];return Pa.isValidElement(t)?t:e}function sQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=_t(n,t.props);return r.ref=n.ref,Pa.cloneElement(t,r)}return aQ(e,n)}function aQ(e,t){return e==="button"?(0,v0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,v0.createElement)("img",{alt:"",...t,key:t.key}):Pa.createElement(e,t)}var Pa,v0,rQ,Xe=u(()=>{"use strict";Pa=l(V(),1);Ol();TI();y0();zt();II();MI();OI();Ta();v0=l(V(),1);rQ=Symbol.for("react.lazy")});function lQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var cQ,it,fn=u(()=>{"use strict";cQ=lQ("https://base-ui.com/production-error","Base UI"),it=cQ});var T=bt((sge,zI)=>{"use strict";zI.exports=window.ReactJSXRuntime});var dQ,yu,_0=u(()=>{"use strict";dQ=l(V(),1),yu={...dQ}});function ne(e){let t=ft(uQ).current;return t.next=e,pQ(t.effect),t.trampoline}function uQ(){let e={next:void 0,callback:fQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function fQ(){}var S0,pQ,dt=u(()=>{"use strict";"use client";_0();jn();S0=yu.useInsertionEffect,pQ=S0&&S0!==yu.useLayoutEffect?S0:e=>e()});var UI,mQ,K,He=u(()=>{"use strict";"use client";UI=l(V(),1),mQ=()=>{},K=typeof document<"u"?UI.useLayoutEffect:mQ});function ed(e){WI.useEffect(e,vr)}var WI,Zg=u(()=>{"use strict";"use client";WI=l(V(),1);zt()});function ro(){let e=ft(_r.create).current;return ed(e.disposeEffect),e}var Jg,hge,k0,Qg,_r,Ci=u(()=>{"use strict";"use client";jn();Zg();Jg=null,hge=globalThis.requestAnimationFrame,k0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Qg=new k0,_r=class e{static create(){return new e}static request(t){return Qg.request(t)}static cancel(t){return Qg.cancel(t)}currentId=Jg;request(t){this.cancel(),this.currentId=Qg.request(()=>{this.currentId=Jg,t()})}cancel=()=>{this.currentId!==Jg&&(Qg.cancel(this.currentId),this.currentId=Jg)};disposeEffect=()=>this.cancel}});function Zr(e){return e==null?e:"current"in e?e.current:e}var R0=u(()=>{"use strict"});function C0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var $I=u(()=>{"use strict"});var ze={};jt(ze,{endingStyle:()=>wu,startingStyle:()=>Ll});var Ll,wu,eh=u(()=>{"use strict";Ll="data-starting-style",wu="data-ending-style"});function gQ(e){if(!th){let t=[];th=t,queueMicrotask(()=>{th=null,E0.flushSync(()=>{for(let n of t)n()})})}th.push(e)}function td(e,t=!1,n=!1){let o=ro();return ne((r,i=null)=>{o.cancel();let s=Zr(e);if(s==null)return;let a=s,d=()=>{if(!n){E0.flushSync(r);return}gQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(C0(a).map(p=>p.finished.then(tt))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(C0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let p=Ll;if(!a.hasAttribute(p)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(p)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[p]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var E0,th,nh=u(()=>{"use strict";"use client";E0=l(yr(),1);Ci();dt();zt();R0();$I();eh();th=null});function ko(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=ne(i),a=td(o,n,r);GI.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var GI,Ia=u(()=>{"use strict";"use client";GI=l(V(),1);dt();nh()});var hQ,bQ,Ro,nn=u(()=>{"use strict";eh();hQ={[Ll]:""},bQ={[wu]:""},Ro={transitionStatus(e){return e==="starting"?hQ:e==="ending"?bQ:null}}});function Ei(e,t=!1,n=!1,o=!1){let[r,i]=T0.useState(e&&t?"idle":void 0),[s,a]=T0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=_r.request(()=>{i("ending")});return()=>{_r.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=_r.request(()=>{i(void 0)});return()=>{_r.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=_r.request(()=>{i("idle")});return()=>{_r.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var T0,nd=u(()=>{"use strict";"use client";T0=l(V(),1);He();Ci()});var od=u(()=>{"use strict";zt()});function St(){let e=ft(io.create).current;return ed(e.disposeEffect),e}var vu,io,zn=u(()=>{"use strict";"use client";jn();Zg();vu=0,io=class e{static create(){return new e}currentId=vu;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=vu,n()},t)}isStarted(){return this.currentId!==vu}clear=()=>{this.currentId!==vu&&(clearTimeout(this.currentId),this.currentId=vu)};disposeEffect=()=>this.clear}});var qI=u(()=>{"use strict"});var Hge,Fge,YI=u(()=>{"use strict";nn();Hge=ze.startingStyle,Fge=ze.endingStyle});var KI=u(()=>{"use strict";qI();YI()});var Ne=bt((zge,XI)=>{"use strict";XI.exports=window.wp.element});function I0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vQ(document)),e.__wpStyleRuntime}function wQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${P0}]`))if(n.getAttribute(P0)===t)return!0;return!1}function ZI(e,t,n){if(!e.head)return;let o=I0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vQ(e){let t=I0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ZI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _Q(e,t){let n=I0();n.styles.set(e,t);for(let o of n.documents.keys())ZI(o,e,t)}var P0,Un,Ps=u(()=>{"use strict";P0="data-wp-hash";typeof process>"u",_Q("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Un={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function M0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kQ(document)),e.__wpStyleRuntime}function SQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N0}]`))if(n.getAttribute(N0)===t)return!0;return!1}function JI(e,t,n){if(!e.head)return;let o=M0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(SQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kQ(e){let t=M0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function RQ(e,t){let n=M0();n.styles.set(e,t);for(let o of n.documents.keys())JI(o,e,t)}var N0,mn,Ti=u(()=>{"use strict";N0="data-wp-hash";typeof process>"u",RQ("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');mn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Vl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=Dl.useRef(e!==void 0),[i,s]=Dl.useState(()=>t),a=r&&e!==void 0?e:i,d=Dl.useCallback(c=>{r||s(c)},[]);return[a,d]}var Dl,oh=u(()=>{"use strict";"use client";Dl=l(V(),1)});function QI(){return rh.useContext(A0)}var rh,A0,O0=u(()=>{"use strict";"use client";rh=l(V(),1),A0=rh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function ih(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=ne(r),[,s]=Is.useState(0),a=ft(EQ).current,d=ft(CQ).current,c=Is.useRef(0),p=Is.useRef(!0),f=Is.useRef(null),m=Is.useRef(null),g=ne(()=>{p.current||(p.current=!0,s(k=>k+1))}),h=ne((k,S)=>{d.set(k,S),g()}),w=ne(k=>{d.delete(k),g()}),b=ne(k=>{let S=new Map;return n.current.length=0,o&&(o.current.length=0),k.forEach(C=>{S.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,S});function x(k){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||k.length<2)return;let S=new MutationObserver(P=>{if(!IQ(P))return;let I=null;for(let M of k)if(M.isConnected){if(I&&tN(I,M)>0){S.disconnect(),g();return}I=M}});m.current=S;let C=new Set;for(let P=1;P<k.length;P+=1){let I=PQ(k[P-1],k[P]);I&&C.add(I)}C.forEach(P=>S.observe(P,{childList:!0}))}let y=ne(()=>{let[k,S]=TQ(d),C=b(k),P=f.current,I=!P||P.length!==k.length||k.some((M,_)=>{let A=P[_];return M.index!==A.index||M.element!==A.element||M.registration.index!==A.registration.index||M.registration.metadata!==A.registration.metadata});x(S),f.current=k,p.current=!1,I&&(a.forEach(M=>M(C)),i(C))});K(()=>(!p.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{p.current&&y()}),K(()=>()=>{m.current?.disconnect(),p.current=!0},[]);let R=ne(k=>(a.add(k),()=>{a.delete(k)})),v=Is.useMemo(()=>({register:h,unregister:w,subscribeMapChange:R,nextIndexRef:c}),[h,w,R,c]);return(0,eN.jsx)(A0.Provider,{value:v,children:t})}function CQ(){return new Map}function EQ(){return new Set}function TQ(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>tN(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function PQ(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function IQ(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function tN(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Is,eN,L0=u(()=>{"use strict";"use client";Is=l(V(),1);jn();dt();He();O0();eN=l(T(),1)});function ah(){let[,e]=sh.useState({});return sh.useCallback(()=>{e({})},[])}var sh,D0=u(()=>{"use strict";"use client";sh=l(V(),1)});function NQ(e,t="mui"){let n=lh.useRef(void 0),o=ah(),r=e??n.current;return lh.useEffect(()=>{n.current==null&&(nN+=1,n.current=`${t}-${nN}`,e==null&&o())},[e,t,o]),r}function Na(e,t){if(oN!==void 0){let n=oN();return e??(t?`${t}-${n}`:n)}return NQ(e,t)}var lh,nN,oN,_u=u(()=>{"use strict";"use client";lh=l(V(),1);_0();D0();nN=0;oN=yu.useId});function Pt(e){return Na(e,"base-ui")}var Co=u(()=>{"use strict";"use client";_u()});function ke(e,t,n,o){let r=!1,i=!1,s=o??nt;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var At=u(()=>{"use strict";zt()});var be={};jt(be,{cancelOpen:()=>see,chipRemovePress:()=>jQ,clearPress:()=>FQ,closePress:()=>BQ,closeWatcher:()=>JQ,decrementPress:()=>WQ,disabled:()=>lee,drag:()=>nee,escapeKey:()=>ZQ,focusOut:()=>XQ,imperativeAction:()=>pee,incrementPress:()=>UQ,initial:()=>dee,inputBlur:()=>qQ,inputChange:()=>$Q,inputClear:()=>GQ,inputPaste:()=>YQ,inputPress:()=>KQ,itemPress:()=>VQ,keyboard:()=>eee,linkPress:()=>HQ,listNavigation:()=>QQ,missing:()=>cee,none:()=>MQ,outsidePress:()=>DQ,pointer:()=>tee,popupClose:()=>iee,scrub:()=>ree,siblingOpen:()=>aee,swipe:()=>uee,trackPress:()=>zQ,triggerFocus:()=>LQ,triggerHover:()=>OQ,triggerPress:()=>AQ,wheel:()=>oee,windowResize:()=>fee});var MQ,AQ,OQ,LQ,DQ,VQ,BQ,HQ,FQ,jQ,zQ,UQ,WQ,$Q,GQ,qQ,YQ,KQ,XQ,ZQ,JQ,QQ,eee,tee,nee,oee,ree,iee,see,aee,lee,cee,dee,pee,uee,fee,rN=u(()=>{"use strict";MQ="none",AQ="trigger-press",OQ="trigger-hover",LQ="trigger-focus",DQ="outside-press",VQ="item-press",BQ="close-press",HQ="link-press",FQ="clear-press",jQ="chip-remove-press",zQ="track-press",UQ="increment-press",WQ="decrement-press",$Q="input-change",GQ="input-clear",qQ="input-blur",YQ="input-paste",KQ="input-press",XQ="focus-out",ZQ="escape-key",JQ="close-watcher",QQ="list-navigation",eee="keyboard",tee="pointer",nee="drag",oee="wheel",ree="scrub",iee="popup-close",see="cancel-open",aee="sibling-open",lee="disabled",cee="missing",dee="initial",pee="imperative-action",uee="swipe",fee="window-resize"});var Ot=u(()=>{"use strict";rN()});function iN(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=QI(),p=Bl.useRef(-1),[f,m]=Bl.useState(i==null&&t?()=>{if(p.current===-1){let b=c.current;c.current+=1,p.current=b}return p.current}:-1),g=i??f,h=Bl.useRef(null),w=Bl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:w,index:g}}var Bl,sN=u(()=>{"use strict";"use client";Bl=l(V(),1);He();O0()});var phe,uhe,aN=u(()=>{"use strict";nn();phe=ze.startingStyle,uhe=ze.endingStyle});var lN=u(()=>{"use strict"});var cN=u(()=>{"use strict"});function ch(){return typeof window<"u"}function on(e){return dh(e)?(e.nodeName||"").toLowerCase():"#document"}function ot(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ii(e){var t;return(t=(dh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function dh(e){return ch()?e instanceof Node||e instanceof ot(e).Node:!1}function Fe(e){return ch()?e instanceof Element||e instanceof ot(e).Element:!1}function Ze(e){return ch()?e instanceof HTMLElement||e instanceof ot(e).HTMLElement:!1}function qo(e){return!ch()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ot(e).ShadowRoot}function Fl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=gn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function dN(e){return/^(table|td|th)$/.test(on(e))}function Su(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function ph(e){let t=Fe(e)?gn(e):e;return Hl(t.transform)||Hl(t.translate)||Hl(t.scale)||Hl(t.rotate)||Hl(t.perspective)||!uh()&&(Hl(t.backdropFilter)||Hl(t.filter))||bee.test(t.willChange||"")||xee.test(t.contain||"")}function pN(e){let t=Pi(e);for(;Ze(t)&&!Ni(t);){if(ph(t))return t;if(Su(t))return null;t=Pi(t)}return null}function uh(){return V0==null&&(V0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),V0}function Ni(e){return/^(html|body|#document)$/.test(on(e))}function gn(e){return ot(e).getComputedStyle(e)}function ku(e){return Fe(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Pi(e){if(on(e)==="html")return e;let t=e.assignedSlot||e.parentNode||qo(e)&&e.host||Ii(e);return qo(t)?t.host:t}function uN(e){let t=Pi(e);return Ni(t)?(e.ownerDocument||e).body:Ze(t)&&Fl(t)?t:uN(t)}function Ma(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=uN(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=ot(r);if(i){let a=fh(s);return t.concat(s,s.visualViewport||[],Fl(r)?r:[],a&&n?Ma(a):[])}else return t.concat(r,Ma(r,[],n))}function fh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var bee,xee,Hl,V0,It=u(()=>{"use strict";bee=/transform|translate|scale|rotate|perspective|filter/,xee=/paint|layout|strict|content/,Hl=e=>!!e&&e!=="none"});function fN(e=!1){let t=mh.useContext(B0);if(t===void 0&&!e)throw new Error(it(16));return t}var mh,B0,H0=u(()=>{"use strict";"use client";fn();mh=l(V(),1),B0=mh.createContext(void 0)});function gN(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:mN.useMemo(()=>{let c={onKeyDown(p){n&&t&&p.key!=="Tab"&&p.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var mN,hN=u(()=>{"use strict";"use client";mN=l(V(),1)});function Oe(e){return e?.ownerDocument||document}var hn=u(()=>{"use strict";It()});function rd(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(ot(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var F0=u(()=>{"use strict";hn()});function Yo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=id.useRef(null),a=fN(!0),d=i??a!==void 0,{props:c}=gN({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),p=id.useCallback(()=>{let g=s.current;j0(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);K(p,[p]);let f=id.useCallback((g={})=>{let{onClick:h,onMouseDown:w,onKeyUp:b,onKeyDown:x,onPointerDown:y,...R}=g;return _t({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(xu(v),x?.(v),v.baseUIHandlerPrevented))return;let k=v.target===v.currentTarget,S=v.currentTarget,C=j0(S),P=!r&&yee(S),I=k&&(r?C:!P),M=v.key==="Enter",_=v.key===" ",A=S.getAttribute("role"),E=A?.startsWith("menuitem")||A==="option"||A==="gridcell";if(k&&d&&_){if(v.defaultPrevented&&E)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),rd(S,v));return}if(!I||r||!_&&!M){k&&P&&_&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),M&&(v.preventBaseUIHandler(),rd(S,v)))},onKeyUp(v){if(!t){if(xu(v),b?.(v),v.target===v.currentTarget&&r&&d&&j0(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),rd(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},c,R)},[t,c,d,r]),m=ne(g=>{s.current=g,p()});return{getButtonProps:f,buttonRef:m}}function j0(e){return Ze(e)&&e.tagName==="BUTTON"}function yee(e){return Ze(e)&&e.tagName==="A"&&!!e.href}var id,gh=u(()=>{"use strict";"use client";id=l(V(),1);It();dt();He();Ta();H0();hN();F0()});var Ru=u(()=>{"use strict";gh()});function De(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Mi=u(()=>{"use strict"});function wt(e){let t=ft(wee,e).current;return t.next=e,K(t.effect),t}function wee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Aa=u(()=>{"use strict";"use client";He();jn()});var bN=u(()=>{"use strict"});var xN=u(()=>{"use strict"});var yN=u(()=>{"use strict"});var wN=u(()=>{"use strict"});var vN=u(()=>{"use strict"});var Dhe,Vhe,_N=u(()=>{"use strict";nn();Dhe=ze.startingStyle,Vhe=ze.endingStyle});var SN=u(()=>{"use strict";xN();yN();cN();wN();vN();bN();_N()});function Eee(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Tee,Pee,kN,jl,zl,hh=u(()=>{"use strict";({userAgent:Tee,platform:Pee,maxTouchPoints:kN}=Eee()),jl=Tee.toLowerCase(),zl=Pee.toLowerCase()});var W0={};jt(W0,{android:()=>CN,apple:()=>U0,ios:()=>z0,linux:()=>Nee,mac:()=>EN,windows:()=>Iee});var z0,RN,CN,EN,Iee,Nee,U0,$0=u(()=>{"use strict";hh();z0=/^i(os$|p)/.test(zl)||zl==="macintel"&&kN>1,RN="android",CN=zl===RN||jl.includes(RN),EN=!z0&&zl.startsWith("mac"),Iee=zl.startsWith("win"),Nee=!CN&&/^(linux|chrome os)/.test(zl),U0=EN||z0});var q0={};jt(q0,{blink:()=>Aee,gecko:()=>Mee,webkit:()=>G0});var G0,Mee,Aee,TN=u(()=>{"use strict";hh();G0=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Mee=!G0&&jl.includes("firefox"),Aee=!G0&&jl.includes("chrom")});var Y0={};jt(Y0,{voiceOver:()=>Oee});var Oee,PN=u(()=>{"use strict";$0();Oee=U0});var K0={};jt(K0,{jsdom:()=>Lee});var Lee,IN=u(()=>{"use strict";hh();Lee=/jsdom|happydom/.test(jl)});var X0={};jt(X0,{iOS:()=>Dee});var Dee,NN=u(()=>{"use strict";Dee="@supports (-webkit-touch-callout: none)"});var vt={};jt(vt,{engine:()=>q0,env:()=>K0,mediaQuery:()=>X0,os:()=>W0,screenReader:()=>Y0});var MN=u(()=>{"use strict";$0();TN();PN();IN();NN()});var Sr=u(()=>{"use strict";MN()});function bh(e,t){return Fl(e)?e:t}function DN(e,t,n){return/hidden|clip/.test(e.getComputedStyle(bh(t,n)).overflowY)}function Vee(e){if(typeof document>"u")return!1;let t=Oe(e);return ot(t).innerWidth-t.documentElement.clientWidth>0}function Bee(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Oe(e),o=n.documentElement,r=n.body,i=bh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function Hee(e){let t=Oe(e),n=t.documentElement,o=t.body,r=bh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Fee(e){let t=Oe(e),n=t.documentElement,o=t.body,r=ot(n),i=0,s=0,a=!1,d=_r.create();if(vt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,AN={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},LN=n.style.scrollBehavior,ON={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,R=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",k=g.overflowX==="scroll"||h.overflowX==="scroll",S=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),P=parseFloat(h.marginTop)+parseFloat(h.marginBottom),I=parseFloat(h.marginLeft)+parseFloat(h.marginRight),M=bh(n,o);if(a=Bee(e),a){n.style.scrollbarGutter=x,M.style.overflowY="hidden",M.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(n.style.overflowY="scroll"),(R||k)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:P||C?`calc(100dvh - ${P+C}px)`:"100dvh",width:I||S?`calc(100vw - ${I+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function p(){Object.assign(n.style,AN),Object.assign(o.style,ON),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=LN)}function f(){p(),d.request(c)}c();let m=De(r,"resize",f);return()=>{d.cancel(),p(),typeof r.removeEventListener=="function"&&m()}}function xh(e=!0,t=null){K(()=>{if(e)return jee.acquire(t)},[e,t])}var AN,ON,LN,Z0,jee,J0=u(()=>{"use strict";"use client";It();Mi();Sr();hn();He();zn();Ci();AN={},ON={},LN="";Z0=class{lockCount=0;restore=null;timeoutLock=io.create();timeoutUnlock=io.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Oe(t),o=n.documentElement,r=n.body,i=ot(o);if(DN(i,o,r)){let a=new i.MutationObserver(()=>{DN(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=vt.os.ios||!Vee(t);this.restore=s?Hee(t):Fee(t)}},jee=new Z0});function Eo(e){e.preventDefault(),e.stopPropagation()}function VN(e){return"nativeEvent"in e}function Ai(e){return e.pointerType===""&&e.isTrusted?!0:vt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function sd(e){return vt.env.jsdom?!1:!vt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(vt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Ko(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function BN(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var kr=u(()=>{"use strict";Sr()});function bn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function Se(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&qo(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Jr(e,t){let n=e;for(;n;){if(Fe(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(qo(n)?n.host:null)}return null}function mt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var HN=u(()=>{"use strict";It()});var Cu,Q0,Eu,Tu,e_,yh,wh=u(()=>{"use strict";Cu="data-base-ui-focusable",Q0="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Eu="ArrowLeft",Tu="ArrowRight",e_="ArrowUp",yh="ArrowDown"});var j={};jt(j,{align:()=>$ee,anchorHidden:()=>o_,closed:()=>n_,endingStyle:()=>Uee,open:()=>t_,side:()=>Wee,startingStyle:()=>zee});var t_,n_,zee,Uee,o_,Wee,$ee,FN=u(()=>{"use strict";eh();t_="data-open",n_="data-closed",zee=Ll,Uee=wu,o_="data-anchor-hidden",Wee="data-side",$ee="data-align"});var $e={};jt($e,{popupOpen:()=>vh,pressed:()=>r_});var vh,r_,jN=u(()=>{"use strict";vh="data-popup-open",r_="data-pressed"});var Gee,qee,Yee,Kee,Xee,ad,zN,Qr,ld,Re=u(()=>{"use strict";nn();FN();jN();Gee={[vh]:""},qee={[vh]:"",[r_]:""},Yee={[t_]:""},Kee={[n_]:""},Xee={[o_]:""},ad={open(e){return e?Gee:null}},zN={open(e){return e?qee:null}},Qr={open(e){return e?Yee:Kee},anchorHidden(e){return e?Xee:null}},ld={...Qr,...Ro}});var abe,Pu,_h=u(()=>{"use strict";Re();abe=$e.popupOpen,Pu="data-trigger-disabled"});function Oa(e,t){if(!Fe(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Pu);for(let[,o]of t.entries())if(Se(o,n))return!o.hasAttribute(Pu);return!1}function Sh(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function UN(e){return e.matches("html,body")}function Ns(e){return Ze(e)&&e.matches(Q0)}function s_(e){return Jr(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Q0}`)!=null}function Iu(e){return e?e.getAttribute("role")==="combobox"&&Ns(e):!1}function WN(e){if(!e||vt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Ul(e){return e?e.hasAttribute(Cu)?e:e.querySelector(`[${Cu}]`)||e:null}var so=u(()=>{"use strict";It();Sr();HN();wh();_h()});function Zee(e,t){return t!=null&&!Ko(t)?0:typeof e=="function"?e():e}function ei(e,t,n){let o=Zee(e,n);return typeof o=="number"?o:o?.[t]}function a_(e){return typeof e=="function"?e():e}function kh(e,t){return t||e==="click"||e==="mousedown"}function $N(e){return e?.includes("mouse")&&e!=="mousedown"}var Nu=u(()=>{"use strict";kr();so()});function Jee(e,t){e.current=t.current}function l_(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ao.useRef(n),i=ao.useRef(n),s=ao.useRef(null),a=ao.useRef(null),d=St();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ei(r.current,"open"),close:ei(n,"close")}},[n,s,r,i]),(0,GN.jsx)(qN.Provider,{value:ao.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function c_(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ao.useContext(qN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:p,timeout:f}=r,[m,g]=ao.useState(!1),h=ao.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function w(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||w()}),()=>{(h.current||i.current!==b)&&f.clear()}}w()}},[n,o,i,s,a,d,c,f,e]),K(()=>{if(!n)return;let w=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ei(d.current,"close")},b!==null&&b!==o?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,ke(be.none))):(g(!1),w?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),K(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,Jee(s,d),f.clear()}},[c,i,s,o,d,f]),ao.useMemo(()=>({activeIdRef:i,hasProvider:p,delayRef:s,isInstantPhase:m}),[i,p,s,m])}var ao,GN,qN,YN=u(()=>{"use strict";"use client";ao=l(V(),1);zn();He();Nu();At();Ot();GN=l(T(),1),qN=ao.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new io,currentIdRef:{current:null},currentContextRef:{current:null}})});function Wn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Wl=u(()=>{"use strict"});var KN,cd,Rh,Ch=u(()=>{"use strict";KN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},cd={...KN,position:"fixed",margin:0,top:0,left:0},Rh={...KN,position:"absolute"}});var Eh,XN,dd,d_=u(()=>{"use strict";"use client";Eh=l(V(),1);He();Sr();Ch();XN=l(T(),1),dd=Eh.forwardRef(function(t,n){let[o,r]=Eh.useState();return K(()=>{vt.screenReader.voiceOver&&vt.engine.webkit&&r("button")},[]),(0,XN.jsx)("span",{...t,ref:n,style:cd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Ph(e,t,n){return ti(e,La(t,n))}function Li(e,t){return typeof e=="function"?e(t):e}function An(e){return e.split("-")[0]}function Xo(e){return e.split("-")[1]}function Ih(e){return e==="x"?"y":"x"}function Ou(e){return e==="y"?"height":"width"}function To(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Lu(e){return Ih(To(e))}function QN(e,t,n){n===void 0&&(n=!1);let o=Xo(e),r=Lu(e),i=Ou(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Mu(s)),[s,Mu(s)]}function e4(e){let t=Mu(e);return[Th(e),t,Th(t)]}function Th(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function nte(e,t,n){switch(e){case"top":case"bottom":return n?t?JN:ZN:t?ZN:JN;case"left":case"right":return t?ete:tte;default:return[]}}function t4(e,t,n,o){let r=Xo(e),i=nte(An(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Th)))),i}function Mu(e){let t=An(e);return Qee[t]+e.slice(t.length)}function ote(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Nh(e){return typeof e!="number"?ote(e):{top:e,right:e,bottom:e,left:e}}function Ms(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var La,ti,Da,Au,Oi,Qee,ZN,JN,ete,tte,As=u(()=>{"use strict";La=Math.min,ti=Math.max,Da=Math.round,Au=Math.floor,Oi=e=>({x:e,y:e}),Qee={left:"right",right:"left",bottom:"top",top:"bottom"};ZN=["left","right"],JN=["right","left"],ete=["top","bottom"],tte=["bottom","top"]});function Os(e,t){return t<0||t>=e.length}function $l(e,t){return Va(e.current,{disabledIndices:t})}function pd(e,t){return Va(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function n4(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Va(e,{startingIndex:t,decrement:o,disabledIndices:s}),p,f=!1;if(!r)p=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?p=-1:(p=o?d:a,f=!0)}else p=c();return{index:Os(e,p)?-1:p,wrapped:f}}function Va(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Ls(e,i,o));return i}function Ls(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Gl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function rte(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Gl(e,t=e?gn(e):null){return!e||!e.isConnected||!t||rte(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var ud=u(()=>{"use strict";It()});function ste(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return qo(n)?n.host:null}function u_(e){for(let t of Array.from(e.children))if(on(t)==="summary")return t;return null}function ate(e,t){let n=u_(t);return!!n&&(e===n||Se(n,e))}function o4(e){let t=e?on(e):"";return e!=null&&e.matches(ite)&&(t!=="summary"||e.parentElement!=null&&on(e.parentElement)==="details"&&u_(e.parentElement)===e)&&(t!=="details"||u_(e)==null)&&(t!=="input"||e.type!=="hidden")}function r4(e){if(!o4(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=ste(t)){let n=t!==e,o=on(t)==="slot";if(t.hasAttribute("inert")||n&&on(t)==="details"&&!t.open&&!ate(e,t)||t.hasAttribute("hidden")||!o&&!lte(t,n))return!1}return!0}function lte(e,t){let n=gn(e);return t?n.display!=="none":Gl(e,n)}function i4(e){let t=e.tabIndex;if(t<0){let n=on(e);if(n==="details"||n==="audio"||n==="video"||Ze(e)&&e.isContentEditable)return 0}return t}function p_(e){if(on(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function cte(e,t){let n=p_(e);if(!n)return!0;let o=t.find(r=>{let i=p_(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=p_(r);return i?.name===n.name&&i.form===n.form})===n}function s4(e){if(Ze(e)&&on(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ze(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function a4(e,t){s4(e).forEach(n=>{o4(n)&&t.push(n),a4(n,t)})}function l4(e,t,n){s4(e).forEach(o=>{Ze(o)&&o.matches(t)&&n.push(o),l4(o,t,n)})}function Mh(e){return r4(e)&&i4(e)>=0}function f_(e){let t=[];return a4(e,t),t.filter(r4)}function Du(e){let t=f_(e);return t.filter(n=>i4(n)>=0&&cte(n,t))}function c4(e,t){let n=Du(e),o=n.length;if(o===0)return;let r=bn(Oe(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Ah(e){return c4(Oe(e).body,1)||e}function Oh(e){return c4(Oe(e).body,-1)||e}function ql(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!Se(n,o)}function d4(e){Du(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function m_(e){let t=[];l4(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var ite,Lh=u(()=>{"use strict";It();hn();so();ud();ite='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Rr(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Rr(e,r.id,n)])}function g_(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var fd=u(()=>{"use strict"});function Di(e){return`data-base-ui-${e}`}var Vu=u(()=>{"use strict"});function md(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Dh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),tt;let s=requestAnimationFrame(i);return Dh=s,()=>{Dh===s&&(cancelAnimationFrame(s),Dh=0)}}var Dh,h_=u(()=>{"use strict";zt();Dh=0});function g4(e){return e?qo(e)?e.host:g4(e.parentNode):null}function dte(e,t,n,{mark:o=!0}){let r=u4(t,e),i=o?m4(t,f4(r),new Set(r)):[],s=[],a=[];if(n){let d=u4(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);m4(t,f4(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Bu.get(f)||0)+1;Bu.set(f,h),s.push(f),h===1&&g&&Vh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Hu.get(d)||0)+1;Hu.set(d,c),a.push(d),c===1&&d.setAttribute(p4,"")}),b_+=1,()=>{s.forEach(d=>{let c=(Bu.get(d)||0)-1;Bu.set(d,c),c||(Vh.has(d)||d.removeAttribute("aria-hidden"),Vh.delete(d))}),o&&a.forEach(d=>{let c=(Hu.get(d)||0)-1;Hu.set(d,c),c||d.removeAttribute(p4)}),b_-=1,b_||(Bu=new WeakMap,Vh=new WeakSet,Hu=new WeakMap)}}function x_(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Oe(e[0]).body;return dte(e,r,n,{mark:o})}var p4,Bu,Vh,Hu,b_,u4,f4,m4,h4=u(()=>{"use strict";It();hn();p4="data-base-ui-inert",Bu=new WeakMap,Vh=new WeakSet,Hu=new WeakMap,b_=0;u4=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=g4(n);return e.contains(o)?o:null}).filter(n=>n!=null),f4=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},m4=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{on(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var b4,Bh,pte,ute,Ube,Wbe,x4,y4,w4,Yl=u(()=>{"use strict";b4={style:{transition:"none"}},Bh="data-base-ui-click-trigger",pte="data-base-ui-swipe-ignore",ute="data-swipe-ignore",Ube=`[${pte}]`,Wbe=`[${ute}]`,x4={fallbackAxisSide:"none"},y4={fallbackAxisSide:"end"},w4={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Hh(e={}){let{ref:t,container:n,componentProps:o=nt,elementProps:r}=e,i=Na(),a=w_()?.portalNode,[d,c]=Lt.useState(null),[p,f]=Lt.useState(null),m=ne(b=>{b!==null&&f(b)}),g=Lt.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(dh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=ve("div",o,{ref:[t,m],props:[{id:i,[fte]:""},r]}),w=d&&h?y_.createPortal(h,d):null;return{node:p,nodeId:Lt.isValidElement(h)?h.props.id:void 0,subtree:w}}var Lt,y_,Kl,v4,w_,fte,Fu,Fh=u(()=>{"use strict";"use client";Lt=l(V(),1),y_=l(yr(),1);It();Mi();Wl();_u();He();dt();zt();d_();Lh();At();Ot();Vu();Xe();Yl();Kl=l(T(),1),v4=Lt.createContext(null),w_=()=>Lt.useContext(v4),fte=Di("portal");Fu=Lt.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:p,nodeId:f,subtree:m}=Hh({container:a,ref:n,componentProps:t,elementProps:c}),g=Lt.useRef(null),h=Lt.useRef(null),w=Lt.useRef(null),b=Lt.useRef(null),[x,y]=Lt.useState(null),R=Lt.useRef(!1),v=x?.modal,k=x?.open,S=!!x&&!x.modal&&x.open&&!!p;Lt.useEffect(()=>{if(!p||v)return;function P(I){p&&I.relatedTarget&&ql(I)&&(I.type==="focusin"?R.current&&(m_(p),R.current=!1):(d4(p),R.current=!0))}return Wn(De(p,"focusin",P,!0),De(p,"focusout",P,!0))},[p,v]),K(()=>{!p||k!==!0||!R.current||(m_(p),R.current=!1)},[k,p]);let C=Lt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:w,afterInsideRef:b,portalNode:p,setFocusManagerState:y}),[p]);return(0,Kl.jsxs)(Lt.Fragment,{children:[m,(0,Kl.jsxs)(v4.Provider,{value:C,children:[S&&p&&(0,Kl.jsx)(dd,{"data-type":"outside",ref:g,onFocus:P=>{if(ql(P,p))w.current?.focus();else{let I=x?x.domReference:null;Oh(I)?.focus()}}}),S&&p&&(0,Kl.jsx)("span",{role:d,"aria-owns":f,style:w4}),p&&y_.createPortal(s,p),S&&p&&(0,Kl.jsx)(dd,{"data-type":"outside",ref:h,onFocus:P=>{if(ql(P,p))b.current?.focus();else{let I=x?x.domReference:null;Ah(I)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ke(be.focusOut,P.nativeEvent))}}})]})]})})});function _4(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var S4=u(()=>{"use strict"});var Xl,mte,gte,hte,Ba,Cr,Ds=u(()=>{"use strict";"use client";Xl=l(V(),1),mte=l(T(),1),gte=Xl.createContext(null),hte=Xl.createContext(null),Ba=()=>Xl.useContext(gte)?.id||null,Cr=e=>{let t=Xl.useContext(hte);return e??t}});function bte(e,t){let n=ot(mt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Ai(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function v_(){Ha=Ha.filter(e=>e.deref()?.isConnected)}function R4(e){v_(),e&&on(e)!=="body"&&(Ha.push(new WeakRef(e)),Ha.length>k4&&(Ha=Ha.slice(-k4)))}function C4(){return v_(),Ha[Ha.length-1]?.deref()}function xte(e){return e?Mh(e)?e:Du(e)[0]||e:null}function E4(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=f_(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Mh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function zu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:p="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:w}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:R,dataRef:v}=t.context,k=ne(()=>v.current.floatingContext?.nodeId),S=r===!1,C=Iu(x)&&S,P=wt(r),I=wt(i),M=wt(s),_=wt(p),A=wt(b),E=Cr(h),O=w_(),N=On.useRef(!1),L=On.useRef(!1),F=On.useRef(!1),B=On.useRef(null),H=On.useRef(""),D=On.useRef(""),W=On.useRef(null),U=On.useRef(null),X=So(W,g,O?.beforeInsideRef),z=So(U,O?.afterInsideRef),G=St(),J=St(),q=ro(),ce=O!=null,ie=Ul(y),ye=ne((re=ie)=>re?Du(re):[]),Ce=ne(()=>w?.().filter(re=>re!=null)??[]);On.useEffect(()=>{if(o||!d)return;function re(de){de.key==="Tab"&&Se(ie,bn(Oe(ie)))&&ye().length===0&&!C&&Eo(de)}let _e=Oe(ie);return De(_e,"keydown",re)},[o,ie,d,C,ye]),On.useEffect(()=>{if(o||!b)return;let re=Oe(ie);function _e(){F.current=!1}function de(pe){let Q=mt(pe),we=Ce(),Z=Se(y,Q)||Se(x,Q)||Se(O?.portalNode,Q)||we.some(fe=>fe===Q||Se(fe,Q));F.current=!Z,D.current=pe.pointerType||"keyboard",Jr(Q,`[${Bh}]`)&&(L.current=!0,J.start(0,()=>{L.current=!1}))}function Y(){D.current="keyboard"}return Wn(De(re,"pointerdown",de,!0),De(re,"pointerup",_e,!0),De(re,"pointercancel",_e,!0),De(re,"keydown",Y,!0),_e)},[o,y,x,ie,b,O,J,Ce]),On.useEffect(()=>{if(o||!c)return;let re=Oe(ie);function _e(){L.current=!0,J.start(0,()=>{L.current=!1})}function de(we){let Z=mt(we);Mh(Z)&&(B.current=Z)}function Y(we){let Z=we.relatedTarget,fe=we.currentTarget,Ae=mt(we);d&&Z==null&&Ae!=null&&Se(y,Ae)&&R4(Ae),queueMicrotask(()=>{let je=k(),$=t.context.triggerElements,oe=Ce(),se=Z?.hasAttribute(Di("focus-guard"))&&[W.current,U.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,Zr(m),Zr(f)].includes(Z),te=!(Se(x,Z)||Se(y,Z)||Se(Z,y)||Se(O?.portalNode,Z)||oe.some(ge=>ge===Z||Se(ge,Z))||$.hasMatchingElement(ge=>Se(ge,Z))||se||E&&(Rr(E.nodesRef.current,je).find(ge=>Se(ge.context?.elements.floating,Z)||Se(ge.context?.elements.domReference,Z))||g_(E.nodesRef.current,je).find(ge=>[ge.context?.elements.floating,Ul(ge.context?.elements.floating)].includes(Z)||ge.context?.elements.domReference===Z)));if(fe===x&&ie&&E4(ie),a&&fe!==x&&!Gl(Ae)&&bn(re)===re.body){if(Ze(ie)&&(ie.focus(),a==="popup")){q.request(()=>{ie.focus()});return}let ge=ye(),Ye=B.current,Ue=(Ye&&ge.includes(Ye)?Ye:null)||ge[ge.length-1]||ie;Ze(Ue)&&Ue.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&Z&&te&&!L.current&&(C||Z!==C4())&&(N.current=!0,t.setOpen(!1,ke(be.focusOut,we)))})}function pe(){F.current||(v.current.insideReactTree=!0,G.start(0,()=>{v.current.insideReactTree=!1}))}let Q=Ze(x)?x:null;if(!(!y&&!Q))return Wn(Q&&De(Q,"focusout",Y),Q&&De(Q,"pointerdown",_e),y&&De(y,"focusin",de),y&&De(y,"focusout",Y),y&&O&&De(y,"focusout",pe,!0))},[o,x,y,ie,d,E,O,t,c,a,ye,C,k,v,G,J,q,f,m,Ce]),On.useEffect(()=>{if(o||!y||!b)return;let re=Array.from(O?.portalNode?.querySelectorAll(`[${Di("portal")}]`)||[]),de=(E?g_(E.nodesRef.current,k()):[]).find(fe=>Iu(fe.context?.elements.domReference||null))?.context?.elements.domReference,pe=[...[y,...re,W.current,U.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...Ce()],de,Zr(m),Zr(f),C?x:null].filter(fe=>fe!=null),Q=x_(pe,{ariaHidden:d||C,mark:!1}),we=[y,...re].filter(fe=>fe!=null),Z=x_(we);return()=>{Z(),Q()}},[b,o,x,y,d,O,C,E,k,f,m,Ce]),K(()=>{if(!b||o||!Ze(ie))return;H.current="",D.current="";let re=Oe(ie),_e=bn(re);queueMicrotask(()=>{let de=P.current,Y=typeof de=="function"?de(_.current||""):de;if(Y===void 0||Y===!1||Se(ie,_e))return;let Q=null,we=()=>(Q==null&&(Q=ye(ie)),Q[0]||ie),Z;Y===!0||Y===null?Z=we():Z=Zr(Y),Z=Z||we();let fe=Se(ie,bn(re)),Ae=v.current.openEvent,je=Ae?.type==="mousedown"&&Ai(Ae);md(Z,{sync:je,preventScroll:Z===ie,shouldFocus(){if(!A.current)return!1;if(fe)return!0;let $=bn(re);return!($!==Z&&Se(ie,$))}})})},[o,b,ie,ye,P,_,A,v]);let le=On.useRef(null);K(()=>{if(o||!ie){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let re=Oe(ie),_e=bn(re),de=_.current==null;R4(_e);function Y(Q){if(Q.open||(H.current=bte(Q.nativeEvent,D.current)),(Q.reason===be.focusOut&&Q.triggerElement?.hasAttribute(Di("focus-guard"))||Q.reason===be.triggerHover&&Q.nativeEvent.type==="mouseleave")&&(N.current=!0),Q.reason===be.outsidePress)if(Q.nested)N.current=!1;else if(Ai(Q.nativeEvent)||sd(Q.nativeEvent))N.current=!1;else{let we=!1;Oe(ie).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?N.current=!1:N.current=!0}}R.on("openchange",Y);function pe(Q){let we=I.current,Z=typeof we=="function"?we(Q):we;if(Z===void 0||Z===!1)return null;Z===null&&(Z=!0);let fe=x?.isConnected?x:null,Ae=_e?.isConnected&&on(_e)!=="body"?_e:null,je=de?Ae||fe:fe||Ae;return je||(je=C4()||null),typeof Z=="boolean"?je:Zr(Z)||je||null}return()=>{R.off("openchange",Y);let Q=bn(re),we=Ce(),Z=Se(y,Q)||we.some(oe=>oe===Q||Se(oe,Q))||E&&Rr(E.nodesRef.current,k(),!1).some(oe=>Se(oe.context?.elements.floating,Q)),fe=I.current,Ae=H.current,je=pe(Ae),$={cancelled:!1};le.current=$,queueMicrotask(()=>{le.current===$&&(le.current=null);let oe=xte(je),se=M.current??typeof fe!="boolean";if(!$.cancelled&&fe&&!N.current&&Ze(oe)&&(!(!se&&oe!==Q&&Q!==re.body)||Z)){let te={preventScroll:!0};Ae==="keyboard"&&(te.focusVisible=!0),oe.focus(te)}N.current=!1})}},[o,y,ie,I,M,_,R,E,x,k,Ce]),K(()=>{if(!vt.engine.webkit||b||!y)return;let re=bn(Oe(y));!Ze(re)||!Ns(re)||Se(y,re)&&re.blur()},[b,y]),K(()=>{if(!(o||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[o,O,d,b,t,c,x]),K(()=>{if(!(o||!ie))return E4(ie),()=>{queueMicrotask(v_)}},[o,ie]);let he=!o&&(d?!C:!0)&&(ce||d);return(0,ju.jsxs)(On.Fragment,{children:[he&&(0,ju.jsx)(dd,{"data-type":"inside",ref:X,onFocus:re=>{if(d){let _e=ye();md(_e[_e.length-1])}else O?.portalNode&&(N.current=!1,ql(re,O.portalNode)?Ah(x)?.focus():Zr(m??O.beforeOutsideRef)?.focus())}}),n,he&&(0,ju.jsx)(dd,{"data-type":"inside",ref:z,onFocus:re=>{d?md(ye()[0]):O?.portalNode&&(c&&(N.current=!0),ql(re,O.portalNode)?Oh(x)?.focus():Zr(f??O.afterOutsideRef)?.focus())}})]})}var On,ju,k4,Ha,T4=u(()=>{"use strict";"use client";On=l(V(),1);It();Mi();Wl();Ol();Aa();dt();He();zn();Sr();Ci();hn();d_();so();kr();Lh();fd();ud();At();Ot();Vu();h_();h4();Fh();Ds();Yl();R0();ju=l(T(),1);k4=20,Ha=[]});function Wu(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=be.triggerPress}=t,c=e.context.dataRef,p=Uu.useRef(void 0),f=ro(),m=St(),g=Uu.useMemo(()=>{function h(b,x,y,R){let v=ke(d,x,y);b&&R==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function w(b,x,y){let R=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:R&&(typeof s=="function"?s():s)?!y(R.type):!1}return{onPointerDown(b){p.current=Ko(b.pointerType,!0)&&sd(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=p.current,y=b.nativeEvent,R=e.select("open");if(b.button!==0||o==="click"||Ko(x,!0)&&i)return;let v=w(R,b.currentTarget,P=>P==="click"||P==="mousedown"),k=mt(y),S=Ns(k);if(S||x==="virtual"){h(v,y,S?k:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(v,y,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=p.current;if(o==="mousedown"&&x){p.current=void 0;return}if(Ko(x,!0)&&i)return;let y=e.select("open"),R=w(y,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(R,b.nativeEvent,b.currentTarget,x)},onKeyDown(){p.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return Uu.useMemo(()=>n?{reference:g}:nt,[n,g])}var Uu,P4=u(()=>{"use strict";"use client";Uu=l(V(),1);Ci();zn();zt();so();kr();At();Ot()});function yte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,p=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:p,x:f,y:m,top:m,right:f+c,bottom:m+p,left:f}}}}function I4(e){return e!=null&&e.clientX!=null}function __(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Po.useRef(!1),c=Po.useRef(null),[p,f]=Po.useState(),[m,g]=Po.useState([]),h=ne(R=>{e.set("positionReference",R)}),w=ne((R,v,k)=>{d.current||a.current.openEvent&&!I4(a.current.openEvent)||e.set("positionReference",yte(k??s,{x:R,y:v,axis:o,dataRef:a,pointerType:p}))}),b=ne(R=>{r?c.current||(w(R.clientX,R.clientY,R.currentTarget),g([])):w(R.clientX,R.clientY,R.currentTarget)}),x=Ko(p)?i:r;Po.useEffect(()=>{if(!n){h(s);return}if(!x)return;function R(){c.current?.(),c.current=null}let v=ot(i);function k(S){let C=mt(S);Se(i,C)?R():w(S.clientX,S.clientY)}return!a.current.openEvent||I4(a.current.openEvent)?c.current=De(v,"mousemove",k):h(s),R},[x,n,i,a,s,e,w,h,m]),Po.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Po.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Po.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=Po.useMemo(()=>{function R(v){f(v.pointerType)}return{onPointerDown:R,onPointerEnter:R,onMouseMove:b,onMouseEnter:b}},[b]);return Po.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Po,N4=u(()=>{"use strict";"use client";Po=l(V(),1);Mi();dt();It();so();kr()});function wte(){return!1}function vte(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Zl(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=wte,bubbles:a,externalTree:d}=t,c=e.useState("open"),p=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Cr(d),h=ne(typeof r=="function"?r:()=>!1),w=typeof r=="function"?h:r,b=w!==!1,x=ne(()=>i),{escapeKey:y,outsidePress:R}=vte(a),v=$n.useRef(!1),k=$n.useRef(!1),S=$n.useRef(!1),C=$n.useRef(!1),P=$n.useRef(!1),I=$n.useRef(""),M=$n.useRef(null),_=St(),A=St(),E=St(),O=ne(()=>{A.clear(),f.current.insideReactTree=!1}),N=ne(z=>{let G=f.current.floatingContext?.nodeId;return(g?Rr(g.nodesRef.current,G):[]).some(q=>q.context?.open&&!q.context.dataRef.current[z])}),L=ne(z=>Sh(z,e.select("floatingElement"))||Sh(z,e.select("domReferenceElement"))),F=ne(z=>{s()&&e.setOpen(!1,ke(be.triggerPress,z.nativeEvent))}),B=ne(z=>{if(!c||!n||!o||z.key!=="Escape")return;let G=VN(z)?z.nativeEvent:z;if(P.current||G.isComposing||!y&&N("__escapeKeyBubbles"))return;let J=ke(be.escapeKey,G);e.setOpen(!1,J),J.isCanceled||z.preventDefault(),!y&&!J.isPropagationAllowed&&z.stopPropagation()}),H=ne(()=>{f.current.insideReactTree=!0,A.start(0,O)}),D=ne(z=>{if(!c||!n||z.button!==0)return;let G=mt(z.nativeEvent);Se(e.select("floatingElement"),G)&&(v.current||(v.current=!0,k.current=!1))}),W=ne(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(k.current=!0)});$n.useEffect(()=>{function z(G){G.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),$n.useEffect(()=>O,[O]),$n.useEffect(()=>{if(!c||!n)return c||(C.current=!1,P.current=!1,I.current="",M.current=null),O;f.current.__escapeKeyBubbles=y,f.current.__outsidePressBubbles=R;let z=new io,G=Oe(p);function J(){E.clear(),P.current=!0}function q(){P.current=!0,E.start(vt.engine.webkit?5:0,()=>{P.current=!1})}function ce(){S.current=!0,z.start(0,()=>{S.current=!1})}function ie(){v.current=!1,k.current=!1}function ye(){let $=I.current,oe=$==="pen"||!$?"mouse":$,se=x(),te=typeof se=="function"?se():se;return typeof te=="string"?te:te[oe]}function Ce($){let oe=ye();return oe==="intentional"&&$.type!=="click"||oe==="sloppy"&&$.type==="click"}function le($){let oe=f.current.floatingContext?.nodeId,se=g&&Rr(g.nodesRef.current,oe).some(te=>Sh($,te.context?.elements.floating));return L($)||se}function he($){if(Ce($)){$.type!=="click"&&!L($)&&(z.clear(),S.current=!1),O();return}if(f.current.insideReactTree){O();return}let oe=mt($),se=`[${Di("inert")}]`,te=Fe(oe)?oe.getRootNode():null,ge=Array.from((qo(te)?te:Oe(e.select("floatingElement"))).querySelectorAll(se)),Ye=e.context.triggerElements;if(oe&&(Ye.hasElement(oe)||Ye.hasMatchingElement(Qe=>Se(Qe,oe))))return;let Ue=Fe(oe)?oe:null;for(;Ue&&!Ni(Ue);){let Qe=Pi(Ue);if(Ni(Qe)||!Fe(Qe))break;Ue=Qe}if(!(ge.length&&Fe(oe)&&!UN(oe)&&!Se(oe,e.select("floatingElement"))&&ge.every(Qe=>!Se(Ue,Qe)))){if(Ze(oe)&&!("touches"in $)){let Qe=Ni(oe),Ft=gn(oe),_n=/auto|scroll/,Qn=Qe||_n.test(Ft.overflowX),jo=Qe||_n.test(Ft.overflowY),lt=Qn&&oe.clientWidth>0&&oe.scrollWidth>oe.clientWidth,eo=jo&&oe.clientHeight>0&&oe.scrollHeight>oe.clientHeight,to=Ft.direction==="rtl",zo=eo&&(to?$.offsetX<=oe.offsetWidth-oe.clientWidth:$.offsetX>oe.clientWidth),qt=lt&&$.offsetY>oe.clientHeight;if(zo||qt)return}if(!le($)){if(ye()==="intentional"){if($.detail!==0&&!Ai($)&&!C.current)return;if(S.current){z.clear(),S.current=!1;return}}typeof w=="function"&&!w($)||N("__outsidePressBubbles")||(e.setOpen(!1,ke(be.outsidePress,$)),O())}}}function re($){ye()!=="sloppy"||$.pointerType==="touch"||!e.select("open")||!n||L($)||he($)}function _e($){if(ye()!=="sloppy"||!e.select("open")||!n||L($))return;let oe=$.touches[0];oe&&(M.current={startTime:Date.now(),startX:oe.clientX,startY:oe.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},_.start(1e3,()=>{M.current&&(M.current.dismissOnTouchEnd=!1,M.current.dismissOnMouseDown=!1)}))}function de($,oe){let se=mt($);if(!se)return;let te=De(se,$.type,()=>{oe($),te()})}function Y($){I.current="touch",de($,_e)}function pe($){_.clear(),$.type==="pointerdown"&&($.button===0&&(C.current=!0),I.current=$.pointerType),!($.type==="mousedown"&&M.current&&!M.current.dismissOnMouseDown)&&de($,oe=>{oe.type==="pointerdown"?re(oe):he(oe)})}function Q($){if($.type==="pointercancel"&&(C.current=!1),!v.current)return;let oe=k.current;if(ie(),ye()==="intentional"){if($.type==="pointercancel"){oe&&ce();return}if(!le($)){if(oe){ce();return}typeof w=="function"&&!w($)||(z.clear(),S.current=!0,O())}}}function we($){if(ye()!=="sloppy"||!M.current||L($))return;let oe=$.touches[0];if(!oe)return;let se=Math.abs(oe.clientX-M.current.startX),te=Math.abs(oe.clientY-M.current.startY),ge=Math.sqrt(se*se+te*te);ge>5&&(M.current.dismissOnTouchEnd=!0),ge>10&&(he($),_.clear(),M.current=null)}function Z($){de($,we)}function fe($){ye()!=="sloppy"||!M.current||L($)||(M.current.dismissOnTouchEnd&&he($),_.clear(),M.current=null)}function Ae($){de($,fe)}let je=Wn(o&&Wn(De(G,"keydown",B),De(G,"compositionstart",J),De(G,"compositionend",q)),b&&Wn(De(G,"click",pe,!0),De(G,"pointerdown",pe,!0),De(G,"pointerup",Q,!0),De(G,"pointercancel",Q,!0),De(G,"mousedown",pe,!0),De(G,"mouseup",Q,!0),De(G,"touchstart",Y,{capture:!0,passive:!0}),De(G,"touchmove",Z,{capture:!0,passive:!0}),De(G,"touchend",Ae,{capture:!0,passive:!0})));return()=>{je(),z.clear(),ie(),S.current=!1}},[f,p,o,b,w,c,n,y,R,B,O,x,N,L,g,e,_,E]);let U=$n.useMemo(()=>({onKeyDown:B,onPointerDown:F,onClick:F}),[B,F]),X=$n.useMemo(()=>({onKeyDown:B,onPointerDown:W,onMouseDown:W,onClickCapture:H,onMouseDownCapture(z){H(),D(z)},onPointerDownCapture(z){H(),D(z)},onMouseUpCapture:H,onTouchEndCapture:H,onTouchMoveCapture:H}),[B,H,D,W]);return $n.useMemo(()=>n?{reference:U,floating:X,trigger:U}:{},[n,U,X])}var $n,M4=u(()=>{"use strict";"use client";$n=l(V(),1);Mi();Wl();hn();dt();zn();It();Sr();Ds();At();Ot();Vu();so();kr();fd()});var A4=u(()=>{"use strict"});var gd,jh=u(()=>{"use strict";fn();At();Ot();gd=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(it(99,this.componentName,t,this.componentName));n.setOpen(!0,ke(be.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ke(be.imperativeAction))}}});function O4(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),p=s;return t.useSyncedValue("floatingId",r),K(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};Fe(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=p,o.context.nested=i,o}var L4=u(()=>{"use strict";"use client";He();It()});function zh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=ne(r),{mounted:d,setMounted:c,transitionStatus:p}=Ei(t,!1,!1,s),f=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=S_.useRef(d),g=S_.useRef(!1),h=ah(),w=()=>{m.current=!1,c(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&w())});let b=ne(()=>{if(m.current){if(t){g.current=!0,h();return}w()}});return ko({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:p,preventUnmountingOnClose:f,forceUnmount:b}}var S_,k_=u(()=>{"use strict";"use client";S_=l(V(),1);dt();He();D0();nd();Ia()});function B4(e){return t=>t==="touch"?e.current:!0}function Uh(e,t=!1){let n=Na(),o=Ba()!=null,r=ft(()=>e(n,o)).current;return O4({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Wh({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function D4(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function _te(e,t){let n=R_.useRef(null);return ne(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),D4(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),D4(t))})}function C_(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function E_(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function H4(e,t,n,o={}){let r=n.reason,i=r===be.triggerHover,s=t&&r===be.triggerFocus,a=!t&&(r===be.triggerPress||r===be.escapeKey),d=E_(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let p=C_(e.state,t,n.trigger,d()),f={...o.extraState,...p};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?V4.flushSync(c):c()}function $h(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=_te(e,n),s=ne(d=>{let c=n.select("open"),p=n.select("activeTriggerId");if(p===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(p==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=ne(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Gh(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=R_.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let p=e.select("activeTriggerId"),f=null;if(p){let m=e.context.triggerElements.getById(p);if(m)o.current=p,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===p?f=p:o.current=null)}}else o.current=null;if(!f&&!p&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=ke(be.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function qh(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=zh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ft(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Yh(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:nt,inactiveTriggerProps:nt,popupProps:nt})},[e])}function F4(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var R_,V4,hd,T_=u(()=>{"use strict";"use client";R_=l(V(),1),V4=l(yr(),1);zt();_u();dt();He();jn();wh();Ds();L4();k_();At();Ot();hd={tabIndex:-1,[Cu]:""}});var Vi,j4=u(()=>{"use strict";Vi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var z4=u(()=>{"use strict"});function $u(){return{s:Rte,v:void 0,o:null,p:null}}function Cte(e){return e instanceof W4?e.deref():e}function Ete(e,t={}){let n=$u(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,p=!1;function f(){a>=r&&(s=n,n=$u(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,y=h;x<y;x++){let R=arguments[x];if(typeof R=="function"||typeof R=="object"&&R!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let k=v.get(R);k===void 0?(g=$u(),v.set(R,g)):g=k}else{let v=g.p;v===null&&(g.p=v=new Map);let k=v.get(R);k===void 0?(g=$u(),v.set(R,g),a++):g=k}}if(g.s===Kh)return g.v;if(s!==null){let x=s;for(let y=0,R=h;y<R;y++){let v=arguments[y],k;if(typeof v=="function"||typeof v=="object"&&v!==null){let S=x.o;k=S!==null?S.get(v):void 0}else{let S=x.p;k=S!==null?S.get(v):void 0}if(k===void 0){x=null;break}x=k}if(x!==null&&x.s===Kh){let y=g;return y.s=Kh,y.v=x.v,f(),x.v}}let w=g,b=e.apply(null,arguments);if(c++,o){let x=Cte(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new W4(b):b}return w.s=Kh,w.v=b,i&&f(),b}return m.clearCache=()=>{n=$u(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function Tte(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Pte(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function Ite(e){let t=Array.isArray(e[0])?e[0]:e;return Pte(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function $4(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),Tte(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let p={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=Ete,argsMemoizeOptions:h=[]}=p,w=U4(m),b=U4(h),x=Ite(r),y=f(function(){return i++,c.apply(null,arguments)},...w),R=!0,v=g(function(){s++;let{length:S}=x,C=new Array(S);for(let P=0;P<S;P++)C[P]=x[P].apply(null,arguments);return a=y.apply(null,C),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function Nte(e){let t;return{get(n){return t&&e(t.key,n)?t.value:P_},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function Mte(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return P_}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:p}=c;for(let f=0;f<p;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function Ote(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function I_(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=Ate,maxSize:r=1,resultEqualityCheck:i}=n,s=Ote(o),a=0,d=r<=1?Nte(s):Mte(r,s);function c(){let p=d.get(arguments);if(p===P_){if(p=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(p,i);f&&(p=f.value,a!==0&&a--)}d.put(arguments,p)}return p}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var Ste,kte,W4,Rte,Kh,P_,U4,Ate,N_=u(()=>{"use strict";Ste=class{constructor(e){this.value=e}deref(){return this.value}},kte=()=>typeof WeakRef>"u"?Ste:WeakRef,W4=kte(),Rte=0,Kh=1;P_=Symbol("NOT_FOUND");U4=e=>Array.isArray(e)?e:[e];Ate=(e,t)=>e===t});var G4=u(()=>{"use strict";N_()});var q4,Lte,Dte,Gye,Y4=u(()=>{"use strict";fn();N_();G4();q4={maxSize:1,equalityCheck:Object.is},Lte=$4({memoize:I_,memoizeOptions:q4}),Dte=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...q4,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(it(2));return(f,m,g,h)=>{let w=f.__cacheKey__;w||(w={id:i},f.__cacheKey__=w,i+=1);let b=r.get(w);if(!b){let x=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>y[0],s];break}case 2:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(x=[...x,n]),b=Lte(...x),b.selectorArgs=y,r.set(w,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},Gye=Dte()});var X4=bt(K4=>{"use strict";var bd=V();function Vte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Bte=typeof Object.is=="function"?Object.is:Vte,Hte=bd.useState,Fte=bd.useEffect,jte=bd.useLayoutEffect,zte=bd.useDebugValue;function Ute(e,t){var n=t(),o=Hte({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return jte(function(){r.value=n,r.getSnapshot=t,M_(r)&&i({inst:r})},[e,n,t]),Fte(function(){return M_(r)&&i({inst:r}),e(function(){M_(r)&&i({inst:r})})},[e]),zte(n),n}function M_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Bte(e,n)}catch{return!0}}function Wte(e,t){return t()}var $te=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Wte:Ute;K4.useSyncExternalStore=bd.useSyncExternalStore!==void 0?bd.useSyncExternalStore:$te});var Gu=bt((Kye,Z4)=>{"use strict";Z4.exports=X4()});var Q4=bt(J4=>{"use strict";var Xh=V(),Gte=Gu();function qte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yte=typeof Object.is=="function"?Object.is:qte,Kte=Gte.useSyncExternalStore,Xte=Xh.useRef,Zte=Xh.useEffect,Jte=Xh.useMemo,Qte=Xh.useDebugValue;J4.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Xte(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Jte(function(){function d(g){if(!c){if(c=!0,p=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,Yte(p,g))return h;var w=o(g);return r!==void 0&&r(h,w)?(p=g,h):(p=g,f=w)}var c=!1,p,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=Kte(e,i[0],i[1]);return Zte(function(){s.hasValue=!0,s.value=a},[a]),Qte(a),a}});var tM=bt((Zye,eM)=>{"use strict";eM.exports=Q4()});function oM(){return O_}function rM(e){A_.push(e)}function qu(e){let t=(n,o)=>{let r=ft(ene).current,i;try{O_=r;for(let s of A_)s.before(r);i=e(n,o);for(let s of A_)s.after(r);r.didInitialize=!0}finally{O_=void 0}return i};return t.displayName=e.displayName||e.name,t}function Zh(e){return nM.forwardRef(qu(e))}function ene(){return{didInitialize:!1}}var nM,A_,O_,xd=u(()=>{"use strict";nM=l(V(),1);jn();A_=[]});function Jh(e,t,n,o,r){return nne(e,t,n,o,r)}function one(e,t,n,o,r){let i=iM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,L_.useSyncExternalStore)(e.subscribe,i,i)}function rne(e,t,n,o,r){let i=oM();if(!i)return one(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function ine(e,t,n,o,r){return(0,sM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var iM,L_,sM,tne,nne,Qh=u(()=>{"use strict";iM=l(V(),1),L_=l(Gu(),1),sM=l(tM(),1);Kg();xd();tne=Qc(19),nne=tne?rne:ine;rM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,L_.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var eb,D_=u(()=>{"use strict";Qh();eb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Jh(this,t,n,o,r)}}});var Jl,Er,aM=u(()=>{"use strict";"use client";Jl=l(V(),1);D_();Qh();dt();He();zt();Er=class extends eb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Jl.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Jl.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Jl.useDebugValue(t),Jh(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Jl.useDebugValue(t);let o=ne(n??tt);this.context[t]=o}useStateSetter(t){let n=Jl.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var tb,sne,ane,lM,cM=u(()=>{"use strict";"use client";tb=l(V(),1),sne=l(yr(),1),ane=l(Gu(),1),lM=l(T(),1)});var yd=u(()=>{"use strict";z4();Y4();Qh();D_();aM();cM()});var Vs=u(()=>{"use strict";so();fd();kr();ud();Lh()});var lne,wd,V_=u(()=>{"use strict";yd();S4();Vs();lne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},wd=class extends Er{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:_4(),nested:o,triggerElements:i},lne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&BN(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function ob(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new wd({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:nt,inactiveTriggerProps:nt,popupProps:nt}}function pM(e,t){return t!==void 0&&nb(e)&&Yu(e)===t}function cne(e,t){return pM(e,t)?!0:t!==void 0&&nb(e)&&Yu(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Yu,nb,dM,rb,uM=u(()=>{"use strict";zt();V_();Yu=e=>e.triggerIdProp??e.activeTriggerId,nb=e=>e.openProp??e.open,dM=e=>(e.popupElement?.id??e.floatingId)||void 0;rb={open:nb,mounted:e=>e.mounted,transitionStatus:e=>nb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Yu,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:dM,isTriggerActive:(e,t)=>t!==void 0&&Yu(e)===t,isOpenedByTrigger:(e,t)=>pM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Yu(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>cne(e,t)?dM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function ib(e){let t=B_.useCallback(o=>e===void 0?tt:e.subscribeStore(o),[e]),n=B_.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,fM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var B_,fM,mM=u(()=>{"use strict";"use client";B_=l(V(),1),fM=l(Gu(),1);zt()});var Tr=u(()=>{"use strict";A4();jh();T_();j4();uM();mM()});function H_(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Na(),i=Ba()!=null,s=ft(()=>new wd({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Vi,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=Fe(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var gM=u(()=>{"use strict";"use client";It();_u();He();jn();Tr();Ds();V_()});function j_(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Bi.useRef(!1),a=Bi.useRef(null),d=Bi.useRef(!0),c=St();Bi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=ot(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ze(b)&&b===bn(Oe(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function w(){d.current=!1}return Wn(De(m,"blur",g),F_&&De(m,"keydown",h,!0),F_&&De(m,"pointerdown",w,!0))},[e,n]),Bi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===be.triggerPress||m.reason===be.escapeKey){let g=e.select("domReferenceElement");Fe(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let p=Bi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=mt(m.nativeEvent);if(Fe(h)){if(F_&&!m.relatedTarget){if(!d.current&&!Ns(h))return}else if(!WN(h))return}let w=Oa(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&w||!o){e.setOpen(!0,ke(be.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,ke(be.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,w=Fe(g)&&g.hasAttribute(Di("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=bn(Oe(b));!g&&x===b||Se(i.current.floatingContext?.refs.floating.current,x)||Se(b,x)||w||Oa(g??x,e.context.triggerElements)||e.setOpen(!1,ke(be.triggerFocus,h))})}}},[i,o,e,c]);return Bi.useMemo(()=>n?{reference:p,trigger:p}:{},[n,p])}var Bi,F_,hM=u(()=>{"use strict";"use client";Bi=l(V(),1);Mi();Sr();Wl();hn();zn();It();Vu();so();At();Ot();F_=vt.os.mac&&vt.engine.webkit});function vd(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&sb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),sb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function ab(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=sb.get(n);i&&i!==e&&vd(i),vd(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,sb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function _d(e){let t=e.context.dataRef.current,n=ft(()=>t.hoverInteractionState??z_.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),ed(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var z_,sb,lb=u(()=>{"use strict";"use client";Zg();jn();zn();Vs();z_=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new io;restTimeout=new io;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},sb=new WeakMap});function W_(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Cr(),p=Ba(),f=_d(e),m=St(),g=ne(()=>kh(d.current.openEvent?.type,f.interactedInside)),h=ne(()=>$N(d.current.openEvent?.type)),w=ne(()=>{vd(f)});K(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,w())},[i,f,w]),U_.useEffect(()=>w,[w]),K(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&Fe(a)&&s){let b=a,x=s,y=Oe(s),R=c?.nodesRef.current.find(C=>C.id===p)?.context?.elements.floating;R&&(R.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,k=R!==x?R:null,S=f.handleCloseOptions?.getScope?.()??v??k??Jr(b,"[data-rootownerid]")??y.body;return ab(f,{scopeElement:S,referenceElement:b,floatingElement:x}),()=>{w()}}},[n,i,a,s,f,h,c,p,w]),U_.useEffect(()=>{if(!n)return;function b(){return!!(c&&p&&Rr(c.nodesRef.current,p).length>0)}function x(C){let P=ei(o,"close",f.pointerType),I=()=>{e.setOpen(!1,ke(be.triggerHover,C)),c?.events.emit("floating.closed",C)};P?f.openChangeTimeout.start(P,I):(f.openChangeTimeout.clear(),I())}function y(C){let P=mt(C);if(!s_(P)){f.interactedInside=!1;return}f.interactedInside=Jr(P,"[aria-haspopup]")!=null}function R(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",k),w()}function v(C){if(b()&&c){c.events.on("floating.closed",k);return}if(Oa(C.relatedTarget,e.context.triggerElements))return;let P=d.current.floatingContext?.nodeId??r,I=C.relatedTarget;if(!(c&&P&&Fe(I)&&Rr(c.nodesRef.current,P,!1).some(_=>Se(_.context?.elements.floating,I)))){if(f.handler){f.handler(C);return}w(),h()&&!g()&&x(C)}}function k(C){!c||!p||b()||m.start(0,()=>{c.events.off("floating.closed",k),e.setOpen(!1,ke(be.triggerHover,C)),c.events.emit("floating.closed",C)})}let S=s;return Wn(S&&De(S,"mouseenter",R),S&&De(S,"mouseleave",v),S&&De(S,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",k)})},[n,s,e,d,o,r,h,g,w,f,c,p,m])}var U_,bM=u(()=>{"use strict";"use client";U_=l(V(),1);Mi();Wl();He();hn();dt();zn();It();At();Ot();Ds();so();fd();lb();Nu()});function $_(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=dne,externalTree:c,isActiveTrigger:p=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:w,events:b}=e.context,x=Cr(c),y=_d(e),R=Fa.useRef(!1),v=wt(r),k=wt(o),S=wt(s),C=wt(n),P=wt(g),I=wt(m),M=ne(()=>kh(w.current.openEvent?.type,y.interactedInside)),_=ne(()=>P.current?.()!==!1),A=ne((N,L,F)=>{let B=e.context.triggerElements;if(B.hasElement(L))return!N||!Se(N,L);if(!Fe(F))return!1;let H=F;return B.hasMatchingElement(D=>Se(D,H))&&(!N||!Se(N,H))}),E=ne(()=>{if(!y.handler)return;Oe(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),O=ne(()=>{vd(y)});return p&&(y.handleCloseOptions=r?.__options),Fa.useEffect(()=>E,[E]),Fa.useEffect(()=>{if(!n)return;function N(L){L.open?R.current=!1:(R.current=L.reason===be.triggerHover,E(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",N),()=>{b.off("openchange",N)}},[n,b,y,E]),Fa.useEffect(()=>{if(!n)return;function N(W,U=!0){let X=ei(k.current,"close",y.pointerType);X?y.openChangeTimeout.start(X,()=>{e.setOpen(!1,ke(be.triggerHover,W)),x?.events.emit("floating.closed",W)}):U&&(y.openChangeTimeout.clear(),e.setOpen(!1,ke(be.triggerHover,W)),x?.events.emit("floating.closed",W))}let L=d.current??(p?e.select("domReferenceElement"):null);if(!Fe(L))return;function F(W){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Ko(y.pointerType))return;let U=a_(S.current),X=ei(k.current,"open",y.pointerType),z=mt(W),G=W.currentTarget??null,J=e.select("domReferenceElement"),q=G;if(Fe(z)&&!e.context.triggerElements.hasElement(z)){for(let de of e.context.triggerElements.elements())if(Se(de,z)){q=de;break}}Fe(G)&&Fe(J)&&!e.context.triggerElements.hasElement(G)&&Se(G,J)&&(q=J);let ce=q==null?!1:A(J,q,z),ie=e.select("open"),ye=I.current?.()??e.select("transitionStatus")==="ending",Ce=!ie&&ye&&R.current,le=!ce&&Fe(q)&&Fe(J)&&Se(J,q)&&Ce,he=U>0&&!X,re=ce&&(ie||Ce)||le,_e=!ie||ce;if(re){_()&&e.setOpen(!0,ke(be.triggerHover,W,q));return}he||(X?y.openChangeTimeout.start(X,()=>{_e&&_()&&e.setOpen(!0,ke(be.triggerHover,W,q))}):_e&&_()&&e.setOpen(!0,ke(be.triggerHover,W,q)))}function B(W){if(M()){O();return}E();let U=e.select("domReferenceElement"),X=Oe(U);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=w.current.floatingContext??f?.();if(Oa(W.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||y.openChangeTimeout.clear();let J=d.current;y.handler=v.current({...z,tree:x,x:W.clientX,y:W.clientY,onClose(){O(),E(),C.current&&!M()&&J===e.select("domReferenceElement")&&N(W,!0)}}),X.addEventListener("mousemove",y.handler),y.handler(W);return}(y.pointerType==="touch"?!Se(e.select("floatingElement"),W.relatedTarget):!0)&&N(W)}function H(W){Se(L,W.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let D=h?De(L,"mouseout",H):void 0;return a?Wn(De(L,"mousemove",F,{once:!0}),De(L,"mouseenter",F),De(L,"mouseleave",B),D):Wn(De(L,"mouseenter",F),De(L,"mouseleave",B),D)},[E,O,w,k,e,n,v,y,p,A,M,i,a,S,d,x,C,f,I,_,h]),Fa.useMemo(()=>{if(!n)return;function N(L){y.pointerType=L.pointerType}return{onPointerDown:N,onPointerEnter:N,onMouseMove(L){let{nativeEvent:F}=L,B=L.currentTarget,H=e.select("domReferenceElement"),D=e.select("open"),W=A(H,B,L.target);if(i&&!Ko(y.pointerType))return;if(D&&W&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let G=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;ab(y,{scopeElement:G,referenceElement:B,floatingElement:z})}}let U=a_(S.current);if(D&&!W||U===0||!W&&y.restTimeoutPending&&L.movementX**2+L.movementY**2<2)return;y.restTimeout.clear();function X(){if(y.restTimeoutPending=!1,M())return;let z=e.select("open");!y.blockMouseMove&&(!z||W)&&_()&&e.setOpen(!0,ke(be.triggerHover,F,B))}y.pointerType==="touch"?xM.flushSync(()=>{X()}):W&&D?X():(y.restTimeoutPending=!0,y.restTimeout.start(U,X))}}},[n,y,M,A,i,e,S,_])}var Fa,xM,dne,yM=u(()=>{"use strict";"use client";Fa=l(V(),1),xM=l(yr(),1);Mi();Wl();hn();dt();Aa();It();At();Ot();Ds();so();kr();lb();Nu();dne={current:null}});function wM(e){return vt.engine.webkit&&e.movementX===0&&e.movementY===0}function db(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function cb(e,t){return db(t,e===e_||e===yh,e===Eu||e===Tu)}function G_(e,t,n){return db(t,e===yh,n?e===Eu:e===Tu)||e==="Enter"||e===" "||e===""}function pne(e,t,n){return db(t,n?e===Eu:e===Tu,e===yh)}function une(e,t,n,o){let r=n?e===Tu:e===Eu,i=e===e_;return t==="both"||t==="horizontal"&&o?e==="Escape":db(t,r,i)}function q_(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:p=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:w=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:y,id:R,resetOnPointerLeave:v=!0,externalTree:k,nestedReturnFocusRef:S,grid:C}=t,P=C!=null,I=e.useState("open"),M=e.useState("floatingElement"),_=e.useState("domReferenceElement"),A=e.context.dataRef,E=Ul(M),O=Iu(_),N=wt(E),L=Ba(),F=Cr(k),B=Ln.useRef(m),H=Ln.useRef(s??-1),D=Ln.useRef(null),W=Ln.useRef(!0),U=ne($=>{r(H.current===-1?null:H.current,$)}),X=Ln.useRef(!!M),z=Ln.useRef(I),G=Ln.useRef(!1),J=Ln.useRef(!1),q=Ln.useRef(null),ce=wt(w),ie=wt(I),ye=wt(s),Ce=wt(v),le=ro(),he=ro(),re=ne(()=>{le.cancel();function $(ge){f||(q.current=md(ge,{sync:G.current,preventScroll:!0}))}let oe=n.current[H.current],se=J.current;oe&&$(oe),(G.current?ge=>ge():ge=>le.request(ge))(()=>{let ge=n.current[H.current]||oe;if(!ge)return;oe||$(ge),we&&(se||!W.current)&&ge.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{A.current.orientation=b},[A,b]),K(()=>{I||(D.current=null),(!I||m!=="auto")&&(B.current=m)},[I,m]),K(()=>{i&&(I&&M?(H.current=s??-1,B.current&&s!=null&&(J.current=!0,U())):X.current&&(H.current=-1,U()))},[i,I,M,s,U]),K(()=>{if(i){if(!I){G.current=!1;return}if(M)if(o==null){if(G.current=!1,ye.current!=null)return;if(X.current&&(H.current=-1,re()),(!z.current||!X.current)&&B.current&&(D.current!=null||B.current===!0&&D.current==null)){let $=0,oe=()=>{n.current[0]==null?($<2&&($?te=>he.request(te):queueMicrotask)(oe),$+=1):(H.current=D.current==null||G_(D.current,x,p)||c?$l(n):pd(n),D.current=null,U())};oe()}}else Os(n.current,o)||(H.current=o,re(),J.current=!1)}},[i,I,M,o,ye,c,n,x,p,U,re,he]),K(()=>{if(!i||M||!F||f||!X.current)return;let $=F.nodesRef.current,oe=$.find(ge=>ge.id===L)?.context?.elements.floating,se=bn(Oe(_??oe??null)),te=$.some(ge=>ge.context&&Se(ge.context.elements.floating,se));oe&&!te&&W.current&&oe.focus({preventScroll:!0})},[i,M,_,F,L,f]),K(()=>{z.current=I,X.current=!!M});let _e=o!=null,de=ne($=>{if(!ie.current)return;let oe=n.current.indexOf($.currentTarget);oe!==-1&&(H.current!==oe||o!==oe)&&(H.current=oe,U($))}),Y=ne(()=>y??F?.nodesRef.current.find($=>$.id===L)?.context?.dataRef?.current.orientation),pe=ne(()=>$l(n,ce.current)),Q=ne($=>{if(W.current=!1,G.current=!0,$.which===229||!ie.current&&$.currentTarget===N.current)return;if(c&&une($.key,b,p,P)){cb($.key,Y())||Eo($),e.setOpen(!1,ke(be.listNavigation,$.nativeEvent));let ge=S?.current??_;Ze(ge)&&ge.focus();return}o!=null&&o!==H.current&&!Os(n.current,o)&&(H.current=o);let oe=H.current,se=$l(n,w),te=pd(n,w);if(O||($.key==="Home"&&(Eo($),H.current=se,U($)),$.key==="End"&&(Eo($),H.current=te,U($))),C!=null){let ge=C($,H.current,n,b,d,p,w,se,te);if(ge!=null&&ge!==H.current&&(H.current=ge,U($)),b==="both")return}if(cb($.key,b)){Eo($);let ge=bn($.currentTarget.ownerDocument);if(I&&!f&&Se($.currentTarget,ge)&&!n.current.some(Qe=>Qe!=null&&Se(Qe,ge))){H.current=G_($.key,b,p)?se:te,U($),o===H.current&&re();return}let{index:Ye,wrapped:Ue}=n4(n.current,oe,{decrement:!G_($.key,b,p),loopFocus:d,allowEscape:a,disabledIndices:w,minIndex:se,maxIndex:te});Ue&&(G.current=!1),H.current=Ye,U($)}}),we=Ln.useMemo(()=>({onFocus(oe){G.current=!0,de(oe)},onClick({currentTarget:oe}){f||oe.focus({preventScroll:!0})},onMouseMove(oe){wM(oe)||(G.current=!0,J.current=!1,g&&de(oe))},onPointerLeave(oe){if(!ie.current||!W.current||oe.pointerType==="touch")return;G.current=!0;let se=oe.relatedTarget;if(!(!g||n.current.includes(se))&&Ce.current&&(q.current?.(),q.current=null,H.current=-1,U(oe),!f)){let te=N.current,ge=bn(Oe(te));te&&Se(te,ge)&&te.focus({preventScroll:!0})}}}),[de,ie,N,g,n,U,Ce,f]),Z=Ln.useMemo(()=>f&&I&&_e&&{"aria-activedescendant":`${R}-${o}`},[f,I,_e,R,o]),fe=Ln.useMemo(()=>({...O?{}:Z,onKeyDown($){if($.key==="Tab"&&$.shiftKey&&I&&!f){let oe=mt($.nativeEvent);if(oe&&!Se(N.current,oe))return;Eo($);let se=ke(be.focusOut,$.nativeEvent);e.setOpen(!1,se);let te=S?.current??_;!se.isCanceled&&Ze(te)&&te.focus();return}Q($)},onPointerMove($){wM($)||(W.current=!0)}}),[Z,Q,N,O,e,I,f,_,S]),Ae=Ln.useMemo(()=>{function $(te){e.setOpen(!0,ke(be.listNavigation,te.nativeEvent,te.currentTarget))}function oe(te){m==="auto"&&Ai(te.nativeEvent)&&(B.current=!f)}function se(te){B.current=m,m==="auto"&&sd(te.nativeEvent)&&(B.current=!0)}return{onKeyDown(te){let ge=e.select("open");W.current=!1;let Ye=te.key.startsWith("Arrow"),Ue=pne(te.key,Y(),p),Qe=cb(te.key,ge?b:x),Ft=(c?Ue:Qe)||te.key==="Enter"||te.key.trim()==="";if(f&&ge&&(!c||Ns(te.currentTarget)))return Q(te);if(!(!ge&&!h&&Ye)){if(Ft){let _n=cb(te.key,Y());D.current=c&&_n?null:te.key}if(c){Ue&&(Eo(te),ge?(H.current=pe(),U(te),f&&N.current?.focus()):$(te));return}Qe&&(ye.current!=null&&(H.current=ye.current),Eo(te),!ge&&h?$(te):Q(te),ge&&U(te))}},onFocus(te){te.target===te.currentTarget&&e.select("open")&&!f&&(H.current=-1,U(te))},onPointerDown:se,onPointerEnter:se,onMouseDown:oe,onClick:oe}},[Q,m,pe,c,U,e,h,b,x,Y,p,ye,f,N]),je=Ln.useMemo(()=>({...Z,...Ae}),[Z,Ae]);return Ln.useMemo(()=>i?{reference:je,floating:fe,item:we,trigger:Ae}:{},[i,je,fe,Ae,we])}var Ln,vM=u(()=>{"use strict";"use client";Ln=l(V(),1);Ci();He();hn();dt();Aa();Sr();It();At();Ot();Ds();ud();wh();so();h_();kr()});function Y_(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:p=null}=t,f=ne(a),m=e.useState("open"),g=St(),h=Ql.useRef(""),w=Ql.useRef(p??r??-1),b=Ql.useRef(null),x=ne(v=>{function k(O){return o?.current[O]}function S(O){let N=k(O);return N&&!Gl(N)||N?.matches(":disabled")?!1:s==null||!Ls(vr,O,s)}function C(O,N,L=0){if(O.length===0)return-1;let F=(L%O.length+O.length)%O.length,B=N.toLowerCase();for(let H=0;H<O.length;H+=1){let D=(F+H)%O.length;if(!(!O[D]?.toLowerCase().startsWith(B)||!S(D)))return D}return-1}let P=n.current;if(h.current.length>0&&v.key===" "&&(Eo(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(P,h.current)===-1&&v.key!==" "&&f?.(!1),P==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(Eo(v),f?.(!0));let I=h.current==="";I&&(w.current=p??r??-1),P.every((O,N)=>O&&S(N)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",w.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",w.current=b.current,f?.(!1)});let A=((I?p??r??-1:w.current)??0)+1,E=C(P,h.current,A);E!==-1?(i?.(E,v),b.current=E):v.key!==" "&&(h.current="",f?.(!1))}),y=ne(v=>{let k=v.relatedTarget,S=e.select("domReferenceElement"),C=e.select("floatingElement");Se(S,k)||Se(C,k)||(g.clear(),h.current="",w.current=b.current,f?.(!1))});K(()=>{!m&&p!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,p,g,f]);let R=Ql.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Ql.useMemo(()=>d?{reference:R,floating:R}:{},[d,R])}var Ql,_M=u(()=>{"use strict";"use client";Ql=l(V(),1);He();dt();zn();zt();ud();so();kr()});function pb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function ub(e,t,n,o,r,i,s,a,d,c){let p=!1;return pb(e,t,n,o,r,i)&&(p=!p),pb(e,t,r,i,s,a)&&(p=!p),pb(e,t,s,a,d,c)&&(p=!p),pb(e,t,d,c,n,o)&&(p=!p),p}function mne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function fb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function K_(e={}){let{blockPointerEvents:t=!1}=e,n=new io,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:p})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,w=typeof performance<"u"?performance.now():0;function b(y,R){let v=performance.now(),k=v-w;if(g===null||h===null||k===0)return g=y,h=R,w=v,!1;let S=y-g,C=R-h,P=S*S+C*C,I=k*k*fne;return g=y,h=R,w=v,P<I}function x(){n.clear(),d()}return function(R){n.clear();let v=a.domReference,k=a.floating;if(!v||!k||f==null||r==null||i==null)return;let{clientX:S,clientY:C}=R,P=mt(R),I=R.type==="mouseleave",M=Se(k,P),_=Se(v,P);if(M&&(m=!0,!I))return;if(_&&(m=!1,!I)){m=!0;return}if(I&&Fe(R.relatedTarget)&&Se(k,R.relatedTarget))return;function A(){return!!(p&&Rr(p.nodesRef.current,c).length>0)}function E(){A()||x()}if(A())return;let O=v.getBoundingClientRect(),N=k.getBoundingClientRect(),L=r>N.right-N.width/2,F=i>N.bottom-N.height/2,B=N.width>O.width,H=N.height>O.height,D=(B?O:N).left,W=(B?O:N).right,U=(H?O:N).top,X=(H?O:N).bottom;if(f==="top"&&i>=O.bottom-1||f==="bottom"&&i<=O.top+1||f==="left"&&r>=O.right-1||f==="right"&&r<=O.left+1){E();return}let z=!1;switch(f){case"top":z=fb(S,C,D,O.top+1,W,N.bottom-1);break;case"bottom":z=fb(S,C,D,N.top+1,W,O.bottom-1);break;case"left":z=fb(S,C,N.right-1,X,O.left+1,U);break;case"right":z=fb(S,C,O.right-1,X,N.left+1,U);break;default:}if(z)return;if(m&&!mne(S,C,O)){E();return}if(!I&&b(S,C)){E();return}let G=!1;switch(f){case"top":{let J=B?Rt/2:Rt*4,q=B||L?r+J:r-J,ce=B?r-J:L?r+J:r-J,ie=i+Rt+1,ye=L||B?N.bottom-Rt:N.top,Ce=L?B?N.bottom-Rt:N.top:N.bottom-Rt;G=ub(S,C,q,ie,ce,ie,N.left,ye,N.right,Ce);break}case"bottom":{let J=B?Rt/2:Rt*4,q=B||L?r+J:r-J,ce=B?r-J:L?r+J:r-J,ie=i-Rt,ye=L||B?N.top+Rt:N.bottom,Ce=L?B?N.top+Rt:N.bottom:N.top+Rt;G=ub(S,C,q,ie,ce,ie,N.left,ye,N.right,Ce);break}case"left":{let J=H?Rt/2:Rt*4,q=H||F?i+J:i-J,ce=H?i-J:F?i+J:i-J,ie=r+Rt+1,ye=F||H?N.right-Rt:N.left,Ce=F?H?N.right-Rt:N.left:N.right-Rt;G=ub(S,C,ye,N.top,Ce,N.bottom,ie,q,ie,ce);break}case"right":{let J=H?Rt/2:Rt*4,q=H||F?i+J:i-J,ce=H?i-J:F?i+J:i-J,ie=r-Rt,ye=F||H?N.left+Rt:N.right,Ce=F?H?N.left+Rt:N.right:N.left+Rt;G=ub(S,C,ie,q,ie,ce,ye,N.top,Ce,N.bottom);break}default:}G?m||n.start(40,E):E()}};return o.__options={...e,blockPointerEvents:t},o}var SM,fne,Rt,kM=u(()=>{"use strict";It();zn();so();fd();SM=.1,fne=SM*SM,Rt=.5});function RM(e,t,n){let{reference:o,floating:r}=e,i=To(t),s=Lu(t),a=Ou(s),d=An(t),c=i==="y",p=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:p,y:o.y-r.height};break;case"bottom":g={x:p,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=Xo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function CM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=Li(t,e),h=Nh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Ms(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:d})),y=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,R=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(R))&&await(i.getScale==null?void 0:i.getScale(R))||{x:1,y:1},k=Ms(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:R,strategy:d}):y);return{top:(x.top-k.top+h.top)/v.y,bottom:(k.bottom-x.bottom+h.bottom)/v.y,left:(x.left-k.left+h.left)/v.x,right:(k.right-x.right+h.right)/v.x}}async function hne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=An(n),a=Xo(n),d=To(n)==="y",c=PM.has(s)?-1:1,p=i&&d?-1:1,f=Li(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*p,y:m*c}:{x:m*c,y:g*p}}var gne,EM,TM,PM,IM,NM,MM,AM,OM=u(()=>{"use strict";As();As();gne=50,EM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:CM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:f}=RM(c,o,d),m=o,g=0,h={};for(let w=0;w<i.length;w++){let b=i[w];if(!b)continue;let{name:x,fn:y}=b,{x:R,y:v,data:k,reset:S}=await y({x:p,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});p=R??p,f=v??f,h[x]={...h[x],...k},S&&g<gne&&(g++,typeof S=="object"&&(S.placement&&(m=S.placement),S.rects&&(c=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:p,y:f}=RM(c,m,d)),w=-1)}return{x:p,y:f,placement:m,strategy:r,middlewareData:h}},TM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:p=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:w=!0,...b}=Li(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=An(r),y=To(a),R=An(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),k=m||(R||!w?[Mu(a)]:e4(a)),S=h!=="none";!m&&S&&k.push(...t4(a,w,h,v));let C=[a,...k],P=await d.detectOverflow(t,b),I=[],M=((o=i.flip)==null?void 0:o.overflows)||[];if(p&&I.push(P[x]),f){let O=QN(r,s,v);I.push(P[O[0]],P[O[1]])}if(M=[...M,{placement:r,overflows:I}],!I.every(O=>O<=0)){var _,A;let O=(((_=i.flip)==null?void 0:_.index)||0)+1,N=C[O];if(N&&(!(f==="alignment"?y!==To(N):!1)||M.every(B=>To(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:O,overflows:M},reset:{placement:N}};let L=(A=M.filter(F=>F.overflows[0]<=0).sort((F,B)=>F.overflows[1]-B.overflows[1])[0])==null?void 0:A.placement;if(!L)switch(g){case"bestFit":{var E;let F=(E=M.filter(B=>{if(S){let H=To(B.placement);return H===y||H==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(H=>H>0).reduce((H,D)=>H+D,0)]).sort((B,H)=>B[1]-H[1])[0])==null?void 0:E[0];F&&(L=F);break}case"initialPlacement":L=a;break}if(r!==L)return{reset:{placement:L}}}return{}}}},PM=new Set(["left","top"]);IM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await hne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},NM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:R,y:v}=y;return{x:R,y:v}}},...c}=Li(e,t),p={x:n,y:o},f=await i.detectOverflow(t,c),m=To(r),g=Ih(m),h=p[g],w=p[m],b=(y,R)=>Ph(R+f[y==="y"?"top":"left"],R,R-f[y==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(w=b(m,w));let x=d.fn({...t,[g]:h,[m]:w});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},MM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:p=!0,crossAxis:f=!0}=Li(e,t),m={x:r,y:i},g=To(s),h=Ih(g),w=m[h],b=m[g],x=Li(c,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(p){let k=h==="y"?"height":"width",S=a.reference[h]-a.floating[k]+y.mainAxis,C=a.reference[h]+a.reference[k]-y.mainAxis;w<S?w=S:w>C&&(w=C)}if(f){var R,v;let k=h==="y"?"width":"height",S=PM.has(An(s)),C=a.reference[g]-a.floating[k]+(S&&((R=d.offset)==null?void 0:R[g])||0)+(S?0:y.crossAxis),P=a.reference[g]+a.reference[k]+(S?0:((v=d.offset)==null?void 0:v[g])||0)-(S?y.crossAxis:0);b<C?b=C:b>P&&(b=P)}return{[h]:w,[g]:b}}}},AM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Li(e,t),d=await r.detectOverflow(t,a),c=An(n),p=Xo(n),f=To(n)==="y",{width:m,height:g}=o.floating,h,w;c==="top"||c==="bottom"?(h=c,w=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=c,h=p==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,y=La(g-d[h],b),R=La(m-d[w],x),v=t.middlewareData.shift,k=!v,S=y,C=R;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(S=b),k&&!p&&(f?C=m-2*ti(d.left,d.right):S=g-2*ti(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:S});let P=await r.getDimensions(i.floating);return m!==P.width||g!==P.height?{reset:{rects:!0}}:{}}}}});function VM(e){let t=gn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Da(n)!==i||Da(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function Z_(e){return Fe(e)?e:e.contextElement}function Sd(e){let t=Z_(e);if(!Ze(t))return Oi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=VM(t),s=(i?Da(n.width):n.width)/o,a=(i?Da(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function BM(e){let t=ot(e);return!uh()||!t.visualViewport?bne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function xne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ot(e)}function ec(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=Z_(e),s=Oi(1);t&&(o?Fe(o)&&(s=Sd(o)):s=Sd(e));let a=xne(i,n,o)?BM(i):Oi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,f=r.height/s.y;if(i&&o){let m=ot(i),g=Fe(o)?ot(o):o,h=m,w=fh(h);for(;w&&g!==h;){let b=Sd(w),x=w.getBoundingClientRect(),y=gn(w),R=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*b.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,p*=b.x,f*=b.y,d+=R,c+=v,h=ot(w),w=fh(h)}}return Ms({width:p,height:f,x:d,y:c})}function mb(e,t){let n=ku(e).scrollLeft;return t?t.left+n:ec(Ii(e)).left+n}function HM(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-mb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function yne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Ii(o),a=t?Su(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Oi(1),p=Oi(0),f=Ze(o);if((f||!i)&&((on(o)!=="body"||Fl(s))&&(d=ku(o)),f)){let g=ec(o);c=Sd(o),p.x=g.x+o.clientLeft,p.y=g.y+o.clientTop}let m=s&&!f&&!i?HM(s,d):Oi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+p.x+m.x,y:n.y*c.y-d.scrollTop*c.y+p.y+m.y}}function wne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function vne(e){let t=ku(e),n=e.ownerDocument.body,o=ti(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=ti(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+mb(e),s=-t.scrollTop;return gn(n).direction==="rtl"&&(i+=ti(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function Sne(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=ot(e),i=Ii(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,p=0;if(s){let m=!uh()||t==="fixed";o?m||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,p=s.offsetTop))}if(mb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),w=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=_ne&&(a-=x)}return{width:a,height:d,x:c,y:p}}function kne(e,t){let n=ec(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Sd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function LM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Sne(e,n,t);else if(t==="document")o=vne(Ii(e));else if(Fe(t))o=kne(t,n);else{let r=BM(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Ms(o)}function Rne(e,t){let n=t.get(e);if(n)return n;let o=Ma(e,[],!1).filter(a=>Fe(a)&&on(a)!=="body"),r=null,i=gn(e).position==="fixed",s=i?Pi(e):e;for(;Fe(s)&&!Ni(s);){let a=gn(s),d=ph(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Pi(s)}return t.set(e,o),o}function Cne(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Su(t)?[]:Rne(t,this._c):[].concat(n),o],a=LM(t,s[0],r),d=a.top,c=a.right,p=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=LM(t,s[m],r);d=ti(g.top,d),c=La(g.right,c),p=La(g.bottom,p),f=ti(g.left,f)}return{width:c-f,height:p-d,x:f,y:d}}function Ene(e){let{width:t,height:n}=VM(e);return{width:t,height:n}}function Tne(e,t,n){let o=Ze(t),r=Ii(t),i=n==="fixed",s=ec(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Oi(0);if((o||!i)&&((on(t)!=="body"||Fl(r))&&(a=ku(t)),o)){let m=ec(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=mb(r));let c=r&&!o&&!i?HM(r,a):Oi(0),p=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:p,y:f,width:s.width,height:s.height}}function X_(e){return gn(e).position==="static"}function DM(e,t){if(!Ze(e)||gn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Ii(e)===n&&(n=n.ownerDocument.body),n}function FM(e,t){let n=ot(e);if(Su(e))return n;if(!Ze(e)){let r=Pi(e);for(;r&&!Ni(r);){if(Fe(r)&&!X_(r))return r;r=Pi(r)}return n}let o=DM(e,t);for(;o&&dN(o)&&X_(o);)o=DM(o,t);return o&&Ni(o)&&X_(o)&&!ph(o)?n:o||pN(e)||n}function Ine(e){return gn(e).direction==="rtl"}function jM(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Nne(e,t,n){let o=null,r,i=Ii(e);function s(){var p;clearTimeout(r),(p=o)==null||p.disconnect(),o=null}function a(p,f){p===void 0&&(p=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:w,height:b}=m;if(p||t(),!w||!b)return;let x=Au(h),y=Au(i.clientWidth-(g+w)),R=Au(i.clientHeight-(h+b)),v=Au(g),S={rootMargin:-x+"px "+-y+"px "+-R+"px "+-v+"px",threshold:ti(0,La(1,f))||1},C=!0;function P(I){let M=I[0].intersectionRatio;if(!jM(m,e.getBoundingClientRect()))return a();if(M!==f){if(!C)return a();M?a(!1,M):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(P,{...S,root:i.ownerDocument})}catch{o=new IntersectionObserver(P,S)}o.observe(e)}let d=ot(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function Xu(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=Z_(e),p=r||i?[...c?Ma(c):[],...t?Ma(t):[]]:[];p.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=c&&a?Nne(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var R;(R=g)==null||R.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,w=d?ec(e):null;d&&b();function b(){let x=ec(e);w&&!jM(w,x)&&n(),w=x,h=requestAnimationFrame(b)}return n(),()=>{var x;p.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var bne,_ne,Pne,Ku,zM,UM,WM,$M,GM,gb,J_=u(()=>{"use strict";OM();As();It();bne=Oi(0);_ne=25;Pne=async function(e){let t=this.getOffsetParent||FM,n=this.getDimensions,o=await n(e.floating);return{reference:Tne(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};Ku={convertOffsetParentRelativeRectToViewportRelativeRect:yne,getDocumentElement:Ii,getClippingRect:Cne,getOffsetParent:FM,getElementRects:Pne,getClientRects:wne,getDimensions:Ene,getScale:Sd,isElement:Fe,isRTL:Ine};zM=IM,UM=NM,WM=TM,$M=AM,GM=MM,gb=(e,t,n)=>{let o=new Map,r=n??{},i={...Ku,...r.platform,_c:o};return EM(e,t,{...r,platform:i})}});function bb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!bb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!bb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function XM(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function qM(e,t){let n=XM(e);return Math.round(t*n)/n}function Q_(e){let t=sn.useRef(e);return hb(()=>{t.current=e}),t}function ZM(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[p,f]=sn.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=sn.useState(o);bb(m,o)||g(o);let[h,w]=sn.useState(null),[b,x]=sn.useState(null),y=sn.useCallback(B=>{B!==S.current&&(S.current=B,w(B))},[]),R=sn.useCallback(B=>{B!==C.current&&(C.current=B,x(B))},[]),v=i||h,k=s||b,S=sn.useRef(null),C=sn.useRef(null),P=sn.useRef(p),I=d!=null,M=Q_(d),_=Q_(r),A=Q_(c),E=sn.useCallback(()=>{if(!S.current||!C.current)return;let B={placement:t,strategy:n,middleware:m};_.current&&(B.platform=_.current),gb(S.current,C.current,B).then(H=>{let D={...H,isPositioned:A.current!==!1};O.current&&!bb(P.current,D)&&(P.current=D,KM.flushSync(()=>{f(D)}))})},[m,t,n,_,A]);hb(()=>{c===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,f(B=>({...B,isPositioned:!1})))},[c]);let O=sn.useRef(!1);hb(()=>(O.current=!0,()=>{O.current=!1}),[]),hb(()=>{if(v&&(S.current=v),k&&(C.current=k),v&&k){if(M.current)return M.current(v,k,E);E()}},[v,k,E,M,I]);let N=sn.useMemo(()=>({reference:S,floating:C,setReference:y,setFloating:R}),[y,R]),L=sn.useMemo(()=>({reference:v,floating:k}),[v,k]),F=sn.useMemo(()=>{let B={position:n,left:0,top:0};if(!L.floating)return B;let H=qM(L.floating,p.x),D=qM(L.floating,p.y);return a?{...B,transform:"translate("+H+"px, "+D+"px)",...XM(L.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:H,top:D}},[n,a,L.floating,p.x,p.y]);return sn.useMemo(()=>({...p,update:E,refs:N,elements:L,floatingStyles:F}),[p,E,N,L,F])}var sn,YM,KM,Ane,One,hb,eS,tS,nS,oS,rS,iS=u(()=>{"use strict";J_();J_();sn=l(V(),1),YM=l(V(),1),KM=l(yr(),1),Ane=typeof document<"u",One=function(){},hb=Ane?YM.useLayoutEffect:One;eS=(e,t)=>{let n=zM(e);return{name:n.name,fn:n.fn,options:[e,t]}},tS=(e,t)=>{let n=UM(e);return{name:n.name,fn:n.fn,options:[e,t]}},nS=(e,t)=>({fn:GM(e).fn,options:[e,t]}),oS=(e,t)=>{let n=WM(e);return{name:n.name,fn:n.fn,options:[e,t]}},rS=(e,t)=>{let n=$M(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Zo=u(()=>{"use strict";YN();T4();Fh();P4();N4();M4();gM();hM();bM();yM();vM();_M();kM();iS()});function JM({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,p]=sS.useState(0),[f,m]=sS.useState(0),g=c===0,h=Zl(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let b=mt(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===b||y===b||Se(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return xh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(w,b)=>{!e.select("open")&&!e.select("mounted")||(p(w),m(b))}),K(()=>{!o&&!r&&(p(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),Yh(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var sS,QM=u(()=>{"use strict";"use client";sS=l(V(),1);He();J0();Zo();Vs();Tr()});function kn(e){let t=xb.useContext(aS);if(!e&&t===void 0)throw new Error(it(27));return t}var xb,aS,Hi=u(()=>{"use strict";"use client";fn();xb=l(V(),1),aS=xb.createContext(void 0)});var kd,lS=u(()=>{"use strict";yd();kd=class extends Er{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function tA(){let e=new Vi;return new kd(Object.freeze(nA(void 0,e)),Object.freeze(oA(e)),eA)}function nA(e,t,n,o=!1){return{...ob(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function oA(e){return{popupRef:yb.createRef(),backdropRef:yb.createRef(),internalBackdropRef:yb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var yb,eA,wb,cS=u(()=>{"use strict";yb=l(V(),1);yd();lS();Tr();eA={...rb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},wb=class extends Er{constructor(t,n,o){let r=new Vi,i=nA(t,r,n,o);super(i,oA(r),eA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(C_(this.state,t,n.trigger)))}}});function iA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:p,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",w=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",y=kn(!0),R=y!=null,v={modal:w,disablePointerDismissal:b,nested:R,role:x},k=Uh((_,A)=>new wb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},_,A),!0);k.useControlledProp("openProp",o),k.useControlledProp("triggerIdProp",f),k.useSyncedValues(v),k.useContextCallback("onOpenChange",i),k.useContextCallback("onOpenChangeComplete",s);let S=k.useState("open"),C=k.useState("mounted"),P=k.useState("payload");F4(k,S),Gh(k);let{forceUnmount:I}=qh(S,k);rA.useImperativeHandle(c,()=>({unmount:I,close:()=>k.setOpen(!1,ke(be.imperativeAction))}),[I,k]);let M=S||C||p!=null;return(0,Zu.jsxs)(aS.Provider,{value:k,children:[p&&(0,Zu.jsx)(Wh,{handle:p,store:k}),M&&(0,Zu.jsx)(JM,{store:k,parentContext:y?.context,isDrawer:g}),typeof n=="function"?n({payload:P}):n]})}var rA,Zu,sA=u(()=>{"use strict";"use client";rA=l(V(),1);QM();Hi();cS();At();Ot();Tr();Zu=l(T(),1)});var aA,lA,cA=u(()=>{"use strict";"use client";aA=l(V(),1);Hi();Xe();Re();lA=aA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=kn(),c=d.useState("open"),p=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return ve("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:ld,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!p})})});var dA,pA,uA=u(()=>{"use strict";"use client";dA=l(V(),1);Hi();Xe();Ru();At();Ot();pA=dA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=kn(),p=c.useState("open"),{getButtonProps:f,buttonRef:m}=Yo({disabled:s,native:a}),g={disabled:s};function h(w){p&&c.setOpen(!1,ke(be.closePress,w.nativeEvent))}return ve("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var fA,mA,gA=u(()=>{"use strict";"use client";fA=l(V(),1);Hi();Xe();Co();mA=fA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=kn(),c=Pt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),ve("p",t,{ref:n,props:[{id:c},a]})})});function _b(){let e=vb.useContext(dS);if(e===void 0)throw new Error(it(26));return e}var vb,dS,Sb=u(()=>{"use strict";"use client";fn();vb=l(V(),1),dS=vb.createContext(void 0)});function Lne(e){return Ze(e)&&e.tagName==="INPUT"}function uS(e){return!!(Lne(e)&&e.selectionStart!=null||Ze(e)&&e.tagName==="TEXTAREA")}function fS(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=hA(e,t,"left"),c=kb(e),p=kb(t);n==="ltr"&&(d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-p.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-p.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=hA(e,t,"top"),c=kb(e),p=kb(t);d-p.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-p.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+p.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+p.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function hA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function kb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Rb,Cb,Eb,Tb,Pb,Ib,Rd,pS,bA,Ju=u(()=>{"use strict";It();Vs();Rb="ArrowUp",Cb="ArrowDown",Eb="ArrowLeft",Tb="ArrowRight",Pb="Home",Ib="End",Rd=new Set([Rb,Cb,Eb,Tb,Pb,Ib]),pS="Shift",bA=[pS,"Control","Alt","Meta"]});var xA,Nb=u(()=>{"use strict";xA="--nested-dialogs"});var j0e,z0e,U0e,W0e,yA,Mb=u(()=>{"use strict";Re();j0e=j.open,z0e=j.closed,U0e=j.startingStyle,W0e=j.endingStyle,yA="data-nested-dialog-open"});var Ab,hS=u(()=>{"use strict";nn();Re();Mb();Ab={...Qr,...Ro,nestedDialogOpen(e){return e?{[yA]:""}:null}}});var wA,vA,_A,SA=u(()=>{"use strict";"use client";wA=l(V(),1);Zo();Hi();Xe();Sb();Ia();Ju();Tr();Nb();hS();vA=l(T(),1),_A=wA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=kn(),p=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),w=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),y=c.useState("open"),R=c.useState("openMethod"),v=c.useState("titleElementId"),k=c.useState("transitionStatus"),S=c.useState("role"),C=m.useState("floatingId");_b(),ko({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let P=a===void 0?B4(c.context.popupRef):a,I=x>0,M=c.useStateSetter("popupElement"),A=ve("div",t,{state:{open:y,nested:b,transitionStatus:k,nestedDialogOpen:I},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":p,role:S,...hd,hidden:!w,onKeyDown(E){Rd.has(E.key)&&E.stopPropagation()},style:{[xA]:x}},d],ref:[n,c.context.popupRef,M],stateAttributesMapping:Ab});return(0,vA.jsx)(zu,{context:m,openInteractionType:R,disabled:!w,closeOnFocusOut:!f,initialFocus:P,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:A})})});function Cd(e){return Qc(19)?e:e?"true":void 0}var Ob=u(()=>{"use strict";Kg()});var kA,RA,Lb,bS=u(()=>{"use strict";kA=l(V(),1),RA=l(T(),1),Lb=kA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,RA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var CA,Qu,EA,TA=u(()=>{"use strict";"use client";CA=l(V(),1);Ob();Zo();Hi();Sb();bS();Qu=l(T(),1),EA=CA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=kn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,Qu.jsx)(dS.Provider,{value:o,children:(0,Qu.jsxs)(Fu,{ref:n,...r,children:[s&&a===!0&&(0,Qu.jsx)(Lb,{ref:i.context.internalBackdropRef,inert:Cd(!d)}),t.children]})}):null})});var PA,IA,NA=u(()=>{"use strict";"use client";PA=l(V(),1);Hi();Xe();Co();IA=PA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=kn(),c=Pt(s);return d.useSyncedValueWithCleanup("titleElementId",c),ve("h2",t,{ref:n,props:[{id:c},a]})})});function MA(e){let t=ef.useRef(""),n=ef.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:ef.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var ef,AA=u(()=>{"use strict";"use client";ef=l(V(),1)});function Fi(e,t){let n=OA.useRef(e),o=ne(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var OA,Ed=u(()=>{"use strict";"use client";OA=l(V(),1);He();dt()});function xS(e,t){let n=ne((i,s)=>{(typeof e=="function"?e():e)||t(s||(vt.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=MA(n);return tf.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function LA(e){let[t,n]=tf.useState(null),o=xS(e,n);return Fi(e,r=>{r&&!e&&n(null)}),tf.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var tf,yS=u(()=>{"use strict";"use client";tf=l(V(),1);dt();AA();Sr();Ed()});var DA,VA,BA=u(()=>{"use strict";"use client";fn();DA=l(V(),1);xd();Hi();gh();Xe();Re();Yl();Tr();Co();Zo();yS();VA=Zh(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:p,...f}=t,m=kn(!0),h=ib(p)??m;if(!h)throw new Error(it(79));let w=Pt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",w),y=h.useState("triggerPopupId",w),R=DA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:k}=$h(w,R,h,{payload:c}),{getButtonProps:S,buttonRef:C}=Yo({disabled:s,native:a}),P=Wu(b),I=xS(()=>h.select("open"),A=>{h.set("openMethod",A)}),M={disabled:s,open:x},_=h.useState("triggerProps",k);return ve("button",t,{state:M,ref:[C,n,v,R],props:[P.reference,_,I,{[Bh]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},f,S],stateAttributesMapping:ad})})});var HA,FA,jA=u(()=>{"use strict";"use client";HA=l(V(),1);Xe();Hi();Sb();hS();FA=HA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=_b(),c=kn(),p=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),w=c.useStateSetter("viewportElement"),b=g>0;return ve("div",t,{enabled:d||h,state:{open:p,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,w],stateAttributesMapping:Ab,props:[{role:"presentation",hidden:!h,style:{pointerEvents:p?void 0:"none"},children:s},a]})})});function zA(){return new nf}var nf,UA=u(()=>{"use strict";cS();At();Ot();jh();nf=class extends gd{constructor(){super(tA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,ke(be.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var WA=u(()=>{"use strict"});var Y_e,K_e,X_e,Z_e,wS=u(()=>{"use strict";Re();Y_e=j.open,K_e=j.closed,X_e=j.startingStyle,Z_e=j.endingStyle});var Db=u(()=>{"use strict"});var Q_e,GA=u(()=>{"use strict";Re();Q_e=$e.popupOpen});var tSe,nSe,oSe,rSe,_S=u(()=>{"use strict";Re();tSe=j.open,nSe=j.closed,oSe=j.startingStyle,rSe=j.endingStyle});var YA=u(()=>{"use strict";WA();wS();Db();Nb();Mb();GA();_S()});function XA(e){let t=KA.useRef(!0);t.current&&(t.current=!1,e())}var KA,ZA=u(()=>{"use strict";"use client";KA=l(V(),1)});function JA(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var QA=u(()=>{"use strict"});function Bs(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function e6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!JA(e,t,(o,r)=>Bs(o,r,n)):e!==t}function SS(e,t,n){return e?e.some(o=>o===void 0?!1:Bs(t,o,n)):!1}function of(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Bs(o,t,n)):-1}function Bne(e,t){if(t!==kS)return o=>SS(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function RS(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(Bne(t,n)):of(e,t,n);return r===-1?null:r}function t6(e,t,n,o,r,i){return SS(o,t,r)?i!=null&&e>i&&SS(o,n[i],r)?i:e:e===i?RS(n,o,r,!0):i}function n6(e,t,n){return e.filter(o=>!Bs(t,o,n))}var kS,rf=u(()=>{"use strict";QA();kS=(e,t)=>Object.is(e,t)});function Vb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var o6=u(()=>{"use strict"});function Hne(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function s6(e){return Hne(e?.[0])}function Fne(e){return s6(e)?e.flatMap(t=>t.items):e}function a6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(s6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function CS(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Vb(e)}function ja(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Vb(e.value):Vb(e)}function ES(e,t,n){function o(){return CS(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=Fne(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function l6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,i6.jsx)(r6.Fragment,{children:ES(r,t,n)},i)),o),[])}var r6,i6,Bb=u(()=>{"use strict";"use client";r6=l(V(),1);o6();i6=l(T(),1)});var c6,d6,TS=u(()=>{"use strict";c6="data-valid",d6="data-invalid"});var tc,jne,u6,an,Jo=u(()=>{"use strict";TS();tc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},jne={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},u6={disabled:!1,...jne},an={valid(e){return e===null?null:e?{[c6]:""}:{[d6]:""}}}});function Nt(e=!0){let t=Hb.useContext(PS);if(t.setValidityData===tt&&!e)throw new Error(it(28));return t}var Hb,zne,PS,lo=u(()=>{"use strict";"use client";fn();Hb=l(V(),1);zt();od();Jo();zne={invalid:void 0,name:void 0,validityData:{state:tc,errors:[],error:"",value:"",initialValue:null},setValidityData:tt,disabled:void 0,setTouched:tt,setDirty:tt,setFilled:tt,setFocused:tt,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:u6,registerFieldControl:tt,validation:{getValidationProps:(e,t=nt)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:tt,getInputControl:()=>null,commit:async()=>{},change:tt}},PS=Hb.createContext(zne)});function za(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Nt(),a=ft(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var sf=u(()=>{"use strict";"use client";He();jn();lo()});function Gn(){return Fb.useContext(Une)}var Fb,Une,Hs=u(()=>{"use strict";"use client";Fb=l(V(),1);od();Une=Fb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:tt,validationMode:"onSubmit",submitCountRef:{current:0}})});function Yt(){return jb.useContext(IS)}var jb,IS,Pr=u(()=>{"use strict";"use client";jb=l(V(),1);od();IS=jb.createContext({controlId:void 0,registerControlId:tt,resetControlId:tt,labelId:void 0,setLabelId:tt,messageIds:[],setMessageIds:tt,getDescriptionProps:e=>e})});function Ua(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Yt(),s=Pt(),a=ft(()=>Symbol()),d=NS.useRef(!1),c=NS.useRef(!1),p=ne(()=>{!d.current||r===tt||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===tt){p();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){p();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,p]),K(()=>p,[p]),(n?o:void 0)??t??s}var NS,af=u(()=>{"use strict";"use client";NS=l(V(),1);He();dt();jn();od();Co();Pr()});function ji(){return zb.useContext(MS)?.direction??"ltr"}var zb,MS,Td=u(()=>{"use strict";"use client";zb=l(V(),1),MS=zb.createContext(void 0)});var DSe,VSe,AS=u(()=>{"use strict";Re();DSe=$e.popupOpen,VSe=$e.pressed});function Pd(e,t,n){let{setFocused:o,focusOwnerRef:r}=Nt(),i=ne(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Ub=u(()=>{"use strict";"use client";He();dt();lo()});function m6(e,t){let n=Wne(t);return e.clientX>=n.left-Wb&&e.clientX<=n.right+Wb&&e.clientY>=n.top-Wb&&e.clientY<=n.bottom+Wb}function Wne(e){let t=e.getBoundingClientRect(),n=ot(e);if(vt.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,p=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=p-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Wb,g6=u(()=>{"use strict";hn();Sr();Wb=5});function h6(e){return e==null?void 0:`${e}-label`}function b6(e,t){return e??t}var OS=u(()=>{"use strict";"use client"});function x6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,p]=Ir.useState(null),f=Ir.useRef(null),m=Cr(n),g=Ir.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=ZM({...e,elements:{...g,...c&&{reference:c}}}),w=Ir.useCallback(R=>{let v=Fe(R)?{getBoundingClientRect:()=>R.getBoundingClientRect(),getClientRects:()=>R.getClientRects(),contextElement:R}:R;p(v),h.refs.setReference(v)},[h.refs]),b=Ir.useMemo(()=>({...h.refs,setPositionReference:w,domReference:f}),[h.refs,w]),x=Ir.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=Ir.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return K(()=>{s&&(f.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=y;let R=m?.nodesRef.current.find(v=>v.id===t);R&&(R.context=y)}),Ir.useMemo(()=>({...h,context:y,refs:b,elements:x,rootStore:o}),[h,b,x,y,o])}var Ir,y6=u(()=>{"use strict";"use client";Ir=l(V(),1);He();iS();It();Ds()});var $ne,w6,v6=u(()=>{"use strict";As();$ne=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:p=0}=Li(e,t)||{};if(c==null)return{};let f=Nh(p),m={x:n,y:o},g=Lu(r),h=Ou(g),w=await s.getDimensions(c),b=g==="y",x=b?"top":"left",y=b?"bottom":"right",R=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],k=m[g]-i.reference[g],S=a.floating[R]||i.floating[h],C=v/2-k/2,P=S/2-w[h]/2-1,I=Math.min(f[x],P),M=Math.min(f[y],P),_=I,A=S-w[h]-M,E=S/2-w[h]/2+C,O=Ph(_,E,A),N=!d.arrow&&Xo(r)!=null&&E!==O&&i.reference[h]/2-(E<_?I:M)-w[h]/2<0,L=N?E<_?E-_:E-A:0;return{[g]:m[g]+L,data:{[g]:O,centerOffset:E-O-L,...N&&{alignmentOffset:L}},reset:N}}}),w6=(e,t)=>{let{name:n,fn:o}=$ne(e);return{name:n,fn:o,options:[e,t]}}});var _6,S6=u(()=>{"use strict";_6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Id,LS=u(()=>{"use strict";Id={sideX:"left",sideY:"top"}});var $b,Gb,k6,R6,C6,E6,T6,DS=u(()=>{"use strict";$b="--available-width",Gb="--available-height",k6="--anchor-width",R6="--anchor-height",C6="--transform-origin",E6="--positioner-width",T6="--positioner-height"});function O6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function M6(e,t,n){let{rects:o,placement:r}=e;return{side:O6(t,An(r),n),align:Xo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function qb(e){return Gne(e,x6)}function Gne(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:p=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:w,mounted:b,collisionAvoidance:x,shift:y,nodeId:R,adaptiveOrigin:v,lazyFlip:k=!1,externalTree:S}=e,C=x.side||"flip",P=x.align||"flip",I=x.fallbackAxisSide||"end",M=y?.crossAxis??!1,_=y?.rootBoundary,A=typeof n=="function"?n:void 0,E=ne(A),O=A?E:n,N=wt(n),L=wt(b),B=ji()==="rtl",[H,D]=Qo.useState(null);!b&&H!==null&&D(null);let W=k==="placement",U=H?An(H):null,X=H&&W?Xo(H)||"center":null,z=U||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],G=X||s,J=G==="center"?z:`${z}-${G}`,q=c;typeof q=="number"?q={top:q,right:q,bottom:q,left:q}:q&&(q={top:q.top||0,right:q.right||0,bottom:q.bottom||0,left:q.left||0});let ce=1,ie=r==="bottom"?ce:0,ye=r==="top"?ce:0,Ce=r==="right"?ce:0,le=r==="left"?ce:0,he={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:q},re=Qo.useRef(null),_e=wt(i),de=wt(a),Y=typeof i!="function"?i:0,pe=typeof a!="function"?a:0,Q=[];g&&Q.push(g),Q.push(eS(et=>{let cn=M6(et,r,B),dn=typeof _e.current=="function"?_e.current(cn):_e.current,pn=typeof de.current=="function"?de.current(cn):de.current;return{mainAxis:dn,crossAxis:pn,alignmentAxis:pn}},[Y,pe,B,r]));let we=P==="none"&&C!=="shift",Z=!we&&(p||M||C==="shift"),fe=C==="none"?null:oS({...he,padding:{top:q.top+ce+ie,right:q.right+ce+le,bottom:q.bottom+ce+ye,left:q.left+ce+Ce},mainAxis:!M&&C==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),Ae=we?null:tS({...he,rootBoundary:_,mainAxis:P!=="none",crossAxis:Z,limiter:p||M?void 0:nS(et=>{if(!re.current)return{};let{width:cn,height:dn}=re.current.getBoundingClientRect(),pn=To(An(et.placement)),Wo=pn==="y"?cn:dn,tn=pn==="y"?q.left+q.right:q.top+q.bottom;return{offset:Wo/2+tn/2}})},[he,p,M,_,q,P]);C==="shift"||P==="shift"||G==="center"?Q.push(Ae,fe):Q.push(fe,Ae),Q.push(rS({...he,apply({elements:{floating:et},availableWidth:cn,availableHeight:dn,rects:pn}){if(!L.current)return;let Wo=et.style;Wo.setProperty(I6,`${cn}px`),Wo.setProperty(N6,`${dn}px`);let tn=ot(et).devicePixelRatio||1,{x:ks,y:Ke,width:Et,height:un}=pn.reference,_o=(Math.round((ks+Et)*tn)-Math.round(ks*tn))/tn,$o=(Math.round((Ke+un)*tn)-Math.round(Ke*tn))/tn;Wo.setProperty(k6,`${_o}px`),Wo.setProperty(R6,`${$o}px`)}}),w6(et=>({element:re.current||Oe(et.elements.floating).createElement("div"),padding:re.current?f:0}),[f]),{name:"transformOrigin",fn(et){let{elements:{floating:cn},middlewareData:dn,placement:pn,platform:Wo,rects:tn,y:ks}=et,Ke=An(pn),Et=Xo(pn),un=To(Ke)==="y",_o=re.current,$o=typeof i=="function"?i(M6(et,r,B)):i,Si;if(!_o&&Et&&Math.abs(un?dn.shift?.x||0:dn.shift?.y||0)<=1)Si=Et==="start"===(un&&Wo.isRTL?.(cn)===!0)?"100%":"0%";else{let Cs=un?dn.arrow?.x||0:dn.arrow?.y||0,pu=un?_o?.clientWidth||0:_o?.clientHeight||0;Si=`${Cs+pu/2}px`}let Rs=Ke==="top"||Ke==="left"?`calc(100% + ${$o}px)`:`${-$o}px`;return Z&&un&&Math.abs(dn.shift?.y||0)>$o&&(Rs=`${tn.reference.y+tn.reference.height/2-ks}px`),cn.style.setProperty(C6,un?`${Si} ${Rs}`:`${Rs} ${Si}`),{}}},_6,v),K(()=>{!b&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,w]);let je=Qo.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:$,elements:oe,x:se,y:te,middlewareData:ge,update:Ye,placement:Ue,context:Qe,isPositioned:Ft,floatingStyles:_n}=t({rootContext:w,open:h?b:void 0,placement:J,middleware:Q,strategy:o,whileElementsMounted:h?void 0:(...et)=>Xu(...et,je),nodeId:R,externalTree:S}),{sideX:Qn,sideY:jo}=ge.adaptiveOrigin||Id,lt=Ft?o:"fixed",eo=Qo.useMemo(()=>{let et;return Ft?v?et={position:lt,[Qn]:se,[jo]:te}:et={..._n,position:lt}:et={position:lt,top:0,left:0},et[I6]="100vw",et[N6]="100vh",Ft||(et.opacity=0),et},[v,lt,Qn,se,jo,te,_n,Ft]),to=Qo.useRef(null);K(()=>{if(!b)return;let et=N.current,cn=typeof et=="function"?et():et,pn=(A6(cn)?cn.current:cn)||null||null;pn!==to.current&&($.setPositionReference(pn),to.current=pn)},[b,$,O,N]),Qo.useEffect(()=>{if(!b)return;let et=N.current;typeof et!="function"&&A6(et)&&et.current!==to.current&&($.setPositionReference(et.current),to.current=et.current)},[b,$,O,N]),Qo.useEffect(()=>{if(h&&b&&oe.reference&&oe.floating)return Xu(oe.reference,oe.floating,Ye,je)},[h,b,oe,Ye,je]);let zo=An(Ue),qt=O6(r,zo,B),vo=Xo(Ue)||"center",no=!!ge.hide?.referenceHidden;K(()=>{k&&b&&Ft&&(zo!==z||W&&vo!==G)&&D(Ue)},[k,W,b,Ft,Ue,zo,vo,z,G]);let Uo=Qo.useMemo(()=>({position:"absolute",top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),xr=ge.arrow?.centerOffset!==0;return Qo.useMemo(()=>({positionerStyles:eo,arrowStyles:Uo,arrowRef:re,arrowUncentered:xr,side:qt,align:vo,physicalSide:zo,anchorHidden:no,refs:$,context:Qe,isPositioned:Ft,update:Ye}),[eo,Uo,re,xr,qt,vo,zo,no,$,Qe,Ft,Ye])}function A6(e){return e!=null&&"current"in e}var Qo,I6,N6,VS=u(()=>{"use strict";"use client";Qo=l(V(),1);As();hn();He();Aa();dt();Zo();y6();Td();v6();S6();LS();DS();I6=$b,N6=Gb});function Nd(e){return e==="starting"?b4:nt}var Yb=u(()=>{"use strict";zt();Yl()});function Kb(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ve("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Nd(o),r],stateAttributesMapping:Qr})}var BS=u(()=>{"use strict";"use client";Re();Xe();Yb()});function D6(e,t,n,o){let[r,i]=L6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Oe(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-qne)},[e,t,n]),xh(e&&(!t||r),o)}var L6,qne,V6=u(()=>{"use strict";"use client";L6=l(V(),1);hn();J0();He();qne=20});var B6,H6,F6=u(()=>{"use strict";"use client";B6=l(V(),1);Xe();H6=B6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ve("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var j6=u(()=>{"use strict"});var Eke,Tke,z6=u(()=>{"use strict";Re();Eke=$e.popupOpen,Tke=$e.pressed});var U6=u(()=>{"use strict"});var Ike,Nke,Mke,HS=u(()=>{"use strict";Re();Ike=$e.popupOpen,Nke=j.startingStyle,Mke=j.endingStyle});var W6=u(()=>{"use strict";HS()});var Lke,Dke,Vke,Bke,FS=u(()=>{"use strict";Re();Lke=j.open,Dke=j.closed,Vke=j.startingStyle,Bke=j.endingStyle});var jS=u(()=>{"use strict"});var Fke,jke,zke,Uke,Wke,zS=u(()=>{"use strict";Re();Fke=j.open,jke=j.closed,zke=j.anchorHidden,Uke=j.side,Wke=j.align});var Gke,qke,Yke,Kke,Xke,Zke,Jke,US=u(()=>{"use strict";Re();Gke=j.open,qke=j.closed,Yke=j.startingStyle,Kke=j.endingStyle,Xke=j.side,Zke=j.align,Jke=j.anchorHidden});var eRe,tRe,nRe,oRe,WS=u(()=>{"use strict";Re();eRe=j.open,tRe=j.closed,nRe=j.side,oRe=j.align});var X6=u(()=>{"use strict"});var Z6=u(()=>{"use strict"});var Wa=u(()=>{"use strict"});var J6=u(()=>{"use strict";j6();z6();AS();U6();W6();FS();jS();zS();US();WS();Z6();Wa()});var Q6,$S,e8=u(()=>{"use strict";"use client";Q6=l(V(),1);gh();Xe();$S=Q6.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:p,buttonRef:f}=Yo({disabled:i,focusableWhenDisabled:s,native:a});return ve("button",t,{state:{disabled:i},ref:[n,f],props:[c,p]})})});var t8=u(()=>{"use strict"});var GS=u(()=>{"use strict";e8();t8()});var n8=u(()=>{"use strict"});function Zb(){return Xb.useContext(qS)}var Xb,qS,Jb=u(()=>{"use strict";"use client";Xb=l(V(),1),qS=Xb.createContext({disabled:!1})});function r8(e,t,n,o=!0,r,i){let[s,a]=o8.useState(),d=Pt(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return K(()=>{let m=e||t||c||!o?void 0:ooe(n.current,d);s!==m&&a(m)}),f}function ooe(e,t){let n=roe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function roe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var o8,i8=u(()=>{"use strict";"use client";o8=l(V(),1);He();Co()});var s8=u(()=>{"use strict"});var gRe,hRe,a8=u(()=>{"use strict";nn();gRe=ze.startingStyle,hRe=ze.endingStyle});var l8=u(()=>{"use strict";s8();n8();a8()});function oc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Qb=u(()=>{"use strict"});function XS(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function c8(e,t){let n=null;for(let o of e.keys())if(XS(o,t)){if(!o.validity.valid)return o;n??=o}return n}function d8(e){return{...tc,valid:!e,customError:e}}function KS(e){return e&&e.validationMessage?[e.validationMessage]:[]}function p8(e){let{elementRef:t,formRef:n}=Gn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:p,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Yt(),w=St(),b=Fs.useRef(null),x=ft(()=>new Map).current,y=Fs.useRef(0),R=Fs.useRef(null),v=Fs.useCallback((I,M)=>(x.set(I,M),()=>{x.delete(I)}),[x]),k=ne(()=>{let I=c8(x,t.current);return I&&x.get(I)?.controlRef.current||null}),S=ne(async(I,M=!1)=>{y.current+=1;let _=y.current;function A(z,G=a){let J=m.current??g;if(J==null)return;let q=n.current.fields.get(J);if(!q)return;let ce=oc(z,G);n.current.fields.set(J,{...q,validityData:ce})}function E(z,G){let J=z.valid===!1?G:[];return{value:I,state:z,error:J[0]??"",errors:J,initialValue:i.initialValue}}function O(z,G){let J=z.validity.customError?z.validationMessage:"",q=G.replace(/\r\n?/g,`
`);z.setCustomValidity(q),R.current=[z,q,J]}function N(){let z=R.current;R.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function L(z,G,J){let q=E(z,G);A(q,J),o(q)}function F(z){let G=YS.reduce((q,ce)=>(q[ce]=z.validity[ce],q),{}),J=!1;for(let q of YS)if(q!=="valid"){if(q==="valueMissing"&&G[q])J=!0;else if(G[q])return G}return J&&!d.current&&(G.valid=!0,G.valueMissing=!1),G}function B(){return x.size>0?c8(x,t.current):b.current}let H=B();function D(){return H=B(),H?.willValidate?F(H):d8(!1)}if(M){if(c.valid!==!1||!H)return;if(!H.validity.valueMissing){N();let z=B(),G=z?.validity.customError?KS(z):[];L(d8(G.length>0),G,!1);return}for(let z of YS)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&H.validity[z])return}w.clear(),N();let W=D(),U=KS(H),X=p();if(U.length===0||X){let z=Array.from(n.current.fields.values()).reduce((q,ce)=>(ce.name&&(q[ce.name]=ce.getValue()),q),{}),G=r(I,z),J;if(typeof G=="object"&&G!==null&&"then"in G){if(W.valid===!1?L(W,U):(f==="onSubmit"||!i.state.customError)&&(W.valid=null,L(W,U)),J=await G,_!==y.current)return;W=D()}else J=G;U=J?[].concat(J).filter(Boolean):[],U.length>0?(W.valid=!1,W.customError=!0,H?.willValidate&&O(H,U.join(`
`))):U=KS(H)}L(W,U)}),C=ne((I,M=!1)=>{if(w.clear(),y.current+=1,M)return;let _=p();_&&I!==""&&s?w.start(s,()=>{S(I)}):S(I,!_)}),P=Fs.useCallback((I,M={})=>_t(h(M),c.valid===!1&&!c.disabled&&!I?{"aria-invalid":!0}:nt),[h,c.disabled,c.valid]);return Fs.useMemo(()=>({getValidationProps:P,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:k,commit:S,change:C}),[P,x,v,k,S,C])}var Fs,YS,ZS=u(()=>{"use strict";"use client";Fs=l(V(),1);zt();zn();dt();jn();Pr();Ta();Jo();Hs();Qb();YS=Object.keys(tc)});var u8=u(()=>{"use strict"});var f8=u(()=>{"use strict";u8()});var m8=u(()=>{"use strict"});var g8=u(()=>{"use strict"});var NRe,MRe,h8=u(()=>{"use strict";nn();NRe=ze.startingStyle,MRe=ze.endingStyle});var b8=u(()=>{"use strict";g8();h8();lN();m8();aN()});function x8(e,t){let n=Pt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var y8=u(()=>{"use strict";"use client";He();Co()});function ex(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Yt(),d=ne(g=>{a(g),r?.(g)}),c=x8(t,d),p=s??n;function f(g){if(i){i(g,p);return}if(!p)return;let h=poe(g.currentTarget,p);Ze(h)&&uoe(h)}function m(g){let h=mt(g.nativeEvent);Jr(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:p,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function poe(e,t){let n=e.getRootNode();for(;qo(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Oe(e).getElementById(t)}function uoe(e){e.focus({focusVisible:!0})}var JS=u(()=>{"use strict";"use client";It();hn();dt();Vs();y8();Pr()});var Md,w8,v8=u(()=>{"use strict";"use client";Md=l(V(),1);nd();Ia();Xe();nn();w8=Md.memo(Md.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Md.useRef(null),{transitionStatus:p,setMounted:f}=Ei(a),g=ve("span",t,{ref:[n,c],state:{selected:a,transitionStatus:p},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Ro});return ko({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var _8=u(()=>{"use strict"});var S8=u(()=>{"use strict"});var XRe,ZRe,k8=u(()=>{"use strict";Re();XRe=$e.popupOpen,ZRe=$e.pressed});var QRe,eCe,R8=u(()=>{"use strict";nn();QRe=ze.startingStyle,eCe=ze.endingStyle});var C8=u(()=>{"use strict";_8();AS();S8();k8();FS();jS();zS();US();WS();X6();R8();HS();Wa()});var QS=u(()=>{"use strict"});function T8(e){let t=tx.useContext(boe);if(t===void 0&&!e)throw new Error(it(69));return t}var tx,boe,P8=u(()=>{"use strict";"use client";fn();tx=l(V(),1),boe=tx.createContext(void 0)});function nx(e){let[t,n]=I8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var I8,ek=u(()=>{"use strict";"use client";I8=l(V(),1)});function tk(e){let t=gn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Da(n)!==i||Da(o)!==s)&&(n=i,o=s),{width:n,height:o}}var N8=u(()=>{"use strict";As();It()});var lf,cf,nk=u(()=>{"use strict";lf="--popup-width",cf="--popup-height"});function O8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=td(t,!0),p=ro(),f=ix.useRef(null),m=ne(i),g=ne(s),h=ix.useMemo(()=>xoe(a,d),[a,d]);K(()=>{if(!r){f.current=null;return}if(!t||!n)return;let w=A8(t,h);ok(t,"auto");let b=rx(t,"position","static"),x=rx(t,"transform","none"),y=rx(t,"scale","1"),R=A8(n,{[$b]:"max-content",[Gb]:"max-content"});function v(){b(),x(),R(),y()}if(m?.(),f.current===null){ox(n,"max-content");let P=tk(t);return f.current=P,ox(n,P),v(),g?.(null,P),w}ox(n,"max-content");let k=f.current,S=tk(t);f.current=S,ok(t,k),v(),g?.(k,S),ox(n,S);let C=new AbortController;return p.request(()=>{ok(t,S),c(()=>{t.style.setProperty(lf,"auto"),t.style.setProperty(cf,"auto")},C.signal)}),()=>{C.abort(),p.cancel(),w()}},[o,t,n,c,p,r,m,g,h])}function xoe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?nt:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function rx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function A8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(rx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:tt}function ok(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(lf,n),e.style.setProperty(cf,o)}function ox(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(E6,n),e.style.setProperty(T6,o)}var ix,L8=u(()=>{"use strict";"use client";ix=l(V(),1);Ci();He();dt();zt();nh();N8();nk();DS()});var D8,V8,sx,B8=u(()=>{"use strict";"use client";D8=l(V(),1);Td();V8=l(T(),1),sx=function(t){let{direction:n="ltr"}=t,o=D8.useMemo(()=>({direction:n}),[n]);return(0,V8.jsx)(MS.Provider,{value:o,children:t.children})}});var H8=u(()=>{"use strict";B8();Td()});var ax=u(()=>{"use strict";H8()});var F8,j8=u(()=>{"use strict";hn();As();LS();F8={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=ot(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Id};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let y=Oe(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=An(a),h=t,w=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(w=m.height-(n+o.height));let b=g==="left"?"right":Id.sideX,x=g==="top"?"bottom":Id.sideY;return{x:h,y:w,data:{sideX:b,sideY:x}}}}});var z8,U8=u(()=>{"use strict";z8="data-activation-direction"});function q8(e){let{store:t,side:n,children:o}=e,r=ji(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),p=t.useState("popupElement"),f=t.useState("positionerElement"),m=nx(a?i:null),g=_oe(s,d),h=Dn.useRef(null),[w,b]=Dn.useState(null),[x,y]=Dn.useState(null),R=Dn.useRef(null),v=Dn.useRef(null),k=td(R,!0),S=ro(),C=Dn.useRef(null),[P,I]=Dn.useState(null),[M,_]=Dn.useState(!1);K(()=>(t.set("adaptiveOrigin",F8),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let A=ne(()=>{R.current?.style.setProperty("animation","none"),R.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),E=ne(H=>{R.current?.style.removeProperty("animation"),R.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),H&&I(H)}),O=ne(()=>{C.current?.abort();let H=new AbortController;C.current=H,k(()=>{b(null),I(null),h.current=null},H.signal)}),N=Dn.useRef(null);K(()=>{(!a||!c)&&(N.current=null)},[a,c]),K(()=>{if(a&&i&&m&&i!==m&&N.current!==i&&h.current){b(h.current),_(!0);let H=voe(m,i);y(H),N.current=i}},[a,i,m]),K(()=>{w!=null&&(C.current?.abort(),_(!0),S.request(()=>{$8.flushSync(()=>{_(!1)}),O()}))},[g,w,O,S]),K(()=>{let H=R.current;if(!H)return;let D=Oe(H).createElement("div");for(let W of Array.from(H.childNodes))D.appendChild(W.cloneNode(!0));h.current=D});let L=w!=null,F;L?F=(0,Ad.jsxs)(Dn.Fragment,{children:[(0,Ad.jsx)("div",{"data-previous":!0,inert:Cd(!0),ref:v,style:{...P?{[lf]:`${P.width}px`,[cf]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":M?void 0:""},"previous"),(0,Ad.jsx)("div",{"data-current":!0,ref:R,"data-starting-style":M?"":void 0,children:o},g)]}):F=(0,Ad.jsx)("div",{"data-current":!0,ref:R,children:o},g),K(()=>{let H=v.current;!H||!w||H.replaceChildren(...Array.from(w.childNodes))},[w]),O8({popupElement:p,positionerElement:f,mounted:c,content:d,onMeasureLayout:A,onMeasureLayoutComplete:E,side:n,direction:r});let B={activationDirection:woe(x),transitioning:L};return{children:F,state:B}}function woe(e){if(e)return`${W8(e.horizontal,5,"right","left")} ${W8(e.vertical,5,"down","up")}`}function W8(e,t,n,o){return e>t?n:e<-t?o:""}function voe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function _oe(e,t){let[n,o]=Dn.useState(0),r=Dn.useRef(e),i=Dn.useRef(t),s=Dn.useRef(!1);return K(()=>{let a=r.current,d=i.current,c=e!==a,p=t!==d;c?(o(f=>f+1),s.current=!p):s.current&&p&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Dn,$8,Ad,G8,Y8=u(()=>{"use strict";"use client";Dn=l(V(),1),$8=l(yr(),1);Ob();Ci();ek();He();dt();hn();nh();L8();ax();j8();nk();U8();Ad=l(T(),1),G8={activationDirection:e=>e?{[z8]:e}:null}});function lx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var rk=u(()=>{"use strict"});var K8=u(()=>{"use strict"});var HCe,FCe,jCe,zCe,ik=u(()=>{"use strict";Re();HCe=j.open,FCe=j.closed,jCe=j.side,zCe=j.align});var WCe,$Ce,GCe,qCe,sk=u(()=>{"use strict";Re();WCe=j.open,$Ce=j.closed,GCe=j.startingStyle,qCe=j.endingStyle});var KCe,XCe,ak=u(()=>{"use strict";nn();KCe=ze.startingStyle,XCe=ze.endingStyle});var lk=u(()=>{"use strict"});var ck=u(()=>{"use strict"});var JCe,QCe,e5e,t5e,n5e,o5e,dk=u(()=>{"use strict";Re();JCe=j.open,QCe=j.closed,e5e=j.startingStyle,t5e=j.endingStyle,n5e=j.side,o5e=j.align});var pk=u(()=>{"use strict"});var i5e,s5e,a5e,l5e,c5e,uk=u(()=>{"use strict";Re();i5e=j.open,s5e=j.closed,a5e=j.anchorHidden,l5e=j.side,c5e=j.align});var fk=u(()=>{"use strict"});var p5e,u5e,mk=u(()=>{"use strict";nn();p5e=ze.startingStyle,u5e=ze.endingStyle});var m5e,g5e,s7=u(()=>{"use strict";Re();m5e=$e.popupOpen,g5e=$e.pressed});var a7=u(()=>{"use strict"});var l7=u(()=>{"use strict"});var b5e,gk=u(()=>{"use strict";Re();b5e=$e.popupOpen});var d7=u(()=>{"use strict"});var p7=u(()=>{"use strict"});var u7=u(()=>{"use strict";K8();ik();sk();QS();ak();lk();ck();dk();pk();uk();fk();mk();s7();a7();l7();Wa();gk();d7();p7()});var f7=u(()=>{"use strict"});var w5e,v5e,m7=u(()=>{"use strict";Re();w5e=$e.popupOpen,v5e=$e.pressed});var g7=u(()=>{"use strict";f7();m7();sk();pk();uk();dk();ik();lk();QS();ak();ck();fk();mk();gk();Wa()});function h7(){return cx.useContext(Noe)??Moe}var cx,Noe,Moe,b7=u(()=>{"use strict";"use client";cx=l(V(),1),Noe=cx.createContext(void 0),Moe={disableStyleElements:!1}});var x7=u(()=>{"use strict"});var y7,w7=u(()=>{"use strict";"use client";xd();sA();y7=qu(function(t){return iA("dialog",t)})});var qn={};jt(qn,{Backdrop:()=>lA,Close:()=>pA,Description:()=>mA,Handle:()=>nf,Popup:()=>_A,Portal:()=>EA,Root:()=>y7,Title:()=>IA,Trigger:()=>VA,Viewport:()=>FA,createHandle:()=>zA});var v7=u(()=>{"use strict";cA();uA();gA();SA();TA();w7();jA();NA();BA();UA()});var H5e,hk=u(()=>{"use strict";Re();H5e=$e.popupOpen});var $a=u(()=>{"use strict";v7();wS();Db();Nb();Mb();_S();hk()});var S7=u(()=>{"use strict"});var k7=u(()=>{"use strict"});var z5e,U5e,W5e,$5e,R7=u(()=>{"use strict";Re();z5e=j.open,U5e=j.closed,W5e=j.startingStyle,$5e=j.endingStyle});function rc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var bk=u(()=>{"use strict"});var Y5e,K5e,C7=u(()=>{"use strict";Re();Y5e=j.open,K5e=j.closed});var E7=u(()=>{"use strict"});var T7=u(()=>{"use strict"});var Z5e,J5e,Q5e,eEe,P7=u(()=>{"use strict";Re();Z5e=j.open,J5e=j.closed,Q5e=j.startingStyle,eEe=j.endingStyle});var nEe,oEe,rEe,iEe,I7=u(()=>{"use strict";Re();nEe=j.open,oEe=j.closed,rEe=j.startingStyle,iEe=j.endingStyle});var N7=u(()=>{"use strict";T7();k7();P7();S7();R7();C7();E7();I7();hk();Db()});function px(e=!1){let t=dx.useContext(joe);if(!t&&!e)throw new Error(it(86));return t}var dx,joe,xk=u(()=>{"use strict";"use client";fn();dx=l(V(),1),joe=dx.createContext(void 0)});var Ga,M7,ux,A7=u(()=>{"use strict";"use client";Ga=l(V(),1);dt();jn();Co();Pr();M7=l(T(),1),ux=function(t){let n=Pt(),[o,r]=Ga.useState(n),[i,s]=Ga.useState(),[a,d]=Ga.useState([]),c=o===void 0?n:o,p=ft(()=>new Map),{messageIds:f}=Yt(),m=ne((b,x)=>{let y=p.current;x===void 0?y.delete(b):y.set(b,x),r(R=>{if(y.size===0)return R;let v;for(let k of y.values()){if(k===R)return R;v===void 0&&(v=k)}return v})}),g=ne(()=>{p.current.size===0&&r(n)}),h=Ga.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),w=Ga.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,M7.jsx)(IS.Provider,{value:w,children:t.children})}});var yk=u(()=>{"use strict";A7()});function O7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:p}=Gn(),f=fx.useRef(null),m=fx.useRef(null),g=fx.useRef(!1),h=ne(()=>{let k=m.current;if(k)return k.getValue?k.getValue():k.value});function w(k){return k.value===void 0?h():k.value}let b=ne(()=>{let k=m.current;if(r.current=!0,!k){n(c.value);return}n(w(k))});function x(){let k=m.current;!k||!k.id||p.current.fields.set(k.id,{getValue:h,name:i??k.name,controlRef:k.controlRef,validityData:oc(c,o),validate:b})}function y(k=m.current?.id){k&&p.current.fields.delete(k)}function R(k){if(g.current)return;g.current=!0;let S=w(k);d(C=>C.initialValue===S?C:{...C,initialValue:S})}K(()=>{let k=m.current;!k||!k.id||(s(i?void 0:k.name),p.current.fields.set(k.id,{getValue:h,name:i??k.name,controlRef:k.controlRef,validityData:oc(c,o),validate:b}))},[p,h,o,i,s,b,c]),K(()=>{let k=p.current.fields;return()=>{let S=m.current?.id;S&&k.delete(S)}},[p]);let v=ne((k,S)=>{if(!S){f.current===k&&(f.current=null,t(void 0,!0),y(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,P=f.current;P&&P!==k&&t(void 0,!0),f.current=k,m.current=S,i||s(S.name),a.current=S.id,C&&C!==S.id&&y(C),R(S),x()});return[b,v]}var fx,L7=u(()=>{"use strict";"use client";fx=l(V(),1);He();dt();Qb();Hs()});var xn,mx,zoe,D7,V7=u(()=>{"use strict";"use client";xn=l(V(),1);He();dt();lo();Jo();xk();Hs();yk();Xe();ZS();L7();mx=l(T(),1),zoe=xn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Gn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:p=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:w,actionsRef:b,style:x,...y}=t,R=px(!0)?.disabled,v=ne(d||(()=>null)),k=R||m,[S,C]=xn.useState(!1),[P,I]=xn.useState(!1),[M,_]=xn.useState(!1),[A,E]=xn.useState(!1),O=xn.useRef(void 0),N=h??P,L=w??S,F=xn.useRef(N),B=xn.useRef(void 0),[H,D]=xn.useState(),W=f??H;K(()=>{h!==void 0&&(F.current=h)},[h]);let U=ne(Y=>{h===void 0&&(Y&&(F.current=!0),I(Y))}),X=ne(Y=>{w===void 0&&C(Y)}),z=ne(()=>p==="onChange"||p==="onSubmit"&&i.current>0),G=W&&Object.hasOwn(o,W)?o[W]:null,J=!!(Array.isArray(G)?G.length:G),q=g===!0||J,[ce,ie]=xn.useState({state:tc,error:"",errors:[],value:null,initialValue:null}),ye=!q&&(k?null:ce.state.valid),Ce=xn.useMemo(()=>({disabled:k,touched:L,dirty:N,valid:ye,filled:M,focused:A}),[k,L,N,ye,M,A]),le=p8({setValidityData:ie,validate:v,validityData:ce,validationDebounceTime:c,invalid:q,markedDirtyRef:F,state:Ce,shouldValidateOnChange:z,validationMode:p,registeredFieldIdRef:B}),[he,re]=O7({change:le.change,commit:le.commit,invalid:q,markedDirtyRef:F,name:f,setRegisteredFieldName:D,registeredFieldIdRef:B,setValidityData:ie,validityData:ce});xn.useImperativeHandle(b,()=>({validate:he}),[he]);let _e=xn.useMemo(()=>({invalid:q,name:W,validityData:ce,setValidityData:ie,disabled:k,setTouched:X,setDirty:U,setFilled:_,setFocused:E,focusOwnerRef:O,validationMode:p,shouldValidateOnChange:z,state:Ce,registerFieldControl:re,validation:le}),[q,W,ce,k,X,U,_,E,p,z,Ce,re,le]),de=ve("div",t,{ref:n,state:Ce,props:y,stateAttributesMapping:an});return(0,mx.jsx)(PS.Provider,{value:_e,children:de})}),D7=xn.forwardRef(function(t,n){return(0,mx.jsx)(ux,{children:(0,mx.jsx)(zoe,{...t,ref:n})})})});var df,B7,H7=u(()=>{"use strict";"use client";df=l(V(),1);lo();Jo();Xe();Pr();JS();Jb();B7=df.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Nt(!1),p=Zb(),{labelId:f}=Yt(),m={...c.state,disabled:c.disabled||p.disabled},g=df.useRef(null),h=ex({id:f??s,native:a});return ve("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:an})})});var ic,wk,Uoe,F7,j7=u(()=>{"use strict";"use client";ic=l(V(),1);He();lo();Pr();Jo();Hs();Xe();Co();Ia();nn();nd();wk=l(T(),1),Uoe={...an,...Ro},F7=ic.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Pt(r),{validityData:p,state:f,name:m}=Nt(!1),{setMessageIds:g}=Yt(),{errors:h}=Gn(),w=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:f.disabled?y=!1:x?y=!!p.state[s]:y=b||p.state.valid===!1;let{mounted:R,transitionStatus:v,setMounted:k}=Ei(y);K(()=>{if(!(!y||!c))return g(L=>L.concat(c)),()=>{g(L=>L.filter(F=>F!==c))}},[y,c,g]);let S=ic.useRef(null),[C,P]=ic.useState(null),[I,M]=ic.useState(null),_=p.error;!x&&b?_=w:p.errors.length>1&&(_=p.errors);let A=_;Array.isArray(_)&&(A=_.length>1?(0,wk.jsx)("ul",{children:_.map(L=>(0,wk.jsx)("li",{children:L},L))}):_[0]);let E=Array.isArray(_)?JSON.stringify(_):_;y&&E!==I&&(M(E),P(A)),ko({open:y,ref:S,onComplete(){y||k(!1)}});let O={...f,transitionStatus:v},N=ve("div",t,{ref:[n,S],state:O,props:[{id:c,children:y?A:C},d],stateAttributesMapping:Uoe,enabled:R});return R?N:null})});var z7,U7,W7=u(()=>{"use strict";"use client";z7=l(V(),1);He();lo();Pr();Jo();Co();Xe();Jb();U7=z7.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Pt(r),c=Nt(!1),p=Zb(),{setMessageIds:f}=Yt(),m={...c.state,disabled:c.disabled||p.disabled};return K(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(w=>w!==d))}},[d,f]),ve("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:an})})});var gx,$7,G7=u(()=>{"use strict";"use client";gx=l(V(),1);He();dt();zn();lo();Ub();sf();Hs();Pr();af();Jo();Xe();Ed();At();Ot();$7=gx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:p,autoFocus:f=!1,style:m,...g}=t,{state:h,name:w,disabled:b,setTouched:x,setDirty:y,validityData:R,setFilled:v,validationMode:k,validation:S}=Nt(),{clearErrors:C,elementRef:P,submitCountRef:I}=Gn(),M=b||d,_=w??s,A={...h,disabled:M},{labelId:E}=Yt(),O=Ua({id:i}),N=a!==void 0,L=a==null?void 0:String(a),F=ne(()=>S.inputRef.current?.value);za(S.inputRef,O,L,F,!M,s),K(()=>{let U=L??S.inputRef.current?.value;U!==void 0&&v(U!=="")},[L,p,S.inputRef,v]),Fi(L,()=>{L!==void 0&&(C(_),y(L!==(R.initialValue??"")),S.change(L))});let B=gx.useRef(null),H=Pd(M,B),D=St();return ve("input",t,{ref:[n,B],state:A,props:[{id:O,disabled:M,name:_,ref:S.inputRef,"aria-labelledby":E,autoFocus:f,...N?{value:a}:{defaultValue:p},onChange(U){let X=U.currentTarget.value,z=ke(be.none,U.nativeEvent);c?.(X,z),!N&&(y(X!==(R.initialValue??"")),v(X!==""),!U.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(_),S.change(X)))},onFocus(){H(!0)},onBlur(U){if(x(!0),H(!1),k==="onBlur"){let X=U.currentTarget.value;S.commit(X),N&&queueMicrotask(()=>{let z=S.inputRef.current?.value;z!==void 0&&z!==X&&z!==(R.initialValue??"")&&S.commit(z)})}},onKeyDown(U){if(U.currentTarget.tagName==="INPUT"&&U.key==="Enter"){x(!0);let X=U.currentTarget.value,z=U.currentTarget.form;if(z&&z===P.current&&!U.defaultPrevented){let G=U.currentTarget,J=I.current;D.start(0,()=>{I.current===J&&S.commit(G.value)})}else S.commit(X)}}},g,U=>S.getValidationProps(M,U)],stateAttributesMapping:an})})});var pf,q7,Y7,K7=u(()=>{"use strict";"use client";pf=l(V(),1);lo();Qb();nd();q7=l(T(),1),Y7=function(t){let{children:n}=t,{validityData:o,invalid:r}=Nt(!1),i=pf.useMemo(()=>oc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ei(s),d=pf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,q7.jsx)(pf.Fragment,{children:n(d)})}});var hx,vk,X7,Z7=u(()=>{"use strict";"use client";hx=l(V(),1);lo();Jo();Xe();Jb();yk();vk=l(T(),1),X7=hx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Nt(!1),p=c||s,f={...d,disabled:p},m=hx.useMemo(()=>({disabled:p}),[p]),g=ve("div",t,{ref:n,state:f,props:a,stateAttributesMapping:an});return(0,vk.jsx)(ux,{children:(0,vk.jsx)(qS.Provider,{value:m,children:g})})})});var Kt={};jt(Kt,{Control:()=>$7,Description:()=>U7,Error:()=>F7,Item:()=>X7,Label:()=>B7,Root:()=>D7,Validity:()=>Y7});var J7=u(()=>{"use strict";V7();H7();j7();W7();G7();K7();Z7()});var Q7=u(()=>{"use strict"});var eO=u(()=>{"use strict"});var V2e,B2e,tO=u(()=>{"use strict";nn();V2e=ze.startingStyle,B2e=ze.endingStyle});var nO=u(()=>{"use strict"});var oO=u(()=>{"use strict"});var Nr=u(()=>{"use strict";J7();Q7();eO();tO();nO();TS();oO()});var rO=u(()=>{"use strict"});var iO=u(()=>{"use strict"});var sO=u(()=>{"use strict";rO();iO()});var aO=u(()=>{"use strict"});var lO,cO,uf,dO=u(()=>{"use strict";"use client";lO=l(V(),1);Nr();cO=l(T(),1),uf=lO.forwardRef(function(t,n){return(0,cO.jsx)(Kt.Control,{ref:n,...t})})});var pO=u(()=>{"use strict"});var bx=u(()=>{"use strict";dO();pO()});var _k,uO=u(()=>{"use strict";_k="data-composite-item-active"});function fO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:p,disabledIndices:f,modifierKeys:m=vr}=e,[g,h]=sc.useState(0),w=o!=null,b=sc.useRef(null),x=So(b,d),y=sc.useRef([]),R=sc.useRef(!1),v=sc.useRef(null),k=s??g,S=ne((_,A=!1)=>{if(v.current=y.current[_]??null,(a??h)(_),A){let E=y.current[_];fS(b.current,E,i,n)}}),C=ne(_=>{if(_.size===0)return;if(R.current){let N=y.current,L=N.indexOf(v.current);if(L===-1){let F=N[k];!F||Ls(N,k,f)?S(Joe(N,f)):v.current=F}else L!==k&&S(L);return}R.current=!0;let A=Array.from(_.keys()),E=A.find(N=>N?.hasAttribute(_k))??null,O=E?_.get(E)?.index??-1:-1;if(O!==-1)S(O);else if(Ls(A,k,f)){let N=Va(A,{disabledIndices:f});Os(A,N)||S(N)}fS(b.current,E,i,n)});K(()=>{if(f==null||s!=null||!R.current)return;let _=y.current;if(Ls(_,k,f)){let A=Va(_,{disabledIndices:f});Os(_,A)||S(A)}},[f,s,k,y,S]);let P=ne((_,A,E)=>r?r(_,A,E,y):E),I=ne(_=>{let A=_.key===Pb||_.key===Ib;if(!Rd.has(_.key)||!c&&A||Qoe(_,m)||!b.current)return;let O=i==="rtl",N=O?Eb:Tb,L=O?Tb:Eb,F=n==="vertical"?Cb:N,B=n==="vertical"?Rb:L,H=mt(_.nativeEvent);if(H!=null&&uS(H)&&!lx(H)){let G=H.selectionStart,J=H.selectionEnd,q=H.value;if(G==null||_.shiftKey||G!==J||_.key!==B&&G<q.length||_.key!==F&&G>0)return}let D=k,W=$l(y,f),U=pd(y,f);o!=null&&(D=o({disabledIndices:f,elementsRef:y,event:_,highlightedIndex:k,loopFocus:t,maxIndex:U,minIndex:W,onLoop:P,orientation:n,rtl:O}));let X=n!=="vertical"&&_.key===N||n!=="horizontal"&&_.key===Cb,z=n!=="vertical"&&_.key===L||n!=="horizontal"&&_.key===Rb;c&&(_.key===Pb?D=W:_.key===Ib&&(D=U)),D===k&&(X||z)&&(t&&D===U&&X?(D=W,r&&(D=r(_,k,D,y))):t&&D===W&&z?(D=U,r&&(D=r(_,k,D,y))):D=Va(y.current,{startingIndex:D,decrement:z,disabledIndices:f})),D!==k&&!Os(y.current,D)&&(p&&_.stopPropagation(),(w||A||X||z)&&_.preventDefault(),S(D,!0),queueMicrotask(()=>{y.current[D]?.focus()}))});return{props:{ref:x,onFocus(_){let A=b.current,E=mt(_.nativeEvent);!A||E==null||!uS(E)||E.setSelectionRange(0,E.value.length)},onKeyDown:I},highlightedIndex:k,onHighlightedIndexChange:S,elementsRef:y,onMapChange:C,relayKeyboardEvent:I}}function Joe(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Ls(e,o,t))){if(r.hasAttribute(_k))return o;n===-1&&(n=o)}}return Math.max(n,0)}function Qoe(e,t){for(let n of bA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var sc,mO=u(()=>{"use strict";"use client";sc=l(V(),1);rk();dt();Ol();He();zt();Ju();uO();Vs()});function hO(e){let{render:t,className:n,style:o,refs:r=vr,props:i=vr,state:s=nt,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:p,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:w,stopEventPropagation:b=!0,rootRef:x,disabledIndices:y,modifierKeys:R,highlightItemOnHover:v=!1,tag:k="div",...S}=e,C=ji(),{props:P,highlightedIndex:I,onHighlightedIndexChange:M,elementsRef:_,onMapChange:A,relayKeyboardEvent:E}=fO({grid:f,loopFocus:m,onLoop:g,orientation:p,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:y,modifierKeys:R}),O=ve(k,e,{state:s,ref:r,props:[P,...i,S],stateAttributesMapping:a}),N=gO.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:M,highlightItemOnHover:v,relayKeyboardEvent:E}),[I,M,v,E]);return(0,Sk.jsx)(B0.Provider,{value:N,children:(0,Sk.jsx)(ih,{elementsRef:_,onMapChange:L=>{w?.(L),A(L)},children:O})})}var gO,Sk,bO=u(()=>{"use strict";"use client";gO=l(V(),1);zt();L0();mO();H0();Xe();Td();Sk=l(T(),1)});var xO=u(()=>{"use strict"});var yO=u(()=>{"use strict";xO()});var wO=u(()=>{"use strict"});var vO=u(()=>{"use strict";wO()});var _O=u(()=>{"use strict"});var SO=u(()=>{"use strict"});var uTe,fTe,mTe,gTe,kO=u(()=>{"use strict";Re();uTe=j.open,fTe=j.closed,mTe=j.startingStyle,gTe=j.endingStyle});var RO=u(()=>{"use strict"});var bTe,xTe,CO=u(()=>{"use strict";Re();bTe=$e.popupOpen,xTe=$e.pressed});var wTe,vTe,_Te,STe,kTe,EO=u(()=>{"use strict";Re();wTe=j.open,vTe=j.closed,_Te=j.anchorHidden,STe=j.side,kTe=j.align});var CTe,ETe,TTe,PTe,TO=u(()=>{"use strict";Re();CTe=j.open,ETe=j.closed,TTe=j.startingStyle,PTe=j.endingStyle});var NTe,MTe,ATe,OTe,LTe,DTe,VTe,PO=u(()=>{"use strict";Re();NTe=j.open,MTe=j.closed,ATe=j.startingStyle,OTe=j.endingStyle,LTe=j.anchorHidden,DTe=j.side,VTe=j.align});var HTe,FTe,jTe,zTe,IO=u(()=>{"use strict";Re();HTe=j.open,FTe=j.closed,jTe=j.side,zTe=j.align});var NO=u(()=>{"use strict"});var WTe,MO=u(()=>{"use strict";Re();WTe=$e.popupOpen});var AO=u(()=>{"use strict";RO();kO();CO();_O();EO();TO();SO();PO();IO();NO();MO()});var OO=u(()=>{"use strict"});var LO=u(()=>{"use strict"});var DO=u(()=>{"use strict"});var VO=u(()=>{"use strict"});var BO=u(()=>{"use strict"});var HO=u(()=>{"use strict"});var FO=u(()=>{"use strict"});var jO=u(()=>{"use strict"});var zO=u(()=>{"use strict";OO();LO();DO();VO();BO();HO();FO();jO()});var UO=u(()=>{"use strict"});var WO=u(()=>{"use strict"});var $O=u(()=>{"use strict"});var GO=u(()=>{"use strict";UO();WO();$O();Wa()});var qO=u(()=>{"use strict"});var KTe,XTe,YO=u(()=>{"use strict";Re();KTe=$e.popupOpen,XTe=$e.pressed});var KO=u(()=>{"use strict"});var JTe,QTe,ePe,tPe,nPe,XO=u(()=>{"use strict";Re();JTe=j.open,QTe=j.closed,ePe=j.anchorHidden,tPe=j.side,nPe=j.align});var ZO=u(()=>{"use strict"});var rPe,iPe,sPe,aPe,lPe,cPe,JO=u(()=>{"use strict";Re();rPe=j.open,iPe=j.closed,sPe=j.startingStyle,aPe=j.endingStyle,lPe=j.side,cPe=j.align});var pPe,uPe,fPe,mPe,QO=u(()=>{"use strict";Re();pPe=j.open,uPe=j.closed,fPe=j.side,mPe=j.align});var hPe,bPe,xPe,yPe,e9=u(()=>{"use strict";Re();hPe=j.open,bPe=j.closed,xPe=j.startingStyle,yPe=j.endingStyle});var t9=u(()=>{"use strict"});var n9=u(()=>{"use strict"});var o9=u(()=>{"use strict";qO();YO();KO();XO();ZO();JO();QO();e9();t9();n9()});var xx,r9,i9,s9,a9=u(()=>{"use strict";"use client";xx=l(V(),1),r9=l(yr(),1);Fh();i9=l(T(),1),s9=xx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:p}=Hh({container:r,ref:n,componentProps:t,elementProps:d});return!p&&!c?null:(0,i9.jsxs)(xx.Fragment,{children:[p,c&&r9.createPortal(o,c)]})})});var l9=u(()=>{"use strict"});var kPe,c9=u(()=>{"use strict";Re();kPe=$e.popupOpen});var d9=u(()=>{"use strict"});var CPe,EPe,TPe,PPe,IPe,p9=u(()=>{"use strict";Re();CPe=j.open,EPe=j.closed,TPe=j.anchorHidden,PPe=j.side,IPe=j.align});var MPe,APe,OPe,LPe,DPe,VPe,u9=u(()=>{"use strict";Re();MPe=j.open,APe=j.closed,OPe=j.startingStyle,LPe=j.endingStyle,DPe=j.side,VPe=j.align});var HPe,FPe,jPe,zPe,f9=u(()=>{"use strict";Re();HPe=j.open,FPe=j.closed,jPe=j.side,zPe=j.align});var WPe,$Pe,GPe,qPe,m9=u(()=>{"use strict";Re();WPe=j.open,$Pe=j.closed,GPe=j.startingStyle,qPe=j.endingStyle});var g9=u(()=>{"use strict"});var h9=u(()=>{"use strict"});var b9=u(()=>{"use strict";l9();c9();d9();p9();u9();f9();m9();g9();h9()});var x9=u(()=>{"use strict"});var y9=u(()=>{"use strict"});var w9=u(()=>{"use strict"});var v9=u(()=>{"use strict"});var _9=u(()=>{"use strict"});var S9=u(()=>{"use strict"});var k9=u(()=>{"use strict";y9();x9();w9();v9();_9();S9()});var R9=u(()=>{"use strict"});var kk,C9,E9=u(()=>{"use strict";"use client";kk=l(V(),1),C9=kk.createContext(void 0)});var T9=u(()=>{"use strict"});var JPe,QPe,P9=u(()=>{"use strict";nn();JPe=ze.startingStyle,QPe=ze.endingStyle});var I9=u(()=>{"use strict";T9();R9();P9()});var ni,Rk,Jre,Ck,N9=u(()=>{"use strict";"use client";ni=l(V(),1);oh();He();Ol();dt();Co();Vs();Ju();bO();lo();sf();Jo();ZS();xk();Hs();Pr();Ed();E9();Rk=l(T(),1),Jre=[pS],Ck=ni.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:p,form:f,name:m,inputRef:g,id:h,style:w,...b}=t,{setTouched:x,setFocused:y,validationMode:R,name:v,disabled:k,state:S,validation:C,setDirty:P,setFilled:I,validityData:M}=Nt(),{labelId:_}=Yt(),{clearErrors:A,elementRef:E}=Gn(),O=px(!0),N=k||i,L=v??m,F=Pt(h),[B,H]=Vl({controlled:c,default:p,name:"RadioGroup",state:"value"}),[D,W]=ni.useState(!1),U=ne((de,Y)=>{d?.(de,Y),!Y.isCanceled&&H(de)}),X=C.getInputControl,z=ni.useMemo(()=>({get current(){return X()}}),[X]),G=ni.useRef(null),J=ni.useRef(null),q=So(G,g),ce=ni.useRef(q),ie=ne(de=>{G.current===de&&ce.current===q||(ce.current=q,q?.(de))});K(()=>{ie(G.current)},[q,ie]);let ye=ne(de=>{if(de){if(!de.disabled){J.current||(J.current=de);let Y=G.current;(de.checked||Y==null||Y.disabled)&&ie(de)}return()=>{J.current===de&&(J.current=null),G.current===de&&ie(null)}}}),Ce=ne(()=>{let de=E.current;if(!de)return B??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&XS(Y,de))return B??null;return null});za(z,F,B??null,Ce,!N,m),Fi(B,()=>{A(L),P(B!==M.initialValue),I(B!=null),C.change(B);let de=J.current;B==null&&de&&!de.disabled&&ie(de)});let le=_??O?.legendId,he={...S,disabled:N??!1,required:a??!1,readOnly:s??!1},re=ni.useMemo(()=>({checkedValue:B,disabled:N,form:f,validation:C,name:L,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:U,setTouched:W,touched:D}),[B,N,f,C,L,s,ye,a,U,W,D]),_e={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":N||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(de){Se(de.currentTarget,de.relatedTarget)||(W(!1),x(!0),y(!1),R==="onBlur"&&C.commit(B))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&W(!0)}};return(0,Rk.jsx)(C9.Provider,{value:re,children:(0,Rk.jsx)(hO,{render:o,className:r,style:w,state:he,props:[_e,b,de=>C.getValidationProps(N??!1,de)],refs:[n],stateAttributesMapping:an,enableHomeAndEndKeys:!1,modifierKeys:Jre})})})});var M9=u(()=>{"use strict"});var Ek=u(()=>{"use strict";N9();M9()});var A9,yx,ff,Tk=u(()=>{"use strict";A9=l(T(),1),yx="base-ui-disable-scrollbar",ff={className:yx,getElement(e){return(0,A9.jsx)("style",{nonce:e,href:yx,precedence:"base-ui:low",children:`.${yx}{scrollbar-width:none}.${yx}::-webkit-scrollbar{display:none}`})}}});var O9=u(()=>{"use strict"});var L9=u(()=>{"use strict"});var D9=u(()=>{"use strict"});function Od(e,t){return Math.max(0,e-t)}function Ld(e,t){if(t<=0)return 0;let n=rc(e,0,t),o=n,r=t-n,i=o<=er,s=r<=er;return i&&s?o<=r?0:t:i?0:s?t:n}var er,wx=u(()=>{"use strict";bk();er=1});var V9=u(()=>{"use strict"});var B9=u(()=>{"use strict"});var H9=u(()=>{"use strict"});var F9=u(()=>{"use strict"});var j9=u(()=>{"use strict"});var z9=u(()=>{"use strict"});var U9=u(()=>{"use strict";H9();L9();O9();V9();F9();B9();D9();j9();z9()});function Mt(){let e=Dd.useContext(Pk);if(e===void 0)throw new Error(it(60));return e}function vx(){let e=Dd.useContext(Ik);if(e===void 0)throw new Error(it(61));return e}var Dd,Pk,Ik,co=u(()=>{"use strict";"use client";fn();Dd=l(V(),1),Pk=Dd.createContext(void 0),Ik=Dd.createContext(void 0)});var W9,$9=u(()=>{"use strict";rf();Bb();W9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:ja(t,o)!==""},hasNullItemLabel:(e,t)=>t?a6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Bs(t,r,n)):Bs(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function G9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:p,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:w,inputRef:b,onOpenChangeComplete:x,items:y,multiple:R=!1,itemToStringLabel:v,itemToStringValue:k,isItemEqualToValue:S=kS,highlightItemOnHover:C=!0,children:P}=e,{clearErrors:I}=Gn(),{setDirty:M,setTouched:_,setFocused:A,validityData:E,setFilled:O,name:N,disabled:L,validation:F,validationMode:B}=Nt(),H=Ua({id:t}),D=L||f,W=N??d,[U,X]=Vl({controlled:n,default:R?o??vr:o,name:"Select",state:"value"}),[z,G]=Vl({controlled:i,default:s,name:"Select",state:"open"}),J=Dt.useRef([]),q=Dt.useRef([]),ce=Dt.useRef(null),ie=Dt.useRef(null),ye=Dt.useRef(0),Ce=Dt.useRef(null),le=Dt.useRef([]),he=Dt.useRef(!1),re=Dt.useRef(null),_e=Dt.useRef(null),de=Dt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Dt.useRef(!1),pe=Dt.useRef(U),{openMethod:Q,triggerProps:we}=LA(z),Z=ft(()=>new Er({id:H,labelId:void 0,modal:h,multiple:R,disabled:D,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:k,isItemEqualToValue:S,value:U,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:nt,triggerProps:nt,itemRoot:{props:nt,multiple:R,disabled:D,readOnly:m,isItemEqualToValue:S},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:tt,setOpen:tt,handleScrollArrowVisibility:tt,onOpenChangeComplete:tt,listRef:J,popupRef:ce,scrollHandlerRef:ie,scrollArrowsMountedCountRef:ye,valueRef:Ce,valuesRef:le,labelsRef:q,typingRef:he,selectionRef:de,firstItemTextRef:re,selectedItemTextRef:_e,alignItemWithTriggerActiveRef:Y,initialValueRef:pe},W9)).current,[fe,Ae]=Dt.useState(!1),{mounted:je,transitionStatus:$,forceUnmount:oe}=zh({open:z,ref:ce,preventUnmountOnClose:fe,setPreventUnmountOnClose:Ae,onUnmount(){Z.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=Z.useState("activeIndex"),te=Z.useState("selectedIndex"),ge=Z.useState("triggerElement"),Ye=Z.useState("positionerElement"),Ue=nx(Q),Qe=Q??Ue,Ft=Dt.useMemo(()=>R?"":ja(U,k),[R,U,k]),_n=Dt.useMemo(()=>R&&Array.isArray(U)?U.map(Ke=>ja(Ke,k)):ja(U,k),[R,U,k]),Qn=wt(ge),jo=ne(()=>_n);za(Qn,H,U,jo,!D,d);let lt=R?Array.isArray(U)&&U.length>0:U!=null&&Ft!=="";K(()=>{O(lt)},[lt,O]),K(function(){let Et=RS(le.current,U,S,R);Et===null&&(_e.current=null),!z&&Z.set("selectedIndex",Et)},[R,z,U,S,Z]),Fi(U,()=>{I(W),M(e6(U,E.initialValue,S)),F.change(U)});let eo=ne((Ke,Et)=>{let un=Et,_o=E_(un);a?.(Ke,un),!Et.isCanceled&&(Ke||Ae(_o()),G(Ke),!Ke&&(Et.reason===be.focusOut||Et.reason===be.outsidePress)&&(_(!0),A(!1),B==="onBlur"&&F.commit(U)))});Dt.useImperativeHandle(w,()=>({unmount:oe,close:()=>{Z.state.open&&eo(!1,ke(be.imperativeAction))}}),[oe,eo,Z]);let to=ne((Ke,Et)=>{r?.(Ke,Et),!Et.isCanceled&&X(Ke)}),zo=ne(Ke=>{let Et=Od(Ke.scrollHeight,Ke.clientHeight),un=Ld(Ke.scrollTop,Et),_o=un>0,$o=un<Et;Z.set("scrollUpArrowVisible",_o),Z.set("scrollDownArrowVisible",$o)}),qt=H_({open:z,onOpenChange:eo,elements:{reference:ge,floating:Ye}}),vo=Wu(qt,{enabled:!D,event:"mousedown"}),no=Zl(qt),Uo=q_(qt,{enabled:!D,listRef:J,activeIndex:se,selectedIndex:te,disabledIndices:vr,onNavigate(Ke){Ke===null&&!z||Z.set("activeIndex",Ke)},focusItemOnHover:C}),xr=Y_(qt,{enabled:!D&&(z||!m&&!R),listRef:q,activeIndex:se,selectedIndex:te,disabledIndices:Ke=>lx(J.current[Ke]),onMatch(Ke){z?Z.set("activeIndex",Ke):to(le.current[Ke],ke(be.none))},onTyping(Ke){he.current=Ke}}),et=Dt.useMemo(()=>_t(xr.reference,Uo.reference,no.reference,vo.reference,we),[vo.reference,xr.reference,Uo.reference,no.reference,we]),cn=Dt.useMemo(()=>_t(hd,xr.floating,Uo.floating,no.floating),[xr.floating,Uo.floating,no.floating]),dn=Uo.item??nt,pn=Dt.useMemo(()=>({props:dn,multiple:R,disabled:D,readOnly:m,isItemEqualToValue:S}),[dn,R,D,m,S]);Z.useContextCallback("setValue",to),Z.useContextCallback("setOpen",eo),Z.useContextCallback("handleScrollArrowVisibility",zo),Z.useContextCallback("onOpenChangeComplete",x),XA(()=>{Z.update({popupProps:cn,triggerProps:et,itemRoot:pn})}),Z.useSyncedValues({id:H,modal:h,multiple:R,disabled:D,readOnly:m,required:g,highlightItemOnHover:C,value:U,open:z,mounted:je,transitionStatus:$,popupProps:cn,triggerProps:et,itemRoot:pn,items:y,itemToStringLabel:v,itemToStringValue:k,isItemEqualToValue:S,openMethod:Qe});let Wo=So(b,F.inputRef),tn=R?void 0:W,ks=Dt.useMemo(()=>!R||!Array.isArray(U)||!W?null:U.map(Ke=>{let Et=ja(Ke,k);return(0,Vd.jsx)("input",{type:"hidden",form:c,name:W,value:Et,disabled:D},Et)}),[R,U,c,W,k,D]);return(0,Vd.jsxs)(Pk.Provider,{value:Z,children:[(0,Vd.jsx)(Ik.Provider,{value:qt,children:P}),(0,Vd.jsx)("input",{...F.getValidationProps(D,{onFocus(){Z.state.triggerElement?.focus({focusVisible:!0})},onChange(Ke){if(Ke.nativeEvent.defaultPrevented||D||m)return;let Et=Ke.currentTarget.value,un=ke(be.none,Ke.nativeEvent);function _o(){if(R)return;let $o=Et.toLowerCase(),Si=le.current.findIndex(Cs=>ja(Cs,k).toLowerCase()===$o||CS(Cs,v).toLowerCase()===$o);Si===-1&&(Si=le.current.findIndex((Cs,pu)=>{let Wg=q.current[pu];return Wg!=null&&Wg.toLowerCase()===$o}));let Rs=le.current[Si];Rs!=null&&to(Rs,un)}Z.set("forceMount",!0),queueMicrotask(_o)}}),id:H&&tn==null?`${H}-hidden-input`:void 0,form:c,name:tn,autoComplete:p,value:Ft,disabled:D,required:g&&!(R&&lt),readOnly:m,ref:Wo,style:W?Rh:cd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),ks]})}var Dt,Vd,q9=u(()=>{"use strict";"use client";Dt=l(V(),1);Ch();Ol();jn();ZA();ek();rk();oh();He();dt();Aa();yd();zt();Zo();co();lo();sf();af();k_();$9();At();Ot();T_();Hs();Bb();rf();Ed();yS();wx();Tr();Ta();od();Vd=l(T(),1)});var Y9,K9,X9=u(()=>{"use strict";"use client";Y9=l(V(),1);Xe();lo();Jo();JS();OS();co();K9=Y9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Nt(),c=Mt(),p=c.useState("triggerElement"),f=c.useState("id"),m=h6(f),g=ex({id:m,fallbackControlId:p?.id??f,setLabelId(h){let w=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",w)}});return ve("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:an})})});var hNe,bNe,Z9,Nk=u(()=>{"use strict";Re();hNe=$e.popupOpen,bNe=$e.pressed,Z9="data-popup-side"});var Bd,cie,die,Q9,eL=u(()=>{"use strict";"use client";Bd=l(V(),1);hn();zn();Aa();co();lo();Ub();Pr();Re();Jo();Xe();g6();Vs();Ta();Ru();At();Ot();af();OS();Nk();cie=400,die={...zN,...an,popupSide:e=>e?{[Z9]:e}:null,value:()=>null},Q9=Bd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:p,validationMode:f,validation:m,state:g,disabled:h}=Nt(),{labelId:w}=Yt(),b=Mt(),x=b.useState("readOnly"),y=b.useState("required"),R=b.useState("disabled"),v=h||R||s,k=b.useState("open"),S=b.useState("mounted"),C=b.useState("value"),P=b.useState("triggerProps"),I=b.useState("positionerElement"),M=b.useState("listElement"),_=b.useState("popupSide"),A=b.useState("id"),E=b.useState("labelId"),O=b.useState("hasSelectedValue"),N=S&&I?_:null,L=i??A,F=b6(w,E);Ua({id:i});let B=wt(I),H=Bd.useRef(null),D=Pd(v,H),{getButtonProps:W,buttonRef:U}=Yo({disabled:v,native:a}),X=b.useStateSetter("triggerElement"),z=St(),G=St(),J=St();Bd.useEffect(()=>{if(k)return J.start(cie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{J.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},G.clear()},[k,b,G,J]);let q=_t(P,{id:L,role:"combobox","aria-expanded":k,"aria-haspopup":"listbox","aria-controls":k?M?.id??Ul(I)?.id:void 0,"aria-labelledby":F,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ye){D(!0),k&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,ke(be.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){Se(I,ye.relatedTarget)||(p(!0),D(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ye){if(k)return;let Ce=Oe(ye.currentTarget);function le(he){if(!H.current)return;let re=he.target;Se(H.current,re)||Se(B.current,re)||m6(he,H.current)||b.context.setOpen(!1,ke(be.cancelOpen,he))}G.start(0,()=>{Ce.addEventListener("mouseup",le,{once:!0})})}},c,W),ce=m.getValidationProps(v,q);ce.role="combobox";let ie={...g,open:k,disabled:v,value:C,readOnly:x,popupSide:N,placeholder:!O};return ve("button",t,{ref:[n,H,U,X],state:ie,stateAttributesMapping:die,props:ce})})});var tL,pie,nL,oL=u(()=>{"use strict";"use client";tL=l(V(),1);Xe();co();Bb();pie={value:()=>null},nL=tL.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Mt(),p=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,w=c.useState("hasNullItemLabel",h),b={value:p,placeholder:!g},x=null;return typeof i=="function"?x=i(p):i!=null?x=i:h&&!w?x=s:Array.isArray(p)?x=l6(p,f,m):x=ES(p,f,m),ve("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:pie})})});var rL,iL,sL=u(()=>{"use strict";"use client";rL=l(V(),1);Xe();co();Re();iL=rL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Mt().useState("open")};return ve("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:ad})})});var aL,lL,cL,dL=u(()=>{"use strict";"use client";aL=l(V(),1);Zo();co();lL=l(T(),1),cL=aL.forwardRef(function(t,n){let o=Mt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,lL.jsx)(Fu,{ref:n,...t}):null})});var pL,uie,uL,fL=u(()=>{"use strict";"use client";pL=l(V(),1);co();Re();nn();Xe();uie={...Qr,...Ro},uL=pL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),d=a.useState("open"),c=a.useState("mounted"),p=a.useState("transitionStatus");return ve("div",t,{state:{open:d,transitionStatus:p},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:uie})})});function qa(){let e=_x.useContext(Mk);if(!e)throw new Error(it(59));return e}var _x,Mk,Hd=u(()=>{"use strict";"use client";fn();_x=l(V(),1),Mk=_x.createContext(void 0)});function Fd(e,t){e&&Object.assign(e.style,t)}var Sx,kx=u(()=>{"use strict";Sx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Mr,mf,fie,mL,gL=u(()=>{"use strict";"use client";Mr=l(V(),1);Ob();He();dt();co();L0();VS();Hd();bS();Yl();kx();At();Ot();rf();BS();V6();mf=l(T(),1),fie={position:"fixed"},mL=Mr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:p,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:w,alignItemWithTrigger:b=!0,collisionAvoidance:x=x4,style:y,...R}=t,v=Mt(),k=vx(),S=v.useState("open"),C=v.useState("mounted"),P=v.useState("modal"),I=v.useState("value"),M=v.useState("openMethod"),_=v.useState("positionerElement"),A=v.useState("triggerElement"),E=v.useState("isItemEqualToValue"),O=v.useState("transitionStatus"),N=Mr.useRef(null),L=Mr.useRef(null),[F,B]=Mr.useState(b),H=C&&F&&M!=="touch";!C&&F!==b&&B(b),Mr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>H),D6((H||P)&&S,M==="touch",_,A);let D=qb({anchor:o,floatingRootContext:k,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:p,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:w??H,collisionAvoidance:x,keepMounted:!0}),W=H?"none":D.side,U=H?fie:D.positionerStyles,X={open:S,side:W,align:D.align,anchorHidden:D.anchorHidden};K(()=>{v.set("popupSide",D.side)},[v,D.side]);let z=v.useStateSetter("positionerElement"),G=Kb(t,X,{styles:U,transitionStatus:O,props:R,refs:[n,z],hidden:!C,inert:!S}),J=Mr.useRef(0),q=ne(ie=>{if(v.context.valuesRef.current.length===0)return;let ye=J.current;J.current=ie.size;let Ce=ke(be.none);if(ye!==0&&!v.state.multiple&&I!==null&&of(v.context.valuesRef.current,I,E)===-1){let he=v.context.initialValueRef.current,_e=he!=null&&of(v.context.valuesRef.current,he,E)!==-1?he:null;v.context.setValue(_e,Ce),_e===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(I)){let le=I.filter(he=>of(v.context.valuesRef.current,he,E)!==-1);le.length!==I.length&&(v.context.setValue(le,Ce),le.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(S&&H){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};Fd(_,le),Fd(v.context.popupRef.current,le)}}),ce=Mr.useMemo(()=>({...D,side:W,alignItemWithTriggerActive:H,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:N,scrollDownArrowRef:L}),[D,W,H,B]);return(0,mf.jsx)(ih,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:q,children:(0,mf.jsxs)(Mk.Provider,{value:ce,children:[C&&P&&(0,mf.jsx)(Lb,{inert:Cd(!S),cutout:A}),G]})})})});var Ak,Ok=u(()=>{"use strict";Ak="--transform-origin"});function bL(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Rx(e){return Od(e.scrollHeight,e.clientHeight)}function xL(e){return Ku.getScale(e)}function gf(e,t,n){return e/n[t]}function Cx(e,t){return Ms({x:gf(e.x,"x",t),y:gf(e.y,"y",t),width:gf(e.width,"x",t),height:gf(e.height,"y",t)})}function gie(e){let{style:t}=e,n={};for(let[o,r]of yL)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of yL){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Ar,Ex,mie,wL,yL,vL=u(()=>{"use strict";"use client";Ar=l(V(),1);As();Mi();Sr();dt();hn();He();Ci();bk();Zo();co();Re();Hd();Tk();nn();Ia();Xe();kx();At();Ot();P8();Ju();Yb();wx();b7();Td();Ok();Ex=l(T(),1),mie={...Qr,...Ro},wL=Ar.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Mt(),c=d.useState("multiple"),p=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=vx(),{side:g,align:h,alignItemWithTriggerActive:w,isPositioned:b,setControlledAlignItemWithTrigger:x}=qa(),y=T8(!0)!=null,R=ji(),{nonce:v,disableStyleElements:k}=h7(),S=d.useState("id"),C=d.useState("open"),P=d.useState("openMethod"),I=d.useState("mounted"),M=d.useState("popupProps"),_=d.useState("transitionStatus"),A=d.useState("triggerElement"),E=d.useState("positionerElement"),O=d.useState("listElement"),N=Ar.useRef(!1),L=Ar.useRef(!1),F=Ar.useRef({}),B=ro(),H=ne(X=>{if(!E||!d.context.popupRef.current||!L.current)return;let z=E.style.top==="0px",G=E.style.bottom==="0px";if(N.current||!w||!z&&!G){d.context.handleScrollArrowVisibility(X);return}let J=xL(E),q=gf(E.getBoundingClientRect().height,"y",J),ce=Oe(E),ie=ot(E),ye=ie.getComputedStyle(E),Ce=parseFloat(ye.marginTop),le=parseFloat(ye.marginBottom),he=bL(ie.getComputedStyle(d.context.popupRef.current)),re=Math.min(ce.documentElement.clientHeight-Ce-le,he),_e=X.scrollTop,de=Rx(X),Y=null,pe=fe=>{E.style.height=`${fe}px`},Q=z?de-_e:_e,we=Math.min(q+Q,re);if(Q<=er){let fe=rc(Q,0,re-q);fe>0&&pe(q+fe),X.scrollTop=z?de:0,re-(q+fe)<=er&&(N.current=!0),d.context.handleScrollArrowVisibility(X);return}if(re-we>er)Y=z?1/0:0;else if(G&&_e<de){let fe=q+Q-re;Y=_e-(Q-fe)}let Z=Math.ceil(we);if(Z!==0&&pe(Z),Y!=null){let fe=rc(Y,0,Rx(X));Math.abs(X.scrollTop-fe)>er&&(X.scrollTop=fe)}Z>=re-er&&(N.current=!0),d.context.handleScrollArrowVisibility(X)});Ar.useImperativeHandle(d.context.scrollHandlerRef,()=>H,[H]),ko({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let D={open:C,transitionStatus:_,side:g,align:h};K(()=>{!E||!d.context.popupRef.current||Object.keys(F.current).length||(F.current={top:E.style.top||"0",left:E.style.left||"0",right:E.style.right,height:E.style.height,bottom:E.style.bottom,minHeight:E.style.minHeight,maxHeight:E.style.maxHeight,marginTop:E.style.marginTop,marginBottom:E.style.marginBottom})},[d,E]),K(()=>{C||w||(L.current=!1,N.current=!1,Fd(E,F.current))},[C,w,E]),K(()=>{let X=d.context.popupRef.current;if(!C||!A||!E||!X||w&&!b||d.state.transitionStatus==="ending")return;if(L.current=!0,X.style.removeProperty(Ak),!w){B.request(()=>d.context.handleScrollArrowVisibility(O||X));return}let z=gie(X);try{let G=d.context.selectedItemTextRef.current;G?.isConnected||(G=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let J=d.context.valueRef.current,q=ot(E),ce=q.getComputedStyle(E),ie=q.getComputedStyle(X),ye=Oe(A),Ce=xL(A),le=Cx(A.getBoundingClientRect(),Ce),he=Cx(E.getBoundingClientRect(),Ce),re=le.height,_e=O||X,de=_e.scrollHeight,Y=parseFloat(ie.borderBottomWidth),pe=parseFloat(ce.marginTop)||10,Q=parseFloat(ce.marginBottom)||10,we=parseFloat(ce.minHeight)||100,Z=bL(ie),fe=5,Ae=5,je=20,$=ye.documentElement.clientHeight-pe-Q,oe=ye.documentElement.clientWidth,se=$-le.bottom+re,te,ge=R==="rtl"?le.right-he.width:le.left,Ye=0;if(G&&J){let qt=Cx(J.getBoundingClientRect(),Ce);te=Cx(G.getBoundingClientRect(),Ce),ge=he.left+(R==="rtl"?qt.right-te.right:qt.left-te.left);let vo=qt.top-le.top+qt.height/2;Ye=te.top-he.top+te.height/2-vo}let Ue=se+Ye+Q+Y,Qe=Math.min($,Ue),Ft=$-pe-Q,_n=Ue-Qe,Qn=oe-Ae;E.style.left=`${rc(ge,fe,Qn-he.width)}px`,E.style.height=`${Qe}px`,E.style.maxHeight="none",E.style.marginTop=`${pe}px`,E.style.marginBottom=`${Q}px`,X.style.height="100%";let jo=Rx(_e),lt=_n>=jo-er;lt&&(Qe=Math.min($,he.height)-(_n-jo));let eo=le.top<je||le.bottom>$-je||Math.ceil(Qe)+er<Math.min(de,we),to=(q.visualViewport?.scale??1)!==1&&vt.engine.webkit;if(eo||to){Fd(E,F.current),x(!1);return}let zo=Math.max(we,Qe);if(lt){let qt=Math.max(0,$-Ue);E.style.top=he.height>=Ft?"0":`${qt}px`,E.style.height=`${Qe}px`,_e.scrollTop=Rx(_e)}else E.style.bottom="0",_e.scrollTop=_n;if(te){let qt=he.top,vo=he.height,no=te.top+te.height/2,Uo=rc(vo>0?(no-qt)/vo*100:50,0,100);X.style.setProperty(Ak,`50% ${Uo}%`)}(zo===$||Qe>=Z)&&(N.current=!0),d.context.handleScrollArrowVisibility(_e),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,E,A,w,x,B,O,f,R,b]),Ar.useEffect(()=>{if(!w||!E||!C)return;let X=ot(E);function z(G){d.context.setOpen(!1,ke(be.windowResize,G))}return De(X,"resize",z)},[d,w,E,C]);let W={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":p||void 0,id:`${S}-list`},onKeyDown(X){y&&Rd.has(X.key)&&X.stopPropagation()},onScroll(X){O||H(X.currentTarget)},...w&&{style:O?{height:"100%"}:Sx},className:!O&&w?ff.className:void 0},U=ve("div",t,{ref:[n,d.context.popupRef],state:D,stateAttributesMapping:mie,props:[M,W,Nd(_),a]});return(0,Ex.jsxs)(Ar.Fragment,{children:[!k&&ff.getElement(v),(0,Ex.jsx)(zu,{context:m,modal:!1,disabled:!I,openInteractionType:P,returnFocus:s,restoreFocus:!0,children:U})]})});yL=[["transform","none"],["scale","1"],["translate","0 0"]]});var _L,SL,kL=u(()=>{"use strict";"use client";_L=l(V(),1);co();Hd();Xe();Tk();kx();SL=_L.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:p}=qa(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...p&&{style:Sx},className:f&&m!=="touch"?ff.className:void 0},w=a.useStateSetter("listElement");return ve("div",t,{ref:[n,w],props:[h,s]})})});function Px(){let e=Tx.useContext(Lk);if(!e)throw new Error(it(57));return e}var Tx,Lk,Ix=u(()=>{"use strict";"use client";fn();Tx=l(V(),1),Lk=Tx.createContext(void 0)});var oi,RL,CL,EL=u(()=>{"use strict";"use client";oi=l(V(),1);He();co();sN();Xe();Ix();Ru();At();Ot();rf();kr();RL=l(T(),1),CL=oi.memo(oi.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...p}=t,f=oi.useRef(null),m=iN({guess:!0,label:a,textRef:f}),g=Mt(),{props:h,multiple:w,disabled:b,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),R=b||d,v=g.useState("isActive",m.index),k=g.useState("open"),S=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),P=m.index,I=oi.useRef(null);K(()=>{let D=g.context.valuesRef.current;return D[P]=s,()=>{delete D[P]}},[P,s,g]),K(()=>{let D=g.state.value,W=g.state.selectedIndex,U=W,X;w&&Array.isArray(D)?(U=t6(P,s,g.context.valuesRef.current,D,y,W),X=U===P,P===W&&!X&&(g.context.selectedItemTextRef.current=null)):(X=D!==void 0&&Bs(s,D,y),X&&(U=P)),g.set("selectedIndex",U),X&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[P,w,y,g,s]);let M=oi.useRef("mouse"),_=oi.useRef(!1),{getButtonProps:A,buttonRef:E}=Yo({disabled:R,focusableWhenDisabled:!0,native:c,composite:!0}),O={disabled:R,selected:S,highlighted:v};function N(D){if(b||x)return;let W=g.state.value;if(w){let U=Array.isArray(W)?W:[],X=S?n6(U,s,y):[...U,s];g.context.setValue(X,ke(be.itemPress,D))}else g.context.setValue(s,ke(be.itemPress,D)),g.context.setOpen(!1,ke(be.itemPress,D))}function L(){g.context.selectionRef.current.dragY=0}let F={role:"option","aria-selected":S,tabIndex:k&&v?0:-1,onKeyDown(D){g.set("activeIndex",P),D.key===" "&&g.context.typingRef.current&&D.preventDefault()},onClick(D){let W=M.current!=="touch",U=D.nativeEvent.pointerType,X=W&&Ai(D.nativeEvent)&&(U!==void 0||v),z=W&&!X&&!_.current;_.current=!1,!(R||z)&&N(D.nativeEvent)},onPointerEnter(D){M.current=D.pointerType},onPointerMove(D){if(D.pointerType==="mouse"&&D.buttons===1){let W=g.context.selectionRef.current;W.dragY+=D.movementY,W.dragY**2>=64&&(W.allowUnselectedMouseUp=!0)}},onPointerDown(D){M.current=D.pointerType,_.current=!0,L()},onMouseUp(){if(L(),R||M.current==="touch"||_.current)return;let D=!g.context.selectionRef.current.allowSelectedMouseUp&&S,W=!g.context.selectionRef.current.allowUnselectedMouseUp&&!S;D||W||(_.current=!0,I.current?.click(),_.current=!1)}},B=ve("div",t,{ref:[E,n,m.ref,I],state:O,props:[h,F,p,A]}),H=oi.useMemo(()=>({selected:S,index:P,textRef:f,selectedByFocus:C}),[S,P,f,C]);return(0,RL.jsx)(Lk.Provider,{value:H,children:B})}))});var TL,PL,IL,NL=u(()=>{"use strict";"use client";TL=l(V(),1);Ix();v8();PL=l(T(),1),IL=TL.forwardRef(function(t,n){let{selected:o}=Px();return t.keepMounted||o?(0,PL.jsx)(w8,{...t,selected:o,ref:n}):null})});var jd,ML,AL=u(()=>{"use strict";"use client";jd=l(V(),1);co();Ix();Xe();ML=jd.memo(jd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Px(),s=Mt(),{render:a,className:d,style:c,...p}=t,f=jd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ve("div",t,{ref:[f,n,r],props:p})}))});var OL,LL,DL=u(()=>{"use strict";"use client";OL=l(V(),1);Hd();co();Re();Xe();LL=OL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),{side:d,align:c,arrowRef:p,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=qa(),w={open:a.useState("open"),side:d,align:c,uncentered:m},b=ve("div",t,{state:w,ref:[p,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:ld});return g?null:b})});function hie(e,t,n,o,r,i){if(t){let p=0,f=n+r-er;for(let h=0;h<e.length;h+=1){let w=e[h];if(w&&w.offsetTop>=f){p=h;break}}let m=Math.max(0,p-1),g=e[m];return m<p&&g?Ld(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+er;for(let p=0;p<e.length;p+=1){let f=e[p];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,p-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?Ld(c.offsetTop+c.offsetHeight-o+r,i):i}var VL,Nx,Dk=u(()=>{"use strict";"use client";VL=l(V(),1);zn();He();co();Hd();nd();Ia();Xe();nn();wx();Nx=VL.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",p=Mt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=qa(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",w=p.useState(h),b=p.useState("openMethod"),x=w&&b!=="touch",y=St(),R=c?g:m,{mounted:v,transitionStatus:k,setMounted:S}=Ei(x);K(()=>(p.context.scrollArrowsMountedCountRef.current+=1,p.set("hasScrollArrows",!0),()=>{p.context.scrollArrowsMountedCountRef.current=Math.max(0,p.context.scrollArrowsMountedCountRef.current-1),p.context.scrollArrowsMountedCountRef.current===0&&p.set("hasScrollArrows",!1)}),[p]),ko({open:x,ref:R,onComplete(){x||S(!1)}});let I=ve("div",t,{ref:[n,R],state:{direction:s,visible:x,side:f,transitionStatus:k},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(_){if(_.movementX===0&&_.movementY===0||y.isStarted())return;p.set("activeIndex",null);function A(){let E=p.state.listElement??p.context.popupRef.current;if(!E)return;p.set("activeIndex",null),p.context.handleScrollArrowVisibility(E);let O=Od(E.scrollHeight,E.clientHeight),N=Ld(E.scrollTop,O),L=N===(c?0:O),F=p.context.listRef.current;if(N!==E.scrollTop&&(E.scrollTop=N),L){y.clear();return}if(F.length>0){let B=R.current?.offsetHeight||0;E.scrollTop=hie(F,c,N,E.clientHeight,B,O)}y.start(40,A)}y.start(40,A)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:Ro});return v||a?I:null})});var BL,HL,FL,jL=u(()=>{"use strict";"use client";BL=l(V(),1);Dk();HL=l(T(),1),FL=BL.forwardRef(function(t,n){return(0,HL.jsx)(Nx,{...t,ref:n,direction:"down"})})});var zL,UL,WL,$L=u(()=>{"use strict";"use client";zL=l(V(),1);Dk();UL=l(T(),1),WL=zL.forwardRef(function(t,n){return(0,UL.jsx)(Nx,{...t,ref:n,direction:"up"})})});function GL(){let e=Mx.useContext(Vk);if(e===void 0)throw new Error(it(56));return e}var Mx,Vk,Bk=u(()=>{"use strict";"use client";fn();Mx=l(V(),1),Vk=Mx.createContext(void 0)});var zd,qL,YL,KL=u(()=>{"use strict";"use client";zd=l(V(),1);Bk();Xe();qL=l(T(),1),YL=zd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=zd.useState(),c=zd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),p=ve("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,qL.jsx)(Vk.Provider,{value:c,children:p})})});var XL,ZL,JL=u(()=>{"use strict";"use client";XL=l(V(),1);He();Co();Bk();Xe();ZL=XL.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=GL(),c=Pt(s);return K(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),ve("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var QL,eD=u(()=>{"use strict";"use client";F6();QL=H6});var st={};jt(st,{Arrow:()=>LL,Backdrop:()=>uL,Group:()=>YL,GroupLabel:()=>ZL,Icon:()=>iL,Item:()=>CL,ItemIndicator:()=>IL,ItemText:()=>ML,Label:()=>K9,List:()=>SL,Popup:()=>wL,Portal:()=>cL,Positioner:()=>mL,Root:()=>G9,ScrollDownArrow:()=>FL,ScrollUpArrow:()=>WL,Separator:()=>QL,Trigger:()=>Q9,Value:()=>nL});var tD=u(()=>{"use strict";q9();X9();eL();oL();sL();dL();fL();gL();vL();kL();EL();NL();AL();DL();jL();$L();KL();JL();eD()});var nD=u(()=>{"use strict"});var fAe,oD=u(()=>{"use strict";Re();fAe=$e.popupOpen});var gAe,hAe,bAe,xAe,rD=u(()=>{"use strict";Re();gAe=j.open,hAe=j.closed,bAe=j.startingStyle,xAe=j.endingStyle});var wAe,vAe,_Ae,SAe,kAe,iD=u(()=>{"use strict";Re();wAe=j.open,vAe=j.closed,_Ae=j.anchorHidden,SAe=j.side,kAe=j.align});var CAe,EAe,TAe,PAe,IAe,NAe,sD=u(()=>{"use strict";Re();CAe=j.open,EAe=j.closed,TAe=j.startingStyle,PAe=j.endingStyle,IAe=j.side,NAe=j.align});var aD=u(()=>{"use strict"});var AAe,OAe,lD=u(()=>{"use strict";nn();AAe=ze.startingStyle,OAe=ze.endingStyle});var DAe,VAe,BAe,HAe,cD=u(()=>{"use strict";Re();DAe=j.open,VAe=j.closed,BAe=j.side,HAe=j.align});var jAe,zAe,UAe,dD=u(()=>{"use strict";Re();jAe=j.startingStyle,zAe=j.endingStyle,UAe=j.side});var $Ae,GAe,qAe,pD=u(()=>{"use strict";Re();$Ae=j.startingStyle,GAe=j.endingStyle,qAe=j.side});var Yn=u(()=>{"use strict";tD();Nk();nD();oD();rD();Ok();iD();sD();aD();lD();cD();dD();pD();Wa()});var uD=u(()=>{"use strict";Wa()});var fD=u(()=>{"use strict"});var mD=u(()=>{"use strict"});var gD=u(()=>{"use strict"});var hD=u(()=>{"use strict"});var bD=u(()=>{"use strict"});var xD=u(()=>{"use strict"});var yD=u(()=>{"use strict"});var wD=u(()=>{"use strict";mD();gD();hD();bD();xD();fD();yD()});function vD(){let e=Ax.useContext(Hk);if(e===void 0)throw new Error(it(63));return e}var Ax,Hk,Fk=u(()=>{"use strict";"use client";fn();Ax=l(V(),1),Hk=Ax.createContext(void 0)});var _D,SD,jk=u(()=>{"use strict";_D="data-checked",SD="data-unchecked"});var Ox,zk=u(()=>{"use strict";Jo();jk();Ox={...an,checked(e){return e?{[_D]:""}:{[SD]:""}}}});var ac,hf,RD,CD=u(()=>{"use strict";"use client";ac=l(V(),1);oh();Ol();He();Ch();zt();Xe();Co();Ru();Fk();zk();F0();lo();Ub();sf();Hs();Pr();i8();af();At();Ot();Ed();hf=l(T(),1),RD=ac.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:p,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:w=!1,render:b,uncheckedValue:x,value:y,style:R,...v}=t,{clearErrors:k}=Gn(),{state:S,setTouched:C,setDirty:P,validityData:I,setFilled:M,validationMode:_,disabled:A,name:E,validation:O}=Nt(),{labelId:N}=Yt(),L=A||w,F=E??p,B=ac.useRef(null),H=So(B,c,O.inputRef),D=ac.useRef(null),W=Pd(L,D),U=Pt(),X=Ua({id:d}),z=f?void 0:X,[G,J]=Vl({controlled:o,default:!!i,name:"Switch",state:"checked"});za(D,U,G,void 0,!L,p),K(()=>{M(G)},[G,M]),Fi(G,()=>{k(F),P(G!==I.initialValue),O.change(G)});let{getButtonProps:q,buttonRef:ce}=Yo({disabled:L,native:f}),ie=r8(s,N,B,!f,z,v["aria-label"]),ye={id:f?X:U,role:"switch","aria-checked":G,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":ie,onFocus(){W(!0)},onBlur(){let re=B.current;!re||L||(C(!0),W(!1),_==="onBlur"&&O.commit(re.checked))},onClick(re){if(g||L)return;re.preventDefault();let _e=B.current;_e&&rd(_e,re)}},Ce={...O.getValidationProps(L),checked:G,disabled:L,form:a,id:z,name:F,required:h,style:F?Rh:cd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:H,onChange(re){if(re.nativeEvent.defaultPrevented)return;if(g){re.preventDefault();return}let _e=re.currentTarget.checked,de=ke(be.none,re.nativeEvent);m?.(_e,de),!de.isCanceled&&J(_e)},onClick(re){re.stopPropagation()},onFocus(){D.current?.focus()},...y!==void 0?{value:y}:nt},le=ac.useMemo(()=>({...S,checked:G,disabled:L,readOnly:g,required:h}),[S,G,L,g,h]),he=ve("span",t,{state:le,ref:[n,D,ce],props:[ye,v,q,re=>O.getValidationProps(L,re)],stateAttributesMapping:Ox});return(0,hf.jsxs)(Hk.Provider,{value:le,children:[he,!G&&F&&x!==void 0&&(0,hf.jsx)("input",{type:"hidden",form:a,name:F,value:x,disabled:L}),(0,hf.jsx)("input",{...Ce,suppressHydrationWarning:!0})]})})});var ED,TD,PD=u(()=>{"use strict";"use client";ED=l(V(),1);Fk();Xe();zk();TD=ED.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=vD();return ve("span",t,{state:a,ref:n,stateAttributesMapping:Ox,props:s})})});var bf={};jt(bf,{Root:()=>RD,Thumb:()=>TD});var ID=u(()=>{"use strict";CD();PD()});var ND=u(()=>{"use strict"});var Uk=u(()=>{"use strict";ID();jk();ND()});var MD=u(()=>{"use strict"});var AD=u(()=>{"use strict"});var N6e,M6e,OD=u(()=>{"use strict";nn();N6e=ze.startingStyle,M6e=ze.endingStyle});var LD=u(()=>{"use strict"});var DD=u(()=>{"use strict"});var VD=u(()=>{"use strict"});var BD=u(()=>{"use strict"});var HD=u(()=>{"use strict";LD();MD();DD();AD();VD();OD();BD()});var FD=u(()=>{"use strict"});var jD=u(()=>{"use strict"});var L6e,D6e,zD=u(()=>{"use strict";nn();L6e=ze.startingStyle,D6e=ze.endingStyle});var UD=u(()=>{"use strict"});var WD=u(()=>{"use strict"});var $D=u(()=>{"use strict"});var GD=u(()=>{"use strict"});var qD=u(()=>{"use strict"});var YD=u(()=>{"use strict"});var KD=u(()=>{"use strict"});var XD=u(()=>{"use strict"});var B6e,H6e,F6e,ZD=u(()=>{"use strict";Re();B6e=j.anchorHidden,H6e=j.side,F6e=j.align});var z6e,U6e,JD=u(()=>{"use strict";Re();z6e=j.side,U6e=j.align});var QD=u(()=>{"use strict";UD();FD();WD();jD();zD();$D();GD();qD();YD();KD();XD();ZD();JD()});var e3=u(()=>{"use strict"});var t3=u(()=>{"use strict";e3()});var n3=u(()=>{"use strict"});var o3=u(()=>{"use strict";n3()});var r3=u(()=>{"use strict"});var i3=u(()=>{"use strict"});var s3=u(()=>{"use strict"});var a3=u(()=>{"use strict"});var l3=u(()=>{"use strict"});var c3=u(()=>{"use strict"});var d3=u(()=>{"use strict"});var p3=u(()=>{"use strict";r3();i3();s3();a3();l3();c3();d3()});function Or(e){let t=Lx.useContext(Wk);if(t===void 0&&!e)throw new Error(it(72));return t}var Lx,Wk,Ya=u(()=>{"use strict";"use client";fn();Lx=l(V(),1),Wk=Lx.createContext(void 0)});function m3(){let e=new Vi,t=new kd(Object.freeze(g3(void 0,e)),Object.freeze(h3(e)),f3);return Object.assign(t,{setOpen:tt,cancelPendingOpen:tt})}function g3(e,t,n,o=!1){return{...ob(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function h3(e){return{popupRef:u3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var u3,f3,Dx,$k=u(()=>{"use strict";u3=l(V(),1);yd();zt();At();Ot();lS();Tr();f3={...rb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Dx=class extends Er{constructor(t,n,o){let r=new Vi;super(g3(t,r,n,o),h3(r),f3)}setOpen=(t,n)=>{H4(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ke(be.triggerPress,t))}}});function dse({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Zl(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=__(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Ud.useMemo(()=>_t(i.reference,r.reference),[i.reference,r.reference]);return Yh(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??nt}),null}var Ud,xf,b3,x3=u(()=>{"use strict";"use client";Ud=l(V(),1);xd();zt();He();Ya();Zo();At();Tr();Ta();$k();Ot();xf=l(T(),1),b3=qu(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:p,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=Uh((_,A)=>new Dx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},_,A));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let w=h.useState("open"),b=!n&&w,x=h.useState("activeTriggerId"),y=h.useState("mounted"),R=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Gh(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:k}=qh(b,h),S=h.useState("isInstantPhase"),C=h.useState("instantType"),P=h.useState("lastOpenChangeReason"),I=Ud.useRef(null);K(()=>{w&&n&&h.setOpen(!1,ke(be.disabled))},[w,n,h]),K(()=>{k==="ending"&&P===be.none||k!=="ending"&&S?(C!=="delay"&&(I.current=C),h.set("instantType","delay")):I.current!==null&&(h.set("instantType",I.current),I.current=null)},[k,S,P,C,h]),K(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),Ud.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,ke(be.imperativeAction))}),[v,h]);let M=b||y||!n&&s!=="none";return(0,xf.jsxs)(Wk.Provider,{value:h,children:[p&&(0,xf.jsx)(Wh,{handle:p,store:h}),M&&(0,xf.jsx)(dse,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:R}):g]})})});function y3(){return Vx.useContext(Gk)}var Vx,Gk,qk=u(()=>{"use strict";"use client";Vx=l(V(),1),Gk=Vx.createContext(void 0)});function v3(e){let t=mt(e);return Fe(t)?t:null}var Bx,w3,_3,S3=u(()=>{"use strict";"use client";fn();Bx=l(V(),1);It();xd();zn();Aa();Ya();Re();Xe();Tr();Co();qk();Zo();so();kr();At();Ot();lb();Nu();_h();w3="data-base-ui-tooltip-trigger";_3=Zh(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:p=!0,closeDelay:f,id:m,...g}=t,h=Or(!0),b=ib(s)??h;if(!b)throw new Error(it(82));let x=Pt(m),y=b.useState("isTriggerActive",x),R=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),k=Bx.useRef(null),S=f??0,{registerTrigger:C,isMountedByThisTrigger:P}=$h(x,k,b,{payload:a,closeOnClick:p,closeDelay:S}),I=y3(),{activeIdRef:M,delayRef:_,isInstantPhase:A,hasProvider:E}=c_(v,{open:R}),O=_d(v);b.useSyncedValue("isInstantPhase",A);let N=b.useState("disabled"),L=d??N,F=wt(L),B=b.useState("trackCursorAxis"),H=b.useState("disableHoverablePopup"),D=Bx.useRef(!1),W=St(),U=Bx.useRef(void 0);function X(){return E&&M.current!=null?0:c??I??600}function z(le){let he=k.current;if(!he||!le)return!1;let re=Jr(le,`[${w3}]`);return re!==null&&re!==he&&Se(he,re)}function G(le){let he=z(le);return D.current=he,he&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,W.clear()),he}let J=$_(v,{enabled:!L,mouseOnly:!0,move:!1,handleClose:!H&&B!=="both"?K_():null,restMs:X,delay(){return f==null&&E?{close:ei(_.current,"close")}:{close:S}},triggerElementRef:k,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!D.current}}),q=j_(v,{enabled:!L}).reference,ce=le=>{let he=D.current,re=v3(le),_e=G(re),de=k.current,Y=de&&re&&Se(de,re);if(_e&&b.select("open")&&b.select("lastOpenChangeReason")===be.triggerHover){b.setOpen(!1,ke(be.triggerHover,le));return}if(he&&!_e&&Y&&!F.current&&!b.select("open")&&de&&Ko(U.current)){let pe=()=>{!D.current&&!F.current&&!b.select("open")&&b.setOpen(!0,ke(be.triggerHover,le,de))},Q=X();Q===0?(W.clear(),pe()):W.start(Q,pe)}},ie=b.useState("appliedTriggerProps",P||B!=="none");return ve("button",t,{state:{open:R},ref:[n,C,k],props:[J,q,ie,{onMouseOver(le){ce(le.nativeEvent)},onFocus(le){z(v3(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){D.current=!1,W.clear(),U.current=void 0},onPointerEnter(le){U.current=le.pointerType},onPointerDown(le){U.current=le.pointerType,b.set("closeOnClick",p),p&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){p&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:x,[Pu]:L?"":void 0,[w3]:L?void 0:""},g],stateAttributesMapping:ad})})});function k3(){let e=Hx.useContext(Yk);if(e===void 0)throw new Error(it(70));return e}var Hx,Yk,Kk=u(()=>{"use strict";"use client";fn();Hx=l(V(),1),Yk=Hx.createContext(void 0)});var R3,Xk,C3,E3=u(()=>{"use strict";"use client";R3=l(V(),1);Ya();Kk();a9();Xk=l(T(),1),C3=R3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Or().useState("mounted")||o?(0,Xk.jsx)(Yk.Provider,{value:o,children:(0,Xk.jsx)(s9,{ref:n,...r})}):null})});function Wd(){let e=Fx.useContext(Zk);if(e===void 0)throw new Error(it(71));return e}var Fx,Zk,yf=u(()=>{"use strict";"use client";fn();Fx=l(V(),1),Zk=Fx.createContext(void 0)});var jx,T3,P3,I3=u(()=>{"use strict";"use client";jx=l(V(),1);Ya();yf();VS();Kk();Yl();BS();T3=l(T(),1),P3=jx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:p=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:w=!1,collisionAvoidance:b=y4,style:x,...y}=t,R=Or(),v=k3(),k=R.useState("open"),S=R.useState("mounted"),C=R.useState("trackCursorAxis"),P=R.useState("disableHoverablePopup"),I=R.useState("floatingRootContext"),M=R.useState("instantType"),_=R.useState("transitionStatus"),A=R.useState("adaptiveOrigin"),E=qb({anchor:i,positionMethod:s,floatingRootContext:I,mounted:S,side:a,sideOffset:c,align:d,alignOffset:p,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:A}),O=jx.useMemo(()=>({open:k,side:E.side,align:E.align,anchorHidden:E.anchorHidden,instant:C!=="none"?"tracking-cursor":M}),[k,E.side,E.align,E.anchorHidden,C,M]),N=Kb(t,O,{styles:E.positionerStyles,transitionStatus:_,props:y,refs:[n,R.useStateSetter("positionerElement")],hidden:!S,inert:!k||C==="both"||P});return(0,T3.jsx)(Zk.Provider,{value:E,children:N})})});var N3,M3,A3=u(()=>{"use strict";"use client";N3=l(V(),1);Ya();yf();Re();Ia();Xe();Yb();Zo();Tr();M3=N3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Or(),{side:d,align:c}=Wd(),p=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),w=a.useState("disabled"),b=a.useState("closeDelay");ko({open:p,ref:a.context.popupRef,onComplete(){p&&a.context.onOpenChangeComplete?.(!0)}}),W_(h,{enabled:!w,closeDelay:b});let x=a.useStateSetter("popupElement");return ve("div",t,{state:{open:p,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[hd,g,Nd(m),s],stateAttributesMapping:ld})})});var O3,L3,D3=u(()=>{"use strict";"use client";O3=l(V(),1);yf();Re();Xe();Ya();L3=O3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Or(),{arrowRef:d,side:c,align:p,arrowUncentered:f,arrowStyles:m}=Wd(),g=a.useState("open"),h=a.useState("instantType");return ve("div",t,{state:{open:g,side:c,align:p,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Qr})})});var V3,Jk,B3,H3=u(()=>{"use strict";"use client";V3=l(V(),1);Zo();qk();Jk=l(T(),1),B3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=V3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,Jk.jsx)(Gk.Provider,{value:n,children:(0,Jk.jsx)(l_,{delay:i,timeoutMs:r,children:t.children})})}});var F3,j3,z3=u(()=>{"use strict";"use client";F3=l(V(),1);Ya();yf();Xe();Y8();j3=F3.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Or(),c=Wd(),p=d.useState("instantType"),{children:f,state:m}=q8({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:p};return ve("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:G8})})});function U3(){return new wf}var wf,W3=u(()=>{"use strict";$k();jh();wf=class extends gd{constructor(){super(m3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Xt={};jt(Xt,{Arrow:()=>L3,Handle:()=>wf,Popup:()=>M3,Portal:()=>C3,Positioner:()=>P3,Provider:()=>B3,Root:()=>b3,Trigger:()=>_3,Viewport:()=>j3,createHandle:()=>U3});var $3=u(()=>{"use strict";x3();S3();E3();I3();A3();D3();H3();z3();W3()});var G3=u(()=>{"use strict"});var N7e,M7e,A7e,O7e,L7e,q3=u(()=>{"use strict";Re();N7e=j.open,M7e=j.closed,A7e=j.anchorHidden,O7e=j.side,L7e=j.align});var V7e,B7e,H7e,F7e,j7e,z7e,Y3=u(()=>{"use strict";Re();V7e=j.open,B7e=j.closed,H7e=j.startingStyle,F7e=j.endingStyle,j7e=j.side,z7e=j.align});var W7e,$7e,G7e,q7e,K3=u(()=>{"use strict";Re();W7e=j.open,$7e=j.closed,G7e=j.side,q7e=j.align});var X3=u(()=>{"use strict"});var Z3=u(()=>{"use strict"});var ri=u(()=>{"use strict";$3();_h();G3();q3();Y3();K3();X3();Z3()});function Kn(e){return ve(e.defaultTagName??"div",e,e)}var J3=u(()=>{"use strict";Xe()});var Q3=u(()=>{"use strict";J3()});var zi=u(()=>{"use strict";SN();YA();J6();KI();GS();l8();f8();b8();C8();g7();x7();$a();ax();N7();Nr();sO();aO();bx();u7();yO();Ta();vO();AO();zO();GO();o9();b9();k9();I9();Ek();U9();Yn();uD();wD();Uk();HD();QD();t3();o3();p3();ri();Q3();});var tr=bt((zOe,eV)=>{"use strict";eV.exports=window.wp.compose});function eR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xse(document)),e.__wpStyleRuntime}function bse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Qk}]`))if(n.getAttribute(Qk)===t)return!0;return!1}function tV(e,t,n){if(!e.head)return;let o=eR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(bse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Qk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function xse(e){let t=eR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function yse(e,t){let n=eR();n.styles.set(e,t);for(let o of n.documents.keys())tV(o,e,t)}var Qk,tR,nV=u(()=>{"use strict";Qk="data-wp-hash";typeof process>"u",yse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");tR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var oV,nR,oR,rV=u(()=>{"use strict";Me();oV=l(Ne(),1);nV();nR=l(T(),1),oR=(0,oV.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,nR.jsx)("svg",{className:ee(tR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,nR.jsx)("path",{className:tR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var rR=u(()=>{"use strict";rV()});function sR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vse(document)),e.__wpStyleRuntime}function wse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${iR}]`))if(n.getAttribute(iR)===t)return!0;return!1}function iV(e,t,n){if(!e.head)return;let o=sR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(iR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vse(e){let t=sR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)iV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _se(e,t){let n=sR();n.styles.set(e,t);for(let o of n.documents.keys())iV(o,e,t)}var iR,Io,zx=u(()=>{"use strict";iR="data-wp-hash";typeof process>"u",_se("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Io={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function lR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kse(document)),e.__wpStyleRuntime}function Sse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${aR}]`))if(n.getAttribute(aR)===t)return!0;return!1}function sV(e,t,n){if(!e.head)return;let o=lR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Sse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(aR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kse(e){let t=lR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rse(e,t){let n=lR();n.styles.set(e,t);for(let o of n.documents.keys())sV(o,e,t)}var aR,Ka,vf=u(()=>{"use strict";aR="data-wp-hash";typeof process>"u",Rse("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ka={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Cse}from"@wordpress/a11y";var Ux,aV,Wx,lV,cV=u(()=>{"use strict";GS();Me();Ux=l(Ne(),1),aV=l(Pe(),1);rR();zx();Ps();vf();Ti();Wx=l(T(),1),lV=(0,Ux.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,aV.__)("Loading"),children:c,...p},f){let m=ee(mn.button,Un["box-sizing"],Ka["outset-ring--focus-except-active"],n!=="unstyled"&&Io.button,Io[`is-${t}`],Io[`is-${n}`],Io[`is-${o}`],a&&Io["is-loading"],r);return(0,Ux.useEffect)(()=>{a&&d&&Cse(d)},[a,d]),(0,Wx.jsxs)($S,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...p,children:[c,a&&n!=="unstyled"&&(0,Wx.jsx)(oR,{className:Io.spinner})]})})});var ae=bt((s9e,dV)=>{"use strict";dV.exports=window.wp.primitives});var pV,uV,fV,pt,mV=u(()=>{"use strict";pV=l(Ne(),1),uV=l(ae(),1),fV=l(T(),1),pt=(0,pV.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,fV.jsx)(uV.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var Xa=u(()=>{"use strict";mV()});var gV,hV,_f,cR=u(()=>{"use strict";Me();gV=l(Ne(),1);Xa();zx();hV=l(T(),1),_f=(0,gV.forwardRef)(function({className:t,icon:n,...o},r){return(0,hV.jsx)(pt,{ref:r,icon:n,className:ee(Io.icon,t),size:24,...o})})});var Xn,dR=u(()=>{"use strict";cV();cR();_f.displayName="Button.Icon";Xn=Object.assign(lV,{Icon:_f})});var $x,pR,uR,bV=u(()=>{"use strict";$x=l(ae(),1),pR=l(T(),1),uR=(0,pR.jsx)($x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pR.jsx)($x.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Gx,fR,mR,xV=u(()=>{"use strict";Gx=l(ae(),1),fR=l(T(),1),mR=(0,fR.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fR.jsx)(Gx.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var qx,gR,hR,yV=u(()=>{"use strict";qx=l(ae(),1),gR=l(T(),1),hR=(0,gR.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gR.jsx)(qx.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var Yx,bR,Sf,wV=u(()=>{"use strict";Yx=l(ae(),1),bR=l(T(),1),Sf=(0,bR.jsx)(Yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bR.jsx)(Yx.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Kx,xR,Ui,vV=u(()=>{"use strict";Kx=l(ae(),1),xR=l(T(),1),Ui=(0,xR.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(Kx.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Xx,yR,Wi,_V=u(()=>{"use strict";Xx=l(ae(),1),yR=l(T(),1),Wi=(0,yR.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(Xx.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Zx,wR,vR,SV=u(()=>{"use strict";Zx=l(ae(),1),wR=l(T(),1),vR=(0,wR.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(Zx.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var Jx,_R,Lr,kV=u(()=>{"use strict";Jx=l(ae(),1),_R=l(T(),1),Lr=(0,_R.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(Jx.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Qx,SR,kR,RV=u(()=>{"use strict";Qx=l(ae(),1),SR=l(T(),1),kR=(0,SR.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(Qx.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var kf,Rf,Cf,CV=u(()=>{"use strict";kf=l(ae(),1),Rf=l(T(),1),Cf=(0,Rf.jsxs)(kf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Rf.jsx)(kf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Rf.jsx)(kf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ey,RR,CR,EV=u(()=>{"use strict";ey=l(ae(),1),RR=l(T(),1),CR=(0,RR.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RR.jsx)(ey.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ty,ER,Za,TV=u(()=>{"use strict";ty=l(ae(),1),ER=l(T(),1),Za=(0,ER.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(ty.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var ny,TR,PR,PV=u(()=>{"use strict";ny=l(ae(),1),TR=l(T(),1),PR=(0,TR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ny.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Ef,Tf,IR,IV=u(()=>{"use strict";Ef=l(ae(),1),Tf=l(T(),1),IR=(0,Tf.jsxs)(Ef.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Tf.jsx)(Ef.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Tf.jsx)(Ef.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var lc,cc,oy,NV=u(()=>{"use strict";lc=l(ae(),1),cc=l(T(),1),oy=(0,cc.jsxs)(lc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cc.jsx)(lc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,cc.jsx)(lc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,cc.jsx)(lc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,cc.jsx)(lc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var ry,NR,MR,MV=u(()=>{"use strict";ry=l(ae(),1),NR=l(T(),1),MR=(0,NR.jsx)(ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NR.jsx)(ry.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var iy,AR,Ja,AV=u(()=>{"use strict";iy=l(ae(),1),AR=l(T(),1),Ja=(0,AR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(iy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var sy,OR,Pf,OV=u(()=>{"use strict";sy=l(ae(),1),OR=l(T(),1),Pf=(0,OR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(sy.Path,{d:"M7 12L10 15L17 8"})})});var ay,LR,DR,LV=u(()=>{"use strict";ay=l(ae(),1),LR=l(T(),1),DR=(0,LR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(ay.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ly,VR,nr,DV=u(()=>{"use strict";ly=l(ae(),1),VR=l(T(),1),nr=(0,VR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(ly.Path,{d:"M7 11L12 15L17 11"})})});var cy,BR,HR,VV=u(()=>{"use strict";cy=l(ae(),1),BR=l(T(),1),HR=(0,BR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(cy.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var dy,FR,dc,BV=u(()=>{"use strict";dy=l(ae(),1),FR=l(T(),1),dc=(0,FR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FR.jsx)(dy.Path,{d:"M14 6.5L9 12L14 17.5"})})});var py,jR,zR,HV=u(()=>{"use strict";py=l(ae(),1),jR=l(T(),1),zR=(0,jR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(py.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var uy,UR,If,FV=u(()=>{"use strict";uy=l(ae(),1),UR=l(T(),1),If=(0,UR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(uy.Path,{d:"M10 6.5L15 12L10 17.5"})})});var fy,WR,js,jV=u(()=>{"use strict";fy=l(ae(),1),WR=l(T(),1),js=(0,WR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(fy.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var my,$R,GR,zV=u(()=>{"use strict";my=l(ae(),1),$R=l(T(),1),GR=(0,$R.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(my.Path,{d:"M5 19L19 5M19 19L5 5"})})});var gy,qR,YR,UV=u(()=>{"use strict";gy=l(ae(),1),qR=l(T(),1),YR=(0,qR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qR.jsx)(gy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var hy,KR,by,WV=u(()=>{"use strict";hy=l(ae(),1),KR=l(T(),1),by=(0,KR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KR.jsx)(hy.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var $d,Gd,XR,$V=u(()=>{"use strict";$d=l(ae(),1),Gd=l(T(),1),XR=(0,Gd.jsxs)($d.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gd.jsx)($d.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Gd.jsx)($d.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Gd.jsx)($d.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var xy,ZR,zs,GV=u(()=>{"use strict";xy=l(ae(),1),ZR=l(T(),1),zs=(0,ZR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(xy.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var yy,JR,QR,qV=u(()=>{"use strict";yy=l(ae(),1),JR=l(T(),1),QR=(0,JR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(yy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Nf,Mf,Us,YV=u(()=>{"use strict";Nf=l(ae(),1),Mf=l(T(),1),Us=(0,Mf.jsxs)(Nf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Mf.jsx)(Nf.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Mf.jsx)(Nf.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var po,uo,eC,KV=u(()=>{"use strict";po=l(ae(),1),uo=l(T(),1),eC=(0,uo.jsxs)(po.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uo.jsx)(po.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,uo.jsx)(po.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,uo.jsx)(po.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var wy,tC,nC,XV=u(()=>{"use strict";wy=l(ae(),1),tC=l(T(),1),nC=(0,tC.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tC.jsx)(wy.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var vy,oC,_y,ZV=u(()=>{"use strict";vy=l(ae(),1),oC=l(T(),1),_y=(0,oC.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oC.jsx)(vy.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Sy,rC,iC,JV=u(()=>{"use strict";Sy=l(ae(),1),rC=l(T(),1),iC=(0,rC.jsx)(Sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rC.jsx)(Sy.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var ky,sC,$i,QV=u(()=>{"use strict";ky=l(ae(),1),sC=l(T(),1),$i=(0,sC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(ky.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Af,Of,Ry,eB=u(()=>{"use strict";Af=l(ae(),1),Of=l(T(),1),Ry=(0,Of.jsxs)(Af.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Of.jsx)(Af.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Of.jsx)(Af.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Lf,Df,aC,tB=u(()=>{"use strict";Lf=l(ae(),1),Df=l(T(),1),aC=(0,Df.jsxs)(Lf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Df.jsx)(Lf.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Df.jsx)(Lf.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Vf,Bf,lC,nB=u(()=>{"use strict";Vf=l(ae(),1),Bf=l(T(),1),lC=(0,Bf.jsxs)(Vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Bf.jsx)(Vf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Bf.jsx)(Vf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var Cy,cC,dC,oB=u(()=>{"use strict";Cy=l(ae(),1),cC=l(T(),1),dC=(0,cC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cC.jsx)(Cy.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Ey,pC,Ws,rB=u(()=>{"use strict";Ey=l(ae(),1),pC=l(T(),1),Ws=(0,pC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pC.jsx)(Ey.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Ty,uC,qd,iB=u(()=>{"use strict";Ty=l(ae(),1),uC=l(T(),1),qd=(0,uC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uC.jsx)(Ty.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Hf,Ff,fC,sB=u(()=>{"use strict";Hf=l(ae(),1),Ff=l(T(),1),fC=(0,Ff.jsxs)(Hf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ff.jsx)(Hf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Ff.jsx)(Hf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var jf,zf,Uf,aB=u(()=>{"use strict";jf=l(ae(),1),zf=l(T(),1),Uf=(0,zf.jsxs)(jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zf.jsx)(jf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,zf.jsx)(jf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Py,mC,Gi,lB=u(()=>{"use strict";Py=l(ae(),1),mC=l(T(),1),Gi=(0,mC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mC.jsx)(Py.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Iy,gC,$s,cB=u(()=>{"use strict";Iy=l(ae(),1),gC=l(T(),1),$s=(0,gC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gC.jsx)(Iy.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Ny,hC,bC,dB=u(()=>{"use strict";Ny=l(ae(),1),hC=l(T(),1),bC=(0,hC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(Ny.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var My,xC,yC,pB=u(()=>{"use strict";My=l(ae(),1),xC=l(T(),1),yC=(0,xC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xC.jsx)(My.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Ay,wC,vC,uB=u(()=>{"use strict";Ay=l(ae(),1),wC=l(T(),1),vC=(0,wC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wC.jsx)(Ay.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Oy,_C,SC,fB=u(()=>{"use strict";Oy=l(ae(),1),_C=l(T(),1),SC=(0,_C.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_C.jsx)(Oy.Path,{d:"M5 12H19"})})});var Ly,kC,Wf,mB=u(()=>{"use strict";Ly=l(ae(),1),kC=l(T(),1),Wf=(0,kC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kC.jsx)(Ly.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Dy,RC,Vy,gB=u(()=>{"use strict";Dy=l(ae(),1),RC=l(T(),1),Vy=(0,RC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(Dy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var By,CC,EC,hB=u(()=>{"use strict";By=l(ae(),1),CC=l(T(),1),EC=(0,CC.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CC.jsx)(By.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var $f,Gf,Hy,bB=u(()=>{"use strict";$f=l(ae(),1),Gf=l(T(),1),Hy=(0,Gf.jsxs)($f.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gf.jsx)($f.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Gf.jsx)($f.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Fy,TC,PC,xB=u(()=>{"use strict";Fy=l(ae(),1),TC=l(T(),1),PC=(0,TC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TC.jsx)(Fy.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var jy,IC,NC,yB=u(()=>{"use strict";jy=l(ae(),1),IC=l(T(),1),NC=(0,IC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IC.jsx)(jy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Gs,qs,MC,wB=u(()=>{"use strict";Gs=l(ae(),1),qs=l(T(),1),MC=(0,qs.jsxs)(Gs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qs.jsx)(Gs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var zy,AC,Uy,vB=u(()=>{"use strict";zy=l(ae(),1),AC=l(T(),1),Uy=(0,AC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AC.jsx)(zy.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var qf,Yf,Wy,_B=u(()=>{"use strict";qf=l(ae(),1),Yf=l(T(),1),Wy=(0,Yf.jsxs)(qf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yf.jsx)(qf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Yf.jsx)(qf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var $y,OC,Qa,SB=u(()=>{"use strict";$y=l(ae(),1),OC=l(T(),1),Qa=(0,OC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OC.jsx)($y.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Kf,Xf,Zf,kB=u(()=>{"use strict";Kf=l(ae(),1),Xf=l(T(),1),Zf=(0,Xf.jsxs)(Kf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xf.jsx)(Kf.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Xf.jsx)(Kf.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var Jf,Qf,Gy,RB=u(()=>{"use strict";Jf=l(ae(),1),Qf=l(T(),1),Gy=(0,Qf.jsxs)(Jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qf.jsx)(Jf.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Qf.jsx)(Jf.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var em,tm,Yd,CB=u(()=>{"use strict";em=l(ae(),1),tm=l(T(),1),Yd=(0,tm.jsxs)(em.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tm.jsx)(em.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,tm.jsx)(em.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var qy,LC,el,EB=u(()=>{"use strict";qy=l(ae(),1),LC=l(T(),1),el=(0,LC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)(qy.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Yy,DC,VC,TB=u(()=>{"use strict";Yy=l(ae(),1),DC=l(T(),1),VC=(0,DC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DC.jsx)(Yy.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Ky,BC,Kd,PB=u(()=>{"use strict";Ky=l(ae(),1),BC=l(T(),1),Kd=(0,BC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BC.jsx)(Ky.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Xy,HC,Xd,IB=u(()=>{"use strict";Xy=l(ae(),1),HC=l(T(),1),Xd=(0,HC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Xy.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var nm,om,FC,NB=u(()=>{"use strict";nm=l(ae(),1),om=l(T(),1),FC=(0,om.jsxs)(nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,om.jsx)(nm.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,om.jsx)(nm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Zy,jC,pc,MB=u(()=>{"use strict";Zy=l(ae(),1),jC=l(T(),1),pc=(0,jC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(Zy.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Jy,zC,Qy,AB=u(()=>{"use strict";Jy=l(ae(),1),zC=l(T(),1),Qy=(0,zC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zC.jsx)(Jy.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var ew,UC,Zd,OB=u(()=>{"use strict";ew=l(ae(),1),UC=l(T(),1),Zd=(0,UC.jsx)(ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(ew.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var tw,WC,nw,LB=u(()=>{"use strict";tw=l(ae(),1),WC=l(T(),1),nw=(0,WC.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(tw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var ow,$C,GC,DB=u(()=>{"use strict";ow=l(ae(),1),$C=l(T(),1),GC=(0,$C.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$C.jsx)(ow.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var rw,qC,uc,VB=u(()=>{"use strict";rw=l(ae(),1),qC=l(T(),1),uc=(0,qC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qC.jsx)(rw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var Jd,rm,YC,BB=u(()=>{"use strict";Jd=l(ae(),1),rm=l(T(),1),YC=(0,rm.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rm.jsx)(Jd.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,rm.jsx)(Jd.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var iw,KC,or,HB=u(()=>{"use strict";iw=l(ae(),1),KC=l(T(),1),or=(0,KC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(iw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var sw,XC,ZC,FB=u(()=>{"use strict";sw=l(ae(),1),XC=l(T(),1),ZC=(0,XC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(sw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var aw,JC,Qd,jB=u(()=>{"use strict";aw=l(ae(),1),JC=l(T(),1),Qd=(0,JC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(aw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var lw,QC,e5,zB=u(()=>{"use strict";lw=l(ae(),1),QC=l(T(),1),e5=(0,QC.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(lw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var cw,t5,ep,UB=u(()=>{"use strict";cw=l(ae(),1),t5=l(T(),1),ep=(0,t5.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t5.jsx)(cw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var dw,n5,o5,WB=u(()=>{"use strict";dw=l(ae(),1),n5=l(T(),1),o5=(0,n5.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n5.jsx)(dw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var pw,r5,fc,$B=u(()=>{"use strict";pw=l(ae(),1),r5=l(T(),1),fc=(0,r5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(pw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var im,sm,tp,GB=u(()=>{"use strict";im=l(ae(),1),sm=l(T(),1),tp=(0,sm.jsxs)(im.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sm.jsx)(im.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,sm.jsx)(im.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var am,lm,uw,qB=u(()=>{"use strict";am=l(ae(),1),lm=l(T(),1),uw=(0,lm.jsxs)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lm.jsx)(am.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,lm.jsx)(am.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var fw,i5,cm,YB=u(()=>{"use strict";fw=l(ae(),1),i5=l(T(),1),cm=(0,i5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i5.jsx)(fw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var dm,pm,s5,KB=u(()=>{"use strict";dm=l(ae(),1),pm=l(T(),1),s5=(0,pm.jsxs)(dm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pm.jsx)(dm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,pm.jsx)(dm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var um,fm,mw,XB=u(()=>{"use strict";um=l(ae(),1),fm=l(T(),1),mw=(0,fm.jsxs)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fm.jsx)(um.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,fm.jsx)(um.Path,{d:"M15 15L11.75 12.25V8"})]})});var gw,a5,tl,ZB=u(()=>{"use strict";gw=l(ae(),1),a5=l(T(),1),tl=(0,a5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a5.jsx)(gw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var hw,l5,mc,JB=u(()=>{"use strict";hw=l(ae(),1),l5=l(T(),1),mc=(0,l5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l5.jsx)(hw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var mm,gm,c5,QB=u(()=>{"use strict";mm=l(ae(),1),gm=l(T(),1),c5=(0,gm.jsxs)(mm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gm.jsx)(mm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,gm.jsx)(mm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var bw,d5,p5,eH=u(()=>{"use strict";bw=l(ae(),1),d5=l(T(),1),p5=(0,d5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d5.jsx)(bw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var xw,u5,f5,tH=u(()=>{"use strict";xw=l(ae(),1),u5=l(T(),1),f5=(0,u5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u5.jsx)(xw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var np,op,rp,nH=u(()=>{"use strict";np=l(ae(),1),op=l(T(),1),rp=(0,op.jsxs)(np.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,op.jsx)(np.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,op.jsx)(np.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,op.jsx)(np.Path,{d:"M5 19.25H12"})]})});var yw,m5,hm,oH=u(()=>{"use strict";yw=l(ae(),1),m5=l(T(),1),hm=(0,m5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,m5.jsx)(yw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var rH=u(()=>{"use strict";bV();xV();yV();wV();vV();_V();SV();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();VV();BV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eB();tB();nB();oB();rB();iB();sB();aB();lB();cB();dB();pB();uB();fB();mB();gB();hB();bB();xB();yB();wB();vB();_B();SB();kB();RB();CB();EB();TB();PB();IB();NB();MB();AB();OB();LB();DB();VB();BB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eH();tH();nH();oH()});var Ge=u(()=>{"use strict";rH()});function h5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tse(document)),e.__wpStyleRuntime}function Ese(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${g5}]`))if(n.getAttribute(g5)===t)return!0;return!1}function iH(e,t,n){if(!e.head)return;let o=h5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ese(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(g5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tse(e){let t=h5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)iH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Pse(e,t){let n=h5();n.styles.set(e,t);for(let o of n.documents.keys())iH(o,e,t)}var g5,sH,aH=u(()=>{"use strict";g5="data-wp-hash";typeof process>"u",Pse("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");sH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var lH,gc,cH=u(()=>{"use strict";zi();lH=l(Ne(),1);aH();gc=(0,lH.forwardRef)(function({render:t,...n},o){return Kn({render:t,ref:o,props:_t({className:sH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var bm=u(()=>{"use strict";cH()});function dH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,xm.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var xm,vw,ww,pH,uH,fH=u(()=>{"use strict";xm=l(Ne(),1),vw=l(Pe(),1);bm();ww=l(T(),1);pH=(0,xm.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,ww.jsx)(gc,{id:t,"aria-hidden":"true",render:(0,ww.jsx)("span",{ref:o}),children:(0,vw.sprintf)((0,vw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),uH=(0,xm.forwardRef)(function({className:t,shortcut:n},o){return(0,ww.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function mH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=rr.Children.toArray(e),s=(0,rr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,rr.isValidElement)(d)&&d.type===n);if(Ise&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function b5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,rr.useId)(),s=(0,rr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=mH(e,t),p=d?c??i:void 0,f=a.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:w,descriptionValidationToken:b}=t;return{contentChildren:rr.Children.map(e,x=>{if(!(0,rr.isValidElement)(x))return x;if(x.type===h)return x.props.id===p?x:(0,rr.cloneElement)(x,{id:p});if(x.type!==w)return x;let y=f[g++];return!b&&x.props.id===y?x:(0,rr.cloneElement)(x,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:p,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:p)}}}var rr,Ise,gH=u(()=>{"use strict";rr=l(Ne(),1),Ise=!1});var hH=u(()=>{"use strict";gH()});function y5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mse(document)),e.__wpStyleRuntime}function Nse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${x5}]`))if(n.getAttribute(x5)===t)return!0;return!1}function bH(e,t,n){if(!e.head)return;let o=y5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(x5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mse(e){let t=y5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ase(e,t){let n=y5();n.styles.set(e,t);for(let o of n.documents.keys())bH(o,e,t)}var x5,w5,xH=u(()=>{"use strict";x5="data-wp-hash";typeof process>"u",Ase("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');w5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var yH,Ys,wH=u(()=>{"use strict";zi();Me();yH=l(Ne(),1);xH();Ti();Ys=(0,yH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Kn({render:n,defaultTagName:"span",ref:i,props:_t(r,{className:ee(w5.text,mn.heading,mn.p,w5[t],o)})})})});var ip=u(()=>{"use strict";wH()});function sp(e,t,n){return(0,vH.cloneElement)(e??t,{children:n})}var vH,v5=u(()=>{"use strict";vH=l(Ne(),1)});function S5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Lse(document)),e.__wpStyleRuntime}function Ose(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_5}]`))if(n.getAttribute(_5)===t)return!0;return!1}function _H(e,t,n){if(!e.head)return;let o=S5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ose(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Lse(e){let t=S5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_H(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Dse(e,t){let n=S5();n.styles.set(e,t);for(let o of n.documents.keys())_H(o,e,t)}var _5,kt,qi=u(()=>{"use strict";_5="data-wp-hash";typeof process>"u",Dse("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');kt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function SH(e="anchor"){switch(e){case"available":return kt["is-width-available"];case"content":return kt["is-width-content"];case"lg":return kt["is-width-lg"];case"md":return kt["is-width-md"];case"sm":return kt["is-width-sm"];case"anchor":return kt["is-width-anchor"];default:return!1}}var kH=u(()=>{"use strict";qi()});function R5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bse(document)),e.__wpStyleRuntime}function Vse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${k5}]`))if(n.getAttribute(k5)===t)return!0;return!1}function RH(e,t,n){if(!e.head)return;let o=R5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Vse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Bse(e){let t=R5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)RH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Hse(e,t){let n=R5();n.styles.set(e,t);for(let o of n.documents.keys())RH(o,e,t)}var k5,C5,CH=u(()=>{"use strict";k5="data-wp-hash";typeof process>"u",Hse("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");C5={slot:"_9e7887c25dedb459__slot"}});function Fse(){return typeof document>"u"?null:document}function jse(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function E5(e){return e.setAttribute("aria-hidden","false"),e}function zse(e){let t=e.createElement("div");return t.setAttribute(EH,""),C5.slot&&t.classList.add(C5.slot),e.body.appendChild(t),t}function _w(){if(typeof window>"u"||!jse()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Fse();if(!e||!e.body)return;if(Yi&&Yi.ownerDocument===e&&Yi.isConnected)return E5(Yi);let t=e.querySelector(`[${EH}]`);return t instanceof HTMLDivElement?(Yi=E5(t),Yi):(Yi?.isConnected&&Yi.remove(),Yi=E5(zse(e)),Yi)}var EH,Yi,T5=u(()=>{"use strict";CH();EH="data-wp-compat-overlay-slot";Yi=null});var TH,PH=u(()=>{"use strict";TH={align:"start",sideOffset:8,collisionPadding:12}});function Sw({children:e}){return(0,NH.jsx)(sx,{direction:(0,IH.isRTL)()?"rtl":"ltr",children:e})}var IH,NH,P5=u(()=>{"use strict";ax();IH=l(Pe(),1),NH=l(T(),1)});function MH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,ap.useRef)(null),i=e??r,[s,a]=(0,ap.useState)(t??!1),d=o??s;return(0,ap.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,p){n?.(c,p),p.isCanceled||a(c)}}}var ap,AH=u(()=>{"use strict";ap=l(Ne(),1)});var OH,LH,DH,VH=u(()=>{"use strict";ri();OH=l(Ne(),1);T5();LH=l(T(),1),DH=(0,OH.forwardRef)(function({container:t,...n},o){return(0,LH.jsx)(Xt.Portal,{container:t===void 0?_w():t,...n,ref:o})})});function N5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wse(document)),e.__wpStyleRuntime}function Use(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${I5}]`))if(n.getAttribute(I5)===t)return!0;return!1}function BH(e,t,n){if(!e.head)return;let o=N5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Use(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Wse(e){let t=N5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)BH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $se(e,t){let n=N5();n.styles.set(e,t);for(let o of n.documents.keys())BH(o,e,t)}var I5,kw,M5=u(()=>{"use strict";I5="data-wp-hash";typeof process>"u",$se("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');kw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var HH,FH,jH,zH=u(()=>{"use strict";Me();ri();HH=l(Ne(),1);Ps();M5();FH=l(T(),1),jH=(0,HH.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,FH.jsx)(Xt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ee(Un["box-sizing"],kw.positioner,n)})})});var UH,Rw,A5,WH=u(()=>{"use strict";Me();ri();UH=l(Ne(),1);VH();zH();v5();M5();Rw=l(T(),1),A5=(0,UH.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Rw.jsx)(Xt.Popup,{ref:s,className:ee(kw.popup,r),...i,children:o}),d=sp(n,(0,Rw.jsx)(jH,{}),a);return sp(t,(0,Rw.jsx)(DH,{}),d)})});var $H,GH,O5,qH=u(()=>{"use strict";ri();$H=l(Ne(),1),GH=l(T(),1),O5=(0,$H.forwardRef)(function(t,n){return(0,GH.jsx)(Xt.Trigger,{ref:n,...t})})});function D5(e){return(0,L5.jsx)(Sw,{children:(0,L5.jsx)(Xt.Root,{...e})})}var L5,YH=u(()=>{"use strict";ri();P5();L5=l(T(),1)});var KH=u(()=>{"use strict";WH();qH();YH()});function B5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yse(document)),e.__wpStyleRuntime}function qse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${V5}]`))if(n.getAttribute(V5)===t)return!0;return!1}function XH(e,t,n){if(!e.head)return;let o=B5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(qse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(V5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Yse(e){let t=B5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)XH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Kse(e,t){let n=B5();n.styles.set(e,t);for(let o of n.documents.keys())XH(o,e,t)}var V5,hc,ZH=u(()=>{"use strict";V5="data-wp-hash";typeof process>"u",Kse("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');hc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var JH,QH,bc,ym,eF=u(()=>{"use strict";zi();Me();JH=l(Ne(),1),QH=l(Pe(),1);Ps();vf();ZH();Ti();bc=l(T(),1),ym=(0,JH.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let p=r||/^_blank$/i.test(i??"");return Kn({render:s,defaultTagName:"a",ref:c,props:_t(d,{className:ee(mn.a,Un["box-sizing"],Ka["outset-ring--focus-except-active"],n!=="unstyled"&&hc.link,n!=="unstyled"&&p&&hc["link-with-icon"],n!=="unstyled"&&hc[`is-${o}`],n==="unstyled"&&hc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,bc.jsxs)(bc.Fragment,{children:[p&&n!=="unstyled"?(0,bc.jsx)("span",{className:hc["link-contents"],children:t}):t,p&&(0,bc.jsx)("span",{className:hc["link-icon"],role:"img","aria-label":(0,QH.__)("(opens in a new tab)")})]})})})})});var H5=u(()=>{"use strict";eF()});function j5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zse(document)),e.__wpStyleRuntime}function Xse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${F5}]`))if(n.getAttribute(F5)===t)return!0;return!1}function tF(e,t,n){if(!e.head)return;let o=j5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Xse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Zse(e){let t=j5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jse(e,t){let n=j5();n.styles.set(e,t);for(let o of n.documents.keys())tF(o,e,t)}var F5,nF,oF=u(()=>{"use strict";F5="data-wp-hash";typeof process>"u",Jse("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");nF={stack:"_8e8e79c1a2eec43b__stack"}});var rF,Qse,Dr,iF=u(()=>{"use strict";zi();rF=l(Ne(),1);oF();Qse={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Dr=(0,rF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&Qse[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Kn({render:s,ref:d,props:_t(a,{style:c,className:nF.stack})})})});var Cw=u(()=>{"use strict";iF()});function U5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tae(document)),e.__wpStyleRuntime}function eae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${z5}]`))if(n.getAttribute(z5)===t)return!0;return!1}function sF(e,t,n){if(!e.head)return;let o=U5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(eae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function tae(e){let t=U5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function nae(e,t){let n=U5();n.styles.set(e,t);for(let o of n.documents.keys())sF(o,e,t)}var z5,W5,aF=u(()=>{"use strict";z5="data-wp-hash";typeof process>"u",nae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");W5={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var lF,Vr,at,cF=u(()=>{"use strict";Me();lF=l(Ne(),1);dR();Xa();KH();fH();aF();Vr=l(T(),1),at=(0,lF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":p,"aria-keyshortcuts":f,...m},g){let h=ee(W5["icon-button"],n),{descriptionId:w,targetProps:b}=dH({"aria-describedby":p,"aria-keyshortcuts":f,shortcut:d});return(0,Vr.jsxs)(D5,{children:[(0,Vr.jsxs)(O5,{ref:g,...b,disabled:r&&!i,render:(0,Vr.jsx)(Xn,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Vr.jsx)(pt,{icon:s,size:24,className:W5.icon}),d&&w&&(0,Vr.jsx)(pH,{descriptionId:w,shortcut:d})]}),(0,Vr.jsxs)(A5,{positioner:c,children:[t,d&&(0,Vr.jsxs)(Vr.Fragment,{children:[" ",(0,Vr.jsx)(uH,{shortcut:d})]})]})]})})});var $5=u(()=>{"use strict";cF()});function q5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rae(document)),e.__wpStyleRuntime}function oae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${G5}]`))if(n.getAttribute(G5)===t)return!0;return!1}function dF(e,t,n){if(!e.head)return;let o=q5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(oae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function rae(e){let t=q5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)dF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function iae(e,t){let n=q5();n.styles.set(e,t);for(let o of n.documents.keys())dF(o,e,t)}var G5,pF,uF=u(()=>{"use strict";G5="data-wp-hash";typeof process>"u",iae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");pF={"button-link":"_536f317cc24e88ad__button-link"}});var fF,mF,gF,hF=u(()=>{"use strict";Me();fF=l(Ne(),1);H5();zx();uF();mF=l(T(),1),gF=(0,fF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,mF.jsx)(ym,{ref:a,variant:"unstyled",className:ee(pF["button-link"],n!=="unstyled"&&Io.button,Io[`is-${t}`],Io[`is-${n}`],Io[`is-${o}`],r),...s,children:i})})});var bF,xF,Y5,yF=u(()=>{"use strict";bF=l(Ne(),1);cR();xF=l(T(),1),Y5=(0,bF.forwardRef)(function(t,n){return(0,xF.jsx)(_f,{ref:n,...t})})});var PBe,wF=u(()=>{"use strict";hF();yF();Y5.displayName="ButtonLink.Icon";PBe=Object.assign(gF,{Icon:Y5})});function X5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&aae(document)),e.__wpStyleRuntime}function sae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${K5}]`))if(n.getAttribute(K5)===t)return!0;return!1}function vF(e,t,n){if(!e.head)return;let o=X5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(sae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function aae(e){let t=X5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function lae(e,t){let n=X5();n.styles.set(e,t);for(let o of n.documents.keys())vF(o,e,t)}var K5,lp,_F=u(()=>{"use strict";K5="data-wp-hash";typeof process>"u",lae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');lp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var SF,xc,Z5,kF=u(()=>{"use strict";Me();SF=l(Ne(),1);Ge();_F();ip();Xa();Ti();xc=l(T(),1),Z5=(0,SF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,xc.jsxs)(Ys,{ref:a,className:ee(lp.badge,lp[`is-${t}-intent`],n),...s,render:r?(0,xc.jsx)(r.popover.Trigger,{className:ee(lp["infotip-trigger"],mn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,xc.jsx)("span",{className:lp.label,children:o}),r&&(0,xc.jsx)(pt,{icon:Uf,size:16,"aria-hidden":"true",className:lp["infotip-icon"]})]});return r?(0,xc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var RF=u(()=>{"use strict";kF()});var CF=u(()=>{"use strict"});function Q5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dae(document)),e.__wpStyleRuntime}function cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${J5}]`))if(n.getAttribute(J5)===t)return!0;return!1}function EF(e,t,n){if(!e.head)return;let o=Q5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(J5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dae(e){let t=Q5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)EF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pae(e,t){let n=Q5();n.styles.set(e,t);for(let o of n.documents.keys())EF(o,e,t)}var J5,eE,TF=u(()=>{"use strict";J5="data-wp-hash";typeof process>"u",pae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");eE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function nE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fae(document)),e.__wpStyleRuntime}function uae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tE}]`))if(n.getAttribute(tE)===t)return!0;return!1}function PF(e,t,n){if(!e.head)return;let o=nE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fae(e){let t=nE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)PF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mae(e,t){let n=nE();n.styles.set(e,t);for(let o of n.documents.keys())PF(o,e,t)}var tE,Ki,oE=u(()=>{"use strict";tE="data-wp-hash";typeof process>"u",mae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Ki={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var wm,vm,IF,NF=u(()=>{"use strict";Me();wm=l(Ne(),1);Ti();Ps();oE();vm=l(T(),1),IF=(0,wm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,vm.jsxs)("div",{ref:c,className:ee(mn.div,Un["box-sizing"],Ki["input-layout"],Ki[`is-size-${r}`],o&&Ki["is-disabled"],i&&Ki["is-borderless"],t),...d,children:[wm.Children.count(s)>0&&(0,vm.jsx)("div",{className:Ki["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,wm.Children.count(a)>0&&(0,vm.jsx)("div",{className:Ki["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var MF,AF,rE,OF=u(()=>{"use strict";Me();MF=l(Ne(),1);oE();AF=l(T(),1),rE=(0,MF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,AF.jsx)("div",{ref:r,className:ee(Ki["input-layout-slot"],Ki[`is-padding-${t}`],n),...o})});rE.displayName="InputLayout.Slot"});var ii,cp=u(()=>{"use strict";NF();OF();ii=Object.assign(IF,{Slot:rE})});function LF(e){return e==null?"":String(e)}function DF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,dp.useRef)(null),[c,p]=(0,dp.useState)(()=>LF(o));(0,dp.useEffect)(()=>{let g=d.current;if(!a||!g)return;p(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>p(g.value))},{ownerDocument:w}=g;return w.addEventListener("reset",h),()=>w.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&p(g),i?.(g,h)},m=a?c:LF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var dp,VF=u(()=>{"use strict";dp=l(Ne(),1)});var BF,HF,iE,nl,FF=u(()=>{"use strict";bx();Me();BF=l(tr(),1),HF=l(Ne(),1);Ti();vf();TF();cp();VF();iE=l(T(),1),nl=(0,HF.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:p,...f}=DF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,BF.useMergeRefs)([c,p]);return(0,iE.jsx)(ii,{className:ee(eE.layout,Ka["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,iE.jsx)(uf,{ref:m,className:ee(mn.input,eE.input),...f,...d})})})});var Ew=u(()=>{"use strict";FF()});function aE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hae(document)),e.__wpStyleRuntime}function gae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sE}]`))if(n.getAttribute(sE)===t)return!0;return!1}function jF(e,t,n){if(!e.head)return;let o=aE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hae(e){let t=aE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)jF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bae(e,t){let n=aE();n.styles.set(e,t);for(let o of n.documents.keys())jF(o,e,t)}var sE,zF,UF=u(()=>{"use strict";sE="data-wp-hash";typeof process>"u",bae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");zF={"search-icon":"c77daded24059704__search-icon"}});function cE(){return(0,lE.jsx)(ii.Slot,{padding:"minimal",children:(0,lE.jsx)(pt,{icon:uc,className:zF["search-icon"]})})}var lE,WF=u(()=>{"use strict";Ge();Xa();cp();UF();lE=l(T(),1)});var $F=u(()=>{"use strict";WF()});function pE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yae(document)),e.__wpStyleRuntime}function xae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dE}]`))if(n.getAttribute(dE)===t)return!0;return!1}function GF(e,t,n){if(!e.head)return;let o=pE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yae(e){let t=pE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)GF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wae(e,t){let n=pE();n.styles.set(e,t);for(let o of n.documents.keys())GF(o,e,t)}var dE,yc,qF=u(()=>{"use strict";dE="data-wp-hash";typeof process>"u",wae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");yc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var YF,uE,vae,KF,XF=u(()=>{"use strict";Me();Nr();YF=l(Ne(),1);Ps();Cw();uE=l(T(),1),vae=e=>(0,uE.jsx)(Dr,{...e,direction:"column",gap:"sm"}),KF=(0,YF.forwardRef)(function({className:t,render:n=vae,...o},r){return(0,uE.jsx)(Kt.Root,{ref:r,className:ee(Un["box-sizing"],t),render:n,...o})})});var ZF,JF,QF,ej=u(()=>{"use strict";Nr();ZF=l(Ne(),1),JF=l(T(),1),QF=(0,ZF.forwardRef)(function(t,n){return(0,JF.jsx)(Kt.Item,{ref:n,...t})})});function mE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sae(document)),e.__wpStyleRuntime}function _ae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fE}]`))if(n.getAttribute(fE)===t)return!0;return!1}function tj(e,t,n){if(!e.head)return;let o=mE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_ae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sae(e){let t=mE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function kae(e,t){let n=mE();n.styles.set(e,t);for(let o of n.documents.keys())tj(o,e,t)}var fE,Xi,_m=u(()=>{"use strict";fE="data-wp-hash";typeof process>"u",kae("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');Xi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var nj,gE,oj,rj=u(()=>{"use strict";Me();Nr();nj=l(Ne(),1);_m();bm();gE=l(T(),1),oj=(0,nj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,gE.jsx)(Kt.Label,{ref:i,className:ee(Xi.label,o&&Xi[`is-${o}`],t),...r});return n?(0,gE.jsx)(gc,{render:s}):s})});var ij,sj,aj,lj=u(()=>{"use strict";Me();Nr();ij=l(Ne(),1);Ti();_m();sj=l(T(),1),aj=(0,ij.forwardRef)(function({className:t,...n},o){return(0,sj.jsx)(Kt.Description,{ref:o,className:ee(mn.p,Xi.description,t),...n})})});var cj,dj,ol,pj,uj=u(()=>{"use strict";Me();Nr();cj=l(Ne(),1),dj=l(Pe(),1);_m();bm();ol=l(T(),1),pj=(0,cj.forwardRef)(function({className:t,...n},o){return(0,ol.jsxs)(ol.Fragment,{children:[(0,ol.jsx)(gc,{render:(0,ol.jsx)(Kt.Description,{}),children:(0,dj.__)("More details follow the field.")}),(0,ol.jsx)("div",{ref:o,className:ee(Xi.description,t),...n})]})})});var fj,mj,gj,hj=u(()=>{"use strict";Nr();fj=l(Ne(),1),mj=l(T(),1),gj=(0,fj.forwardRef)(function(t,n){return(0,mj.jsx)(Kt.Control,{ref:n,...t})})});var bj,hE,xj=u(()=>{"use strict";zi();Me();bj=l(Ne(),1);_m();hE=(0,bj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Kn({defaultTagName:"span",render:n,ref:i,props:_t(r,{className:ee(Xi.label,o&&Xi[`is-${o}`],t)})})});hE.displayName="Field.VisualLabel"});var Zt={};jt(Zt,{Control:()=>gj,Description:()=>aj,Details:()=>pj,Item:()=>QF,Label:()=>oj,Root:()=>KF,VisualLabel:()=>hE});var yj=u(()=>{"use strict";XF();ej();rj();lj();uj();hj();xj()});var wj,vj,Sm,bE=u(()=>{"use strict";Yn();Me();wj=l(Ne(),1);qi();vj=l(T(),1),Sm=(0,wj.forwardRef)(function({className:t,children:n,...o},r){return(0,vj.jsx)(st.Group,{className:ee(kt.group,t),ref:r,...o,children:n})})});var _j,xE,km,yE=u(()=>{"use strict";Yn();Me();_j=l(Ne(),1);ip();qi();xE=l(T(),1),km=(0,_j.forwardRef)(function({className:t,children:n,...o},r){return(0,xE.jsx)(Ys,{variant:"heading-sm",className:ee(kt["group-label"],t),render:(0,xE.jsx)(st.GroupLabel,{ref:r,...o}),children:n})})});var Sj,kj,Rj,wc,Tw=u(()=>{"use strict";Me();Sj=l(Ne(),1);ip();qi();kj=l(T(),1),Rj=Symbol(),wc=(0,Sj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,kj.jsx)(Ys,{ref:n,variant:"body-sm",className:ee(kt["item-description"],o),...i})})});var Cj,wE,vc,Pw=u(()=>{"use strict";Yn();Me();Cj=l(Ne(),1);ip();qi();wE=l(T(),1),vc=(0,Cj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,wE.jsx)(Ys,{ref:i,variant:"body-md",render:(0,wE.jsx)(st.ItemText,{render:o}),className:ee(kt["item-label"],n),...r,children:t})})});var Ej,pp,Rae,Tj,Pj=u(()=>{"use strict";Yn();Me();Ej=l(Ne(),1);Ge();hH();Ti();qi();Ps();Xa();Tw();Pw();pp=l(T(),1),Rae={Label:vc,Description:wc,descriptionValidationToken:Rj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Tj=(0,Ej.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:p,itemAriaProps:f}=b5(r,Rae,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,pp.jsxs)(st.Item,{className:ee(mn.div,Un["box-sizing"],kt.item,o==="small"&&kt["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,pp.jsx)("span",{className:kt["item-icon"],children:(0,pp.jsx)(pt,{icon:Pf,className:kt["item-indicator-icon"],size:20})}),(0,pp.jsx)("div",{className:kt["item-text"],children:p})]})})});var Ij,Nj,Iw,vE=u(()=>{"use strict";Yn();Ij=l(Ne(),1);T5();Nj=l(T(),1),Iw=(0,Ij.forwardRef)(function({container:t,...n},o){return(0,Nj.jsx)(st.Portal,{container:t===void 0?_w():t,...n,ref:o})})});function SE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Eae(document)),e.__wpStyleRuntime}function Cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_E}]`))if(n.getAttribute(_E)===t)return!0;return!1}function Mj(e,t,n){if(!e.head)return;let o=SE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_E,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Eae(e){let t=SE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Mj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tae(e,t){let n=SE();n.styles.set(e,t);for(let o of n.documents.keys())Mj(o,e,t)}var _E,Nw,kE=u(()=>{"use strict";_E="data-wp-hash";typeof process>"u",Tae("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Nw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Aj,Oj,Mw,RE=u(()=>{"use strict";Me();Yn();Aj=l(Ne(),1);Ps();qi();kE();PH();Oj=l(T(),1),Mw=(0,Aj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Oj.jsx)(st.Positioner,{...TH,...o,alignItemWithTrigger:n,ref:r,className:ee(Un["box-sizing"],Nw.positioner,n&&kt["is-align-item-with-trigger"],t)})})});var Lj,Rm,Dj,Vj=u(()=>{"use strict";Yn();Me();Lj=l(Ne(),1);vE();RE();v5();qi();kH();kE();Rm=l(T(),1),Dj=(0,Lj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Rm.jsx)(st.Popup,{ref:a,className:ee(kt.popup,SH(r),t),...s,children:(0,Rm.jsx)(st.List,{className:ee(kt["list-chrome"],kt["list-scroller"],Nw.list),children:i})}),c=sp(o,(0,Rm.jsx)(Mw,{}),d);return sp(n,(0,Rm.jsx)(Iw,{}),c)})});function Bj(e){let t=MH(e);return(0,CE.jsx)(Sw,{children:(0,CE.jsx)(st.Root,{...e,...t})})}var CE,Hj=u(()=>{"use strict";Yn();P5();AH();CE=l(T(),1)});var Fj,jj,Aw,EE=u(()=>{"use strict";Yn();Me();Fj=l(Ne(),1);qi();jj=l(T(),1),Aw=(0,Fj.forwardRef)(function({className:t,orientation:n,...o},r){return(0,jj.jsx)(st.Separator,{ref:r,className:ee(kt.separator,t),...o})})});var zj,Uj,up,Wj,$j=u(()=>{"use strict";Yn();Me();zj=l(Ne(),1);Ge();Uj=l(Pe(),1);vf();qF();cp();Xa();up=l(T(),1),Wj=(0,zj.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,Uj.__)("Select"),...s},a){return(0,up.jsx)(ii,{className:ee(Ka["outset-ring--focus-within-except-active"],yc["trigger-wrapper"],o==="minimal"&&yc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,up.jsxs)(st.Trigger,{...s,className:ee(yc.trigger,o==="minimal"&&yc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,up.jsx)(st.Value,{placeholder:i,className:yc["trigger-value"],children:r}),(0,up.jsx)(pt,{className:yc["trigger-caret"],icon:nr,size:18})]})})})});var si={};jt(si,{Group:()=>Sm,GroupLabel:()=>km,Item:()=>Tj,ItemDescription:()=>wc,ItemLabel:()=>vc,Popup:()=>Dj,Portal:()=>Iw,Positioner:()=>Mw,Root:()=>Bj,Separator:()=>Aw,Trigger:()=>Wj});var Gj=u(()=>{"use strict";bE();yE();Pj();Tw();Pw();Vj();vE();RE();Hj();EE();$j()});function PE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iae(document)),e.__wpStyleRuntime}function Pae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${TE}]`))if(n.getAttribute(TE)===t)return!0;return!1}function qj(e,t,n){if(!e.head)return;let o=PE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(TE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Iae(e){let t=PE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)qj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nae(e,t){let n=PE();n.styles.set(e,t);for(let o of n.documents.keys())qj(o,e,t)}var TE,IE,Yj=u(()=>{"use strict";TE="data-wp-hash";typeof process>"u",Nae("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");IE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Mae(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Lw,fp,Ow,Cm,Dw,Kj=u(()=>{"use strict";Me();Lw=l(tr(),1),fp=l(Ne(),1),Ow=l(Pe(),1);Ge();$5();Ew();cp();$F();Yj();Cm=l(T(),1);Dw=(0,fp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Ow.__)("Search"),autoComplete:r="off",...i},s){let a=(0,fp.useRef)(null),d=(0,Lw.useMergeRefs)([a,s]),[c,p]=(0,fp.useState)(!1);(0,Lw.useIsomorphicLayoutEffect)(()=>{p(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),Mae(m))};return(0,Cm.jsx)(nl,{ref:d,type:"search",className:ee(IE["search-input"],t),"aria-label":n??(c?void 0:(0,Ow.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Cm.jsx)(cE,{}),suffix:(0,Cm.jsx)(ii.Slot,{padding:"minimal",className:IE["clear-slot"],children:(0,Cm.jsx)(at,{icon:js,label:(0,Ow.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var Xj=u(()=>{"use strict";Kj()});function ME(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Oae(document)),e.__wpStyleRuntime}function Aae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${NE}]`))if(n.getAttribute(NE)===t)return!0;return!1}function Zj(e,t,n){if(!e.head)return;let o=ME(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Aae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(NE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Oae(e){let t=ME();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Zj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Lae(e,t){let n=ME();n.styles.set(e,t);for(let o of n.documents.keys())Zj(o,e,t)}var NE,rl,Jj=u(()=>{"use strict";NE="data-wp-hash";typeof process>"u",Lae("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');rl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var Qj,_c,Ks,Dae,Vae,Vw,ez=u(()=>{"use strict";Uk();Me();Qj=l(Ne(),1),_c=l(ae(),1);Ps();Jj();Ks=l(T(),1),Dae=(0,Ks.jsx)(_c.SVG,{className:ee(rl.label,rl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Ks.jsx)(_c.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Vae=(0,Ks.jsx)(_c.SVG,{className:ee(rl.label,rl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Ks.jsx)(_c.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Vw=(0,Qj.forwardRef)(function({className:t,...n},o){return(0,Ks.jsxs)(bf.Root,{ref:o,className:ee(Un["box-sizing"],rl.root,t),...n,children:[(0,Ks.jsxs)("span",{className:rl.labels,children:[Dae,Vae]}),(0,Ks.jsx)(bf.Thumb,{className:rl.thumb})]})})});var tz=u(()=>{"use strict";ez()});function OE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hae(document)),e.__wpStyleRuntime}function Bae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${AE}]`))if(n.getAttribute(AE)===t)return!0;return!1}function nz(e,t,n){if(!e.head)return;let o=OE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(AE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hae(e){let t=OE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fae(e,t){let n=OE();n.styles.set(e,t);for(let o of n.documents.keys())nz(o,e,t)}var AE,LE,oz=u(()=>{"use strict";AE="data-wp-hash";typeof process>"u",Fae("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");LE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var VE,DE,jae,Bw,rz=u(()=>{"use strict";zi();Me();VE=l(Ne(),1);oz();Ew();Ti();DE=l(T(),1),jae=(0,VE.forwardRef)(function({render:t,...n},o){return Kn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Bw=(0,VE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,DE.jsx)(nl,{ref:p,className:ee(LE.wrapper,t),style:a,render:(0,DE.jsx)(jae,{className:ee(mn.textarea,LE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var iz=u(()=>{"use strict";rz()});var il=u(()=>{"use strict";yj();Ew();cp();Gj();Xj();tz();iz()});var sz=u(()=>{"use strict"});function HE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uae(document)),e.__wpStyleRuntime}function zae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${BE}]`))if(n.getAttribute(BE)===t)return!0;return!1}function az(e,t,n){if(!e.head)return;let o=HE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(zae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Uae(e){let t=HE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)az(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Wae(e,t){let n=HE();n.styles.set(e,t);for(let o of n.documents.keys())az(o,e,t)}var BE,lz,cz=u(()=>{"use strict";BE="data-wp-hash";typeof process>"u",Wae("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");lz={root:"df5861c8fb684609__root"}});var dz,Sc,Em,pz=u(()=>{"use strict";Me();dz=l(Ne(),1);il();cz();Sc=l(T(),1),Em=(0,dz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Sc.jsxs)(Zt.Root,{className:ee(lz.root,t),children:[(0,Sc.jsx)(Zt.Label,{hideFromVision:i,children:n}),(0,Sc.jsx)(nl,{ref:a,...s}),o&&(0,Sc.jsx)(Zt.Description,{children:o}),r&&(0,Sc.jsx)(Zt.Details,{children:r})]})})});var uz=u(()=>{"use strict";pz()});var fz=u(()=>{"use strict"});var mz,gz,Tm,FE=u(()=>{"use strict";mz=l(Ne(),1);il();gz=l(T(),1),Tm=(0,mz.forwardRef)(function(t,n){return(0,gz.jsx)(si.Item,{ref:n,...t})})});var hz,bz,Pm,jE=u(()=>{"use strict";hz=l(Ne(),1);il();bz=l(T(),1),Pm=(0,hz.forwardRef)(function(t,n){return(0,bz.jsx)(si.Trigger,{ref:n,...t})})});var xz,Br,$ae,yz,wz=u(()=>{"use strict";zi();xz=l(Ne(),1);il();FE();jE();Br=l(T(),1),$ae=(0,Br.jsx)(Pm,{}),yz=(0,xz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:p="default",trigger:f,...m},g){let h=Kn({render:f??$ae,ref:g,props:{placeholder:d,size:p}});return(0,Br.jsxs)(Zt.Root,{className:t,children:[(0,Br.jsx)(Zt.Label,{hideFromVision:a,children:r}),(0,Br.jsxs)(si.Root,{items:o,...m,children:[h,(0,Br.jsx)(si.Popup,{width:c,children:n!==void 0?n:o?.map(w=>(0,Br.jsxs)(Tm,{value:w,label:w.label,disabled:w.disabled,children:[(0,Br.jsx)(si.ItemLabel,{children:w.label}),w.description?(0,Br.jsx)(si.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,Br.jsx)(Zt.Description,{children:i}),s&&(0,Br.jsx)(Zt.Details,{children:s})]})})});var vz,_z=u(()=>{"use strict";wz();bE();yE();Tw();Pw();EE();FE();jE();Pm.displayName="SelectControl.Trigger";Sm.displayName="SelectControl.Group";km.displayName="SelectControl.GroupLabel";Tm.displayName="SelectControl.Item";vc.displayName="SelectControl.ItemLabel";wc.displayName="SelectControl.ItemDescription";vz=Object.assign(yz,{Trigger:Pm,Group:Sm,GroupLabel:km,Item:Tm,ItemLabel:vc,ItemDescription:wc,Separator:Aw})});function UE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qae(document)),e.__wpStyleRuntime}function Gae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${zE}]`))if(n.getAttribute(zE)===t)return!0;return!1}function Sz(e,t,n){if(!e.head)return;let o=UE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Gae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(zE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function qae(e){let t=UE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Sz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Yae(e,t){let n=UE();n.styles.set(e,t);for(let o of n.documents.keys())Sz(o,e,t)}var zE,Im,kz=u(()=>{"use strict";zE="data-wp-hash";typeof process>"u",Yae("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Im={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Hw,Hr,Kae,Xae,WE,Rz=u(()=>{"use strict";Me();Hw=l(Ne(),1);il();Cw();kz();Hr=l(T(),1),Kae=(0,Hr.jsx)(Dr,{gap:"sm",align:"start"}),Xae=({isStack:e,...t})=>e?(0,Hr.jsx)(Dr,{direction:"column",gap:"xs",...t}):(0,Hr.jsx)(Hw.Fragment,{...t}),WE=(0,Hw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,Hr.jsxs)(Zt.Root,{name:s,className:ee(Im.root,i),render:Kae,children:[(0,Hr.jsx)("div",{className:Im["switch-wrapper"],children:(0,Hr.jsx)(Vw,{ref:d,className:Im.switch,...a})}),(0,Hr.jsxs)(Xae,{isStack:c,children:[(0,Hr.jsx)(Zt.Label,{variant:"plain",hideFromVision:r,className:Im.label,children:t}),n&&(0,Hr.jsx)(Zt.Description,{children:n}),o&&(0,Hr.jsx)(Zt.Details,{children:o})]})]})})});var Cz=u(()=>{"use strict";Rz()});var Ez,kc,$E,Tz=u(()=>{"use strict";Ez=l(Ne(),1);il();kc=l(T(),1),$E=(0,Ez.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,kc.jsxs)(Zt.Root,{className:t,children:[(0,kc.jsx)(Zt.Label,{hideFromVision:i,children:n}),(0,kc.jsx)(Bw,{ref:a,...s}),o&&(0,kc.jsx)(Zt.Description,{children:o}),r&&(0,kc.jsx)(Zt.Details,{children:r})]})})});var Pz=u(()=>{"use strict";Tz()});var Iz=u(()=>{"use strict"});var Nz=u(()=>{"use strict"});var Mz=u(()=>{"use strict";Iz();Nz()});var Az=u(()=>{"use strict";il();sz();uz();fz();_z();Cz();Pz();Mz()});var Oz=u(()=>{"use strict"});var Gt=u(()=>{"use strict";RF();dR();wF();CF();Az();Xa();$5();H5();Oz();rR();Cw();ip();bm()});var rt=bt((yUe,Lz)=>{"use strict";Lz.exports=window.wp.components});var Fw=bt((wUe,Dz)=>{"use strict";Dz.exports=window.wp.commands});var fo=bt((vUe,Vz)=>{"use strict";Vz.exports=window.wp.notices});var GE=bt((_Ue,Bz)=>{"use strict";Bz.exports=window.wp.plugins});var Hz,mp,jw=u(()=>{"use strict";Hz=l(V(),1),mp=(0,Hz.createContext)({})});function jz({title:e,...t}){let n=(0,Fz.useMemo)(()=>({title:e}),[e]);return(0,qE.jsx)(qn.Root,{...t,children:(0,qE.jsx)(mp.Provider,{value:n,children:t.children})})}var Fz,qE,zz=u(()=>{"use strict";$a();Fz=l(V(),1);jw();qE=l(T(),1)});var Uz,$z,Wz,Gz=u(()=>{"use strict";Uz=l(V(),1);$a();$z=l(T(),1),Wz=(0,Uz.forwardRef)(function(t,n){return(0,$z.jsx)(qn.Trigger,{ref:n,...t})})});var Zi,Nm=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .LFBHiG-backdrop {
    z-index: var(--wp-ui-dialog-z-index, initial);
    background-color: #00000059;
    position: fixed;
    inset: 0;

    &[data-starting-style], &[data-ending-style] {
      opacity: 0;
    }

    &[data-open] {
      opacity: 1;
    }

    @media not (prefers-reduced-motion) {
      transition: opacity .2s ease-out;
    }
  }

  .LFBHiG-popup {
    z-index: var(--wp-ui-dialog-z-index, initial);
    min-width: 384px;
    max-width: 90vw;
    max-height: 90vh;
    padding: calc(8 * var(--wpds-dimension-gap-xs));
    background-color: var(--wpds-color-background-surface-neutral-strong);
    border-radius: var(--wpds-border-radius-lg);
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-md);
    line-height: var(--wpds-typography-line-height-md);
    color: var(--wpds-color-foreground-content-neutral);
    position: fixed;
    top: 50%;
    left: 50%;
    overflow: auto;
    transform: translate(-50%, -50%);

    &[data-starting-style], &[data-ending-style] {
      opacity: 0;
      transform: translate(-50%, -50%) scale(.9);
    }

    @media not (prefers-reduced-motion) {
      transition: opacity .2s cubic-bezier(1, 0, .2, 1), transform .2s cubic-bezier(1, 0, .2, 1);

      &[data-open] {
        transition: opacity .2s cubic-bezier(.29, 0, 0, 1), transform .2s cubic-bezier(.29, 0, 0, 1);
      }
    }

    &.LFBHiG-is-small {
      width: clamp(384px, 90vw, 384px);
    }

    &.LFBHiG-is-medium {
      width: clamp(384px, 90vw, 512px);
    }

    &.LFBHiG-is-large {
      width: clamp(384px, 90vw, 840px);
    }
  }

  .LFBHiG-header {
    margin-bottom: calc(4 * var(--wpds-dimension-gap-xs));
    justify-content: space-between;
    align-items: center;
    display: flex;
  }

  .LFBHiG-heading {
    font-size: var(--wpds-typography-font-size-xl);
    font-weight: 590;
    line-height: var(--wpds-typography-line-height-xl);
    color: var(--wpds-color-foreground-content-neutral);
    margin: 0;
  }

  .LFBHiG-footer {
    justify-content: flex-end;
    align-items: center;
    gap: calc(2 * var(--wpds-dimension-gap-xs));
    margin: calc(4 * var(--wpds-dimension-gap-xs)) 0 0 0;
    padding-top: calc(4 * var(--wpds-dimension-gap-xs));
    display: flex;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Zi={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var zw,Mm,qz,Yz=u(()=>{"use strict";zw=l(V(),1);Me();$a();Nm();jw();Mm=l(T(),1),qz=(0,zw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,zw.useContext)(mp);return(0,Mm.jsxs)(qn.Portal,{children:[(0,Mm.jsx)(qn.Backdrop,{className:Zi.backdrop}),(0,Mm.jsx)(qn.Popup,{ref:i,className:ee(Zi.popup,t,n&&Zi[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var Kz,Zz,Xz,Jz=u(()=>{"use strict";Kz=l(V(),1);Me();Nm();Zz=l(T(),1),Xz=(0,Kz.forwardRef)(function({className:t,...n},o){return(0,Zz.jsx)("div",{ref:o,className:ee(Zi.header,t),...n})})});var Uw,eU,Qz,tU=u(()=>{"use strict";Uw=l(V(),1);$a();Nm();jw();eU=l(T(),1),Qz=(0,Uw.forwardRef)(function(t,n){let{title:o}=(0,Uw.useContext)(mp);return(0,eU.jsx)(qn.Title,{ref:n,className:Zi.heading,...t,children:o})})});var nU,oU,YE,rU,iU=u(()=>{"use strict";nU=l(V(),1);$a();Ge();oU=l(Pe(),1);Gt();YE=l(T(),1),rU=(0,nU.forwardRef)(function(t,n){return(0,YE.jsx)(qn.Close,{ref:n,render:(0,YE.jsx)(at,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:GR,label:(0,oU.__)("Close","wpds")})})})});var sU,KE,aU,lU=u(()=>{"use strict";sU=l(V(),1);$a();Gt();KE=l(T(),1),aU=(0,sU.forwardRef)(function({render:t,...n},o){return(0,KE.jsx)(qn.Close,{ref:o,render:(0,KE.jsx)(Xn,{render:t}),...n})})});var cU,pU,dU,uU=u(()=>{"use strict";cU=l(V(),1);Me();Nm();pU=l(T(),1),dU=(0,cU.forwardRef)(function({className:t,children:n,...o},r){return(0,pU.jsx)("div",{ref:r,className:ee(Zi.footer,t),...o,children:n})})});var Xs={};jt(Xs,{Action:()=>aU,CloseIcon:()=>rU,Footer:()=>dU,Header:()=>Xz,Heading:()=>Qz,Popup:()=>qz,Root:()=>jz,Trigger:()=>Wz});var fU=u(()=>{"use strict";zz();Gz();Yz();Jz();tU();iU();lU();uU()});var mU=u(()=>{"use strict"});var Ji,gp=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ji={"box-sizing":"kgxacW-box-sizing"}});var Ww,XE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .qZCmiG-outset-ring--focus, .qZCmiG-outset-ring--focus-within, .qZCmiG-outset-ring--focus-within-except-active {
    @media not (prefers-reduced-motion) {
      transition: outline .1s ease-out;
    }

    outline-offset: 1px;
    outline: 0 solid #0000;
  }

  .qZCmiG-outset-ring--focus:focus, .qZCmiG-outset-ring--focus-within:focus-within, .qZCmiG-outset-ring--focus-within-except-active:focus-within:not(:has(:active)) {
    outline-width: var(--wpds-border-width-focus);
    outline-color: var(--wpds-color-stroke-focus);
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ww={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var gU=u(()=>{"use strict"});var Zs,ZE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .a3zrma-popup {
    --wp-ui-popup-padding: 4px;
    max-height: min(var(--available-height), 480px, 60dvh);
    min-width: var(--anchor-width);
    max-width: var(--available-width);
    border-radius: var(--wpds-border-radius-md);
    border: 1px solid var(--wpds-color-stroke-surface-neutral);
    background-color: var(--wpds-color-background-surface-neutral-strong);
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas: "a3zrma-header"
                         "a3zrma-main";
    display: grid;
    box-shadow: 0 2px 3px #0000000d, 0 4px 5px #0000000a, 0 12px 12px #00000008, 0 16px 16px #00000005;

    &[data-open] {
      @media not (prefers-reduced-motion) {
        will-change: transform, opacity;
        animation-name: a3zrma-slide-down-and-fade;
        animation-duration: .2s;
        animation-timing-function: cubic-bezier(.16, 1, .3, 1);
      }
    }
  }

  .a3zrma-list {
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-md);
    color: var(--wpds-color-foreground-interactive-neutral);
    grid-area: a3zrma-main;
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: "a3zrma-scrollable"
                         "a3zrma-footer";
    line-height: 1.4;
    display: grid;
  }

  .a3zrma-list-scrollable-container {
    overscroll-behavior: contain;
    scroll-padding-block: var(--wp-ui-popup-padding);
    grid-area: a3zrma-scrollable;
    overflow-y: auto;

    &:not(:empty) {
      padding-block: var(--wp-ui-popup-padding);
    }
  }

  .a3zrma-list-footer {
    padding-block: var(--wp-ui-popup-padding);
    grid-area: a3zrma-footer;

    .a3zrma-list-scrollable-container:not(:empty) + & {
      border-top: 1px solid var(--wpds-color-stroke-surface-neutral);
    }
  }

  .a3zrma-item {
    --wp-ui-popup-item-height: 40px;
    --wp-ui-popup-item-padding-inline: 12px;
    --wp-ui-popup-item-padding-block: 4px;
    min-height: var(--wp-ui-popup-item-height);
    border-radius: var(--wpds-border-radius-sm);
    user-select: none;
    margin-inline: var(--wp-ui-popup-padding);
    padding-block: var(--wp-ui-popup-item-padding-block);
    justify-content: flex-start;
    align-items: center;
    gap: 4px;
    padding-inline-start: calc(var(--wp-ui-popup-item-padding-inline) - 4px);
    padding-inline-end: var(--wp-ui-popup-item-padding-inline);
    display: flex;

    &.a3zrma-is-size-compact {
      --wp-ui-popup-item-height: 32px;
      --wp-ui-popup-item-padding-inline: 8px;
    }

    &.a3zrma-is-size-small {
      --wp-ui-popup-item-height: 24px;
      --wp-ui-popup-item-padding-inline: 8px;
      --wp-ui-popup-item-padding-block: 2px;
    }

    &:not([data-selected]) {
      & .a3zrma-item-indicator-icon {
        opacity: 0;
      }
    }

    &[data-highlighted]:not([aria-disabled="true"]) {
      background-color: var(--wpds-color-background-interactive-brand-weak-active);
      color: var(--wpds-color-foreground-interactive-neutral);

      @media (forced-colors: active) {
        outline: 1px solid highlight;
      }
    }

    &[aria-disabled="true"] {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
      }
    }
  }

  .a3zrma-item-indicator-icon {
    flex-shrink: 0;
  }

  .a3zrma-empty:not(:empty) {
    --wp-ui-popup-empty-min-height: 40px;
    --wp-ui-popup-empty-padding-inline: 12px;
    min-height: var(--wp-ui-popup-empty-min-height);
    padding-inline: var(--wp-ui-popup-empty-padding-inline);
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-md);
    color: var(--wpds-color-foreground-content-neutral-weak);
    grid-area: a3zrma-main;
    align-items: center;
    line-height: 1.4;
    display: flex;
  }

  @keyframes a3zrma-slide-down-and-fade {
    from {
      opacity: 0;
      transform: translateY(-2px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Zs={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var hU,bU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .d-Zr1W-input {
    padding-block: var(--wp-ui-input-padding-block, 0);
    padding-inline: var(--wp-ui-input-layout-padding-inline, 0);
    width: 100%;
    color: var(--wpds-color-foreground-interactive-neutral);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    background: none;
    border: none;
    outline: none;

    &::placeholder {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }

    &:disabled, &[aria-disabled="true"] {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
      }
    }

    &[type="email"], &[type="url"] {
      direction: ltr;
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}hU={input:"d-Zr1W-input"}});var Js,JE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._6OlACq-input-layout {
    --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-md);
    background-color: var(--wpds-color-background-interactive-neutral-weak);
    border-width: var(--wpds-border-width-xs);
    border-style: solid;
    border-color: var(--wpds-color-stroke-interactive-neutral);
    border-radius: var(--wpds-border-radius-sm);
    height: 40px;
    font-family: var(--wpds-typography-font-family-body);
    font-size: max(var(--wpds-typography-font-size-md),
			16px);
    color: var(--wpds-color-foreground-interactive-neutral);
    line-height: 1;
    display: flex;

    @media (width >= 600px) {
      font-size: var(--wpds-typography-font-size-md);
    }

    &._6OlACq-is-size-compact {
      --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-sm);
      height: 32px;
    }

    &._6OlACq-is-size-small {
      --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-sm);
      height: 24px;
    }

    &._6OlACq-is-disabled, &:has([data-can-disable-input-layout][data-disabled]) {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
        border-color: graytext;
      }
    }

    &._6OlACq-is-borderless {
      border-color: #0000;
    }

    &:has(._6OlACq-input-layout-slot:focus-within) {
      outline: none;
    }

    &:hover:not(._6OlACq-is-disabled, :has([data-can-disable-input-layout][data-disabled]), ._6OlACq-is-borderless) {
      border-color: var(--wpds-color-stroke-interactive-neutral-active);
    }
  }

  ._6OlACq-input-layout-slot {
    align-items: center;
    display: flex;

    &._6OlACq-is-padding-minimal {
      --wp-ui-input-layout-prefix-padding-start: calc(var(--wp-ui-input-layout-padding-inline) -
					var(--wpds-dimension-padding-xs));
      --wp-ui-input-layout-suffix-padding-end: calc(var(--wp-ui-input-layout-padding-inline) -
					var(--wpds-dimension-padding-xs));
    }

    &._6OlACq-is-prefix {
      padding-inline-start: var(--wp-ui-input-layout-prefix-padding-start, var(--wp-ui-input-layout-padding-inline));
    }

    &._6OlACq-is-suffix {
      padding-inline-end: var(--wp-ui-input-layout-suffix-padding-end, var(--wp-ui-input-layout-padding-inline));
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Js={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function yU(){return(0,$w.useContext)(xU)}function QE({type:e,children:t}){return t==null?null:(0,wU.jsx)(xU.Provider,{value:e,children:t})}var $w,wU,xU,e2=u(()=>{"use strict";$w=l(V(),1),wU=l(T(),1),xU=(0,$w.createContext)(null)});var vU,Am,_U,SU=u(()=>{"use strict";Me();vU=l(V(),1);gp();JE();e2();Am=l(T(),1),_U=(0,vU.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Am.jsxs)("div",{ref:c,className:ee(Ji["box-sizing"],Js["input-layout"],Js[`is-size-${r}`],o&&Js["is-disabled"],i&&Js["is-borderless"],t),...d,children:[(0,Am.jsx)(QE,{type:"prefix",children:s}),n,(0,Am.jsx)(QE,{type:"suffix",children:a})]})})});var kU,RU,t2,CU=u(()=>{"use strict";Me();kU=l(V(),1);JE();e2();RU=l(T(),1),t2=(0,kU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=yU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,RU.jsx)("div",{ref:i,className:ee(Js["input-layout-slot"],Js[`is-${a}`],n!=="default"&&Js[`is-padding-${n}`],o),...r})});t2.displayName="InputLayout.Slot"});var Gw,qw=u(()=>{"use strict";SU();CU();Gw=Object.assign(_U,{Slot:t2})});var EU,n2,o2,TU=u(()=>{"use strict";bx();Me();EU=l(V(),1);XE();bU();qw();n2=l(T(),1),o2=(0,EU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,n2.jsx)(Gw,{className:ee(Ww["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,n2.jsx)(uf,{ref:a,className:hU.input,...s})})})});var r2=u(()=>{"use strict";TU()});var PU,IU=u(()=>{"use strict";PU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var sl,NU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  ._2rZPLG-trigger-wrapper {
    &._2rZPLG-is-minimal {
      width: fit-content;
    }
  }

  ._2rZPLG-trigger {
    justify-content: space-between;
    align-items: center;
    gap: var(--wpds-dimension-gap-xs);
    width: 100%;
    color: var(--wpds-color-foreground-interactive-neutral);
    font-family: inherit;
    font-size: inherit;
    text-align: start;
    user-select: none;
    background-color: #0000;
    border: none;
    padding-block: 4px;
    padding-inline-start: var(--wp-ui-input-layout-padding-inline);
    padding-inline-end: calc(var(--wp-ui-input-layout-padding-inline) - 4px);
    line-height: 1.4;
    display: flex;

    &._2rZPLG-is-minimal {
      width: auto;
    }

    &:focus {
      outline: none;
    }

    &[data-disabled] {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }
  }

  ._2rZPLG-trigger-value {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;

    &._2rZPLG-is-placeholder {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }
  }

  ._2rZPLG-trigger-caret {
    flex: none;
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}sl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var MU=u(()=>{"use strict"});var Yw,AU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._1m5Xoa-stack {
    gap: var(--wp-ui-stack-gap);
    align-items: var(--wp-ui-stack-align);
    justify-content: var(--wp-ui-stack-justify);
    display: flex;

    &._1m5Xoa-is-direction-column {
      flex-direction: column;
    }

    &._1m5Xoa-is-wrap {
      flex-wrap: wrap;
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Yw={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var OU,Qae,mo,LU=u(()=>{"use strict";OU=l(V(),1);zi();Me();AU();Qae=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,mo=(0,OU.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=ee(Yw.stack,Yw[`is-direction-${t}`],Yw[`is-${i}`]),p={"--wp-ui-stack-gap":Qae(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Kn({render:s,ref:d,props:_t({style:p,className:c},a)})})});var i2=u(()=>{"use strict";LU()});var DU,s2,ele,VU,BU=u(()=>{"use strict";Me();Nr();DU=l(V(),1);gp();i2();s2=l(T(),1),ele=e=>(0,s2.jsx)(mo,{...e,direction:"column",gap:2}),VU=(0,DU.forwardRef)(function({className:t,render:n=ele,...o},r){return(0,s2.jsx)(Kt.Root,{ref:r,className:ee(Ji["box-sizing"],t),render:n,...o})})});var Om,a2=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .v537wG-label {
    --wp-ui-field-label-line-height: 1.4;
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-xs);
    line-height: var(--wp-ui-field-label-line-height);
    text-transform: uppercase;
    color: var(--wpds-color-foreground-content-neutral);
    font-weight: 500;

    &.v537wG-is-plain {
      font-size: var(--wpds-typography-font-size-md);
      text-transform: none;
      font-weight: 400;
    }
  }

  .v537wG-description {
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-sm);
    color: var(--wpds-color-foreground-content-neutral-weak);
    margin: 0;
    line-height: 1.4;
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Om={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var HU,jU,FU,zU=u(()=>{"use strict";Me();Nr();HU=l(V(),1);a2();jU=l(T(),1),FU=(0,HU.forwardRef)(function({className:t,variant:n,...o},r){return(0,jU.jsx)(Kt.Label,{ref:r,className:ee(Om.label,n&&Om[`is-${n}`],t),...o})})});var UU,$U,WU,GU=u(()=>{"use strict";Me();Nr();UU=l(V(),1);a2();$U=l(T(),1),WU=(0,UU.forwardRef)(function({className:t,...n},o){return(0,$U.jsx)(Kt.Description,{ref:o,className:ee(Om.description,t),...n})})});var qU=u(()=>{"use strict"});var YU=u(()=>{"use strict"});var KU=u(()=>{"use strict"});var XU,ZU,r$e,JU=u(()=>{"use strict";Ek();XU=l(V(),1),ZU=l(T(),1),r$e=(0,XU.forwardRef)(function(t,n){return(0,ZU.jsx)(Ck,{ref:n,...t})})});var QU,Lm,eW,tW=u(()=>{"use strict";Yn();Me();QU=l(V(),1);Ge();Gt();ZE();gp();Lm=l(T(),1),eW=(0,QU.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Lm.jsxs)(st.Item,{className:ee(Ji["box-sizing"],Zs.item,Zs["is-default"],Zs[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Lm.jsx)(pt,{icon:Pf,className:ee(Zs["item-indicator-icon"]),size:o==="small"?20:24}),(0,Lm.jsx)(st.ItemText,{children:r})]})})});var nW,oW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}nW={positioner:"wLaC4W-positioner"}});var rW,iW,Rc,sW,aW=u(()=>{"use strict";Yn();Me();rW=l(V(),1),iW=l(Xc(),1);ZE();gp();oW();IU();Rc=l(T(),1),sW=(0,rW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Rc.jsx)(st.Portal,{children:(0,Rc.jsx)(st.Positioner,{...PU,alignItemWithTrigger:!1,style:o,className:ee(Ji["box-sizing"],nW.positioner,t),children:(0,Rc.jsx)(iW.ThemeProvider,{children:(0,Rc.jsx)(st.Popup,{ref:i,className:Zs.popup,...r,children:(0,Rc.jsx)(st.List,{className:Zs.list,children:(0,Rc.jsx)("div",{className:Zs["list-scrollable-container"],children:n})})})})})})})});function lW(e){return(0,cW.jsx)(st.Root,{...e})}var cW,dW=u(()=>{"use strict";Yn();cW=l(T(),1)});var pW,hp,uW,fW=u(()=>{"use strict";Yn();Me();pW=l(V(),1);Ge();Gt();XE();NU();qw();hp=l(T(),1),uW=(0,pW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,hp.jsx)(Gw,{className:ee(Ww["outset-ring--focus-within-except-active"],sl["trigger-wrapper"],o==="minimal"&&sl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,hp.jsxs)(st.Trigger,{...i,className:ee(sl.trigger,o==="minimal"&&sl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,hp.jsx)(st.Value,{className:a=>ee(sl["trigger-value"],a.value===""&&sl["is-placeholder"]),children:r}),(0,hp.jsx)(pt,{className:sl["trigger-caret"],icon:nr,size:18})]})})})});var al={};jt(al,{Item:()=>eW,Popup:()=>sW,Root:()=>lW,Trigger:()=>uW});var mW=u(()=>{"use strict";tW();aW();dW();fW()});var l2,gW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .kPFboG-wrapper {
    --wp-ui-textarea-min-height: 40px;
  }

  .kPFboG-textarea {
    min-height: calc(var(--wp-ui-textarea-min-height) - 2px);
    resize: vertical;
  }
}

@layer wp-ui-compositions {
  .kPFboG-wrapper {
    --wp-ui-input-padding-block: 9.9px;
    height: auto;
    line-height: 1.4;
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}l2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Kw,c2,ole,F$e,hW=u(()=>{"use strict";Me();Kw=l(V(),1);zi();gW();r2();c2=l(T(),1),ole=(e,t)=>function(o){return typeof e=="function"?e(_t(o,t)):(0,Kw.cloneElement)(e,_t(o,t))},F$e=(0,Kw.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,c2.jsx)(o2,{className:ee(l2.wrapper,t),style:a,render:ole(i||(f=>(0,c2.jsx)("textarea",{...f})),{className:l2.textarea,ref:p,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var Xw=u(()=>{"use strict";gU();MU();qU();YU();r2();qw();KU();JU();mW();hW()});var bW=u(()=>{"use strict"});function xW({className:e,label:t,description:n,children:o}){return(0,Dm.jsxs)(VU,{className:e,children:[(0,Dm.jsx)(FU,{children:t}),o,n&&(0,Dm.jsx)(WU,{children:n})]})}var Dm,yW=u(()=>{"use strict";BU();zU();GU();Dm=l(T(),1)});var wW=u(()=>{"use strict"});var vW=u(()=>{"use strict"});var Zw,d2,_W,p2=u(()=>{"use strict";Zw=l(V(),1),d2=(0,Zw.createContext)(void 0),_W=()=>(0,Zw.useContext)(d2)});var SW,kW,Vm,u2=u(()=>{"use strict";SW=l(V(),1);Xw();p2();kW=l(T(),1),Vm=(0,SW.forwardRef)(function({size:t,...n},o){let r=_W(),i=t??r;return(0,kW.jsx)(al.Item,{size:i,ref:o,...n})})});var RW,ll,CW,EW=u(()=>{"use strict";RW=l(V(),1);Xw();yW();p2();u2();ll=l(T(),1),CW=(0,RW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,ll.jsx)(xW,{className:t,label:r,description:i,children:(0,ll.jsxs)(al.Root,{items:o,inputRef:c,...d,children:[(0,ll.jsx)(al.Trigger,{size:s,children:a}),(0,ll.jsx)(al.Popup,{children:(0,ll.jsx)(d2.Provider,{value:s,children:n||o?.map(p=>(0,ll.jsx)(Vm,{value:p.value,label:p.label,disabled:p.disabled,children:p.label},p.value))})})]})})})});var fGe,TW=u(()=>{"use strict";EW();u2();Vm.displayName="SelectControl.Item";fGe=Object.assign(CW,{Item:Vm})});var PW=u(()=>{"use strict"});var IW=u(()=>{"use strict";Xw();bW();wW();vW();TW();PW()});var NW=u(()=>{"use strict"});var f2,MW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .xytQ5q-positioner {
    z-index: var(--wp-ui-tooltip-z-index, initial);
  }

  .xytQ5q-popup {
    background-color: var(--wpds-color-background-surface-neutral-strong);
    padding: var(--wpds-dimension-gap-xs)
			calc(2 * var(--wpds-dimension-gap-xs));
    border-radius: var(--wpds-border-radius-sm);
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-sm);
    color: var(--wpds-color-foreground-content-neutral);
    line-height: 1.4;
    box-shadow: 0 1px 2px #0000000d, 0 2px 3px #0000000a, 0 6px 6px #00000008, 0 8px 8px #00000005;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}f2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var AW,OW,Bm,LW,DW=u(()=>{"use strict";AW=l(V(),1);Me();ri();OW=l(Xc(),1);gp();MW();Bm=l(T(),1),LW=(0,AW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Bm.jsx)(Xt.Portal,{children:(0,Bm.jsx)(Xt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:ee(Ji["box-sizing"],i,f2.positioner),children:(0,Bm.jsx)(OW.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Bm.jsx)(Xt.Popup,{ref:d,className:f2.popup,...a,children:r})})})})})});var VW,HW,BW,FW=u(()=>{"use strict";VW=l(V(),1);ri();HW=l(T(),1),BW=(0,VW.forwardRef)(function({children:t,...n},o){return(0,HW.jsx)(Xt.Trigger,{ref:o,...n,children:t})})});function jW(e){return(0,zW.jsx)(Xt.Root,{...e})}var zW,UW=u(()=>{"use strict";ri();zW=l(T(),1)});function WW({children:e,...t}){return(0,$W.jsx)(Xt.Provider,{...t,children:e})}var $W,GW=u(()=>{"use strict";ri();$W=l(T(),1)});var Cc={};jt(Cc,{Popup:()=>LW,Provider:()=>WW,Root:()=>jW,Trigger:()=>BW});var qW=u(()=>{"use strict";DW();FW();UW();GW()});var cl=u(()=>{"use strict";fU();mU();IW();i2();NW();qW()});function ile(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function sle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function ale(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function lle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function cle(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function dle(e=YW,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...YW,...t.context}}return e}function ple(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function ule(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function fle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var KW,YW,XW,ZW=u(()=>{"use strict";KW=l(Te(),1);YW={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};XW=(0,KW.combineReducers)({routes:ile,menuItems:sle,metaMenuItems:ale,dashboardWidgetTypes:lle,dashboardDefaultLayout:cle,dashboardContext:dle,nudges:ple,dashboardNotices:ule,modals:fle})});var m2={};jt(m2,{registerDashboardNotice:()=>kle,registerMenuItem:()=>hle,registerModal:()=>Tle,registerRoute:()=>mle,registerSiteHubHelpMenuItem:()=>ble,setDashboardContext:()=>_le,setDashboardDefaultLayout:()=>Ele,setDashboardWidgetTypes:()=>vle,setNudges:()=>Sle,unregisterDashboardNotice:()=>Rle,unregisterMenuItem:()=>yle,unregisterModal:()=>Ple,unregisterRoute:()=>gle,unregisterSiteHubHelpMenuItem:()=>xle,updateDashboardNotice:()=>Cle,updateMenuItem:()=>wle});function mle(e){return{type:"REGISTER_ROUTE",route:e}}function gle(e){return{type:"UNREGISTER_ROUTE",path:e}}function hle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function ble(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function xle(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function yle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function wle(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function vle(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function _le(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Sle(e){return{type:"SET_NUDGES",nudges:e}}function kle(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Rle(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Cle(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Ele(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Tle(e){return{type:"REGISTER_MODAL",modal:e}}function Ple(e){return{type:"UNREGISTER_MODAL",id:e}}var JW=u(()=>{"use strict"});function QW(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var e$=u(()=>{"use strict"});var g2={};jt(g2,{getCurrentNudge:()=>Dle,getDashboardContext:()=>Ale,getDashboardDefaultLayout:()=>Ole,getDashboardNotices:()=>jle,getDashboardWidgetTypes:()=>Mle,getMenuItems:()=>Nle,getMetaMenuItems:()=>Hle,getModals:()=>zle,getNudgeByType:()=>Vle,getNudges:()=>Lle,getRoutes:()=>Ile,getSettingsRoute:()=>Fle});function Ile(e){return e.routes}function Nle(e){return e.menuItems}function Mle(e){return e.dashboardWidgetTypes}function Ale(e){return e.dashboardContext}function Ole(e){return e.dashboardDefaultLayout}function Lle(e){return e.nudges}function Dle(e){return e.nudges[0]??null}function Vle(e,t){return e.nudges?.find(o=>o.type===t)??null}function Fle(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function jle(e){return e.dashboardNotices}function zle(e){return e.modals}var t$,Ble,Hle,n$=u(()=>{"use strict";t$=l(Te(),1);e$();Ble=[],Hle=(0,t$.createSelector)((e,t)=>QW(e.metaMenuItems).find(({id:r})=>r===t)?.children??Ble,e=>[e.metaMenuItems])});var Jw,Ule,Wle,Le,go=u(()=>{"use strict";Jw=l(Te(),1);ZW();JW();n$();Ule="spacepress-admin",Wle={reducer:XW,actions:m2,selectors:g2},Le=(0,Jw.createReduxStore)(Ule,Wle);(0,Jw.register)(Le)});var sv=bt((jqe,R$)=>{"use strict";R$.exports=window.wp.htmlEntities});var E$=bt((zqe,C$)=>{"use strict";C$.exports=window.wp.keycodes});function _2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(T$);for(let o of Object.values(T$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function S2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function P$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function ea(e,t,n=4.5){let o=P$(S2(e,t)),r=P$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function I$(e){let t=_2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!ea(m,g)||!ea(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?_2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=S2(f[m],g);return!ea(f.fg,h)||!ea(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>ea(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&ea(o.fg,f)&&ea(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=_2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return ea(g,m)&&ea(g,S2(o[f+"-soft"],m))}),p=!c("destructive");p&&e("destructive-text","destructive-soft"),(!d||!c("warning")||p&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var T$,N$=u(()=>{"use strict";T$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as ice,setHostThemeColorSettings as sce}from"@spacepress-admin/admin-toolkit";function ai(){return ul}function wp(e){return`${e.pathname}${e.search}${e.hash}`}function A$(e){return e==="light"||e==="dark"?e:void 0}function lce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function O$(e,t){R2=e,sce(e?ice[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;k2.delete(i)&&n.style.removeProperty(i)};for(let r of M$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;lce(s)?(n.style.setProperty(i,s),k2.add(i)):o(r)}k2.size&&I$((...r)=>{for(let i of r.length?r:M$)o(i)})}function C2(){let e=new URLSearchParams;return ul&&(e.set("embed","1"),R2&&e.set("theme",R2)),e}function D$(e){if(!ul)return e;let t=new URL(e,window.location.origin);for(let[n,o]of C2())t.searchParams.set(n,o);return wp(t)}function E2(e){let t=new URL(e,window.location.origin);for(let n of ace)t.searchParams.delete(n);return wp(t)}function T2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function V$(e){ul&&(T2({type:L$?"spacepress:route":"spacepress:ready",route:e}),L$=!0)}function B$(e){ul&&T2({type:"spacepress:title",title:e})}function H$(e){ul&&T2({type:"spacepress:dirty",dirty:e})}function F$(e){ul=e.embed===!0,ul&&(document.documentElement.classList.add("is-embedded"),O$(A$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=A$(o);i&&O$(i,r)}))}var ace,M$,ul,R2,k2,L$,ta=u(()=>{"use strict";N$();ace=["embed","theme"],M$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ul=!1,k2=new Set;L$=!1});function z$(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function cce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function U$(e){let t=z$();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=cce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}j$=t}function Tc(){return j$??z$()}var j$,vp=u(()=>{"use strict"});function I2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function G$(e){try{return decodeURIComponent(e)}catch{return e}}function uce(e,t){let n=I2(G$(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function fce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Tc();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function q$(e){return fce().some(t=>uce(e,t))}function N2(e){return e&&typeof e=="object"?e:{}}function jm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>dce||!t.startsWith("/")||t.startsWith("//")||W$.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(pce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return $$.test(n)||$$.test(o)||W$.test(o)||q$(I2(o))?null:t}function mce(e){let t=new URLSearchParams(e),n=jm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return jm(r.searchParams.get("return"))}catch{return null}return null}function gce(){return jm(N2(window.history.state)[P2])}function av(e,t=_p){return t?{...N2(e),[P2]:t}:e}function hce(e=_p){if(e)try{let t=window.history.state;if(N2(t)[P2]===e)return;window.history.replaceState(av(t,e),"")}catch{}}function Y$(e={}){if(ai()){_p=null;return}let t=jm(e.return_path)??mce(window.location.search);if(t){_p=t,hce(t);return}_p=gce()}function fl(){return _p}function M2(e,t){let n=e??"/",o=jm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=I2(G$(i.pathname));return q$(s)?n:i.href}catch{return n}}function A2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),wp(t)):e}var P2,dce,W$,pce,$$,_p,zm=u(()=>{"use strict";ta();vp();P2="spAdminReturnPath",dce=1024,W$=/[\\\x00-\x20\x7f]/,pce=/%(?![0-9a-fA-F]{2})/,$$=/(?:^|\/)\.\.(?:\/|$)/,_p=null});function Fce(e){return j2.add(e),()=>j2.delete(e)}function Rp(){return(0,mG.useSyncExternalStore)(Fce,()=>bl)}function Nc(e){bl&&window.parent.postMessage({type:"spacepress:navigate",action:e},bl.origin)}function z2(e){bl&&window.parent.postMessage({type:"spacepress:editor",active:e},bl.origin)}function gG(e){if(!ai()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){bl={origin:n.origin,compact:o.compact};for(let r of j2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&bl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),bl=void 0}}var mG,bl,j2,mv=u(()=>{"use strict";mG=l(V(),1);ta();j2=new Set});function Qce(e){return Z2.add(e),()=>Z2.delete(e)}function _G(){return(0,vG.useSyncExternalStore)(Qce,()=>X2)}function Q2(e){X2={...X2,...e};for(let t of Z2)t()}function SG(...e){for(let t of e)Tp.add(t)}function RG(e,t){if(!Tp.has(e)||!Tp.has(t))return!1;for(let n of J2)n();return!0}function wv(e){return J2.add(e),()=>{J2.delete(e)}}function CG(e){return xv=e,()=>{xv===e&&(xv=void 0)}}function EG(){xl.clear(),Tp.clear(),ci.clear(),Wm.clear(),Q2({canvas:!1})}function PG(e,t){Wm.get(e)?.edits!==t&&Wm.delete(e)}function IG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},p)=>{c?.disabled&&a[p].remove()});for(let c of i.querySelectorAll(ede))c.remove();for(let c of tde)for(let p of i.querySelectorAll("."+c))p.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let p=o(c.getAttribute("data-block")??""),f=p&&c.querySelector(".wp-block-button__link");if(!f)continue;let m=r.createElement("a");for(let{name:g,value:h}of Array.from(f.attributes))m.setAttribute(g,h);m.setAttribute("href",p),m.append(...Array.from(f.childNodes)),f.replaceWith(m)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let p of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(p);for(let c of i.querySelectorAll("*"))for(let{name:p}of Array.from(c.attributes))(p==="contenteditable"||p==="inert"||p==="data-studio-chosen"||p==="data-studio-noted"||p==="draggable"||p==="tabindex"||p==="role"&&c.getAttribute(p)==="textbox"||p.startsWith("data-sp-edit")||p.startsWith("on"))&&c.removeAttribute(p);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),Wm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var vG,ts,X2,Z2,Tp,J2,yv,kG,xv,eT,ci,xl,Wm,TG,ede,tde,ns=u(()=>{"use strict";vG=l(V(),1),ts=(e,t)=>`${e}/${t}`,X2={canvas:!1},Z2=new Set;Tp=new Set,J2=new Set;yv=()=>Tp.size>1,kG=e=>Tp.has(e);eT=()=>xv;ci=new Map,xl=new Map;Wm=new Map,TG=e=>Wm.get(e)?.html;ede="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",tde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var Ur=bt((cKe,AG)=>{"use strict";AG.exports=window.wp.editor});var LG=bt((dKe,OG)=>{"use strict";OG.exports=window.wp.mediaUtils});var DG=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as lde,viewToQuery as cde}from"@spacepress-admin/admin-toolkit";function dde(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function mde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,vv.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,ir.useState)(e),p=(0,_v.useRegistry)(),{record:f,hasResolved:m}=(0,Lc.useEntityRecord)("root","postType",t),g=(0,_v.useSelect)(M=>M(Lc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,w]=(0,ir.useState)();(0,ir.useEffect)(()=>{if(m&&!h){let M=f?.default_view??VG;w({...M,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,ir.useMemo)(()=>h?cde(h,t):{},[t,h]),x=(0,ir.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:R}=s({postType:t}),{records:v,totalItems:k,totalPages:S,hasResolved:C}=ude("postType",t,x,{enabled:m&&!!h}),P=(0,ir.useMemo)(()=>[{id:"select",label:(0,vv.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let M={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},A=await p.resolveSelect(Lc.store).getEntityRecords("postType",t,M),E=r?A:A?.[0];E&&o(E)},supportsBulk:!!r}],[r,o,p,d,t,n]),I=(0,ir.useCallback)(M=>{m&&w(M)},[w,m]);return(0,yl.jsxs)(yl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,yl.jsx)(BG.DropZone,{onFilesDrop:M=>{let _=M,A=n?.media_type;if(A){let E=Array.isArray(A)?A:A.split(",");_=M.filter(O=>E.some(N=>O.type===N||O.type.startsWith(N.replace("*",""))))}_.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(E=>{dde(E)&&E.default(p,_)}).catch(E=>{console.error("Error loading import handler:",E)})},label:(0,vv.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,yl.jsx)(a,{data:v??[],fields:R,view:h??VG,actions:P,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!m||!C||y,paginationInfo:{totalItems:k??0,totalPages:S??0},selection:d,onChangeSelection:c,getItemId:fde,itemListLabel:i})]})}var ir,Lc,vv,BG,_v,yl,pde,ude,fde,VG,gde,HG,FG=u(()=>{"use strict";ir=l(V(),1),Lc=l(yt(),1),vv=l(Pe(),1),BG=l(rt(),1),_v=l(Te(),1);DG();yl=l(T(),1);pde=lde(Lc.privateApis),ude=pde.useEntityRecordsWithPermissions,fde=e=>e.id.toString(),VG={type:"pickerGrid",page:1,search:""};gde=(0,ir.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,yl.jsx)(mde,{...o,usePostFields:e,DataViewsPicker:t})}}}),HG=gde});var jG=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
  margin-bottom: 96px;
}

.components-popover__content:has(.dataviews-media-field__attached-to):has(.components-form-token-field__suggestions-list) {
  margin-bottom: 0;
}

.components-popover__content:has(.dataviews-media-field__attached-to) .components-form-token-field__suggestions-list {
  height: 96px;
  max-height: none;
}

.media-author-field__avatar {
  flex-shrink: 0;
  justify-content: left;
  align-items: center;
  width: 24px;
  height: 24px;
  display: flex;
  overflow: hidden;
}

.media-author-field__avatar img {
  object-fit: cover;
  opacity: 1;
  border-radius: 100%;
  width: 16px;
  height: 16px;
}

@media not (prefers-reduced-motion) {
  .media-author-field__avatar.is-loading img, .media-author-field__avatar.is-loaded img {
    transition: opacity .1s linear;
  }
}

.media-author-field__avatar.is-loading img {
  opacity: 0;
}

.media-author-field__avatar.is-loaded img {
  opacity: 1;
}

.media-author-field__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
}

.media-author-field__icon svg {
  fill: currentColor;
  margin-left: -4px;
}

.media-author-field__name {
  text-overflow: ellipsis;
  overflow: hidden;
}

.dataviews-view-table .dataviews-media-field__filename, .dataviews-view-grid .dataviews-media-field__filename, .dataviews-view-list .dataviews-media-field__filename {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: top;
  max-inline-size: 15ch;
  display: inline-block;
  overflow: hidden;
}

.dataviews-media-field__media-thumbnail {
  align-items: center;
  height: 100%;
  display: flex;
  position: relative;
}

@media not (prefers-reduced-motion) {
  .dataviews-media-field__media-thumbnail.is-loading img, .dataviews-media-field__media-thumbnail.is-loaded img {
    transition: opacity .1s linear;
  }
}

.dataviews-media-field__media-thumbnail.is-loading img {
  opacity: 0;
}

.dataviews-media-field__media-thumbnail.is-loaded img {
  opacity: 1;
}

.dataviews-media-field__media-thumbnail--image {
  object-fit: cover;
  width: 100%;
  height: 100%;
  display: block;
}

.dataviews-media-field__media-thumbnail__stack {
  color: #757575;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

.dataviews-media-field__media-thumbnail--icon {
  color: #757575;
  fill: currentColor;
}

.dataviews-media-field__media-thumbnail__filename {
  box-sizing: border-box;
  text-align: center;
  width: 100%;
  font-family: var(--wpds-typography-font-family-body, -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu", "Cantarell", "Helvetica Neue", sans-serif);
  font-weight: var(--wpds-typography-font-weight-default, 400);
  font-size: var(--wpds-typography-font-size-sm, 12px);
  line-height: var(--wpds-typography-line-height-xs, 16px);
  padding: 0 16px;
  container-type: inline-size;
}

.dataviews-media-field__media-thumbnail__filename__truncate {
  margin-top: 4px;
}

@container (width <= 90px) {
  .dataviews-media-field__media-thumbnail__filename__truncate {
    display: none !important;
  }
}

fieldset.media-edit {
  border: 0;
  width: 100%;
  margin: 0;
  padding: 0;
}

fieldset.media-edit .components-base-control__label {
  color: #1e1e1e;
}

fieldset.media-edit .media-edit__description {
  font-size: 12px;
  line-height: 1.5;
}

fieldset.media-edit {
  container-type: inline-size;
}

fieldset.media-edit .media-edit__compact-group {
  border-radius: var(--wpds-border-radius-md, 4px);
  border: 1px dashed #949494;
}

fieldset.media-edit .media-edit__compact-group.is-single {
  border-radius: var(--wpds-border-radius-sm, 2px);
}

fieldset.media-edit .media-edit__compact-group.is-single .media-edit__picker-button {
  min-height: 38px;
}

fieldset.media-edit .media-edit__compact-group .media-edit__picker-button {
  border: 0;
}

fieldset.media-edit .media-edit__compact-group .media-edit__picker-button:focus-visible {
  outline: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)) solid var(--focus-color, var(--wpds-color-stroke-focus, var(--wp-admin-theme-color, #3858e9)));
  outline-offset: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px));
  outline-offset: calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)) + 1px);
}

fieldset.media-edit .media-edit__compact-group .media-edit__compact:not(:last-child) {
  border-bottom: 1px solid #f0f0f0;
}

fieldset.media-edit .media-edit__compact .components-drop-zone .components-drop-zone__content-inner {
  align-items: center;
  gap: 8px;
  display: flex;
}

fieldset.media-edit .media-edit__compact .components-drop-zone .components-drop-zone__content-inner .components-drop-zone__content-icon {
  margin: 0;
}

fieldset.media-edit .media-edit__compact {
  min-width: 0;
  position: relative;
}

fieldset.media-edit .media-edit__compact:hover .media-edit__compact-movers, fieldset.media-edit .media-edit__compact:focus-within .media-edit__compact-movers {
  opacity: 1;
}

fieldset.media-edit .media-edit__compact .media-edit__compact-movers {
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  border-radius: var(--wpds-border-radius-sm, 2px);
  background: #fff;
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
}

fieldset.media-edit .media-edit__compact .media-edit__compact-movers * {
  pointer-events: auto;
}

fieldset.media-edit .media-edit__picker-button:has(.media-edit__placeholder):not(.media-edit__expanded *) .components-drop-zone .components-drop-zone__content-inner {
  align-items: center;
  gap: 8px;
  display: flex;
}

fieldset.media-edit .media-edit__picker-button:has(.media-edit__placeholder):not(.media-edit__expanded *) .components-drop-zone .components-drop-zone__content-inner .components-drop-zone__content-icon {
  margin: 0;
}

fieldset.media-edit .media-edit__picker-button {
  border-radius: var(--wpds-border-radius-sm, 2px);
  box-sizing: border-box;
  min-height: 40px;
  cursor: var(--wpds-cursor-control, pointer);
  border: 1px dashed #949494;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 4px 8px;
  display: flex;
  position: relative;
}

fieldset.media-edit .media-edit__picker-button:not(.has-attachment) {
  border-color: var(--wp-admin-theme-color);
  color: var(--wp-admin-theme-color);
}

fieldset.media-edit .media-edit__picker-button:not(.has-attachment):hover {
  background-color: color-mix(in srgb, var(--wp-admin-theme-color, #3858e9) 4%, transparent);
  color: var(--wp-admin-theme-color-darker-20);
  border-color: var(--wp-admin-theme-color-darker-20);
}

fieldset.media-edit .media-edit__picker-button:hover {
  color: var(--wp-admin-theme-color);
}

fieldset.media-edit .media-edit__picker-button[aria-disabled="true"] {
  opacity: .6;
  cursor: default;
}

fieldset.media-edit .media-edit__picker-button:focus-visible {
  outline: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)) solid var(--focus-color, var(--wpds-color-stroke-focus, var(--wp-admin-theme-color, #3858e9)));
  outline-offset: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px));
}

fieldset.media-edit .media-edit__picker-button .media-edit__picker-button-spinner {
  z-index: 1;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

fieldset.media-edit .media-edit__filename, fieldset.media-edit .media-edit__placeholder {
  flex: 1;
  width: 100%;
  min-width: 0;
}

fieldset.media-edit .media-edit__placeholder {
  text-align: center;
}

fieldset.media-edit .media-edit__thumbnail {
  aspect-ratio: 1;
  border-radius: var(--wpds-border-radius-sm, 2px);
  background-image: repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0), repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0);
  background-position: 0 0, 4px 4px;
  background-size: 8px 8px;
  flex-shrink: 0;
  width: 24px;
}

fieldset.media-edit .media-edit__expanded {
  gap: 8px;
  display: grid;
}

fieldset.media-edit .media-edit__expanded.is-empty .components-drop-zone .components-drop-zone__content-inner {
  align-items: center;
  gap: 8px;
  display: flex;
}

fieldset.media-edit .media-edit__expanded.is-empty .components-drop-zone .components-drop-zone__content-inner .components-drop-zone__content-icon {
  margin: 0;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-preview {
  width: 100%;
  aspect-ratio: var(--media-edit-expanded-multiple-aspect-ratio, 3/2);
  border-radius: var(--wpds-border-radius-sm, 2px);
  justify-content: center;
  align-items: center;
  padding: 4px;
  display: flex;
  position: relative;
  overflow: hidden;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-preview .media-edit__expanded-preview-stack {
  width: 100%;
  height: 100%;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-overlay {
  opacity: 0;
  pointer-events: none;
  position: absolute;
  inset: 0;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-overlay * {
  pointer-events: auto;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-actions {
  border-radius: var(--wpds-border-radius-sm, 2px);
  background: #fff;
  position: absolute;
  top: 4px;
  right: 4px;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-item {
  border-radius: var(--wpds-border-radius-md, 4px);
  min-width: 0;
  position: relative;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-item:hover .media-edit__expanded-overlay, fieldset.media-edit .media-edit__expanded .media-edit__expanded-item:focus-within .media-edit__expanded-overlay {
  opacity: 1;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-item:not(.has-preview-image) .media-edit__expanded-preview-stack {
  padding: 8px;
}

fieldset.media-edit .media-edit__expanded .media-edit__thumbnail {
  object-fit: cover;
  object-position: 50% 50%;
  background-image: repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0), repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0);
  background-position: 0 0, 12px 12px;
  background-size: 24px 24px;
  width: 100%;
  height: 100%;
}

fieldset.media-edit .media-edit__expanded .media-edit__filename {
  text-align: center;
  flex: none;
}

fieldset.media-edit .media-edit__expanded .media-edit__picker-button-spinner svg {
  margin: 0;
}

fieldset.media-edit .media-edit__expanded.is-single {
  grid-template-columns: 1fr;
}

fieldset.media-edit .media-edit__expanded.is-single .media-edit__expanded-preview {
  aspect-ratio: 2;
}

fieldset.media-edit .media-edit__expanded .media-edit__picker-button {
  border-radius: var(--wpds-border-radius-md, 4px);
}

fieldset.media-edit .media-edit__expanded.is-empty .media-edit__picker-button {
  border-radius: var(--wpds-border-radius-sm, 2px);
}

fieldset.media-edit .media-edit__expanded.is-multiple:not(.is-empty) {
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}

@container (width <= 500px) {
  fieldset.media-edit .media-edit__expanded.is-multiple:not(.is-empty) {
    grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
  }
}

fieldset.media-edit .media-edit__expanded:not(.is-empty) .media-edit__picker-button {
  padding: 0;
}

fieldset.media-edit .media-edit__expanded:not(.is-empty) .media-edit__placeholder {
  aspect-ratio: var(--media-edit-expanded-multiple-aspect-ratio, 3/2);
  justify-content: center;
  align-items: center;
  display: flex;
}

.media-upload-modal .components-modal__header {
  padding-bottom: 8px;
}

.media-upload-modal .components-modal__frame.is-full-screen .components-modal__content {
  margin-bottom: 0;
}

.media-upload-modal .components-modal__content {
  padding: 0;
}

.media-upload-modal .dataviews-picker-wrapper > .dataviews__view-actions {
  padding-top: 8px;
}

.media-upload-modal .media-upload-modal__footer {
  background-color: inherit;
  z-index: 2;
  position: sticky;
  bottom: 0;
}

.media-upload-modal .media-upload-modal__footer.is-uploading .dataviews-picker-footer__bulk-selection {
  visibility: hidden;
}

.media-upload-modal .media-upload-modal__footer .dataviews-footer {
  z-index: auto;
  position: static;
}

.media-upload-modal .media-upload-modal__upload-status {
  background-color: var(--wp-dataviews-color-background, #fff);
  z-index: 1;
  align-items: center;
  gap: 8px;
  display: flex;
  position: absolute;
  top: 1px;
  bottom: 1px;
  left: 24px;
}

.media-upload-modal .media-upload-modal__upload-status .components-spinner {
  width: 16px;
  height: 16px;
  margin: 0;
}

.media-upload-modal__snackbar {
  bottom: var(--wpds-dimension-size-md, 32px);
  box-sizing: border-box;
  pointer-events: none;
  flex-direction: column;
  padding-inline: 16px;
  display: flex;
  position: fixed;
  left: 0;
  right: 0;
}

.media-upload-modal__snackbar .components-snackbar {
  margin-inline: auto;
}

.media-upload-modal__snackbar {
  z-index: 200000;
}

.media-upload-modal__snackbar > div {
  transform-origin: 0 !important;
  transform: none !important;
}

.media-upload-modal__upload-status__popover .components-popover__content {
  width: 320px;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__header {
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  display: flex;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__header h3 {
  font-size: 13px;
  font-weight: var(--wpds-typography-font-weight-emphasis, 600);
  margin: 0;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__list {
  max-height: 200px;
  margin: 0;
  padding: 0 0 4px;
  list-style: none;
  overflow-y: auto;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__item {
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 0;
  padding: 8px 16px;
  display: flex;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__item .components-spinner {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__filename {
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  font-size: 12px;
  overflow: hidden;
}

.spacepress-admin-media-modal .components-modal__content > div:not(.components-modal__header) {
  height: 100%;
}
`)),document.head.appendChild(e)}});function oT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Sv.useState)(!1),a=(0,GG.useRegistry)(),d=(0,Sv.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,rs.jsxs)(rs.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,rs.jsx)(Pp.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,$m.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,rs.jsx)(Pp.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let p=c.target.files;if(p){let f=Array.from(p);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,$m.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(qG.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,rs.jsx)(Pp.Button,{icon:f5,onClick:c,children:(0,$m.__)("Upload","spacepress-admin")})}),children:(0,rs.jsx)(UG.Suspense,{fallback:null,children:(0,rs.jsx)(HG,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(zG):zG(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,$m.__)("Media list","spacepress-admin")})})})]})}var UG,WG,Pp,Sv,$G,$m,GG,qG,rs,hde,zG,kv=u(()=>{"use strict";UG=l(V(),1),WG=l(Ra(),1),Pp=l(rt(),1),Sv=l(Ne(),1),$G=l(LG(),1),$m=l(Pe(),1);Ge();GG=l(Te(),1),qG=l(fo(),1);FG();jG();rs=l(T(),1),hde=e=>({...(0,$G.transformAttachment)(e),type:e.media_type}),zG=e=>hde(e);(0,WG.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>oT,10)});import{useEntityValidity as bde}from"@spacepress-admin/admin-toolkit";import{useParams as YG}from"@wordpress/route";function xde(){let e=YG({from:"/collections/$collection/$slug",shouldThrow:!1}),t=YG({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Ip.useSelect)(i=>{let s=i(Gm.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,Dc.jsx)(is.Suspense,{fallback:null,children:(0,Dc.jsx)(wde,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function yde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:p,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:w,object:b,map:x}=r,[y]=(0,is.useState)(()=>new i),{setIsEntityValid:R}=bde(),{lockPostSaving:v,unlockPostSaving:k,lockPostAutosaving:S,unlockPostAutosaving:C}=(0,Ip.useDispatch)(Gm.store),P=w(()=>f(e),[e]),{base:I,edited:M,pending:_}=(0,Ip.useSelect)(B=>{let H=B(rT.store);return{base:H.getEntityRecord("postType",t,n),edited:H.getEditedEntityRecord("postType",t,n),pending:H.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:A}=(0,Ip.useDispatch)(rT.store),{record:E,values:O,omit:N}=(0,is.useMemo)(()=>{let B=I&&M&&{...M,meta:{...x(b(I).meta??{}),...x(b(M).meta??{})}},H=P.kind==="ready"&&B?g(P.value,B):void 0;if(!o&&P.kind==="ready"&&H){let{role:W}=p(),U=m(P.value.columns,z=>c(z.create,W)),X=g(P.value,_??{});for(let[z,G]of Object.entries(U))H[z]==null&&!(z in X)&&(H[z]=G)}let D=P.kind==="ready"?[P.value.primaryKey,P.value.title??"",P.value.content??"",P.value.slug??"","status","publishedAt"]:[];return{record:B,values:H,omit:D}},[P,I,M,_,o,c,p,m,g,x,b]),L=a(P.kind==="ready"&&O?{fields:P.value.columns,values:O,objects:y,omit:N,editing:o}:void 0),F=L.valid;return(0,is.useEffect)(()=>{let B=`spacepress-fields:${e}/${n}`;return R(F),F||(v(B),S(B)),()=>{k(B),C(B),R(!0)}},[F,e,n,R,v,k,S,C]),E?(0,Dc.jsx)(Gm.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:P.kind!=="ready"?(0,Dc.jsx)(d,{state:P}):(0,Dc.jsx)(s,{fields:P.value.columns,editing:o,values:O??{},objects:y,jsonDrafts:L,omit:N,onChange:(B,H)=>{let D=h(P.value,{[B]:H});A("postType",t,n,{...D,...D.meta?{meta:{...x(b(_??{}).meta??{}),...b(D.meta??{})}}:{}})}})}):null}var is,KG,Gm,Ip,rT,Dc,wde,XG=u(()=>{"use strict";is=l(V(),1),KG=l(GE(),1),Gm=l(Ur(),1),Ip=l(Te(),1),rT=l(yt(),1),Dc=l(T(),1);wde=(0,is.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,Dc.jsx)(yde,{...n,collection:o,schemaMod:e})}}});(0,KG.registerPlugin)("spacepress-admin-content-fields",{render:xde})});import{unlock as vde}from"@spacepress-admin/admin-toolkit";var ZG,JG=u(()=>{"use strict";ZG=l(Ra(),1);(0,ZG.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=vde(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as eq}from"@spacepress-admin/admin-toolkit";function rq({postId:e,current:t}){let n=(0,Np.useSelect)(r=>{let i=r(Rv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=eq((0,Np.useDispatch)(Rv.store));return(0,ho.jsx)(No.DropdownMenu,{icon:YR,label:(0,Cn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,ho.jsx)(No.MenuGroup,{label:(0,Cn.sprintf)((0,Cn.__)("Current build %s","spacepress-admin"),t),children:(0,ho.jsx)(aq,{path:_de(e),infoOf:oq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function iq(){return(0,Np.useSelect)(t=>{let{getCurrentRevision:n}=eq(t(Rv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,ho.jsx)(No.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Cn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function sq({id:e,name:t}){let{createInfoNotice:n}=(0,Np.useDispatch)(nq.store),o=i=>!QG(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(QG(i))),n((0,Cn.sprintf)((0,Cn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,ho.jsx)(No.DropdownMenu,{icon:kR,label:(0,Cn.sprintf)((0,Cn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,ho.jsx)(No.MenuGroup,{label:(0,Cn.__)("Bring back text from","spacepress-admin"),children:(0,ho.jsx)(aq,{path:Sde(e),isDisabled:o,infoOf:s=>s.textGone?(0,Cn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Cn.__)("Made for earlier code","spacepress-admin"):s.versionId?oq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function aq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,qm.useState)(null),[s,a]=(0,qm.useState)(!1);return(0,qm.useEffect)(()=>{let d=new AbortController;return(0,tq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,ho.jsx)(No.MenuItem,{disabled:!0,children:(0,Cn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,ho.jsx)(ho.Fragment,{children:r.map(d=>(0,ho.jsx)(No.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,ho.jsx)(No.MenuItem,{disabled:!0,children:(0,Cn.__)("No saved revisions yet.","spacepress-admin")}):(0,ho.jsx)(No.Spinner,{})}var qm,tq,No,Np,Rv,Cn,nq,ho,oq,_de,Sde,QG,Cv=u(()=>{"use strict";qm=l(V(),1),tq=l(oo(),1),No=l(rt(),1),Np=l(Te(),1),Rv=l(Ur(),1),Cn=l(Pe(),1);Ge();nq=l(fo(),1),ho=l(T(),1),oq=({versionId:e})=>e?(0,Cn.sprintf)((0,Cn.__)("Build %s","spacepress-admin"),e):(0,Cn.__)("Build unknown","spacepress-admin"),_de=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",Sde=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",QG=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var oa=u(()=>{"use strict"});var Rde,MKe,wl=u(()=>{"use strict";oa();Rde=new Map([["published","publish"],["scheduled","future"]]),MKe=new Map([...Rde].map(([e,t])=>[t,e]))});var dq,Cde,vl=u(()=>{"use strict";dq=l(T(),1),Cde=l(V(),1)});var pq,Mp,VKe,Vc=u(()=>{"use strict";pq=l(T(),1),Mp=l(V(),1);wl();vl();VKe=(0,Mp.createContext)(null)});function yn(e,t="default",n){return{...Ede[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Ede,di=u(()=>{"use strict";Ede={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var uq,fq,jKe,aT=u(()=>{"use strict";uq=l(T(),1),fq=l(V(),1);di();jKe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var cT,ra,ZKe,dT=u(()=>{"use strict";cT=l(T(),1),ra=l(V(),1);di();wl();oa();Vc();aT();vl();ZKe=(0,ra.createContext)(null)});function pT(e,t){return t?t.kind==="text"?ia(e).trim()?[ia(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>pT(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>pT(e[n],o)):[]:[]}function Pv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>pT(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Mde({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},p=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,w=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Lr,label:`Move ${h} up`,disabled:m===0,onClick:()=>p(m,m-1)}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Ui,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>p(m,m+1)}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Us,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:mc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ee.jsx)(fT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(Xn,{...yn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Ee.jsx)(Xn.Icon,{icon:pc})," Add"]})]})}function uT(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function fT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,p={label:c,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(Mde,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ee.jsx)(fT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ee.jsx)(WE,{label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=ia(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(vz,{...p,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:ia(n),label:c,onSelect:f=>s(e,f)}),(0,Ee.jsx)(Em,{...p,label:`${c} address`,value:ia(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ee.jsx)(Em,{...p,type:"number",value:ia(n),onValueChange:f=>s(e,uT(f))});case"url":return(0,Ee.jsx)(Em,{...p,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ia(n),onValueChange:f=>s(e,f)});default:return(0,Ee.jsx)($E,{...p,rows:1,value:ia(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function Ade({keys:e,label:t,values:n,onChange:o,activePath:r}){let i=(0,bo.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(ii,{role:"group","aria-labelledby":i,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,a)=>(0,Ee.jsx)("textarea",{rows:1,value:ia(n[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${a+1} of ${e.length}`,onChange:d=>o(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function Ode({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)(Ade,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(fT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function Lde(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function Dde({shared:e,actions:t,children:n}){let o=(0,bo.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(pt,{icon:uw,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function Iv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onReveal:a,createItem:d,renderMedia:c,renderShared:p}){let f=(0,bo.useMemo)(()=>{let I=(t??[]).map(A=>A.map(E=>E.filter(O=>e[O])).filter(E=>E.length)).filter(A=>A.length),M=new Set(I.flat(2)),_=Object.keys(e).filter(A=>!M.has(A)).map(A=>[A]);return _.length?[...I,_]:I},[e,t]),[m,g]=(0,bo.useState)(null),[h,w]=(0,bo.useState)(""),b=(0,bo.useRef)(null),x=(0,bo.useRef)(null),y=f.length<2,R=y?0:m;(0,bo.useEffect)(()=>{i?.path===null&&g(null);let I=i?.path;if(!I)return;let M=f.findIndex(_=>_.flat().includes(Nde(I)));M>=0&&g(M)},[i,f]),(0,bo.useEffect)(()=>{i&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,R]),(0,bo.useEffect)(()=>{x.current&&(b.current?.querySelector(x.current)?.focus(),x.current=null)},[R]);let v=r?.map(I=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",I," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},I));if(!f.length)return v?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:v}):null;let k={onChange:s,createItem:d,renderMedia:c,activePath:i?.path??void 0},S=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function C(I){g(I),a?.(f[I].flat())}if(R===null||!f[R]){let I=h.trim().toLowerCase(),M=f.map((_,A)=>({index:A,shared:_.flat().every(E=>e[E]?.shared)&&_.flat().some(E=>!e[E].shared.alone),...Pv(_,e,o,A)})).filter(_=>_.search.includes(I));return(0,Ee.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,S,f.length>8&&(0,Ee.jsx)(Dw,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:w}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:M.map(_=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":_.index,onClick:()=>{x.current="h2",C(_.index)},children:[(0,Ee.jsx)("span",{children:_.title}),_.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(pt,{icon:uw,size:20})}),_.summary&&(0,Ee.jsx)("small",{children:_.summary})]})},_.index))}),!M.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let P=f[R];return(0,Ee.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,S,!y&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:dc,label:"All sections",onClick:()=>{x.current=`[data-section="${R}"]`,g(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:Pv(P,e,o,R).title}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Lr,label:"Previous section",disabled:R===0,onClick:()=>C(R-1)}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Ui,label:"Next section",disabled:R===f.length-1,onClick:()=>C(R+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:Lde(P,e).map(I=>{let M=I.lines.map(_=>(0,Ee.jsx)(Ode,{...k,keys:_,fields:e,values:o,required:n},_[0]));return I.shared?(0,Ee.jsx)(Dde,{shared:I.shared,actions:p?.(I.shared),children:M},I.lines[0][0]):M})},R)]})}var Ee,bo,Nde,ia,gq=u(()=>{"use strict";Ee=l(T(),1);Gt();Ge();bo=l(V(),1);di();Nde=e=>e.split(".")[0],ia=e=>typeof e=="string"||typeof e=="number"?String(e):""});var mT,Xm,Nv=u(()=>{"use strict";mT=l(T(),1),Xm=l(V(),1);di();wl();oa();aT();dT();Vc();vl()});var gT=u(()=>{"use strict";oa()});var hT,Zm,TXe,xq=u(()=>{"use strict";hT=l(T(),1),Zm=l(V(),1);di();gT();wl();oa();Vc();vl();TXe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var bT,Gde,xT=u(()=>{"use strict";bT=l(T(),1),Gde=l(V(),1);wl();oa();Nv();di();gT();Vc();vl()});var yT,Mv,yq=u(()=>{"use strict";yT=l(T(),1),Mv=l(V(),1);di();wl();oa();Nv();xT();Vc();vl()});var wq,vq=u(()=>{"use strict";wq=l(T(),1);di();vl()});var _q,Sq=u(()=>{"use strict";_q=l(T(),1);di()});var wT=u(()=>{"use strict";oa();wl();Vc();di();dT();gq();Nv();xq();yq();xT();vq();Sq()});var rn=bt((bZe,kq)=>{"use strict";kq.exports=window.wp.blockEditor});var Av,qde,vT,Vn,ss=u(()=>{"use strict";Av=l(V(),1),qde={on:!1,available:!1,body:null,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},vT=(0,Av.createContext)(qde),Vn=()=>(0,Av.useContext)(vT)});function Vv(e,t,n){if(!t.url)return t.alt||n.alt;if(sa(t.url)===sa(n.url))return t.alt;let o=Pq.get(sa(t.url));return t.alt&&t.alt===o?n.alt:(Ov(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Iq({at:e,url:t,alt:n,describe:o}){let r=(0,pi.useSyncExternalStore)(s=>(ST.add(s),()=>ST.delete(s)),()=>_T.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,ht.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,Qt.__)("Description of the new picture","spacepress-admin"),children:[(0,ht.jsx)("p",{role:"status",children:n?(0,Qt.sprintf)((0,Qt.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,Qt.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,ht.jsxs)("div",{children:[i&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Ov(e),o(i)},children:(0,Qt.sprintf)((0,Qt.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Ov(e),o("")},children:(0,Qt.__)("Clear it","spacepress-admin")}),(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Ov(e),children:n?(0,Qt.__)("Keep it","spacepress-admin"):(0,Qt.__)("Leave it empty","spacepress-admin")})]})]})}function Rq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Kde(e){let[t,n]=(0,pi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Rq(r.contentDocument,window.location.origin))),[o]=(0,pi.useState)(e);return(0,pi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Yde).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Rq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Bv({value:e,of:t,choose:n,back:o}){let r=Kde(Vn().links),[i,s]=(0,pi.useState)(!1),{createErrorNotice:a}=(0,Dv.useDispatch)(Tq.store),{library:d,upload:c}=(0,Dv.useSelect)(g=>({library:g(Cq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Eq.store).getSettings().mediaUpload}),[]);(0,pi.useEffect)(()=>{for(let g of d??[])Pq.set(sa(g.source_url),g.alt_text??"")},[d]);let p=(0,pi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(sa(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[sa(h.url),g.get(sa(h.url))??h]),...g]).values())},[r,d]),f=e&&sa(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,Qt.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,ht.jsxs)("div",{className:"studio-pictures",children:[(0,ht.jsxs)("header",{children:[(0,ht.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,Qt.__)("Back","spacepress-admin"),onClick:o,children:(0,ht.jsx)(Lv.Icon,{icon:Wi,size:18})}),(0,ht.jsx)("h2",{children:(0,Qt.__)("Pictures","spacepress-admin")}),c&&(0,ht.jsx)(Lv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,Qt.__)("Uploading","spacepress-admin"):(0,Qt.__)("Upload","spacepress-admin")})]}),t&&(0,ht.jsx)(Iq,{...t,url:e}),(0,ht.jsx)("ul",{children:p.map(({thumb:g,...h})=>(0,ht.jsx)("li",{children:(0,ht.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":sa(h.url)===f,onClick:()=>n(h),children:(0,ht.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!p.length&&d!==null&&(0,ht.jsx)("p",{className:"studio-hint",children:(0,Qt.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function Jm({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,ht.jsxs)(ht.Fragment,{children:[t&&(0,ht.jsx)("div",{className:"studio-picture",children:(0,ht.jsx)("img",{src:t,alt:""})}),(0,ht.jsxs)("div",{className:"studio-pair",children:[(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,Qt.__)("Replace","spacepress-admin"):(0,Qt.__)("Choose picture","spacepress-admin")}),t&&r&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,Qt.__)("Remove","spacepress-admin")})]}),e&&i&&(0,ht.jsx)(Iq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,ht.jsxs)("label",{className:"studio-row",children:[(0,ht.jsx)("span",{children:(0,Qt.__)("Describe","spacepress-admin")}),(0,ht.jsx)("input",{type:"text",value:n??"",placeholder:(0,Qt.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var pi,Lv,Cq,Dv,Eq,Qt,Tq,ht,_T,ST,Ov,Pq,sa,Yde,kT=u(()=>{"use strict";pi=l(V(),1),Lv=l(rt(),1),Cq=l(yt(),1),Dv=l(Te(),1),Eq=l(rn(),1),Qt=l(Pe(),1);Ge();Tq=l(fo(),1);ss();ht=l(T(),1),_T=new Map,ST=new Set,Ov=(e,t)=>{t?_T.set(e,t):_T.delete(e);for(let n of ST)n()},Pq=new Map,sa=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Yde=12});function Ap({label:e,className:t,children:n}){return(0,Mo.jsx)("div",{role:"group","aria-label":e,className:ee("studio-pill",t),children:n})}function aa({label:e,value:t,options:n,onChange:o,className:r}){return(0,Mo.jsx)("div",{role:"group","aria-label":e,className:ee("studio-segments",r),children:n.map(i=>(0,Mo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Nq,Hv,Mo,Mq,Aq,Oq,gt,as=u(()=>{"use strict";Nq=l(V(),1);Me();Hv=l(rt(),1),Mo=l(T(),1),Mq=(0,Mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Mo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Aq=(0,Mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Mo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),Oq=(0,Mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Mo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,Nq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Mo.jsx)(Hv.Tooltip,{text:n,delay:500,children:(0,Mo.jsxs)("button",{ref:d,type:"button",...a,className:ee("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Mo.jsx)(Hv.Icon,{icon:t,size:o}),s]})})})});function Lq({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(p=>p.includes(r))?.filter(p=>e[p]?.kind==="text"&&/ alt$/i.test(e[p].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,c=Object.entries(d??{}).filter(([p,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(p)&&typeof o.get(t,[a,p].filter(Boolean).join("."))!="object");return c.length===1?[a,c[0][0]].filter(Boolean).join("."):null}function Dq({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,xo.__)("On","spacepress-admin"),a=(0,xo.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),p=f=>o(t.kind==="boolean"?!!f:f);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:r}),(0,qe.jsx)("div",{children:d.length<=3?(0,qe.jsx)(aa,{label:r,value:c,onChange:p,options:d.map(f=>({...f,content:f.label}))}):(0,qe.jsx)("select",{"aria-label":r,value:c,onChange:f=>p(f.target.value),children:d.map(f=>(0,qe.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,qe.jsxs)("label",{className:"studio-row is-tall",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,qe.jsxs)("label",{className:"studio-row",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?uT(s.target.value):s.target.value)})]})}function Xde({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,qe.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,qe.jsxs)("header",{children:[(0,qe.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,qe.jsxs)("details",{children:[(0,qe.jsx)("summary",{children:n}),(0,qe.jsx)("ul",{children:o.map(r=>(0,qe.jsx)("li",{children:r},r))})]}):(0,qe.jsx)("p",{children:n})]})}function Zde({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(p=>/^\d+$/.test(p));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,c=p=>t.onChange(r,p);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:(0,xo.sprintf)((0,xo.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,qe.jsxs)("div",{role:"group","aria-label":(0,xo.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,qe.jsx)(gt,{icon:Lr,label:(0,xo.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(s.move(a,i,-1))}),(0,qe.jsx)(gt,{icon:Ui,label:(0,xo.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>c(s.move(a,i,1))}),(0,qe.jsx)(gt,{icon:Us,label:(0,xo.__)("Duplicate item","spacepress-admin"),onClick:()=>c(s.add(a,structuredClone(a[i]),i))}),(0,qe.jsx)(gt,{icon:mc,label:(0,xo.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>c(s.remove(a,i))})]})]})}function Bq(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{setField:d,whole:c,setWhole:p}=Vn(),f=(0,Vq.useRegistry)(),m=c==="all"?null:o,[g,h]=(0,la.useState)(null),[w,b]=(0,la.useState)(!1),x=(0,la.useRef)(o);(0,la.useEffect)(()=>{x.current!==o&&(h(null),b(!1),p(null)),x.current=o},[o,p]);let y=m?.path??null,R=y?n.field(r,y):void 0,v=R&&R.kind!=="list"&&R.kind!=="object"?R:void 0,k=v&&c!=="section"?v.label??null:null,S=(e.sections?.length??0)>1?e.sections.findIndex(F=>F.flat().includes(y?.split(".")[0]??"")):-1,C=S<0?void 0:Pv(e.sections[S],r,i,S).title;(0,la.useEffect)(()=>(d(k===null?null:{label:k,section:C}),()=>d(null)),[d,k,C]),(0,la.useEffect)(()=>{if(!y||!t)return;let F=CSS.escape(y),B=()=>{let D=t.querySelector(`[data-sp-edit-media="${F}"], [data-sp-edit="${F}"], [data-sp-edit-url="${F}"]`);D&&!D.hasAttribute("data-studio-chosen")&&D.setAttribute("data-studio-chosen","")};B();let H=new MutationObserver(B);return H.observe(t,{childList:!0,subtree:!0}),()=>{H.disconnect();for(let D of t.querySelectorAll("[data-studio-chosen]"))D.removeAttribute("data-studio-chosen")}},[y,t]);let P=F=>window.location.search+F,I=F=>String(n.get(i,F)??""),M=g&&Lq(e,g.path);if(g)return(0,qe.jsx)(Bv,{value:I(g.path)||g.value,back:()=>h(null),of:M?{at:P(g.path),alt:I(M),describe:F=>s(M,F)}:void 0,choose:({url:F,alt:B})=>{let H=M&&Vv(P(g.path),{url:I(g.path),alt:I(M)},{url:F,alt:B});if(!M||H===I(M))return g.choose(F);let D=g.path.split(".").slice(0,-1).join("."),W=U=>U.split(".").at(-1);if(D)return s(D,{...n.get(i,D),[W(g.path)]:F,[W(M)]:H});f.batch(()=>{s(g.path,F),s(M,H)})}});let _=(F,B,H)=>h({path:H,choose:B,value:F}),A=(0,qe.jsx)(Iv,{...a,active:m,fields:r,values:i,onChange:s,renderMedia:({value:F,label:B,onSelect:H})=>(0,qe.jsx)(Jm,{url:F||void 0,replace:()=>_(F,H,B)})}),E=Object.entries(r).filter(([F,B])=>(B.kind==="choice"||B.kind==="boolean")&&F!==y),O=Object.keys(r).length-(v?1:E.length);if(c==="section"&&v||!v&&(m?.path===null||(e.sections?.length??0)>1))return A;let N=y&&v?.kind==="media"?Lq(e,y):null,L=y&&v?.kind==="media"?String(n.get(i,y)??""):"";return(0,qe.jsxs)(qe.Fragment,{children:[e.held?.length?(0,qe.jsx)("p",{className:"studio-hint",children:(0,xo.sprintf)((0,xo.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,y&&v&&(v.kind==="media"?(0,qe.jsx)(Jm,{at:P(y),url:L||void 0,alt:N?String(n.get(i,N)??""):void 0,replace:()=>_(L,F=>s(y,F),y),remove:()=>s(y,""),describe:N?F=>s(N,F):void 0}):(0,qe.jsx)(Dq,{path:y,field:v,value:n.get(i,y),change:F=>s(y,F)})),y&&(0,qe.jsx)(Zde,{path:y,props:e}),v?.shared&&!v.shared.alone&&(0,qe.jsx)(Xde,{shared:v.shared,children:e.renderShared?.(v.shared)}),!v&&E.map(([F,B])=>(0,qe.jsx)(Dq,{path:F,field:B,value:i[F],change:H=>s(F,H)},F)),O>0&&(0,qe.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":w,onClick:()=>b(!w),children:w?(0,xo.__)("Hide other fields","spacepress-admin"):(0,xo.__)("All fields of this section","spacepress-admin")}),w&&A]})}var la,Vq,xo,qe,Hq=u(()=>{"use strict";la=l(V(),1);wT();Vq=l(Te(),1),xo=l(Pe(),1);Ge();ss();kT();as();qe=l(T(),1)});function epe(e){let{on:t,body:n}=Vn(),o={...e,renderMedia:Jde,renderShared:Qde};return t&&window.spInline?(0,sr.jsx)(Bq,{...o,inline:window.spInline,body:n}):(0,sr.jsx)(Iv,{...o})}var jv,RT,Fv,Fq,jq,sr,Jde,Qde,zq=u(()=>{"use strict";wT();jv=l(rn(),1),RT=l(Ra(),1),Fv=l(Pe(),1),Fq=l(Te(),1),jq=l(Ur(),1);Gt();Cv();Hq();ss();sr=l(T(),1),Jde=({value:e,onSelect:t})=>(0,sr.jsxs)(sr.Fragment,{children:[e&&(0,sr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,sr.jsx)(jv.MediaUploadCheck,{children:(0,sr.jsx)(jv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,sr.jsx)(Xn,{...yn("secondary","compact"),onClick:n,children:e?(0,Fv.__)("Replace image","spacepress-admin"):(0,Fv.__)("Choose image","spacepress-admin")})})})]}),Qde=({id:e,name:t})=>e?(0,sr.jsx)(sq,{id:e,name:t},e):null;(0,RT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,Fq.select)(jq.store).getCurrentPostType()==="sp_tsx_page"?(0,Fv.__)("Content","spacepress-admin"):e);(0,RT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,sr.jsx)(epe,{...t}))});function Uq(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function tpe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),Uq(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),Uq(r,i),o.append(i)}return o}function zv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function qq(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return tpe(e,n);if(!Gq.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=zv(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=qq(e,a);d&&r.append(d)}return r}function Yq(e){return Array.from(e.attributes).filter(({name:t})=>npe.test(t))}function Wq(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:p}of Yq(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,p);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function CT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function $q(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function ET(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function ope(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function rpe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,p){for(let f of Array.from(c.childNodes))if(f===r[0])p.append(s);else if(a.has(f)){let m=f,g=e.createElement(Gq.has(m.localName)?m.localName:"div");for(let{name:h,value:w}of Yq(m))g.setAttribute(h,w);p.append(g),d(m,g)}else if(!n){let m=qq(e,f);m&&p.append(m)}}return d(o.content,i),{root:i,page:s}}function ipe(e,t,n,o){let r=e.ownerDocument,i=rpe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),p=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,p?p.replaceWith(f):a.before(f),d.push(f);let m=CT(f,s),g=CT(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let k=v.dataset.spImageField;if(!k||!Object.hasOwn(o.fields,k))continue;let S=r.createElement("span");S.style.display="contents",v.replaceWith(S),h.push({target:S,field:k,kind:o.fields[k],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(S)}let w=new Set([s]);for(let v of d){w.add(v);for(let k of CT(v,s))w.add(k)}for(let v of w)if(!d.includes(v))for(let k of Array.from(v.children))w.has(k)||k.setAttribute("inert",""),k!==a&&k.setAttribute(k.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=ope(e,b);function y(v,k,S){return $q(e,v,C=>{let P=r.createComment("");C.before(P),b.set(C,P),k===a?ET(C,a,null):ET(C,k.parentNode,k);let I=Wq(C,S.slice(-1));return()=>{I(),b.delete(C),e.contains(C)&&ET(C,e,P),P.remove()}})}let R=[y(".is-root-container",a,g),y(".editor-visual-editor__post-title-wrapper",f,m)];return p&&R.push($q(e,".editor-visual-editor__post-title-wrapper > h1",v=>Wq(v,[p],!1))),o&&o.mount(h),()=>{R.forEach(v=>v()),x(),s.remove()}}function ape(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function cpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(lpe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Uv(e,t,n,o=!1,r){let i=TT(e,n);return i?.render(t,o,r),i?.dispose}function TT(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(x,y=!1,R){i=()=>{o?.();let v=x?ipe(e,x,y,R):void 0,k=ape(n);o=()=>{k(),v?.()}},d()}let a=!1;function d(){r||a||(i?.(),i=void 0)}function c(){r--,d()}function p(x){a=x.type==="compositionstart",a||setTimeout(d)}n.addEventListener("compositionstart",p),n.addEventListener("compositionend",p);let f=n.createElement("style");f.textContent=spe+`
		[data-sp-layout] button[data-sp-image] {
			display: block; position: relative; width: 100%; color: inherit; background: none;
			padding: 0; border: 0; cursor: pointer; font: inherit;
		}
		[data-sp-layout] button[data-sp-image="replace"] { height: 100% }
		[data-sp-layout] button[data-sp-image="add"] { border: 1px dashed currentColor; padding: 1rem }
		[data-sp-layout] button[data-sp-image]:is(:focus-visible, :hover) {
			outline: 2px solid var(--wp-admin-theme-color, currentColor); outline-offset: -3px;
		}
		.is-root-container > :is(.sp-inline-block, .sp-react-island-block) { max-width: none }
		/* Gutenberg centers blocks in a column of its own. Inside a component, its styles place them. */
		html :where(:is(.sp-inline-block, .sp-react-island-block) .wp-block) { max-width: none; margin-inline: 0 }
		/* Gutenberg breaks long words in every block. The site decides that for its components. */
		.is-root-container :is(.sp-inline-block, .sp-react-island-block) { overflow-wrap: inherit }
	`,t.length>0&&(f.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(f);let m,g=t.map(x=>{let y=n.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=cpe(n),c()},y.onerror=c,n.head.append(y),y}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",p),n.removeEventListener("compositionend",p),i=void 0,o?.(),f.remove(),m?.(),h&&e.classList.remove("spacepress-app");for(let x of g)x.onload=x.onerror=null,x.remove()}function b(x,y){return x===e&&y.length===t.length&&y.every((R,v)=>R===t[v])}return{matches:b,render:s,dispose:w}}function Wv(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var Gq,npe,spe,lpe,$v=u(()=>{"use strict";Gq=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));npe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;spe=`
	:where([data-sp-nested]) { all: unset !important; display: block !important; position: relative !important; pointer-events: auto !important }
	:where(.editor-visual-editor__post-title-wrapper[data-sp-nested]) { display: contents !important }
	:where([data-sp-nested])::before, :where([data-sp-nested])::after { content: none !important }
	/* A click beside the blocks is a click on the canvas. A reveal effect has no script here to end it. */
	[data-sp-wrapper] { pointer-events: none; opacity: 1 !important; visibility: visible !important }
	[data-sp-layout] button[data-sp-image] { pointer-events: auto }
	body[data-sp-focus] [data-sp-part] { display: none !important }
	body[data-sp-focus="deck"] [data-sp-wrapper] {
		display: block !important; width: 100% !important; max-width: none !important;
		margin: 0 !important; padding: 0 !important; border: 0 !important;
	}
`;lpe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function IT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Qm(e){return IT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function dpe(e){return IT(e)?Qm({...Qm(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function Xq({postType:e,postId:t,slot:n,interact:o}){let r=(0,Kv.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:p,writable:f,loaded:m}=(0,Kv.useSelect)(b=>{let x=b(Gv.store),y=x.getEntityRecord("postType",e,t),R=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&IT(y.meta)?y.meta:void 0,k=R&&Object.hasOwn(R,i)?R[i]:v?.[i],S=s==="media"&&typeof k=="number"&&k>0?x.getEntityRecord("postType","attachment",k):null;return{loaded:!!v,value:k,attachment:S,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?dpe(p):Qm(c):Qm(d),h=zv(g.src),w=h&&(0,Yv.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,PT.createPortal)(w,a):(0,Yv.jsx)(oT,{allowedTypes:["image"],render:({open:b})=>(0,PT.createPortal)((0,Yv.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,qv.__)("Replace image","spacepress-admin"):(0,qv.__)("Add image","spacepress-admin"),children:w||(0,qv.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!zv(x.url))return;let y=r.select(Kq.store),R=r.select(Gv.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||R.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=R.getEntityRecordEdits("postType",e,t)?.meta,{width:k,height:S}=Qm(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof k=="number"&&{width:k},...typeof S=="number"&&{height:S}};r.dispatch(Gv.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var PT,Kv,Gv,Kq,qv,Yv,Zq=u(()=>{"use strict";PT=l(Ne(),1),Kv=l(Te(),1),Gv=l(yt(),1),Kq=l(Ur(),1),qv=l(Pe(),1);kv();$v();Yv=l(T(),1)});import{speak as Qq}from"@wordpress/a11y";function NT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function eg(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!NT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function ppe({target:e,source:t,position:n,finish:o}){let r=(0,Wr.useSelect)(ls.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Wr.useDispatch)(ls.store),{setIsInserterOpened:c}=(0,Wr.useDispatch)(Xv.store),p=(0,Wr.useSelect)(w=>eg(w(ls.store),e,t,n),[e,t,n]);if(!p)return null;function f(){let w=eg(r,e,t,n);w&&(o(),t?(a([t],r.getBlockRootClientId(t),w.root,w.index),d(t),Qq((0,En.__)("Block moved.","spacepress-admin"))):c({rootClientId:w.root,insertionIndex:w.index}))}let m=()=>void s(p.root,p.marker),g=()=>void i(),h={before:t?(0,En.__)("Move before","spacepress-admin"):(0,En.__)("Insert before","spacepress-admin"),inside:t?(0,En.__)("Move inside","spacepress-admin"):(0,En.__)("Insert inside","spacepress-admin"),after:t?(0,En.__)("Move after","spacepress-admin"):(0,En.__)("Insert after","spacepress-admin")};return(0,Bn.jsx)(ui.MenuItem,{icon:{before:Lr,inside:fC,after:Ui}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function Jq({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Wr.useDispatch)(ls.store),i=(0,Wr.useSelect)(d=>d(ls.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Op.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Bn.jsxs)(ui.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,En.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Bn.jsx)(ls.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function eY(){let[e,t]=(0,Op.useState)(null),[n,o]=(0,Op.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Wr.useDispatch)(ls.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Wr.useDispatch)(Xv.store),d=(0,Wr.useSelect)(x=>x(Xv.store).isInserterOpened(),[]),{target:c,parent:p,children:f,canMove:m,validSource:g}=(0,Wr.useSelect)(x=>{let y=x(ls.store),R=y.getSelectedBlockClientId(),v=S=>y.getBlockEditingMode(S)!=="disabled",k=R&&v(R)?R:null;return{target:k,parent:k&&y.getBlockParents(k,!0).find(v),children:k&&n&&!y.areInnerBlocksControlled(k)?y.getBlockOrder(k):null,canMove:n&&k&&NT(y,k),validSource:!e||NT(y,e)}},[e,n]);(0,Op.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function w(){t(null),h()}function b(x){h(),r(x)}return(0,Bn.jsx)(ui.DropdownMenu,{label:e?(0,En.__)("Place block","spacepress-admin"):(0,En.__)("Block placement","spacepress-admin"),text:e?(0,En.__)("Place","spacepress-admin"):void 0,icon:Uy,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Bn.jsxs)(Bn.Fragment,{children:[c&&c!==e&&(0,Bn.jsxs)(ui.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Bn.jsx)(ppe,{target:c,source:e,position:x,finish:w},x)),!e&&m&&(0,Bn.jsx)(ui.MenuItem,{icon:Uy,info:(0,En.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),Qq((0,En.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,En.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Bn.jsx)(ui.MenuItem,{onClick:()=>{w(),r(e)},children:(0,En.__)("Cancel move","spacepress-admin")}),(0,Bn.jsxs)(ui.MenuGroup,{label:(0,En.__)("Select","spacepress-admin"),children:[p&&(0,Bn.jsx)(Jq,{id:p,choose:b}),f?.map((x,y)=>(0,Bn.jsx)(Jq,{id:x,index:y,choose:b},x)),(0,Bn.jsx)(ui.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,En.__)("Open List View","spacepress-admin")})]})]})})}var Op,ls,ui,Wr,Xv,En,Bn,MT=u(()=>{"use strict";Op=l(V(),1),ls=l(rn(),1),ui=l(rt(),1),Wr=l(Te(),1),Xv=l(Ur(),1),En=l(Pe(),1);Ge();Bn=l(T(),1)});var fi=bt((zZe,tY)=>{"use strict";tY.exports=window.wp.blocks});function upe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function nY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Lp.useState)(null),[s,a]=(0,Lp.useState)(null),d=(0,Dp.useSelect)(Zv.store),{selectBlock:c,duplicateBlocks:p,mergeBlocks:f}=(0,Dp.useDispatch)(Zv.store),{setIsListViewOpened:m}=(0,Dp.useDispatch)(AT.store),{order:g,current:h,multiple:w,canDuplicate:b,listOpen:x}=(0,Dp.useSelect)(v=>{let k=v(Zv.store),S=k.getBlockOrder(),C=k.getSelectedBlockClientId(),I=[C&&k.getBlockHierarchyRootClientId(C),s,S[n??0],S[0]].find(_=>_!=null&&S.includes(_)),M=I&&k.getBlockName(I);return{order:S,current:I,multiple:k.hasMultiSelection(),canDuplicate:M&&k.getBlockEditingMode(I)==="default"&&(0,Jv.hasBlockSupport)(M,"multiple",!0)&&k.canInsertBlockType(M,""),listOpen:v(AT.store).isListViewOpened()}},[s,n]),y=(r??t)&&!w;if((0,Lp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Lp.useLayoutEffect)(()=>{if(!y||!h)return;let v=e.ownerDocument,k=v.createElement("style"),S='[data-block="'+CSS.escape(h)+'"]';k.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${S}) > [data-block]:not(${S}) { display: none !important }
			.is-root-container > ${S} { margin-block: 0 !important }
		`,t&&(k.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${S} ),
				.is-root-container:has(> ${S}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${S} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${S}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${S} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(k),e.dataset.spFocus=t?"deck":"section";let C=P=>{if(P.defaultPrevented||P.isComposing||P.key!=="Backspace"&&P.key!=="Delete")return;let I=P.key==="Backspace",M=I?-1:1;if(!d.getAdjacentBlockClientId(h,M))return;let _=upe(v,I);if(!_||_!==h&&d.getBlockRootClientId(_)!==h)return;let A=_!==h&&d.getAdjacentBlockClientId(_,M);if(A&&I)return;P.preventDefault();let E=d.getBlockName(_);A&&E&&d.canRemoveBlock(_)&&d.canRemoveBlock(A)&&(0,Jv.getBlockType)(E)?.merge&&f(_,A)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),k.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+S)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,f]),!h||g.length<2&&!y&&!t)return null;let R=g.indexOf(h);return(0,$r.jsxs)("div",{className:"spacepress-section-focus",children:[(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:dC,label:t?(0,cs.__)("Focus slide","spacepress-admin"):(0,cs.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,$r.jsxs)($r.Fragment,{children:[(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:dc,label:t?(0,cs.__)("Previous slide","spacepress-admin"):(0,cs.__)("Previous section","spacepress-admin"),disabled:R===0,onClick:()=>void c(g[R-1],null)}),(0,$r.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,cs.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,$r.jsxs)("span",{"aria-live":"polite",children:[R+1," / ",g.length]})}),(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:If,label:t?(0,cs.__)("Next slide","spacepress-admin"):(0,cs.__)("Next section","spacepress-admin"),disabled:R===g.length-1,onClick:()=>void c(g[R+1],null)}),o&&b&&(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:FC,label:t?(0,cs.__)("Duplicate slide","spacepress-admin"):(0,cs.__)("Duplicate section","spacepress-admin"),onClick:()=>void p([h])})]})]})}var Lp,Zv,Jv,Dp,AT,cs,$r,oY=u(()=>{"use strict";Lp=l(V(),1),Zv=l(rn(),1),Jv=l(fi(),1),Dp=l(Te(),1),AT=l(Ur(),1),cs=l(Pe(),1);Ge();Gt();$r=l(T(),1)});var tg=bt((GZe,rY)=>{"use strict";rY.exports=window.wp.preferences});function t1(e){return(0,e1.useSelect)(t=>!!t(OT.store).get(Bp,e),[e])}function aY(e,t,n,o){let[r,i]=(0,da.useState)("design"),[s,a]=(0,da.useState)(!1);(0,da.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function p(m){m!=="interact"&&i(m),a(m==="interact")}(0,da.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
				.editor-visual-editor__post-title-wrapper { display: none !important; }
				/* Gutenberg's room to scroll past the last block. A component's page ends at its footer. */
				body.editor-styles-wrapper::after { height: revert-layer; }
				/* The page is one block, so a frame around the selected block says nothing. */
				.is-root-container > .sp-inline-block::after { display: none !important; }
				body.editor-styles-wrapper .is-root-container,
				body.editor-styles-wrapper .is-root-container > .sp-inline-block {
					max-width: none !important;
					padding: 0;
					margin: 0;
				}
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,da.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=fpe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=t1("markFields");return(0,da.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:p,exit:()=>a(!1)}}function lY({mode:e,choose:t}){let n={content:{icon:c5,title:(0,ca.__)("Content","spacepress-admin"),info:(0,ca.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Za,title:(0,ca.__)("Design","spacepress-admin"),info:(0,ca.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:Kd,title:(0,ca.__)("Interact","spacepress-admin"),info:(0,ca.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Vp.jsx)(_l.DropdownMenu,{label:(0,ca.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:nr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Vp.jsx)(_l.MenuGroup,{children:["content","design","interact"].map(r=>(0,Vp.jsx)(_l.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function cY({body:e,exit:t}){return(0,da.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Vp.jsx)("div",{className:"spacepress-interact-exit",children:(0,Vp.jsx)(_l.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ca.__)("Back to editing","spacepress-admin")})})}var da,_l,ca,e1,OT,Vp,Bp,Bc,iY,sY,Qv,fpe,LT=u(()=>{"use strict";da=l(V(),1),_l=l(rt(),1),ca=l(Pe(),1);Ge();e1=l(Te(),1),OT=l(tg(),1),Vp=l(T(),1),Bp="spacepress-admin";(0,e1.dispatch)(OT.store).setDefaults(Bp,{markFields:!0,pageStyles:!0});Bc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",iY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",sY="[data-sp-shared][data-sp-shared]",Qv=":not(:focus-visible, :hover, [data-sp-revealed])",fpe=`
	${Bc} [data-sp-edit] { cursor: text }
	${Bc} :is([data-sp-edit], [data-sp-edit-media], ${iY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Bc} :is([data-sp-edit], [data-sp-edit-media])${Qv},
	body[data-sp-mark-fields] ${Bc} ${iY}${Qv} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Bc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Qv} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Bc} ${sY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Bc} ${sY}${Qv} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function DT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function fY(e,t){return t.isValid&&DT(e,t.clientId)&&(0,Ao.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>fY(e,n))}function dY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>DT(e,i)))return{};let o=new Set(t.filter(i=>(0,Ao.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Ao.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&fY(e,s)&&e.getBlockParents(i).every(a=>DT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function pY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Ao.createBlock)(e,o)}function mY(e){let[t,n]=(0,Hc.useState)(!1),[o]=(0,Hc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,wn.jsxs)(wn.Fragment,{children:[(0,wn.jsx)(at,{variant:"minimal",tone:"neutral",icon:qd,label:(0,pa.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,wn.jsx)(mpe,{names:o,...e,close:()=>n(!1)})]}):null}function mpe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,Hc.useState)(""),[s,a]=(0,Hc.useState)(),d=(0,ng.useSelect)(Hp.store),{insertBlocks:c}=(0,ng.useDispatch)(Hp.store),p=(0,ng.useSelect)(b=>dY(b(Hp.store),e),[e]),f=Object.entries(p).flatMap(([b,x])=>{let y=(0,Ao.getBlockType)(b);if(!y)return[];let R=x&&(Ao.getBlockLabel??Ao.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,R].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:R,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,Hc.useMemo)(()=>m&&pY(m.name,m.block),[m?.name,m?.block]),h=(0,uY.useRefEffect)(b=>Wv(b,".block-editor-block-preview__content iframe",x=>Uv(x,t,n,!0)),[t,n]);function w(){let b=dY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),R=pY(m.name,b[m.name]);o(),c([(0,Ao.cloneSanitizedBlock)(R)],x,y,!0,null)}return(0,wn.jsx)(Fp.Modal,{title:(0,pa.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,wn.jsxs)("div",{className:"spacepress-components",children:[(0,wn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,wn.jsx)(Fp.SearchControl,{label:(0,pa.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,wn.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:y})=>(0,wn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,y&&y!==x&&(0,wn.jsx)("span",{children:y})]},b))})]}),g?(0,wn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,wn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,wn.jsx)(Hp.BlockPreview,{blocks:g},m.name)}),(0,wn.jsx)(Fp.Button,{variant:"primary",onClick:w,children:(0,pa.sprintf)((0,pa.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,wn.jsx)("p",{role:"status",children:r?(0,pa.__)("No matching components.","spacepress-admin"):(0,pa.__)("No components can be inserted here.","spacepress-admin")})]})})}var Hc,Hp,Ao,uY,Fp,ng,pa,wn,gY=u(()=>{"use strict";Hc=l(V(),1),Hp=l(rn(),1),Ao=l(fi(),1),uY=l(tr(),1);$v();Fp=l(rt(),1),ng=l(Te(),1),pa=l(Pe(),1);Ge();Gt();wn=l(T(),1)});import{errorMessage as gpe}from"@spacepress-admin/admin-toolkit";function bY({postId:e,postType:t}){let[n,o]=(0,Fc.useState)(!1);return t!=="page"?null:(0,Tn.jsxs)(Tn.Fragment,{children:[(0,Tn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Us,label:(0,Gr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,Tn.jsx)(hpe,{postId:e,close:()=>o(!1)},e)]})}function hpe({postId:e,close:t}){let[n,o]=(0,Fc.useState)(""),[r,i]=(0,Fc.useState)(""),[s,a]=(0,Fc.useState)(!1),[d,c]=(0,Fc.useState)(""),[p,f]=(0,Fc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,hY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(gpe(g,(0,Gr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,Tn.jsx)(ds.Modal,{title:p?(0,Gr.__)("Draft created","spacepress-admin"):(0,Gr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:p?(0,Tn.jsxs)(Tn.Fragment,{children:[(0,Tn.jsx)("p",{children:(0,Gr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Tn.jsx)(ds.Button,{variant:"primary",href:p,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Gr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Tn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,Tn.jsx)("p",{children:(0,Gr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Tn.jsx)(ds.Notice,{status:"error",isDismissible:!1,children:d}),(0,Tn.jsx)(ds.TextControl,{label:(0,Gr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,Tn.jsx)(ds.TextControl,{label:(0,Gr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Gr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Tn.jsx)(ds.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Gr.__)("Create draft","spacepress-admin")})]})})}var Fc,hY,ds,Gr,Tn,xY=u(()=>{"use strict";Fc=l(V(),1),hY=l(oo(),1),ds=l(rt(),1);Ge();Gr=l(Pe(),1);Gt();Tn=l(T(),1)});import{SiteIconBackButton as bpe}from"@spacepress-admin/admin-toolkit";function BT(){if(ai()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(fl()??"/")}function wY({postType:e}){let t=Rp();return(0,yY.useSelect)(o=>!!o(Le).getDashboardContext().inplace,[])?(0,n1.jsx)(gt,{icon:Wi,label:(0,VT.__)("Back to page","spacepress-admin"),onClick:BT}):t?t.compact?(0,n1.jsx)(gt,{icon:Wi,label:(0,VT.__)("Go back","spacepress-admin"),onClick:()=>Nc("admin")}):null:(0,n1.jsx)(bpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!yv()})}var yY,VT,n1,HT=u(()=>{"use strict";yY=l(Te(),1),VT=l(Pe(),1);Ge();ta();mv();zm();go();ns();as();n1=l(T(),1)});import{unlock as RY}from"@spacepress-admin/admin-toolkit";function TY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function _Y(e,t){return TY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function PY(e,t,n){let o=(0,ps.useSelect)(L=>L(Le).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,Pn.useState)(null),[a,d]=(0,Pn.useState)(null),c=t1("pageStyles"),[p,f]=(0,Pn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,ps.useSelect)(L=>{let F=m&&L(CY.store).getEntityRecord("postType",e,t);return{status:F&&"status"in F?F.status:void 0,slug:F&&"slug"in F?F.slug:void 0}},[m,e,t]),w=m&&p?.postId===t&&p.postType===e?p:null,b=(0,Pn.useMemo)(()=>w?.styles.length?w.styles:r?.styles??wpe,[w,r]);(0,Pn.useEffect)(()=>{if(!m)return;let L=new AbortController;return(0,SY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:L.signal}).then(F=>{L.signal.aborted||f(F)}).catch(()=>{L.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>L.abort()},[t,e,m,g,h]);let x=(0,Pn.useRef)(null),y=(0,ps.useSelect)(L=>{if(r?.block==null||x.current===r)return null;let F=L(mi.store);return F.getCurrentPostType()!==e||String(F.getCurrentPostId())!==t?null:L(o1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:R}=(0,ps.useDispatch)(o1.store),v=(0,ps.useSelect)(L=>{let F=L(o1.store);return!n&&e==="sp_tsx_page"&&!F.hasSelectedBlock()?F.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:k}=(0,ps.useDispatch)(xpe),{on:S}=Vn(),C=(0,Pn.useRef)(null);(0,Pn.useEffect)(()=>{!v||C.current===t||(C.current=t,R(v,null),!S&&window.matchMedia("(min-width: 782px)").matches&&k("core","edit-post/block"))},[v,t,R,k,S]);let[P,I]=(0,Pn.useState)([]),M=(0,Pn.useRef)(void 0);(0,Pn.useLayoutEffect)(()=>{if(I([]),!i||!c||!w&&!r){M.current?.dispose(),M.current=void 0;return}M.current?.matches(i,b)||(M.current?.dispose(),M.current=TT(i,b)),M.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:I}:void 0)},[i,r,w,c,b]);let _=(0,Pn.useRef)(null),A=(0,Pn.useRef)(null),E=(0,jp.useRefEffect)(L=>()=>{M.current?.dispose(),M.current=void 0;let B=Array.from(L.querySelectorAll(".is-root-container > [data-block]")).findIndex(H=>H.matches(".is-selected, .has-child-selected"));A.current=B<0?null:B},[]),O=(0,jp.useRefEffect)(L=>{if(!(!w&&!r))return Wv(L,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',F=>{let B=c?Uv(F,w?.layout,b):void 0,H=A.current??r?.block??null;_.current=H;let D=H===null?void 0:_Y(F,H);return()=>{D?.(),B?.()}})},[c,r,w,b]),N=(0,jp.useRefEffect)(L=>{let F=_.current;if(F!=null)return _.current=null,_Y(L,F);if(r?.block==null||x.current===r)return;let B=()=>{x.current=r};return TY(L,()=>w&&y?L.querySelector('[data-block="'+y+'"]'):null,H=>{H.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),y&&R(y,null)},B)},[r,w,y,R]);return{page:r,site:w,pageStyles:b,images:P,body:i,setBody:s,deck:a===r,styleRef:E,focusRef:N,revisionsRef:O}}function IY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=Vn(),d=(0,jp.useViewportMatch)("medium"),c=(0,ps.useSelect)(g=>RY(g(mi.store)).isRevisionsMode(),[]),p=t1("pageStyles"),{toggle:f}=(0,ps.useDispatch)(EY.store),m=!!t?.layout||n.length>0;return(0,Ut.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Sl.__)("Page editing","spacepress-admin"),children:[e?(0,Ut.jsx)(at,{variant:"minimal",tone:"neutral",icon:Wi,label:(0,Sl.__)("Back to page","spacepress-admin"),onClick:BT}):s,a.available&&!c&&(d?(0,Ut.jsx)(kY.Button,{size:"compact",onClick:a.showStudio,children:(0,Sl.__)("Back to Space Canvas","spacepress-admin")}):(0,Ut.jsx)(at,{variant:"minimal",tone:"neutral",icon:js,label:(0,Sl.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Ut.jsx)(lY,{...i}),!d&&!c&&(0,Ut.jsxs)(Ut.Fragment,{children:[(0,Ut.jsx)(mi.EditorHistoryUndo,{size:"compact"}),(0,Ut.jsx)(mi.EditorHistoryRedo,{size:"compact"})]}),(0,Ut.jsxs)(ype,{children:[i.mode==="content"&&(0,Ut.jsx)(vY,{scope:Bp,name:"markFields",label:(0,Sl.__)("Mark editable text","spacepress-admin")}),m&&(0,Ut.jsx)(vY,{scope:Bp,name:"pageStyles",label:(0,Sl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Ut.jsx)(at,{variant:"minimal",tone:"neutral",icon:tp,label:(0,Sl.__)("Use page styles","spacepress-admin"),"aria-pressed":p,onClick:()=>void f(Bp,"pageStyles")}),e&&o&&!i.fixed&&(0,Ut.jsx)(nY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Ut.jsxs)(Ut.Fragment,{children:[o&&(0,Ut.jsx)(mY,{layout:t?.layout,styles:n}),(0,Ut.jsx)(eY,{})]}),t?.canCopyPage&&(0,Ut.jsx)(bY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Ut.jsx)(rq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Ut.jsx)(mi.PostLastRevision,{})]})}var Pn,SY,kY,mi,o1,ps,CY,jp,Sl,EY,Ut,xpe,vY,ype,wpe,NY=u(()=>{"use strict";Pn=l(V(),1),SY=l(oo(),1);$v();MT();oY();LT();gY();Cv();xY();HT();ss();kY=l(rt(),1);Gt();Ge();mi=l(Ur(),1),o1=l(rn(),1),ps=l(Te(),1),CY=l(yt(),1),jp=l(tr(),1),Sl=l(Pe(),1),EY=l(tg(),1);go();Ut=l(T(),1),{interfaceStore:xpe,MoreMenuPreferenceItem:vY,ViewMoreMenuGroup:ype}=RY(mi.privateApis);wpe=[]});var AY=bt((CJe,MY)=>{"use strict";MY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function jc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ua.get(Hn(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>jc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&r1 in t.meta&&(o.meta={...t.meta,[r1]:n.document});for(let[i,s]of Object.entries(n.params))if(DY.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?zc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function _pe(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>DY.includes(i)||i.startsWith("c_"))?ua.set(Hn(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ua.delete(Hn(e,t.id))}function l1(e,t){ua.clear();let n=e.select(zp.store);for(let o of t){if(!o.params||o.stale)continue;let r=ar(o);ua.set(Hn(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(zp.store).receiveEntityRecords("postType",r,[jc(r,i)])}}function rg(e){let t=og();if(ua.clear(),!e)return;let n=e.select(zp.store);for(let o of t){let r=ar(o);n.hasEntityRecord("postType",r,o.id)&&(0,i1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(zp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(zp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var i1,s1,zp,Up,a1,vpe,LY,r1,DY,ua,Hn,og,ar,zc,OY,FT,VY,c1=u(()=>{"use strict";i1=l(oo(),1),s1=l(fi(),1),zp=l(yt(),1),Up={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},a1=Object.fromEntries(Object.entries(Up).map(([e,t])=>[t,e])),vpe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,LY=/"_rev":"(?:[^"\\]|\\.)*"/,r1="_crdt_document",DY=["title","content","excerpt"],ua=new Map,Hn=(e,t)=>e+"/"+t,og=()=>Array.from(ua.values()),ar=e=>a1[e.rest],zc=(e,t)=>typeof t=="string"?e.replace(LY,()=>'"_rev":'+JSON.stringify(t)):e;OY=e=>(0,s1.serialize)((0,s1.parse)(e.replace(LY,'"_rev":""'))),FT=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||OY(e)===OY(t));i1.default.use((e,t)=>{let n=ua.size&&!e.bare?vpe.exec(e.path??""):null;if(!n)return t(e);let o=a1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(p=>jc(o,p)):jc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(p=>jc(o,p)):jc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ua.get(Hn(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(FT(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(_pe(o,s,i,a),jc(o,a)))});VY=({rest:e,id:t})=>(0,i1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function kpe(e,t){let n=HY.get(e);if(n?.content===t)return n.text;let o=zY((0,ig.__unstableSerializeAndClean)((0,ig.parse)(t)));return HY.set(e,{content:t,text:o}),o}function Uc(e,t,n,o,r){let i=e.select(d1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,ig.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function p1(e,t,n){let o=e.select(d1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=FY.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;FY.set(s,d);let p=Object.entries(i).filter(([f,m])=>{let g=Spe(r[f]);if(f!=="content")return(0,jY.default)(BY(g),BY(m));let h=Uc(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&zY(h)===kpe(s,g)});p.length&&e.dispatch(d1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(p))}var ig,d1,jY,Spe,BY,zY,HY,FY,sg=u(()=>{"use strict";ig=l(fi(),1),d1=l(yt(),1),jY=l(AY(),1);c1();Spe=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,BY=e=>{if(!e||typeof e!="object")return e;let{[r1]:t,...n}=e;return n},zY=e=>zc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),HY=new Map;FY=new Map});import{useNavigate as Rpe}from"@wordpress/route";import{errorMessage as Cpe}from"@spacepress-admin/admin-toolkit";function GY({close:e}){let t=(0,Wc.useRegistry)(),n=Rpe(),{createSuccessNotice:o}=(0,Wc.useDispatch)($Y.store),{clearEntityRecordEdits:r}=(0,Wc.useDispatch)(m1.store),i=(0,Wc.useSelect)(w=>w(m1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:w,name:b,key:x,title:y})=>w==="postType"&&x!==void 0&&Object.hasOwn(UY,b)?[{name:b,key:x,title:y||(0,lr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,u1.useState)(""),[p,f]=(0,u1.useState)(!1),[m,g]=(0,u1.useState)("");async function h(){if(!(p||!s.length)){f(!0),g("");try{let w=t.select(m1.store),{id:b}=await(0,f1.default)({path:WY,method:"POST",data:{title:d.trim()}});for(let{name:x,key:y}of s){let R=w.getEntityRecordNonTransientEdits("postType",x,y),v="content"in R?{...R,content:Uc(t,x,y,R.content,Sn(x))}:R;await(0,f1.default)({path:`/wp/v2/${UY[x]}/${y}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,f1.default)({path:`${WY}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:y}of s)Sn(x)||(ci.delete(x+"/"+y),r("postType",x,y))}),e(),s.some(({name:x})=>Sn(x))){o((0,lr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(w){g(Cpe(w,(0,lr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,gi.jsx)(kl.Modal,{title:(0,lr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{p||e()},isDismissible:!p,children:(0,gi.jsxs)("form",{className:"spacepress-share-review",onSubmit:w=>{w.preventDefault(),h()},children:[(0,gi.jsx)("p",{children:(0,lr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,gi.jsx)("ul",{children:s.map(w=>(0,gi.jsx)("li",{children:w.title},w.name+w.key))}),a>0&&(0,gi.jsx)("p",{children:(0,lr.sprintf)((0,lr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,gi.jsx)(kl.Notice,{status:"error",isDismissible:!1,children:m}),(0,gi.jsx)(kl.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,lr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,lr.__)("June programme","spacepress-admin"),disabled:p}),(0,gi.jsx)(kl.Button,{type:"submit",variant:"primary",isBusy:p,disabled:p||!s.length,children:(0,lr.__)("Share","spacepress-admin")})]})})}var u1,f1,kl,m1,Wc,lr,$Y,gi,UY,WY,qY=u(()=>{"use strict";u1=l(V(),1),f1=l(oo(),1),kl=l(rt(),1),m1=l(yt(),1),Wc=l(Te(),1),lr=l(Pe(),1),$Y=l(fo(),1);wr();sg();ns();gi=l(T(),1),UY={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},WY="/spacepress-admin/v1/reviews"});import{unlock as Epe}from"@spacepress-admin/admin-toolkit";function JY(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function YY(e){let t=String(e.id);return{key:ts("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,XY.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,ZY.__)("(no title)","spacepress-admin"),path:JY(e.link,e.status),saved:e.modified_gmt??""}}function QY({postType:e,postId:t},n,o){let r=n&&Rl(e),i=(0,Wp.useRegistry)(),[s,a]=(0,cr.useState)(1),[d,c]=(0,cr.useState)(""),p=ts(e,t),{records:f,more:m,loading:g}=(0,Wp.useSelect)(C=>{let P=[];if(!r)return{records:P,more:!1,loading:!1};let I=C(ag.store),M=N=>["postType","page",N],_=jT,A=!1;for(let N=1;N<=s;N++)_={...jT,page:N,...d&&{search:d}},P.push(...I.getEntityRecords(...M(_))??[]),A||=!I.hasFinishedResolution("getEntityRecords",M(_));let E=new Set(P.map(({id:N})=>N));for(let N of[p,...o]){let L=N.startsWith("page/")?Number(N.slice(5)):0,F=L&&!E.has(L)&&I.getEntityRecord("postType","page",L);F&&P.push(F)}let O=Epe(I).getEntityRecordsPermissions("postType","page",P.map(({id:N})=>N));return{records:P.filter((N,L)=>O[L]?.update),more:(I.getEntityRecordsTotalPages(...M(_))??1)>s,loading:A}},[r,s,d,p,o]),[{react:h,unused:w},b]=(0,cr.useState)({react:[],unused:[]}),[x,y]=(0,cr.useState)(0);(0,cr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,zT.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:P,unused:I})=>b({react:P,unused:I}),()=>{}),()=>C.abort()},[r,x]);let R=(0,Wp.useSelect)(C=>{let P=Rl(e)&&C(ag.store).getEntityRecord("postType",e,t);return P&&"modified_gmt"in P?String(P.modified_gmt):""},[e,t]),v=(0,cr.useMemo)(()=>{let C=[];for(let P of f)w.includes(P.id)||C.push(YY(P));for(let{path:P,title:I,id:M,link:_}of h)C.push({key:M===null?"route:"+P:ts(g1,M),postType:g1,id:M===null?null:String(M),title:I,link:_,path:JY(_,"publish"),status:"publish",saved:""});return C.map(P=>P.key===p&&R?{...P,saved:R}:P).sort(Ppe)},[f,h,w,p,R]),k=(0,cr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let P=h.find(({link:M})=>M===C.link)?.path,I=await(0,zT.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:P}});return y(M=>M+1),{postType:I.postType,postId:String(I.id)}},[h]),S=(0,cr.useCallback)(async C=>{let P=A=>A.path!==null&&lg(A.path)===lg(C),I=v.find(P),M=C.split("/").filter(Boolean).pop();return I||!M?I:(await i.resolveSelect(ag.store).getEntityRecords("postType","page",{...jT,slug:M}))?.map(YY).find(P)},[v,i]);return{pages:v,resolve:k,find:S,loading:g,more:m,loadMore:()=>a(C=>C+1),search:(0,KY.useDebounce)(C=>{c(C),a(1)},250)}}function eK(){let e=(0,Wp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(ag.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?ts(g1,s):ts(r,i))}return Array.from(n).sort().join("|")},[]);return(0,cr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var cr,zT,ag,Wp,KY,XY,ZY,g1,Rl,Tpe,jT,lg,Ppe,h1=u(()=>{"use strict";cr=l(V(),1),zT=l(oo(),1),ag=l(yt(),1),Wp=l(Te(),1),KY=l(tr(),1),XY=l(sv(),1),ZY=l(Pe(),1);ns();g1="sp_tsx_page",Rl=e=>e==="page"||e===g1,Tpe=50,jT={per_page:Tpe,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};lg=e=>e.replace(/\/*$/,"/"),Ppe=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Ipe}from"@wordpress/route";import{errorMessage as Npe,useRouter as Mpe}from"@spacepress-admin/admin-toolkit";function Ape(e,t,n){let o=(0,$c.useRegistry)(),r=(0,dr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,dr.useEffect)(()=>{if(!e)return;let i=o.select(cg.store),s=(c,p)=>Object.keys({...c,...p}).every(f=>c[f]===p[f]||typeof c[f]=="function"&&typeof p[f]=="string"),a=({name:c,id:p})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,p)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,p)}};for(let c of ci.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:p,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||Sn(p)||ci.has(p+"/"+f))continue;let m={name:p,id:f},g=a(m);ci.set(p+"/"+f,{record:m,...g,base:tK(g.saved)})}for(let c of ci.values()){let{edits:p,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=tK(m.saved)),!(s(p,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,cg.store)},[e,o])}function iK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Rl(i),d=eK(),c=QY(e,a,d),{pages:p,resolve:f}=c,[m,g]=(0,dr.useState)(null),h=(0,$c.useRegistry)(),w=Mpe(),b=Ipe(),{createErrorNotice:x,createInfoNotice:y}=(0,$c.useDispatch)(rK.store),R=ts(i,s),v=(0,dr.useCallback)(async _=>{let A=r(_.postType,_.postId);SG(w.state.location.pathname,w.buildLocation({to:A}).pathname),await b({to:A,viewTransition:!1})},[r,b,w]),k=(0,dr.useCallback)(async _=>{if(_.key!==R){g(_.key);try{await v(await f(_))}catch(A){x(Npe(A,(0,dg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[R,v,f,x]),S=(0,dr.useCallback)(()=>{let _=h.select(cg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return PG(R,_);let A=h.select(oK.store);IG(R,t,_,E=>{let O=A.getBlockAttributes(E)?.url;return typeof O=="string"?O:void 0})},[t,R,i,s,n,h]);(0,dr.useEffect)(()=>a?wv(S):void 0,[a,S]);let C=({name:_,id:A})=>{if(_!=="sp_tsx_text")return Rl(_)?{postType:_,postId:String(A)}:null;let E=window.spComponentText?.page?.(Number(A));return E?{postType:"sp_tsx_page",postId:String(E)}:null},P=(0,$c.useSelect)(_=>{let A=a&&_(cg.store).getEntityRecord("postType",i,s);return A&&typeof A=="object"&&"tsxShared"in A&&Array.isArray(A.tsxShared)?A.tsxShared:void 0},[a,i,s]),I=_=>{let A=p.find(E=>E.key===ts(_.postType,_.postId))?.title;v(_).then(()=>{A&&y((0,dg.sprintf)((0,dg.__)("Showing the change on %s","spacepress-admin"),A),{type:"snackbar",id:"sp-undo-page"})})},M=(0,dr.useRef)(I);return M.current=I,(0,dr.useEffect)(()=>a?fI(_=>{let[A,E]=_.split("/");_!==R&&Rl(A)&&M.current({postType:A,postId:E})}):void 0,[a,R]),Ape(a,_=>{if(_.name==="sp_tsx_text"&&P?.some(({id:E})=>E===Number(_.id)))return!0;let A=C(_);return!A||ts(A.postType,A.postId)===R},_=>{let A=C(_);A&&I(A)}),{...c,enabled:a,unsaved:d,key:R,opening:m,open:k,capture:S}}var dr,nK,oK,cg,$c,dg,rK,tK,sK=u(()=>{"use strict";dr=l(V(),1),nK=l(oo(),1),oK=l(rn(),1),cg=l(yt(),1),$c=l(Te(),1),dg=l(Pe(),1),rK=l(fo(),1);wr();h1();ns();tK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;nK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!Sn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&ci.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function dK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(cK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(b1)&&ug(o))?n:[]}function UT(e,t){let n=dK(e);if(n.length)return n.flatMap((r,i)=>UT(r,`${t}.${i}`));let o=qr((ug(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function pK(e){for(;e?.children.length===1&&!e.children[0].matches(b1);)e=e.children[0];let t=Array.from(e?.children??[]).filter(cK),n=t.filter(ug);return e&&dK(e).length?UT(e,"drawn"):(n.length?n:t).flatMap((o,r)=>UT(o,"drawn"+r))}function Dpe(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&WT(o))?n:[]}function $T(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>Lpe.test(f)&&typeof m=="string"&&qr(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(qr(i));let a=Dpe(e);if(a.length)return a.flatMap(f=>$T(f,t));let d=qr(WT(e)?.attributes.content)||uK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),p=c&&ug(c);return s(qr(p?.textContent)||qr(n.alt)||us(r,!0))}var aK,pg,Ope,us,qr,b1,Lpe,ug,lK,cK,WT,uK,fg=u(()=>{"use strict";aK=l(fi(),1),pg=l(Pe(),1),Ope={"core/paragraph":()=>(0,pg.__)("Text","spacepress-admin"),"core/image":()=>(0,pg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,pg.__)("Buttons","spacepress-admin")},us=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,pg.__)("Section","spacepress-admin"):Ope[e]?.()??(0,aK.getBlockType)(e)?.title??e,qr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},b1="h1, h2, h3, h4",Lpe=/^(title|heading|headline|name)$/i,ug=e=>e.matches(b1)?e:e.querySelector(b1),lK=e=>{let t=ug(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=qr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},cK=e=>e.getBoundingClientRect().height>0;WT=e=>e.name==="core/heading"&&qr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??WT(n),void 0),uK=e=>qr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||uK(n),"")});function gK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function x1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?fa(qT,o):[];return i.push(...[...fa(".studio-zoom",o),...fa(Vpe)].filter(s=>s.left<t.right+$p&&s.right>t.left-$p)),{top:Math.max(r.top,...fa(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+$p,bottom:Math.min(r.bottom,gK(),...i.map(({top:s})=>s))-$p,left:Math.max(r.left,...(n?[]:fa(".studio-outline",o)).map(({right:s})=>s))+$p,right:Math.min(r.right,...(n?[]:fa(qT,o)).map(({left:s})=>s))-$p}}function GT(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function hK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,mK.useSelect)(p=>p(fK.store).getSelectedBlockClientId(),[]),s=(0,hi.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,hi.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,hi.useCallback)(()=>{let p=a.current,{clientId:f,narrow:m}=s.current,g=n?.ownerDocument.defaultView?.frameElement,h=f&&n?.querySelector(`[data-block="${f}"]`),w=h&&(h.querySelector("[data-studio-chosen]")??h);if(!n||!t||!g||!w||p.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let b=g.getBoundingClientRect(),x=b.width/(g.offsetWidth||1),y=({left:L,right:F,top:B,bottom:H})=>({left:b.left+L*x,right:b.left+F*x,top:b.top+B*x,bottom:b.top+H*x}),R=y(w.getBoundingClientRect()),v=Bpe(n,h),{x:k,y:S}=p.point,C=v?y(v):p.mode==="pointer"?y({left:k-2,right:k+2,top:S-12,bottom:S+12}):null,P=fa(".studio-block-tools",t),I={left:Math.min(R.left,...P.map(({left:L})=>L)),right:R.right,top:Math.min(R.top,...P.filter(({bottom:L})=>L<=R.top+2).map(({top:L})=>L)),bottom:R.bottom},M=x1(t,I,m);if(M.bottom-M.top<24)return;let _=p.mode==="pointer"&&C?GT(C.top,C.bottom,M.top,M.bottom,[C.top,C.bottom]):GT(I.top,I.bottom,M.top,M.bottom,C?[C.top,C.bottom]:[I.top,I.top+M.bottom-M.top]),A=I.right-I.left>M.right-M.left?R:I,E=p.mode==="pointer"&&C?C:A,O=GT(E.left,E.right,M.left,M.right,C?[C.left,C.right]:[E.left,E.left+M.right-M.left]);if(O>1&&s.current.makeRoom()&&(O=0),Math.abs(_)<1&&Math.abs(O)<1)return;let N=p.mode==="caret"||m||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:_,left:O,behavior:N?"instant":"smooth"})},[n,t]),c=(0,hi.useCallback)((p,f)=>{let m=a.current;performance.now()<m.quiet||(m.mode=p,clearTimeout(m.timer),m.timer=window.setTimeout(d,f))},[d]);return(0,hi.useEffect)(()=>{let p=a.current;p.browsing=!1,p.follow=performance.now()+1500,!(!e||!i||p.down||performance.now()-p.pressed<Gp)&&c("block",Gp)},[e,i,c]),(0,hi.useEffect)(()=>{if(!e||!n||!t)return;let p=n.ownerDocument,f=a.current,m=()=>{f.down=!1,f.browsing=!0,f.follow=0,clearTimeout(f.timer)},g=y=>{Object.assign(f,{down:!0,browsing:!1,pressed:performance.now(),point:{x:y.clientX,y:y.clientY},follow:0}),clearTimeout(f.timer)},h=()=>{f.down&&(f.down=!1,c("pointer",Gp))},w=()=>{f.browsing=!1,f.follow=performance.now()+1500,f.pressed=-1/0},b=()=>{f.down||performance.now()>f.follow||performance.now()-f.pressed<Gp||c("caret",0)},x=()=>{w(),b()};p.addEventListener("pointerdown",g,!0);for(let y of[p,window])y.addEventListener("pointerup",h,!0),y.addEventListener("pointercancel",m,!0);return p.addEventListener("keydown",w,!0),p.addEventListener("input",x,!0),p.addEventListener("selectionchange",b),p.addEventListener("touchmove",m,{passive:!0}),t.addEventListener("touchmove",m,{passive:!0}),p.addEventListener("wheel",m,{passive:!0}),t.addEventListener("wheel",m,{passive:!0}),()=>{clearTimeout(f.timer),p.removeEventListener("pointerdown",g,!0);for(let y of[p,window])y.removeEventListener("pointerup",h,!0),y.removeEventListener("pointercancel",m,!0);p.removeEventListener("keydown",w,!0),p.removeEventListener("input",x,!0),p.removeEventListener("selectionchange",b),p.removeEventListener("touchmove",m),t.removeEventListener("touchmove",m),p.removeEventListener("wheel",m),t.removeEventListener("wheel",m)}},[e,n,t,c]),(0,hi.useEffect)(()=>{let p=t?.parentElement;if(!e||!t||!p)return;let f=document.documentElement,m=a.current,g=()=>{let{narrow:R}=s.current,v=R?fa(qT,p)[0]:void 0,k=fa(".studio-zoom",p)[0],S=Math.max(0,window.innerHeight-gK());if(p.toggleAttribute("data-keyboard",S>80),f.style.setProperty("--studio-keyboard",S+"px"),f.style.setProperty("--studio-below",Math.round(S+(v?.height??(R&&k?k.height+10:0)))+"px"),m.down||m.browsing)return;let C=performance.now()-m.pressed<2*Gp,P=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(C&&!R?"pointer":P&&!C?"caret":"block",C?Gp:30)},h=new ResizeObserver(g),w=()=>{h.disconnect();for(let R of p.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))h.observe(R)},b=new MutationObserver(w);b.observe(p,{childList:!0}),w();let x=document.querySelector(".spacepress-admin-notices__snackbar"),y=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&g()});return x&&y.observe(x,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",g),window.visualViewport?.addEventListener("scroll",g),()=>{h.disconnect(),b.disconnect(),y.disconnect(),window.visualViewport?.removeEventListener("resize",g),window.visualViewport?.removeEventListener("scroll",g),f.style.removeProperty("--studio-keyboard"),f.style.removeProperty("--studio-below")}},[e,t,n,c]),(0,hi.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[])}function Bpe(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var hi,fK,mK,$p,Gp,qT,Vpe,fa,YT=u(()=>{"use strict";hi=l(V(),1),fK=l(rn(),1),mK=l(Te(),1),$p=8,Gp=340,qT=".studio-inspector, .studio-notes",Vpe=".spacepress-admin-notices__snackbar .components-snackbar",fa=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as KT}from"@wordpress/a11y";function bK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let p=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return p?.width&&p.height?p:null},a=[],d=c=>{let p=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=p.indexOf(n);if(c&&!p.length){let g=s(c),h=g&&eg(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}p.forEach((g,h)=>{let w=s(g),b=x=>{if(!w)return;let y=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),R=y?null:eg(e,g,n,x);if(!y&&!R)return;let v=x==="after";a.push({to:R,beside:g,position:x,line:f?{x:v?w.right+4:w.left-4,y:w.top,width:0,height:w.height}:{x:w.left,y:Math.max(2,v?w.bottom+6:w.top-6),width:w.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===p.length-1&&h!==m&&b("after")})};return d(""),a}function Hpe(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function Fpe(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function yK({body:e,index:t,clientId:n,label:o}){let r=(0,y1.useSelect)(ZT.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,y1.useDispatch)(ZT.store),[c,p]=(0,Yr.useState)(null),[f,m]=(0,Yr.useState)(null),g=(0,Yr.useRef)(null),h=(0,Yr.useRef)(null),w=(0,Yr.useRef)(null),b=(0,Yr.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,y=_=>{b.current=_,m(_)},R=_=>{let A=_?b.current?.to:null;w.current=null,s(),p(null),y(null),A&&(a([n],r.getBlockRootClientId(n)??"",A.root,A.index),d(n,null),KT((0,bi.__)("Block moved.","spacepress-admin")))},v=(0,Yr.useRef)(R);v.current=R,(0,Yr.useEffect)(()=>{if(!c)return;let _=document.querySelector(".studio");_?.setAttribute("data-dragging",c);let A=O=>{O.key==="Escape"&&(O.preventDefault(),O.stopImmediatePropagation(),v.current(!1),KT((0,bi.__)("The block stays where it was.","spacepress-admin")))},E=e.ownerDocument;return window.addEventListener("keydown",A,!0),E.addEventListener("keydown",A,!0),()=>{_?.removeAttribute("data-dragging"),window.removeEventListener("keydown",A,!0),E.removeEventListener("keydown",A,!0)}},[c,e]),(0,Yr.useEffect)(()=>{let _=document.querySelector(".studio-stage");if(c!=="pointer"||!_||!x)return;let A=!!_.closest("[data-narrow]"),E=[],O=-1/0,N=requestAnimationFrame(function L(F){let B=w.current;if(!B)return;let H=x.getBoundingClientRect(),D=H.width/(x.offsetWidth||1);F-O>300&&(E=bK(r,e,n),O=F);let W=(B.y-H.top)/D,U=Fpe(Hpe(r,e,n,W)?E.filter(({to:q})=>q):E,(B.x-H.left)/D,W);if((U?.beside!==b.current?.beside||U?.position!==b.current?.position||U?.line.y!==b.current?.line.y||U?.line.x!==b.current?.line.x)&&y(U),g.current){let{offsetWidth:q,offsetHeight:ce}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-q-28))}px, ${Math.min(B.y,window.innerHeight-ce-28)}px)`}let{top:X,bottom:z}=x1(_,{left:B.x,right:B.x},A),G=Math.min(90,(z-X)/6),J=B.y<X+G?B.y-X-G:B.y>z-G?B.y-z+G:0;J&&_.scrollBy(0,Math.max(-14,Math.min(14,J/4))),N=requestAnimationFrame(L)});return()=>cancelAnimationFrame(N)},[c,e,r,n,x]);function k(_){if(_.button!==0||!_.isPrimary)return;_.currentTarget.setPointerCapture(_.pointerId);let A={x:_.clientX,y:_.clientY};w.current={id:_.pointerId,...A,from:A}}function S(_){let A=w.current;A?.id===_.pointerId&&(Object.assign(A,{x:_.clientX,y:_.clientY}),!(c||Math.hypot(A.x-A.from.x,A.y-A.from.y)<4)&&(p("pointer"),i([n])))}function C(_,A){w.current?.id===_.pointerId&&(c?R(A):w.current=null)}function P(_){if(c==="pointer")return;let A={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[_.key];if(_.key==="Enter"||_.key===" "){if(_.preventDefault(),c)return R(!0)}else if(!A||!c)return;_.preventDefault(),_.stopPropagation();let E=bK(r,e,n),O=b.current?E.findIndex(({beside:L,position:F})=>L===b.current.beside&&F===b.current.position):E.findIndex(({to:L})=>!L),N=E[Math.min(E.length-1,Math.max(0,O+(A??0)))];N&&(p("keys"),y(N),M(N),KT(N.to?I(N):(0,bi.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function I({beside:_,position:A}){let E=e.querySelector(`[data-block="${_}"]`),O=E&&lK(E)||us(r.getBlockName(_),!r.getBlockRootClientId(_));return(0,bi.sprintf)({before:(0,bi.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,bi.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,bi.__)("After \u201C%s\u201D","spacepress-admin")}[A],O)}function M({line:_}){let A=document.querySelector(".studio-stage");if(!A||!x)return;let E=x.getBoundingClientRect(),O=E.width/(x.offsetWidth||1),{top:N,bottom:L}=x1(A,{left:E.left,right:E.right},!!A.closest("[data-narrow]")),F=E.top+_.y*O;(F<N+20||F>L-20)&&A.scrollBy({top:F-(N+L)/2,behavior:"instant"})}return(0,fs.jsxs)(fs.Fragment,{children:[(0,fs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,bi.__)("Drag to move","spacepress-admin"),"aria-description":(0,bi.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:k,onPointerMove:S,onPointerUp:_=>C(_,!0),onPointerCancel:_=>C(_,!1),onKeyDown:P,onBlur:()=>{c==="keys"&&R(!1)},children:(0,fs.jsx)(xK.Icon,{icon:eC,size:16})}),c==="pointer"&&(0,XT.createPortal)((0,fs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,fs.jsx)("small",{children:I(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,XT.createPortal)((0,fs.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:JT(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Yr,XT,ZT,xK,y1,bi,fs,JT,wK=u(()=>{"use strict";Yr=l(V(),1),XT=l(yr(),1),ZT=l(rn(),1),xK=l(rt(),1),y1=l(Te(),1),bi=l(Pe(),1);Ge();MT();fg();YT();fs=l(T(),1),JT=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function zpe(e,t,n){let[o,r]=(0,w1.useState)(null),i=(0,qp.useSelect)(s=>t?s(mg.store).getBlocks():null,[t]);return(0,w1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:p,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===p&&h.y===f&&h.width===m&&h.height===g?h:{x:p,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Upe(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Wpe({body:e,clientId:t,close:n}){let o=(0,qp.useSelect)(mg.store),{insertBlock:r}=(0,qp.useDispatch)(mg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,ma.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let p=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,ma.createBlock)("core/buttons",{},[(0,ma.createBlock)("core/button")]):c==="core/group"?(0,ma.createBlock)(c,{layout:{type:"default"}},[(0,ma.createBlock)("core/heading"),(0,ma.createBlock)("core/paragraph")]):(0,ma.createBlock)(c,p&&window.spInline?.empty({...p,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),Upe(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,pr.jsxs)(Kr.NavigableMenu,{role:"menu","aria-label":(0,ms.__)("Add below","spacepress-admin"),children:[(0,pr.jsx)(Kr.MenuGroup,{children:jpe.filter(({name:c,top:p})=>s(c)&&(!p||!i)).map(({name:c,label:p,icon:f})=>(0,pr.jsx)(Kr.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:p()},c))}),a.length>0&&(0,pr.jsx)(Kr.MenuGroup,{label:(0,ms.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,pr.jsx)(Kr.MenuItem,{onClick:()=>d(c),children:us(c)},c))})]})}function v1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,qp.useSelect)(f=>{let m=f(mg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",w=g?m.getBlockRootClientId(g):null;return{clientId:g,root:w,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(w??void 0)}},[]),c=zpe(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let p=us(s,i==="");return(0,pr.jsxs)("div",{role:"toolbar","aria-label":p,className:"studio-block-tools",style:c?JT(t,c):void 0,children:[d&&(0,pr.jsx)(Kr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,pr.jsx)("button",{type:"button","aria-label":(0,ms.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,pr.jsx)(Kr.Icon,{icon:pc,size:16})}),renderContent:({onClose:f})=>(0,pr.jsx)(Wpe,{body:e,clientId:r,close:f})}),a&&(0,pr.jsx)(yK,{body:e,index:t,clientId:r,label:p},r)]})}var w1,mg,ma,Kr,qp,ms,pr,jpe,QT=u(()=>{"use strict";w1=l(V(),1),mg=l(rn(),1),ma=l(fi(),1),Kr=l(rt(),1),qp=l(Te(),1),ms=l(Pe(),1);Ge();wK();fg();as();pr=l(T(),1),jpe=[{name:"core/heading",label:()=>(0,ms.__)("Heading","spacepress-admin"),icon:Aq,top:!1},{name:"core/paragraph",label:()=>(0,ms.__)("Text","spacepress-admin"),icon:Oq,top:!1},{name:"core/button",label:()=>(0,ms.__)("Button","spacepress-admin"),icon:PR,top:!1},{name:"core/image",label:()=>(0,ms.__)("Picture","spacepress-admin"),icon:$s,top:!1},{name:"core/group",label:()=>(0,ms.__)("Section","spacepress-admin"),icon:e5,top:!0},{name:"core/icon",label:()=>(0,ms.__)("Icon","spacepress-admin"),icon:ep,top:!1}]});import{unlock as $pe}from"@spacepress-admin/admin-toolkit";function SK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&gu(),i=`${t}/${n}`,s=(0,nP.useSelect)(S=>S(tP.store).getCurrentUser()?.id,[]),a=(0,nP.useSelect)(S=>r?oP(S(tP.store),t,n):void 0,[r,t,n]),[d,c]=(0,In.useState)([]),[p,f]=(0,In.useState)([]),[m,g]=(0,In.useState)(()=>!b0(i));(0,In.useEffect)(()=>{let S=()=>g(!b0(i));return S(),Ts(S)},[i]);let h=(0,In.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||p.length>0,(0,In.useEffect)(()=>(m0(r&&m?i:null),()=>m0(null)),[r,m,i]);let w=(0,In.useRef)(null),b=(0,In.useRef)(()=>{});(0,In.useEffect)(()=>{if(!r||!Number(n))return c([]);let S=0,C=!0,P=(A,E=!1)=>(0,eP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Zc,post:A},keepalive:E}),I=async()=>{clearTimeout(S);let A=h.current.busy?_K:Gpe;try{let{allowed:E,people:O,versions:N}=await P(Number(n));if(!C)return;E||Yg(i),c(O),bI(O.map(({tab:L})=>L)),O.length&&(A=_K),w.current!==null&&w.current!==N&&h.current.onVersions(),w.current=N}catch(E){if(!C)return;let O=qpe(E);if(O===404)return;(O===401||O===403)&&Yg(i),c([])}document.visibilityState==="visible"&&(S=window.setTimeout(()=>void I(),A))},M=()=>{document.visibilityState==="visible"&&I()},_=()=>void P(0,!0).catch(()=>{});return b.current=M,I(),document.addEventListener("visibilitychange",M),window.addEventListener("pagehide",_),()=>{C=!1,clearTimeout(S),document.removeEventListener("visibilitychange",M),window.removeEventListener("pagehide",_)}},[r,n,i]),(0,In.useEffect)(()=>r?()=>void(0,eP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Zc,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",y=(0,In.useRef)(new Map),R=(0,In.useCallback)(()=>{let S=x?Ea(i,s):[],C=!1;for(let{client:I,shared:M}of S)C||=y.current.has(I)&&y.current.get(I)!==M?.versions,y.current.set(I,M?.versions);C&&h.current.onVersions();let P=new Map;for(let{client:I,info:M}of S){let _=M.id??I;P.set(_,{user:_,name:M.name,avatar:M.avatar_urls?.["48"]??"",color:_1(_),page:i,here:!0})}f(I=>{let M=Array.from(P.values());return JSON.stringify(I)===JSON.stringify(M)?I:M})},[x,i,s]);(0,In.useEffect)(()=>(R(),Ts(R)),[R]);let v=p.length>0;(0,In.useEffect)(()=>{v&&b.current()},[v]);let k=[...p];if(r&&m)for(let{user:S,name:C,avatar:P,page:I}of d)S!==s&&!k.some(M=>M.user===S)&&k.push({user:S,name:C,avatar:P,color:_1(S),page:I,here:!1});return{enabled:r,access:m,connection:a,people:k,page:i}}var In,eP,tP,nP,vK,_1,Yp,Gpe,_K,oP,qpe,gg=u(()=>{"use strict";In=l(V(),1),eP=l(oo(),1),tP=l(yt(),1),nP=l(Te(),1);wr();vK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],_1=e=>vK[e%vK.length],Yp=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",Gpe=12e3,_K=5e3,oP=(e,t,n)=>$pe(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,qpe=e=>e?.data?.status});function RK({person:e,size:t=22}){let[n,o]=(0,kK.useState)(!1);return(0,Zn.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":Yp(e.color)},children:e.avatar&&!n?(0,Zn.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function S1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,Zn.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,Nn.sprintf)((0,Nn.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,Zn.jsx)(RK,{person:o,size:16},o.user)),n.length>3&&(0,Zn.jsxs)("small",{children:["+",n.length-3]})]}):null}function CK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,Nn.__)("Another page","spacepress-admin");return(0,Zn.jsx)(ga.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Zn.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,Nn.sprintf)((0,Nn._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,Zn.jsx)(RK,{person:d},d.user)),e.length>3&&(0,Zn.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,Zn.jsxs)(ga.NavigableMenu,{role:"menu","aria-label":(0,Nn.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,Zn.jsxs)(ga.MenuGroup,{label:(0,Nn.sprintf)((0,Nn.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,Zn.jsx)(ga.MenuItem,{onClick:()=>{s(),o(a)},children:(0,Nn.sprintf)((0,Nn.__)("Go to %s","spacepress-admin"),a.name)}),(0,Zn.jsx)(ga.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,Nn.sprintf)((0,Nn.__)("Stop following %s","spacepress-admin"),a.name):(0,Nn.sprintf)((0,Nn.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,Zn.jsx)("p",{className:"studio-hint",children:(0,Nn.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var kK,ga,Nn,Zn,k1=u(()=>{"use strict";kK=l(V(),1),ga=l(rt(),1),Nn=l(Pe(),1);gg();Zn=l(T(),1)});function R1(){return(0,TK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,EK.__)("Unsaved changes","spacepress-admin")})}function Ype(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function C1({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,PK.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:Ype(e,t)},onLoad:i=>n?.(i.currentTarget)})}var EK,TK,PK,E1=u(()=>{"use strict";EK=l(Pe(),1),TK=l(T(),1),PK=l(V(),1)});function Zpe(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(Xpe,(c,p)=>Number(p)*T1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function Jpe(e){let t=e.contentDocument?.documentElement;if(!t)return T1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(Kpe,Math.max(120,Math.ceil(o)))}function rP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,Zpe(n,i),t(Jpe(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,p=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(p);f.observe(n.body,{childList:!0,subtree:!0}),p();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function IK(e,t,n,o){let[r,i]=(0,hg.useState)(null),[s,a]=(0,hg.useState)(null);return(0,hg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,p=c.createElement("style");p.dataset.studio="",p.textContent=Qpe,c.head.append(p);let f=rP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(w),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),w=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(w),f(),p.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var hg,T1,Kpe,Xpe,gs,Qpe,iP=u(()=>{"use strict";hg=l(V(),1),T1=640,Kpe=2e4,Xpe=/(-?\d*\.?\d+)[sld]?vh\b/g;gs="var(--studio-line, 1.5px)",Qpe=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; touch-action: pan-x pan-y; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${gs} solid var(--studio-blue) !important; outline-offset: calc(${gs} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${gs} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${gs} * 2);
	}
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${gs} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${gs} * 2) !important;
	}
	/* The page looks as visitors see it. What can be changed shows under the pointer. */
	.is-root-container :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]):not(:hover, :focus-visible, [data-sp-revealed], [data-studio-chosen]) { outline-color: transparent !important; }
	/* A React page is one block, so its frame says nothing. */
	body[data-sp-editor-mode="content"] .is-root-container > .block-editor-block-list__block:only-child:is(.is-selected, :hover) { outline: 0 !important; }
	.components-resizable-box__handle { display: none !important; }
	/* Its own button to add a block, except where a page or a section has none yet. */
	.block-list-appender:not(:only-child) { display: none !important; }
	.is-root-container [data-studio-chosen] { outline: ${gs} solid var(--studio-blue) !important; outline-offset: calc(${gs} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	/* Notes have a panel of their own. The page keeps its width while they are open. */
	:root:root { padding-inline-end: 0 !important; min-height: 0 !important; }
	/* A name over a caret covers the line above it. The studio puts a face in the margin. */
	.collaborators-overlay-user-label, .collaborators-overlay-block-label-anchor { display: none !important; }
	.is-root-container [data-studio-noted] { outline: calc(${gs} * 1.3) dashed var(--studio-blue) !important; outline-offset: calc(${gs} * 2) !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function tue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,MK.useDispatch)(AK.store),r=e.path===null?"":e.link,i=(0,NK.useCopyToClipboard)(r,()=>void o((0,Jn.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Vt.jsxs)("div",{className:"studio-board__tools",children:[(0,Vt.jsx)(gt,{icon:Kd,size:16,label:(0,Jn.sprintf)((0,Jn.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Vt.jsx)(gt,{ref:i,icon:Wf,size:16,label:(0,Jn.sprintf)((0,Jn.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Vt.jsx)(hs.DropdownMenu,{icon:MC,label:(0,Jn.sprintf)((0,Jn.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Vt.jsxs)(hs.MenuGroup,{children:[r&&(0,Vt.jsx)(hs.MenuItem,{icon:$i,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,Jn.__)("Open live page","spacepress-admin")}),(0,Vt.jsx)(hs.MenuItem,{icon:Kd,iconPosition:"left",onClick:()=>{s(),t()},children:(0,Jn.__)("Preview","spacepress-admin")}),n&&(0,Vt.jsx)(hs.MenuItem,{icon:or,iconPosition:"left",onClick:()=>{s(),n()},children:(0,Jn.__)("Page settings","spacepress-admin")})]})})]})}function nue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:p,open:f,preview:m,openTools:g}){let[h,w]=(0,Cl.useState)(T1),b=(0,Cl.useRef)(void 0);(0,Cl.useEffect)(()=>()=>b.current?.(),[]);let x=s??h;return(0,Cl.useEffect)(()=>p(e.key,x),[p,e.key,x]),(0,Vt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:eue(t,x),"aria-label":e.title,children:[(0,Vt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Vt.jsx)(hs.Icon,{icon:Gi,size:15}),(0,Vt.jsx)("span",{className:"studio-board__name",children:e.title}),d&&(0,Vt.jsx)(R1,{}),(0,Vt.jsx)(S1,{people:c,page:e.key}),e.path===null&&(0,Vt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,Jn.__)("Scheduled","spacepress-admin"):(0,Jn.__)("Draft","spacepress-admin")}),(0,Vt.jsx)(tue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,Vt.jsxs)("div",{className:"studio-board__sheet",children:[(0,Vt.jsx)(C1,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:h},onLoad:y=>{b.current?.(),b.current=rP(y,w)}}),(!i||!a)&&(0,Vt.jsx)("button",{type:"button",onClick:y=>{let R=y.currentTarget.getBoundingClientRect();f(y.detail?(y.clientY-R.top)/R.height*x:0)},"aria-label":(0,Jn.sprintf)((0,Jn.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function OK({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:p,preview:f,openTools:m}){let{pages:g,key:h,unsaved:w}=e,b=(0,Cl.useRef)(new Map),x=y=>((!i||y.key!==h||!b.current.has(y.key))&&b.current.set(y.key,a(y)),b.current.get(y.key)??null);return(0,Vt.jsx)(Vt.Fragment,{children:g.map((y,R)=>(o||y.key===h)&&(0,Vt.jsx)(nue,{page:y,index:o?R:0,copy:x(y),home:y.path!==null&&y.path===t,width:r,active:y.key===h,editorHeight:y.key===h?s:void 0,editable:n.editable,unsaved:w.has(y.key),people:d,onHeight:c,open:v=>p(y,R,v),preview:()=>f(y),openTools:m},y.key))})}var Cl,hs,NK,MK,Jn,AK,Vt,eue,LK=u(()=>{"use strict";Cl=l(V(),1),hs=l(rt(),1),NK=l(tr(),1),MK=l(Te(),1),Jn=l(Pe(),1);Ge();AK=l(fo(),1);k1();E1();iP();as();Vt=l(T(),1),eue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as oue}from"@spacepress-admin/admin-toolkit";function VK({versions:e,close:t}){let[n]=(0,bg.useState)(e.draft),[o,r]=(0,bg.useState)(()=>e.versions.find(({id:p})=>p===n?.id)?.chat??[]),[i,s]=(0,bg.useState)(!1),[a,d]=(0,bg.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,DK.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(p){d(oue(p,(0,ha.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,ba.jsxs)(xa.Modal,{title:(0,ha.sprintf)((0,ha.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,ba.jsx)("p",{children:(0,ha.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,ba.jsx)(xa.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:p,title:f})=>(0,ba.jsx)(xa.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,ha.__)("(no title)","spacepress-admin"),checked:o.includes(p),disabled:i,onChange:m=>r(m?[...o,p]:o.filter(g=>g!==p))},p)),(0,ba.jsxs)("footer",{children:[(0,ba.jsx)(xa.Button,{variant:"tertiary",onClick:t,children:(0,ha.__)("Cancel","spacepress-admin")}),(0,ba.jsx)(xa.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,ha.__)("Use these pages","spacepress-admin")})]})]})}var bg,DK,xa,ha,ba,BK=u(()=>{"use strict";bg=l(V(),1),DK=l(oo(),1),xa=l(rt(),1),ha=l(Pe(),1),ba=l(T(),1)});import{unlock as rue}from"@spacepress-admin/admin-toolkit";function iue(){let e=(0,zK.useSelect)(n=>n(P1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!HK)return null;let t=e.split(" ");return(0,Ct.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Ct.jsx)(HK.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function UK({notes:e}){return e.supported?(0,Ct.jsx)(gt,{icon:QR,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,Wt.sprintf)((0,Wt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,Wt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Ct.jsx)("small",{children:e.waiting})}):null}function WK({notes:e,comments:t,room:n}){let[o,r]=(0,FK.useState)("notes");return e.open?(0,Ct.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,Wt.__)("Notes and comments","spacepress-admin"),children:[(0,Ct.jsxs)("header",{children:[t?(0,Ct.jsx)(aa,{label:(0,Wt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,Wt.__)("Editor notes","spacepress-admin"),content:(0,Wt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,Wt.__)("Page comments","spacepress-admin"),content:(0,Wt.__)("Page comments","spacepress-admin")}]}):(0,Ct.jsx)("strong",{children:(0,Wt.__)("Editor notes","spacepress-admin")}),(0,Ct.jsx)(gt,{icon:js,label:(0,Wt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Ct.jsxs)("div",{className:"studio-notes__comments",children:[(0,Ct.jsx)("p",{children:(0,Wt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Ct.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Ct.jsx)(jK.Icon,{icon:$i,size:16}),(0,Wt.__)("Open page comments","spacepress-admin")]})]}):(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Ct.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Ct.jsxs)("p",{children:[(0,Wt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Ct.jsx)("div",{children:(0,Ct.jsx)("button",{type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,Wt.__)("Attach to what is selected","spacepress-admin"):(0,Wt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.sprintf)((0,Wt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("About the whole page.","spacepress-admin")}),(0,Ct.jsx)(iue,{}),!e.total&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Ct.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var FK,P1,jK,zK,Wt,Ct,HK,sP=u(()=>{"use strict";FK=l(V(),1),P1=l(rn(),1),jK=l(rt(),1),zK=l(Te(),1),Wt=l(Pe(),1);Ge();as();Ct=l(T(),1),{NoteIconSlotFill:HK}=rue(P1.privateApis)});function Kp(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function sue(e,{doc:t,Y:n},o){let r=e.select(lP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let p=s&&c<s.length?s.get(c):void 0;if(!s||!p)return null;if(d===a.length-1)return i&&p.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=p.get("innerBlocks")}return null}function qK(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!aP(a.get(0))){let m=s.type;for(;m&&!(aP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=$K(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!aP(m))break;a=m.parent,d=$K(a,m)}let p=e.select(lP.store),f="";for(let m of c){let g=p.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&p.getBlockName(f)!==o?null:f}function $K(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function cP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&sue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(xg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:yg(d)},x:GK(o,c.left,c.width),y:GK(r,c.top,c.height)}}function N1(e,t,n,{block:o,name:r,field:i}){let s=qK(e,t,o,r),a=s&&wg(n,s);return a?i===void 0?a:Kp(a,i):null}function vg(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?qK(e,t,o):n?.startEndpoint?vg(e,t,n.startEndpoint):null}function uP(e,{field:t,words:n,length:o}){if(!t)return null;let r=Kp(e,t),i=dP(t);if(!i||!n||I1(r)===n)return r;let[,s,,a=""]=i,d=pP(e,s),c=Array.from({length:d},(p,f)=>Kp(e,`${s}.${f}${a}`)).filter(p=>I1(p)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var lP,xg,yg,wg,aP,GK,I1,dP,pP,_g=u(()=>{"use strict";lP=l(rn(),1),xg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",yg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";wg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);aP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;GK=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;I1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),dP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),pP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>yg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function KK(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function pue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let p of o.getClientRects())if(i>=p.left&&i<=p.right&&r>=p.top&&r<=p.bottom)return!0}}return!1}function ZK({page:e,body:t,stage:n,me:o}){let r=(0,M1.useRef)(null),i=(0,XK.useRegistry)();return(0,M1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,f=0,m=(x,y)=>{let R=Xp("studio-pointer",s);R.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${aue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=Xp("studio-pointer__name",R),k=Xp("studio-beside",s),S=Xp("studio-face",k),C=Xp("studio-beside__name",k),P=Xp("studio-their-field",s);v.textContent=C.textContent=k.title=x,S.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let I of[R,k,P])I.style.setProperty("--person",y),I.style.setProperty("--person-ink",Yp(y));return{pointer:R,flag:v,badge:k,label:C,field:P,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let y of[x.pointer,x.badge,x.field])y.remove()};function h(x){p=0;let y=Go(e),R=y?Ea(e,o):[];for(let[N,L]of d)R.some(F=>F.client===N)||(g(L),d.delete(N));if(!y||!R.length)return;let v=Math.min(.05,f?(x-f)/1e3:.016);f=x;let k=s.getBoundingClientRect(),S=a.getBoundingClientRect(),C=S.width/(a.offsetWidth||1),P=n.getBoundingClientRect(),I=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],N=>N.getBoundingClientRect()).filter(N=>N.width&&N.top<P.top+200),M=Array.from(n.querySelectorAll(".studio-board"),N=>N.getBoundingClientRect()).filter(N=>N.left>S.right),_=Math.min(P.right,...[...I,...M].map(N=>N.left)),A=_-S.right,E=N=>{let F=(N&&N1(i,y,t,N))?.getBoundingClientRect();return F&&F.width?{left:S.left+F.left*C,top:S.top+F.top*C,width:F.width*C,height:F.height*C}:null},O=new Map;for(let{client:N,info:L,shared:F,selection:B}of R){let H=_1(L.id??N),D=d.get(N);D||d.set(N,D=m(L.name,H));let W=E(F?.pointer);if(W&&F?.pointer){let J=W.left+W.width*F.pointer.x-k.left,q=W.top+W.height*F.pointer.y-k.top,ce=JSON.stringify(F.pointer);if(ce!==D.anchor){D.anchor=ce,D.moved=x;let ye=D.flag.offsetWidth;D.side=lue.find(([Ce,le,he])=>{let re=J+k.left+(Ce.endsWith("left")?le-ye:le),_e=q+k.top+he;if(re<P.left||re+ye>_||_e<P.top)return!1;let de=(Z,fe)=>[(Z-S.left)/C,(fe-S.top)/C],[Y,pe]=de(re,_e),[Q,we]=de(re+ye,_e+20);return!pue(t.ownerDocument,{left:Y,top:pe,right:Q,bottom:we},5/C)})?.[0]??null,D.pointer.dataset.side=D.side??""}!D.shown||c.matches?Object.assign(D,{x:J,y:q,vx:0,vy:0,shown:!0}):([D.x,D.vx]=KK(D.x,D.vx,J,v),[D.y,D.vy]=KK(D.y,D.vy,q,v));let ie=D.y<P.top-k.top||D.y>P.bottom-k.top||D.x>P.right-k.left||D.x<0;D.pointer.hidden=ie,D.pointer.style.transform=`translate(${D.x}px, ${D.y}px)`,D.pointer.dataset.kind=F.touch?"touch":"mouse",D.pointer.toggleAttribute("data-named",D.side!==null&&x-D.moved<YK),D.pointer.toggleAttribute("data-resting",x-D.moved>cue)}else D.pointer.hidden=!0,D.shown=!1;let U=E(F?.focus);D.field.hidden=!U,U&&Object.assign(D.field.style,{transform:`translate(${U.left-k.left-4}px, ${U.top-k.top-4}px)`,width:U.width+8+"px",height:U.height+8+"px"});let X=vg(i,y,B),z=X?wg(t,X)?.getBoundingClientRect():void 0,G=U??(z&&{left:0,top:S.top+z.top*C,width:0,height:z.height*C});if(X!==D.block&&(D.block=X,D.since=x),D.badge.hidden=!G,G){let J=Math.max(P.top+50,Math.min(G.top,P.bottom-30)),q=G.top+G.height<P.top+50||G.top>P.bottom-20,ce=Math.round(G.top),ie=O.get(ce)??0;O.set(ce,ie+1),D.badge.hidden=q,D.badge.dataset.kind=A>=fP?"face":"bar",D.badge.toggleAttribute("data-named",A>=due&&x-D.since<YK),D.badge.style.transform=A>=fP?`translate(${S.right-k.left+5}px, ${J-k.top+ie*24}px)`:`translate(${(A>=6?S.right+2+ie*4:Math.max(P.left,S.left-5-ie*4))-k.left}px, ${G.top-k.top}px)`,D.badge.style.height=A>=fP?"":G.height+"px"}}p=requestAnimationFrame(h)}let w=()=>{p||=requestAnimationFrame(h)};w();let b=Ts(w);return()=>{b(),cancelAnimationFrame(p);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,JK.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var M1,XK,JK,aue,lue,YK,cue,fP,due,Xp,QK=u(()=>{"use strict";M1=l(V(),1),XK=l(Te(),1);_g();wr();gg();JK=l(T(),1),aue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",lue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],YK=1600,cue=5e3,fP=28,due=92,Xp=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function tX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,A1.useRegistry)(),{createInfoNotice:d}=(0,A1.useDispatch)(eX.store),[c,p]=(0,Oo.useState)(null),{pages:f,key:m,open:g,loading:h}=n,w=c?e.find(({user:I})=>I===c.user):void 0,b=(0,Oo.useRef)({name:""});w&&(b.current.name=w.name);let x=(0,Oo.useCallback)(I=>{p(null),I&&d(I,{type:"snackbar",id:"studio-follow"})},[d]),y=(0,Oo.useCallback)((I,M)=>{let _=Go(m),A=_&&Ea(m,t).find(({client:N,info:L})=>(L.id??N)===I);if(!_||!A||!o)return;let{view:E,pointer:O}=A.shared??{};for(let N of M?[E,O]:[O,E]){let L=N&&N1(a,_,o,N)?.getBoundingClientRect();if(N&&L)return L.top+L.height*N.y;let F=vg(a,_,A.selection),B=F?wg(o,F)?.getBoundingClientRect():void 0;if(B)return B.top}},[m,t,o,a]);(0,Oo.useEffect)(()=>{c&&!w&&x((0,Sg.sprintf)((0,Sg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,w,x]);let R=w?.page,v=(0,Oo.useRef)(null);(0,Oo.useEffect)(()=>{if(!c||!R||R===m){v.current=null;return}if(v.current===R)return;let I=f.find(M=>M.key===R);I?(v.current=R,g(I)):h||x((0,Sg.__)("That page is not in this list.","spacepress-admin"))},[c,R,m,f,g,h,x]);let{show:k}=i,S=(0,Oo.useRef)(k);S.current=k,(0,Oo.useEffect)(()=>{if(!c||R!==m||!r)return;let I,M=()=>{let E=y(c.user,c.stay);E===void 0||I!==void 0&&Math.abs(E-I)<24||(I=E,S.current(s,E),c.stay||p(null))};M();let _=c.stay?0:window.setTimeout(()=>p(null),1500),A=Ts(M);return()=>{clearTimeout(_),A()}},[c,R,m,r,s,y]);let C=c?.stay?c.user:null,P=i.stage;return(0,Oo.useEffect)(()=>{if(C===null)return;let I=A=>{A instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(A.key)||x()},M=o?.ownerDocument,_=[window,M].filter(A=>!!A);for(let A of _)A.addEventListener("keydown",I,!0);for(let A of[P,M])for(let E of["wheel","touchmove","pointerdown"])A?.addEventListener(E,I,{capture:!0,passive:!0});return()=>{for(let A of _)A.removeEventListener("keydown",I,!0);for(let A of[P,M])for(let E of["wheel","touchmove","pointerdown"])A?.removeEventListener(E,I,!0)}},[C,o,P,x]),{following:C!==null&&w?w:null,go:({user:I})=>p({user:I,stay:!1}),follow:I=>I?p({user:I.user,stay:!0}):x()}}var Oo,A1,Sg,eX,nX=u(()=>{"use strict";Oo=l(V(),1),A1=l(Te(),1),Sg=l(Pe(),1),eX=l(fo(),1);_g();wr()});import{errorMessage as uue,unlock as aX}from"@spacepress-admin/admin-toolkit";function lX({on:e,postType:t,postId:n,body:o}){let r=(0,ur.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,ur.useDispatch)(sX.store),a=t===oX,d=(0,ur.useSelect)(_=>{let A=e&&_(kg.store).getPostType(t)?.supports?.editor;return Array.isArray(A)&&A.some(E=>E.notes)},[e,t]),c=(0,ur.useSelect)(_=>_(rX).getActiveComplementaryArea("core")===L1,[])&&e&&d,p=(0,ur.useSelect)(_=>d&&Number(n)?_(kg.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,Fn.useEffect)(()=>{if(!d||!Number(n))return;let _=`${t}/${n}`,A=new Map,E=!0,O=()=>{let N=!1;for(let{client:L,shared:F}of Ea(_,void 0))N||=!E&&F?.notes!==void 0&&A.get(L)!==F.notes,A.set(L,F?.notes);E=!1,N&&r.dispatch(kg.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return O(),Ts(O)},[d,t,n,r]);let f=(0,Fn.useMemo)(()=>(p??[]).filter(({parent:_,status:A})=>!_&&A!=="trash"),[p]),m=f.filter(({status:_})=>_==="hold").length,g=(0,ur.useSelect)(_=>aX(_(V1.store)).getSelectedNote?.(),[]),h=(0,Fn.useCallback)(_=>{let A=r.dispatch(rX);_?A.enableComplementaryArea("core",L1):A.disableComplementaryArea("core")},[r]),w=(0,Fn.useCallback)((_,A,E=!1)=>{let O=r.dispatch(bs.store);O.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),O.updateBlockAttributes(_,A),E||O.__unstableMarkLastChangeAsPersistent()},[r]);(0,Fn.useEffect)(()=>{if(!e||!d||a||!o)return;let _=r.select(bs.store),A=()=>{let N=new Map,L=_.getClientIdsWithDescendants();for(let F of L)for(let B of Zp(_.getBlockAttributes(F)))N.set(B,[...N.get(B)??[],F]);return{ids:new Set(L),found:N}},E=A(),O=_.getBlocks();return r.subscribe(()=>{if(_.getBlocks()===O)return;O=_.getBlocks();let N=E;E=A();for(let[L,F]of E.found){let B=F.filter(W=>N.ids.has(W));if(!B.length||B.length===F.length)continue;let H=F.filter(W=>iX(_.getBlockAttributes(W),L)),D=H.some(W=>B.includes(W))||!H.length?B:H;for(let W of F){if(D.includes(W))continue;let U=_.getBlockAttributes(W),X=Object.fromEntries(Object.entries(U).flatMap(([z,G])=>z!=="metadata"&&iX({value:G},L)?[[z,String(G).replace(new RegExp(`<mark[^>]*data-id="${L}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));w(W,{...X,metadata:mP(U,Zp(U).filter(z=>z!==L))})}}},bs.store)},[e,d,a,o,r,w]);let b=(0,ur.useSelect)(_=>a?_(bs.store).getBlockOrder()[0]??null:null,[a]),x=(0,ur.useSelect)(_=>b?Zp(_(bs.store).getBlockAttributes(b)).join():"",[b]);(0,Fn.useEffect)(()=>{if(!e||!b||!p||!o)return;let _=f.map(({id:E})=>E),A=r.select(bs.store).getBlockAttributes(b);A&&Zp(A).join()!==_.join()&&w(b,{metadata:mP(A,_)},!0),p1(r,oX,n)},[e,b,p,o,f,x,r,w,n]);let[y,R]=(0,Fn.useState)(null);(0,Fn.useEffect)(()=>{let _=o?.ownerDocument;if(!e||!a||!_)return R(null);let A=E=>{let O=E.target.closest?.(xg);R(O?yg(O):null)};return _.addEventListener("click",A,!0),()=>_.removeEventListener("click",A,!0)},[e,a,o]),(0,Fn.useEffect)(()=>{if(!(!e||!a||!o))return Rg=()=>{let _=y?Kp(o,y):null,A=_&&yg(_);if(!A)return null;let E=dP(A);return{field:A,words:I1(_),label:_.getAttribute("aria-label")?.slice(0,200)||void 0,...E&&{length:pP(o,E[1])}}},()=>{Rg=null}},[e,a,o,y]);let v=f.find(({id:_})=>_===g),k=v?.meta?._sp_note_target,S=(0,ur.useSelect)(_=>{let A=_(bs.store);return v&&!a?A.getClientIdsWithDescendants().some(E=>Zp(A.getBlockAttributes(E)).includes(v.id)):!0},[v,a]),C=(0,Fn.useRef)(null),P=v?a?k?.field?o&&uP(o,k)?"here":"lost":"page":S?"here":"lost":null;(0,Fn.useEffect)(()=>{if(!c||!a||!o||!k&&!y)return;let _=()=>{let E=k?uP(o,k):Kp(o,y);E!==C.current&&(C.current?.removeAttribute("data-studio-noted"),E?.setAttribute("data-studio-noted",""),C.current=E)};_();let A=new MutationObserver(_);return A.observe(o,{childList:!0,subtree:!0}),()=>{A.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,k,y]);let I=(0,ur.useSelect)(_=>_(bs.store).getSelectedBlockClientId(),[]),M=(0,Fn.useCallback)(async()=>{if(!(!v||!I))try{if(a){let _=Rg?.();if(!_?.field)throw new Error((0,O1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(kg.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:_}},{throwOnError:!0})}else{let _=r.select(bs.store).getBlockAttributes(I);w(I,{metadata:mP(_,[...Zp(_),v.id])})}s((0,O1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(_){i(uue(_,(0,O1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,I,a,r,w,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:P,label:k?.label??k?.words,reattach:I&&(!a||y)?M:null}}var Fn,D1,bs,kg,ur,V1,O1,sX,L1,oX,rX,Zp,mP,iX,fue,mue,Rg,cX=u(()=>{"use strict";Fn=l(V(),1),D1=l(oo(),1),bs=l(rn(),1),kg=l(yt(),1),ur=l(Te(),1),V1=l(Ur(),1),O1=l(Pe(),1),sX=l(fo(),1);_g();wr();sg();L1="edit-post/collab-history-sidebar",oX="sp_tsx_page",{interfaceStore:rX}=aX(V1.privateApis),Zp=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},mP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},iX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),fue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,mue=e=>e.replace(fue,"");D1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:mue(n.content)}}:e)});Rg=null;D1.default.use((e,t)=>{let n=e.data,o=Rg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Rg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});D1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(mI,()=>{}),n})});function uX({on:e,page:t,body:n,stage:o}){let r=(0,pX.useRegistry)();(0,dX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,c=0,p=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(M,_,A=!1)=>{let E=JSON.stringify(_);m[M]!==E&&(m[M]=E,g0({[M]:_,...M==="pointer"&&{touch:A||void 0}}))},h=(M,_)=>{let A=Go(t),E=a.getBoundingClientRect(),O=E.width/(a.offsetWidth||1),N={x:(M-E.left)/O,y:(_-E.top)/O};return A?cP(r,A,i.elementFromPoint(N.x,N.y),N.x,N.y):null},w=(M,_)=>{for(let A of[0,16,-16,40,-40,90]){let E=h(M,_+A);if(E)return E}return null},b=()=>{p=0,g("pointer",d&&w(d.x,d.y),c>0)},x=()=>{p||=window.setTimeout(b,gue)},y=M=>{let _=a.getBoundingClientRect(),A=_.width/(a.offsetWidth||1),E=M.pointerType==="touch";E&&M.type==="pointermove"||(d={x:_.left+M.clientX*A,y:_.top+M.clientY*A},clearTimeout(c),c=E?window.setTimeout(R,bue):0,x())},R=()=>{d=null,c=0,clearTimeout(p),p=0,g("pointer",null)},v=M=>{!M.relatedTarget&&M.pointerType!=="touch"&&R()},k=()=>{document.visibilityState==="hidden"&&R()},S=()=>{let M=i.activeElement?.closest(xg),_=Go(t);g("focus",M&&_?cP(r,_,M,0,0):null)},C=()=>{f=0;let M=o.getBoundingClientRect(),_=a.getBoundingClientRect();g("view",w(_.left+_.width/2,M.top+M.height/3))},P=()=>{d&&x(),f||=window.setTimeout(C,hue)};i.addEventListener("pointermove",y,{passive:!0}),i.addEventListener("pointerdown",y,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",k),i.addEventListener("focusin",S),i.addEventListener("focusout",S),o.addEventListener("scroll",P,{passive:!0}),s.addEventListener("blur",R);let I=new ResizeObserver(P);return I.observe(a),P(),S(),()=>{clearTimeout(p),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",y),i.removeEventListener("pointerdown",y),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",k),i.removeEventListener("focusin",S),i.removeEventListener("focusout",S),o.removeEventListener("scroll",P),s.removeEventListener("blur",R),I.disconnect(),g0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var dX,pX,gue,hue,bue,fX=u(()=>{"use strict";dX=l(V(),1),pX=l(Te(),1);_g();wr();gue=80,hue=250,bue=1500});import{useNavigate as xue}from"@wordpress/route";function hX({close:e}){let t=xue(),[n,o]=(0,B1.useState)([]);return(0,B1.useEffect)(()=>{let r=new AbortController;return(0,mX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,gP.jsx)(H1.MenuGroup,{label:(0,gX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,gP.jsx)(H1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var B1,mX,H1,gX,gP,bX=u(()=>{"use strict";B1=l(V(),1),mX=l(oo(),1),H1=l(rt(),1),gX=l(Pe(),1),gP=l(T(),1)});import{useNavigate as yue}from"@wordpress/route";function bP({label:e,children:t}){return(0,Ie.jsx)($t.NavigableMenu,{role:"menu","aria-label":e,children:t})}function wue({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,me.__)("No access","spacepress-admin"),info:(0,me.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,me.__)("Reconnecting","spacepress-admin"),info:(0,me.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,me.__)("Saving paused","spacepress-admin"),info:(0,me.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,me.__)("Syncing\u2026","spacepress-admin"),info:(0,me.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,me.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,me.sprintf)((0,me.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,me.sprintf)((0,me.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(Sn)?(0,me.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,me.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,me.sprintf)((0,me.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,me.sprintf)((0,me.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,wX(s.createdAt)),(0,me.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,me.__)("Published","spacepress-admin"),info:t?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,me.__)("This is what visitors see.","spacepress-admin")}}function vue(e=[]){let t=e.length-2;return t>1?(0,me.sprintf)((0,me.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function _ue({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=yue(),{draft:s,live:a,unsaved:d,versions:c}=e,p=s?.number??a,f=!!s&&c.find(({id:R})=>R===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,me.__)("Unsaved","spacepress-admin"),saved:(0,me.__)("Saved privately","spacepress-admin"),live:(0,me.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,me.sprintf)((0,me.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,me.__)("Only you see these changes.","spacepress-admin"),saved:(0,me.sprintf)((0,me.__)("Version %d is private. Visitors see the live pages.","spacepress-admin"),p??0),live:p?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),p):(0,me.__)("This is what visitors see.","spacepress-admin")}[m],{state:w,label:b,info:x}=e.shared||e.hold==="access"?wue(e):{state:m,label:g,info:h},y=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(Ap,{label:(0,me.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)($t.Dropdown,{popoverProps:{...hP,placement:"bottom-end"},renderToggle:({isOpen:R,onToggle:v})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":R,"aria-label":`${b}. ${x}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":w}),(0,Ie.jsx)("span",{children:n&&w==="saved"?e.shared?xX(p??0):(0,me.__)("Private","spacepress-admin"):b}),(0,Ie.jsx)($t.Icon,{icon:nr,size:16})]}),renderContent:({onClose:R})=>(0,Ie.jsx)(bP,{label:(0,me.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)($t.MenuGroup,{label:x,children:[c.map(v=>(0,Ie.jsx)($t.MenuItem,{info:[v.number===a?(0,me.__)("Live","spacepress-admin"):v.state==="published"?(0,me.__)("Published earlier","spacepress-admin"):(0,me.__)("Not published","spacepress-admin"),v.author,wX(v.createdAt),e.shared&&vue(v.pages)].filter(Boolean).join(", "),onClick:()=>{R(),i({to:"/reviews/"+v.id})},children:xX(v.number)},v.id)),f&&(0,Ie.jsx)($t.MenuItem,{onClick:()=>{R(),o()},children:(0,me.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)($t.MenuItem,{icon:$i,iconPosition:"left",onClick:()=>{R(),y()},children:(0,me.__)("View live page","spacepress-admin")}),!c.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,me.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(gt,{icon:YC,label:(0,me.__)("View live page","spacepress-admin"),onClick:y})]})}function Sue({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Tg.useDispatch)(Cg.store),{hasUndo:r,hasRedo:i}=(0,Tg.useSelect)(y=>({hasUndo:y(Cg.store).hasUndo(),hasRedo:y(Cg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:p,review:f,dismiss:m}=e,g=!!e.hold,h=(0,Eg.useRef)(null),w=(0,Eg.useRef)(null);(0,Eg.useEffect)(()=>{c&&w.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,me.__)("Saving","spacepress-admin"):a==="publish"?(0,me.__)("Publishing","spacepress-admin"):s?(0,me.__)("Save Version","spacepress-admin"):d?(0,me.__)("Review & publish","spacepress-admin"):c?(0,me.__)("Live","spacepress-admin"):(0,me.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(Ap,{label:(0,me.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(gt,{icon:p5,label:(0,me.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(gt,{icon:GC,label:(0,me.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ie.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:y=>{y.detail<2&&(s?p():d?f():x())},children:b}),(0,Ie.jsx)($t.Dropdown,{popoverProps:{...hP,placement:"bottom-end"},renderToggle:({isOpen:y,onToggle:R})=>(0,Ie.jsx)("button",{type:"button","aria-label":(0,me.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":y,disabled:!!a,onClick:R,children:(0,Ie.jsx)($t.Icon,{icon:nr,size:16})}),renderContent:({onClose:y})=>(0,Ie.jsxs)(bP,{label:(0,me.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)($t.MenuItem,{icon:Lr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{y(),f()},children:s?(0,me.__)("Save and review to publish","spacepress-admin"):(0,me.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:$i,iconPosition:"left",disabled:!t,onClick:()=>{y(),x()},children:(0,me.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ie.jsxs)($t.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,me.sprintf)((0,me.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ie.jsx)("p",{children:c.hidden.length?(0,me.sprintf)((0,me.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,me.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)("button",{ref:w,type:"button",className:"studio-action",onClick:x,children:(0,me.__)("Open","spacepress-admin")})]})]})}function vX({back:e,previewing:t,setPreviewing:n,phone:o,setPhone:r,outline:i,setOutline:s,all:a,setAll:d,many:c,narrow:p,versions:f,liveUrl:m,shareable:g,share:h,openTools:w,people:b,pages:x,follow:y,notes:R,chat:v}){let k=(0,Tg.useSelect)(C=>C(Cg.store).getEntityRecord("root","__unstableBase",void 0),[]),S=(0,yX.decodeEntities)(k?.name??"")||(0,me.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,me.__)("Space Canvas","spacepress-admin"),children:[(0,Ie.jsxs)(Ap,{label:(0,me.__)("Space","spacepress-admin"),className:"studio-space",children:[e,(0,Ie.jsx)($t.Dropdown,{popoverProps:hP,renderToggle:({isOpen:C,onToggle:P})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:P,"aria-haspopup":"true","aria-expanded":C,children:[(0,Ie.jsx)("span",{children:S}),(0,Ie.jsx)($t.Icon,{icon:nr,size:16})]}),renderContent:({onClose:C})=>{let P=I=>()=>{C(),I()};return(0,Ie.jsxs)(bP,{label:S,children:[(0,Ie.jsxs)($t.MenuGroup,{label:(0,me.__)("Space Canvas","spacepress-admin"),children:[c&&(0,Ie.jsx)($t.MenuItem,{icon:Zf,iconPosition:"left",onClick:P(()=>d(!a)),children:a?(0,me.__)("Edit one page","spacepress-admin"):(0,me.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:ZC,iconPosition:"left",disabled:!g,onClick:P(h),children:(0,me.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:or,iconPosition:"left",onClick:P(w),children:(0,me.__)("Editing tools","spacepress-admin")})]}),(0,Ie.jsx)(hX,{close:C})]})}}),(0,Ie.jsx)(gt,{icon:nC,label:(0,me.__)("Pages and sections","spacepress-admin"),pressed:i,"data-studio-outline":!0,disabled:t,onClick:()=>s(!i)})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(Ap,{label:(0,me.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(aa,{label:(0,me.__)("Mode","spacepress-admin"),value:t?"preview":"edit",onChange:C=>n(C==="preview"),options:[{value:"edit",label:(0,me.__)("Edit","spacepress-admin"),content:(0,me.__)("Edit","spacepress-admin")},{value:"preview",label:(0,me.__)("Preview","spacepress-admin"),content:(0,me.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(Ap,{label:(0,me.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(gt,{icon:Mq,label:(0,me.__)("Desktop","spacepress-admin"),pressed:!o,onClick:()=>r(!1)}),(0,Ie.jsx)(gt,{icon:NC,label:(0,me.__)("Phone","spacepress-admin"),pressed:o,onClick:()=>r(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),f.supported&&(0,Ie.jsxs)(_ue,{versions:f,liveUrl:m,narrow:p,chat:v,children:[(0,Ie.jsx)(CK,{people:b,pages:x,following:y.following?.user??null,go:y.go,follow:y.follow}),!t&&(0,Ie.jsx)(UK,{notes:R})]}),(0,Ie.jsx)(Sue,{versions:f,homeUrl:k?.home})]})}var Eg,$t,Cg,Tg,yX,me,Ie,hP,xX,wX,_X=u(()=>{"use strict";Eg=l(V(),1),$t=l(rt(),1),Cg=l(yt(),1),Tg=l(Te(),1),yX=l(sv(),1),me=l(Pe(),1);Ge();bX();wr();sP();k1();as();Ie=l(T(),1),hP={placement:"bottom-start",offset:6,className:"studio-menu"};xX=e=>(0,me.sprintf)((0,me.__)("Version %d","spacepress-admin"),e);wX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function Jp(e,t,n){let[o,...r]=t,i={...e},s=r.length?Jp(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function SX(e){let n=Object.values((0,fr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,fr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,fr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,fr.hasBlockSupport)(e,"typography.textAlign"),color:(0,fr.hasBlockSupport)(e,"color")&&(0,fr.hasBlockSupport)(e,"color.text",!0),background:(0,fr.hasBlockSupport)(e,"color")&&(0,fr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,fr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,fr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:xP(e,"spacing.padding","top"),sides:xP(e,"spacing.padding","left"),gap:xP(e,"spacing.margin","bottom")}}function kX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=wP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function vP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var fr,Pg,xP,yP,ya,wP,RX=u(()=>{"use strict";fr=l(fi(),1);Pg=(e,t)=>t.reduce((n,o)=>n?.[o],e),xP=(e,t,n)=>{let o=(0,fr.hasBlockSupport)(e,t)&&Pg(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};yP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,ya={bold:"core/bold",italic:"core/italic",link:"core/link"},wP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Ig(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function EX(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,kue)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(Rue))continue;let c=t.getComputedStyle(a);o(Ig(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(p=>p.nodeType===Node.TEXT_NODE&&p.nodeValue?.trim())&&o(Ig(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Ig(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,CX);return s.includes("#ffffff")||s.splice(CX-1,1,"#ffffff"),s}function SP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,El.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,El.jsx)("button",{type:"button",className:"is-none","aria-label":(0,_P.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,El.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,El.jsx)(F1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,El.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,_P.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,El.jsx)(F1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var F1,_P,El,kue,Rue,CX,TX=u(()=>{"use strict";F1=l(rt(),1),_P=l(Pe(),1),El=l(T(),1),kue=400,Rue='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',CX=5});function Tl({label:e,children:t}){return(0,xe.jsxs)("div",{className:"studio-row",children:[(0,xe.jsx)("span",{"aria-hidden":"true",children:e}),(0,xe.jsx)("div",{children:t})]})}function Ng({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,yo.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,xe.jsx)(Tl,{label:e,children:(0,xe.jsxs)("div",{className:"studio-length",children:[(0,xe.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,xe.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Be.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Cue({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Gc.useSelect)(g=>{let h=g(xi.store).getSelectionStart(),w=g(xi.store).getSelectionEnd();return h.clientId===e&&w.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&w.offset!==void 0?{start:Math.min(h.offset,w.offset),end:Math.max(h.offset,w.offset)}:null},[e,r]),[s,a]=(0,yo.useState)(null),d=String(n[r]??""),c=vP(d,i);if(!c||!IX(t,r))return null;let p=t==="core/button",f=p?String(n.url??""):c.active(ya.link)?.attributes?.url??"",m=g=>{if(p)return o({url:g});let h=vP(d,s);g?o({[r]:h.toggle(ya.link,{url:g})}):h.active(ya.link)&&o({[r]:h.toggle(ya.link)})};return(0,xe.jsx)(Tl,{label:(0,Be.__)("Words","spacepress-admin"),children:(0,xe.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(ya.bold),onClick:()=>o({[r]:c.toggle(ya.bold)}),children:(0,xe.jsx)(xs.Icon,{icon:aC,size:18})}),(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(ya.italic),onClick:()=>o({[r]:c.toggle(ya.italic)}),children:(0,xe.jsx)(xs.Icon,{icon:lC,size:18})}),(0,xe.jsx)(xs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,xe.jsx)(xs.Icon,{icon:Wf,size:17})}),renderContent:({onClose:g})=>(0,xe.jsx)(xi.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Eue({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=IX(e,o)&&kX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,xe.jsx)(Tl,{label:(0,Be.__)("Icon","spacepress-admin"),children:(0,xe.jsxs)("div",{className:"studio-pair is-small",children:[(0,xe.jsx)(xs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Be.__)("Change icon","spacepress-admin"):(0,Be.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Be.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,xe.jsx)("div",{className:"studio-symbols",children:wP.map(a=>(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Be.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Be.__)("Remove","spacepress-admin")})]})})}function Tue({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Gc.useDispatch)(xi.store),a=_=>void s(e,_),d=(0,yo.useMemo)(()=>SX(t),[t]),[c,p]=(0,yo.useState)([]);(0,yo.useEffect)(()=>p(EX(o)),[o,e]);let[f,m]=(0,yo.useState)({}),{style:g}=n;(0,yo.useEffect)(()=>{let _=()=>{let E=o.querySelector(`[data-block="${e}"]`),O=o.ownerDocument.defaultView;if(!E||!O)return;let N=O.getComputedStyle(yP(E,t)),L=O.getComputedStyle(t==="core/image"||t==="core/button"?E:yP(E,t));m({size:N.fontSize,weight:N.fontWeight,align:N.textAlign,color:N.color,background:N.backgroundColor,corners:N.borderTopLeftRadius,vertical:N.paddingTop,sides:N.paddingLeft,gap:L.marginBottom})};_();let A=setTimeout(_,120);return()=>clearTimeout(A)},[o,e,t,n,r]);let h=(..._)=>a({style:_.reduce((A,[E,O])=>Jp(A,E,O),g)}),w=_=>Math.max(0,Math.round(parseFloat(_??"")||0)),b=(..._)=>A=>h(..._.map(E=>[E,A+"px"])),x=(_,A)=>{let E=Pg(g,_);return typeof E=="string"&&/^#[\da-f]{6}$/i.test(E)?E.toLowerCase():Ig(A??"")},y=(_,A,E)=>a({[A]:void 0,style:Jp(g,["color",_],E)}),R=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",k=Pg(g,["background","backgroundImage"]),S=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Align","spacepress-admin"),children:(0,xe.jsx)(aa,{label:(0,Be.__)("Align","spacepress-admin"),value:v,onChange:_=>h([["typography","textAlign"],_]),options:[{value:"left",label:(0,Be.__)("Left","spacepress-admin"),content:(0,xe.jsx)(xs.Icon,{icon:mR,size:18})},{value:"center",label:(0,Be.__)("Center","spacepress-admin"),content:(0,xe.jsx)(xs.Icon,{icon:uR,size:18})},{value:"right",label:(0,Be.__)("Right","spacepress-admin"),content:(0,xe.jsx)(xs.Icon,{icon:hR,size:18})}]})}),P=d.color&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Color","spacepress-admin"),children:(0,xe.jsx)(SP,{label:(0,Be.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:c,onChange:_=>y("text","textColor",_)})}),{text:I}=d,M=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,xe.jsxs)(xe.Fragment,{children:[I&&(0,xe.jsxs)("div",{className:"studio-group",children:[d.size&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Size","spacepress-admin"),min:10,max:120,value:w(f.size),onChange:_=>a({fontSize:void 0,style:Jp(g,["typography","fontSize"],_+"px")})}),d.weight&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Weight","spacepress-admin"),children:(0,xe.jsx)(aa,{label:(0,Be.__)("Weight","spacepress-admin"),value:R,onChange:_=>h([["typography","fontWeight"],_]),options:[{value:"400",label:(0,Be.__)("Regular","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Be.__)("Medium","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Be.__)("Bold weight","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,xe.jsx)(Cue,{clientId:e,name:t,attributes:n,update:a}),P,(0,xe.jsx)(Eue,{name:t,attributes:n,update:a})]}),M&&(0,xe.jsxs)("div",{className:"studio-group",children:[d.background&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Background","spacepress-admin"),children:(0,xe.jsx)(SP,{none:!0,label:(0,Be.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:c,onChange:_=>y("background","backgroundColor",_)})}),d.picture&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Picture","spacepress-admin"),children:(0,xe.jsxs)("div",{className:"studio-pair is-small",children:[(0,xe.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:k?.url?(0,Be.__)("Replace","spacepress-admin"):(0,Be.__)("Add","spacepress-admin")}),k?.url&&(0,xe.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Be.__)("Remove","spacepress-admin")})]})}),!I&&P,!I&&C,d.corners&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Corners","spacepress-admin"),max:60,value:w(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Top, bottom","spacepress-admin"),max:160,value:w(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,xe.jsx)(Ng,{label:(0,Be.__)("Sides","spacepress-admin"),max:160,value:w(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)(Ng,{label:(0,Be.__)("Gap below","spacepress-admin"),max:200,value:w(f.gap),onChange:b(["spacing","margin","bottom"])})}),S&&(I||M||d.gap)&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Be.__)("Reset Style","spacepress-admin")})})]})}function NX({body:e,index:t,height:n,locked:o,field:r,narrow:i}){let{selectBlock:s,clearSelectedBlock:a,moveBlocksUp:d,moveBlocksDown:c,duplicateBlocks:p,removeBlock:f,updateBlockAttributes:m}=(0,Gc.useDispatch)(xi.store),g=(0,Gc.useSelect)(E=>{let O=E(xi.store),N=O.getSelectedBlockClientId(),L=N&&O.getBlock(N);if(!L)return null;let F=O.getBlockRootClientId(N),B=O.getBlockOrder(F??""),H=B.indexOf(N),D=O.getBlockEditingMode(N)==="default";return{clientId:N,block:L,free:D,up:D&&H>0&&O.canMoveBlock(N),down:D&&H<B.length-1&&O.canMoveBlock(N),remove:D&&O.canRemoveBlock(N),duplicate:D&&(0,j1.hasBlockSupport)(L.name,"multiple",!0)&&O.canInsertBlockType(L.name,F??void 0)}},[]),h=g?.clientId,w=(0,Gc.useSelect)(E=>{let O=E(xi.store);return h?O.getBlockParents(h).map(N=>N+"|"+O.getBlockName(N)).join(" "):""},[h]),[b,x]=(0,yo.useState)(!1),[y,R]=(0,yo.useState)(!i),{setWhole:v}=Vn();if((0,yo.useEffect)(()=>()=>v(null),[h,v]),(0,yo.useEffect)(()=>x(!1),[h]),(0,yo.useEffect)(()=>{r&&R(!0)},[r]),!g)return null;let{block:k}=g,{name:S}=k,C=k.attributes,P=w.split(" ").filter(Boolean).map(E=>E.split("|")),I=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,S),M=({id:E,url:O,alt:N})=>{m(k.clientId,S==="core/image"?{id:E,url:O,alt:Vv(k.clientId,{url:C.url,alt:qr(C.alt)},{url:O,alt:N})}:{style:Jp(C.style,["background","backgroundImage"],{id:E,url:O,source:"file"})})},_=E=>void m(k.clientId,{alt:E}),A=S==="core/image"?C.url:Pg(C.style,["background","backgroundImage"])?.url;return(0,xe.jsx)("aside",{className:"studio-panel studio-inspector","data-open":y||void 0,"aria-label":(0,Be.__)("Selected block","spacepress-admin"),children:b?(0,xe.jsx)(Bv,{value:A,of:S==="core/image"?{at:k.clientId,alt:qr(C.alt),describe:_}:void 0,choose:M,back:()=>x(!1)}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)("div",{className:"studio-trail",children:[(0,xe.jsx)("nav",{"aria-label":(0,Be.__)("Where the block is","spacepress-admin"),children:(0,xe.jsx)("ol",{children:[(0,xe.jsx)("button",{type:"button",onClick:()=>void a(),children:(0,Be.__)("Content","spacepress-admin")},"page"),...P.map(([E,O])=>(0,xe.jsx)("button",{type:"button",onClick:()=>void s(E,null),children:us(O,E===P[0][0])},E)),...r?[(0,xe.jsx)("button",{type:"button",onClick:()=>v("all"),children:us(S,!P.length)},"block"),...r.section?[(0,xe.jsx)("button",{type:"button",title:r.section,onClick:()=>v("section"),children:r.section},"section")]:[],r.label]:[us(S,!P.length)]].slice(-3).map((E,O,N)=>(0,xe.jsx)("li",{"aria-current":O===N.length-1?"true":void 0,children:E},O))})}),i&&(0,xe.jsx)(gt,{icon:nr,className:"studio-sheet-toggle",label:y?(0,Be.__)("Hide settings","spacepress-admin"):(0,Be.__)("Show settings","spacepress-admin"),"aria-expanded":y,onClick:()=>R(!y)})]}),!o&&(i||g.up||g.down||g.remove||g.duplicate)&&(0,xe.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,xe.jsx)(v1,{body:e,index:t,docked:!0}),(0,xe.jsx)(gt,{icon:Lr,label:(0,Be.__)("Move up","spacepress-admin"),disabled:!g.up,onClick:()=>void d([k.clientId],PX(P))}),(0,xe.jsx)(gt,{icon:Ui,label:(0,Be.__)("Move down","spacepress-admin"),disabled:!g.down,onClick:()=>void c([k.clientId],PX(P))}),(0,xe.jsx)(gt,{icon:Us,label:(0,Be.__)("Duplicate","spacepress-admin"),disabled:!g.duplicate,onClick:()=>void p([k.clientId])}),(0,xe.jsx)(gt,{icon:mc,label:(0,Be.__)("Remove","spacepress-admin"),disabled:!g.remove,onClick:()=>void f(k.clientId)})]}),(0,xe.jsxs)("div",{className:"studio-settings",children:[S==="core/image"&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)(Jm,{at:k.clientId,url:C.url,alt:C.alt,replace:()=>x(!0),remove:()=>void m(k.clientId,{id:void 0,url:void 0,alt:""}),describe:_})}),I&&(0,xe.jsx)("div",{className:"studio-group studio-fields",children:(0,xe.jsx)(xi.InspectorControls.Slot,{})}),g.free&&!o&&!r&&(0,xe.jsx)(Tue,{clientId:k.clientId,name:S,attributes:C,body:e,height:n,choosePicture:()=>x(!0)},k.clientId)]})]})})}var yo,xi,j1,xs,Gc,Be,xe,IX,PX,MX=u(()=>{"use strict";yo=l(V(),1),xi=l(rn(),1),j1=l(fi(),1),xs=l(rt(),1),Gc=l(Te(),1),Be=l(Pe(),1);Ge();RX();QT();TX();ss();fg();kT();as();xe=l(T(),1);IX=(e,t)=>(0,j1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";PX=e=>e.at(-1)?.[0]??""});function OX({versions:e}){let t=(0,eu.useSelect)(c=>c(Qp.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},p,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,eu.useDispatch)(Qp.store),o=(0,eu.useRegistry)();(0,AX.useLayoutEffect)(()=>{let c=()=>{for(let{id:p}of o.select(Qp.store).getNotices())p.startsWith("collab-")&&o.dispatch(Qp.store).removeNotice(p)};return c(),o.subscribe(c,Qp.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,wo.jsxs)("div",{className:"studio-notices",children:[d&&(0,wo.jsx)("div",{role:"status","data-status":"warning",children:(0,wo.jsx)("p",{children:i==="access"?(0,ys.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,ys.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,wo.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,wo.jsx)("p",{children:(0,ys.sprintf)((0,ys.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,wo.jsx)("a",{className:"studio-action",href:Tc().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,ys.__)("Compare","spacepress-admin")}),(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,ys.__)("Keep mine","spacepress-admin")}),(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,ys.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:p,content:f,actions:m,isDismissible:g})=>(0,wo.jsxs)("div",{role:p==="error"?"alert":"status","data-status":p,children:[(0,wo.jsx)("p",{children:f}),m?.map(({label:h,url:w,onClick:b})=>w?(0,wo.jsx)("a",{className:"studio-action",href:w,children:h},h):(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,wo.jsx)(gt,{icon:js,label:(0,ys.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var AX,eu,ys,Qp,wo,LX=u(()=>{"use strict";AX=l(V(),1),eu=l(Te(),1),ys=l(Pe(),1);Ge();Qp=l(fo(),1);vp();as();wo=l(T(),1)});function Pue(e,t){let n=(0,Ag.useSelect)(o=>o(z1.store).getBlocks(),[]);return(0,U1.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>DX(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Mg.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?pK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>$T(s,r))).map(s=>({...s,at:()=>DX(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Mg.__)("Footer","spacepress-admin"))]},[e,n,t])}function BX({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:p,unsaved:f,opening:m,more:g,loading:h,loadMore:w}=t,{selectBlock:b,clearSelectedBlock:x}=(0,Ag.useDispatch)(z1.store),y=(0,Ag.useSelect)(C=>{let P=C(z1.store),I=P.getSelectedBlockClientId();return I?[I,...P.getBlockParents(I)].join(" "):""},[]).split(" "),[R,v]=(0,U1.useState)(""),k=Pue(o,r),{setWhole:S}=Vn();return(0,Lo.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),a())},"aria-label":(0,Mg.__)("Pages and sections","spacepress-admin"),children:[(0,Lo.jsx)("ul",{children:c.map((C,P)=>(0,Lo.jsxs)("li",{children:[(0,Lo.jsxs)("button",{type:"button","aria-current":C.key===p?"page":void 0,"aria-busy":m===C.key,onClick:()=>i(C,P),children:[(0,Lo.jsx)(VX.Icon,{icon:C.path!==null&&C.path===n?Gi:Qa,size:16}),(0,Lo.jsx)("span",{children:C.title}),(0,Lo.jsx)(S1,{people:e,page:C.key}),f.has(C.key)&&(0,Lo.jsx)(R1,{})]}),C.key===p&&k.length>0&&(0,Lo.jsx)("ul",{children:k.map(I=>(0,Lo.jsx)("li",{children:(0,Lo.jsx)("button",{type:"button","aria-current":(I.clientId?y.includes(I.clientId):I.key===R)?"true":void 0,onClick:()=>{S("all"),v(I.key),I.clientId?b(I.clientId,null):x(),s(I.at())},children:I.name})},I.key))})]},C.path??C.key))}),g&&(0,Lo.jsx)("button",{type:"button",className:"studio-action",disabled:h,onClick:w,children:(0,Mg.__)("Show more pages","spacepress-admin")})]})}var U1,VX,z1,Ag,Mg,Lo,DX,HX=u(()=>{"use strict";U1=l(V(),1),VX=l(rt(),1),z1=l(rn(),1),Ag=l(Te(),1),Mg=l(Pe(),1);Ge();k1();ss();fg();E1();Lo=l(T(),1),DX=e=>e?.getBoundingClientRect().top??0});function FX(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function qc(e,t){let n=FX(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??kP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function tu(e,t){let n=FX(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,kP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??kP(e))-r)}var kP,W1=u(()=>{"use strict";kP=e=>e.documentElement.scrollHeight});function jX({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,Do.useState)(t),[c,p]=(0,Do.useState)(""),f=(0,Do.useRef)(i);f.current=i;let m=(0,Do.useRef)(null),g=(0,Do.useRef)(n);(0,Do.useEffect)(()=>{s.current=()=>{let R=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:R?.defaultView&&R.readyState==="complete"?qc(R,R.defaultView.scrollY):null}}},[s,a]),(0,Do.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(R,v){let k=R.getAttribute("href"),S=new URL(v.link,window.location.origin);if(!k||!URL.canParse(k,S))return;let C=new URL(k,S),P=C.origin===window.location.origin?await e.find(C.pathname):void 0;P?(p(""),g.current=null,d(P)):p((0,Og.sprintf)((0,Og.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function w(R){R.key==="Escape"&&!R.defaultPrevented&&f.current()}(0,Do.useEffect)(()=>(document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)),[]);let b=(0,Do.useRef)(a);b.current=a;let x=(0,Do.useRef)(new WeakSet);function y(R){!R||x.current.has(R)||(x.current.add(R),R.addEventListener("click",v=>{let k=v.target.closest("a[href], area[href]");!k||k.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(k,b.current))},!0),R.addEventListener("auxclick",v=>v.preventDefault(),!0),R.addEventListener("keydown",w))}return(0,Do.useEffect)(()=>{let R=requestAnimationFrame(function v(){let k=m.current?.querySelector("iframe")?.contentDocument;y(k),(!k||k.URL==="about:blank"||k.readyState!=="complete")&&(R=requestAnimationFrame(v))});return()=>cancelAnimationFrame(R)},[a]),(0,Lg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Og.__)("Preview","spacepress-admin"),children:[(0,Lg.jsx)(C1,{page:a,copy:r(a),onLoad:({contentDocument:R})=>{y(R),R&&g.current&&R.defaultView?.scrollTo(0,tu(R,g.current))}},a.key),(0,Lg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var Do,Og,Lg,zX=u(()=>{"use strict";Do=l(V(),1),Og=l(Pe(),1);E1();W1();Lg=l(T(),1)});import{ReviewItems as Iue,useReview as Nue}from"@spacepress-admin/admin-toolkit";function UX({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:p}=Nue(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],w=r?(0,Bt.sprintf)((0,Bt.__)("Publish %s?","spacepress-admin"),r.title):(0,Bt.__)("Review & publish","spacepress-admin");return(0,vn.jsxs)(mr.Modal,{title:w,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,vn.jsx)(mr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,Bt.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,vn.jsx)(mr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,Bt.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,Bt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,vn.jsx)(mr.Notice,{status:"warning",isDismissible:!1,children:(0,Bt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,vn.jsx)("p",{children:f.state==="published"?(0,Bt.__)("This version is already published.","spacepress-admin"):(0,Bt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,vn.jsx)(mr.Spinner,{}),r&&(m||a)&&(0,vn.jsxs)(vn.Fragment,{children:[(0,vn.jsx)("p",{className:"studio-publish__lead",children:(0,Bt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,vn.jsx)("p",{className:"studio-publish__lead",children:(0,Bt.sprintf)((0,Bt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,vn.jsx)(mr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,Bt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,Bt.sprintf)((0,Bt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,Bt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,vn.jsxs)(mr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,Bt.sprintf)((0,Bt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,Bt.__)("Visitors never see notes.","spacepress-admin")]}),(0,vn.jsx)(Iue,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,vn.jsxs)("footer",{children:[(0,vn.jsx)(mr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,Bt.__)("Keep editing","spacepress-admin")}),m&&(0,vn.jsx)(mr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void p("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,Bt.__)("Publishing","spacepress-admin"):(0,Bt.__)("Publish","spacepress-admin")})]})]})}var mr,Bt,vn,WX=u(()=>{"use strict";mr=l(rt(),1),Bt=l(Pe(),1),vn=l(T(),1)});function Lue(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function $X(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Due(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(yi.store).getEditedEntityRecord("postType",t,n);if(i&&KX({...i,content:Uc(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function GX(e,{records:t,build:n},o){let r=e.resolveSelect(yi.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),p=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(p&&KX(p,a.data))continue;if(Sn(a.name)){await Due(e,a)||s.push(a);continue}(!!p&&a.build===void 0&&n===o.build&&a.version===o.versionOf(PP(a))&&a.base===(d?p._rev:p.sp_base)&&!e.select(yi.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function Vue(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,IP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([p,f])=>p.startsWith("_")||/^(style|className|url|id)$/.test(p)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function XX({ready:e,build:t,draft:n,collect:o}){let r=(0,nu.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,nu.useDispatch)(YX.store),c=(0,nu.useSelect)(h=>{let w=h(yi.store).getCurrentUser()?.id,b=h(yi.store).getEntityRecord("root","__unstableBase",void 0)?.home;return w&&b?[Oue,w,new URL(b).pathname].join("-"):null},[]),p=(0,Pl.useRef)({build:t,draft:n,collect:o});p.current={build:t,draft:n,collect:o};let f=(0,Pl.useCallback)(h=>{let{draft:w}=p.current;return w?.items.some(b=>Hn(a1[b.rest],b.id)===h)?w.id:null},[]),m=(0,Pl.useCallback)(()=>{if(!c)return;if(EP)return $X(c,null);let h=r.select(yi.store),w=p.current.collect().flatMap(({name:R,id:v,data:k})=>{if(!Number(v))return[];let S=Hn(R,v),C=R==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,P=h.getEditedEntityRecord("postType",R,v);return[{name:R,id:Number(v),title:String(TP(P&&P.title)||(0,Vo.__)("(no title)","spacepress-admin")),version:f(S),data:k,base:(R==="sp_tsx_text"?C?.rev:ci.get(S)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(w.map(PP)),x=Dg.get(c),y=(x?.records??[]).filter(R=>!b.has(PP(R))).map(R=>x.build===p.current.build?R:{...R,build:x.build});$X(c,{at:w.length||!x?Date.now():x.at,build:p.current.build,records:[...w,...y]})},[c,r,f]),g=(0,Pl.useCallback)(async h=>{if(!c)return;let w=S=>S.length?Dg.set(c,{...h,records:S}):Dg.delete(c),{fresh:b,old:x}=await GX(r,h,{build:p.current.build,versionOf:f});if(!b.length&&!x.length){w([]),d(RP),m();return}w([...b,...x]);let y=S=>{w(S),d(RP),d(Mue),m(),S.length&&g({...h,records:S})},R=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let S=await GX(r,h,{build:p.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(yi.store),P=[...S.old],I=!0;for(let _ of S.fresh){let A=I?{}:{isCached:!0};if(_.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(_.id,_.page,_.base,_.data,A)){P.push(_);continue}}else{let E=r.select(yi.store).getRawEntityRecord("postType",_.name,_.id),{content:O,...N}=_.data,L=typeof O=="string"?zc(O,E?._rev):void 0;await C("postType",_.name,_.id,{...N,...L!==void 0&&{content:L,blocks:(0,IP.parse)(L)}},A)}I=!1}y(P);let M=S.fresh.filter(_=>!P.includes(_));M.length&&s((0,Vo.sprintf)((0,Vo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),CP(M)),{type:"snackbar",id:"studio-recovered"})},k=()=>navigator.clipboard.writeText(Vue(x)).then(()=>void s((0,Vo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Vo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Vo.sprintf)((0,Vo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),CP(b),R),x.length>0&&(0,Vo.sprintf)((0,Vo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),CP(x),R)].filter(Boolean).join(" "),{id:RP,isDismissible:!1,actions:[...b.length?[{label:(0,Vo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,Vo.__)("Copy text","spacepress-admin"),onClick:()=>void k()}]:[],{label:(0,Vo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:S}of[...b,...x])window.sessionStorage.removeItem(Aue(S));y([])}}]})},[c,r,f,m,d,s,a,i]);(0,Pl.useEffect)(()=>{if(!e||!c)return;EP=!1;let h=Dg.get(c)??(r.select(yi.store).__experimentalGetDirtyEntityRecords().length?null:Lue(c));h&&(Dg.set(c,h),g(h));let w=0,b=()=>{w||=window.setTimeout(()=>{w=0,m()},400)},x=()=>{clearTimeout(w),w=0,m()},y=r.subscribe(b,yi.store);return window.addEventListener("pagehide",x),()=>{y(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Pl,IP,yi,nu,qX,Vo,YX,RP,Mue,Aue,Oue,Dg,EP,TP,PP,CP,KX,ZX=u(()=>{"use strict";Pl=l(V(),1),IP=l(fi(),1),yi=l(yt(),1),nu=l(Te(),1),qX=l(Ra(),1),Vo=l(Pe(),1),YX=l(fo(),1);ns();wr();sg();c1();RP="studio-recovery",Mue="wpEditorAutosaveRestore",Aue=e=>"wp-autosave-block-editor-post-"+e,Oue="wp-autosave-spacepress-pages",Dg=new Map,EP=!1;(0,qX.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{EP=!0});TP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,PP=({name:e,id:t})=>Hn(e,t),CP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),KX=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?FT(TP(e.content),o):JSON.stringify(TP(e[n]))===JSON.stringify(o))});function JX({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Vg.useRef)(null);(0,Vg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let p=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!p||c.button!==0||c.target.closest("button"))return;let f=p.getBoundingClientRect(),m=f.width/(p.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let p=i.current;if(!p||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!Hue.includes(c.key))||(p.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Vg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+Bue,p=a.getSelection(),f=()=>{let b=p?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&p?.collapse(y.offsetNode,y.offset)},w=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let y=(p?.anchorNode instanceof d.Element?p.anchorNode:p?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&p?.selectAllChildren(y)}else if(x==="End"||x==="Home")p?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let y=x;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}w=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(w)},[t,n,r])}var Vg,Bue,Hue,QX=u(()=>{"use strict";Vg=l(V(),1),Bue=2e3,Hue=["End","Home","Backspace"]});function $ue({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?jue:0,s=o?12:Fue,a=e*t+(e-1)*G1;return{inset:i,edge:s,overview:Math.min(.5,$1((r.width-i-s*2)/a)),focus:$1(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Bg,Math.min(1,(r.width-i-s-(o?s:iZ))/t))}}function sZ(e,t,n){let[o,r]=(0,Mn.useState)(null),[i,s]=(0,Mn.useState)({width:0,height:0}),[a,d]=(0,Mn.useState)(null),c=(0,nZ.useReducedMotion)(),{width:p,all:f}=e,{inset:m,edge:g,overview:h,focus:w,single:b}=$ue(e,i),x=a??(f?h:b),y=f?0:i.width-m-g-(e.aside&&!e.narrow?iZ:g),R=(0,Mn.useCallback)(E=>m+g+Math.max(0,(y-p*E)/2),[m,g,y,p]),v=R(x),k=(0,Mn.useRef)({zoom:0,start:0}),S=(0,Mn.useRef)(null),C=(0,Mn.useRef)(0),[P,I]=(0,Mn.useState)(0);(0,Mn.useEffect)(()=>{if(!o)return;let E=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return E.observe(o),()=>E.disconnect()},[o]);let M=(0,Mn.useCallback)((E,O)=>{k.current={zoom:E,start:O},o?.style.setProperty("--z",String(E)),o?.style.setProperty("--x",O+"px")},[o]);(0,Mn.useLayoutEffect)(()=>{if(!o||!i.width)return;let E={...k.current,left:o.scrollLeft,top:o.scrollTop},O=S.current;cancelAnimationFrame(C.current);let N=E.zoom===0;if(!N&&!O&&E.zoom===x&&E.start===v)return;let L=(H,D,W)=>{if(O&&"page"in O){let U=O.page*(p+G1)*x,X=O.at===void 0?0:Math.max(0,O.top?O.at*x+wi-tZ:O.at*x-(i.height-wi)/3);o.scrollTo(E.left+(U-E.left)*H,E.top+(X-E.top)*H)}else{let{x:U,y:X}=O?O.point:{x:v,y:wi};o.scrollTo((E.left+U-E.start)/E.zoom*D+W-U,(E.top+X-wi)/E.zoom*D+wi-X)}};if(N||c||O?.now){M(x,v),(!N||O)&&L(1,x,v),S.current=null;return}let F=performance.now(),B=H=>{let D=Math.min(1,Math.max(0,(H-F)/Wue)),W=1-(1-D)**3,U=E.zoom*(x/E.zoom)**W,X=E.start+(v-E.start)*W;M(U,X),L(W,U,X),D<1?C.current=requestAnimationFrame(B):S.current=null};return C.current=requestAnimationFrame(B),()=>cancelAnimationFrame(C.current)},[o,i.width,i.height,x,v,p,c,M,P]);let _=(0,Mn.useCallback)((E,O)=>{S.current=O,d(E),I(N=>N+1)},[]),A={x:i.width/2,y:i.height/2};return(0,Mn.useEffect)(()=>{if(!t||!o)return;let E=n?.ownerDocument.documentElement,O=n?.ownerDocument.defaultView?.frameElement,N=new AbortController,{signal:L}=N,F=()=>{S.current&&(cancelAnimationFrame(C.current),S.current=null,d(k.current.zoom))},B=(q,ce,ie)=>{let ye=o.getBoundingClientRect(),Ce=q===E?O?.getBoundingClientRect():null,le=Ce?k.current.zoom:1;return{x:(Ce?.left??0)+ce*le-ye.left,y:(Ce?.top??0)+ie*le-ye.top}},H=q=>{if(!q.ctrlKey&&!q.metaKey)return F();q.preventDefault(),_($1(k.current.zoom*Math.exp(-q.deltaY/240)),{point:B(q.currentTarget,q.clientX,q.clientY),now:!0})},D,W=0,U,X=()=>{W=0,U?.(),U=void 0},z=q=>{if(F(),q.touches.length!==2||!k.current.zoom)return;let[ce,ie]=q.touches,ye=Math.hypot(ce.screenX-ie.screenX,ce.screenY-ie.screenY);if(!ye)return;q.preventDefault();let{zoom:Ce,start:le}=k.current,he=B(q.currentTarget,(ce.clientX+ie.clientX)/2,(ce.clientY+ie.clientY)/2),re=(o.scrollLeft+he.x-le)/Ce,_e=(o.scrollTop+he.y-wi)/Ce;D=(de,Y)=>{let pe=$1(Ce*Math.hypot(de.screenX-Y.screenX,de.screenY-Y.screenY)/ye),Q=(de.screenX+Y.screenX-ce.screenX-ie.screenX)/2,we=(de.screenY+Y.screenY-ce.screenY-ie.screenY)/2,Z=R(pe);M(pe,Z),o.scrollTo(re*pe+Z-he.x-Q,_e*pe+wi-he.y-we)}},G=q=>{if(!D||q.touches.length!==2)return;let[ce,ie]=q.touches;U=()=>D?.(ce,ie),W||=requestAnimationFrame(X)},J=()=>{D&&(cancelAnimationFrame(W),X(),D=void 0,d(k.current.zoom))};for(let q of[o,E])q?.addEventListener("wheel",H,{passive:!1,signal:L}),q?.addEventListener("touchstart",z,{passive:!1,signal:L}),q?.addEventListener("touchmove",G,{passive:!0,signal:L}),q?.addEventListener("touchend",J,{signal:L}),q?.addEventListener("touchcancel",J,{signal:L});return()=>{N.abort(),cancelAnimationFrame(W)}},[o,t,n,_,M,R]),{setStage:r,stage:o,room:i,zoom:x,narrow:e.narrow,tail:f&&x>=Bg?Math.max(g,i.width-v-p*x):g,editable:x>=Bg,inFit:a===null,fit:()=>_(null,f?{page:0}:{point:{x:v,y:wi}}),at:()=>Math.max(0,((o?.scrollTop??0)+tZ-wi)/(k.current.zoom||1)),step(E,O=A){let N=E>0?eZ.find(L=>L>x+.01):eZ.findLast(L=>L<x-.01);N&&_(N,{point:O})},show(E,O,N=!1){_(x>=Bg?a:f?Math.max(Bg,w):null,{page:f?E:0,at:O,top:N})},land:(E,O)=>_(a,{page:f?E:0,at:O,top:!0,now:!0}),reset:()=>_(null,{page:0,now:!0})}}var Mn,nZ,oZ,rZ,G1,wi,Fue,jue,iZ,Bg,zue,Uue,eZ,Wue,tZ,$1,aZ=u(()=>{"use strict";Mn=l(V(),1),nZ=l(tr(),1),oZ=994,rZ=390,G1=94,wi=87,Fue=19,jue=199,iZ=247,Bg=.4,zue=.1,Uue=2,eZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Wue=280,tZ=52,$1=e=>Math.min(Uue,Math.max(zue,e))});import{unlock as Gue}from"@spacepress-admin/admin-toolkit";function pZ(e,t){let n=Gue(e.select(MP.store)).getUndoManager();if(!cZ.has(n)){cZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:p})=>{if(typeof p=="string")return!0;let f=`${p.name}/${p.recordId}`;return p.kind!==lZ?!NP.get(f):(NP.set(f,(NP.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(MP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:lZ,name:o,recordId:r},changes:{text:{from:dZ,to:++dZ}}}])}var MP,lZ,cZ,NP,dZ,uZ=u(()=>{"use strict";MP=l(yt(),1),lZ="spacepress/theirs",cZ=new WeakSet,NP=new Map,dZ=0});import{errorMessage as que}from"@spacepress-admin/admin-toolkit";function hZ(e,{page:t,access:n,others:o}){let r=(0,Yc.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,Yc.useDispatch)(gZ.store),[p,f]=(0,ct.useState)(null),[m,g]=(0,ct.useState)(!0),[h,w]=(0,ct.useState)(null),[b,x]=(0,ct.useState)(null),y=(0,ct.useRef)(!1),R=(0,Yc.useSelect)(Y=>Y(Bo.store).__experimentalGetDirtyEntityRecords(),[]),v=R.filter(({kind:Y,name:pe,key:Q})=>Y==="postType"&&Q!==void 0&&Object.hasOwn(Up,pe)),k=R.length-v.length,S=e&&gu(),{postType:C,postId:P}=t,I=(0,ct.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let pe=Y(Bo.store),we=(S?[{name:C,id:P},...pe.__experimentalGetDirtyEntityRecords().flatMap(({kind:Z,name:fe,key:Ae})=>Z==="postType"&&Ae!==void 0?[{name:fe,id:Ae}]:[]),...og().map(Z=>({name:ar(Z),id:Z.id}))]:[]).filter(({name:Z})=>Sn(Z)).map(({name:Z,id:fe})=>oP(pe,Z,fe));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":Y(mZ.store).isPostSavingLocked()?"locked":null},[e,n,S,C,P]),M=(0,Yc.useSelect)(I,[I]),[_,A]=(0,ct.useState)(!1);(0,ct.useEffect)(()=>{if(M!=="locked")return A(!1);let Y=setTimeout(()=>A(!0),4e3);return()=>clearTimeout(Y)},[M]);let E=M==="locked"&&S&&!_?"syncing":M,O=(0,ct.useRef)({holdOf:I,company:!1,found:p});O.current.holdOf=I,O.current.found=p,O.current.company||=o;let N=(0,ct.useCallback)(()=>{let Y=O.current.holdOf(r.select);if(Y==="access")throw new Error((0,xt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,xt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,xt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),L=(0,ct.useRef)(!1),F=(0,ct.useRef)(new Set),B=(0,ct.useCallback)(async()=>{let Y=await(0,Xr.default)({path:wa+"/versions"});return L.current&&(Y.draft?l1(r,Y.draft.items):rg(),f(Y)),Y},[r]);(0,ct.useEffect)(()=>{if(!e)return;let Y=!0;return L.current=!0,B().then(({draft:pe})=>{let Q=Y&&q1(pe);!pe||!Q||d((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Q,pe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(Yue))}),()=>{Y=!1,L.current=!1,rg(r)}},[e,B,r,d]);let H=(0,ct.useCallback)(()=>{let Y=r.select(Bo.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:pe,name:Q,key:we})=>{if(pe!=="postType"||we===void 0||!Object.hasOwn(Up,Q))return[];let Z=Y.getEntityRecordNonTransientEdits("postType",Q,we);if(!Object.keys(Z).length)return[];let fe="content"in Z?{...Z,content:Uc(r,Q,we,Z.content,Sn(Q))}:Z;return[{name:Q,id:we,edits:Z,data:fe}]})},[r]),D=(0,ct.useCallback)(()=>{for(let{kind:Y,name:pe,key:Q}of r.select(Bo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Q!==void 0&&Object.hasOwn(Up,pe)&&Sn(pe)&&p1(r,pe,Q)},[r]);(0,ct.useEffect)(()=>{if(!S||!p)return;let Y=0,pe=()=>{Y||=window.setTimeout(()=>{Y=0,y.current||D()},250)};pe();let Q=r.subscribe(pe,Bo.store);return()=>{Q(),clearTimeout(Y)}},[S,p,r,D]);let[W,U]=(0,ct.useState)(null),X=(0,ct.useCallback)(async(Y,pe=null)=>{let Q=r.select(Bo.store),we=O.current.found?.draft??null,Z=new Map(og().map(se=>[Hn(ar(se),se.id),se])),fe=new Map((Y.draft?.items??[]).map(se=>[Hn(ar(se),se.id),se])),Ae=Array.from(fe).filter(([se,te])=>!Sn(ar(te))&&Y1(te)!==Y1(Z.get(se))&&Q.hasEditsForEntityRecord("postType",ar(te),te.id));if(Ae.length&&!pe){let se=Y.versions.find(({id:te})=>te===Y.draft.id);return U({version:se,next:Y,pages:Ae.map(([,{title:te}])=>`\u201C${te}\u201D`).join(", ")}),!1}let je=Array.from(Z).filter(([se,te])=>fe.get(se)?.base!==te.base&&Q.hasEntityRecord("postType",ar(te),te.id)),$=await Promise.all(je.map(async([,se])=>({item:se,row:await VY(se)})));if(!L.current)return!1;let oe=we!==null&&Y.versions.find(({id:se})=>se===we.id)?.state==="published";return r.batch(()=>{rg();for(let{item:se,row:te}of $){let ge=ar(se),Ye=Q.getEntityRecord("postType",ge,se.id);oe&&typeof Ye?._rev=="string"&&typeof te._rev=="string"&&(ge==="sp_tsx_page"?window.spPageCopies?.became(Ye._rev,te._rev):window.spComponentText?.became?.(se.id,te._rev)),r.dispatch(Bo.store).receiveEntityRecords("postType",ge,[te])}Y.draft&&l1(r,Y.draft.items);for(let se of new Set([...Z.keys(),...fe.keys()])){let[te,ge]=se.split("/");Sn(te)||Y1(fe.get(se))===Y1(Z.get(se))||!Q.hasEntityRecord("postType",te,ge)||oe&&!fe.has(se)||Q.hasEditsForEntityRecord("postType",te,ge)&&!(pe==="theirs"&&Ae.some(([Ue])=>Ue===se))||(r.dispatch(Bo.store).clearEntityRecordEdits("postType",te,ge),pZ(r,se))}}),O.current.found=Y,f(Y),U(null),D(),!0},[r,D]),z=(0,ct.useRef)(!1),G=(0,ct.useCallback)(async()=>{if(!S||!O.current.found)return!0;if(y.current)return z.current=!0,!0;let Y=await(0,Xr.default)({path:wa+"/versions"});if(!L.current||y.current)return!0;let pe=O.current.found,Q=({versions:Ae})=>Ae.map(({id:je,state:$})=>je+$).join();if(Q(Y)===Q(pe)&&Y.live===pe.live)return!0;let we=new Map(pe.versions.map(({id:Ae,state:je})=>[Ae,je])),Z=Y.versions.find(({id:Ae,state:je})=>we.get(Ae)!==je),fe=await X(Y);return fe&&Z&&!Z.mine&&!we.has(Z.id)?s((0,xt.sprintf)((0,xt.__)("%1$s saved Version %2$d.","spacepress-admin"),Z.author,Z.number),{id:"studio-peer",type:"snackbar"}):fe&&Z?.state==="published"&&s((0,xt.sprintf)((0,xt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),Z.number),{id:"studio-peer",type:"snackbar"}),fe},[S,X,s]),J=(0,ct.useCallback)(async()=>{if(!S)return;let Y=await(0,Xr.default)({path:wa+"/versions"});if(Y.draft?.id!==O.current.found?.draft?.id&&!await X(Y))throw new Error((0,xt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[S,X]),q=(0,ct.useCallback)(async()=>{let Y=r.select(Bo.store);if(N(),S&&!await gI())throw new Error((0,xt.__)("Others are typing. Try again in a moment.","spacepress-admin"));D(),r.dispatch(fZ.store).__unstableMarkLastChangeAsPersistent();let pe=!!O.current.found?.documents,Q=H().map(se=>{let te=Sn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof te?.sp_base=="string"&&{sp_base:te.sp_base},...te&&pe&&{sp_document:hI(Hn(se.name,se.id))}}}}),we=new Set(Q.map(({name:se,id:te})=>Hn(se,te))),Z=og(),{id:fe}=await(0,Xr.default)({path:wa+"/reviews",method:"POST",data:{version:!0,...S&&{together:O.current.company}}}),Ae=(se,te,ge)=>(0,Xr.default)({path:`/wp/v2/${Up[se]}/${te}`,method:"POST",data:{...ge,sp_review:fe}}),je=0;for(let se of Z){let te=ar(se);if(we.has(Hn(te,se.id)))continue;let{content:ge,_rev:Ye,...Ue}=se.params;await Ae(te,se.id,{...Ue,...te==="page"&&{sp_base:se.base},...Ye!==void 0&&{_rev:Ye},...ge!==void 0&&{content:zc(String(ge),Ye)},...pe&&se.document&&{sp_document:se.document}}),je++}for(let{name:se,id:te,data:ge,extra:Ye}of Q){let Ue=Z.find(Qe=>Hn(ar(Qe),Qe.id)===Hn(se,te))?.params;await Ae(se,te,{...Ue,...ge,...Ye}),je++}N(),await(0,Xr.default)({path:`${wa}/reviews/${fe}/seal`,method:"POST",data:{count:je,...S&&{after:O.current.found?.draft?.id??0}}}),S&&h0();let $=await(0,Xr.default)({path:wa+"/versions"}),{draft:oe}=$;if(oe?.id!==fe)throw new Error((0,xt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{l1(r,oe.items);for(let{name:se,id:te,edits:ge}of Q){let Ye=Y.getEntityRecord("postType",se,te);Ye&&r.dispatch(Bo.store).receiveEntityRecords("postType",se,[Ye],void 0,!1,ge)}}),O.current.company=o,S?(O.current.found=$,f($),D()):await B(),oe},[r,H,B,N,S,D,o]),ce=(0,ct.useCallback)(async()=>{await J();try{return await q()}catch(Y){if(Y.code!=="version_moved")throw Y;return await J(),q()}},[J,q]),[ie,ye]=(0,ct.useState)(null),Ce=(0,ct.useCallback)(async Y=>{let pe=r.select(Bo.store);for(let Q of Y){let we=ar(Q),Z=pe.getEntityRecord("postType",we,Q.id);if(!Z)continue;let fe=await(0,Xr.default)({path:`/wp/v2/${Q.rest}/${Q.id}?context=edit`});typeof Z._rev=="string"&&typeof fe._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(Z._rev,fe._rev):window.spComponentText?.became?.(Q.id,fe._rev)),r.dispatch(Bo.store).receiveEntityRecords("postType",we,[fe])}},[r]),le=(0,ct.useCallback)(async(Y,pe,Q)=>{if(y.current)return!1;y.current=!0,w(Y),c("studio-save");try{return await pe(),!0}catch(we){return i(que(we,Q),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{y.current=!1,w(null),z.current&&(z.current=!1,G().catch(()=>{}))}},[i,c,G]),he=(0,ct.useCallback)(()=>le("save",async()=>{if(N(),!H().length)return;let Y=p?.draft&&q1(p.draft),{number:pe}=await ce();c("studio-stale"),a(Y?(0,xt.sprintf)((0,xt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),pe,Y,p.draft.number):(0,xt.sprintf)((0,xt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),pe),{id:"studio-save",type:"snackbar"})},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,p,H,ce,N,a,c]),re=(0,ct.useCallback)(()=>le("save",async()=>{if(N(),S){await J(),D();let fe=O.current.found?.draft??null,Ae=q1(fe);if(Ae&&!H().length)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,fe.number));if((H().length||fe?.outdated)&&(fe=await ce()),!fe)throw new Error((0,xt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ye(fe);return}let Y=p?.draft??null,pe=await(0,Xr.default)({path:wa+"/versions"}),Q=pe.draft&&pe.draft.id!==Y?.id?pe.versions.find(({id:fe})=>fe===pe.draft.id):void 0;if(Q&&!F.current.has(Q.id))throw F.current.add(Q.id),f(fe=>fe&&{...fe,versions:pe.versions}),new Error((0,xt.sprintf)((0,xt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Q.number,Q.author));if(Y&&pe.draft?.id===Y.id&&(Y=pe.draft),Y&&pe.versions.find(({id:fe})=>fe===Y.id)?.state!=="ready"&&!H().length)throw await B(),new Error((0,xt.sprintf)((0,xt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let Z=q1(Y);if(Z)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Z,Y.number));(!Y||Y.outdated||H().length)&&(Y=await ce()),c("studio-stale"),ye(Y)},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,p,B,H,ce,c,N,S,J,D]),_e=(0,ct.useCallback)(async Y=>{let pe=S?ie:p?.draft;if(N(),y.current||pe?.id!==Y)throw new Error((0,xt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));y.current=!0,w("publish");try{let Q;await(0,Xr.default)({path:`${wa}/reviews/${Y}/publish`,method:"POST"}).catch($=>{Q=$});let we=await(0,Xr.default)({path:wa+"/versions"}),Z=we.versions.find($=>$.id===Y)?.state==="ready",fe={...we,draft:Z?pe:null};if(S&&we.versions.find($=>$.id===Y)?.state==="published")h0(),await X(we);else if(we.live!==pe.number)throw S||f(fe),Q??new Error((0,xt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));S||(rg(),await Ce(pe.items),f(fe));let Ae=r.select(Bo.store),je=pe.items.flatMap($=>($.rest==="pages"?Ae.getEntityRecord("postType","page",$.id)?.status:"publish")==="publish"?[]:[$.title]);x({number:pe.number,hidden:je})}finally{y.current=!1,w(null)}},[p,ie,S,X,N,Ce,r]),de=v.length>0;return(0,ct.useEffect)(()=>{de&&x(null)},[de]),{ready:p!==null,supported:m,busy:h,unsaved:de,others:k,save:he,review:re,reviewing:ie,closeReview:()=>ye(null),publish:_e,announced:b,reload:B,collect:H,sync:G,hold:E,shared:S,open:v.map(({name:Y})=>Y),conflict:W,settleConflict:Y=>{W&&X(W.next,Y)},build:p?.build??null,draft:p?.draft??null,live:p?.live??null,versions:p?.versions??[],dismiss:()=>x(null)}}var ct,Xr,fZ,Bo,Yc,mZ,xt,gZ,wa,q1,Y1,Yue,bZ=u(()=>{"use strict";ct=l(V(),1),Xr=l(oo(),1),fZ=l(rn(),1),Bo=l(yt(),1),Yc=l(Te(),1),mZ=l(Ur(),1),xt=l(Pe(),1),gZ=l(fo(),1);wr();sg();uZ();gg();c1();wa="/spacepress-admin/v1",q1=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",Y1=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},Yue={draft:null,live:null,versions:[]}});function yZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,xZ.useRegistry)(),{at:s}=r,a=(0,Hg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(K1.store),p=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:qc(o.ownerDocument,s())};p&&(g.block={name:c.getBlockName(p)??"",path:[...c.getBlockParents(p),p].map(h=>c.getBlockIndex(h)),...f.clientId===p&&m.clientId===p&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),xl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Hg.useEffect)(()=>e?wv(a):void 0,[e,a]);let d=(0,Hg.useCallback)(({block:c})=>{let p=i.select(K1.store);if(!c||p.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=p.getBlockOrder(f)[h]??"gone";if(p.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(K1.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var Hg,K1,xZ,wZ=u(()=>{"use strict";Hg=l(V(),1),K1=l(rn(),1),xZ=l(Te(),1);ns();W1()});var vZ=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='01d23939ef']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","01d23939ef"),e.appendChild(document.createTextNode(`.studio-off {
  display: contents;
}

.studio, .studio-menu, .studio-live {
  --studio-blue: #2f62d6;
  --studio-paper: light-dark(#fff, #232323);
  --studio-quiet: light-dark(#f4f4f4, #323232);
  --studio-pressed: light-dark(#ebebeb, #3d3d3d);
  --studio-soft: light-dark(#6b6b6b, #b4b4b4);
  --studio-shadow: 0 0 0 .5px #0000000d, 0 1px 2px #0000000a, 0 6px 18px #00000014;
}

.studio {
  color: var(--sp-fg);
  font: 400 13px/1.35 var(--sp-font-sans);
  -webkit-font-smoothing: antialiased;
  background: light-dark(#ebebeb, #161616);
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.studio, .studio *, .studio :before, .studio :after {
  box-sizing: border-box;
}

.studio .spacepress-unsaved-dot {
  background: var(--studio-blue);
  width: 5px;
  height: 5px;
}

.studio .interface-interface-skeleton__header, .studio .interface-interface-skeleton__sidebar, .studio .interface-interface-skeleton__secondary-sidebar, .studio .interface-interface-skeleton__footer, .studio .interface-interface-skeleton__actions, .studio .interface-interface-skeleton__editor > .editor-notices, .studio .interface-interface-skeleton__content > :not(.editor-visual-editor), .studio .block-editor-block-contextual-toolbar {
  display: none !important;
}

.studio .interface-interface-skeleton__body {
  overscroll-behavior: auto;
}

.studio .interface-interface-skeleton, .studio .interface-interface-skeleton__editor, .studio .interface-interface-skeleton__body, .studio .interface-interface-skeleton__content, .studio .editor-visual-editor {
  background: none;
  width: auto;
  height: auto;
  max-height: none;
  margin: 0;
  padding: 0;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

body:has(.studio) .block-editor-block-popover {
  display: none !important;
}

.studio-tool {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-tool:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-tool:disabled {
  cursor: default;
  opacity: .32;
}

.studio-tool {
  border-radius: 50%;
  flex: none;
  width: 27px;
  height: 27px;
}

.studio-tool svg {
  fill: currentColor;
}

.studio-tool:hover:not(:disabled) {
  background: var(--studio-quiet);
}

.studio-tool[aria-pressed="true"] {
  background: var(--studio-pressed);
}

.studio-text {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-text:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-text:disabled {
  cursor: default;
  opacity: .32;
}

.studio-text {
  white-space: nowrap;
  border-radius: 14px;
  gap: 5px;
  height: 27px;
  padding-inline: 9px;
  font-weight: 500;
}

.studio-text:hover:not(:disabled), .studio-text[aria-expanded="true"] {
  background: var(--studio-quiet);
}

.studio-text svg {
  fill: currentColor;
}

.studio-pill {
  background: var(--studio-paper);
  height: 32px;
  box-shadow: var(--studio-shadow);
  pointer-events: auto;
  border-radius: 16px;
  align-items: center;
  padding-inline: 2px;
  display: flex;
}

.studio-rule {
  background: light-dark(#e4e4e4, #444);
  width: 1px;
  height: 13px;
  margin-inline: 5px;
}

.studio-header {
  z-index: 5;
  pointer-events: none;
  gap: 7px;
  display: flex;
  position: absolute;
  inset: 10px 10px auto;
}

.studio-header .spacepress-admin-site-icon-link {
  width: 27px;
  height: 27px;
  color: inherit;
  border-radius: 50%;
}

.studio-header .spacepress-admin-site-icon-link svg {
  fill: currentColor;
  width: 18px;
  height: 18px;
}

.studio-header .spacepress-admin-site-icon-link:hover {
  background: var(--studio-quiet);
}

.studio-space .studio-text > span {
  text-overflow: ellipsis;
  max-width: 170px;
  overflow: hidden;
}

.studio-modes {
  gap: 7px;
  display: flex;
}

.studio-space-between {
  flex: 1;
}

.studio-sizes {
  gap: 2px;
}

.studio-segments {
  display: flex;
}

.studio-segments button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-segments button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-segments button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-segments button {
  height: 27px;
  color: var(--studio-soft);
  border-radius: 14px;
  flex: 1;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-segments button svg {
  fill: currentColor;
}

.studio-segments button[aria-pressed="true"] {
  background: var(--studio-pressed);
  color: var(--sp-fg);
}

.studio-status {
  background: #22c04b;
  border-radius: 50%;
  width: 6px;
  height: 6px;
  margin-inline-end: 2px;
}

.studio-status:is([data-state="unsaved"], [data-state="saved"]) {
  background: #e39b18;
}

.studio-status[data-state="held"] {
  background: var(--studio-soft);
}

.studio-split {
  border-radius: 14px;
  gap: 1px;
  display: flex;
}

.studio-split button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-split button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-split button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-split button {
  background: var(--studio-quiet);
  height: 25px;
  color: var(--sp-fg);
  white-space: nowrap;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-split button svg {
  fill: currentColor;
}

.studio-split button:first-child {
  border-radius: 13px 3px 3px 13px;
}

.studio-split button:first-child:disabled {
  opacity: 1;
  color: light-dark(#a5a5a5, #7c7c7c);
}

.studio-split .components-dropdown button {
  border-radius: 3px 13px 13px 3px;
  padding-inline: 4px 6px;
}

.studio-split[data-state="on"] button {
  background: var(--sp-primary);
  color: var(--sp-primary-fg);
}

.studio-split[data-state="on"] button:disabled {
  color: var(--sp-primary-fg);
}

.studio-split[data-state="live"] button {
  color: var(--sp-fg);
  background: light-dark(#dff9e5, #1d4a2a);
}

.studio-split[data-state="live"] button:disabled {
  color: var(--sp-fg);
}

.studio-zoom {
  z-index: 5;
  position: absolute;
  inset-block-end: 10px;
  inset-inline-start: 10px;
}

.studio-zoom .studio-text {
  font-variant-numeric: tabular-nums;
  min-width: 46px;
}

.studio-zoom .studio-text + .studio-tool + .studio-tool {
  margin-inline-start: 6px;
}

.studio-stage {
  overscroll-behavior: contain;
  touch-action: pan-x pan-y;
  scrollbar-width: none;
  cursor: default;
  position: absolute;
  inset: 0;
  overflow: auto;
}

.studio-stage::-webkit-scrollbar {
  display: none;
}

.studio-stage[inert] {
  visibility: hidden;
}

.studio-stage[data-panning] {
  cursor: grabbing;
  user-select: none;
}

.studio-stage[data-panning] iframe {
  pointer-events: none;
}

.studio-row-of-pages {
  min-height: 100%;
  width: calc(var(--x, 0px) + (var(--count) * var(--w) + (var(--count) - 1) * var(--gap)) * var(--z, 1) * 1px + var(--tail));
  height: calc(var(--top) + 80px + var(--tall) * var(--z, 1) * 1px);
  position: relative;
}

.studio-board {
  width: calc(var(--w) * var(--z, 1) * 1px);
  position: absolute;
  inset-block-start: var(--top);
  inset-inline-start: calc(var(--x, 0px) + var(--i) * (var(--w) + var(--gap)) * var(--z, 1) * 1px);
}

.studio-board > header {
  height: 27px;
  color: var(--studio-soft);
  align-items: center;
  gap: 5px;
  padding-inline: 1px;
  font-size: 12px;
  display: flex;
  position: absolute;
  inset: auto 0 100%;
}

.studio-board > header svg {
  fill: currentColor;
  flex: none;
}

.studio-board > header[aria-current] {
  color: var(--sp-fg);
}

.studio-board > header .spacepress-unsaved-dot {
  margin: 0;
}

.studio-board__name {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.studio-board__status {
  color: var(--studio-soft);
}

.studio-board__tools {
  opacity: 0;
  margin-inline-start: auto;
  display: flex;
}

.studio-board__tools .studio-tool, .studio-board__tools .components-button.studio-tool {
  width: 22px;
  min-width: 22px;
  height: 22px;
  color: var(--studio-soft);
  border-radius: 50%;
  padding: 0;
}

.studio-board__tools .components-button.studio-tool svg {
  width: 16px;
}

.studio-board:is(:hover, :focus-within, [data-active]) .studio-board__tools {
  opacity: 1;
}

.studio-board__sheet {
  height: calc(var(--h) * var(--z, 1) * 1px);
  background: #fff;
  border-radius: 5px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 0 0 .5px #0000000f, 0 2px 10px #0000000d;
}

.studio-board__sheet iframe {
  transform: scale(var(--z, 1));
  transform-origin: 0 0;
  border: 0;
  display: block;
}

.studio-board__sheet > button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-board__sheet > button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-board__sheet > button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-board__sheet > button {
  border-radius: 5px;
  width: 100%;
  position: absolute;
  inset: 0;
}

.studio-board__sheet > button:hover {
  box-shadow: inset 0 0 0 1.5px #2f62d68c;
}

.studio-board__sheet > button:focus-visible {
  box-shadow: inset 0 0 0 2px var(--studio-blue);
  outline: 0;
}

.studio-editor {
  width: calc(var(--w) * 1px);
  height: calc(var(--h) * 1px);
  border-radius: calc(5px / var(--z, 1));
  transform: scale(var(--z, 1));
  transform-origin: 0 0;
  opacity: 0;
  pointer-events: none;
  background: #fff;
  position: absolute;
  inset-block-start: var(--top);
  inset-inline-start: calc(var(--x, 0px) + var(--i) * (var(--w) + var(--gap)) * var(--z, 1) * 1px);
  overflow: hidden;
}

.studio-editor:dir(rtl) {
  transform-origin: 100% 0;
}

.studio-editor[data-live] {
  opacity: 1;
}

.studio-editor[data-live]:not([inert]) {
  pointer-events: auto;
}

.studio-block-tools {
  z-index: 2;
  background: var(--studio-paper);
  height: 21px;
  box-shadow: var(--studio-shadow);
  transform: translateX(max(-100% - 8px, var(--bx) * var(--z, 1) * -1px - clamp(14px, var(--x, 0px) - 4px, 44px)));
  border-radius: 7px;
  display: flex;
  position: absolute;
  inset-block-start: calc(var(--top) + var(--by) * var(--z, 1) * 1px);
  inset-inline-start: calc(var(--x, 0px) + (var(--i) * (var(--w) + var(--gap)) + var(--bx)) * var(--z, 1) * 1px);
}

.studio-block-tools button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-block-tools button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-block-tools button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-block-tools button {
  border-radius: 7px;
  width: 20px;
  height: 21px;
}

.studio-block-tools button svg {
  fill: currentColor;
}

.studio-block-tools button:hover {
  background: var(--studio-quiet);
}

.studio-block-tools > .components-dropdown button {
  color: var(--studio-blue);
}

.studio-block-tools > .studio-drag {
  cursor: grab;
  touch-action: none;
}

.studio-block-tools > .studio-drag[aria-pressed] {
  background: var(--studio-blue);
  color: #fff;
}

[data-dragging="pointer"] .studio-block-tools {
  opacity: 0;
}

@media (pointer: coarse) {
  .studio-block-tools {
    height: 38px;
    border-radius: 12px;
    inset-inline-start: calc(var(--x, 0px) + (var(--i) * (var(--w) + var(--gap)) + var(--bx) + var(--bw)) * var(--z, 1) * 1px);
    transform: translate(-100%, calc(-100% - 7px));
  }

  .studio-block-tools:dir(rtl) {
    transform: translate(100%, calc(-100% - 7px));
  }

  .studio-block-tools button {
    border-radius: 12px;
    width: 42px;
    height: 38px;
  }

  .studio-block-tools button svg {
    width: 20px;
    height: 20px;
  }
}

.studio[data-dragging="pointer"] {
  cursor: grabbing;
  user-select: none;
}

.studio[data-dragging="pointer"] iframe {
  pointer-events: none;
}

.studio-drop {
  z-index: 2;
  width: calc(var(--bw) * var(--z, 1) * 1px);
  background: var(--studio-blue);
  pointer-events: none;
  border-radius: 2px;
  height: 3px;
  margin-block-start: -1.5px;
  position: absolute;
  inset-block-start: calc(var(--top) + var(--by) * var(--z, 1) * 1px);
  inset-inline-start: calc(var(--x, 0px) + (var(--i) * (var(--w) + var(--gap)) + var(--bx)) * var(--z, 1) * 1px);
}

.studio-drop[data-upright] {
  width: 3px;
  height: calc(var(--bh) * var(--z, 1) * 1px);
  margin-block-start: 0;
}

.studio-chip {
  z-index: 9;
  pointer-events: none;
  color: #fff;
  width: max-content;
  font: 500 12px/1.3 var(--sp-font-sans);
  background: #1b1b1b;
  border-radius: 11px;
  margin: 14px 0 0 14px;
  padding: 4px 10px;
  position: fixed;
  inset: 0 auto auto 0;
}

.studio-chip small {
  opacity: .75;
  max-width: 220px;
  font-size: 11px;
  font-weight: 400;
  display: block;
}

.studio-face {
  width: var(--size, 22px);
  height: var(--size, 22px);
  background: var(--person);
  color: var(--person-ink, #fff);
  box-shadow: 0 0 0 1.5px var(--studio-paper), 0 0 0 3px var(--person);
  font: 600 calc(var(--size, 22px) * .5)/1 var(--sp-font-sans);
  border-radius: 50%;
  flex: none;
  place-items: center;
  display: inline-grid;
  overflow: hidden;
}

.studio-face img {
  width: 100%;
  height: 100%;
}

.studio-people {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-people:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-people:disabled {
  cursor: default;
  opacity: .32;
}

.studio-people {
  border-radius: 14px;
  height: 27px;
  padding-inline: 6px 8px;
}

.studio-people .studio-face + .studio-face {
  margin-inline-start: -4px;
}

.studio-people small {
  color: var(--studio-soft);
  margin-inline-start: 6px;
}

.studio-people:hover, .studio-people[aria-expanded="true"] {
  background: var(--studio-quiet);
}

.studio-faces {
  align-items: center;
  gap: 5px;
  padding-inline: 4px;
  display: inline-flex;
}

.studio-faces small {
  color: var(--studio-soft);
}

.studio-notes-button {
  position: relative;
}

.studio-notes-button small {
  background: var(--studio-blue);
  color: #fff;
  min-width: 13px;
  font: 600 9px/13px var(--sp-font-sans);
  border-radius: 7px;
  padding-inline: 3px;
  position: absolute;
  inset: 0 -1px auto auto;
}

.studio-others {
  z-index: 3;
  pointer-events: none;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.studio-others [hidden] {
  display: none;
}

.studio-pointer {
  position: absolute;
  inset: 0 auto auto 0;
}

.studio-pointer svg {
  filter: drop-shadow(0 1.5px 3px #0000003d);
  fill: var(--person);
  margin: -1px 0 0 -1px;
  display: block;
  overflow: visible;
}

.studio-pointer[data-resting] {
  opacity: .48;
}

.studio-pointer[data-kind="touch"] svg {
  display: none;
}

.studio-pointer[data-kind="touch"]:before {
  content: "";
  background: var(--person);
  opacity: .4;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  margin: -13px 0 0 -13px;
  position: absolute;
}

.studio-pointer__name, .studio-beside__name {
  background: var(--person);
  max-width: 18ch;
  color: var(--person-ink);
  font: 600 11px/20px var(--sp-font-sans);
  text-overflow: ellipsis;
  white-space: nowrap;
  padding-inline: 8px;
  overflow: hidden;
}

.studio-pointer__name {
  opacity: 0;
  border-radius: 3px 10px 10px;
  transition: opacity .18s;
  position: absolute;
  inset: 15px auto auto 12px;
}

[data-named] > .studio-pointer__name {
  opacity: 1;
}

[data-side~="above"] > .studio-pointer__name {
  border-radius: 10px 10px 10px 3px;
  inset-block-start: -21px;
}

[data-side~="left"] > .studio-pointer__name {
  border-radius: 10px 3px 10px 10px;
  inset-inline: auto 6px;
}

[data-side="above left"] > .studio-pointer__name {
  border-radius: 10px 10px 3px;
}

.studio-beside {
  align-items: center;
  display: flex;
  position: absolute;
  inset: 0 auto auto 0;
}

.studio-beside[data-kind="bar"] {
  background: var(--person);
  border-radius: 2px;
  width: 3px;
}

.studio-beside[data-kind="bar"] > * {
  display: none;
}

.studio-beside .studio-face {
  --size: 18px;
}

.studio-beside__name {
  opacity: 0;
  border-radius: 10px;
  max-width: 58px;
  margin-inline-start: 5px;
  transition: opacity .18s;
}

[data-named] > .studio-beside__name {
  opacity: 1;
}

.studio-their-field {
  border: 1.5px solid var(--person);
  border-radius: 3px;
  position: absolute;
  inset: 0 auto auto 0;
}

.studio-following {
  z-index: 4;
  border: 2px solid var(--person);
  pointer-events: none;
  position: absolute;
  inset: 0;
}

.studio-following button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-following button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-following button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-following button {
  background: var(--person);
  height: 28px;
  color: var(--person-ink);
  pointer-events: auto;
  border-radius: 14px;
  padding-inline: 14px;
  font-weight: 600;
  position: absolute;
  inset-block-end: 12px;
  inset-inline-start: 50%;
  transform: translateX(-50%);
}

@media (prefers-reduced-motion: reduce) {
  .studio-pointer__name, .studio-beside__name {
    transition: none;
  }
}

.studio-notes {
  flex-direction: column;
  gap: 6px;
  width: 235px;
  padding: 8px;
  display: flex;
  inset-block-end: 10px;
  inset-inline-end: 10px;
  overflow: hidden;
}

.studio-notes > header {
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  display: flex;
}

.studio-notes > header strong {
  padding-inline-start: 6px;
  font-weight: 500;
}

.studio-notes p {
  margin: 0;
}

.studio-notes .studio-hint {
  max-width: none;
  padding-block: 2px;
}

.studio-notes .studio-segments {
  background: var(--studio-quiet);
  border-radius: 14px;
  flex: 1;
}

.studio-notes .studio-segments button {
  height: 25px;
  padding-inline: 6px;
}

.studio-notes .studio-segments button[aria-pressed="true"] {
  background: var(--studio-paper);
}

.studio-notes__comments {
  justify-items: start;
  gap: 10px;
  padding: 6px;
  display: grid;
}

.studio-notes__comments .studio-action {
  gap: 6px;
}

.studio-notes__comments .studio-action svg {
  fill: currentColor;
}

.studio-notes__room {
  flex: 1;
  min-height: 0;
  margin-block-end: -8px;
  margin-inline: -8px;
  overflow: auto;
}

.studio-add-note .components-button.components-menu-item__button {
  background: var(--studio-quiet);
  width: 100%;
  min-height: 32px;
  font: 500 13px/1 var(--sp-font-sans);
  border-radius: 16px;
  justify-content: center;
}

.studio-add-note .components-button.components-menu-item__button .components-menu-item__shortcut {
  display: none;
}

.studio-add-note .components-button.components-menu-item__button .components-menu-item__item {
  min-width: 0;
  margin: 0;
}

.studio-add-note .components-button.components-menu-item__button:hover {
  background: var(--studio-pressed);
}

.studio-notes__room .interface-complementary-area__fill {
  height: auto;
  width: auto !important;
}

.studio-notes__room .interface-complementary-area {
  background: none;
  width: auto;
  height: auto;
  overflow: visible;
}

.studio-notes__room .interface-complementary-area .components-panel {
  background: none;
}

.studio-notes__room .components-panel__header:has(.interface-complementary-area-header__title) {
  display: none;
}

.studio-notes__room .editor-collab-sidebar-panel {
  height: auto;
  padding: 8px;
  overflow: visible;
}

.studio-chat p {
  max-width: 46ch;
}

.studio-chat .components-checkbox-control {
  margin-block-end: 10px;
}

.studio-chat footer {
  justify-content: flex-end;
  gap: 8px;
  margin-block-start: 18px;
  display: flex;
}

.studio-chat.components-modal__frame {
  width: min(480px, 100%);
}

.studio-sidebar-room {
  height: 100%;
}

.studio-panel {
  z-index: 4;
  background: var(--studio-paper);
  max-height: calc(100% - 60px);
  box-shadow: var(--studio-shadow);
  scrollbar-width: none;
  border-radius: 14px;
  position: absolute;
  inset-block-start: 50px;
  overflow: auto;
}

.studio-panel::-webkit-scrollbar {
  display: none;
}

.studio-action {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-action:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-action:disabled {
  cursor: default;
  opacity: .32;
}

.studio-action {
  background: var(--studio-quiet);
  border-radius: 14px;
  min-height: 27px;
  padding-inline: 11px;
  font-weight: 500;
  text-decoration: none;
}

.studio-action:hover:not(:disabled) {
  background: var(--studio-pressed);
}

.studio-outline {
  width: 190px;
  max-height: calc(100% - 110px);
  padding: 5px;
  inset-inline-start: 10px;
}

.studio-outline ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.studio-outline li {
  margin: 0;
}

.studio-outline button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-outline button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-outline button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-outline button {
  text-align: start;
  border-radius: 8px;
  justify-content: flex-start;
  gap: 7px;
  width: 100%;
  min-height: 28px;
  padding-inline: 7px;
}

.studio-outline button svg {
  fill: currentColor;
  flex: none;
}

.studio-outline button > span:not(.spacepress-unsaved-dot, .studio-faces) {
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  overflow: hidden;
}

.studio-outline button:hover {
  background: var(--studio-quiet);
}

.studio-outline button[aria-current="page"] {
  background: var(--studio-pressed);
}

.studio-outline ul ul {
  border-inline-start: 1px solid light-dark(#e6e6e6, #444);
  margin: 2px 0 2px 14px;
  padding-inline-start: 6px;
}

.studio-outline ul ul button {
  min-height: 23px;
  color: var(--studio-soft);
  text-overflow: ellipsis;
  white-space: nowrap;
  padding-inline: 5px;
  font-size: 12px;
  display: block;
  overflow: hidden;
}

.studio-outline ul ul button[aria-current] {
  color: var(--sp-fg);
  font-weight: 500;
}

.studio-inspector {
  width: 227px;
  padding: 12px;
  font-size: 12px;
  inset-inline-end: 10px;
}

.studio-trail {
  display: flex;
}

.studio-trail ol {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  overflow: hidden;
}

.studio-trail nav {
  flex: 1;
  min-width: 0;
}

.studio-trail li {
  white-space: nowrap;
  min-width: 0;
  margin: 0;
  display: flex;
}

.studio-trail li:not(:last-child) button {
  text-overflow: ellipsis;
  text-align: start;
  min-width: 0;
  display: block;
  overflow: hidden;
}

.studio-trail li:last-child {
  text-overflow: ellipsis;
  flex: none;
  max-width: 60%;
  font-weight: 500;
  display: block;
  overflow: hidden;
}

.studio-trail li + li:before {
  content: "\u203A";
  color: var(--studio-soft);
  margin-inline: 7px;
  font-weight: 400;
}

.studio-trail button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-trail button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-trail button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-trail button {
  color: var(--studio-soft);
}

.studio-trail button:hover {
  color: var(--sp-fg);
}

.studio-arrange {
  background: var(--studio-quiet);
  border-radius: 10px;
  justify-content: space-around;
  margin-block-start: 6px;
  display: flex;
}

.studio-arrange .studio-tool {
  border-radius: 10px;
  flex: 1;
}

.studio-arrange .studio-tool:hover:not(:disabled) {
  background: var(--studio-pressed);
}

.studio-group {
  border-block-start: 1px solid light-dark(#ededed, #3a3a3a);
  gap: 10px;
  margin-block-start: 14px;
  padding-block-start: 14px;
  display: grid;
}

.studio-settings:empty {
  display: none;
}

.studio-row {
  grid-template-columns: 72px minmax(0, 1fr);
  align-items: center;
  gap: 4px;
  display: grid;
}

.studio-row.is-tall {
  align-items: start;
}

.studio-row.is-tall > span {
  padding-block-start: 5px;
}

.studio-row > span {
  color: var(--studio-soft);
}

.studio-row > input[type="text"] {
  width: 100%;
}

.studio-row .studio-segments {
  background: var(--studio-quiet);
  border-radius: 9px;
}

.studio-row .studio-segments button {
  height: 26px;
  color: var(--sp-fg);
  border-radius: 9px;
  padding-inline: 0;
}

.studio-row .studio-segments button[aria-pressed="true"] {
  background: var(--studio-paper);
  box-shadow: 0 0 0 .5px #0000000f, 0 1px 3px #0000001a;
}

.studio-row .studio-segments .components-dropdown {
  flex: 1;
  display: flex;
}

.studio-row .studio-segments .studio-tool {
  border-radius: 9px;
  flex: 1;
  width: auto;
}

.studio :is(.studio-row, .studio-length) input[type="text"] {
  box-sizing: border-box;
  background: var(--studio-quiet);
  min-width: 0;
  height: 26px;
  min-height: 26px;
  box-shadow: none;
  color: inherit;
  font: inherit;
  border: 0;
  border-radius: 8px;
  margin: 0;
  padding: 0 9px;
}

.studio :is(.studio-row, .studio-length) input[type="text"]:focus {
  outline: 1.5px solid var(--studio-blue);
}

.studio .studio-row :is(textarea, select) {
  field-sizing: content;
  box-sizing: border-box;
  resize: none;
  background-color: var(--studio-quiet);
  width: 100%;
  min-width: 0;
  min-height: 26px;
  max-height: 150px;
  box-shadow: none;
  color: inherit;
  font: 400 12px/1.35 var(--sp-font-sans);
  border: 0;
  border-radius: 8px;
  margin: 0;
  padding: 5px 9px;
}

.studio .studio-row :is(textarea, select):focus {
  outline: 1.5px solid var(--studio-blue);
}

.studio-shared {
  color: var(--studio-soft);
}

.studio-shared header {
  justify-content: space-between;
  align-items: center;
  display: flex;
}

.studio-shared strong {
  color: var(--wp-block-synced-color, #7a00df);
  font-weight: 500;
}

.studio-shared p, .studio-shared ul {
  margin: 0;
}

.studio-shared ul {
  padding: 4px 0 0;
  list-style: none;
}

.studio-shared summary {
  cursor: pointer;
}

.studio-length {
  grid-template-columns: minmax(0, 1fr) 38px;
  align-items: center;
  gap: 8px;
  display: grid;
}

.studio-length input[type="text"] {
  text-align: center;
  font-variant-numeric: tabular-nums;
  padding: 0 !important;
}

.studio-length input[type="range"] {
  --fill: calc(var(--at) * 100%);
  appearance: none;
  background: linear-gradient(to right, var(--sp-fg) var(--fill), light-dark(#e8e8e8, #4a4a4a) var(--fill)) center/100% 3px no-repeat;
  cursor: pointer;
  width: 100%;
  height: 16px;
  margin: 0;
}

.studio-length input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  background: #fff;
  border: 0;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  box-shadow: 0 0 0 .5px #00000024, 0 1px 3px #00000040;
}

.studio-length input[type="range"]::-moz-range-thumb {
  background: #fff;
  border: 0;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  box-shadow: 0 0 0 .5px #00000024, 0 1px 3px #00000040;
}

.studio-length input[type="range"]:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
  border-radius: 4px;
}

.studio-swatches {
  flex-wrap: wrap;
  gap: 6px;
  display: flex;
}

.studio-swatches button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-swatches button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-swatches button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-swatches button {
  border-radius: 50%;
  width: 18px;
  height: 18px;
  box-shadow: inset 0 0 0 1px #0000001a;
}

.studio-swatches button[aria-pressed="true"] {
  outline-offset: 1.5px;
  outline: 1.5px solid;
}

.studio-swatches .is-none {
  background: linear-gradient(to top right, #fff calc(50% - 1px), #c5303a calc(50% - 1px) calc(50% + 1px), #fff calc(50% + 1px));
}

.studio-swatches .is-custom {
  background: conic-gradient(#f55, #fb3, #5d5, #3cc, #56f, #d5d, #f55);
}

.studio-ask {
  background: var(--studio-quiet);
  overflow-wrap: anywhere;
  border-radius: 10px;
  gap: 8px;
  padding: 9px;
  display: grid;
}

.studio-ask p {
  margin: 0;
}

.studio-ask > div {
  flex-wrap: wrap;
  gap: 6px;
  display: flex;
}

.studio-ask .studio-action {
  background: var(--studio-paper);
  text-align: start;
  padding-block: 4px;
}

.studio-pictures .studio-ask {
  margin-block-start: 8px;
}

.studio-reset {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-reset:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-reset:disabled {
  cursor: default;
  opacity: .32;
}

.studio-reset {
  color: var(--studio-soft);
  justify-self: start;
  padding-block: 3px;
}

.studio-reset:hover {
  color: var(--sp-fg);
}

.studio-symbols {
  grid-template-columns: repeat(3, 32px);
  gap: 4px;
  display: grid;
}

.studio-symbols .studio-action {
  height: 32px;
  padding: 0;
  font-size: 17px;
}

.studio-pair {
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  gap: 6px;
  display: grid;
}

.studio-pair.is-small {
  grid-auto-columns: auto;
  justify-content: start;
}

.studio-hint {
  max-width: 230px;
  color: var(--studio-soft);
  margin: 0;
  padding: 6px 8px;
  font-size: 12px;
}

.studio-picture {
  background: repeating-conic-gradient(#f3f3f3 0 25%, #fff 0 50%) 0 0/16px 16px;
  border-radius: 8px;
  place-items: center;
  height: 150px;
  display: grid;
  overflow: hidden;
}

.studio-picture img {
  max-width: 100%;
  max-height: 150px;
  display: block;
}

.studio-pictures header {
  align-items: center;
  gap: 6px;
  margin-inline-start: -5px;
  display: flex;
}

.studio-pictures h2 {
  color: inherit;
  font: 500 12px/1.3 var(--sp-font-sans);
  flex: 1;
  margin: 0;
}

.studio-pictures .components-form-file-upload .components-button {
  background: var(--studio-quiet);
  height: 27px;
  min-height: 27px;
  color: inherit;
  font: inherit;
  border-radius: 14px;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-pictures ul {
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
}

.studio-pictures li {
  margin: 0;
}

.studio-pictures li button {
  color: inherit;
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  justify-content: center;
  align-items: center;
  margin: 0;
  padding: 0;
  display: inline-flex;
}

.studio-pictures li button:focus-visible {
  outline: 2px solid var(--studio-blue);
  outline-offset: 1px;
}

.studio-pictures li button:disabled {
  cursor: default;
  opacity: .32;
}

.studio-pictures li button {
  aspect-ratio: 1;
  background: var(--studio-quiet);
  border-radius: 9px;
  width: 100%;
  padding: 9px;
}

.studio-pictures li button img {
  max-width: 100%;
  max-height: 100%;
}

.studio-pictures li button:hover {
  background: var(--studio-pressed);
}

.studio-pictures li button[aria-pressed="true"] {
  box-shadow: 0 0 0 1.5px var(--sp-fg);
}

.studio-fields > div {
  gap: 10px;
  min-width: 0;
  display: grid;
}

.studio-fields:has(.studio-pictures) {
  border: 0;
  margin-block-start: 0;
  padding-block-start: 0;
}

.studio-fields .sp-ui-content {
  gap: 10px;
  padding: 0;
  font-size: 12px;
}

.studio-fields .sp-ui-content :is(label, legend, .sp-ui-content-label) {
  color: var(--studio-soft);
  font: 400 12px/1.35 var(--sp-font-sans);
}

.studio-fields .sp-ui-content :is(input, textarea) {
  min-height: 26px;
  font: 400 12px/1.4 var(--sp-font-sans);
  padding: 5px 9px;
}

.studio-fields .sp-ui-content-outline span {
  font-weight: 500;
}

.studio-fields {
  --wpds-color-stroke-interactive-neutral: transparent;
  --wpds-color-background-interactive-neutral-weak: var(--studio-quiet);
}

.studio-inspector:has(.studio-pictures) :is(.studio-trail, .studio-arrange) {
  display: none;
}

.studio-preview {
  z-index: 3;
  outline: 0;
  justify-content: center;
  display: flex;
  position: absolute;
  inset: 50px 10px 10px;
}

.studio-preview iframe {
  width: 100%;
  height: 100%;
  box-shadow: var(--studio-shadow);
  background: #fff;
  border: 0;
  border-radius: 9px;
}

.studio-preview[data-phone] iframe {
  width: 390px;
  max-width: 100%;
}

.studio-preview p {
  color: #fff;
  background: #1b1b1b;
  border-radius: 16px;
  margin: 0;
  padding: 8px 14px;
  position: absolute;
  inset-block-end: 14px;
}

.studio-notices {
  z-index: 6;
  pointer-events: none;
  justify-items: center;
  gap: 6px;
  display: grid;
  position: absolute;
  inset: 50px 0 auto;
}

.studio-notices > div {
  background: var(--studio-paper);
  max-width: min(520px, 100% - 20px);
  box-shadow: var(--studio-shadow);
  pointer-events: auto;
  border-radius: 14px;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 14px;
  display: flex;
}

.studio-notices p {
  margin: 0;
}

.studio-notices .studio-action {
  white-space: nowrap;
  flex: none;
}

.studio-notices [data-status="error"] p {
  color: var(--sp-destructive-text);
}

@media (width <= 781px) {
  .studio-notices > div {
    flex-wrap: wrap;
  }

  .studio-notices > div p {
    flex: 100%;
  }
}

.studio-menu .components-popover__content, .studio-live .components-popover__content {
  background: var(--studio-paper);
  box-shadow: var(--studio-shadow);
  color: var(--sp-fg);
  font: 400 13px/1.35 var(--sp-font-sans);
  border-radius: 12px;
}

.studio-menu {
  --wpds-color-background-interactive-brand-strong-active: var(--studio-quiet);
  --wpds-color-background-interactive-brand-strong: var(--studio-quiet);
  --wpds-color-foreground-interactive-brand-strong: var(--sp-fg);
  --wpds-color-foreground-interactive-brand-strong-active: var(--sp-fg);
}

.studio-menu .components-popover__content {
  min-width: 0;
  padding: 5px;
}

.studio-menu .components-popover__content > [role="menu"], .studio-menu .components-dropdown-menu__menu {
  width: auto;
  min-width: 145px;
  padding: 0;
}

.studio-menu .components-menu-group {
  padding: 0;
}

.studio-menu .components-menu-group + .components-menu-group {
  border-color: light-dark(#ededed, #3a3a3a);
  margin-block-start: 5px;
  padding-block-start: 5px;
}

.studio-menu .components-menu-group__label {
  color: var(--studio-soft);
  font: 400 12px/1.3 var(--sp-font-sans);
  text-transform: none;
  padding: 4px 8px;
}

.studio-menu.studio-menu .components-button.components-menu-item__button {
  min-height: 28px;
  font: inherit;
  border-radius: 8px;
  gap: 4px;
  padding: 4px 8px;
  color: inherit !important;
  box-shadow: none !important;
  background: none !important;
}

.studio-menu.studio-menu .components-button.components-menu-item__button:is(:hover, :focus-visible):not(:disabled) {
  background: var(--studio-quiet) !important;
}

.studio-menu.studio-menu .components-button.components-menu-item__button:focus-visible {
  outline: 1.5px solid var(--studio-blue);
  outline-offset: -1.5px;
}

.studio-menu.studio-menu .components-button.components-menu-item__button svg {
  width: 18px;
  height: 18px;
  margin: 0 4px 0 0;
}

.studio-menu .components-menu-group__label {
  white-space: normal;
}

.studio-menu .components-menu-group:has(.components-menu-item__info) {
  width: 250px;
}

.studio-menu .components-menu-group:has(.components-menu-item__info) .components-button.components-menu-item__button {
  text-align: start;
  height: auto;
}

.studio-menu .components-menu-group:has(.components-menu-item__info) .components-menu-item__info {
  white-space: normal;
}

.studio-menu .components-menu-item__item {
  white-space: nowrap;
}

.studio-menu .components-menu-item__info-wrapper {
  margin: 0;
}

.studio-menu .components-menu-item__info {
  color: var(--studio-soft);
  margin: 1px 0 0;
  font-size: 11.5px;
}

.studio-live .components-popover__content {
  width: 243px;
  padding: 15px;
  animation: .18s ease-out studio-arrive;
}

.studio-live .components-popover__content strong {
  font-weight: 500;
}

.studio-live .components-popover__content p {
  color: var(--studio-soft);
  margin: 3px 0 13px;
}

.studio-live .components-popover__content .studio-action {
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  .studio-live .components-popover__content {
    animation: none;
  }
}

@keyframes studio-arrive {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}

.studio-publish.components-modal__frame {
  width: min(480px, 100%);
}

.studio-publish .studio-publish__lead {
  margin-block: 0 4px;
}

.studio-publish .components-notice {
  margin: 0 0 12px;
}

.studio-publish .components-modal__content {
  padding-block-end: 0;
}

.studio-publish footer {
  background: var(--sp-bg, #fff);
  justify-content: flex-end;
  gap: 8px;
  margin-block-start: 12px;
  padding-block: 14px;
  display: flex;
  position: sticky;
  inset-block-end: 0;
}

.studio-publish li:last-child {
  border: 0;
}

body:has(.studio) .spacepress-admin-notices__snackbar {
  bottom: calc(var(--studio-below, 0px) + 12px);
}

@media (width >= 782px) {
  body:has(.studio) .spacepress-admin-notices__snackbar {
    padding-inline: 250px;
  }
}

@media (width <= 1000px) {
  .studio-space .studio-text > span {
    max-width: 96px;
  }
}

@media (width <= 781px) {
  .studio-header {
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 6px;
    inset-inline: 8px;
  }

  .studio-space .studio-text {
    padding-inline: 6px;
  }

  .studio-space .studio-text > span {
    max-width: 74px;
  }

  .studio-modes {
    order: 1;
  }

  .studio-space-between {
    flex: 0 0 100%;
    order: 2;
    margin-block-start: -6px;
  }

  .studio-version {
    flex: 1 1 0;
    order: 3;
    min-width: 0;
    max-width: max-content;
  }

  .studio-version .components-dropdown {
    min-width: 0;
  }

  .studio-version .studio-text {
    max-width: 100%;
  }

  .studio-version .studio-text > span {
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .studio-save {
    order: 4;
  }

  .studio-rule {
    margin-inline: 2px;
  }
}

@media (width <= 781px) and (width <= 350px) {
  .studio-space .studio-text > span, .studio-rule {
    display: none;
  }

  .studio-version .studio-text {
    gap: 3px;
    padding-inline: 6px;
  }
}

@media (width <= 781px) {
  .studio-split button {
    padding-inline: 9px;
  }

  .studio-sizes {
    display: none;
  }

  .studio-tool {
    width: 30px;
    height: 30px;
  }

  .studio-pill {
    border-radius: 18px;
    height: 36px;
  }

  .studio-segments button, .studio-text {
    height: 30px;
  }

  .studio-stage {
    padding-block-end: var(--studio-below, 0px);
    inset-block-start: 40px;
  }

  .studio-preview {
    inset: 92px 8px 8px;
  }

  .studio-panel, .studio-notices {
    inset-block-start: 92px;
  }

  .studio-outline {
    width: min(260px, 100% - 20px);
  }

  .studio-inspector {
    inset: auto 0 var(--studio-keyboard, 0px);
    width: auto;
    max-height: 52%;
    padding: 8px 14px calc(12px + env(safe-area-inset-bottom));
    z-index: 6;
    border-radius: 18px 18px 0 0;
  }

  .studio-inspector:not([data-open]) .studio-settings, [data-keyboard] .studio-inspector:not(:focus-within) .studio-settings {
    display: none;
  }

  [data-keyboard] .studio-inspector {
    max-height: 30dvh;
  }

  .studio-inspector .studio-trail, .studio-inspector .studio-arrange {
    align-items: center;
  }

  .studio-inspector .studio-block-tools {
    height: auto;
    box-shadow: none;
    background: none;
    position: static;
    transform: none;
  }

  .studio-inspector .studio-block-tools button {
    width: 42px;
    height: 40px;
  }

  .studio-inspector .studio-arrange .studio-tool {
    height: 40px;
  }

  .studio-inspector .studio-sheet-toggle {
    transform: rotate(180deg);
  }

  .studio-inspector[data-open] .studio-sheet-toggle {
    transform: none;
  }

  .studio-notes {
    inset: auto 0 var(--studio-keyboard, 0px);
    width: auto;
    height: 52%;
    max-height: 52%;
    z-index: 6;
    border-radius: 18px 18px 0 0;
    padding-block-end: env(safe-area-inset-bottom);
  }

  [data-keyboard] .studio-notes {
    height: 46dvh;
  }

  .studio-people {
    padding-inline: 4px;
  }

  .studio-people .studio-face:nth-of-type(n+3), .studio:is(:has(.studio-inspector), :has(.studio-notes), [data-keyboard]) .studio-zoom {
    display: none;
  }
}
`)),document.head.appendChild(e)}});var kZ={};jt(kZ,{Studio:()=>Xue});import{unlock as Kue}from"@spacepress-admin/admin-toolkit";function Xue({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,vi.useRegistry)(),s=(0,SZ.useViewportMatch)("medium","<"),{canvas:a}=_G(),[d,c]=(0,Ve.useState)(null),p=d?.postType===e&&d.postId===t?d:null,f=p?.body??null,m=iK({postType:e,postId:t},f,!!p?.layout,n,o),g=(0,Ve.useRef)(()=>{}),h=SK({on:m.enabled,postType:e,postId:t,onVersions:(0,Ve.useCallback)(()=>g.current(),[])}),{people:w}=h,b=hZ(m.enabled,{page:{postType:e,postId:t},access:h.access,others:w.length>0}),{sync:x}=b;g.current=()=>void x().catch(()=>{});let y=(0,vi.useSelect)(ue=>{let We=m.enabled&&ue(Z1.store).getEntityRecord("postType",e,t);return!!We&&We.status==="auto-draft"},[m.enabled,e,t]),R=m.enabled&&b.supported&&!y,[v,k]=(0,Ve.useState)(null);(0,Ve.useEffect)(()=>{y&&k(!0)},[y]);let S=R&&!(v??!!p?.deck),{pages:C,key:P,capture:I}=m,M=C.findIndex(ue=>ue.key===P),_=Math.max(0,M),A=M>=0,E=C.find(ue=>ue.key===P),[O,N]=(0,Ve.useState)(s),[L,F]=(0,Ve.useState)(!1),[B,H]=(0,Ve.useState)(null),[D,W]=(0,Ve.useState)(!1),[U,X]=(0,Ve.useState)(!1),[z,G]=(0,Ve.useState)(null),[J,q]=(0,Ve.useState)(null),[ce,ie]=(0,Ve.useState)(null),[ye,Ce]=(0,Ve.useState)(!1),le=O?rZ:oZ,he=sZ({count:Math.max(1,C.length),width:le,all:a,outline:L&&!B,narrow:s,aside:ye},S&&!B,f),re=IK(f,P,!!p?.layout,S),[_e,de]=(0,Ve.useState)({}),Y=(0,Ve.useCallback)((ue,We)=>de(ut=>ut[ue]===We?ut:{...ut,[ue]:We}),[]),pe=Math.max(...(a?C:C.filter(ue=>ue.key===P)).map(ue=>_e[ue.key]??0),0),Q=(0,vi.useSelect)(ue=>{let We=ue(Z1.store).getEntityRecord("root","__unstableBase",void 0);return We?.home?new URL(We.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:we}=b,Z=we&&!we.outdated&&!we.items.some(({stale:ue})=>ue)?we.id:null,fe=ue=>{let We=m.unsaved.has(ue.key)?TG(ue.key):void 0;return We?{html:We}:Z?{version:Z}:null};(0,Ve.useLayoutEffect)(()=>{if(S)return(0,ru.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,ru.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,ru.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,ru.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[S,s]);let Ae=(0,vi.useSelect)(ue=>ue(X1).getActiveComplementaryArea("core"),[]),je=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{!S||!Ae||Ae===L1||(je.current=Ae,i.dispatch(X1).disableComplementaryArea("core"))},[S,Ae,i]),(0,Ve.useEffect)(()=>{if(S)return()=>{je.current&&i.dispatch(X1).enableComplementaryArea("core",je.current),je.current=null}},[S,i]);let{enableComplementaryArea:$}=(0,vi.useDispatch)(X1),oe=ue=>{H(null),k(!0),s||setTimeout(()=>void $("core",ue))},{reload:se,save:te}=b;XX({ready:S&&b.ready,build:b.build,draft:b.draft,collect:b.collect});let ge=(0,Ve.useCallback)(()=>{k(!1),se()},[se]);(0,Ve.useEffect)(()=>{if(!S)return;let ue=f?.ownerDocument,We=ut=>{ut.key.toLowerCase()!=="s"||!(ut.metaKey||ut.ctrlKey)||ut.shiftKey||ut.altKey||(ut.preventDefault(),ut.stopImmediatePropagation(),te())};return window.addEventListener("keydown",We,!0),ue?.defaultView?.addEventListener("keydown",We,!0),()=>{window.removeEventListener("keydown",We,!0),ue?.defaultView?.removeEventListener("keydown",We,!0)}},[S,f,te]),(0,Ve.useEffect)(()=>S?CG(te):void 0,[S,te]);let{zoom:Ye,stage:Ue,show:Qe,land:Ft}=he;(0,Ve.useEffect)(()=>{f?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Ye+"px")},[f,Ye]);let _n=(0,Ve.useRef)(P),Qn=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{_n.current===P||!A||(_n.current=P,S&&Qe(_,Qn.current?.key===P||a?void 0:xl.get(P)?.place.y,!0))},[P,_,A,S,Qe,a]);let jo=(0,Ve.useRef)(null),lt=S&&re.ready&&re.height!==void 0&&(A||!a);(0,Ve.useLayoutEffect)(()=>{if(!lt||!("activeViewTransition"in document))return;let ue=document.activeViewTransition;ue instanceof ViewTransition&&ue.skipTransition()},[lt,P]),(0,Ve.useEffect)(()=>{if(!lt||!f||jo.current)return;jo.current=P;let ue=i.select(ou.store),We=ue.getSelectedBlockClientId(),ut=We&&ue.getBlockOrder().length>1?f.querySelector(`[data-block="${We}"]`):null;ut&&Qe(_,ut.getBoundingClientRect().top)},[lt,f,P,_,i,Qe]);let{remember:eo,reselect:to}=yZ({on:S,live:lt,page:P,body:f,stage:he}),[zo,qt]=(0,Ve.useState)(!1),vo=(0,Ve.useCallback)(()=>a||s||ye?!1:(Ce(!0),!0),[a,s,ye]),no=hK({on:lt&&he.editable&&!B,stage:Ue,body:f,narrow:s,makeRoom:vo}),Uo=(0,vi.useSelect)(ue=>!!ue(ou.store).getSelectedBlockClientId(),[]);(0,Ve.useEffect)(()=>{if(Uo||!ye)return;let ue=setTimeout(()=>Ce(!1),600);return()=>clearTimeout(ue)},[Uo,ye]);let xr=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{if(!lt||!f){xr.current=null;return}if(xr.current===P)return;xr.current=P;let ue=Qn.current?.key===P?Qn.current.place:void 0;Qn.current=null;let We=xl.get(P);if(ue){jo.current??=P,no(),Ft(_,tu(f.ownerDocument,ue));return}!We||a||(no(),Ft(_,tu(f.ownerDocument,We.place)),to(We))},[lt,f,P,_,a,zo,Ft,to,no]),JX({on:S&&he.editable&&!B,live:lt,page:P,stage:Ue,body:f});let et=lt&&he.editable&&!B,cn=(0,vi.useSelect)(ue=>ue(Z1.store).getCurrentUser()?.id,[]),dn=lX({on:S&&!B,postType:e,postId:t,body:lt?f:null}),pn=(0,vi.useSelect)(ue=>!!ue(Le).getDashboardContext()?.page_comments,[]),Wo=w.some(ue=>ue.here);uX({on:et&&Wo,page:P,body:f,stage:Ue});let tn=tX({people:S&&!B?w:[],me:cn,switcher:m,body:lt?f:null,live:lt,stage:he,index:_}),ks=(ue,We,ut)=>{eo(),Qe(We,ut),s&&F(!1),ue.key!==P&&(_n.current=ue.id===null||!a?_n.current:ue.key,m.open(ue))},Ke=ue=>{I(),eo();let We=lt&&f&&he.editable?qc(f.ownerDocument,he.at()):xl.get(P)?.place;he.reset(),Q2({canvas:ue}),!ue&&We&&(Qn.current={key:P,place:We},xr.current=null,qt(ut=>!ut))},Et=ue=>{ue&&(I(),eo(),un.current=ue.key===P&&lt&&f?qc(f.ownerDocument,he.at()):xl.get(ue.key)?.place??null,H(ue))},un=(0,Ve.useRef)(null),_o=(0,Ve.useRef)(null),$o=()=>{let ue=_o.current?.();if(H(null),!ue)return;let{page:We,place:ut}=ue;if(We.key===P){ut&&f&&Ft(_,tu(f.ownerDocument,ut)),no();return}ut&&(Qn.current={key:We.key,place:ut}),m.open(We)},Si=ue=>{let We=new URL(ue,window.location.origin).pathname;Et(C.find(ut=>ut.path!==null&&lg(ut.path)===lg(We))??E)},Rs=ue=>{let We=i.select(ou.store).getSelectedBlockClientId(),ut=lt&&f?.ownerDocument.defaultView?.frameElement,ki=We&&f?.querySelector(`[data-block="${We}"]`)?.getBoundingClientRect(),Al=Ue?.getBoundingClientRect();if(!ut||!ki||!Al)return he.step(ue);let uu=ut.getBoundingClientRect(),ka={x:uu.left-Al.left+(ki.left+ki.width/2)*Ye,y:uu.top-Al.top+(ki.top+Math.min(ki.height,80)/2)*Ye};he.step(ue,ka.x>0&&ka.x<Al.width&&ka.y>0&&ka.y<Al.height?ka:void 0)},Cs=(0,Ve.useRef)(null),pu=()=>{F(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,Ve.useEffect)(()=>{if(!L||!s)return;Cs.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ue=ut=>{let ki=ut.target;!Cs.current?.contains(ki)&&!ki.closest?.("[data-studio-outline]")&&F(!1)},We=f?.ownerDocument;return document.addEventListener("pointerdown",ue,!0),We?.addEventListener("pointerdown",ue,!0),()=>{document.removeEventListener("pointerdown",ue,!0),We?.removeEventListener("pointerdown",ue,!0)}},[L,s,f]);let Wg=ue=>{if(ue.button!==0||ue.pointerType==="touch"||!Ue||ue.target!==ue.currentTarget&&ue.target!==ue.currentTarget.firstElementChild)return;i.dispatch(ou.store).clearSelectedBlock();let{clientX:We,clientY:ut}=ue,{scrollLeft:ki,scrollTop:Al}=Ue,uu=ZP=>Ue.scrollTo(ki-ZP.clientX+We,Al-ZP.clientY+ut),ka=()=>{Ue.removeAttribute("data-panning"),window.removeEventListener("pointermove",uu),window.removeEventListener("pointerup",ka)};Ue.setAttribute("data-panning",""),window.addEventListener("pointermove",uu),window.addEventListener("pointerup",ka)},KP=(0,Ve.useCallback)(ue=>c(ue),[]),XP=(0,Ve.useMemo)(()=>C.flatMap(ue=>ue.path===null?[]:[ue.link]),[C]),jJ=(0,Ve.useMemo)(()=>({on:S,available:R,body:f,links:XP,report:KP,showStudio:ge,setField:q,whole:ce,setWhole:ie,notesRoom:S?z:null}),[S,R,f,XP,KP,ge,ce,z]);return(0,Tt.jsx)(vT.Provider,{value:jJ,children:(0,Tt.jsxs)("div",{className:S?"studio":"studio-off","data-narrow":s||void 0,"data-previewing":B?"":void 0,style:{"--top":wi+"px","--w":le,"--gap":G1,"--count":a?Math.max(1,C.length):1,"--tall":pe,"--tail":he.tail+"px"},children:[S&&(0,Tt.jsx)(vX,{back:(0,Tt.jsx)(wY,{postType:e}),previewing:!!B,setPreviewing:ue=>{ue!==!!B&&(ue?Et(E):$o())},phone:O,setPhone:N,outline:L,setOutline:F,all:a,setAll:Ke,many:C.length>1,narrow:s,versions:b,liveUrl:E&&E.path!==null?E.link:void 0,shareable:b.unsaved&&!b.hold,share:()=>W(!0),people:w,pages:C,follow:tn,notes:dn,chat:()=>X(!0),openTools:()=>oe(i.select(ou.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Tt.jsx)("div",{ref:he.setStage,className:S?"studio-stage":"studio-off",inert:S&&B?"true":void 0,onPointerDown:S?Wg:void 0,children:(0,Tt.jsxs)("div",{className:S?"studio-row-of-pages":"studio-off",children:[S&&(0,Tt.jsx)(OK,{switcher:m,homePath:Q,stage:he,all:a,width:le,live:lt,editorHeight:lt?re.height:void 0,copyOf:fe,people:w,onHeight:Y,open:ks,preview:Et,openTools:()=>oe("edit-post/document")}),(0,Tt.jsx)("div",{className:S?"studio-editor":"studio-off","data-live":lt||void 0,inert:S&&!et?"true":void 0,style:S?{"--i":a?_:0,"--h":re.height??640}:void 0,children:(!m.enabled||b.ready)&&r}),et&&f&&!s&&(0,Tt.jsx)(v1,{body:f,index:a?_:0,height:re.height})]})}),S&&L&&!B&&(0,Tt.jsx)(BX,{people:w,switcher:m,homePath:Q,body:lt?f:null,height:re.height,region:Cs,close:pu,open:ks,reveal:ue=>{Qe(_,ue),s&&F(!1)}}),S&&!B&&lt&&f&&Ue&&Wo&&(0,Tt.jsx)(ZK,{page:P,body:f,stage:Ue,me:cn}),S&&!B&&(0,Tt.jsx)(WK,{notes:dn,room:G,comments:pn&&E&&E.path!==null?E.link+"#spacefastPanel=comments":null}),S&&tn.following&&(0,Tt.jsx)("div",{className:"studio-following",role:"status",style:{"--person":tn.following.color,"--person-ink":Yp(tn.following.color)},children:(0,Tt.jsx)("button",{type:"button",onClick:()=>tn.follow(null),children:(0,ws.sprintf)((0,ws.__)("Following %s. Stop","spacepress-admin"),tn.following.name)})}),et&&f&&!dn.open&&(0,Tt.jsx)(NX,{index:a?_:0,body:f,height:re.height,locked:!!p?.locked,field:J,narrow:s}),S&&B&&(0,Tt.jsx)(jX,{switcher:m,start:B,from:un.current,shown:_o,phone:O,copyOf:fe,exit:()=>H(null)},B.key),S&&!B&&(0,Tt.jsxs)("div",{role:"group","aria-label":(0,ws.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Tt.jsx)(gt,{icon:SC,label:(0,ws.__)("Zoom out","spacepress-admin"),onClick:()=>Rs(-1)}),(0,Tt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,ws.__)("Fit to the window","spacepress-admin"),onClick:he.fit,children:[Math.round(Ye*100),"%"]}),(0,Tt.jsx)(gt,{icon:pc,label:(0,ws.__)("Zoom in","spacepress-admin"),onClick:()=>Rs(1)}),C.length>1&&(0,Tt.jsx)(gt,{icon:Zf,label:a?(0,ws.__)("Edit one page","spacepress-admin"):(0,ws.__)("Show all pages","spacepress-admin"),pressed:a,onClick:()=>Ke(!a)})]}),S&&(0,Tt.jsx)(OX,{versions:b}),S&&b.reviewing!==null&&(0,Tt.jsx)(UX,{id:b.reviewing.id,versions:b,close:b.closeReview,look:Si},b.reviewing.id),U&&(0,Tt.jsx)(VK,{versions:b,close:()=>X(!1)}),D&&(0,Tt.jsx)(GY,{close:()=>W(!1)})]})})}var Ve,ou,_Z,SZ,Z1,vi,ru,ws,Tt,X1,RZ=u(()=>{"use strict";Ve=l(V(),1),ou=l(rn(),1),_Z=l(Ur(),1),SZ=l(tr(),1),Z1=l(yt(),1),vi=l(Te(),1),ru=l(Ra(),1),ws=l(Pe(),1);Ge();qY();h1();sK();ns();HT();QT();LK();iP();BK();sP();QK();nX();cX();gg();fX();go();ss();_X();MX();LX();HX();W1();zX();WX();ZX();as();YT();QX();aZ();bZ();wZ();vZ();Tt=l(T(),1),{interfaceStore:X1}=Kue(_Z.privateApis)});function EZ(e){return(0,CZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(RZ(),kZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,AP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,AP.jsx)(e,{...o})})}})}var CZ,AP,TZ=u(()=>{"use strict";CZ=l(V(),1),AP=l(T(),1)});function OZ(){let{on:e,notesRoom:t,body:n}=Vn(),[o]=(0,Il.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Il.useState)(!1);(0,Il.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,MZ.useSelect)(a=>[a(NZ.store).getSettings().isPreviewMode,a(AZ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Il.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Il.useEffect)(()=>()=>o.remove(),[o]),r?(0,PZ.createPortal)((0,LZ.jsx)(IZ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Il,PZ,IZ,NZ,MZ,AZ,LZ,DZ=u(()=>{"use strict";Il=l(V(),1),PZ=l(yr(),1),IZ=l(rt(),1),NZ=l(rn(),1),MZ=l(Te(),1),AZ=l(tg(),1);ss();LZ=l(T(),1)});var VZ=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
  width: 100%;
  height: 100%;
  position: relative;
}

.spacepress-admin-site-editor[data-editor-mode="content"] .editor-document-tools__inserter-toggle, .spacepress-admin-site-editor[data-fixed-page] .block-editor-block-inspector > .block-editor-block-card, .spacepress-admin-site-editor[data-fixed-page] .block-editor-block-contextual-toolbar, .spacepress-admin-site-editor[data-fixed-page] .editor-document-tools__document-overview-toggle {
  display: none !important;
}

.spacepress-admin-site-editor .interface-interface-skeleton {
  height: 100%;
  position: relative;
  top: 0;
  left: 0;
}

.spacepress-admin-layout__canvas:not(.is-full-canvas) .interface-interface-skeleton__header {
  display: none;
}

.interface-interface-skeleton__header {
  margin-top: 0 !important;
}

.spacepress-admin-site-editor__hyperlink {
  pointer-events: none;
  inset: calc(2 * var(--wpds-border-width-focus));
  border-radius: calc(var(--wpds-border-radius-sm) + var(--wpds-border-width-focus));
  position: absolute;
}

.spacepress-admin-site-editor__hyperlink:focus-visible {
  outline: calc(3 * var(--wpds-border-width-focus)) solid var(--wpds-color-stroke-focus);
}

.spacepress-page-navigation {
  white-space: nowrap;
  align-items: center;
  gap: 4px;
  padding-inline: 8px;
  display: flex;
}

@media (width <= 782px) {
  .spacepress-page-navigation .editor-post-last-revision__title {
    display: none;
  }
}

.spacepress-section-focus {
  border-inline: 1px solid var(--sp-border);
  align-items: center;
  padding-inline: 4px;
  display: flex;
}

.spacepress-section-focus:dir(rtl) svg {
  transform: scaleX(-1);
}

.spacepress-section-focus__position {
  font: var(--wpds-typography-font-weight-emphasis) 13px/32px var(--sp-font-sans);
  font-variant-numeric: tabular-nums;
  color: var(--sp-fg);
  border-radius: var(--sp-radius-md);
  cursor: pointer;
  background: none;
  border: none;
  padding-inline: 6px;
}

.spacepress-section-focus__position:hover, .spacepress-section-focus__position[aria-pressed="true"] {
  background: var(--sp-muted-hover);
}

@media (width <= 1220px) {
  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) {
    grid-template: auto auto / auto 1fr auto;
    gap: 0;
    height: auto;
    padding: 4px;
    display: grid;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .editor-header__toolbar {
    grid-area: 1 / 1;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .editor-header__center {
    grid-area: 1 / 2;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .editor-header__settings {
    grid-area: 1 / 3;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .editor-header__back-button {
    grid-area: 2 / 1 / 3 / -1;
    min-width: 0;
    margin: 0;
    overflow-x: auto;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .spacepress-page-navigation {
    width: max-content;
    margin-inline: auto;
    padding: 4px;
  }
}

@media (width <= 1220px) and (width <= 450px) {
  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .editor-header__center {
    display: none;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .spacepress-page-navigation {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0;
    width: auto;
    padding-inline: 0;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation:not([data-fixed])) .spacepress-section-focus {
    padding: 0;
  }
}

.spacepress-interact-exit {
  z-index: 1;
  border-radius: var(--sp-button-radius);
  box-shadow: 0 0 0 2px var(--sp-bg);
  position: absolute;
  inset-block-start: 16px;
  inset-inline-end: 16px;
}

.spacepress-admin-revision-text {
  z-index: 1;
  max-width: min(420px, 100% - 32px);
  margin: 0;
  position: absolute;
  inset-block-end: 16px;
  inset-inline-start: 16px;
}

.spacepress-components {
  grid-template-columns: minmax(180px, 1fr) minmax(0, 2fr);
  gap: 20px;
  height: min(52vh, 480px);
  display: grid;
}

.spacepress-components__browse, .spacepress-components__detail {
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  display: flex;
}

.spacepress-components__detail {
  align-items: flex-end;
}

.spacepress-components__list {
  padding: 2px;
  overflow-y: auto;
}

.spacepress-components__list button {
  text-align: start;
  width: 100%;
  color: var(--sp-fg);
  border-radius: var(--sp-radius-md);
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  padding: 10px 12px;
  display: block;
}

.spacepress-components__list button:hover {
  background: var(--sp-muted-hover);
}

.spacepress-components__list button[aria-pressed="true"] {
  background: var(--sp-muted);
  font-weight: 600;
}

.spacepress-components__list button:focus-visible {
  outline: 2px solid;
}

.spacepress-components__list span {
  color: var(--sp-muted-fg);
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 400;
  display: block;
  overflow: hidden;
}

.spacepress-components__preview {
  background: var(--sp-card);
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  pointer-events: none;
  flex: 1;
  align-content: center;
  width: 100%;
  overflow: auto;
}

@media (width <= 600px) {
  .spacepress-components {
    grid-template-rows: 1fr 1fr;
    grid-template-columns: minmax(0, 1fr);
    height: 70dvh;
  }
}

.spacepress-unsaved-dot {
  background: var(--wp-admin-theme-color);
  border-radius: 50%;
  flex: none;
  width: 8px;
  height: 8px;
  margin-inline-start: 6px;
  display: inline-block;
}

.spacepress-share-review {
  gap: 16px;
  max-width: 420px;
  display: grid;
}

.spacepress-share-review p, .spacepress-share-review ul {
  margin: 0;
}

.spacepress-share-review ul {
  padding-inline-start: 20px;
}

.spacepress-share-review .components-button {
  justify-self: end;
}
`)),document.head.appendChild(e)}});import{useNavigate as Zue,privateApis as Jue}from"@wordpress/route";import{unlock as Que,useRouter as efe}from"@spacepress-admin/admin-toolkit";function BZ(e,t,n){let o=Zue(),r=efe(),i=tfe(),s=(0,Nl.useRef)(t?null:e??null);(0,Nl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Nl.useCallback)(p=>{o({to:n(p.postType,p.postId)})},[o,n]),d=e&&!Rl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Nl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Nl,tfe,HZ=u(()=>{"use strict";Nl=l(V(),1);h1();({useCanGoBack:tfe}=Que(Jue))});function nfe(){let e=(0,jZ.useSelect)(t=>t(zZ.store).get("core","showIconLabels"),[]);(0,FZ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var FZ,jZ,zZ,UZ,WZ=u(()=>{"use strict";FZ=l(V(),1),jZ=l(Te(),1),zZ=l(tg(),1);UZ=nfe});import{useNavigate as ofe}from"@wordpress/route";function qZ(e,t,n){let o=ofe(),r=(0,J1.useRef)(null),i=(0,$Z.useSelect)(s=>{let a=s(GZ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,J1.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var J1,$Z,GZ,YZ=u(()=>{"use strict";J1=l(V(),1),$Z=l(Te(),1),GZ=l(yt(),1)});function ZZ(e,t){let n=(0,Q1.useSelect)(r=>{let i=r(XZ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!rfe.includes(i.code))return null;let s=r(OP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,Q1.useDispatch)(OP.store);(0,KZ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var KZ,Q1,XZ,OP,rfe,JZ=u(()=>{"use strict";KZ=l(V(),1),Q1=l(Te(),1),XZ=l(yt(),1),OP=l(fo(),1),rfe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as ife,useLinkProps as sfe}from"@wordpress/route";import{unlock as afe,SiteIconBackButton as lfe}from"@spacepress-admin/admin-toolkit";function QZ(){let{permalink:e,label:t}=(0,Fg.useSelect)(o=>{let r=o(va.store),i=r.getCurrentPostType(),s=i?o(eJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ht.jsx)(va.PluginMoreMenuItem,{icon:$i,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,iu.__)("View post","spacepress-admin")}):null}function ffe({to:e}){let t=Rp(),n=(0,Ml.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,gr.useEffect)(()=>{if(t)return z2(!0),()=>z2(!1)},[t]),t?.compact?(0,Ht.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,iu.__)("Dashboard","spacepress-admin"),children:[(0,Ht.jsx)(at,{variant:"minimal",tone:"neutral",icon:Wi,label:(0,iu.__)("Go back","spacepress-admin"),onClick:()=>Nc("admin")}),(0,Ht.jsx)(va.PluginMoreMenuItem,{icon:uc,onClick:()=>Nc("palette"),children:(0,iu.__)("Search","spacepress-admin")}),n&&(0,Ht.jsx)(QZ,{})]}):(0,Ht.jsxs)(Ht.Fragment,{children:[!t&&(0,Ht.jsx)(lfe,{to:e,canRestore:()=>!yv()}),n&&(0,Ht.jsx)(QZ,{})]})}function mfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function gfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);UZ(),qZ(t,n,i),ZZ(t,n);let a=ife(),d=(0,gr.useRef)(),c=(0,Ml.useRefEffect)(O=>{O.inert=!0;function N(){r!==null&&a({to:s})}return O.parentElement?.addEventListener("click",N),()=>{O.parentElement?.removeEventListener("click",N),O.inert=!1}},[a,s,r]),{page:p,site:f,pageStyles:m,images:g,body:h,setBody:w,deck:b,styleRef:x,focusRef:y,revisionsRef:R}=PY(t,n,o),v=aY(h,t,n,o),{report:k}=Vn();(0,gr.useEffect)(()=>k({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!p&&b}),[k,t,n,h,f,p,v.mode,b]);let S=(0,Ml.useMergeRefs)([x,y,o?c:null,d,w]),C=(0,gr.useRef)(null),P=sfe({to:s}),I=(0,Ml.usePrevious)(o)??o;(0,gr.useEffect)(()=>{o!==I&&(o?C.current?.focus():d.current?.focus())},[o,I]);let M=BZ({postType:t,postId:n},o,i),_=(0,Fg.useSelect)(O=>O(va.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:A}=(0,Fg.useDispatch)(va.store);(0,gr.useLayoutEffect)(()=>{_&&A("post-only")},[_,A]);let E=(0,gr.useMemo)(()=>({...e,...M,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,M,v.mode]);return!t||!n?null:(0,Ht.jsxs)("div",{ref:R,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Ht.jsxs)(cfe,{postType:t,postId:n,settings:E,styles:e.styles,forceDisableBlockTools:o,contentRef:S,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ht.jsx)(pfe,{children:(0,Ht.jsx)(IY,{canvas:v,page:p,site:f,pageStyles:m,body:h,deck:b,children:(0,Ht.jsx)(ffe,{to:mfe(t,n,s)})})}),f&&g.map((O,N)=>(0,Ht.jsx)(Xq,{postId:n,postType:t,slot:O,interact:v.mode==="interact"},n+":"+N)),(0,Ht.jsx)(ufe,{}),!o&&(0,Ht.jsx)(OZ,{})]}),v.fixed&&(0,Ht.jsx)(iq,{}),v.mode==="interact"&&(0,Ht.jsx)(cY,{body:h,exit:v.exit}),(0,Ht.jsx)(dfe,{isActive:!o}),o&&r!==null&&(0,Ht.jsx)("a",{...P,className:ee("spacepress-admin-site-editor__hyperlink",P.className),"aria-label":(0,iu.__)("Edit","spacepress-admin"),ref:C})]})}var gr,eJ,Fg,va,iu,Ml,Ht,cfe,dfe,pfe,ufe,hfe,tJ,nJ=u(()=>{"use strict";Me();Gt();Ge();mv();gr=l(V(),1),eJ=l(yt(),1),Fg=l(Te(),1),va=l(Ur(),1),iu=l(Pe(),1),Ml=l(tr(),1);kv();XG();JG();Cv();zq();Zq();NY();LT();ns();TZ();ss();DZ();VZ();HZ();WZ();YZ();JZ();Ht=l(T(),1),{Editor:cfe,FullscreenMode:dfe,BackButton:pfe,PreferencesModal:ufe}=afe(va.privateApis);hfe=(0,gr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ht.jsx)(gfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),tJ=EZ(hfe)});function jg({children:e}){return(0,oJ.jsx)(mo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var oJ,LP=u(()=>{"use strict";cl();oJ=l(T(),1)});import{unlock as bfe}from"@spacepress-admin/admin-toolkit";function yfe({settings:e,template:t,postType:n,postId:o}){let r=(0,e0.useRef)(null);return(0,_a.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,_a.jsx)(vs.BlockContextProvider,{value:{postId:o,postType:n},children:(0,_a.jsx)(xfe,{value:t,settings:e,children:(0,_a.jsx)(vs.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,_a.jsxs)(rJ.Disabled,{children:[(0,_a.jsx)(vs.__unstableEditorStyles,{styles:e.styles}),(0,_a.jsx)(vs.BlockList,{renderAppender:!1})]})})})})})}var e0,rJ,vs,_a,xfe,wfe,iJ,sJ=u(()=>{"use strict";e0=l(V(),1),rJ=l(rt(),1),vs=l(rn(),1);kv();_a=l(T(),1),{ExperimentalBlockEditorProvider:xfe}=bfe(vs.privateApis);wfe=(0,e0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(yfe))}}),iJ=wfe});function DP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,lJ.jsx)("iframe",{src:t.toString(),title:(0,aJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var aJ,lJ,cJ=u(()=>{"use strict";aJ=l(Pe(),1),lJ=l(T(),1)});var pJ=bt((dnt,dJ)=>{"use strict";dJ.exports=window.wp.blockSerializationDefaultParser});function vfe(e){let t=(0,Sa.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Sa.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Sa.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Sa.createBlock)("core/html",{content:e})]}function uJ(e,t,n){if(!$g(e))return;let o=(0,t0.select)(VP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Sa.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?vfe(s.originalContent):[s]);(0,t0.dispatch)(VP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Sa,VP,t0,fJ=u(()=>{"use strict";Sa=l(fi(),1),VP=l(yt(),1),t0=l(Te(),1);c0()});import{unlock as _fe}from"@spacepress-admin/admin-toolkit";function*gJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*gJ(t.innerBlocks))}function BP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function mJ(e){return e?hJ((0,HP.parse)(e)):void 0}async function hJ(e){let t=[];for(let n of gJ(e))if(n.blockName==="core/navigation"){t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>mJ(BP(r)))):t.push(_fe((0,Ho.resolveSelect)(Fo.store)).getNavigationFallbackId().then(r=>(0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>mJ(BP(i)))))}else n.blockName==="core/page-list"&&t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Sfe(e){if(e)return Promise.allSettled([(0,Ho.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ho.resolveSelect)(Fo.store).getEntityRecord("root","globalStyles",e)])}async function zg(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new su("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType",t,n).then(o=>{let r=BP(o),i=r?(0,HP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&uJ(t,n,r),hJ(i)}),(0,Ho.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"site"}),(0,Ho.resolveSelect)(Fo.store).__experimentalGetCurrentGlobalStylesId().then(Sfe),(0,Ho.resolveSelect)(Fo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ho,Fo,HP,su,FP=u(()=>{"use strict";Ho=l(Te(),1),Fo=l(yt(),1),HP=l(pJ(),1);fJ();su=class extends Error{}});var yJ={};jt(yJ,{default:()=>xJ});import{privateApis as kfe}from"@wordpress/route";import{unlock as Rfe}from"@spacepress-admin/admin-toolkit";function Efe(e){return"url"in e?(0,Kc.jsx)(DP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Kc.jsx)(iJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Kc.jsx)(tJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function xJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=Cfe({from:e})??{},[o,r]=(0,Ug.useState)(),[i,s]=(0,Ug.useState)({isLoaded:!1,template:[]});if((0,Ug.useEffect)(()=>{let c=!1;return t&&Tfe(t,n).then(p=>{c||s({isLoaded:!0,template:p.template})}).catch(p=>{if(p instanceof su){c||r(p);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Efe,...d}=t;return i.isLoaded?(0,Kc.jsx)(a,{...d,template:i.template??[]}):(0,Kc.jsx)(jg,{children:(0,Kc.jsx)(bJ.ProgressBar,{})})}var Ug,bJ,Kc,Cfe,Tfe,wJ=u(()=>{"use strict";Ug=l(Ne(),1),bJ=l(rt(),1);nJ();LP();sJ();cJ();FP();Kc=l(T(),1),{useLoaderData:Cfe}=Rfe(kfe);Tfe=async(e,t)=>{try{await(t??zg(e))}catch(o){if(!t||!(o instanceof su))throw o;await zg(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var HJ=l(eI(),1),FJ=l(oo(),1);var iI=l(yt(),1),sI=l(Te(),1),aI=l(l0(),1);c0();var lI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,sI.select)(iI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&$g(c));return t(a?{...e,path:(0,aI.addQueryArgs)(n,{_embed:"author"})}:e)};var i0=l(V(),1),br=l(Te(),1),aot=l(Xc(),1);wr();import{privateApis as ome}from"@wordpress/route";import{unlock as rme}from"@spacepress-admin/admin-toolkit";var YP=l(V(),1),IJ=l(Xc(),1);Me();var NJ=l(Pe(),1),$P=l(Te(),1),GP=l(yt(),1);import{privateApis as zfe}from"@wordpress/route";import{Page as Ufe,useColorPreference as Wfe,unlock as $fe}from"@spacepress-admin/admin-toolkit";Me();var en=l(V(),1);Gt();var n0=l(Xc(),1);Ge();var _s=l(rt(),1),_J=l(yt(),1),au=l(Pe(),1),o0=l(tr(),1),SJ=l(Fw(),1),_i=l(Te(),1),r0=l(fo(),1),kJ=l(GE(),1);import{NavigableRegion as Pfe,useColorPreference as Ife,Page as Nfe,unlock as Mfe,EntityValidityProvider as Afe,formatDocumentTitle as vJ,useRouterState as zP,useSiteName as Ofe}from"@spacepress-admin/admin-toolkit";import{speak as Lfe}from"@wordpress/a11y";import{privateApis as Dfe}from"@wordpress/route";var Ic=l(V(),1);cl();var hl=l(Pe(),1),H2=l(Te(),1);Ge();go();Me();Gt();var f$=l(rt(),1);Ge();var o$=l(V(),1),r$=l(rt(),1),i$=l(T(),1);import{privateApis as $le}from"@wordpress/route";import{unlock as Gle}from"@spacepress-admin/admin-toolkit";var{createLink:qle}=Gle($le);function Yle(e,t){return(0,i$.jsx)(r$.__experimentalItem,{as:"a",ref:t,...e})}var Kle=(0,o$.forwardRef)(Yle),Xle=qle(Kle),Qw=Xle;var d$=l(V(),1);Gt();cl();var tv=l(rt(),1),p$=l(Pe(),1);Ge();Gt();var s$=l(T(),1);function h2({badge:e}){return e==null||e===""?null:(0,s$.jsx)(Z5,{children:String(e)})}var u$=l(ae(),1);Ge();var ev={home:Gi,dashboard:Gi,page:Qa,pages:Qa,post:rp,verse:rp,book:Zd,docs:Zd,postContent:Zd,postList:nw,list:nw,listView:Vy,table:cm,database:cm,grid:qd,image:$s,media:$s,brush:Za,calendar:IR,design:Za,settings:or,cog:or,gear:or,clock:mw,location:Hy,star:ep,person:Qy,mail:_y,people:el,pin:VC,users:el,plugins:Xd,postAuthor:Qy,comment:zs,comments:zs,commentContent:zs,envelope:_y,store:fc,commerce:fc,cart:fc,products:fc,globe:Ws,globals:Ws,shield:Qd,starEmpty:ep,identity:Qd,lock:EC,mapMarker:Hy,key:yC,tool:tl,tools:tl,chartBar:Ja,analytics:Ja,layout:vC,box:CR,archive:Sf,bell:Cf,tag:s5,time:mw,category:oy,code:by,file:Ry,wordpress:hm,styles:tp,navigation:Wy,payment:Yd,paragraph:Gy,"admin-home":Gi,"admin-page":Qa,"admin-post":rp,"admin-media":$s,"admin-comments":zs,"admin-appearance":Za,"admin-plugins":Xd,"admin-users":el,"admin-tools":tl,"admin-settings":or,"admin-generic":or,"admin-site":Ws,"admin-site-alt3":Ws,"admin-network":Ws,"admin-customizer":tp,"admin-links":Wy,"book-alt":Zd,"chart-bar":Ja,"chart-area":Ja,"chart-line":Ja,"chart-pie":Ja,"editor-code":by,"editor-table":cm,"grid-view":qd,"list-view":Vy,"media-document":Ry,"media-archive":Sf,"shield-alt":Qd,"wordpress-alt":hm,groups:el,networking:Ws,"products-alt":fc,money:Yd,"money-alt":Yd,art:Za,category_icon:oy};function a$(e){let t=e.trim();if(t){if(Object.hasOwn(ev,t))return ev[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(ev,n))return ev[n]}}}var Zle={dashboard:Gi,settings:or,"settings-general":or,"settings-users":el,"settings-reading":Gy,"settings-discussion":zs,"settings-plugins":Xd,"settings-tools":tl,"settings-deployments":Sf,"settings-experiments":tl,page:Qa,post:rp,plugins:Xd,attachment:$s,media:$s,comment:zs,comments:zs,globals:Ws,tools:tl,users:el,"users-identity":Qd,classic:hm,finance:Yd};function l$(e){for(let[t,n]of Object.entries(Zle))e(t,{icon:n})}var Qi=l(T(),1);function c$(e){return(0,d$.isValidElement)(e)&&(e.type===u$.SVG||e.type==="svg")}function b2(e){if(c$(e))return(0,Qi.jsx)(pt,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Qi.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=a$(e);if(c$(t))return(0,Qi.jsx)(pt,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,Qi.jsx)(tv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function nv(){return(0,Qi.jsx)(pt,{icon:(0,p$.isRTL)()?HR:zR})}function dl({icon:e,badge:t,trailing:n,children:o}){return(0,Qi.jsxs)(mo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[b2(e),(0,Qi.jsx)(tv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,Qi.jsx)(h2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
  color: var(--wpds-color-foreground-interactive-neutral-weak);
  width: calc(100% - 24px);
  min-height: 32px;
  font-family: var(--wpds-typography-font-family-body, -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu", "Cantarell", "Helvetica Neue", sans-serif);
  font-weight: var(--wpds-typography-font-weight-default, 400);
  font-size: var(--wpds-typography-font-size-md, 13px);
  line-height: var(--wpds-typography-line-height-sm, 20px);
  border: none;
  align-items: center;
  margin-block-end: 4px;
  margin-inline: 12px;
  padding-block: 0;
  padding-inline: 4px;
  display: flex;
}

.spacepress-admin-sidebar-dropdown-item__children .spacepress-admin-sidebar-navigation-item.components-item {
  min-height: 32px;
}

.spacepress-admin-sidebar-navigation-item.components-item {
  border-radius: var(--wpds-border-radius-sm);
}

.spacepress-admin-sidebar-navigation-item.components-item.active, .spacepress-admin-sidebar-navigation-item.components-item:hover, .spacepress-admin-sidebar-navigation-item.components-item:focus, .spacepress-admin-sidebar-navigation-item.components-item[aria-current="true"] {
  color: var(--wpds-color-foreground-interactive-neutral-active);
}

.spacepress-admin-sidebar-navigation-item.components-item:has(.active) {
  color: var(--wpds-color-foreground-interactive-neutral-active);
  background: var(--wpds-color-background-interactive-neutral-weak-active);
}

.spacepress-admin-sidebar-navigation-item.components-item.active {
  font-weight: var(--wpds-typography-font-weight-emphasis, 499);
  color: var(--wpds-color-foreground-interactive-neutral-active);
  background: var(--wpds-color-background-interactive-neutral-weak-active);
}

.spacepress-admin-sidebar-navigation-item.components-item svg:last-child {
  padding: 4px;
}

.spacepress-admin-sidebar-navigation-item.components-item[aria-current="true"] {
  color: var(--wpds-color-foreground-interactive-brand-active);
  font-weight: var(--wpds-typography-font-weight-emphasis, 499);
}

.spacepress-admin-sidebar-navigation-item.components-item:focus-visible {
  transform: translateZ(0);
}

.spacepress-admin-sidebar-navigation-item.components-item.with-suffix {
  padding-right: 16px;
}
`)),document.head.appendChild(e)}var bp=l(T(),1);function Hm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,bp.jsx)(dl,{icon:t,badge:o,children:n});return s?(0,bp.jsxs)(f$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:ee("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,bp.jsx)(pt,{icon:vR,size:20})]}):(0,bp.jsx)(Qw,{to:r,className:ee("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var m$=l(rt(),1);var ov=l(T(),1);function x2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,ov.jsx)(m$.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,ov.jsx)(dl,{icon:n,badge:r,trailing:(0,ov.jsx)(nv,{}),children:o})})}Me();var g$=l(V(),1);Gt();var xp=l(rt(),1);Ge();var h$=l(tr(),1),b$=l(Te(),1);go();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
  flex-direction: column;
  margin-block: -2px 2px;
  padding: 2px;
  display: flex;
  overflow: hidden;
}

.spacepress-admin-sidebar-dropdown-item__children .spacepress-admin-sidebar-navigation-item {
  padding-left: 32px;
}

.spacepress-admin-sidebar-dropdown-item__chevron.is-up {
  transform: rotate(180deg);
}
`)),document.head.appendChild(e)}var Qs=l(T(),1),Jle=.2;function y2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,b$.useSelect)(p=>p(Le).getMenuItems(),[]),d=(0,g$.useMemo)(()=>a.filter(p=>p.parent===t),[a,t]),c=(0,h$.useReducedMotion)();return(0,Qs.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,Qs.jsx)(xp.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:p=>{p.preventDefault(),p.stopPropagation(),s()},onMouseDown:p=>p.preventDefault(),children:(0,Qs.jsx)(dl,{icon:n,badge:r,trailing:(0,Qs.jsx)(pt,{icon:DR,className:ee("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,Qs.jsx)(xp.__unstableAnimatePresence,{initial:!1,children:i&&(0,Qs.jsx)(xp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:Jle,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((p,f)=>(0,Qs.jsx)(Hm,{to:p.to,badge:p.badge,icon:p.icon,children:p.label},f))})})]})}var rv=l(T(),1);function w2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,rv.jsx)(Qw,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,rv.jsx)(dl,{icon:n,badge:r,trailing:(0,rv.jsx)(nv,{}),children:o})})}Gt();cl();var yp=l(rt(),1),iv=l(Pe(),1);Ge();var y$=l(tr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
  padding-block-end: 4px;
}

.spacepress-admin-sidebar-navigation-screen .components-text {
  color: var(--wpds-color-foreground-content-neutral);
}

.spacepress-admin-sidebar-navigation-screen__title-icon {
  padding: 12px 16px 8px;
  position: sticky;
  top: 0;
}

.spacepress-admin-sidebar-navigation-screen__title {
  overflow-wrap: break-word;
  flex-grow: 1;
}

.spacepress-admin-sidebar-navigation-screen__title.spacepress-admin-sidebar-navigation-screen__title, .spacepress-admin-sidebar-navigation-screen__title.spacepress-admin-sidebar-navigation-screen__title .spacepress-admin-sidebar-navigation-screen__title {
  color: var(--wpds-color-foreground-content-neutral);
  line-height: 32px;
}
`)),document.head.appendChild(e)}var pl=l(T(),1);import{useNavigate as Qle}from"@wordpress/route";var ece=.3,x$=e=>({x:e==="forward"?100:-100,opacity:0}),tce={initial:x$,animate:{x:0,opacity:1},exit:x$};function v2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,iv.isRTL)()?If:dc,c=(0,y$.useReducedMotion)(),p=Qle(),f=async m=>{m.preventDefault(),await p({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,pl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,pl.jsx)(yp.__unstableAnimatePresence,{initial:!1,children:(0,pl.jsxs)(yp.__unstableMotion.div,{custom:o,variants:tce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:ece,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,pl.jsxs)(mo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,pl.jsx)(at,{icon:d,onClick:f,label:(0,iv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,pl.jsx)(yp.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Gt();cl();var w$=l(rt(),1);Ge();var Fm=l(Pe(),1),v$=l(Ne(),1),_$=l(Te(),1),S$=l(yt(),1);go();import{Link as nce}from"@wordpress/route";import{unlock as oce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Rn=l(T(),1),{Menu:Ec}=oce(w$.privateApis);function rce(){let{currentUser:e,logoutUrl:t}=(0,_$.useSelect)(i=>{let{getCurrentUser:s}=i(S$.store),{getDashboardContext:a}=i(Le);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,v$.useState)();return(0,Rn.jsx)(Cc.Provider,{delay:0,children:(0,Rn.jsxs)(Cc.Root,{children:[(0,Rn.jsxs)(Ec,{onOpenChange:()=>{},children:[(0,Rn.jsx)(Ec.TriggerButton,{render:(0,Rn.jsx)(Cc.Trigger,{"aria-label":(0,Fm.__)("Account","spacepress-admin"),render:(0,Rn.jsx)(Xn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,Rn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Rn.jsx)(pt,{size:22,icon:XR})})}),(0,Rn.jsxs)(Ec.Popover,{children:[(0,Rn.jsx)(Ec.Item,{render:(0,Rn.jsx)(nce,{to:"/profile"}),children:(0,Rn.jsx)(Ec.ItemLabel,{children:(0,Fm.__)("Profile","spacepress-admin")})}),(0,Rn.jsx)(Ec.Item,{render:(0,Rn.jsx)("a",{href:t}),children:(0,Rn.jsx)(Ec.ItemLabel,{children:(0,Fm.__)("Log out","spacepress-admin")})})]})]}),(0,Rn.jsx)(Cc.Popup,{children:(0,Fm.__)("Account","spacepress-admin")})]})})}var k$=rce;Me();Gt();var lv=l(Te(),1),ml=l(Pe(),1),K$=l(yt(),1),X$=l(sv(),1);Ge();var Sp=l(E$(),1),Z$=l(Fw(),1),O2=l(l0(),1);zm();import{SiteIconLink as bce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
  background-color: var(--wpds-color-background-surface-neutral-weak);
  z-index: 1;
  flex-shrink: 0;
  grid-template-columns: 60px 1fr auto;
  align-items: center;
  padding-right: 16px;
  display: grid;
  position: sticky;
  top: 0;
}

.spacepress-admin-site-hub__actions {
  flex-shrink: 0;
}

.spacepress-admin-site-hub__title {
  align-items: center;
  display: flex;
}

.spacepress-admin-site-hub__title > span:first-child {
  max-width: 140px;
  margin-inline-start: 4px;
  text-decoration: none;
  overflow: hidden;
}

.spacepress-admin-site-hub__title:not(.spacepress-admin-site-hub__title--return) > span:last-child {
  opacity: 0;
  color: var(--wpds-color-foreground-content-neutral);
  transition: opacity .1s ease-out;
}

.spacepress-admin-site-hub__title:not(.spacepress-admin-site-hub__title--return):hover > span:last-child {
  opacity: 1;
}

@media not (prefers-reduced-motion) {
  .spacepress-admin-site-hub__title {
    transition: outline .1s ease-out;
  }
}

.spacepress-admin-site-hub__title:focus:not(:active) {
  outline: var(--wpds-border-width-focus) solid var(--wpds-color-stroke-focus);
  outline-offset: calc(-1 * var(--wpds-border-width-focus));
}

.spacepress-admin-site-hub__title-text {
  color: var(--wpds-color-foreground-content-neutral);
  font-size: 13px;
  font-weight: var(--wpds-typography-font-weight-emphasis, 499);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.spacepress-admin-site-hub__url {
  color: var(--wpds-color-foreground-content-neutral-weak);
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  overflow: hidden;
}
`)),document.head.appendChild(e)}var es=l(T(),1),xce={displayShortcut:Sp.displayShortcut.primary("k"),ariaKeyShortcut:Sp.rawShortcut.primary("k"),label:Sp.shortcutAriaLabel.primary("k")};function yce(){let{homeUrl:e,siteTitle:t}=(0,lv.useSelect)(a=>{let{getEntityRecord:d}=a(K$.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,O2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,lv.useDispatch)(Z$.store),o=(0,ml.__)("Open command palette","spacepress-admin"),r=fl(),i,s;return r?r==="/"?(i={href:M2(e,r),"aria-label":(0,ml.__)("Back to site","spacepress-admin")},s=(0,ml.__)("\u2190 Back to site","spacepress-admin")):(i={href:M2(e,r),"aria-label":(0,ml.sprintf)((0,ml.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,O2.filterURLForDisplay)(e):"/"),(0,es.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,es.jsx)(bce,{to:"/","aria-label":(0,ml.__)("Go to the Dashboard","spacepress-admin")}),(0,es.jsx)(ym,{...i,className:ee("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,es.jsxs)("span",{children:[(0,es.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,X$.decodeEntities)(t)}),(0,es.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,es.jsx)(Dr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,es.jsx)(at,{variant:"minimal",tone:"neutral",icon:uc,onClick:()=>n(),size:"compact",label:o,shortcut:xce})})]})}var J$=yce;var Um=l(V(),1),tG=l(Te(),1);go();import{useMatches as vce}from"@spacepress-admin/admin-toolkit";var Q$=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},wce=(e,t,n)=>{if(!n||n===e)return!1;let o=Q$(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},cv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=Q$(e),r=null,i=0;for(let s of t)s.to&&wce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},kp=(e,t)=>e?t.find(n=>n.id===e):void 0,L2=(e,t)=>{let n=kp(kp(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:L2(n.id,t)},eG=(e,t)=>{let n=kp(kp(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},D2=(e,t)=>{let n=kp(e,t);if(n)return n.parent_type==="submenu"?n.id:D2(kp(n.parent,t)?.id,t)};var _ce=(e,t)=>{if(e)return e.parent_type==="drilldown"?L2(e.id,t):D2(e.id,t)},V2=(e,t)=>{let n=cv(e,t);return[_ce(n,t),eG(n?.id,t)]};function nG(){let e=vce(),t=(0,tG.useSelect)(a=>a(Le).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Um.useState)(()=>V2(n,t)[0]),[i,s]=(0,Um.useState)(()=>V2(n,t)[1]);return(0,Um.useEffect)(()=>{let[a,d]=V2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Gt();var rG=l(rt(),1);Ge();var gl=l(Pe(),1);import{Link as Sce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
  margin: 0 calc(4 * var(--wpds-dimension-gap-xs)) calc(4 * var(--wpds-dimension-gap-xs));
  padding: calc(2 * var(--wpds-dimension-gap-xs)) calc(3 * var(--wpds-dimension-gap-xs)) calc(3 * var(--wpds-dimension-gap-xs));
  background: var(--nudge-bg);
  border-radius: var(--wpds-border-radius-lg);
  border: 1px var(--nudge-border) solid;
  align-self: stretch;
}

.spacepress-admin-nudge__content {
  align-items: flex-start;
}

.spacepress-admin-nudge__title {
  color: var(--nudge-title-color);
  font-size: var(--wpds-typography-font-size-md);
  font-weight: 500;
  line-height: var(--wpds-typography-line-height-sm);
  opacity: .99;
  margin: 0;
}

.spacepress-admin-nudge__context {
  color: var(--nudge-context-color);
  line-height: var(--wpds-typography-line-height-sm);
}

.spacepress-admin-nudge__button {
  padding: var(--wpds-dimension-gap-xs) calc(2 * var(--wpds-dimension-gap-xs));
  --wp-ui-button-font-weight: 400;
  --wp-ui-button-font-size: var(--wpds-typography-font-size-md);
  --wp-ui-button-foreground-color: var(--nudge-button-color);
  --wp-ui-button-border-color: var(--nudge-button-color);
}

.spacepress-admin-nudge--info {
  --nudge-border: var(--wpds-color-foreground-interactive-neutral-disabled);
  --nudge-title-color: var(--wpds-color-foreground-content-neutral);
  --nudge-context-color: var(--wpds-color-foreground-content-neutral-weak);
  --nudge-bg: var(--wpds-color-background-surface-neutral);
  --nudge-button-color: var(--wpds-color-foreground-content-neutral);
}

.spacepress-admin-nudge--warning {
  --nudge-border: var(--wpds-color-foreground-content-caution-weak);
  --nudge-title-color: var(--wpds-color-foreground-content-caution);
  --nudge-context-color: var(--wpds-color-foreground-content-caution-weak);
  --nudge-bg: var(--wpds-color-background-surface-caution-weak);
  --nudge-button-color: var(--wpds-color-foreground-content-caution);
}

.spacepress-admin-nudge--error, .spacepress-admin-nudge--urgent {
  --nudge-border: var(--wpds-color-foreground-content-error-weak);
  --nudge-title-color: var(--wpds-color-foreground-content-error);
  --nudge-context-color: var(--wpds-color-foreground-content-error-weak);
  --nudge-bg: var(--wpds-color-background-surface-error-weak);
  --nudge-button-color: var(--wpds-color-foreground-content-error);
}
`)),document.head.appendChild(e)}var li=l(T(),1),kce={info:bC,warning:MR,star:o5,bell:Cf},oG={primary:"solid",secondary:"outline",link:"minimal"},Rce={info:(0,gl.__)("Information","spacepress-admin"),warning:(0,gl.__)("Warning","spacepress-admin"),urgent:(0,gl.__)("Urgent","spacepress-admin"),error:(0,gl.__)("Error","spacepress-admin")},Cce={info:"info",warning:"warning",urgent:"error",error:"error"};function iG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?kce[e.icon]:void 0,n=e.action?.style&&oG[e.action.style]?oG[e.action.style]:"outline";return(0,li.jsx)(rG.Notice,{status:Cce[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,li.jsxs)(Dr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,li.jsx)(pt,{icon:t,size:24,"aria-label":(0,gl.sprintf)((0,gl.__)("%s notification","spacepress-admin"),Rce[e.severity]||e.severity)}),(0,li.jsxs)(Dr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,li.jsxs)(Dr,{direction:"column",children:[(0,li.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,li.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,li.jsx)(Xn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,li.jsx)(Sce,{to:e.action.url}),children:e.action.text})]})]})})}var sG=l(V(),1);cl();var dv=l(Pe(),1),pv=l(rt(),1),Pc=l(T(),1);import{Page as Ece}from"@spacepress-admin/admin-toolkit";var na=class extends sG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Pc.jsx)(Ece,{title:(0,dv.__)("Something went wrong","spacepress-admin"),children:(0,Pc.jsxs)(mo,{direction:"column",gap:4,align:"flex-start",children:[(0,Pc.jsx)("div",{style:{width:"100%"},children:(0,Pc.jsx)(pv.Notice,{status:"error",isDismissible:!1,children:(0,dv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Pc.jsx)(pv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,dv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
  flex-direction: column;
  height: 100%;
  display: flex;
  position: relative;
  overflow: auto;
}

.spacepress-admin-sidebar__content {
  contain: content;
  flex-grow: 1;
  position: relative;
}

.spacepress-admin-sidebar__sections {
  flex-direction: column;
  gap: 12px;
  display: flex;
}

.spacepress-admin-sidebar__section-label {
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--wpds-color-foreground-content-neutral-weak);
  user-select: none;
  padding: 8px 12px 4px;
  font-size: 11px;
  font-weight: 600;
}

.spacepress-admin-sidebar__footer {
  background-color: var(--wpds-color-background-surface-neutral-weak);
  gap: 0;
  padding: 20px 16px 16px;
  position: sticky;
  bottom: 0;
}

.spacepress-admin-sidebar__section:has(.spacepress-admin-sidebar__item-label:not(:first-child)) .spacepress-admin-sidebar__item-label:first-child {
  padding-inline-start: 32px;
}
`)),document.head.appendChild(e)}var uv=l(V(),1);Gt();var aG=l(Te(),1),fv=l(Pe(),1),lG=l(rt(),1);go();var ln=l(T(),1);import{Link as Tce,useNavigate as Pce}from"@wordpress/route";import{unlock as Ice}from"@spacepress-admin/admin-toolkit";var{Menu:Fr}=Ice(lG.privateApis);function cG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function dG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!cG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Nce(e){if(!(e.callback||!e.to))return cG(e)?(0,ln.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,ln.jsx)(Tce,{to:e.to})}function Mce(e,t){return(0,ln.jsx)(Fr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:dG(e,t),children:e.label?(0,ln.jsx)(Fr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Ace(e,t){return(0,ln.jsxs)(uv.default.Fragment,{children:[(0,ln.jsx)(Fr.Separator,{}),(0,ln.jsxs)(Fr.Group,{children:[e.label&&(0,ln.jsx)(Fr.GroupLabel,{children:e.label}),B2(e.children,t)]})]},`group-${e.id}`)}function Oce(e,t){return(0,ln.jsxs)(Fr,{children:[(0,ln.jsx)(Fr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,ln.jsx)(Fr.ItemLabel,{children:e.label})}),(0,ln.jsx)(Fr.Popover,{children:B2(e.children,t)})]},`submenu-${e.id}`)}function B2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?Ace({...n,children:o},t):Oce({...n,children:o},t):Mce(n,t)})}function Lce({icon:e,item:t}){let[n,o]=(0,uv.useState)(!1),r=dG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,ln.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,fv.sprintf)((0,fv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Nce(t)})}function Dce({parent:e,icon:t,label:n}){let o=(0,aG.useSelect)(s=>s(Le).getMetaMenuItems(e),[e]),r=o.length,i=Pce();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,ln.jsx)(Lce,{icon:t,item:o[0]}):(0,ln.jsxs)(Fr,{children:[(0,ln.jsx)(Fr.TriggerButton,{render:(0,ln.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,ln.jsx)(Fr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:B2(o,i)})]})}var pG=Dce;var Jt=l(T(),1),uG=["home","content","commerce","data","site","extensions"],fG={content:(0,hl.__)("Content","spacepress-admin"),commerce:(0,hl.__)("Commerce","spacepress-admin"),data:(0,hl.__)("Data","spacepress-admin"),site:(0,hl.__)("Manage","spacepress-admin"),extensions:(0,hl.__)("Extensions","spacepress-admin"),system:(0,hl.__)("System","spacepress-admin")};function Vce(e,t){return t||(e in fG?fG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Bce(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Vce(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!uG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...uG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Hce(){let e=(0,H2.useSelect)(b=>b(Le).getCurrentNudge(),[]),[t,n]=(0,Ic.useState)(),[o,r,i,s]=nG(),a=(0,H2.useSelect)(b=>b(Le).getMenuItems(),[]),d=(0,Ic.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",p=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Ic.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Ic.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,Jt.jsx)(y2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Jt.jsx)(x2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:p,children:b.label},b.id):b.parent_type==="submenu"?(0,Jt.jsx)(w2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:p,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Jt.jsx)(Hm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),w=(0,Ic.useMemo)(()=>d?null:Bce(m),[d,m]);return(0,Jt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Jt.jsx)(J$,{}),(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Jt.jsx)(v2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:p,content:w?(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(b=>(0,Jt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Jt.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Jt.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,Jt.jsx)(na,{children:(0,Jt.jsx)(iG,{nudge:e})}),(0,Jt.jsx)(mo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Jt.jsxs)(mo,{direction:"row",align:"center",justify:"space-between",children:[(0,Jt.jsx)(k$,{}),(0,Jt.jsx)(mo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Jt.jsx)(pG,{parent:"wp-logo",icon:Uf,label:(0,hl.__)("Help","spacepress-admin")})})]})})]})}var F2=Hce;var Mc=l(Fw(),1),Ac=l(Ne(),1),Cp=l(Pe(),1);mv();var gv=l(Te(),1);import{useNavigate as jce}from"@wordpress/route";go();function zce(){let e=jce(),t=(0,gv.useSelect)(o=>o(Le).getMenuItems(),[]);return{commands:(0,Ac.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Cp._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Cp.sprintf)((0,Cp.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:b2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,p=c?c.to:a.to;/^https?:\/\//i.test(p)||p.startsWith("//")?window.location.assign(p):e({to:p}),d()}}))},[t,e])}}function hG(){return(0,Mc.useCommandLoader)({name:"spacepress-admin/navigate",hook:zce}),null}function bG(){let e=(0,gv.useRegistry)(),t=Rp(),n=(0,Ac.useRef)(!1);(0,Ac.useLayoutEffect)(()=>gG(()=>{n.current=!0,e.dispatch(Mc.store).open()}),[e]),(0,Ac.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Mc.store).isOpen()?n.current||(e.dispatch(Mc.store).close(),Nc("palette")):n.current=!1},Mc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
  --wpds-border-radius-lg: 8px;
  --wpds-border-radius-md: 4px;
  --wpds-border-radius-sm: 2px;
  --wpds-border-radius-xl: 12px;
  --wpds-border-radius-xs: 1px;
  --wpds-border-width-focus: 2px;
  --wpds-border-width-lg: 8px;
  --wpds-border-width-md: 4px;
  --wpds-border-width-sm: 2px;
  --wpds-border-width-xs: 1px;
  --wpds-color-background-indicator-brand: #3858e9;
  --wpds-color-background-indicator-error: #9c0000;
  --wpds-color-background-indicator-neutral: #1e1e1e;
  --wpds-color-background-indicator-success: #005e12;
  --wpds-color-background-indicator-warning: #6d4700;
  --wpds-color-background-interactive-brand-strong: #3858e9;
  --wpds-color-background-interactive-brand-strong-active: #2d48d9;
  --wpds-color-background-interactive-brand-strong-disabled: #e5e5e5;
  --wpds-color-background-interactive-brand-weak: #0000;
  --wpds-color-background-interactive-brand-weak-active: #e4e9f7;
  --wpds-color-background-interactive-brand-weak-disabled: #0000;
  --wpds-color-background-interactive-error: #0000;
  --wpds-color-background-interactive-error-active: #fff6f5;
  --wpds-color-background-interactive-error-disabled: #0000;
  --wpds-color-background-interactive-error-strong: #cc1818;
  --wpds-color-background-interactive-error-strong-active: #b80000;
  --wpds-color-background-interactive-error-strong-disabled: #e5e5e5;
  --wpds-color-background-interactive-error-weak: #0000;
  --wpds-color-background-interactive-error-weak-active: #fae4e0;
  --wpds-color-background-interactive-error-weak-disabled: #0000;
  --wpds-color-background-interactive-neutral: #fff;
  --wpds-color-background-interactive-neutral-active: #fff;
  --wpds-color-background-interactive-neutral-disabled: #fff;
  --wpds-color-background-interactive-neutral-strong: #1e1e1e;
  --wpds-color-background-interactive-neutral-strong-active: #2e2e2e;
  --wpds-color-background-interactive-neutral-strong-disabled: #e5e5e5;
  --wpds-color-background-interactive-neutral-weak: #0000;
  --wpds-color-background-interactive-neutral-weak-active: #ececec;
  --wpds-color-background-interactive-neutral-weak-disabled: #0000;
  --wpds-color-background-surface-brand: #ebeffa;
  --wpds-color-background-surface-caution: #fde893;
  --wpds-color-background-surface-caution-weak: #fff9ca;
  --wpds-color-background-surface-error: #fae4e0;
  --wpds-color-background-surface-error-weak: #fff6f5;
  --wpds-color-background-surface-info: #ddebfa;
  --wpds-color-background-surface-info-weak: #f3f9ff;
  --wpds-color-background-surface-neutral: #fcfcfc;
  --wpds-color-background-surface-neutral-strong: #fff;
  --wpds-color-background-surface-neutral-weak: #f3f3f3;
  --wpds-color-background-surface-success: #c0f8c9;
  --wpds-color-background-surface-success-weak: #ebffed;
  --wpds-color-background-surface-warning: #fde5bd;
  --wpds-color-background-surface-warning-weak: #fff7e1;
  --wpds-color-background-thumb-brand: #3858e9;
  --wpds-color-background-thumb-brand-active: #3858e9;
  --wpds-color-background-thumb-brand-disabled: #dbdbdb;
  --wpds-color-background-thumb-brand-strong: #eff0f2;
  --wpds-color-background-thumb-neutral: #f0f0f0;
  --wpds-color-background-thumb-neutral-disabled: #f0f0f0;
  --wpds-color-background-thumb-neutral-weak: #8b8b8b;
  --wpds-color-background-thumb-neutral-weak-active: #6c6c6c;
  --wpds-color-background-thumb-neutral-weak-disabled: #dbdbdb;
  --wpds-color-background-track-neutral: #dbdbdb;
  --wpds-color-background-track-neutral-disabled: #e5e5e5;
  --wpds-color-background-track-neutral-weak: #f0f0f0;
  --wpds-color-foreground-content-caution: #281d00;
  --wpds-color-foreground-content-caution-weak: #816900;
  --wpds-color-foreground-content-error: #470000;
  --wpds-color-foreground-content-error-weak: #cc1818;
  --wpds-color-foreground-content-info: #001b4f;
  --wpds-color-foreground-content-info-weak: #0069d5;
  --wpds-color-foreground-content-neutral: #1e1e1e;
  --wpds-color-foreground-content-neutral-weak: #6e6e6e;
  --wpds-color-foreground-content-success: #002900;
  --wpds-color-foreground-content-success-weak: #007e2e;
  --wpds-color-foreground-content-warning: #2e1900;
  --wpds-color-foreground-content-warning-weak: #906200;
  --wpds-color-foreground-interactive-brand: #3858e9;
  --wpds-color-foreground-interactive-brand-active: #0b0070;
  --wpds-color-foreground-interactive-brand-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-brand-strong: #eff0f2;
  --wpds-color-foreground-interactive-brand-strong-active: #eff0f2;
  --wpds-color-foreground-interactive-brand-strong-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-error: #cc1818;
  --wpds-color-foreground-interactive-error-active: #470000;
  --wpds-color-foreground-interactive-error-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-error-strong: #f2efef;
  --wpds-color-foreground-interactive-error-strong-active: #f2efef;
  --wpds-color-foreground-interactive-error-strong-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-neutral: #1e1e1e;
  --wpds-color-foreground-interactive-neutral-active: #1e1e1e;
  --wpds-color-foreground-interactive-neutral-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-neutral-strong: #f0f0f0;
  --wpds-color-foreground-interactive-neutral-strong-active: #f0f0f0;
  --wpds-color-foreground-interactive-neutral-strong-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-neutral-weak: #6e6e6e;
  --wpds-color-foreground-interactive-neutral-weak-active: #1e1e1e;
  --wpds-color-foreground-interactive-neutral-weak-disabled: #8b8b8b;
  --wpds-color-stroke-focus: #3858e9;
  --wpds-color-stroke-interactive-brand: #3858e9;
  --wpds-color-stroke-interactive-brand-active: #2336c7;
  --wpds-color-stroke-interactive-brand-disabled: #dbdbdb;
  --wpds-color-stroke-interactive-error: #cc1818;
  --wpds-color-stroke-interactive-error-active: #9c0000;
  --wpds-color-stroke-interactive-error-disabled: #dbdbdb;
  --wpds-color-stroke-interactive-error-strong: #cc1818;
  --wpds-color-stroke-interactive-neutral: #8b8b8b;
  --wpds-color-stroke-interactive-neutral-active: #6c6c6c;
  --wpds-color-stroke-interactive-neutral-disabled: #dbdbdb;
  --wpds-color-stroke-interactive-neutral-strong: #6c6c6c;
  --wpds-color-stroke-surface-brand: #b0bcdb;
  --wpds-color-stroke-surface-brand-strong: #3858e9;
  --wpds-color-stroke-surface-caution: #cfc18a;
  --wpds-color-stroke-surface-caution-strong: #816900;
  --wpds-color-stroke-surface-error: #e1b1a9;
  --wpds-color-stroke-surface-error-strong: #cc1818;
  --wpds-color-stroke-surface-info: #acc5e2;
  --wpds-color-stroke-surface-info-strong: #0069d5;
  --wpds-color-stroke-surface-neutral: #dbdbdb;
  --wpds-color-stroke-surface-neutral-strong: #8b8b8b;
  --wpds-color-stroke-surface-neutral-weak: #f0f0f0;
  --wpds-color-stroke-surface-success: #91d29c;
  --wpds-color-stroke-surface-success-strong: #007e2e;
  --wpds-color-stroke-surface-warning: #e0bc7d;
  --wpds-color-stroke-surface-warning-strong: #906200;
  --wpds-cursor-control: pointer;
  --wpds-dimension-gap-2xl: 32px;
  --wpds-dimension-gap-3xl: 40px;
  --wpds-dimension-gap-lg: 16px;
  --wpds-dimension-gap-md: 12px;
  --wpds-dimension-gap-sm: 8px;
  --wpds-dimension-gap-xl: 24px;
  --wpds-dimension-gap-xs: 4px;
  --wpds-dimension-padding-2xl: 24px;
  --wpds-dimension-padding-3xl: 32px;
  --wpds-dimension-padding-lg: 16px;
  --wpds-dimension-padding-md: 12px;
  --wpds-dimension-padding-sm: 8px;
  --wpds-dimension-padding-xl: 20px;
  --wpds-dimension-padding-xs: 4px;
  --wpds-dimension-size-2xs: 16px;
  --wpds-dimension-size-3xs: 12px;
  --wpds-dimension-size-4xs: 8px;
  --wpds-dimension-size-5xs: 4px;
  --wpds-dimension-size-lg: 40px;
  --wpds-dimension-size-md: 32px;
  --wpds-dimension-size-sm: 24px;
  --wpds-dimension-size-xs: 20px;
  --wpds-dimension-surface-width-2xl: 960px;
  --wpds-dimension-surface-width-lg: 560px;
  --wpds-dimension-surface-width-md: 400px;
  --wpds-dimension-surface-width-sm: 320px;
  --wpds-dimension-surface-width-xl: 720px;
  --wpds-dimension-surface-width-xs: 240px;
  --wpds-motion-duration-lg: .3s;
  --wpds-motion-duration-md: .2s;
  --wpds-motion-duration-sm: .1s;
  --wpds-motion-duration-xl: .4s;
  --wpds-motion-duration-xs: 50ms;
  --wpds-motion-easing-balanced: cubic-bezier(.4, 0, .2, 1);
  --wpds-motion-easing-expressive: cubic-bezier(.25, 0, 0, 1);
  --wpds-motion-easing-subtle: cubic-bezier(.15, 0, .15, 1);
  --wpds-shadow-outer-lg: 0px 5px 15px #00000014, 0px 15px 27px #00000012,
    0px 30px 36px #0000000a, 0px 50px 43px #00000005;
  --wpds-shadow-outer-md: 0px 2px 3px #0000000d, 0px 4px 5px #0000000a, 0px 12px 12px #00000008,
    0px 16px 16px #00000005;
  --wpds-shadow-outer-sm: 0px 1px 2px #0000000d, 0px 2px 3px #0000000a, 0px 6px 6px #00000008,
    0px 8px 8px #00000005;
  --wpds-shadow-outer-xs: 0px 1px 1px #00000008, 0px 1px 2px #00000005, 0px 3px 3px #00000005,
    0px 4px 4px #00000003;
  --wpds-typography-font-family-body: -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu",
    "Cantarell", "Helvetica Neue", sans-serif;
  --wpds-typography-font-family-heading: -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu",
    "Cantarell", "Helvetica Neue", sans-serif;
  --wpds-typography-font-family-mono: "Menlo", "Consolas", monaco, monospace;
  --wpds-typography-font-size-2xl: 32px;
  --wpds-typography-font-size-lg: 15px;
  --wpds-typography-font-size-md: 13px;
  --wpds-typography-font-size-sm: 12px;
  --wpds-typography-font-size-xl: 20px;
  --wpds-typography-font-size-xs: 11px;
  --wpds-typography-font-weight-default: 400;
  --wpds-typography-font-weight-emphasis: 600;
  --wpds-typography-line-height-2xl: 40px;
  --wpds-typography-line-height-lg: 28px;
  --wpds-typography-line-height-md: 24px;
  --wpds-typography-line-height-sm: 20px;
  --wpds-typography-line-height-xl: 32px;
  --wpds-typography-line-height-xs: 16px;
}

@media (-webkit-device-pixel-ratio >= 2), (resolution >= 192dpi) {
  :root {
    --wpds-border-width-focus: 1.5px;
  }
}

[data-wpds-corner-radius="none"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="none"] {
  --wpds-border-radius-lg: 0px;
  --wpds-border-radius-md: 0px;
  --wpds-border-radius-sm: 0px;
  --wpds-border-radius-xl: 0px;
  --wpds-border-radius-xs: 0px;
}

[data-wpds-corner-radius="subtle"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="subtle"] {
  --wpds-border-radius-lg: 8px;
  --wpds-border-radius-md: 4px;
  --wpds-border-radius-sm: 2px;
  --wpds-border-radius-xl: 12px;
  --wpds-border-radius-xs: 1px;
}

[data-wpds-corner-radius="moderate"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="moderate"] {
  --wpds-border-radius-lg: 16px;
  --wpds-border-radius-md: 12px;
  --wpds-border-radius-sm: 8px;
  --wpds-border-radius-xl: 20px;
  --wpds-border-radius-xs: 6px;
}

[data-wpds-corner-radius="pronounced"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="pronounced"] {
  --wpds-border-radius-lg: 24px;
  --wpds-border-radius-md: 22px;
  --wpds-border-radius-sm: 20px;
  --wpds-border-radius-xl: 26px;
  --wpds-border-radius-xs: 18px;
}

.spacepress-admin-layout {
  height: 100%;
  color: var(--wpds-color-foreground-content-neutral);
  isolation: isolate;
  flex-direction: column;
  display: flex;
}

@media (width >= 782px) {
  .spacepress-admin-layout {
    background: var(--wpds-color-background-surface-neutral-weak);
  }
}

.spacepress-admin-layout .editor-visual-editor:not(.has-padding) {
  background: none;
}

.spacepress-admin-layout__content {
  flex-grow: 1;
  height: 100%;
  display: flex;
}

.spacepress-admin-layout__sidebar-region {
  flex-shrink: 0;
}

@media (width >= 782px) {
  .spacepress-admin-layout__sidebar-region {
    width: 288px;
  }
}

.spacepress-admin-layout.has-full-canvas .spacepress-admin-layout__sidebar-region {
  height: 100vh;
  top: 0;
  left: 0;
  position: fixed !important;
}

.spacepress-admin-layout__sidebar-region .resizable-editor__drag-handle {
  right: 0;
}

.spacepress-admin-layout__sidebar-backdrop {
  z-index: 4;
  background-color: #00000080;
  position: fixed;
  inset: 0;
}

.spacepress-admin-layout__surface {
  width: 100vw;
  height: 100vh;
  color: var(--wpds-color-foreground-content-neutral);
  background: var(--wpds-color-background-surface-neutral);
  border-radius: 0;
  margin: 0;
  position: fixed;
  inset: 0;
  overflow: hidden;
  box-shadow: 0 1px 1px #00000008, 0 1px 2px #00000005, 0 3px 3px #00000005, 0 4px 4px #00000003;
}

.spacepress-admin-layout__surface.is-inspector {
  z-index: 3;
}

.spacepress-admin-layout__surface.is-inspector.ai-agent-inspector {
  order: 10;
}

.spacepress-admin-layout__surface.is-inspector.ai-agent-inspector.is-collapsed {
  display: none;
}

.spacepress-admin-layout__surface.is-stage {
  z-index: 2;
}

@media (width >= 782px) {
  .spacepress-admin-layout__surface {
    border: 1px solid var(--wpds-color-stroke-surface-neutral);
    border-radius: 8px;
    width: auto;
    height: auto;
    margin: 8px 8px 8px 0;
    position: static;
  }

  .spacepress-admin-layout__surface.is-stage {
    flex-grow: 1;
  }

  .spacepress-admin-layout__surface.is-inspector {
    width: 380px;
  }

  .spacepress-admin-layout__content:has(.spacepress-admin-layout__canvas-container) .spacepress-admin-layout__surface.is-stage {
    flex-grow: 0;
    width: 380px;
  }

  .spacepress-admin-layout.is-canvas-compact .spacepress-admin-layout__content:has(.spacepress-admin-layout__canvas-container) .spacepress-admin-layout__surface.is-stage {
    flex-grow: 1;
    width: auto;
  }

  .spacepress-admin-layout.is-canvas-compact .spacepress-admin-layout__canvas-container {
    flex-grow: 0;
    flex-shrink: 0;
    width: 408px;
  }
}

.spacepress-admin-layout__canvas-container {
  z-index: 1;
  position: fixed;
  inset: 0;
  overflow: visible;
}

.spacepress-admin-layout.has-full-canvas .spacepress-admin-layout__canvas-container {
  z-index: 2;
}

@media (width >= 782px) {
  .spacepress-admin-layout__canvas-container {
    z-index: 2;
    flex-grow: 1;
    position: relative;
  }
}

.spacepress-admin-layout__canvas {
  background-color: var(--wpds-color-background-surface-neutral);
  border: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  border-radius: 0;
  justify-content: center;
  align-items: center;
  width: 100%;
  display: flex;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

@media (width >= 782px) {
  .spacepress-admin-layout__canvas {
    border-radius: 8px;
    width: calc(100% - 8px);
    top: 8px;
    bottom: 8px;
    right: auto;
  }
}

.spacepress-admin-layout__canvas.is-full-canvas {
  border: none;
  border-radius: 0;
  width: 100%;
  position: fixed;
  inset: 0;
}

.spacepress-admin-layout__sidebar {
  height: 100%;
  position: relative;
  overflow: hidden;
}

.spacepress-admin-layout__sidebar.is-mobile {
  background: var(--wpds-color-background-surface-neutral-weak);
  z-index: 5;
  width: fit-content;
  min-width: 300px;
  position: fixed;
  top: 0;
  bottom: 0;
}

.spacepress-admin-layout__mobile-sidebar-drawer {
  z-index: 3;
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  background: #fff;
  justify-content: flex-start;
  align-items: center;
  padding: 12px;
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.spacepress-admin-layout__canvas.has-mobile-drawer {
  top: 56px;
}

.spacepress-admin-notices__snackbar {
  bottom: var(--wpds-dimension-size-md, 32px);
  box-sizing: border-box;
  pointer-events: none;
  flex-direction: column;
  padding-inline: 16px;
  display: flex;
  position: fixed;
  left: 0;
  right: 0;
}

.spacepress-admin-notices__snackbar .components-snackbar {
  margin-inline: auto;
}

.ai-agent-bubble__wrapper {
  z-index: 4;
  pointer-events: auto;
  backdrop-filter: blur(30px) brightness(120%) saturate(120%);
  background: #fffffffa;
  justify-content: center;
  align-items: center;
  display: flex;
  position: absolute;
  inset-block-end: 2rem;
  inset-inline-end: 2rem;
  overflow: hidden;
  box-shadow: 0 0 1px #00000040, 0 3px 8px #0000001a, 0 1px 3px #0000001a, inset 0 0 1px #e8e8ed1c;
}

.ai-agent-bubble__wrapper, .ai-agent-bubble {
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
}

.ai-agent-bubble.components-button.is-secondary:hover, .ai-agent-bubble.components-button.is-secondary {
  box-shadow: none;
  outline: none;
}

.ai-agent-bubble svg {
  width: 2.5rem;
  height: 2.5rem;
}

@media (width >= 782px) {
  body:has(.spacepress-admin-layout:not(.has-full-canvas) .spacepress-admin-layout__sidebar-region) [data-slot="chat-floating"]:has([data-slot="collapsed-view"]) {
    visibility: hidden;
  }

  body:has(.spacepress-admin-layout:not(.has-full-canvas) .spacepress-admin-layout__sidebar-region) .agents-manager-sidebar-fab {
    display: none;
  }

  .spacepress-admin-layout.is-embedded .spacepress-admin-layout__surface {
    margin-left: 8px;
  }
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='d5f83fd820']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d5f83fd820"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  --sp-bg: var(--sp-admin-background, var(--background, light-dark(#fff, #141414)));
  --sp-fg: var(--sp-admin-foreground, var(--foreground, light-dark(#141414, #fff)));
  --sp-muted: var(--sp-admin-muted, var(--muted, light-dark(#1414140f, #ffffff1a)));
  --sp-muted-hover: var(--sp-admin-muted-hover, var(--muted-hover, light-dark(#1414141a, #ffffff26)));
  --sp-muted-fg: var(--sp-admin-muted-foreground, var(--muted-foreground, light-dark(#606060, #bcbcbc)));
  --sp-card: var(--sp-admin-card, var(--card, light-dark(#f6f6f6, #202020)));
  --sp-popover: var(--sp-admin-popover, var(--popover, light-dark(#fff, #292929)));
  --sp-field: var(--sp-admin-field, var(--field, light-dark(#14141414, #ffffff14)));
  --sp-border: var(--sp-admin-border, var(--border, light-dark(#14141414, #ffffff1a)));
  --sp-input: var(--sp-admin-input, var(--input, light-dark(#1414142e, #fff3)));
  --sp-ring: var(--sp-admin-ring, var(--ring, light-dark(#14141480, #fff9)));
  --sp-primary: var(--sp-admin-primary, var(--primary, #1efe57));
  --sp-primary-fg: var(--sp-admin-primary-foreground, var(--primary-foreground, #141414));
  --sp-primary-hover: color-mix(in srgb, var(--sp-primary) 92%, black);
  --sp-destructive: var(--sp-admin-destructive, var(--destructive, #eb0e00));
  --sp-destructive-fg: var(--sp-admin-destructive-foreground, var(--destructive-foreground, #fff));
  --sp-error-text: light-dark(#c21712, #ffb4a9);
  --sp-error-soft: light-dark(color-mix(in srgb, var(--sp-destructive) 12%, var(--sp-bg)), color-mix(in srgb, var(--sp-destructive) 18%, var(--sp-bg)));
  --sp-destructive-text: var(--sp-admin-destructive-text, var(--destructive-text, var(--sp-error-text)));
  --sp-destructive-soft: var(--sp-admin-destructive-soft, var(--destructive-soft, var(--sp-error-soft)));
  --sp-success-text: var(--success-text, light-dark(#007d26, #8be583));
  --sp-success-soft: var(--success-soft, color-mix(in oklch, #8be583 18%, var(--sp-bg)));
  --sp-warning-text: var(--warning-text, light-dark(#a35b00, #fbb605));
  --sp-warning-soft: var(--warning-soft, color-mix(in oklch, #fbb605 16%, var(--sp-bg)));
  --sp-info-text: var(--info, light-dark(#0065db, #5acdff));
  --sp-info-soft: var(--info-soft, color-mix(in oklch, var(--sp-info-text) 12%, var(--sp-bg)));
  --sp-page-gutter: var(--sp-admin-page-gutter, 24px);
  --sp-control-height: var(--sp-admin-control-height, 40px);
  --sp-button-height: var(--sp-admin-button-height, 36px);
  --sp-button-compact-height: var(--sp-admin-button-compact-height, 32px);
  --sp-button-radius: var(--sp-admin-button-radius, 999px);
  --sp-radius: var(--sp-admin-radius, var(--radius, 10px));
  --sp-radius-sm: max(0px, var(--sp-radius) - 4px);
  --sp-radius-md: max(0px, var(--sp-radius) - 2px);
  --sp-radius-lg: var(--sp-radius);
  --sp-font-sans: var(--sp-admin-font, var(--font-sans, "Strichpunkt Sans Variable",
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      system-ui,
      Roboto,
      "Helvetica Neue",
      Arial,
      sans-serif));
  --sp-font-mono: var(--font-mono, ui-monospace,
    SFMono-Regular,
    "SF Mono",
    Menlo,
    Consolas,
    monospace);
}

:where(.dark, .sp-admin-theme-dark), [data-theme="dark"] {
  --sp-ui-color-scheme: dark;
}

:where(.light, .sp-admin-theme-light), [data-theme="light"] {
  --sp-ui-color-scheme: light;
}

:where(.sp-ui-root), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  color-scheme: var(--sp-ui-color-scheme, light dark);
}

:where(.sp-ui-root) {
  color: var(--sp-fg);
  background: var(--sp-bg);
  font-family: var(--sp-font-sans);
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.5;
}

:is(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])), :is(.sp-ui-root, html:has( > body.spacepress-admin)) [data-wpds-corner-radius] {
  --wpds-typography-font-family-body: var(--sp-font-sans);
  --wpds-typography-font-family-heading: var(--sp-font-sans);
  --wpds-typography-font-size-md: 14px;
  --wpds-typography-font-size-sm: 12px;
  --wpds-typography-font-weight-emphasis: 500;
  --wpds-border-radius-sm: var(--sp-radius-sm);
  --wpds-border-radius-md: var(--sp-radius-md);
  --wpds-border-radius-lg: var(--sp-radius-lg);
  --wpds-cursor-control: pointer;
  --wpds-color-stroke-focus: var(--sp-ring) !important;
  --wpds-color-stroke-surface-neutral: var(--sp-border) !important;
  --wpds-color-stroke-surface-neutral-weak: var(--sp-border) !important;
  --wpds-color-stroke-interactive-neutral: var(--sp-input) !important;
  --wpds-color-stroke-interactive-neutral-active: var(--sp-muted-fg) !important;
  --wpds-color-stroke-interactive-neutral-disabled: var(--sp-border) !important;
  --wpds-color-stroke-interactive-neutral-strong: var(--sp-fg) !important;
  --wpds-color-stroke-interactive-brand: var(--sp-input) !important;
  --wpds-color-stroke-interactive-brand-active: var(--sp-fg) !important;
  --wpds-color-stroke-interactive-brand-disabled: var(--sp-border) !important;
  --wpds-color-stroke-interactive-error: var(--sp-destructive-text) !important;
  --wpds-color-stroke-interactive-error-active: var(--sp-destructive-text) !important;
  --wpds-color-background-surface-neutral: var(--sp-bg) !important;
  --wpds-color-background-surface-neutral-weak: var(--sp-card) !important;
  --wpds-color-background-surface-neutral-strong: var(--sp-popover) !important;
  --wpds-color-foreground-content-neutral: var(--sp-fg) !important;
  --wpds-color-foreground-content-neutral-weak: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-neutral: var(--sp-field) !important;
  --wpds-color-background-interactive-neutral-active: var(--sp-field) !important;
  --wpds-color-background-interactive-neutral-disabled: var(--sp-muted) !important;
  --wpds-color-background-interactive-neutral-strong: var(--sp-muted) !important;
  --wpds-color-background-interactive-neutral-strong-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-neutral-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-neutral-strong: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-strong-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-neutral-weak-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-neutral-weak-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-neutral: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-weak: var(--sp-muted-fg) !important;
  --wpds-color-foreground-interactive-neutral-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-brand-strong: var(--sp-primary) !important;
  --wpds-color-background-interactive-brand-strong-active: var(--sp-primary-hover) !important;
  --wpds-color-background-interactive-brand-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-brand-strong: var(--sp-primary-fg) !important;
  --wpds-color-foreground-interactive-brand-strong-active: var(--sp-primary-fg) !important;
  --wpds-color-foreground-interactive-brand-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-brand-weak-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-brand-weak-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-brand: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-brand-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-brand-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-error-strong: var(--sp-destructive) !important;
  --wpds-color-background-interactive-error-strong-active: color-mix(in srgb, var(--sp-destructive) 92%, black) !important;
  --wpds-color-background-interactive-error-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-error-strong: var(--sp-destructive-fg) !important;
  --wpds-color-foreground-interactive-error-strong-active: var(--sp-destructive-fg) !important;
  --wpds-color-foreground-interactive-error-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-surface-success: var(--sp-success-soft) !important;
  --wpds-color-background-surface-success-weak: var(--sp-success-soft) !important;
  --wpds-color-stroke-surface-success: var(--sp-success-soft) !important;
  --wpds-color-foreground-content-success: var(--sp-success-text) !important;
  --wpds-color-foreground-content-success-weak: var(--sp-success-text) !important;
  --wpds-color-background-surface-warning: var(--sp-warning-soft) !important;
  --wpds-color-background-surface-warning-weak: var(--sp-warning-soft) !important;
  --wpds-color-stroke-surface-warning: var(--sp-warning-soft) !important;
  --wpds-color-foreground-content-warning: var(--sp-warning-text) !important;
  --wpds-color-foreground-content-warning-weak: var(--sp-warning-text) !important;
  --wpds-color-background-surface-info: var(--sp-info-soft) !important;
  --wpds-color-background-surface-info-weak: var(--sp-info-soft) !important;
  --wpds-color-stroke-surface-info: var(--sp-info-soft) !important;
  --wpds-color-foreground-content-info: var(--sp-info-text) !important;
  --wpds-color-foreground-content-info-weak: var(--sp-info-text) !important;
  --wpds-color-background-surface-error: var(--sp-destructive-soft) !important;
  --wpds-color-background-surface-error-weak: var(--sp-destructive-soft) !important;
  --wpds-color-stroke-surface-error: var(--sp-destructive-soft) !important;
  --wpds-color-foreground-content-error: var(--sp-destructive-text) !important;
  --wpds-color-foreground-content-error-weak: var(--sp-destructive-text) !important;
}

.sp-ui-root *, .sp-ui-root :before, .sp-ui-root :after {
  box-sizing: border-box;
}

.sp-ui-page {
  isolation: isolate;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  display: flex;
  overflow-y: auto;
  container-type: inline-size;
}

.sp-ui-header {
  padding: 20px var(--sp-page-gutter) 16px;
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  display: flex;
}

.sp-ui-header-text {
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  display: flex;
}

.sp-ui-title {
  letter-spacing: -.02em;
  color: var(--sp-fg);
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
}

.sp-ui-subtitle {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-header-actions {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-body {
  padding: 20px var(--sp-page-gutter) 32px;
}

.sp-ui-body.is-flush {
  padding: 0;
}

.sp-ui-body.is-constrained {
  max-width: 780px;
}

.sp-ui-btn, .sp-ui-dialog button {
  --wpds-border-radius-sm: var(--sp-button-radius);
  --wpds-dimension-size-lg: var(--sp-button-height);
  --wpds-typography-font-size-md: 13px;
  --wpds-dimension-padding-md: 16px;
  white-space: nowrap;
}

.sp-ui-btn-sm {
  --wpds-dimension-size-md: var(--sp-button-compact-height);
  --wpds-typography-font-size-md: 12px;
  --wpds-dimension-padding-md: 10px;
}

.sp-ui-btn-ghost {
  --wpds-color-background-interactive-neutral-weak: transparent;
}

.sp-ui-btn-danger {
  --wpds-color-foreground-interactive-neutral: var(--sp-destructive-text);
  --wpds-color-foreground-interactive-neutral-active: var(--sp-destructive-text);
  --wpds-color-background-interactive-neutral-weak: transparent;
  --wpds-color-background-interactive-neutral-weak-active: var(--sp-destructive-soft);
}

.sp-ui-menu, body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"]) {
  --sp-primary-hover: var(--sp-primary);
}

@media (forced-colors: none) {
  .sp-ui-menu .sp-ui-delete:not([aria-disabled="true"]) {
    --wpds-color-background-interactive-brand-strong-active: var(--sp-destructive-soft);
    color: var(--sp-destructive-text);
  }
}

.sp-ui-notice a.sp-ui-btn-secondary {
  min-height: var(--sp-button-compact-height);
  background: var(--sp-muted);
  color: var(--sp-fg);
  border-radius: var(--sp-button-radius);
  align-items: center;
  padding-inline: 10px;
  display: inline-flex;
}

.sp-ui-view-config-pill:has(:focus-visible) {
  outline: 2px solid var(--sp-ring);
  outline-offset: 2px;
}

.sp-ui-notice {
  border-radius: var(--sp-radius-md);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding: 10px 14px;
  font-size: 13px;
  display: flex;
}

.sp-ui-notice-error {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-ui-notice-warning {
  background: var(--sp-warning-soft);
  color: var(--sp-warning-text);
}

.sp-ui-notice-success {
  background: var(--sp-success-soft);
  color: var(--sp-success-text);
}

.sp-ui-loading {
  padding: 28px var(--sp-page-gutter);
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 10px;
  font-size: 13px;
  display: flex;
}

.sp-ui-tabs {
  width: 100%;
  padding-inline: var(--sp-page-gutter);
  border-bottom: 1px solid var(--sp-border);
  gap: 2px;
}

.sp-ui-tab {
  color: var(--sp-muted-fg);
  flex: none;
  padding-inline: 12px;
  font-size: 14px;
  font-weight: 500;
}

.sp-ui-tab[aria-selected="true"], .sp-ui-tab:hover {
  color: var(--sp-fg);
}

.sp-ui-toolbar {
  padding: 12px var(--sp-page-gutter);
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  display: flex;
}

.sp-ui-search {
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  min-width: 0;
  max-width: 320px;
  height: var(--sp-button-height);
  border-radius: var(--sp-radius-md);
  flex: 180px;
}

.sp-ui-toolbar-right {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.sp-ui-placeholder {
  background: var(--sp-muted);
  border-radius: var(--sp-radius-md);
  display: block;
}

.sp-ui-header .sp-ui-header-actions > .sp-ui-btn-primary {
  min-width: 96px;
}

.sp-ui-placeholder-action {
  width: 96px;
  height: var(--sp-button-height);
}

.sp-ui-placeholder-row {
  height: 55px;
}

.sp-ui-placeholder-row .sp-ui-placeholder {
  width: 65%;
  height: 12px;
}

.sp-ui-placeholder-row:nth-child(2n) .sp-ui-placeholder {
  width: 45%;
}

.sp-ui-table {
  --sp-title-width: 180px;
  --sp-column-width: clamp(124px, 16cqi, 180px);
  --sp-selection-width: calc(var(--sp-page-gutter) + 28px);
  --sp-action-width: calc(var(--sp-page-gutter) + 48px);
  table-layout: fixed;
  border-collapse: collapse;
  text-align: start;
  width: 100%;
  font-size: 13px;
}

.sp-ui-table th {
  text-overflow: ellipsis;
  color: var(--sp-muted-fg);
  border-bottom: 1px solid var(--sp-border);
  white-space: nowrap;
  user-select: none;
  padding: 10px 16px;
  font-size: 12px;
  font-weight: 500;
  overflow: hidden;
}

.sp-ui-table th:first-child, .sp-ui-table td:first-child {
  padding-inline-start: var(--sp-page-gutter);
}

.sp-ui-table .sp-ui-selection {
  width: var(--sp-selection-width);
  padding-inline-end: 4px;
}

.sp-ui-table .sp-ui-secondary {
  width: var(--sp-column-width);
}

.sp-ui-table .sp-ui-actions-column {
  width: var(--sp-action-width);
}

.sp-ui-table :is(th, td):last-child {
  text-align: end;
}

.sp-ui-table th:last-child, .sp-ui-table td:last-child {
  padding-inline-end: var(--sp-page-gutter);
}

.sp-ui-sort-btn {
  appearance: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  background: none;
  border: none;
  align-items: center;
  gap: 4px;
  padding: 0;
  display: inline-flex;
}

.sp-ui-sort-btn:hover {
  color: var(--sp-fg);
}

.sp-ui-table td {
  overflow-wrap: anywhere;
  border-bottom: 1px solid var(--sp-border);
  vertical-align: middle;
  color: var(--sp-fg);
  padding: 12px 16px;
}

.sp-ui-table tbody tr:hover {
  background: var(--sp-muted);
}

.sp-ui-checkbox {
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  --wpds-color-stroke-interactive-neutral: var(--sp-muted-fg);
  vertical-align: middle;
  border-radius: 4px;
}

.sp-ui-row-title {
  appearance: none;
  font: inherit;
  color: var(--sp-fg);
  cursor: pointer;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  font-weight: 500;
  text-decoration: none;
}

.sp-ui-review-link {
  width: fit-content;
  margin-top: 4px;
  font-size: 13px;
  display: block;
}

.sp-ui-review-columns {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-review-columns pre {
  background: var(--sp-muted);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 16px;
}

.sp-ui-row-title:hover {
  text-decoration: underline;
}

.sp-ui-row-actions {
  --wpds-color-foreground-interactive-neutral: var(--sp-muted-fg);
  min-width: var(--sp-button-compact-height);
  padding-inline: 0;
}

.sp-ui-cell-muted {
  color: var(--sp-muted-fg);
}

.sp-ui-cell-code {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: min(100%, 26ch);
  font-family: var(--sp-font-mono);
  color: var(--sp-muted-fg);
  font-size: 12px;
  display: inline-block;
  overflow: hidden;
}

.sp-ui-cell-truncate {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: min(100%, 30ch);
  display: inline-block;
  overflow: hidden;
}

.sp-ui-badge {
  white-space: nowrap;
  border-radius: 9999px;
  padding: 2px 8px;
  font-weight: 500;
}

.sp-ui-empty {
  padding: 40px var(--sp-page-gutter);
  text-align: center;
  color: var(--sp-muted-fg);
  font-size: 13px;
}

.sp-ui-pagination {
  padding: 12px var(--sp-page-gutter);
  color: var(--sp-muted-fg);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  display: flex;
}

.sp-ui-pagination-controls {
  align-items: center;
  gap: 6px;
  display: flex;
}

.sp-ui-cards {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-card {
  overflow-wrap: anywhere;
  border-radius: var(--sp-radius-lg);
  background: var(--sp-card);
  border: 1px solid var(--sp-border);
  text-align: left;
  cursor: pointer;
  color: var(--sp-fg);
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 18px 20px;
  text-decoration: none;
  transition: background-color .12s;
  display: flex;
}

.sp-ui-card:hover {
  background: var(--sp-muted);
}

.sp-ui-card h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.sp-ui-card p {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-card-meta {
  color: var(--sp-muted-fg);
  font-size: 12px;
}

.sp-ui-form {
  flex-direction: column;
  gap: 20px;
  max-width: 720px;
  display: flex;
}

.sp-ui-form-content, .sp-ui-document-content {
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  display: grid;
}

.sp-ui-form.sp-ui-document {
  gap: 0;
  max-width: none;
}

.sp-ui-document-header {
  z-index: 1;
  padding: 16px var(--sp-page-gutter);
  background: var(--sp-bg);
  border-bottom: 1px solid var(--sp-border);
  flex: none;
  gap: 12px;
  min-height: 69px;
  position: sticky;
  top: 0;
}

.sp-ui-document-title {
  gap: 12px;
  min-width: 0;
}

.sp-ui-document-title h1 {
  color: inherit;
  font: 600 22px/1.3 var(--sp-font-sans);
  letter-spacing: -.02em;
  overflow-wrap: anywhere;
  margin: 0;
}

.sp-ui-document-header .sp-ui-document-title .sp-ui-document-back {
  min-width: var(--sp-button-height);
  max-width: var(--sp-button-height);
  width: var(--sp-button-height);
  height: var(--sp-button-height);
  flex: none;
  margin-inline-start: -8px;
  padding: 0;
}

.sp-ui-document-header .sp-ui-saved {
  color: var(--sp-muted-fg);
  background: none;
  border: none;
  margin: 0;
  padding: 0;
  container-type: normal;
}

.sp-ui-document-content {
  padding: 28px var(--sp-page-gutter);
  width: 100%;
  max-width: 1160px;
}

.sp-ui-document-content > .sp-ui-fields, .sp-ui-field-single {
  max-width: 720px;
}

.sp-ui-field-columns {
  grid-template-columns: minmax(0, 1fr) minmax(290px, 32%);
  align-items: start;
  gap: clamp(32px, 5cqi, 72px);
  display: grid;
}

.sp-ui-field-columns > .sp-ui-fields {
  gap: 24px;
}

.sp-ui-field-group {
  border: 0;
  border-inline-start: 1px solid var(--sp-border);
  min-width: 0;
  margin: 0;
  padding: 0;
  padding-inline-start: 28px;
}

.sp-ui-field-group .sp-ui-group-title {
  font: 600 15px/1.4 var(--sp-font-sans);
  color: var(--sp-fg);
  margin-bottom: 18px;
  padding: 0;
}

.sp-ui-document :is(label, legend, .sp-ui-group-title, .sp-ui-label) {
  text-transform: none;
  letter-spacing: normal;
}

.sp-ui-document label {
  font: 500 13px/1.5 var(--sp-font-sans);
}

.sp-ui-document .sp-ui-field .sp-ui-input [role="combobox"] {
  padding-inline: 12px;
}

.sp-ui-field .sp-ui-datetime-trigger {
  --wpds-color-background-interactive-neutral-strong: var(--sp-field);
  --wpds-dimension-size-lg: var(--sp-control-height);
  --wpds-border-radius-sm: var(--sp-radius-md);
  justify-content: flex-start;
  gap: 8px;
  width: 100%;
  min-width: 0;
  padding: 0 12px;
  font-weight: 400;
}

.sp-ui-datetime-popup {
  width: min(320px, 100vw - 24px);
  max-height: min(90dvh, var(--available-height, 90dvh));
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  padding: 16px;
  overflow: auto;
  box-shadow: 0 8px 24px #0000001f;
}

.sp-ui-calendar {
  --wpds-color-background-interactive-neutral-strong: var(--sp-primary);
  --wpds-color-background-interactive-neutral-strong-active: var(--sp-primary);
  --wpds-color-foreground-interactive-neutral-strong: var(--sp-primary-fg);
  --wpds-color-foreground-interactive-neutral-strong-active: var(--sp-primary-fg);
  justify-content: center;
  margin-bottom: 16px;
  display: grid;
}

.sp-ui-datetime-actions {
  justify-content: flex-end;
  gap: 8px;
  padding-top: 16px;
  display: flex;
}

@container (width <= 720px) {
  .sp-ui-field-columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .sp-ui-field-group {
    border-inline-start: none;
    border-top: 1px solid var(--sp-border);
    padding: 20px 0 0;
  }
}

.sp-ui-fields {
  flex-direction: column;
  gap: 18px;
  display: flex;
}

.sp-ui-field {
  --wpds-dimension-size-lg: var(--sp-control-height);
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  --wpds-border-radius-sm: var(--sp-radius-md);
  flex-direction: column;
  gap: 6px;
  display: flex;
}

.sp-ui-title-field {
  --wpds-dimension-size-lg: calc(var(--sp-control-height) + 10px);
}

.sp-ui-title-field input {
  font: 500 18px/1.3 var(--sp-font-sans);
  letter-spacing: -.02em;
}

.sp-ui-slug input {
  min-width: 0;
  font-family: var(--sp-font-mono);
  direction: ltr;
}

.sp-ui-slug .sp-ui-input:has([aria-invalid="true"]) {
  border-color: var(--sp-destructive-text);
}

.sp-ui-label {
  color: var(--sp-fg);
  font-size: 13px;
  font-weight: 500;
}

.sp-ui-help {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 12px;
}

.sp-ui-input, .sp-ui-textarea {
  width: 100%;
  min-width: 0;
}

.sp-ui-textarea textarea {
  min-height: 96px;
}

.sp-ui-textarea.is-mono textarea {
  font-family: var(--sp-font-mono);
  font-size: 13px;
}

.sp-ui-textarea:has([aria-invalid="true"]) {
  border-color: var(--sp-destructive-text);
}

.sp-ui-toggle-row {
  cursor: pointer;
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-fieldset {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-card);
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  margin: 0;
  padding: 16px;
  display: flex;
}

.sp-ui-fieldset-title {
  color: var(--sp-fg);
  padding: 0 6px;
  font-size: 13px;
  font-weight: 600;
}

.sp-ui-repeat-item {
  border-bottom: 1px solid var(--sp-border);
  flex-direction: column;
  gap: 12px;
  padding-bottom: 14px;
  display: flex;
}

.sp-ui-field-error {
  color: var(--sp-destructive-text);
  font-size: 12px;
}

.sp-ui-form-actions {
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-dialog {
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  min-width: 0;
  max-width: min(420px, 100vw - 32px);
}

.sp-ui-combobox {
  position: relative;
}

.sp-ui-combobox input {
  padding-inline-end: 36px;
}

.sp-ui-combobox-clear {
  inset-inline-end: 6px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.sp-ui-menu {
  background: var(--sp-popover);
}

.sp-ui-view-config {
  --wpds-dimension-padding-lg: 8px;
  background: none;
  min-width: 200px;
}

.sp-ui-view-config-title {
  color: var(--sp-muted-fg);
  padding: 2px 6px;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-perpage {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 2px 4px 6px;
  display: grid;
}

.sp-ui-view-config-pill {
  text-align: center;
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-sm);
  color: var(--sp-muted-fg);
  cursor: pointer;
  background: none;
  padding: 5px 6px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-pill:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-pill:has(:checked) {
  background: var(--sp-muted);
  border-color: var(--sp-input);
  color: var(--sp-fg);
}

.sp-ui-view-config-list {
  flex-direction: column;
  gap: 2px;
  max-height: 240px;
  display: flex;
  overflow-y: auto;
}

.sp-ui-view-config-item {
  border-radius: var(--sp-radius-sm);
  width: 100%;
  color: var(--sp-muted-fg);
  text-align: left;
  cursor: pointer;
  background: none;
  border: none;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;
  font-family: inherit;
  font-size: 13px;
  display: flex;
}

.sp-ui-view-config-item:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-item.is-active {
  color: var(--sp-fg);
  font-weight: 500;
}

.sp-ui-view-config-item.is-active:after {
  content: "\u2713";
  color: var(--sp-success-text);
  font-size: 12px;
}

.sp-ui-view-config-footer {
  border-top: 1px solid var(--sp-border);
  justify-content: flex-end;
  padding-top: 6px;
  display: flex;
}

.sp-ui-sr-only {
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  position: absolute;
  overflow: hidden;
}

@container (width <= 1050px) {
  .sp-ui-table :is(th, td):not(:first-child, :last-child) {
    padding-inline: 10px;
  }
}

@container (width <= 560px) {
  .sp-ui-auto-date {
    --sp-hidden-width: var(--sp-column-width);
  }

  .sp-ui-auto-date :is(th, td):nth-last-child(2) {
    display: none;
  }
}

@container (width <= 480px) {
  .sp-ui-document-header:has(.sp-ui-header-actions > :not(.sp-ui-saved) + *) {
    flex-wrap: wrap;
  }

  .sp-ui-document-header .sp-ui-header-actions:has( > :not(.sp-ui-saved) + *) {
    width: 100%;
  }

  .sp-ui-document-header .sp-ui-header-actions > :first-child:not(:only-child, .sp-ui-saved), .sp-ui-document-header .sp-ui-saved + :not(:last-child) {
    margin-inline-end: auto;
  }

  .sp-ui-document-header .sp-ui-saved {
    top: 100%;
    padding-top: 4px;
    position: absolute;
    inset-inline-end: var(--sp-admin-page-gutter, 16px);
  }

  .sp-ui-document-title h1 {
    font-size: 19px;
  }

  .sp-ui-document-header, .sp-ui-document-content, .sp-ui-header, .sp-ui-toolbar, .sp-ui-body, .sp-ui-tabs, .sp-ui-pagination {
    padding-inline: var(--sp-admin-page-gutter, 16px);
  }

  .sp-ui-table {
    --sp-title-width: 110px;
    --sp-column-width: 108px;
    --sp-selection-width: calc(var(--sp-admin-page-gutter, 16px) + 24px);
    --sp-action-width: calc(var(--sp-admin-page-gutter, 16px) + 40px);
  }

  .sp-ui-table :is(th, td):last-child {
    padding-inline: 8px var(--sp-admin-page-gutter, 16px);
  }

  .sp-ui-table :is(th, td):first-child {
    padding-inline-start: var(--sp-admin-page-gutter, 16px);
  }

  .sp-ui-table :is(th, td):not(:first-child, :last-child) {
    padding-inline: 8px;
  }

  .sp-ui-search {
    max-width: none;
  }

  .sp-ui-pagination, .sp-ui-form-actions {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sp-ui-btn, .sp-ui-card {
    transition: none;
  }
}

.sp-ui-people {
  width: 100%;
  min-width: 0;
  container: people / inline-size;
}

.sp-ui-people .sp-ui-table th:first-child {
  width: 40%;
}

.sp-ui-person {
  align-items: center;
  gap: 12px;
  display: flex;
}

.sp-ui-person-avatar {
  width: 36px;
  height: 36px;
  color: var(--sp-muted-fg);
  background: var(--sp-muted);
  border-radius: 50%;
  flex: none;
  place-items: center;
  font-weight: 500;
  display: grid;
  position: relative;
  overflow: hidden;
}

.sp-ui-person-avatar img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.sp-ui-people .sp-ui-badge {
  white-space: normal;
}

@container people (width <= 740px) {
  .sp-ui-people .sp-ui-toolbar, .sp-ui-people .sp-ui-pagination {
    padding-inline: 12px;
  }

  .sp-ui-people .sp-ui-table thead {
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    position: absolute;
    overflow: hidden;
  }

  .sp-ui-people .sp-ui-table tbody {
    display: block;
  }

  .sp-ui-people .sp-ui-table tr {
    border-bottom: 1px solid var(--sp-border);
    grid-template-columns: minmax(0, 1fr) minmax(0, auto);
    align-items: center;
    gap: 10px;
    padding: 14px 12px;
    display: grid;
  }

  .sp-ui-people .sp-ui-table td {
    border: 0;
    padding: 0;
  }

  .sp-ui-people .sp-ui-table td:first-child {
    grid-column: 1 / -1;
  }

  .sp-ui-people .sp-ui-table td:nth-child(4) {
    text-align: start;
    grid-column: 1 / -1;
  }

  .sp-ui-people .sp-ui-table td:empty {
    display: none;
  }
}

.sp-ui-row-title-cell {
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
  display: inline-flex;
}

.sp-ui-row-external-link {
  border-radius: var(--sp-radius-sm);
  width: 24px;
  height: 24px;
  color: var(--sp-muted-fg);
  flex: none;
  justify-content: center;
  align-items: center;
  text-decoration: none;
  transition: color .12s, background-color .12s;
  display: inline-flex;
}

.sp-ui-row-external-link:hover, .sp-ui-row-external-link:focus-visible {
  color: var(--sp-fg);
  background: var(--sp-muted);
}

.sp-ui-row-external-link:focus-visible {
  outline: 2px solid var(--sp-ring);
  outline-offset: 1px;
}

.sp-ui-uid-row {
  align-items: center;
  gap: 8px;
  min-width: 0;
  display: flex;
}

.sp-ui-uid-value {
  overflow-wrap: anywhere;
  user-select: all;
}

.sp-ui-order-detail {
  flex-direction: column;
  gap: 24px;
  max-width: 960px;
  display: flex;
}

.sp-ui-order-summary {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-card);
  flex-wrap: wrap;
  gap: 16px 28px;
  padding: 16px 20px;
  display: flex;
}

.sp-ui-order-meta {
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  min-width: 110px;
  display: flex;
}

.sp-ui-order-meta-label {
  color: var(--sp-muted-fg);
  font-size: 12px;
}

.sp-ui-order-section {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-bg);
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  display: flex;
}

.sp-ui-order-section-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.sp-ui-order-table-wrap {
  overflow-x: auto;
}

.sp-ui-order-items-table {
  border-collapse: collapse;
  width: 100%;
  font-size: 14px;
}

.sp-ui-order-items-table th, .sp-ui-order-items-table td {
  border-bottom: 1px solid var(--sp-border);
  text-align: start;
  vertical-align: top;
  padding: 10px 8px;
}

.sp-ui-order-items-table th {
  color: var(--sp-muted-fg);
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-order-items-table .sp-ui-order-num {
  text-align: end;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.sp-ui-order-item-name {
  font-weight: 500;
}

.sp-ui-order-totals {
  flex-direction: column;
  gap: 6px;
  min-width: 240px;
  max-width: 100%;
  margin: 4px 0 0 auto;
  display: flex;
}

.sp-ui-order-total-row {
  justify-content: space-between;
  gap: 24px;
  font-size: 14px;
  display: flex;
}

.sp-ui-order-total-row dt {
  color: var(--sp-muted-fg);
}

.sp-ui-order-total-row dd {
  font-variant-numeric: tabular-nums;
  margin: 0;
}

.sp-ui-order-total-grand {
  border-top: 1px solid var(--sp-border);
  margin-top: 4px;
  padding-top: 8px;
  font-weight: 600;
}

.sp-ui-order-total-grand dt {
  color: var(--sp-fg);
}

.sp-ui-order-addresses {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-order-address {
  flex-direction: column;
  gap: 2px;
  font-style: normal;
  line-height: 1.5;
  display: flex;
}

.sp-ui-order-address-name {
  font-weight: 500;
}

.sp-ui-order-contact {
  margin-top: 4px;
}

.sp-ui-order-contact a {
  color: inherit;
  text-underline-offset: 2px;
  text-decoration: underline;
}

.sp-ui-order-muted {
  color: var(--sp-muted-fg);
  margin: 0;
}

.sp-ui-order-refunds {
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
}

.sp-ui-order-refund-row {
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  display: flex;
}

@container (width <= 640px) {
  .sp-ui-order-addresses {
    grid-template-columns: minmax(0, 1fr);
  }

  .sp-ui-order-totals {
    width: 100%;
    min-width: 0;
  }
}

.sp-ui-content {
  color: var(--sp-fg);
  font: 400 13px/1.45 var(--sp-font-sans);
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  display: flex;
}

.sp-ui-content :is(ul, h2, p, fieldset) {
  margin: 0;
}

.sp-ui-content :is(label, legend) {
  font: 500 13px/1.4 var(--sp-font-sans);
  text-transform: none;
  letter-spacing: normal;
}

.sp-ui-content-locked {
  border-radius: var(--sp-radius);
  background: var(--sp-card);
  color: var(--sp-muted-fg);
  padding: 10px 12px;
}

.sp-ui-content-locked:empty {
  display: none;
}

.sp-ui-content-outline {
  flex-direction: column;
  gap: 1px;
  padding: 0;
  list-style: none;
  display: flex;
  margin-inline: -8px !important;
}

.sp-ui-content-outline li {
  margin: 0;
}

.sp-ui-content-outline button {
  width: 100%;
  min-height: 34px;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 6px;
  grid-template-columns: minmax(0, 1fr) auto;
  align-content: center;
  gap: 1px 8px;
  padding: 7px 8px;
  display: grid;
}

.sp-ui-content-outline button:hover {
  background: var(--sp-muted);
}

.sp-ui-content-outline :is(span, small), .sp-ui-content-head h2 {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.sp-ui-content-outline span {
  font-weight: 500;
}

.sp-ui-content-outline small {
  color: var(--sp-muted-fg);
  grid-column: 1;
  font-size: 12px;
}

.sp-ui-content-head {
  align-items: center;
  gap: 2px;
  margin-inline: -8px;
  display: flex;
}

.sp-ui-content .sp-ui-content-head h2 {
  min-width: 0;
  font: 500 14px/1.4 var(--sp-font-sans);
  color: var(--sp-fg);
  flex: 1;
  margin: 0;
}

.sp-ui-content .sp-ui-btn-ghost {
  width: 28px;
  min-width: 28px;
  height: 28px;
  padding: 0;
}

.sp-ui-content-fields, .sp-ui-content-line, .sp-ui-content-list {
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  display: flex;
}

.sp-ui-content > .sp-ui-content-fields {
  gap: 18px;
}

.sp-ui-content-list {
  border: 0;
  align-items: stretch;
  padding: 0;
}

.sp-ui-content-list > button {
  align-self: start;
}

.sp-ui-content-shared {
  --shared: light-dark(var(--wp-block-synced-color, #7a00df), #c79bff);
  border-radius: var(--sp-radius);
  background: color-mix(in srgb, var(--shared) 6%, transparent);
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  padding: 12px;
  display: flex;
}

.sp-ui-content-shared-head {
  grid-template-columns: 20px minmax(0, 1fr) auto;
  column-gap: 6px;
  display: grid;
}

.sp-ui-content .sp-ui-content-shared .sp-ui-content-shared-head h3 {
  text-transform: none;
  font: 500 13px/20px var(--sp-font-sans);
  color: var(--shared);
  margin: 0;
}

.sp-ui-content-shared-head > :is(p, details) {
  color: var(--sp-muted-fg);
  grid-column: 2 / -1;
  font-size: 12px;
}

.sp-ui-content-shared-head summary {
  cursor: pointer;
}

.sp-ui-content-shared-head ul {
  max-height: 160px;
  padding: 4px 0 0;
  list-style: none;
  overflow: auto;
}

.sp-ui-content .sp-ui-content-shared-head > svg, .sp-ui-content .sp-ui-content-outline svg {
  color: light-dark(var(--wp-block-synced-color, #7a00df), #c79bff);
}

.sp-ui-content-outline i {
  grid-area: 1 / 2;
  display: grid;
}

.sp-ui-content-label, .sp-ui-content-list > legend {
  font: 500 13px/1.4 var(--sp-font-sans);
  margin-bottom: 6px;
  padding: 0;
  display: block;
}

.sp-ui-content-item {
  border-radius: var(--sp-radius);
  background: var(--sp-card);
  flex-direction: column;
  gap: 6px;
  padding: 6px 10px 10px;
  display: flex;
}

.sp-ui-content-item[data-active] {
  box-shadow: inset 0 0 0 1px var(--sp-ring);
}

.sp-ui-content-item-head {
  align-items: center;
  margin-inline-end: -4px;
  display: flex;
}

.sp-ui-content-item-head > span {
  color: var(--sp-muted-fg);
  font-variant-numeric: tabular-nums;
  flex: 1;
  font-size: 12px;
}

.sp-ui-content-media {
  gap: 8px;
  display: grid;
}

.sp-ui-content-thumb {
  object-fit: contain;
  border-radius: var(--sp-radius);
  background: var(--sp-muted);
  width: 100%;
  height: 120px;
  display: block;
}

.sp-ui-content textarea {
  field-sizing: content;
  resize: none;
  min-height: 0;
}

.sp-ui-content-sentence > :has( > .sp-ui-content-parts) {
  height: auto;
}

.sp-ui-content-parts {
  flex-wrap: wrap;
  gap: 2px;
  width: 100%;
  padding: 5px;
  display: flex;
}

.sp-ui-content-parts textarea {
  background: var(--sp-muted);
  min-width: 1.5em;
  max-width: 100%;
  color: inherit;
  font: inherit;
  box-shadow: none;
  border: 0;
  border-radius: 5px;
  margin: 0;
  padding: 3px 5px;
}

.sp-ui-content-parts textarea:hover {
  background: var(--sp-muted-hover);
}

.sp-ui-content :is(.sp-ui-content-outline button, .sp-ui-content-parts textarea):focus-visible, .sp-ui-content-parts textarea[data-active] {
  outline: 2px solid var(--sp-ring);
  outline-offset: 0;
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='85494075e4']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","85494075e4"),e.appendChild(document.createTextNode(`html:has( > body.spacepress-admin) {
  color-scheme: light dark;
  background: var(--sp-bg);
  color: var(--sp-fg);
  font-family: var(--sp-font-sans);
}

html:has( > body.spacepress-admin).sp-admin-theme-dark {
  color-scheme: dark;
}

html:has( > body.spacepress-admin).sp-admin-theme-light {
  color-scheme: light;
}

html:has( > body.spacepress-admin), html:has( > body.spacepress-admin) [data-wpds-corner-radius] {
  --wp-components-color-accent: var(--sp-fg) !important;
  --wp-components-color-accent-darker-10: var(--sp-fg) !important;
  --wp-components-color-accent-darker-20: var(--sp-fg) !important;
  --wp-components-color-accent-inverted: var(--sp-bg) !important;
}

body.spacepress-admin .editor-header, body.spacepress-admin .interface-interface-skeleton__sidebar, body.spacepress-admin .interface-interface-skeleton__secondary-sidebar, body.spacepress-admin .interface-interface-skeleton__footer, body.spacepress-admin .interface-complementary-area, body.spacepress-admin .interface-complementary-area-header, body.spacepress-admin .block-editor-tabbed-sidebar, body.spacepress-admin .block-editor-tabbed-sidebar__close-button, body.spacepress-admin .block-editor-inserter__search, body.spacepress-admin .block-editor-block-inspector__no-blocks, body.spacepress-admin .components-panel, body.spacepress-admin .editor-post-publish-panel, body.spacepress-admin .editor-post-publish-panel__header {
  background: var(--sp-bg);
  border-color: var(--sp-border);
  color: var(--sp-fg);
}

body.spacepress-admin .interface-interface-skeleton__header {
  box-shadow: 0 1px var(--sp-border);
}

body.spacepress-admin .editor-header {
  height: 56px;
}

body.spacepress-admin .components-button.block-editor-block-types-list__item {
  color: var(--sp-fg);
  --wp-admin-theme-color: var(--sp-fg);
}

body.spacepress-admin .block-editor-block-types-list__item-icon {
  color: inherit;
}

body.spacepress-admin .block-library-utils__media-control .block-library-utils__media-control__replace-flow button.components-button {
  color: var(--sp-fg);
}

body.spacepress-admin .block-editor-list-view-leaf.is-selected:not(.is-synced) td {
  background: var(--sp-fg);
}

body.spacepress-admin .block-editor-list-view-leaf.is-selected:not(.is-synced) .block-editor-list-view-block-contents, body.spacepress-admin .block-editor-list-view-leaf.is-selected:not(.is-synced) .components-button.has-icon {
  color: var(--sp-bg);
}

body.spacepress-admin .block-editor-inserter__panel-title, body.spacepress-admin .block-editor-inserter__panel-title button, body.spacepress-admin .block-editor-inserter__patterns-filter-help {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .editor-document-tools .editor-document-tools__left .components-button.has-icon.is-pressed {
  background: var(--sp-fg);
  color: var(--sp-bg);
}

body.spacepress-admin .editor-document-bar, body.spacepress-admin .editor-document-bar .components-button {
  border-radius: var(--sp-button-radius);
}

body.spacepress-admin .editor-document-bar {
  background: var(--sp-card);
  color: var(--sp-fg);
}

body.spacepress-admin .spacepress-admin-layout.is-embedded .editor-document-bar:not(:hover) {
  background: none;
}

body.spacepress-admin .editor-document-bar__title, body.spacepress-admin .editor-document-bar__title h1, body.spacepress-admin .editor-sidebar__panel-tabs [role="tab"] {
  color: var(--sp-fg);
  font: var(--wpds-typography-font-weight-emphasis) 13px/1.4 var(--sp-font-sans);
}

body.spacepress-admin .editor-document-bar__post-type-label, body.spacepress-admin .editor-post-content-information, body.spacepress-admin .editor-post-saved-state, body.spacepress-admin .block-editor-block-inspector .components-base-control__help, body.spacepress-admin .editor-post-card-panel .editor-post-card-panel__description {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-panel__body, body.spacepress-admin .block-editor-tabbed-sidebar__tablist-and-close-button, body.spacepress-admin .interface-complementary-area hr {
  border-color: var(--sp-border);
}

body.spacepress-admin .components-panel__body-toggle.components-button, body.spacepress-admin .components-panel__body-toggle.components-button .components-panel__arrow, body.spacepress-admin .interface-complementary-area :is(h2, h3), body.spacepress-admin .block-editor-block-card {
  color: var(--sp-fg);
}

body.spacepress-admin .editor-header .components-button.has-icon, body.spacepress-admin .components-popover .components-menu-item__button {
  border-radius: var(--sp-radius-md);
}

body.spacepress-admin .editor-document-bar:hover, body.spacepress-admin .editor-document-bar .components-button:hover, body.spacepress-admin .components-panel__body > .components-panel__body-title:hover {
  background: var(--sp-muted-hover);
}

body.spacepress-admin :is(.sp-inline-link, .block-editor-link-control) .components-base-control__label {
  color: var(--sp-fg);
  font: 500 13px/1.4 var(--sp-font-sans);
  text-transform: none;
}

body.spacepress-admin .sp-inline-link input.components-text-control__input, body.spacepress-admin .block-editor-link-control input.components-input-control__input, body.spacepress-admin .block-editor-link-control .block-editor-url-input input {
  font: 400 13px/1.4 var(--sp-font-sans);
}

body.spacepress-admin .components-button:is(.is-primary, .is-secondary):not(.has-icon, .is-small, .is-pressed) {
  border-radius: var(--sp-button-radius);
  height: var(--sp-button-height);
  padding-inline: 16px;
  font-size: 13px;
}

body.spacepress-admin .components-button:is(.is-primary, .is-secondary):not(.has-icon, .is-small, .is-pressed).is-compact {
  height: var(--sp-button-compact-height);
  padding-inline: 12px;
}

body.spacepress-admin .components-button.is-primary:not(.is-pressed) {
  --wp-components-color-accent: var(--sp-primary);
  --wp-components-color-accent-darker-10: var(--sp-primary-hover);
  --wp-components-color-accent-darker-20: var(--sp-primary-hover);
  --wp-components-color-accent-inverted: var(--sp-primary-fg);
}

body.spacepress-admin .components-button.is-primary:not(.is-pressed).is-destructive {
  --wp-components-color-accent: var(--sp-destructive);
  --wp-components-color-accent-darker-10: var(--wpds-color-background-interactive-error-strong-active);
  --wp-components-color-accent-darker-20: var(--wpds-color-background-interactive-error-strong-active);
  --wp-components-color-accent-inverted: var(--sp-destructive-fg);
}

body.spacepress-admin .components-button.is-primary:not(.is-pressed):is(:disabled, [aria-disabled="true"]):not(.is-busy) {
  background: var(--sp-muted);
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-button.is-secondary:not(.is-destructive, .is-pressed, .is-busy, .has-icon) {
  background: var(--sp-muted);
  color: var(--sp-fg);
  border-color: #0000;
}

body.spacepress-admin .components-button.is-secondary:not(.is-destructive, .is-pressed, .is-busy, .has-icon):not(:disabled, [aria-disabled="true"]):hover {
  background: var(--sp-muted-hover);
}

body.spacepress-admin .components-button.is-secondary:not(.is-destructive, .is-pressed, .is-busy, .has-icon):is(:disabled, [aria-disabled="true"]) {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-button.is-destructive:not(.is-primary) {
  --wp-components-color-accent: var(--sp-destructive-text);
  --wp-components-color-accent-darker-10: var(--sp-destructive-text);
  --wp-components-color-accent-darker-20: var(--sp-destructive-text);
}

body.spacepress-admin .components-menu-group__label, body.spacepress-admin .components-menu-item__info {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-menu-group + .components-menu-group {
  border-color: var(--sp-border);
}

body.spacepress-admin .components-popover__content, body.spacepress-admin .components-modal__frame, body.spacepress-admin .components-modal__header, body.spacepress-admin .block-editor-block-contextual-toolbar {
  background: var(--sp-popover);
  color: var(--sp-fg);
  border-color: var(--sp-border);
}

body.spacepress-admin .components-popover:not(.block-editor-block-list__block-popover, .is-expanded) .components-popover__content, body.spacepress-admin .components-modal__frame {
  border-radius: var(--sp-radius);
  box-shadow: 0 0 0 1px var(--sp-border), var(--shadow-lg, 0 8px 32px #0002);
}

body.spacepress-admin .block-editor-block-contextual-toolbar {
  border-radius: var(--sp-radius);
}

@media (width <= 600px) {
  body.spacepress-admin .editor-header {
    gap: 4px;
    padding-inline: 4px;
    display: flex;
    overflow-x: auto;
  }

  body.spacepress-admin .editor-header__toolbar, body.spacepress-admin .editor-header__settings, body.spacepress-admin .editor-header__back-button {
    flex-shrink: 0;
    margin: 0;
  }

  body.spacepress-admin .editor-header__settings {
    margin-inline-start: auto;
  }

  body.spacepress-admin .editor-header .spacepress-page-navigation {
    padding-inline: 0;
  }

  body.spacepress-admin .editor-header .editor-document-tools, body.spacepress-admin .editor-header .spacepress-admin-site-icon-link {
    margin: 0;
  }

  body.spacepress-admin .editor-header__settings, body.spacepress-admin .editor-document-tools__left {
    gap: 2px;
  }

  body.spacepress-admin .editor-header .components-button.is-primary:not(.has-icon):not(.is-pressed) {
    padding-inline: 10px;
  }
}

@media (width <= 360px) {
  body.spacepress-admin .editor-header {
    gap: 2px;
    padding-inline: 0;
  }

  body.spacepress-admin .editor-header__settings {
    padding: 0;
  }

  body.spacepress-admin .editor-header__post-preview-button.components-button {
    padding-inline: 3px;
  }

  body.spacepress-admin .editor-header .components-button.is-primary:not(.has-icon):not(.is-pressed) {
    padding-inline: 7px;
  }
}

body.spacepress-admin .spacepress-editor-navigation {
  display: flex;
}

body.spacepress-admin .spacepress-editor-navigation:dir(rtl) svg {
  transform: scaleX(-1);
}

@media (width <= 600px) {
  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-document-bar, body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-header__settings > a.has-icon[target="_blank"] {
    display: none;
  }

  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-header__settings {
    padding: 0;
  }

  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-header__settings, body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-document-tools__left {
    gap: clamp(0px, 5vw - 16px, 10px);
  }

  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) {
    padding-inline: clamp(0px, 10vw - 34px, 12px);
  }
}

@media (width <= 360px) {
  body.spacepress-admin .editor-header__settings:has(.editor-header__post-preview-button) > a.has-icon[target="_blank"] {
    display: none;
  }
}
`)),document.head.appendChild(e)}var hv=l(Te(),1),xG="core",U2=!1;async function W2(){if(!U2){U2=!0;try{await(0,hv.resolveSelect)(xG).getPostTypes({per_page:-1})}catch{U2=!1}}}function Uce(){try{let t=(0,hv.select)(xG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Wce=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function $ce(e,t){let n=t.filter(o=>o.slug!=="product");return Wce.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Gce(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function qce(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Gce(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function $2(e,t){try{let n=Uce(),o=e.flatMap(i=>$ce(i.path,n));return{menuItems:qce(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}go();var G2=l(Ne(),1);ta();var yG=l(Te(),1),wG=l(yt(),1);import{useEntityValidity as Yce}from"@spacepress-admin/admin-toolkit";function bv(){let{isEntityValid:e,documentChanges:t}=Yce(),n=(0,yG.useSelect)(i=>i(wG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function q2(){let{isDirty:e}=bv();return(0,G2.useEffect)(()=>{H$(e)},[e]),(0,G2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Ep=l(V(),1);import{unlock as Kce}from"@spacepress-admin/admin-toolkit";import{privateApis as Xce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
  z-index: 999999;
  pointer-events: none;
  background-color: #0000;
  height: 3px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
}

.navigation-progress-bar__fill {
  background: var(--wpds-color-background-interactive-brand-strong);
  height: 100%;
  box-shadow: 0 0 10px var(--wpds-color-background-interactive-brand-strong);
  will-change: transform;
  transition: transform .2s ease-out;
}
`)),document.head.appendChild(e)}var Y2=l(T(),1),{useRouterState:Zce}=Kce(Xce),Jce=150;function K2(){let{isLoading:e,isTransitioning:t}=Zce({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Ep.useState)(0),[r,i]=(0,Ep.useState)(!1);return(0,Ep.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},Jce);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Ep.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,Y2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,Y2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}ta();Gt();cl();var tT=l(yt(),1),Oc=l(Te(),1),NG=l(Ra(),1),jr=l(Pe(),1);Ge();var MG=l(fo(),1),os=l(V(),1);import{errorMessage as nde,getNoticeFromSettledResults as ode,saveDirtyEntitiesSettled as rde,useBlocker as ide,useRouter as sde}from"@spacepress-admin/admin-toolkit";ns();var zr=l(T(),1),ade={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function nT(){let e=sde(),t=(0,Oc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=bv(),{clearEntityRecordEdits:s}=(0,Oc.useDispatch)(tT.store),{createErrorNotice:a}=(0,Oc.useDispatch)(MG.store),d=(0,Oc.useSelect)(P=>i.some(I=>P(tT.store).isSavingEntityRecord(I.kind,I.name,I.key)),[i]),[c,p]=(0,os.useState)(!1),f=(0,os.useRef)(!1),m=(0,os.useRef)(!1),g=(0,os.useRef)(i),h=(0,os.useRef)(o);h.current=o;let w=(0,os.useRef)(!1);w.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=ide({shouldBlockFn:({current:P,next:I})=>h.current&&P.pathname!==I.pathname&&!(w.current&&RG(P.pathname,I.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,os.useEffect)(()=>e.subscribe("onResolved",({toLocation:P})=>{if(kG(P.pathname)||EG(),!!m.current){for(let I of g.current)I.key!==void 0&&s(I.kind,I.name,I.key);m.current=!1,g.current=[]}}),[s,e]);let y=n?(0,jr.__)("Save changes before leaving?","spacepress-admin"):(0,jr.__)("Fix errors before leaving?","spacepress-admin"),R=n?(0,jr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,jr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,jr.__)("Discard changes","spacepress-admin"),k=n?eT()?(0,jr.__)("Save Version","spacepress-admin"):(0,jr.__)("Save changes","spacepress-admin"):(0,jr.__)("Continue editing","spacepress-admin"),S=P=>void a(P,{...ade,icon:(0,zr.jsx)(pt,{icon:iC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,zr.jsx)(Xs.Root,{open:!0,title:y,onOpenChange:P=>{P||C()},children:(0,zr.jsxs)(Xs.Popup,{children:[(0,zr.jsxs)(Xs.Header,{children:[(0,zr.jsx)(Xs.Heading,{}),(0,zr.jsx)(Xs.CloseIcon,{})]}),(0,zr.jsx)("p",{children:R}),(0,zr.jsxs)(Xs.Footer,{children:[(0,zr.jsx)(Xn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,NG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,zr.jsx)(Xn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,jr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,p(!0),m.current=!1,g.current=[];try{let P=eT();if(P){await P()&&x.proceed();return}let I=await rde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&I.push(...await Promise.allSettled([r.save()])),I.every(_=>_.status==="fulfilled")){x.proceed();return}let M=ode({results:I,messages:{error:(0,jr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});M.kind==="error"&&S(M.message)}catch(P){S(nde(P,(0,jr.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,p(!1)}}},children:k})]})]})}):null}var Je=l(T(),1),Vfe=(0,en.lazy)(()=>import("@spacepress-admin/ai-agent")),Bfe=(0,en.lazy)(()=>Promise.resolve().then(()=>(wJ(),yJ))),{Outlet:jP,useLoaderData:RJ}=Mfe(Dfe),Hfe=.2,lu=(0,en.createContext)("");function Ffe(e){let t=(0,en.useRef)(!1),n=zP({select:m=>m.location.pathname}),o=RJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=Ofe(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,_i.useSelect)(m=>({labels:!a&&i?m(_J.store).getPostType(i)?.labels:void 0,menuItems:m(Le).getMenuItems()}),[a,i]),{fullTitle:p,leafTitle:f}=(0,en.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=cv(n,c);if(m){let w=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:vJ(m,w,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:vJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,en.useLayoutEffect)(()=>{p&&(document.title=p)},[p]),(0,en.useEffect)(()=>{f&&B$(f)},[f]),(0,en.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&Lfe(f,"assertive")},[f])}function jfe(){let e=(0,_i.useSelect)(b=>b(Le).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Ife(),n=(0,o0.useViewportMatch)("medium","<"),[o,r]=(0,en.useState)(!1),i=(0,_s.__unstableUseNavigateRegions)(),s=(0,o0.useReducedMotion)(),a=zP({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=zP({select:b=>b.location.pathname});Ffe(a),hG(),bG();let{createErrorNotice:c}=(0,_i.useDispatch)(r0.store);function p(b){c((0,au.sprintf)((0,au.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=RJ({from:a})??{};(0,en.useEffect)(()=>{r(!1)},[d,n]);let m=ai(),g=f?.isPreview&&n&&!m;(0,en.useEffect)(()=>{V$(d)},[d]),(0,en.useEffect)(()=>{if(!e)return;let b=!0,x;return W2(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(x=y,(0,_i.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>$2((0,_i.select)(Le).getRoutes(),(0,_i.select)(Le).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,_i.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Je.jsx)(at,{variant:"minimal",tone:"neutral",icon:PC,onClick:()=>r(!0),label:(0,au.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:Hfe,ease:"easeOut"};return(0,Je.jsx)(_s.SlotFillProvider,{children:(0,Je.jsxs)(Afe,{children:[(0,Je.jsxs)(n0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Je.jsx)(K2,{}),(0,Je.jsxs)(n0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Je.jsx)(Nfe.SidebarToggleFill,{children:h}),(0,Je.jsx)(q2,{}),(0,Je.jsx)(nT,{}),(0,Je.jsx)(SJ.CommandMenu,{}),(0,Je.jsx)(r0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Je.jsx)("div",{...i,ref:i.ref,className:ee("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Je.jsx)(_s.__unstableAnimatePresence,{children:n&&o&&(0,Je.jsx)(_s.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Je.jsx)(_s.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Je.jsx)(_s.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Je.jsx)(F2,{})})}),!n&&!m&&(0,Je.jsx)(Pfe,{ariaLabel:(0,au.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Je.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Je.jsx)(F2,{})})}),(0,Je.jsx)(lu.Provider,{value:"base",children:(0,Je.jsx)(jP,{})}),(0,Je.jsx)(lu.Provider,{value:"stage",children:(0,Je.jsx)(jP,{})}),(0,Je.jsx)(lu.Provider,{value:"inspector",children:(0,Je.jsx)(jP,{})}),f&&(0,Je.jsx)(n0.ThemeProvider,{color:t.app,children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Je.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Je.jsx)("div",{className:ee("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Je.jsx)(na,{children:(0,Je.jsx)(en.Suspense,{fallback:null,children:(0,Je.jsx)(Bfe,{currentRouteId:a})})})})]})})]})})]})]}),(0,Je.jsx)(kJ.PluginArea,{onError:p}),e&&(0,Je.jsx)(na,{children:(0,Je.jsx)(en.Suspense,{fallback:null,children:(0,Je.jsx)(Vfe,{})})})]})})}var UP=jfe;LP();FP();function CJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}vp();ta();zm();var hr=l(T(),1),{createRootRoute:Gfe,createRoute:EJ,createRouter:qfe,createLazyRoute:Yfe,createBrowserHistory:MJ,useLoaderData:Kfe,parseHref:AJ}=$fe(zfe),cu=e=>import(e);function qP({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Wfe();return(0,hr.jsx)(IJ.ThemeProvider,{color:n.app,children:(0,hr.jsx)("div",{className:ee("spacepress-admin-layout__surface",t),children:(0,hr.jsx)(na,{children:e})})})}function Xfe(){let e=(0,YP.useContext)(lu);if(!e)return(0,hr.jsx)(UP,{});if(e==="stage")return(0,hr.jsx)(qP,{wrapperClassname:"is-stage",children:(0,hr.jsx)(Ufe,{children:(0,hr.jsx)(jg,{children:(0,hr.jsx)("h1",{children:(0,NJ.__)("Route not found","spacepress-admin")})})})})}var WP=Gfe({component:UP,loader:async()=>{await Promise.all([(0,$P.resolveSelect)(GP.store).getEntityRecord("root","__unstableBase"),(0,$P.resolveSelect)(GP.store).getCurrentUser()])}});function TJ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=zg(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function Zfe(e,t){return function(){let{inspector:o}=Kfe({from:e})??{};switch((0,YP.useContext)(lu)){case"inspector":return t.inspector&&o?(0,hr.jsx)(qP,{wrapperClassname:"is-inspector",children:(0,hr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,hr.jsx)(qP,{wrapperClassname:"is-stage",children:(0,hr.jsx)(t.stage,{})}):null}return null}}var PJ=({search:e})=>({search:e});function Jfe(e,t,n){return n?e.lazy(()=>cu(n).then(o=>Yfe(t)({component:Zfe(t,o)}))):e}var Qfe=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?EJ({getParentRoute:()=>WP,loaderDeps:PJ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await cu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await cu(o);if(s)return TJ({...n,...s})(i)}}):EJ({getParentRoute:()=>WP,loaderDeps:PJ,path:n.path,loader:TJ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return Jfe(r,n.path,n.content_module)});return WP.addChildren(t)};function OJ(e){let t=fl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),wp(n)}function eme(e){return MJ({parseLocation:()=>{let t=new URL(window.location.href),n=A2(E2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return AJ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of C2())o.set(r,i);return OJ(`${window.location.pathname}?${o}`)}})}function tme(){let e=ai();return MJ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=A2(e?E2(t):t);return AJ(n,window.history.state)},createHref:e?D$:OJ})}function nme(e){if(!fl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,av(i),s),e.replace=(r,i,s)=>o(r,av(i),s),e}var LJ=(e=[])=>{let t=Qfe(e),{mountPath:n}=Tc(),o=CJ(window.location.pathname,n)==="browser"?tme():eme(n),r=nme(o);return qfe({context:{returnPath:fl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Xfe,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};vp();ta();zm();go();var DJ=l(Te(),1);go();var BJ=l(T(),1);function VJ(){let t=(0,DJ.useSelect)(r=>r(Le).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,BJ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
  border-color: var(--wpds-color-stroke-interactive-neutral);
}

.components-button.is-tertiary.is-tertiary {
  color: var(--wpds-color-foreground-interactive-neutral);
  background: none;
}

.components-button.is-tertiary.is-tertiary:hover, .components-button.is-tertiary.is-tertiary:active:not(:disabled, [aria-disabled="true"]), .components-button.is-tertiary.is-tertiary:focus {
  background: var(--wpds-color-background-interactive-neutral-weak);
  color: var(--wpds-color-foreground-interactive-neutral-active);
}

.components-button.is-tertiary.is-tertiary:disabled, .components-button.is-tertiary.is-tertiary[aria-disabled="true"] {
  background: var(--wpds-color-background-interactive-neutral-weak-disabled);
  color: var(--wpds-color-foreground-interactive-neutral-disabled);
}

.dataforms-layouts-regular__field {
  min-height: 0;
}

.components-base-control__label.components-base-control__label, .components-input-control__label.components-input-control__label {
  color: var(--wpds-color-foreground-content-neutral);
}

.components-search-control.components-search-control .components-input-control__backdrop.components-input-control__backdrop {
  border-color: var(--wpds-color-stroke-interactive-neutral);
}

.components-search-control.components-search-control .components-input-control__backdrop.components-input-control__backdrop:disabled {
  border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
}

.dataforms-layouts-card__field-header.dataforms-layouts-card__field-header, .woopayments-settings-card__header.woopayments-settings-card__header {
  padding-block: var(--wpds-dimension-padding-2xl);
}

.woopayments-settings-card__control.woopayments-settings-card__control {
  padding-block-start: 0;
  padding-block-end: var(--wpds-dimension-padding-2xl);
}

.dataforms-layouts-card__field-header > div {
  height: auto !important;
}

.components-editor-notices__snackbar {
  padding-left: 16px;
  padding-right: 16px;
  position: fixed;
  bottom: 16px;
  right: 0;
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='c6beaef58a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6beaef58a"),e.appendChild(document.createTextNode(`:root {
  --wp-ui-autocomplete-z-index: 1000000;
  --wp-ui-combobox-z-index: 1000000;
  --wp-ui-dialog-z-index: 100000;
  --wp-ui-select-z-index: 1000000;
  --wp-ui-tree-select-z-index: 1000000;
  --wp-ui-tooltip-z-index: 1000000;
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='1286b1cad3']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1286b1cad3"),e.appendChild(document.createTextNode(`.spacepress-admin-page[class*="woocommerceAnalyticsDashboard"] {
  --wpds-border-radius-large: var(--wpds-border-radius-lg);
  --wpds-border-radius-small: var(--wpds-border-radius-sm);
  --wpds-border-radius-medium: var(--wpds-border-radius-md);
  --wpds-font-size-small: var(--wpds-typography-font-size-sm);
  --wpds-font-size-medium: var(--wpds-typography-font-size-md);
  --wpds-font-size-large: var(--wpds-typography-font-size-lg);
  --wpds-font-line-height-x-small: var(--wpds-typography-line-height-xs);
  --wpds-font-line-height-small: var(--wpds-typography-line-height-sm);
  --wpds-font-line-height-x-large: var(--wpds-typography-line-height-xl);
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='c968f46dc9']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c968f46dc9"),e.appendChild(document.createTextNode(`.spacepress-admin-layout__surface .admin-ui-page .jetpack-logo {
  display: none;
}

.spacepress-admin-layout__surface .admin-ui-page {
  background: var(--wpds-color-background-surface-neutral);
  margin: 0;
}

.spacepress-admin-layout__surface .admin-ui-page__header {
  background: var(--wpds-color-background-surface-neutral);
  z-index: 2;
  border-bottom: none;
  flex-shrink: 0;
  padding: 8px 20px;
  transition: padding .1s ease-out;
}

.spacepress-admin-layout__surface .admin-ui-page__header.has-tabs {
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  padding-block-end: 0;
}

.spacepress-admin-layout__surface .admin-ui-page__content {
  background: var(--wpds-color-background-surface-neutral);
  clip-path: inset(0);
  gap: 24px;
}

.spacepress-admin-layout__surface .admin-ui-breadcrumbs__list {
  padding: 0;
  list-style: none;
}
`)),document.head.appendChild(e)}var du=l(T(),1),{RouterProvider:ime}=rme(ome);FJ.default.use(lI);function sme(){let e=(0,br.useSelect)(n=>n(Le).getRoutes(),[]),t=(0,i0.useMemo)(()=>LJ(e),[e]);return(0,du.jsx)(ime,{router:t})}async function ame(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};U$(a),F$(a),Y$(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:p}=await cu(c.route_module);return{...c,...p}}return c})),e.forEach((0,br.dispatch)(Le).registerRoute),t.forEach(c=>{(0,br.dispatch)(Le).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,br.dispatch)(Le).registerSiteHubHelpMenuItem(c.id,c)}),l$((0,br.dispatch)(Le).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let p=await cu(c);typeof p.init=="function"&&await p.init()}catch(p){console.error(`Failed to load init module ${c}:`,p)}})),r?.dashboard_widget_types&&(0,br.dispatch)(Le).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,br.dispatch)(Le).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,br.dispatch)(Le).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,HJ.createRoot)(s);return d.render((0,du.jsxs)(i0.StrictMode,{children:[(0,du.jsx)(sme,{}),(0,du.jsx)(VJ,{})]})),()=>{d.unmount();for(let c of e)(0,br.dispatch)(Le).unregisterRoute(c.path);for(let c of t)(0,br.dispatch)(Le).unregisterMenuItem(c.id);for(let c of n)(0,br.dispatch)(Le).unregisterSiteHubHelpMenuItem(c.id)}}var lme=ame;var Ss=l(Te(),1);go();function cme(e,t){(0,Ss.dispatch)(Le).updateMenuItem(e,t)}function dme(e){(0,Ss.dispatch)(Le).unregisterSiteHubHelpMenuItem(e)}function pme(e){(0,Ss.dispatch)(Le).setNudges(e)}function ume(e){(0,Ss.dispatch)(Le).registerDashboardNotice(e)}function fme(e){(0,Ss.dispatch)(Le).unregisterDashboardNotice(e)}function mme(e,t){(0,Ss.dispatch)(Le).updateDashboardNotice(e,t)}function gme(e){(0,Ss.dispatch)(Le).registerModal(e)}function hme(e){(0,Ss.dispatch)(Le).unregisterModal(e)}function bme(e){(0,Ss.dispatch)(Le).setDashboardContext(e)}go();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
  * {
    view-transition-name: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(root), ::view-transition-new(root) {
    animation: none;
  }
}

@media not (prefers-reduced-motion: reduce) {
  .spacepress-admin-layout__canvas .interface-interface-skeleton__header {
    view-transition-name: spacepress-admin--canvas-header;
  }

  .spacepress-admin-layout__canvas .interface-interface-skeleton__sidebar {
    view-transition-name: spacepress-admin--canvas-sidebar;
  }

  .spacepress-admin-layout.has-full-canvas .spacepress-admin-layout__canvas .spacepress-admin-site-icon-link, .spacepress-admin-layout:not(.has-full-canvas) .spacepress-admin-site-hub .spacepress-admin-site-icon-link {
    view-transition-name: spacepress-admin--site-icon-link;
  }

  html:not(.is-safari) .spacepress-admin-layout__surface.is-stage {
    view-transition-name: spacepress-admin--stage;
  }

  html:not(.is-safari) .spacepress-admin-layout__surface.is-inspector {
    view-transition-name: spacepress-admin--inspector;
  }

  html:not(.is-safari) .spacepress-admin-layout__canvas:not(.is-full-canvas), html:not(.is-safari) .spacepress-admin-layout__canvas.is-full-canvas .interface-interface-skeleton__content {
    view-transition-name: spacepress-admin--canvas;
  }

  html.is-safari .spacepress-admin-layout__surface.is-stage {
    view-transition-name: spacepress-admin-safari--stage;
  }

  html.is-safari .spacepress-admin-layout__surface.is-inspector {
    view-transition-name: spacepress-admin-safari--inspector;
  }

  html.is-safari .spacepress-admin-layout__canvas:not(.is-full-canvas), html.is-safari .spacepress-admin-layout__canvas.is-full-canvas .interface-interface-skeleton__content {
    view-transition-name: spacepress-admin-safari--canvas;
  }

  .components-popover:first-of-type {
    view-transition-name: spacepress-admin--components-popover;
  }
}

::view-transition-group(spacepress-admin--canvas-header), ::view-transition-group(spacepress-admin--canvas-sidebar), ::view-transition-group(spacepress-admin-safari--canvas), ::view-transition-group(spacepress-admin--canvas) {
  z-index: 1;
}

::view-transition-group(spacepress-admin--site-icon-link) {
  z-index: 2;
}

::view-transition-new(spacepress-admin--site-icon-link), ::view-transition-old(spacepress-admin--site-icon-link) {
  animation: none;
}

::view-transition-new(spacepress-admin-safari--canvas), ::view-transition-old(spacepress-admin-safari--canvas), ::view-transition-new(spacepress-admin-safari--stage), ::view-transition-old(spacepress-admin-safari--stage), ::view-transition-old(spacepress-admin-safari--inspector), ::view-transition-old(spacepress-admin-safari--inspector) {
  width: auto;
}

::view-transition-new(spacepress-admin--canvas), ::view-transition-old(spacepress-admin--canvas), ::view-transition-new(spacepress-admin--stage), ::view-transition-old(spacepress-admin--stage), ::view-transition-new(spacepress-admin--inspector), ::view-transition-old(spacepress-admin--inspector) {
  object-fit: none;
  object-position: left top;
  background: #fff;
  border-radius: 8px;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

::view-transition-new(spacepress-admin--canvas), ::view-transition-old(spacepress-admin--canvas) {
  object-position: center top;
}

::view-transition-old(spacepress-admin-safari--inspector):only-child, ::view-transition-old(spacepress-admin--inspector):only-child, ::view-transition-old(spacepress-admin-safari--stage):only-child, ::view-transition-old(spacepress-admin--stage):only-child {
  will-change: transform, opacity;
  animation-name: zoomOut;
}

::view-transition-new(spacepress-admin-safari--inspector):only-child, ::view-transition-new(spacepress-admin--inspector):only-child, ::view-transition-new(spacepress-admin-safari--stage):only-child, ::view-transition-new(spacepress-admin--stage):only-child {
  will-change: transform, opacity;
  animation-name: zoomIn;
}

@keyframes zoomOut {
  from {
    opacity: 1;
    transform: scale(1);
  }

  to {
    opacity: 0;
    transform: scale(.9);
  }
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(.95);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

::view-transition-new(spacepress-admin-safari--canvas):only-child, ::view-transition-new(spacepress-admin--canvas):only-child {
  will-change: transform;
  animation-name: slideFromRight;
}

::view-transition-old(spacepress-admin-safari--canvas):only-child, ::view-transition-old(spacepress-admin--canvas):only-child {
  will-change: transform;
  animation-name: slideToRight;
}

@keyframes slideFromRight {
  from {
    transform: translateX(100vw);
  }

  to {
    transform: translateX(0);
  }
}

@keyframes slideToRight {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(100vw);
  }
}

::view-transition-new(spacepress-admin--canvas-header):only-child {
  will-change: transform;
  animation-name: slideHeaderFromTop;
}

::view-transition-old(spacepress-admin--canvas-header):only-child {
  will-change: transform;
  animation-name: slideHeaderToTop;
}

@keyframes slideHeaderFromTop {
  from {
    transform: translateY(-100%);
  }
}

@keyframes slideHeaderToTop {
  to {
    transform: translateY(-100%);
  }
}

::view-transition-new(spacepress-admin--canvas-sidebar):only-child {
  will-change: transform;
  animation-name: slideSidebarFromRight;
}

::view-transition-old(spacepress-admin--canvas-sidebar):only-child {
  will-change: transform;
  animation-name: slideSidebarToRight;
}

@keyframes slideSidebarFromRight {
  from {
    transform: translateX(100%);
  }
}

@keyframes slideSidebarToRight {
  to {
    transform: translateX(100%);
  }
}
`)),document.head.appendChild(e)}vp();ta();export{$2 as buildSitemapData,lme as init,ai as isEmbedded,W2 as preloadSitemapData,ume as registerDashboardNotice,gme as registerModal,bme as setDashboardContext,pme as setNudges,Tc as siteConfig,Le as store,fme as unregisterDashboardNotice,hme as unregisterModal,dme as unregisterSiteHubHelpMenuItem,mme as updateDashboardNotice,cme as updateMenuItem};
/*! Bundled license information:

use-sync-external-store/cjs/use-sync-external-store-shim.production.js:
  (**
   * @license React
   * use-sync-external-store-shim.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js:
  (**
   * @license React
   * use-sync-external-store-shim/with-selector.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@base-ui/react/index.mjs:
  (**
   * @base-ui/react v1.9.0
   *
   * @license MIT
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
