import '__i18n__';
var UJ=Object.create;var a0=Object.defineProperty;var WJ=Object.getOwnPropertyDescriptor;var $J=Object.getOwnPropertyNames;var GJ=Object.getPrototypeOf,qJ=Object.prototype.hasOwnProperty;var f=(e,t)=>()=>(e&&(t=e(e=0)),t);var bt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),jt=(e,t)=>{for(var n in t)a0(e,n,{get:t[n],enumerable:!0})},YJ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of $J(t))!qJ.call(e,r)&&r!==n&&a0(e,r,{get:()=>t[r],enumerable:!(o=WJ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?UJ(GJ(e)):{},YJ(t||!e||!e.__esModule?a0(n,"default",{value:e,enumerable:!0}):n,e));var yr=bt((wme,QP)=>{"use strict";QP.exports=window.ReactDOM});var tI=bt(l0=>{"use strict";var eI=yr();l0.createRoot=eI.createRoot,l0.hydrateRoot=eI.hydrateRoot;var vme});var oo=bt((Sme,nI)=>{"use strict";nI.exports=window.wp.apiFetch});var yt=bt((kme,oI)=>{"use strict";oI.exports=window.wp.coreData});var Te=bt((Rme,rI)=>{"use strict";rI.exports=window.wp.data});var c0=bt((Cme,iI)=>{"use strict";iI.exports=window.wp.url});function Gg(e){return e!=="attachment"&&!e.startsWith("wp_")}var d0=f(()=>{"use strict"});var D=bt((Ime,dI)=>{"use strict";dI.exports=window.React});var Zc=bt((Nme,pI)=>{"use strict";pI.exports=window.wp.theme});var Ra=bt((Mme,uI)=>{"use strict";uI.exports=window.wp.hooks});function Ts(e){return p0.add(e),()=>{p0.delete(e)}}function mI(e){return u0.add(e),()=>{u0.delete(e)}}function Qc(e){let t=e.key===Es?{tab:Jc,...Ri}:{tab:Jc,away:!0,versions:Ri.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Es?e.selection:Yg,spacepress:t}})}function KJ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Ca.get(a)?.doc===n)return Ca.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:Yg,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(p,u)=>{if(p!=="editorState")return c(p,u);a===Es&&(d.selection=u?.selection??Yg,Qc(d))},o.on("change",mu),n.on("afterTransaction",({origin:p,changed:u})=>{if(u.size&&d.changes++,p instanceof i.UndoManager&&u.size)for(let m of u0)m(a)}),Ca.set(a,d),Qc(d),mu(),d}function g0(e){if(e===Es)return;let t=Go(Es);Es=e,Ri={versions:Ri.versions};for(let n of[t,Go(e)])n&&(n.selection=Yg,Qc(n));mu()}function h0(e){Ri={...Ri,...e};let t=Go(Es);t&&Qc(t)}function b0(){Ri={...Ri,versions:Date.now()};for(let e of Ca.values())Qc(e)}function gI(){Ri={...Ri,notes:Date.now()};let e=Go(Es);e&&Qc(e)}async function hI(){let e=()=>Array.from(Ca.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function bI(e){let t=Ca.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function xI(e){let t=Array.from(Go(Es)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)f0.set(n,n===Jc||e.includes(n)?0:(f0.get(n)??0)+1);mu()}function Kg(e){gu.has(e)||(gu.add(e),yI.has(e)||Ca.get(e)?.leave(),mu())}function Ea(e,t){let n=Go(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(f0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var fI,m0,Yg,Ca,p0,u0,Es,Ri,Jc,hu,Sn,Go,mu,f0,gu,yI,x0,qg,wr=f(()=>{"use strict";fI=l(oo(),1),m0=l(Ra(),1),Yg={type:"none"},Ca=new Map,p0=new Set,u0=new Set,Es=null,Ri={},Jc=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),hu=()=>!!window.__experimentalEnableRealTimeCollaboration,Sn=e=>{let t=window._wpCollaborationDisabledPostTypes;return hu()&&!(Array.isArray(t)&&t.includes(e))},Go=e=>e===null?void 0:Ca.get(e),mu=()=>{for(let e of p0)e()};(0,m0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=KJ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),gu.has(o.key)&&o.leave()}),r}),100);(0,m0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));f0=new Map;gu=new Set,yI=new Set,x0=e=>gu.has(e);qg=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");fI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=qg(i);s&&yI.add(s)}let o=({room:i})=>!gu.has(qg(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:p})=>p)).map(qg);if(a!==403||!c.some(Boolean))throw s;for(let p of c)p&&Kg(p);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>qg(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:p})=>{let u=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:p},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(u.awareness).length<2?{...u,awareness:{...u.awareness,0:null}}:u})}})()})});function wI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=wI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function XJ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=wI(e))&&(o&&(o+=" "),o+=t);return o}var ee,Me=f(()=>{"use strict";ee=XJ});var Pe=bt((Lme,vI)=>{"use strict";vI.exports=window.wp.i18n});function ft(e,t){let n=SI.useRef(_I);return n.current===_I&&(n.current=e(t)),n}var SI,_I,jn=f(()=>{"use strict";"use client";SI=l(D(),1),_I={}});function So(e,t,n,o){let r=ft(RI).current;return ZJ(r,e,t,n,o)&&CI(r,[e,t,n,o]),r.callback}function kI(e){let t=ft(RI).current;return JJ(t,e)&&CI(t,e),t.callback}function RI(){return{callback:null,cleanup:null,refs:[]}}function ZJ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function JJ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function CI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ol=f(()=>{"use strict";jn()});function ed(e){return QJ>=e}var EI,QJ,Xg=f(()=>{"use strict";EI=l(D(),1),QJ=parseInt(EI.version,10)});function y0(e){if(!TI.isValidElement(e))return null;let t=e,n=t.props;return(ed(19)?n?.ref:t.ref)??null}var TI,PI=f(()=>{"use strict";TI=l(D(),1);Xg()});function bu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var w0=f(()=>{"use strict"});function tt(){}var vr,nt,zt=f(()=>{"use strict";vr=Object.freeze([]),nt=Object.freeze({})});function II(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var NI=f(()=>{"use strict"});function MI(e,t){return typeof e=="function"?e(t):e}var AI=f(()=>{"use strict"});function OI(e,t){return typeof e=="function"?e(t):e}var LI=f(()=>{"use strict"});function _t(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Zg(t);let i=Zg(e);return t&&(i=xu(i,t)),n&&(i=xu(i,n)),o&&(i=xu(i,o)),r&&(i=xu(i,r)),i}function VI(e){if(e.length===0)return DI;if(e.length===1)return Zg(e[0]);let t=Zg(e[0]);for(let n=1;n<e.length;n+=1)t=xu(t,e[n]);return t}function Zg(e){return HI(e)?{...e(DI)}:eQ(e)}function xu(e,t){return HI(t)?t(e):tQ(e,t)}function eQ(e){let t={...e};for(let n in t){let o=t[n];BI(n,o)&&(t[n]=FI(o))}return t}function tQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=bu(e.style,o);break}case"className":{e[n]=v0(e.className,o);break}default:BI(n,o)?e[n]=nQ(e[n],o):e[n]=o}}return e}function BI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function HI(e){return typeof e=="function"}function nQ(e,t){return t?e?(...n)=>{let o=n[0];if(jI(o)){let i=o;yu(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:FI(t):e}function FI(e){return e&&((...t)=>{let n=t[0];return jI(n)&&yu(n),e(...t)})}function yu(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function v0(e,t){return t?e?t+" "+e:t:e}function jI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var DI,zI=f(()=>{"use strict";w0();DI={}});var Ta=f(()=>{"use strict";zI()});function ve(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=sQ(o));let r=oQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??nt;return aQ(e,o,r,i)}function oQ(e,t,n){let{className:o,style:r}=e,{state:i=nt,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,p=c?MI(o,i):void 0,u=c?OI(r,i):void 0,m=c?II(i,d):nt,g=c&&a?rQ(a):void 0,h=c?bu(m,g)??{}:nt;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=kI([h.ref,y0(n),...s]):h.ref=So(h.ref,y0(n),s):So(null,null)),c?(p!==void 0&&(h.className=v0(h.className,p)),u!==void 0&&(h.style=bu(h.style,u)),h):nt}function rQ(e){return Array.isArray(e)?VI(e):_t(void 0,e)}function sQ(e){if(e?.$$typeof!==iQ)return e;let t=Pa.Children.toArray(e)[0];return Pa.isValidElement(t)?t:e}function aQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=_t(n,t.props);return r.ref=n.ref,Pa.cloneElement(t,r)}return lQ(e,n)}function lQ(e,t){return e==="button"?(0,_0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,_0.createElement)("img",{alt:"",...t,key:t.key}):Pa.createElement(e,t)}var Pa,_0,iQ,Xe=f(()=>{"use strict";Pa=l(D(),1);Ol();PI();w0();zt();NI();AI();LI();Ta();_0=l(D(),1);iQ=Symbol.for("react.lazy")});function cQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var dQ,it,fn=f(()=>{"use strict";dQ=cQ("https://base-ui.com/production-error","Base UI"),it=dQ});var T=bt((age,UI)=>{"use strict";UI.exports=window.ReactJSXRuntime});var pQ,wu,S0=f(()=>{"use strict";pQ=l(D(),1),wu={...pQ}});function ne(e){let t=ft(fQ).current;return t.next=e,uQ(t.effect),t.trampoline}function fQ(){let e={next:void 0,callback:mQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function mQ(){}var k0,uQ,dt=f(()=>{"use strict";"use client";S0();jn();k0=wu.useInsertionEffect,uQ=k0&&k0!==wu.useLayoutEffect?k0:e=>e()});var WI,gQ,K,He=f(()=>{"use strict";"use client";WI=l(D(),1),gQ=()=>{},K=typeof document<"u"?WI.useLayoutEffect:gQ});function td(e){$I.useEffect(e,vr)}var $I,Jg=f(()=>{"use strict";"use client";$I=l(D(),1);zt()});function ro(){let e=ft(_r.create).current;return td(e.disposeEffect),e}var Qg,bge,R0,eh,_r,Ci=f(()=>{"use strict";"use client";jn();Jg();Qg=null,bge=globalThis.requestAnimationFrame,R0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},eh=new R0,_r=class e{static create(){return new e}static request(t){return eh.request(t)}static cancel(t){return eh.cancel(t)}currentId=Qg;request(t){this.cancel(),this.currentId=eh.request(()=>{this.currentId=Qg,t()})}cancel=()=>{this.currentId!==Qg&&(eh.cancel(this.currentId),this.currentId=Qg)};disposeEffect=()=>this.cancel}});function Zr(e){return e==null?e:"current"in e?e.current:e}var C0=f(()=>{"use strict"});function E0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var GI=f(()=>{"use strict"});var ze={};jt(ze,{endingStyle:()=>vu,startingStyle:()=>Ll});var Ll,vu,th=f(()=>{"use strict";Ll="data-starting-style",vu="data-ending-style"});function hQ(e){if(!nh){let t=[];nh=t,queueMicrotask(()=>{nh=null,T0.flushSync(()=>{for(let n of t)n()})})}nh.push(e)}function nd(e,t=!1,n=!1){let o=ro();return ne((r,i=null)=>{o.cancel();let s=Zr(e);if(s==null)return;let a=s,d=()=>{if(!n){T0.flushSync(r);return}hQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(E0(a).map(p=>p.finished.then(tt))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(E0(a).some(u=>u.pending||u.playState!=="finished")){c();return}d()})}if(t){let p=Ll;if(!a.hasAttribute(p)){o.request(c);return}let u=new MutationObserver(()=>{a.hasAttribute(p)||(u.disconnect(),c())});u.observe(a,{attributes:!0,attributeFilter:[p]}),i?.addEventListener("abort",()=>u.disconnect(),{once:!0});return}o.request(c)})}var T0,nh,oh=f(()=>{"use strict";"use client";T0=l(yr(),1);Ci();dt();zt();C0();GI();th();nh=null});function ko(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=ne(i),a=nd(o,n,r);qI.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var qI,Ia=f(()=>{"use strict";"use client";qI=l(D(),1);dt();oh()});var bQ,xQ,Ro,nn=f(()=>{"use strict";th();bQ={[Ll]:""},xQ={[vu]:""},Ro={transitionStatus(e){return e==="starting"?bQ:e==="ending"?xQ:null}}});function Ei(e,t=!1,n=!1,o=!1){let[r,i]=P0.useState(e&&t?"idle":void 0),[s,a]=P0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=_r.request(()=>{i("ending")});return()=>{_r.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=_r.request(()=>{i(void 0)});return()=>{_r.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=_r.request(()=>{i("idle")});return()=>{_r.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var P0,od=f(()=>{"use strict";"use client";P0=l(D(),1);He();Ci()});var rd=f(()=>{"use strict";zt()});function St(){let e=ft(io.create).current;return td(e.disposeEffect),e}var _u,io,zn=f(()=>{"use strict";"use client";jn();Jg();_u=0,io=class e{static create(){return new e}currentId=_u;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=_u,n()},t)}isStarted(){return this.currentId!==_u}clear=()=>{this.currentId!==_u&&(clearTimeout(this.currentId),this.currentId=_u)};disposeEffect=()=>this.clear}});var YI=f(()=>{"use strict"});var Fge,jge,KI=f(()=>{"use strict";nn();Fge=ze.startingStyle,jge=ze.endingStyle});var XI=f(()=>{"use strict";YI();KI()});var Ne=bt((Uge,ZI)=>{"use strict";ZI.exports=window.wp.element});function N0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_Q(document)),e.__wpStyleRuntime}function vQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${I0}]`))if(n.getAttribute(I0)===t)return!0;return!1}function JI(e,t,n){if(!e.head)return;let o=N0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function _Q(e){let t=N0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function SQ(e,t){let n=N0();n.styles.set(e,t);for(let o of n.documents.keys())JI(o,e,t)}var I0,Un,Ps=f(()=>{"use strict";I0="data-wp-hash";typeof process>"u",SQ("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Un={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function A0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&RQ(document)),e.__wpStyleRuntime}function kQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${M0}]`))if(n.getAttribute(M0)===t)return!0;return!1}function QI(e,t,n){if(!e.head)return;let o=A0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(M0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function RQ(e){let t=A0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function CQ(e,t){let n=A0();n.styles.set(e,t);for(let o of n.documents.keys())QI(o,e,t)}var M0,mn,Ti=f(()=>{"use strict";M0="data-wp-hash";typeof process>"u",CQ("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');mn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Vl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=Dl.useRef(e!==void 0),[i,s]=Dl.useState(()=>t),a=r&&e!==void 0?e:i,d=Dl.useCallback(c=>{r||s(c)},[]);return[a,d]}var Dl,rh=f(()=>{"use strict";"use client";Dl=l(D(),1)});function eN(){return ih.useContext(O0)}var ih,O0,L0=f(()=>{"use strict";"use client";ih=l(D(),1),O0=ih.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function sh(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=ne(r),[,s]=Is.useState(0),a=ft(TQ).current,d=ft(EQ).current,c=Is.useRef(0),p=Is.useRef(!0),u=Is.useRef(null),m=Is.useRef(null),g=ne(()=>{p.current||(p.current=!0,s(R=>R+1))}),h=ne((R,S)=>{d.set(R,S),g()}),w=ne(R=>{d.delete(R),g()}),b=ne(R=>{let S=new Map;return n.current.length=0,o&&(o.current.length=0),R.forEach(C=>{S.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,S});function x(R){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||R.length<2)return;let S=new MutationObserver(P=>{if(!NQ(P))return;let I=null;for(let O of R)if(O.isConnected){if(I&&nN(I,O)>0){S.disconnect(),g();return}I=O}});m.current=S;let C=new Set;for(let P=1;P<R.length;P+=1){let I=IQ(R[P-1],R[P]);I&&C.add(I)}C.forEach(P=>S.observe(P,{childList:!0}))}let y=ne(()=>{let[R,S]=PQ(d),C=b(R),P=u.current,I=!P||P.length!==R.length||R.some((O,_)=>{let M=P[_];return O.index!==M.index||O.element!==M.element||O.registration.index!==M.registration.index||O.registration.metadata!==M.registration.metadata});x(S),u.current=R,p.current=!1,I&&(a.forEach(O=>O(C)),i(C))});K(()=>(!p.current&&u.current&&b(u.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{p.current&&y()}),K(()=>()=>{m.current?.disconnect(),p.current=!0},[]);let k=ne(R=>(a.add(R),()=>{a.delete(R)})),v=Is.useMemo(()=>({register:h,unregister:w,subscribeMapChange:k,nextIndexRef:c}),[h,w,k,c]);return(0,tN.jsx)(O0.Provider,{value:v,children:t})}function EQ(){return new Map}function TQ(){return new Set}function PQ(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>nN(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function IQ(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function NQ(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function nN(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Is,tN,D0=f(()=>{"use strict";"use client";Is=l(D(),1);jn();dt();He();L0();tN=l(T(),1)});function lh(){let[,e]=ah.useState({});return ah.useCallback(()=>{e({})},[])}var ah,V0=f(()=>{"use strict";"use client";ah=l(D(),1)});function MQ(e,t="mui"){let n=ch.useRef(void 0),o=lh(),r=e??n.current;return ch.useEffect(()=>{n.current==null&&(oN+=1,n.current=`${t}-${oN}`,e==null&&o())},[e,t,o]),r}function Na(e,t){if(rN!==void 0){let n=rN();return e??(t?`${t}-${n}`:n)}return MQ(e,t)}var ch,oN,rN,Su=f(()=>{"use strict";"use client";ch=l(D(),1);S0();V0();oN=0;rN=wu.useId});function Pt(e){return Na(e,"base-ui")}var Co=f(()=>{"use strict";"use client";Su()});function ke(e,t,n,o){let r=!1,i=!1,s=o??nt;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var At=f(()=>{"use strict";zt()});var be={};jt(be,{cancelOpen:()=>aee,chipRemovePress:()=>zQ,clearPress:()=>jQ,closePress:()=>HQ,closeWatcher:()=>QQ,decrementPress:()=>$Q,disabled:()=>cee,drag:()=>oee,escapeKey:()=>JQ,focusOut:()=>ZQ,imperativeAction:()=>uee,incrementPress:()=>WQ,initial:()=>pee,inputBlur:()=>YQ,inputChange:()=>GQ,inputClear:()=>qQ,inputPaste:()=>KQ,inputPress:()=>XQ,itemPress:()=>BQ,keyboard:()=>tee,linkPress:()=>FQ,listNavigation:()=>eee,missing:()=>dee,none:()=>AQ,outsidePress:()=>VQ,pointer:()=>nee,popupClose:()=>see,scrub:()=>iee,siblingOpen:()=>lee,swipe:()=>fee,trackPress:()=>UQ,triggerFocus:()=>DQ,triggerHover:()=>LQ,triggerPress:()=>OQ,wheel:()=>ree,windowResize:()=>mee});var AQ,OQ,LQ,DQ,VQ,BQ,HQ,FQ,jQ,zQ,UQ,WQ,$Q,GQ,qQ,YQ,KQ,XQ,ZQ,JQ,QQ,eee,tee,nee,oee,ree,iee,see,aee,lee,cee,dee,pee,uee,fee,mee,iN=f(()=>{"use strict";AQ="none",OQ="trigger-press",LQ="trigger-hover",DQ="trigger-focus",VQ="outside-press",BQ="item-press",HQ="close-press",FQ="link-press",jQ="clear-press",zQ="chip-remove-press",UQ="track-press",WQ="increment-press",$Q="decrement-press",GQ="input-change",qQ="input-clear",YQ="input-blur",KQ="input-paste",XQ="input-press",ZQ="focus-out",JQ="escape-key",QQ="close-watcher",eee="list-navigation",tee="keyboard",nee="pointer",oee="drag",ree="wheel",iee="scrub",see="popup-close",aee="cancel-open",lee="sibling-open",cee="disabled",dee="missing",pee="initial",uee="imperative-action",fee="swipe",mee="window-resize"});var Ot=f(()=>{"use strict";iN()});function sN(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=eN(),p=Bl.useRef(-1),[u,m]=Bl.useState(i==null&&t?()=>{if(p.current===-1){let b=c.current;c.current+=1,p.current=b}return p.current}:-1),g=i??u,h=Bl.useRef(null),w=Bl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:w,index:g}}var Bl,aN=f(()=>{"use strict";"use client";Bl=l(D(),1);He();L0()});var uhe,fhe,lN=f(()=>{"use strict";nn();uhe=ze.startingStyle,fhe=ze.endingStyle});var cN=f(()=>{"use strict"});var dN=f(()=>{"use strict"});function dh(){return typeof window<"u"}function on(e){return ph(e)?(e.nodeName||"").toLowerCase():"#document"}function ot(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ii(e){var t;return(t=(ph(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function ph(e){return dh()?e instanceof Node||e instanceof ot(e).Node:!1}function Fe(e){return dh()?e instanceof Element||e instanceof ot(e).Element:!1}function Ze(e){return dh()?e instanceof HTMLElement||e instanceof ot(e).HTMLElement:!1}function qo(e){return!dh()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ot(e).ShadowRoot}function Fl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=gn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function pN(e){return/^(table|td|th)$/.test(on(e))}function ku(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function uh(e){let t=Fe(e)?gn(e):e;return Hl(t.transform)||Hl(t.translate)||Hl(t.scale)||Hl(t.rotate)||Hl(t.perspective)||!fh()&&(Hl(t.backdropFilter)||Hl(t.filter))||xee.test(t.willChange||"")||yee.test(t.contain||"")}function uN(e){let t=Pi(e);for(;Ze(t)&&!Ni(t);){if(uh(t))return t;if(ku(t))return null;t=Pi(t)}return null}function fh(){return B0==null&&(B0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),B0}function Ni(e){return/^(html|body|#document)$/.test(on(e))}function gn(e){return ot(e).getComputedStyle(e)}function Ru(e){return Fe(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Pi(e){if(on(e)==="html")return e;let t=e.assignedSlot||e.parentNode||qo(e)&&e.host||Ii(e);return qo(t)?t.host:t}function fN(e){let t=Pi(e);return Ni(t)?(e.ownerDocument||e).body:Ze(t)&&Fl(t)?t:fN(t)}function Ma(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=fN(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=ot(r);if(i){let a=mh(s);return t.concat(s,s.visualViewport||[],Fl(r)?r:[],a&&n?Ma(a):[])}else return t.concat(r,Ma(r,[],n))}function mh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var xee,yee,Hl,B0,It=f(()=>{"use strict";xee=/transform|translate|scale|rotate|perspective|filter/,yee=/paint|layout|strict|content/,Hl=e=>!!e&&e!=="none"});function mN(e=!1){let t=gh.useContext(H0);if(t===void 0&&!e)throw new Error(it(16));return t}var gh,H0,F0=f(()=>{"use strict";"use client";fn();gh=l(D(),1),H0=gh.createContext(void 0)});function hN(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:gN.useMemo(()=>{let c={onKeyDown(p){n&&t&&p.key!=="Tab"&&p.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var gN,bN=f(()=>{"use strict";"use client";gN=l(D(),1)});function Oe(e){return e?.ownerDocument||document}var hn=f(()=>{"use strict";It()});function id(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(ot(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var j0=f(()=>{"use strict";hn()});function Yo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=sd.useRef(null),a=mN(!0),d=i??a!==void 0,{props:c}=hN({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),p=sd.useCallback(()=>{let g=s.current;z0(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);K(p,[p]);let u=sd.useCallback((g={})=>{let{onClick:h,onMouseDown:w,onKeyUp:b,onKeyDown:x,onPointerDown:y,...k}=g;return _t({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||w?.(v)},onKeyDown(v){if(t||(yu(v),x?.(v),v.baseUIHandlerPrevented))return;let R=v.target===v.currentTarget,S=v.currentTarget,C=z0(S),P=!r&&wee(S),I=R&&(r?C:!P),O=v.key==="Enter",_=v.key===" ",M=S.getAttribute("role"),E=M?.startsWith("menuitem")||M==="option"||M==="gridcell";if(R&&d&&_){if(v.defaultPrevented&&E)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),id(S,v));return}if(!I||r||!_&&!O){R&&P&&_&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),O&&(v.preventBaseUIHandler(),id(S,v)))},onKeyUp(v){if(!t){if(yu(v),b?.(v),v.target===v.currentTarget&&r&&d&&z0(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),id(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},c,k)},[t,c,d,r]),m=ne(g=>{s.current=g,p()});return{getButtonProps:u,buttonRef:m}}function z0(e){return Ze(e)&&e.tagName==="BUTTON"}function wee(e){return Ze(e)&&e.tagName==="A"&&!!e.href}var sd,hh=f(()=>{"use strict";"use client";sd=l(D(),1);It();dt();He();Ta();F0();bN();j0()});var Cu=f(()=>{"use strict";hh()});function De(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Mi=f(()=>{"use strict"});function wt(e){let t=ft(vee,e).current;return t.next=e,K(t.effect),t}function vee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Aa=f(()=>{"use strict";"use client";He();jn()});var xN=f(()=>{"use strict"});var yN=f(()=>{"use strict"});var wN=f(()=>{"use strict"});var vN=f(()=>{"use strict"});var _N=f(()=>{"use strict"});var Vhe,Bhe,SN=f(()=>{"use strict";nn();Vhe=ze.startingStyle,Bhe=ze.endingStyle});var kN=f(()=>{"use strict";yN();wN();dN();vN();_N();xN();SN()});function Tee(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Pee,Iee,RN,jl,zl,bh=f(()=>{"use strict";({userAgent:Pee,platform:Iee,maxTouchPoints:RN}=Tee()),jl=Pee.toLowerCase(),zl=Iee.toLowerCase()});var $0={};jt($0,{android:()=>EN,apple:()=>W0,ios:()=>U0,linux:()=>Mee,mac:()=>TN,windows:()=>Nee});var U0,CN,EN,TN,Nee,Mee,W0,G0=f(()=>{"use strict";bh();U0=/^i(os$|p)/.test(zl)||zl==="macintel"&&RN>1,CN="android",EN=zl===CN||jl.includes(CN),TN=!U0&&zl.startsWith("mac"),Nee=zl.startsWith("win"),Mee=!EN&&/^(linux|chrome os)/.test(zl),W0=TN||U0});var Y0={};jt(Y0,{blink:()=>Oee,gecko:()=>Aee,webkit:()=>q0});var q0,Aee,Oee,PN=f(()=>{"use strict";bh();q0=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Aee=!q0&&jl.includes("firefox"),Oee=!q0&&jl.includes("chrom")});var K0={};jt(K0,{voiceOver:()=>Lee});var Lee,IN=f(()=>{"use strict";G0();Lee=W0});var X0={};jt(X0,{jsdom:()=>Dee});var Dee,NN=f(()=>{"use strict";bh();Dee=/jsdom|happydom/.test(jl)});var Z0={};jt(Z0,{iOS:()=>Vee});var Vee,MN=f(()=>{"use strict";Vee="@supports (-webkit-touch-callout: none)"});var vt={};jt(vt,{engine:()=>Y0,env:()=>X0,mediaQuery:()=>Z0,os:()=>$0,screenReader:()=>K0});var AN=f(()=>{"use strict";G0();PN();IN();NN();MN()});var Sr=f(()=>{"use strict";AN()});function xh(e,t){return Fl(e)?e:t}function VN(e,t,n){return/hidden|clip/.test(e.getComputedStyle(xh(t,n)).overflowY)}function Bee(e){if(typeof document>"u")return!1;let t=Oe(e);return ot(t).innerWidth-t.documentElement.clientWidth>0}function Hee(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Oe(e),o=n.documentElement,r=n.body,i=xh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function Fee(e){let t=Oe(e),n=t.documentElement,o=t.body,r=xh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function jee(e){let t=Oe(e),n=t.documentElement,o=t.body,r=ot(n),i=0,s=0,a=!1,d=_r.create();if(vt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,ON={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},DN=n.style.scrollBehavior,LN={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,k=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",R=g.overflowX==="scroll"||h.overflowX==="scroll",S=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),P=parseFloat(h.marginTop)+parseFloat(h.marginBottom),I=parseFloat(h.marginLeft)+parseFloat(h.marginRight),O=xh(n,o);if(a=Hee(e),a){n.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(n.style.overflowY="scroll"),(k||R)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:P||C?`calc(100dvh - ${P+C}px)`:"100dvh",width:I||S?`calc(100vw - ${I+S}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function p(){Object.assign(n.style,ON),Object.assign(o.style,LN),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=DN)}function u(){p(),d.request(c)}c();let m=De(r,"resize",u);return()=>{d.cancel(),p(),typeof r.removeEventListener=="function"&&m()}}function yh(e=!0,t=null){K(()=>{if(e)return zee.acquire(t)},[e,t])}var ON,LN,DN,J0,zee,Q0=f(()=>{"use strict";"use client";It();Mi();Sr();hn();He();zn();Ci();ON={},LN={},DN="";J0=class{lockCount=0;restore=null;timeoutLock=io.create();timeoutUnlock=io.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Oe(t),o=n.documentElement,r=n.body,i=ot(o);if(VN(i,o,r)){let a=new i.MutationObserver(()=>{VN(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=vt.os.ios||!Bee(t);this.restore=s?Fee(t):jee(t)}},zee=new J0});function Eo(e){e.preventDefault(),e.stopPropagation()}function BN(e){return"nativeEvent"in e}function Ai(e){return e.pointerType===""&&e.isTrusted?!0:vt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function ad(e){return vt.env.jsdom?!1:!vt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(vt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Ko(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function HN(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var kr=f(()=>{"use strict";Sr()});function bn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function Se(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&qo(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Jr(e,t){let n=e;for(;n;){if(Fe(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(qo(n)?n.host:null)}return null}function mt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var FN=f(()=>{"use strict";It()});var Eu,e_,Tu,Pu,t_,wh,vh=f(()=>{"use strict";Eu="data-base-ui-focusable",e_="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Tu="ArrowLeft",Pu="ArrowRight",t_="ArrowUp",wh="ArrowDown"});var F={};jt(F,{align:()=>Gee,anchorHidden:()=>r_,closed:()=>o_,endingStyle:()=>Wee,open:()=>n_,side:()=>$ee,startingStyle:()=>Uee});var n_,o_,Uee,Wee,r_,$ee,Gee,jN=f(()=>{"use strict";th();n_="data-open",o_="data-closed",Uee=Ll,Wee=vu,r_="data-anchor-hidden",$ee="data-side",Gee="data-align"});var $e={};jt($e,{popupOpen:()=>_h,pressed:()=>i_});var _h,i_,zN=f(()=>{"use strict";_h="data-popup-open",i_="data-pressed"});var qee,Yee,Kee,Xee,Zee,ld,UN,Qr,cd,Re=f(()=>{"use strict";nn();jN();zN();qee={[_h]:""},Yee={[_h]:"",[i_]:""},Kee={[n_]:""},Xee={[o_]:""},Zee={[r_]:""},ld={open(e){return e?qee:null}},UN={open(e){return e?Yee:null}},Qr={open(e){return e?Kee:Xee},anchorHidden(e){return e?Zee:null}},cd={...Qr,...Ro}});var lbe,Iu,Sh=f(()=>{"use strict";Re();lbe=$e.popupOpen,Iu="data-trigger-disabled"});function Oa(e,t){if(!Fe(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Iu);for(let[,o]of t.entries())if(Se(o,n))return!o.hasAttribute(Iu);return!1}function kh(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function WN(e){return e.matches("html,body")}function Ns(e){return Ze(e)&&e.matches(e_)}function a_(e){return Jr(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${e_}`)!=null}function Nu(e){return e?e.getAttribute("role")==="combobox"&&Ns(e):!1}function $N(e){if(!e||vt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Ul(e){return e?e.hasAttribute(Eu)?e:e.querySelector(`[${Eu}]`)||e:null}var so=f(()=>{"use strict";It();Sr();FN();vh();Sh()});function Jee(e,t){return t!=null&&!Ko(t)?0:typeof e=="function"?e():e}function ei(e,t,n){let o=Jee(e,n);return typeof o=="number"?o:o?.[t]}function l_(e){return typeof e=="function"?e():e}function Rh(e,t){return t||e==="click"||e==="mousedown"}function GN(e){return e?.includes("mouse")&&e!=="mousedown"}var Mu=f(()=>{"use strict";kr();so()});function Qee(e,t){e.current=t.current}function c_(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ao.useRef(n),i=ao.useRef(n),s=ao.useRef(null),a=ao.useRef(null),d=St();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ei(r.current,"open"),close:ei(n,"close")}},[n,s,r,i]),(0,qN.jsx)(YN.Provider,{value:ao.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function d_(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ao.useContext(YN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:p,timeout:u}=r,[m,g]=ao.useState(!1),h=ao.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function w(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,u.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return u.start(a,()=>{e.select("open")||i.current&&i.current!==b||w()}),()=>{(h.current||i.current!==b)&&u.clear()}}w()}},[n,o,i,s,a,d,c,u,e]),K(()=>{if(!n)return;let w=c.current,b=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ei(d.current,"close")},b!==null&&b!==o?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,ke(be.none))):(g(!1),w?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,u]),K(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,Qee(s,d),u.clear()}},[c,i,s,o,d,u]),ao.useMemo(()=>({activeIdRef:i,hasProvider:p,delayRef:s,isInstantPhase:m}),[i,p,s,m])}var ao,qN,YN,KN=f(()=>{"use strict";"use client";ao=l(D(),1);zn();He();Mu();At();Ot();qN=l(T(),1),YN=ao.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new io,currentIdRef:{current:null},currentContextRef:{current:null}})});function Wn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Wl=f(()=>{"use strict"});var XN,dd,Ch,Eh=f(()=>{"use strict";XN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},dd={...XN,position:"fixed",margin:0,top:0,left:0},Ch={...XN,position:"absolute"}});var Th,ZN,pd,p_=f(()=>{"use strict";"use client";Th=l(D(),1);He();Sr();Eh();ZN=l(T(),1),pd=Th.forwardRef(function(t,n){let[o,r]=Th.useState();return K(()=>{vt.screenReader.voiceOver&&vt.engine.webkit&&r("button")},[]),(0,ZN.jsx)("span",{...t,ref:n,style:dd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Ih(e,t,n){return ti(e,La(t,n))}function Li(e,t){return typeof e=="function"?e(t):e}function An(e){return e.split("-")[0]}function Xo(e){return e.split("-")[1]}function Nh(e){return e==="x"?"y":"x"}function Lu(e){return e==="y"?"height":"width"}function To(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Du(e){return Nh(To(e))}function e4(e,t,n){n===void 0&&(n=!1);let o=Xo(e),r=Du(e),i=Lu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Au(s)),[s,Au(s)]}function t4(e){let t=Au(e);return[Ph(e),t,Ph(t)]}function Ph(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function ote(e,t,n){switch(e){case"top":case"bottom":return n?t?QN:JN:t?JN:QN;case"left":case"right":return t?tte:nte;default:return[]}}function n4(e,t,n,o){let r=Xo(e),i=ote(An(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ph)))),i}function Au(e){let t=An(e);return ete[t]+e.slice(t.length)}function rte(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Mh(e){return typeof e!="number"?rte(e):{top:e,right:e,bottom:e,left:e}}function Ms(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var La,ti,Da,Ou,Oi,ete,JN,QN,tte,nte,As=f(()=>{"use strict";La=Math.min,ti=Math.max,Da=Math.round,Ou=Math.floor,Oi=e=>({x:e,y:e}),ete={left:"right",right:"left",bottom:"top",top:"bottom"};JN=["left","right"],QN=["right","left"],tte=["top","bottom"],nte=["bottom","top"]});function Os(e,t){return t<0||t>=e.length}function $l(e,t){return Va(e.current,{disabledIndices:t})}function ud(e,t){return Va(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function o4(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Va(e,{startingIndex:t,decrement:o,disabledIndices:s}),p,u=!1;if(!r)p=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?p=-1:(p=o?d:a,u=!0)}else p=c();return{index:Os(e,p)?-1:p,wrapped:u}}function Va(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Ls(e,i,o));return i}function Ls(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Gl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function ite(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Gl(e,t=e?gn(e):null){return!e||!e.isConnected||!t||ite(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var fd=f(()=>{"use strict";It()});function ate(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return qo(n)?n.host:null}function f_(e){for(let t of Array.from(e.children))if(on(t)==="summary")return t;return null}function lte(e,t){let n=f_(t);return!!n&&(e===n||Se(n,e))}function r4(e){let t=e?on(e):"";return e!=null&&e.matches(ste)&&(t!=="summary"||e.parentElement!=null&&on(e.parentElement)==="details"&&f_(e.parentElement)===e)&&(t!=="details"||f_(e)==null)&&(t!=="input"||e.type!=="hidden")}function i4(e){if(!r4(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=ate(t)){let n=t!==e,o=on(t)==="slot";if(t.hasAttribute("inert")||n&&on(t)==="details"&&!t.open&&!lte(e,t)||t.hasAttribute("hidden")||!o&&!cte(t,n))return!1}return!0}function cte(e,t){let n=gn(e);return t?n.display!=="none":Gl(e,n)}function s4(e){let t=e.tabIndex;if(t<0){let n=on(e);if(n==="details"||n==="audio"||n==="video"||Ze(e)&&e.isContentEditable)return 0}return t}function u_(e){if(on(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function dte(e,t){let n=u_(e);if(!n)return!0;let o=t.find(r=>{let i=u_(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=u_(r);return i?.name===n.name&&i.form===n.form})===n}function a4(e){if(Ze(e)&&on(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ze(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function l4(e,t){a4(e).forEach(n=>{r4(n)&&t.push(n),l4(n,t)})}function c4(e,t,n){a4(e).forEach(o=>{Ze(o)&&o.matches(t)&&n.push(o),c4(o,t,n)})}function Ah(e){return i4(e)&&s4(e)>=0}function m_(e){let t=[];return l4(e,t),t.filter(i4)}function Vu(e){let t=m_(e);return t.filter(n=>s4(n)>=0&&dte(n,t))}function d4(e,t){let n=Vu(e),o=n.length;if(o===0)return;let r=bn(Oe(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Oh(e){return d4(Oe(e).body,1)||e}function Lh(e){return d4(Oe(e).body,-1)||e}function ql(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!Se(n,o)}function p4(e){Vu(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function g_(e){let t=[];c4(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var ste,Dh=f(()=>{"use strict";It();hn();so();fd();ste='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Rr(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Rr(e,r.id,n)])}function h_(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var md=f(()=>{"use strict"});function Di(e){return`data-base-ui-${e}`}var Bu=f(()=>{"use strict"});function gd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Vh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),tt;let s=requestAnimationFrame(i);return Vh=s,()=>{Vh===s&&(cancelAnimationFrame(s),Vh=0)}}var Vh,b_=f(()=>{"use strict";zt();Vh=0});function h4(e){return e?qo(e)?e.host:h4(e.parentNode):null}function pte(e,t,n,{mark:o=!0}){let r=f4(t,e),i=o?g4(t,m4(r),new Set(r)):[],s=[],a=[];if(n){let d=f4(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);g4(t,m4(c),new Set(c)).forEach(u=>{let m=u.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Hu.get(u)||0)+1;Hu.set(u,h),s.push(u),h===1&&g&&Bh.add(u),g||u.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Fu.get(d)||0)+1;Fu.set(d,c),a.push(d),c===1&&d.setAttribute(u4,"")}),x_+=1,()=>{s.forEach(d=>{let c=(Hu.get(d)||0)-1;Hu.set(d,c),c||(Bh.has(d)||d.removeAttribute("aria-hidden"),Bh.delete(d))}),o&&a.forEach(d=>{let c=(Fu.get(d)||0)-1;Fu.set(d,c),c||d.removeAttribute(u4)}),x_-=1,x_||(Hu=new WeakMap,Bh=new WeakSet,Fu=new WeakMap)}}function y_(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Oe(e[0]).body;return pte(e,r,n,{mark:o})}var u4,Hu,Bh,Fu,x_,f4,m4,g4,b4=f(()=>{"use strict";It();hn();u4="data-base-ui-inert",Hu=new WeakMap,Bh=new WeakSet,Fu=new WeakMap,x_=0;f4=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=h4(n);return e.contains(o)?o:null}).filter(n=>n!=null),m4=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},g4=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{on(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var x4,Hh,ute,fte,Wbe,$be,y4,w4,v4,Yl=f(()=>{"use strict";x4={style:{transition:"none"}},Hh="data-base-ui-click-trigger",ute="data-base-ui-swipe-ignore",fte="data-swipe-ignore",Wbe=`[${ute}]`,$be=`[${fte}]`,y4={fallbackAxisSide:"none"},w4={fallbackAxisSide:"end"},v4={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Fh(e={}){let{ref:t,container:n,componentProps:o=nt,elementProps:r}=e,i=Na(),a=v_()?.portalNode,[d,c]=Lt.useState(null),[p,u]=Lt.useState(null),m=ne(b=>{b!==null&&u(b)}),g=Lt.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,u(null),c(null));return}let b=(n&&(ph(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,u(null),c(null));return}g.current!==b&&(g.current=b,u(null),c(b))},[n,a]);let h=ve("div",o,{ref:[t,m],props:[{id:i,[mte]:""},r]}),w=d&&h?w_.createPortal(h,d):null;return{node:p,nodeId:Lt.isValidElement(h)?h.props.id:void 0,subtree:w}}var Lt,w_,Kl,_4,v_,mte,ju,jh=f(()=>{"use strict";"use client";Lt=l(D(),1),w_=l(yr(),1);It();Mi();Wl();Su();He();dt();zt();p_();Dh();At();Ot();Bu();Xe();Yl();Kl=l(T(),1),_4=Lt.createContext(null),v_=()=>Lt.useContext(_4),mte=Di("portal");ju=Lt.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:p,nodeId:u,subtree:m}=Fh({container:a,ref:n,componentProps:t,elementProps:c}),g=Lt.useRef(null),h=Lt.useRef(null),w=Lt.useRef(null),b=Lt.useRef(null),[x,y]=Lt.useState(null),k=Lt.useRef(!1),v=x?.modal,R=x?.open,S=!!x&&!x.modal&&x.open&&!!p;Lt.useEffect(()=>{if(!p||v)return;function P(I){p&&I.relatedTarget&&ql(I)&&(I.type==="focusin"?k.current&&(g_(p),k.current=!1):(p4(p),k.current=!0))}return Wn(De(p,"focusin",P,!0),De(p,"focusout",P,!0))},[p,v]),K(()=>{!p||R!==!0||!k.current||(g_(p),k.current=!1)},[R,p]);let C=Lt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:w,afterInsideRef:b,portalNode:p,setFocusManagerState:y}),[p]);return(0,Kl.jsxs)(Lt.Fragment,{children:[m,(0,Kl.jsxs)(_4.Provider,{value:C,children:[S&&p&&(0,Kl.jsx)(pd,{"data-type":"outside",ref:g,onFocus:P=>{if(ql(P,p))w.current?.focus();else{let I=x?x.domReference:null;Lh(I)?.focus()}}}),S&&p&&(0,Kl.jsx)("span",{role:d,"aria-owns":u,style:v4}),p&&w_.createPortal(s,p),S&&p&&(0,Kl.jsx)(pd,{"data-type":"outside",ref:h,onFocus:P=>{if(ql(P,p))b.current?.focus();else{let I=x?x.domReference:null;Oh(I)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ke(be.focusOut,P.nativeEvent))}}})]})]})})});function S4(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var k4=f(()=>{"use strict"});var Xl,gte,hte,bte,Ba,Cr,Ds=f(()=>{"use strict";"use client";Xl=l(D(),1),gte=l(T(),1),hte=Xl.createContext(null),bte=Xl.createContext(null),Ba=()=>Xl.useContext(hte)?.id||null,Cr=e=>{let t=Xl.useContext(bte);return e??t}});function xte(e,t){let n=ot(mt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Ai(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function __(){Ha=Ha.filter(e=>e.deref()?.isConnected)}function C4(e){__(),e&&on(e)!=="body"&&(Ha.push(new WeakRef(e)),Ha.length>R4&&(Ha=Ha.slice(-R4)))}function E4(){return __(),Ha[Ha.length-1]?.deref()}function yte(e){return e?Ah(e)?e:Vu(e)[0]||e:null}function T4(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=m_(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Ah(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Uu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:p="",nextFocusableElement:u,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:w}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:k,dataRef:v}=t.context,R=ne(()=>v.current.floatingContext?.nodeId),S=r===!1,C=Nu(x)&&S,P=wt(r),I=wt(i),O=wt(s),_=wt(p),M=wt(b),E=Cr(h),A=v_(),N=On.useRef(!1),L=On.useRef(!1),j=On.useRef(!1),B=On.useRef(null),H=On.useRef(""),V=On.useRef(""),W=On.useRef(null),U=On.useRef(null),X=So(W,g,A?.beforeInsideRef),z=So(U,A?.afterInsideRef),G=St(),J=St(),q=ro(),ce=A!=null,ie=Ul(y),ye=ne((re=ie)=>re?Vu(re):[]),Ce=ne(()=>w?.().filter(re=>re!=null)??[]);On.useEffect(()=>{if(o||!d)return;function re(de){de.key==="Tab"&&Se(ie,bn(Oe(ie)))&&ye().length===0&&!C&&Eo(de)}let _e=Oe(ie);return De(_e,"keydown",re)},[o,ie,d,C,ye]),On.useEffect(()=>{if(o||!b)return;let re=Oe(ie);function _e(){j.current=!1}function de(pe){let Q=mt(pe),we=Ce(),Z=Se(y,Q)||Se(x,Q)||Se(A?.portalNode,Q)||we.some(fe=>fe===Q||Se(fe,Q));j.current=!Z,V.current=pe.pointerType||"keyboard",Jr(Q,`[${Hh}]`)&&(L.current=!0,J.start(0,()=>{L.current=!1}))}function Y(){V.current="keyboard"}return Wn(De(re,"pointerdown",de,!0),De(re,"pointerup",_e,!0),De(re,"pointercancel",_e,!0),De(re,"keydown",Y,!0),_e)},[o,y,x,ie,b,A,J,Ce]),On.useEffect(()=>{if(o||!c)return;let re=Oe(ie);function _e(){L.current=!0,J.start(0,()=>{L.current=!1})}function de(we){let Z=mt(we);Ah(Z)&&(B.current=Z)}function Y(we){let Z=we.relatedTarget,fe=we.currentTarget,Ae=mt(we);d&&Z==null&&Ae!=null&&Se(y,Ae)&&C4(Ae),queueMicrotask(()=>{let je=R(),$=t.context.triggerElements,oe=Ce(),se=Z?.hasAttribute(Di("focus-guard"))&&[W.current,U.current,A?.beforeInsideRef.current,A?.afterInsideRef.current,A?.beforeOutsideRef.current,A?.afterOutsideRef.current,Zr(m),Zr(u)].includes(Z),te=!(Se(x,Z)||Se(y,Z)||Se(Z,y)||Se(A?.portalNode,Z)||oe.some(me=>me===Z||Se(me,Z))||$.hasMatchingElement(me=>Se(me,Z))||se||E&&(Rr(E.nodesRef.current,je).find(me=>Se(me.context?.elements.floating,Z)||Se(me.context?.elements.domReference,Z))||h_(E.nodesRef.current,je).find(me=>[me.context?.elements.floating,Ul(me.context?.elements.floating)].includes(Z)||me.context?.elements.domReference===Z)));if(fe===x&&ie&&T4(ie),a&&fe!==x&&!Gl(Ae)&&bn(re)===re.body){if(Ze(ie)&&(ie.focus(),a==="popup")){q.request(()=>{ie.focus()});return}let me=ye(),Ye=B.current,Ue=(Ye&&me.includes(Ye)?Ye:null)||me[me.length-1]||ie;Ze(Ue)&&Ue.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&Z&&te&&!L.current&&(C||Z!==E4())&&(N.current=!0,t.setOpen(!1,ke(be.focusOut,we)))})}function pe(){j.current||(v.current.insideReactTree=!0,G.start(0,()=>{v.current.insideReactTree=!1}))}let Q=Ze(x)?x:null;if(!(!y&&!Q))return Wn(Q&&De(Q,"focusout",Y),Q&&De(Q,"pointerdown",_e),y&&De(y,"focusin",de),y&&De(y,"focusout",Y),y&&A&&De(y,"focusout",pe,!0))},[o,x,y,ie,d,E,A,t,c,a,ye,C,R,v,G,J,q,u,m,Ce]),On.useEffect(()=>{if(o||!y||!b)return;let re=Array.from(A?.portalNode?.querySelectorAll(`[${Di("portal")}]`)||[]),de=(E?h_(E.nodesRef.current,R()):[]).find(fe=>Nu(fe.context?.elements.domReference||null))?.context?.elements.domReference,pe=[...[y,...re,W.current,U.current,A?.beforeOutsideRef.current,A?.afterOutsideRef.current,...Ce()],de,Zr(m),Zr(u),C?x:null].filter(fe=>fe!=null),Q=y_(pe,{ariaHidden:d||C,mark:!1}),we=[y,...re].filter(fe=>fe!=null),Z=y_(we);return()=>{Z(),Q()}},[b,o,x,y,d,A,C,E,R,u,m,Ce]),K(()=>{if(!b||o||!Ze(ie))return;H.current="",V.current="";let re=Oe(ie),_e=bn(re);queueMicrotask(()=>{let de=P.current,Y=typeof de=="function"?de(_.current||""):de;if(Y===void 0||Y===!1||Se(ie,_e))return;let Q=null,we=()=>(Q==null&&(Q=ye(ie)),Q[0]||ie),Z;Y===!0||Y===null?Z=we():Z=Zr(Y),Z=Z||we();let fe=Se(ie,bn(re)),Ae=v.current.openEvent,je=Ae?.type==="mousedown"&&Ai(Ae);gd(Z,{sync:je,preventScroll:Z===ie,shouldFocus(){if(!M.current)return!1;if(fe)return!0;let $=bn(re);return!($!==Z&&Se(ie,$))}})})},[o,b,ie,ye,P,_,M,v]);let le=On.useRef(null);K(()=>{if(o||!ie){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let re=Oe(ie),_e=bn(re),de=_.current==null;C4(_e);function Y(Q){if(Q.open||(H.current=xte(Q.nativeEvent,V.current)),(Q.reason===be.focusOut&&Q.triggerElement?.hasAttribute(Di("focus-guard"))||Q.reason===be.triggerHover&&Q.nativeEvent.type==="mouseleave")&&(N.current=!0),Q.reason===be.outsidePress)if(Q.nested)N.current=!1;else if(Ai(Q.nativeEvent)||ad(Q.nativeEvent))N.current=!1;else{let we=!1;Oe(ie).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?N.current=!1:N.current=!0}}k.on("openchange",Y);function pe(Q){let we=I.current,Z=typeof we=="function"?we(Q):we;if(Z===void 0||Z===!1)return null;Z===null&&(Z=!0);let fe=x?.isConnected?x:null,Ae=_e?.isConnected&&on(_e)!=="body"?_e:null,je=de?Ae||fe:fe||Ae;return je||(je=E4()||null),typeof Z=="boolean"?je:Zr(Z)||je||null}return()=>{k.off("openchange",Y);let Q=bn(re),we=Ce(),Z=Se(y,Q)||we.some(oe=>oe===Q||Se(oe,Q))||E&&Rr(E.nodesRef.current,R(),!1).some(oe=>Se(oe.context?.elements.floating,Q)),fe=I.current,Ae=H.current,je=pe(Ae),$={cancelled:!1};le.current=$,queueMicrotask(()=>{le.current===$&&(le.current=null);let oe=yte(je),se=O.current??typeof fe!="boolean";if(!$.cancelled&&fe&&!N.current&&Ze(oe)&&(!(!se&&oe!==Q&&Q!==re.body)||Z)){let te={preventScroll:!0};Ae==="keyboard"&&(te.focusVisible=!0),oe.focus(te)}N.current=!1})}},[o,y,ie,I,O,_,k,E,x,R,Ce]),K(()=>{if(!vt.engine.webkit||b||!y)return;let re=bn(Oe(y));!Ze(re)||!Ns(re)||Se(y,re)&&re.blur()},[b,y]),K(()=>{if(!(o||!A))return A.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{A.setFocusManagerState(null)}},[o,A,d,b,t,c,x]),K(()=>{if(!(o||!ie))return T4(ie),()=>{queueMicrotask(__)}},[o,ie]);let he=!o&&(d?!C:!0)&&(ce||d);return(0,zu.jsxs)(On.Fragment,{children:[he&&(0,zu.jsx)(pd,{"data-type":"inside",ref:X,onFocus:re=>{if(d){let _e=ye();gd(_e[_e.length-1])}else A?.portalNode&&(N.current=!1,ql(re,A.portalNode)?Oh(x)?.focus():Zr(m??A.beforeOutsideRef)?.focus())}}),n,he&&(0,zu.jsx)(pd,{"data-type":"inside",ref:z,onFocus:re=>{d?gd(ye()[0]):A?.portalNode&&(c&&(N.current=!0),ql(re,A.portalNode)?Lh(x)?.focus():Zr(u??A.afterOutsideRef)?.focus())}})]})}var On,zu,R4,Ha,P4=f(()=>{"use strict";"use client";On=l(D(),1);It();Mi();Wl();Ol();Aa();dt();He();zn();Sr();Ci();hn();p_();so();kr();Dh();md();fd();At();Ot();Bu();b_();b4();jh();Ds();Yl();C0();zu=l(T(),1);R4=20,Ha=[]});function $u(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=be.triggerPress}=t,c=e.context.dataRef,p=Wu.useRef(void 0),u=ro(),m=St(),g=Wu.useMemo(()=>{function h(b,x,y,k){let v=ke(d,x,y);b&&k==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function w(b,x,y){let k=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:k&&(typeof s=="function"?s():s)?!y(k.type):!1}return{onPointerDown(b){p.current=Ko(b.pointerType,!0)&&ad(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=p.current,y=b.nativeEvent,k=e.select("open");if(b.button!==0||o==="click"||Ko(x,!0)&&i)return;let v=w(k,b.currentTarget,P=>P==="click"||P==="mousedown"),R=mt(y),S=Ns(R);if(S||x==="virtual"){h(v,y,S?R:b.currentTarget,x);return}let C=b.currentTarget;u.request(()=>{h(v,y,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=p.current;if(o==="mousedown"&&x){p.current=void 0;return}if(Ko(x,!0)&&i)return;let y=e.select("open"),k=w(y,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(k,b.nativeEvent,b.currentTarget,x)},onKeyDown(){p.current=void 0}}},[c,o,i,d,e,s,r,u,m,a]);return Wu.useMemo(()=>n?{reference:g}:nt,[n,g])}var Wu,I4=f(()=>{"use strict";"use client";Wu=l(D(),1);Ci();zn();zt();so();kr();At();Ot()});function wte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,p=t.axis==="x"?i.height:0,u=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),u-=n||0,m-=o||0,(!r||d)&&(u=s&&t.x!=null?t.x:u,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:p,x:u,y:m,top:m,right:u+c,bottom:m+p,left:u}}}}function N4(e){return e!=null&&e.clientX!=null}function S_(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Po.useRef(!1),c=Po.useRef(null),[p,u]=Po.useState(),[m,g]=Po.useState([]),h=ne(k=>{e.set("positionReference",k)}),w=ne((k,v,R)=>{d.current||a.current.openEvent&&!N4(a.current.openEvent)||e.set("positionReference",wte(R??s,{x:k,y:v,axis:o,dataRef:a,pointerType:p}))}),b=ne(k=>{r?c.current||(w(k.clientX,k.clientY,k.currentTarget),g([])):w(k.clientX,k.clientY,k.currentTarget)}),x=Ko(p)?i:r;Po.useEffect(()=>{if(!n){h(s);return}if(!x)return;function k(){c.current?.(),c.current=null}let v=ot(i);function R(S){let C=mt(S);Se(i,C)?k():w(S.clientX,S.clientY)}return!a.current.openEvent||N4(a.current.openEvent)?c.current=De(v,"mousemove",R):h(s),k},[x,n,i,a,s,e,w,h,m]),Po.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Po.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Po.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=Po.useMemo(()=>{function k(v){u(v.pointerType)}return{onPointerDown:k,onPointerEnter:k,onMouseMove:b,onMouseEnter:b}},[b]);return Po.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Po,M4=f(()=>{"use strict";"use client";Po=l(D(),1);Mi();dt();It();so();kr()});function vte(){return!1}function _te(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Zl(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=vte,bubbles:a,externalTree:d}=t,c=e.useState("open"),p=e.useState("floatingElement"),{dataRef:u,events:m}=e.context,g=Cr(d),h=ne(typeof r=="function"?r:()=>!1),w=typeof r=="function"?h:r,b=w!==!1,x=ne(()=>i),{escapeKey:y,outsidePress:k}=_te(a),v=$n.useRef(!1),R=$n.useRef(!1),S=$n.useRef(!1),C=$n.useRef(!1),P=$n.useRef(!1),I=$n.useRef(""),O=$n.useRef(null),_=St(),M=St(),E=St(),A=ne(()=>{M.clear(),u.current.insideReactTree=!1}),N=ne(z=>{let G=u.current.floatingContext?.nodeId;return(g?Rr(g.nodesRef.current,G):[]).some(q=>q.context?.open&&!q.context.dataRef.current[z])}),L=ne(z=>kh(z,e.select("floatingElement"))||kh(z,e.select("domReferenceElement"))),j=ne(z=>{s()&&e.setOpen(!1,ke(be.triggerPress,z.nativeEvent))}),B=ne(z=>{if(!c||!n||!o||z.key!=="Escape")return;let G=BN(z)?z.nativeEvent:z;if(P.current||G.isComposing||!y&&N("__escapeKeyBubbles"))return;let J=ke(be.escapeKey,G);e.setOpen(!1,J),J.isCanceled||z.preventDefault(),!y&&!J.isPropagationAllowed&&z.stopPropagation()}),H=ne(()=>{u.current.insideReactTree=!0,M.start(0,A)}),V=ne(z=>{if(!c||!n||z.button!==0)return;let G=mt(z.nativeEvent);Se(e.select("floatingElement"),G)&&(v.current||(v.current=!0,R.current=!1))}),W=ne(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(R.current=!0)});$n.useEffect(()=>{function z(G){G.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),$n.useEffect(()=>A,[A]),$n.useEffect(()=>{if(!c||!n)return c||(C.current=!1,P.current=!1,I.current="",O.current=null),A;u.current.__escapeKeyBubbles=y,u.current.__outsidePressBubbles=k;let z=new io,G=Oe(p);function J(){E.clear(),P.current=!0}function q(){P.current=!0,E.start(vt.engine.webkit?5:0,()=>{P.current=!1})}function ce(){S.current=!0,z.start(0,()=>{S.current=!1})}function ie(){v.current=!1,R.current=!1}function ye(){let $=I.current,oe=$==="pen"||!$?"mouse":$,se=x(),te=typeof se=="function"?se():se;return typeof te=="string"?te:te[oe]}function Ce($){let oe=ye();return oe==="intentional"&&$.type!=="click"||oe==="sloppy"&&$.type==="click"}function le($){let oe=u.current.floatingContext?.nodeId,se=g&&Rr(g.nodesRef.current,oe).some(te=>kh($,te.context?.elements.floating));return L($)||se}function he($){if(Ce($)){$.type!=="click"&&!L($)&&(z.clear(),S.current=!1),A();return}if(u.current.insideReactTree){A();return}let oe=mt($),se=`[${Di("inert")}]`,te=Fe(oe)?oe.getRootNode():null,me=Array.from((qo(te)?te:Oe(e.select("floatingElement"))).querySelectorAll(se)),Ye=e.context.triggerElements;if(oe&&(Ye.hasElement(oe)||Ye.hasMatchingElement(Qe=>Se(Qe,oe))))return;let Ue=Fe(oe)?oe:null;for(;Ue&&!Ni(Ue);){let Qe=Pi(Ue);if(Ni(Qe)||!Fe(Qe))break;Ue=Qe}if(!(me.length&&Fe(oe)&&!WN(oe)&&!Se(oe,e.select("floatingElement"))&&me.every(Qe=>!Se(Ue,Qe)))){if(Ze(oe)&&!("touches"in $)){let Qe=Ni(oe),Ft=gn(oe),_n=/auto|scroll/,Qn=Qe||_n.test(Ft.overflowX),jo=Qe||_n.test(Ft.overflowY),lt=Qn&&oe.clientWidth>0&&oe.scrollWidth>oe.clientWidth,eo=jo&&oe.clientHeight>0&&oe.scrollHeight>oe.clientHeight,to=Ft.direction==="rtl",zo=eo&&(to?$.offsetX<=oe.offsetWidth-oe.clientWidth:$.offsetX>oe.clientWidth),qt=lt&&$.offsetY>oe.clientHeight;if(zo||qt)return}if(!le($)){if(ye()==="intentional"){if($.detail!==0&&!Ai($)&&!C.current)return;if(S.current){z.clear(),S.current=!1;return}}typeof w=="function"&&!w($)||N("__outsidePressBubbles")||(e.setOpen(!1,ke(be.outsidePress,$)),A())}}}function re($){ye()!=="sloppy"||$.pointerType==="touch"||!e.select("open")||!n||L($)||he($)}function _e($){if(ye()!=="sloppy"||!e.select("open")||!n||L($))return;let oe=$.touches[0];oe&&(O.current={startTime:Date.now(),startX:oe.clientX,startY:oe.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},_.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function de($,oe){let se=mt($);if(!se)return;let te=De(se,$.type,()=>{oe($),te()})}function Y($){I.current="touch",de($,_e)}function pe($){_.clear(),$.type==="pointerdown"&&($.button===0&&(C.current=!0),I.current=$.pointerType),!($.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&de($,oe=>{oe.type==="pointerdown"?re(oe):he(oe)})}function Q($){if($.type==="pointercancel"&&(C.current=!1),!v.current)return;let oe=R.current;if(ie(),ye()==="intentional"){if($.type==="pointercancel"){oe&&ce();return}if(!le($)){if(oe){ce();return}typeof w=="function"&&!w($)||(z.clear(),S.current=!0,A())}}}function we($){if(ye()!=="sloppy"||!O.current||L($))return;let oe=$.touches[0];if(!oe)return;let se=Math.abs(oe.clientX-O.current.startX),te=Math.abs(oe.clientY-O.current.startY),me=Math.sqrt(se*se+te*te);me>5&&(O.current.dismissOnTouchEnd=!0),me>10&&(he($),_.clear(),O.current=null)}function Z($){de($,we)}function fe($){ye()!=="sloppy"||!O.current||L($)||(O.current.dismissOnTouchEnd&&he($),_.clear(),O.current=null)}function Ae($){de($,fe)}let je=Wn(o&&Wn(De(G,"keydown",B),De(G,"compositionstart",J),De(G,"compositionend",q)),b&&Wn(De(G,"click",pe,!0),De(G,"pointerdown",pe,!0),De(G,"pointerup",Q,!0),De(G,"pointercancel",Q,!0),De(G,"mousedown",pe,!0),De(G,"mouseup",Q,!0),De(G,"touchstart",Y,{capture:!0,passive:!0}),De(G,"touchmove",Z,{capture:!0,passive:!0}),De(G,"touchend",Ae,{capture:!0,passive:!0})));return()=>{je(),z.clear(),ie(),S.current=!1}},[u,p,o,b,w,c,n,y,k,B,A,x,N,L,g,e,_,E]);let U=$n.useMemo(()=>({onKeyDown:B,onPointerDown:j,onClick:j}),[B,j]),X=$n.useMemo(()=>({onKeyDown:B,onPointerDown:W,onMouseDown:W,onClickCapture:H,onMouseDownCapture(z){H(),V(z)},onPointerDownCapture(z){H(),V(z)},onMouseUpCapture:H,onTouchEndCapture:H,onTouchMoveCapture:H}),[B,H,V,W]);return $n.useMemo(()=>n?{reference:U,floating:X,trigger:U}:{},[n,U,X])}var $n,A4=f(()=>{"use strict";"use client";$n=l(D(),1);Mi();Wl();hn();dt();zn();It();Sr();Ds();At();Ot();Bu();so();kr();md()});var O4=f(()=>{"use strict"});var hd,zh=f(()=>{"use strict";fn();At();Ot();hd=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(it(99,this.componentName,t,this.componentName));n.setOpen(!0,ke(be.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ke(be.imperativeAction))}}});function L4(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),p=s;return t.useSyncedValue("floatingId",r),K(()=>{let u={open:a,floatingId:r,referenceElement:d,floatingElement:c};Fe(d)&&(u.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(u.positionReference=d),o.update(u)},[a,r,d,c,o]),o.context.onOpenChange=p,o.context.nested=i,o}var D4=f(()=>{"use strict";"use client";He();It()});function Uh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=ne(r),{mounted:d,setMounted:c,transitionStatus:p}=Ei(t,!1,!1,s),u=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=k_.useRef(d),g=k_.useRef(!1),h=lh(),w=()=>{m.current=!1,c(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&w())});let b=ne(()=>{if(m.current){if(t){g.current=!0,h();return}w()}});return ko({enabled:d&&!t&&!u,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:p,preventUnmountingOnClose:u,forceUnmount:b}}var k_,R_=f(()=>{"use strict";"use client";k_=l(D(),1);dt();He();V0();od();Ia()});function H4(e){return t=>t==="touch"?e.current:!0}function Wh(e,t=!1){let n=Na(),o=Ba()!=null,r=ft(()=>e(n,o)).current;return L4({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function $h({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function V4(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function Ste(e,t){let n=C_.useRef(null);return ne(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),V4(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),V4(t))})}function E_(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function T_(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function F4(e,t,n,o={}){let r=n.reason,i=r===be.triggerHover,s=t&&r===be.triggerFocus,a=!t&&(r===be.triggerPress||r===be.escapeKey),d=T_(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let p=E_(e.state,t,n.trigger,d()),u={...o.extraState,...p};s?u.instantType="focus":a?u.instantType="dismiss":i&&(u.instantType=void 0),e.update(u)};i?B4.flushSync(c):c()}function Gh(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=Ste(e,n),s=ne(d=>{let c=n.select("open"),p=n.select("activeTriggerId");if(p===e){let u={activeTriggerElement:d,...c?o:null};n.update(u);return}if(p==null&&c&&!n.state.openedWithoutTrigger){let u={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(u)}}),a=ne(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function qh(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=C_.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let p=e.select("activeTriggerId"),u=null;if(p){let m=e.context.triggerElements.getById(p);if(m)o.current=p,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===p?u=p:o.current=null)}}else o.current=null;if(!u&&!p&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),u&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===u&&!e.context.triggerElements.getById(u)){let m=ke(be.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function Yh(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=Uh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ft(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Kh(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:nt,inactiveTriggerProps:nt,popupProps:nt})},[e])}function j4(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var C_,B4,bd,P_=f(()=>{"use strict";"use client";C_=l(D(),1),B4=l(yr(),1);zt();Su();dt();He();jn();vh();Ds();D4();R_();At();Ot();bd={tabIndex:-1,[Eu]:""}});var Vi,z4=f(()=>{"use strict";Vi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var U4=f(()=>{"use strict"});function Gu(){return{s:Cte,v:void 0,o:null,p:null}}function Ete(e){return e instanceof $4?e.deref():e}function Tte(e,t={}){let n=Gu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,p=!1;function u(){a>=r&&(s=n,n=Gu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,y=h;x<y;x++){let k=arguments[x];if(typeof k=="function"||typeof k=="object"&&k!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let R=v.get(k);R===void 0?(g=Gu(),v.set(k,g)):g=R}else{let v=g.p;v===null&&(g.p=v=new Map);let R=v.get(k);R===void 0?(g=Gu(),v.set(k,g),a++):g=R}}if(g.s===Xh)return g.v;if(s!==null){let x=s;for(let y=0,k=h;y<k;y++){let v=arguments[y],R;if(typeof v=="function"||typeof v=="object"&&v!==null){let S=x.o;R=S!==null?S.get(v):void 0}else{let S=x.p;R=S!==null?S.get(v):void 0}if(R===void 0){x=null;break}x=R}if(x!==null&&x.s===Xh){let y=g;return y.s=Xh,y.v=x.v,u(),x.v}}let w=g,b=e.apply(null,arguments);if(c++,o){let x=Ete(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new $4(b):b}return w.s=Xh,w.v=b,i&&u(),b}return m.clearCache=()=>{n=Gu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function Pte(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Ite(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function Nte(e){let t=Array.isArray(e[0])?e[0]:e;return Ite(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function G4(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),Pte(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let p={...n,...d},{memoize:u,memoizeOptions:m=[],argsMemoize:g=Tte,argsMemoizeOptions:h=[]}=p,w=W4(m),b=W4(h),x=Nte(r),y=u(function(){return i++,c.apply(null,arguments)},...w),k=!0,v=g(function(){s++;let{length:S}=x,C=new Array(S);for(let P=0;P<S;P++)C[P]=x[P].apply(null,arguments);return a=y.apply(null,C),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:u,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function Mte(e){let t;return{get(n){return t&&e(t.key,n)?t.value:I_},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function Ate(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return I_}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:p}=c;for(let u=0;u<p;u++){let m=c[u];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function Lte(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function N_(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=Ote,maxSize:r=1,resultEqualityCheck:i}=n,s=Lte(o),a=0,d=r<=1?Mte(s):Ate(r,s);function c(){let p=d.get(arguments);if(p===I_){if(p=e.apply(null,arguments),a++,i){let u=d.findMatchingEntry(p,i);u&&(p=u.value,a!==0&&a--)}d.put(arguments,p)}return p}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var kte,Rte,$4,Cte,Xh,I_,W4,Ote,M_=f(()=>{"use strict";kte=class{constructor(e){this.value=e}deref(){return this.value}},Rte=()=>typeof WeakRef>"u"?kte:WeakRef,$4=Rte(),Cte=0,Xh=1;I_=Symbol("NOT_FOUND");W4=e=>Array.isArray(e)?e:[e];Ote=(e,t)=>e===t});var q4=f(()=>{"use strict";M_()});var Y4,Dte,Vte,qye,K4=f(()=>{"use strict";fn();M_();q4();Y4={maxSize:1,equalityCheck:Object.is},Dte=G4({memoize:N_,memoizeOptions:Y4}),Vte=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...Y4,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[u=>u,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(it(2));return(u,m,g,h)=>{let w=u.__cacheKey__;w||(w={id:i},u.__cacheKey__=w,i+=1);let b=r.get(w);if(!b){let x=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>y[0],s];break}case 2:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(x=[...x,n]),b=Dte(...x),b.selectorArgs=y,r.set(w,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(u);case 1:return b(u,m);case 2:return b(u,m,g);default:return b(u,m,g,h)}}}},qye=Vte()});var Z4=bt(X4=>{"use strict";var xd=D();function Bte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Hte=typeof Object.is=="function"?Object.is:Bte,Fte=xd.useState,jte=xd.useEffect,zte=xd.useLayoutEffect,Ute=xd.useDebugValue;function Wte(e,t){var n=t(),o=Fte({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return zte(function(){r.value=n,r.getSnapshot=t,A_(r)&&i({inst:r})},[e,n,t]),jte(function(){return A_(r)&&i({inst:r}),e(function(){A_(r)&&i({inst:r})})},[e]),Ute(n),n}function A_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Hte(e,n)}catch{return!0}}function $te(e,t){return t()}var Gte=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?$te:Wte;X4.useSyncExternalStore=xd.useSyncExternalStore!==void 0?xd.useSyncExternalStore:Gte});var qu=bt((Xye,J4)=>{"use strict";J4.exports=Z4()});var eM=bt(Q4=>{"use strict";var Zh=D(),qte=qu();function Yte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Kte=typeof Object.is=="function"?Object.is:Yte,Xte=qte.useSyncExternalStore,Zte=Zh.useRef,Jte=Zh.useEffect,Qte=Zh.useMemo,ene=Zh.useDebugValue;Q4.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Zte(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Qte(function(){function d(g){if(!c){if(c=!0,p=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return u=h}return u=g}if(h=u,Kte(p,g))return h;var w=o(g);return r!==void 0&&r(h,w)?(p=g,h):(p=g,u=w)}var c=!1,p,u,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=Xte(e,i[0],i[1]);return Jte(function(){s.hasValue=!0,s.value=a},[a]),ene(a),a}});var nM=bt((Jye,tM)=>{"use strict";tM.exports=eM()});function rM(){return L_}function iM(e){O_.push(e)}function Yu(e){let t=(n,o)=>{let r=ft(tne).current,i;try{L_=r;for(let s of O_)s.before(r);i=e(n,o);for(let s of O_)s.after(r);r.didInitialize=!0}finally{L_=void 0}return i};return t.displayName=e.displayName||e.name,t}function Jh(e){return oM.forwardRef(Yu(e))}function tne(){return{didInitialize:!1}}var oM,O_,L_,yd=f(()=>{"use strict";oM=l(D(),1);jn();O_=[]});function Qh(e,t,n,o,r){return one(e,t,n,o,r)}function rne(e,t,n,o,r){let i=sM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,D_.useSyncExternalStore)(e.subscribe,i,i)}function ine(e,t,n,o,r){let i=rM();if(!i)return rne(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function sne(e,t,n,o,r){return(0,aM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var sM,D_,aM,nne,one,eb=f(()=>{"use strict";sM=l(D(),1),D_=l(qu(),1),aM=l(nM(),1);Xg();yd();nne=ed(19),one=nne?ine:sne;iM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,D_.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var tb,V_=f(()=>{"use strict";eb();tb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Qh(this,t,n,o,r)}}});var Jl,Er,lM=f(()=>{"use strict";"use client";Jl=l(D(),1);V_();eb();dt();He();zt();Er=class extends tb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Jl.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Jl.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Jl.useDebugValue(t),Qh(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Jl.useDebugValue(t);let o=ne(n??tt);this.context[t]=o}useStateSetter(t){let n=Jl.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var nb,ane,lne,cM,dM=f(()=>{"use strict";"use client";nb=l(D(),1),ane=l(yr(),1),lne=l(qu(),1),cM=l(T(),1)});var wd=f(()=>{"use strict";U4();K4();eb();V_();lM();dM()});var Vs=f(()=>{"use strict";so();md();kr();fd();Dh()});var cne,vd,B_=f(()=>{"use strict";wd();k4();Vs();cne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},vd=class extends Er{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:S4(),nested:o,triggerElements:i},cne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&HN(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function rb(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new vd({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:nt,inactiveTriggerProps:nt,popupProps:nt}}function uM(e,t){return t!==void 0&&ob(e)&&Ku(e)===t}function dne(e,t){return uM(e,t)?!0:t!==void 0&&ob(e)&&Ku(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Ku,ob,pM,ib,fM=f(()=>{"use strict";zt();B_();Ku=e=>e.triggerIdProp??e.activeTriggerId,ob=e=>e.openProp??e.open,pM=e=>(e.popupElement?.id??e.floatingId)||void 0;ib={open:ob,mounted:e=>e.mounted,transitionStatus:e=>ob(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Ku,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:pM,isTriggerActive:(e,t)=>t!==void 0&&Ku(e)===t,isOpenedByTrigger:(e,t)=>uM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Ku(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>dne(e,t)?pM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function sb(e){let t=H_.useCallback(o=>e===void 0?tt:e.subscribeStore(o),[e]),n=H_.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,mM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var H_,mM,gM=f(()=>{"use strict";"use client";H_=l(D(),1),mM=l(qu(),1);zt()});var Tr=f(()=>{"use strict";O4();zh();P_();z4();fM();gM()});function F_(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Na(),i=Ba()!=null,s=ft(()=>new vd({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Vi,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=Fe(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var hM=f(()=>{"use strict";"use client";It();Su();He();jn();Tr();Ds();B_()});function z_(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Bi.useRef(!1),a=Bi.useRef(null),d=Bi.useRef(!0),c=St();Bi.useEffect(()=>{let u=e.select("domReferenceElement");if(!n)return;let m=ot(u);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ze(b)&&b===bn(Oe(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function w(){d.current=!1}return Wn(De(m,"blur",g),j_&&De(m,"keydown",h,!0),j_&&De(m,"pointerdown",w,!0))},[e,n]),Bi.useEffect(()=>{if(!n)return;function u(m){if(m.reason===be.triggerPress||m.reason===be.escapeKey){let g=e.select("domReferenceElement");Fe(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",u),()=>{r.off("openchange",u)}},[r,n,e]);let p=Bi.useMemo(()=>{function u(){s.current=!1,a.current=null}return{onMouseLeave(){u()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;u()}let h=mt(m.nativeEvent);if(Fe(h)){if(j_&&!m.relatedTarget){if(!d.current&&!Ns(h))return}else if(!$N(h))return}let w=Oa(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&w||!o){e.setOpen(!0,ke(be.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,ke(be.triggerFocus,b,x))})},onBlur(m){u();let g=m.relatedTarget,h=m.nativeEvent,w=Fe(g)&&g.hasAttribute(Di("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=bn(Oe(b));!g&&x===b||Se(i.current.floatingContext?.refs.floating.current,x)||Se(b,x)||w||Oa(g??x,e.context.triggerElements)||e.setOpen(!1,ke(be.triggerFocus,h))})}}},[i,o,e,c]);return Bi.useMemo(()=>n?{reference:p,trigger:p}:{},[n,p])}var Bi,j_,bM=f(()=>{"use strict";"use client";Bi=l(D(),1);Mi();Sr();Wl();hn();zn();It();Bu();so();At();Ot();j_=vt.os.mac&&vt.engine.webkit});function _d(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&ab.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),ab.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function lb(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=ab.get(n);i&&i!==e&&_d(i),_d(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,ab.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Sd(e){let t=e.context.dataRef.current,n=ft(()=>t.hoverInteractionState??U_.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),td(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var U_,ab,cb=f(()=>{"use strict";"use client";Jg();jn();zn();Vs();U_=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new io;restTimeout=new io;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},ab=new WeakMap});function $_(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Cr(),p=Ba(),u=Sd(e),m=St(),g=ne(()=>Rh(d.current.openEvent?.type,u.interactedInside)),h=ne(()=>GN(d.current.openEvent?.type)),w=ne(()=>{_d(u)});K(()=>{i||(u.pointerType=void 0,u.restTimeoutPending=!1,u.interactedInside=!1,w())},[i,u,w]),W_.useEffect(()=>w,[w]),K(()=>{if(n&&i&&u.handleCloseOptions?.blockPointerEvents&&h()&&Fe(a)&&s){let b=a,x=s,y=Oe(s),k=c?.nodesRef.current.find(C=>C.id===p)?.context?.elements.floating;k&&(k.style.pointerEvents="");let v=u.pointerEventsScopeElement!==x?u.pointerEventsScopeElement:null,R=k!==x?k:null,S=u.handleCloseOptions?.getScope?.()??v??R??Jr(b,"[data-rootownerid]")??y.body;return lb(u,{scopeElement:S,referenceElement:b,floatingElement:x}),()=>{w()}}},[n,i,a,s,u,h,c,p,w]),W_.useEffect(()=>{if(!n)return;function b(){return!!(c&&p&&Rr(c.nodesRef.current,p).length>0)}function x(C){let P=ei(o,"close",u.pointerType),I=()=>{e.setOpen(!1,ke(be.triggerHover,C)),c?.events.emit("floating.closed",C)};P?u.openChangeTimeout.start(P,I):(u.openChangeTimeout.clear(),I())}function y(C){let P=mt(C);if(!a_(P)){u.interactedInside=!1;return}u.interactedInside=Jr(P,"[aria-haspopup]")!=null}function k(){u.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",R),w()}function v(C){if(b()&&c){c.events.on("floating.closed",R);return}if(Oa(C.relatedTarget,e.context.triggerElements))return;let P=d.current.floatingContext?.nodeId??r,I=C.relatedTarget;if(!(c&&P&&Fe(I)&&Rr(c.nodesRef.current,P,!1).some(_=>Se(_.context?.elements.floating,I)))){if(u.handler){u.handler(C);return}w(),h()&&!g()&&x(C)}}function R(C){!c||!p||b()||m.start(0,()=>{c.events.off("floating.closed",R),e.setOpen(!1,ke(be.triggerHover,C)),c.events.emit("floating.closed",C)})}let S=s;return Wn(S&&De(S,"mouseenter",k),S&&De(S,"mouseleave",v),S&&De(S,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",R)})},[n,s,e,d,o,r,h,g,w,u,c,p,m])}var W_,xM=f(()=>{"use strict";"use client";W_=l(D(),1);Mi();Wl();He();hn();dt();zn();It();At();Ot();Ds();so();md();cb();Mu()});function G_(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=pne,externalTree:c,isActiveTrigger:p=!0,getHandleCloseContext:u,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:w,events:b}=e.context,x=Cr(c),y=Sd(e),k=Fa.useRef(!1),v=wt(r),R=wt(o),S=wt(s),C=wt(n),P=wt(g),I=wt(m),O=ne(()=>Rh(w.current.openEvent?.type,y.interactedInside)),_=ne(()=>P.current?.()!==!1),M=ne((N,L,j)=>{let B=e.context.triggerElements;if(B.hasElement(L))return!N||!Se(N,L);if(!Fe(j))return!1;let H=j;return B.hasMatchingElement(V=>Se(V,H))&&(!N||!Se(N,H))}),E=ne(()=>{if(!y.handler)return;Oe(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),A=ne(()=>{_d(y)});return p&&(y.handleCloseOptions=r?.__options),Fa.useEffect(()=>E,[E]),Fa.useEffect(()=>{if(!n)return;function N(L){L.open?k.current=!1:(k.current=L.reason===be.triggerHover,E(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",N),()=>{b.off("openchange",N)}},[n,b,y,E]),Fa.useEffect(()=>{if(!n)return;function N(W,U=!0){let X=ei(R.current,"close",y.pointerType);X?y.openChangeTimeout.start(X,()=>{e.setOpen(!1,ke(be.triggerHover,W)),x?.events.emit("floating.closed",W)}):U&&(y.openChangeTimeout.clear(),e.setOpen(!1,ke(be.triggerHover,W)),x?.events.emit("floating.closed",W))}let L=d.current??(p?e.select("domReferenceElement"):null);if(!Fe(L))return;function j(W){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Ko(y.pointerType))return;let U=l_(S.current),X=ei(R.current,"open",y.pointerType),z=mt(W),G=W.currentTarget??null,J=e.select("domReferenceElement"),q=G;if(Fe(z)&&!e.context.triggerElements.hasElement(z)){for(let de of e.context.triggerElements.elements())if(Se(de,z)){q=de;break}}Fe(G)&&Fe(J)&&!e.context.triggerElements.hasElement(G)&&Se(G,J)&&(q=J);let ce=q==null?!1:M(J,q,z),ie=e.select("open"),ye=I.current?.()??e.select("transitionStatus")==="ending",Ce=!ie&&ye&&k.current,le=!ce&&Fe(q)&&Fe(J)&&Se(J,q)&&Ce,he=U>0&&!X,re=ce&&(ie||Ce)||le,_e=!ie||ce;if(re){_()&&e.setOpen(!0,ke(be.triggerHover,W,q));return}he||(X?y.openChangeTimeout.start(X,()=>{_e&&_()&&e.setOpen(!0,ke(be.triggerHover,W,q))}):_e&&_()&&e.setOpen(!0,ke(be.triggerHover,W,q)))}function B(W){if(O()){A();return}E();let U=e.select("domReferenceElement"),X=Oe(U);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=w.current.floatingContext??u?.();if(Oa(W.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||y.openChangeTimeout.clear();let J=d.current;y.handler=v.current({...z,tree:x,x:W.clientX,y:W.clientY,onClose(){A(),E(),C.current&&!O()&&J===e.select("domReferenceElement")&&N(W,!0)}}),X.addEventListener("mousemove",y.handler),y.handler(W);return}(y.pointerType==="touch"?!Se(e.select("floatingElement"),W.relatedTarget):!0)&&N(W)}function H(W){Se(L,W.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let V=h?De(L,"mouseout",H):void 0;return a?Wn(De(L,"mousemove",j,{once:!0}),De(L,"mouseenter",j),De(L,"mouseleave",B),V):Wn(De(L,"mouseenter",j),De(L,"mouseleave",B),V)},[E,A,w,R,e,n,v,y,p,M,O,i,a,S,d,x,C,u,I,_,h]),Fa.useMemo(()=>{if(!n)return;function N(L){y.pointerType=L.pointerType}return{onPointerDown:N,onPointerEnter:N,onMouseMove(L){let{nativeEvent:j}=L,B=L.currentTarget,H=e.select("domReferenceElement"),V=e.select("open"),W=M(H,B,L.target);if(i&&!Ko(y.pointerType))return;if(V&&W&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let G=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;lb(y,{scopeElement:G,referenceElement:B,floatingElement:z})}}let U=l_(S.current);if(V&&!W||U===0||!W&&y.restTimeoutPending&&L.movementX**2+L.movementY**2<2)return;y.restTimeout.clear();function X(){if(y.restTimeoutPending=!1,O())return;let z=e.select("open");!y.blockMouseMove&&(!z||W)&&_()&&e.setOpen(!0,ke(be.triggerHover,j,B))}y.pointerType==="touch"?yM.flushSync(()=>{X()}):W&&V?X():(y.restTimeoutPending=!0,y.restTimeout.start(U,X))}}},[n,y,O,M,i,e,S,_])}var Fa,yM,pne,wM=f(()=>{"use strict";"use client";Fa=l(D(),1),yM=l(yr(),1);Mi();Wl();hn();dt();Aa();It();At();Ot();Ds();so();kr();cb();Mu();pne={current:null}});function vM(e){return vt.engine.webkit&&e.movementX===0&&e.movementY===0}function pb(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function db(e,t){return pb(t,e===t_||e===wh,e===Tu||e===Pu)}function q_(e,t,n){return pb(t,e===wh,n?e===Tu:e===Pu)||e==="Enter"||e===" "||e===""}function une(e,t,n){return pb(t,n?e===Tu:e===Pu,e===wh)}function fne(e,t,n,o){let r=n?e===Pu:e===Tu,i=e===t_;return t==="both"||t==="horizontal"&&o?e==="Escape":pb(t,r,i)}function Y_(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:p=!1,virtual:u=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:w=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:y,id:k,resetOnPointerLeave:v=!0,externalTree:R,nestedReturnFocusRef:S,grid:C}=t,P=C!=null,I=e.useState("open"),O=e.useState("floatingElement"),_=e.useState("domReferenceElement"),M=e.context.dataRef,E=Ul(O),A=Nu(_),N=wt(E),L=Ba(),j=Cr(R),B=Ln.useRef(m),H=Ln.useRef(s??-1),V=Ln.useRef(null),W=Ln.useRef(!0),U=ne($=>{r(H.current===-1?null:H.current,$)}),X=Ln.useRef(!!O),z=Ln.useRef(I),G=Ln.useRef(!1),J=Ln.useRef(!1),q=Ln.useRef(null),ce=wt(w),ie=wt(I),ye=wt(s),Ce=wt(v),le=ro(),he=ro(),re=ne(()=>{le.cancel();function $(me){u||(q.current=gd(me,{sync:G.current,preventScroll:!0}))}let oe=n.current[H.current],se=J.current;oe&&$(oe),(G.current?me=>me():me=>le.request(me))(()=>{let me=n.current[H.current]||oe;if(!me)return;oe||$(me),we&&(se||!W.current)&&me.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{M.current.orientation=b},[M,b]),K(()=>{I||(V.current=null),(!I||m!=="auto")&&(B.current=m)},[I,m]),K(()=>{i&&(I&&O?(H.current=s??-1,B.current&&s!=null&&(J.current=!0,U())):X.current&&(H.current=-1,U()))},[i,I,O,s,U]),K(()=>{if(i){if(!I){G.current=!1;return}if(O)if(o==null){if(G.current=!1,ye.current!=null)return;if(X.current&&(H.current=-1,re()),(!z.current||!X.current)&&B.current&&(V.current!=null||B.current===!0&&V.current==null)){let $=0,oe=()=>{n.current[0]==null?($<2&&($?te=>he.request(te):queueMicrotask)(oe),$+=1):(H.current=V.current==null||q_(V.current,x,p)||c?$l(n):ud(n),V.current=null,U())};oe()}}else Os(n.current,o)||(H.current=o,re(),J.current=!1)}},[i,I,O,o,ye,c,n,x,p,U,re,he]),K(()=>{if(!i||O||!j||u||!X.current)return;let $=j.nodesRef.current,oe=$.find(me=>me.id===L)?.context?.elements.floating,se=bn(Oe(_??oe??null)),te=$.some(me=>me.context&&Se(me.context.elements.floating,se));oe&&!te&&W.current&&oe.focus({preventScroll:!0})},[i,O,_,j,L,u]),K(()=>{z.current=I,X.current=!!O});let _e=o!=null,de=ne($=>{if(!ie.current)return;let oe=n.current.indexOf($.currentTarget);oe!==-1&&(H.current!==oe||o!==oe)&&(H.current=oe,U($))}),Y=ne(()=>y??j?.nodesRef.current.find($=>$.id===L)?.context?.dataRef?.current.orientation),pe=ne(()=>$l(n,ce.current)),Q=ne($=>{if(W.current=!1,G.current=!0,$.which===229||!ie.current&&$.currentTarget===N.current)return;if(c&&fne($.key,b,p,P)){db($.key,Y())||Eo($),e.setOpen(!1,ke(be.listNavigation,$.nativeEvent));let me=S?.current??_;Ze(me)&&me.focus();return}o!=null&&o!==H.current&&!Os(n.current,o)&&(H.current=o);let oe=H.current,se=$l(n,w),te=ud(n,w);if(A||($.key==="Home"&&(Eo($),H.current=se,U($)),$.key==="End"&&(Eo($),H.current=te,U($))),C!=null){let me=C($,H.current,n,b,d,p,w,se,te);if(me!=null&&me!==H.current&&(H.current=me,U($)),b==="both")return}if(db($.key,b)){Eo($);let me=bn($.currentTarget.ownerDocument);if(I&&!u&&Se($.currentTarget,me)&&!n.current.some(Qe=>Qe!=null&&Se(Qe,me))){H.current=q_($.key,b,p)?se:te,U($),o===H.current&&re();return}let{index:Ye,wrapped:Ue}=o4(n.current,oe,{decrement:!q_($.key,b,p),loopFocus:d,allowEscape:a,disabledIndices:w,minIndex:se,maxIndex:te});Ue&&(G.current=!1),H.current=Ye,U($)}}),we=Ln.useMemo(()=>({onFocus(oe){G.current=!0,de(oe)},onClick({currentTarget:oe}){u||oe.focus({preventScroll:!0})},onMouseMove(oe){vM(oe)||(G.current=!0,J.current=!1,g&&de(oe))},onPointerLeave(oe){if(!ie.current||!W.current||oe.pointerType==="touch")return;G.current=!0;let se=oe.relatedTarget;if(!(!g||n.current.includes(se))&&Ce.current&&(q.current?.(),q.current=null,H.current=-1,U(oe),!u)){let te=N.current,me=bn(Oe(te));te&&Se(te,me)&&te.focus({preventScroll:!0})}}}),[de,ie,N,g,n,U,Ce,u]),Z=Ln.useMemo(()=>u&&I&&_e&&{"aria-activedescendant":`${k}-${o}`},[u,I,_e,k,o]),fe=Ln.useMemo(()=>({...A?{}:Z,onKeyDown($){if($.key==="Tab"&&$.shiftKey&&I&&!u){let oe=mt($.nativeEvent);if(oe&&!Se(N.current,oe))return;Eo($);let se=ke(be.focusOut,$.nativeEvent);e.setOpen(!1,se);let te=S?.current??_;!se.isCanceled&&Ze(te)&&te.focus();return}Q($)},onPointerMove($){vM($)||(W.current=!0)}}),[Z,Q,N,A,e,I,u,_,S]),Ae=Ln.useMemo(()=>{function $(te){e.setOpen(!0,ke(be.listNavigation,te.nativeEvent,te.currentTarget))}function oe(te){m==="auto"&&Ai(te.nativeEvent)&&(B.current=!u)}function se(te){B.current=m,m==="auto"&&ad(te.nativeEvent)&&(B.current=!0)}return{onKeyDown(te){let me=e.select("open");W.current=!1;let Ye=te.key.startsWith("Arrow"),Ue=une(te.key,Y(),p),Qe=db(te.key,me?b:x),Ft=(c?Ue:Qe)||te.key==="Enter"||te.key.trim()==="";if(u&&me&&(!c||Ns(te.currentTarget)))return Q(te);if(!(!me&&!h&&Ye)){if(Ft){let _n=db(te.key,Y());V.current=c&&_n?null:te.key}if(c){Ue&&(Eo(te),me?(H.current=pe(),U(te),u&&N.current?.focus()):$(te));return}Qe&&(ye.current!=null&&(H.current=ye.current),Eo(te),!me&&h?$(te):Q(te),me&&U(te))}},onFocus(te){te.target===te.currentTarget&&e.select("open")&&!u&&(H.current=-1,U(te))},onPointerDown:se,onPointerEnter:se,onMouseDown:oe,onClick:oe}},[Q,m,pe,c,U,e,h,b,x,Y,p,ye,u,N]),je=Ln.useMemo(()=>({...Z,...Ae}),[Z,Ae]);return Ln.useMemo(()=>i?{reference:je,floating:fe,item:we,trigger:Ae}:{},[i,je,fe,Ae,we])}var Ln,_M=f(()=>{"use strict";"use client";Ln=l(D(),1);Ci();He();hn();dt();Aa();Sr();It();At();Ot();Ds();fd();vh();so();b_();kr()});function K_(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:p=null}=t,u=ne(a),m=e.useState("open"),g=St(),h=Ql.useRef(""),w=Ql.useRef(p??r??-1),b=Ql.useRef(null),x=ne(v=>{function R(A){return o?.current[A]}function S(A){let N=R(A);return N&&!Gl(N)||N?.matches(":disabled")?!1:s==null||!Ls(vr,A,s)}function C(A,N,L=0){if(A.length===0)return-1;let j=(L%A.length+A.length)%A.length,B=N.toLowerCase();for(let H=0;H<A.length;H+=1){let V=(j+H)%A.length;if(!(!A[V]?.toLowerCase().startsWith(B)||!S(V)))return V}return-1}let P=n.current;if(h.current.length>0&&v.key===" "&&(Eo(v),u?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(P,h.current)===-1&&v.key!==" "&&u?.(!1),P==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(Eo(v),u?.(!0));let I=h.current==="";I&&(w.current=p??r??-1),P.every((A,N)=>A&&S(N)?A[0]?.toLowerCase()!==A[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",w.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",w.current=b.current,u?.(!1)});let M=((I?p??r??-1:w.current)??0)+1,E=C(P,h.current,M);E!==-1?(i?.(E,v),b.current=E):v.key!==" "&&(h.current="",u?.(!1))}),y=ne(v=>{let R=v.relatedTarget,S=e.select("domReferenceElement"),C=e.select("floatingElement");Se(S,R)||Se(C,R)||(g.clear(),h.current="",w.current=b.current,u?.(!1))});K(()=>{!m&&p!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",u?.(!1)))},[m,p,g,u]);let k=Ql.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return Ql.useMemo(()=>d?{reference:k,floating:k}:{},[d,k])}var Ql,SM=f(()=>{"use strict";"use client";Ql=l(D(),1);He();dt();zn();zt();fd();so();kr()});function ub(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function fb(e,t,n,o,r,i,s,a,d,c){let p=!1;return ub(e,t,n,o,r,i)&&(p=!p),ub(e,t,r,i,s,a)&&(p=!p),ub(e,t,s,a,d,c)&&(p=!p),ub(e,t,d,c,n,o)&&(p=!p),p}function gne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function mb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function X_(e={}){let{blockPointerEvents:t=!1}=e,n=new io,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:p})=>{let u=s?.split("-")[0],m=!1,g=null,h=null,w=typeof performance<"u"?performance.now():0;function b(y,k){let v=performance.now(),R=v-w;if(g===null||h===null||R===0)return g=y,h=k,w=v,!1;let S=y-g,C=k-h,P=S*S+C*C,I=R*R*mne;return g=y,h=k,w=v,P<I}function x(){n.clear(),d()}return function(k){n.clear();let v=a.domReference,R=a.floating;if(!v||!R||u==null||r==null||i==null)return;let{clientX:S,clientY:C}=k,P=mt(k),I=k.type==="mouseleave",O=Se(R,P),_=Se(v,P);if(O&&(m=!0,!I))return;if(_&&(m=!1,!I)){m=!0;return}if(I&&Fe(k.relatedTarget)&&Se(R,k.relatedTarget))return;function M(){return!!(p&&Rr(p.nodesRef.current,c).length>0)}function E(){M()||x()}if(M())return;let A=v.getBoundingClientRect(),N=R.getBoundingClientRect(),L=r>N.right-N.width/2,j=i>N.bottom-N.height/2,B=N.width>A.width,H=N.height>A.height,V=(B?A:N).left,W=(B?A:N).right,U=(H?A:N).top,X=(H?A:N).bottom;if(u==="top"&&i>=A.bottom-1||u==="bottom"&&i<=A.top+1||u==="left"&&r>=A.right-1||u==="right"&&r<=A.left+1){E();return}let z=!1;switch(u){case"top":z=mb(S,C,V,A.top+1,W,N.bottom-1);break;case"bottom":z=mb(S,C,V,N.top+1,W,A.bottom-1);break;case"left":z=mb(S,C,N.right-1,X,A.left+1,U);break;case"right":z=mb(S,C,A.right-1,X,N.left+1,U);break;default:}if(z)return;if(m&&!gne(S,C,A)){E();return}if(!I&&b(S,C)){E();return}let G=!1;switch(u){case"top":{let J=B?Rt/2:Rt*4,q=B||L?r+J:r-J,ce=B?r-J:L?r+J:r-J,ie=i+Rt+1,ye=L||B?N.bottom-Rt:N.top,Ce=L?B?N.bottom-Rt:N.top:N.bottom-Rt;G=fb(S,C,q,ie,ce,ie,N.left,ye,N.right,Ce);break}case"bottom":{let J=B?Rt/2:Rt*4,q=B||L?r+J:r-J,ce=B?r-J:L?r+J:r-J,ie=i-Rt,ye=L||B?N.top+Rt:N.bottom,Ce=L?B?N.top+Rt:N.bottom:N.top+Rt;G=fb(S,C,q,ie,ce,ie,N.left,ye,N.right,Ce);break}case"left":{let J=H?Rt/2:Rt*4,q=H||j?i+J:i-J,ce=H?i-J:j?i+J:i-J,ie=r+Rt+1,ye=j||H?N.right-Rt:N.left,Ce=j?H?N.right-Rt:N.left:N.right-Rt;G=fb(S,C,ye,N.top,Ce,N.bottom,ie,q,ie,ce);break}case"right":{let J=H?Rt/2:Rt*4,q=H||j?i+J:i-J,ce=H?i-J:j?i+J:i-J,ie=r-Rt,ye=j||H?N.left+Rt:N.right,Ce=j?H?N.left+Rt:N.right:N.left+Rt;G=fb(S,C,ie,q,ie,ce,ye,N.top,Ce,N.bottom);break}default:}G?m||n.start(40,E):E()}};return o.__options={...e,blockPointerEvents:t},o}var kM,mne,Rt,RM=f(()=>{"use strict";It();zn();so();md();kM=.1,mne=kM*kM,Rt=.5});function CM(e,t,n){let{reference:o,floating:r}=e,i=To(t),s=Du(t),a=Lu(s),d=An(t),c=i==="y",p=o.x+o.width/2-r.width/2,u=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:p,y:o.y-r.height};break;case"bottom":g={x:p,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:u};break;case"left":g={x:o.x-r.width,y:u};break;default:g={x:o.x,y:o.y}}let h=Xo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function EM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:u="floating",altBoundary:m=!1,padding:g=0}=Li(t,e),h=Mh(g),b=a[m?u==="floating"?"reference":"floating":u],x=Ms(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:d})),y=u==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,k=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(k))&&await(i.getScale==null?void 0:i.getScale(k))||{x:1,y:1},R=Ms(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:k,strategy:d}):y);return{top:(x.top-R.top+h.top)/v.y,bottom:(R.bottom-x.bottom+h.bottom)/v.y,left:(x.left-R.left+h.left)/v.x,right:(R.right-x.right+h.right)/v.x}}async function bne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=An(n),a=Xo(n),d=To(n)==="y",c=IM.has(s)?-1:1,p=i&&d?-1:1,u=Li(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*p,y:m*c}:{x:m*c,y:g*p}}var hne,TM,PM,IM,NM,MM,AM,OM,LM=f(()=>{"use strict";As();As();hne=50,TM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:EM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:u}=CM(c,o,d),m=o,g=0,h={};for(let w=0;w<i.length;w++){let b=i[w];if(!b)continue;let{name:x,fn:y}=b,{x:k,y:v,data:R,reset:S}=await y({x:p,y:u,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});p=k??p,u=v??u,h[x]={...h[x],...R},S&&g<hne&&(g++,typeof S=="object"&&(S.placement&&(m=S.placement),S.rects&&(c=S.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):S.rects),{x:p,y:u}=CM(c,m,d)),w=-1)}return{x:p,y:u,placement:m,strategy:r,middlewareData:h}},PM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:p=!0,crossAxis:u=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:w=!0,...b}=Li(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=An(r),y=To(a),k=An(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),R=m||(k||!w?[Au(a)]:t4(a)),S=h!=="none";!m&&S&&R.push(...n4(a,w,h,v));let C=[a,...R],P=await d.detectOverflow(t,b),I=[],O=((o=i.flip)==null?void 0:o.overflows)||[];if(p&&I.push(P[x]),u){let A=e4(r,s,v);I.push(P[A[0]],P[A[1]])}if(O=[...O,{placement:r,overflows:I}],!I.every(A=>A<=0)){var _,M;let A=(((_=i.flip)==null?void 0:_.index)||0)+1,N=C[A];if(N&&(!(u==="alignment"?y!==To(N):!1)||O.every(B=>To(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:A,overflows:O},reset:{placement:N}};let L=(M=O.filter(j=>j.overflows[0]<=0).sort((j,B)=>j.overflows[1]-B.overflows[1])[0])==null?void 0:M.placement;if(!L)switch(g){case"bestFit":{var E;let j=(E=O.filter(B=>{if(S){let H=To(B.placement);return H===y||H==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(H=>H>0).reduce((H,V)=>H+V,0)]).sort((B,H)=>B[1]-H[1])[0])==null?void 0:E[0];j&&(L=j);break}case"initialPlacement":L=a;break}if(r!==L)return{reset:{placement:L}}}return{}}}},IM=new Set(["left","top"]);NM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await bne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},MM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:k,y:v}=y;return{x:k,y:v}}},...c}=Li(e,t),p={x:n,y:o},u=await i.detectOverflow(t,c),m=To(r),g=Nh(m),h=p[g],w=p[m],b=(y,k)=>Ih(k+u[y==="y"?"top":"left"],k,k-u[y==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(w=b(m,w));let x=d.fn({...t,[g]:h,[m]:w});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},AM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:p=!0,crossAxis:u=!0}=Li(e,t),m={x:r,y:i},g=To(s),h=Nh(g),w=m[h],b=m[g],x=Li(c,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(p){let R=h==="y"?"height":"width",S=a.reference[h]-a.floating[R]+y.mainAxis,C=a.reference[h]+a.reference[R]-y.mainAxis;w<S?w=S:w>C&&(w=C)}if(u){var k,v;let R=h==="y"?"width":"height",S=IM.has(An(s)),C=a.reference[g]-a.floating[R]+(S&&((k=d.offset)==null?void 0:k[g])||0)+(S?0:y.crossAxis),P=a.reference[g]+a.reference[R]+(S?0:((v=d.offset)==null?void 0:v[g])||0)-(S?y.crossAxis:0);b<C?b=C:b>P&&(b=P)}return{[h]:w,[g]:b}}}},OM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Li(e,t),d=await r.detectOverflow(t,a),c=An(n),p=Xo(n),u=To(n)==="y",{width:m,height:g}=o.floating,h,w;c==="top"||c==="bottom"?(h=c,w=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=c,h=p==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,y=La(g-d[h],b),k=La(m-d[w],x),v=t.middlewareData.shift,R=!v,S=y,C=k;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(S=b),R&&!p&&(u?C=m-2*ti(d.left,d.right):S=g-2*ti(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:S});let P=await r.getDimensions(i.floating);return m!==P.width||g!==P.height?{reset:{rects:!0}}:{}}}}});function BM(e){let t=gn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Da(n)!==i||Da(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function J_(e){return Fe(e)?e:e.contextElement}function kd(e){let t=J_(e);if(!Ze(t))return Oi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=BM(t),s=(i?Da(n.width):n.width)/o,a=(i?Da(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function HM(e){let t=ot(e);return!fh()||!t.visualViewport?xne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function yne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===ot(e)}function ec(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=J_(e),s=Oi(1);t&&(o?Fe(o)&&(s=kd(o)):s=kd(e));let a=yne(i,n,o)?HM(i):Oi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,u=r.height/s.y;if(i&&o){let m=ot(i),g=Fe(o)?ot(o):o,h=m,w=mh(h);for(;w&&g!==h;){let b=kd(w),x=w.getBoundingClientRect(),y=gn(w),k=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*b.x,v=x.top+(w.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,p*=b.x,u*=b.y,d+=k,c+=v,h=ot(w),w=mh(h)}}return Ms({width:p,height:u,x:d,y:c})}function gb(e,t){let n=Ru(e).scrollLeft;return t?t.left+n:ec(Ii(e)).left+n}function FM(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-gb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function wne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Ii(o),a=t?ku(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Oi(1),p=Oi(0),u=Ze(o);if((u||!i)&&((on(o)!=="body"||Fl(s))&&(d=Ru(o)),u)){let g=ec(o);c=kd(o),p.x=g.x+o.clientLeft,p.y=g.y+o.clientTop}let m=s&&!u&&!i?FM(s,d):Oi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+p.x+m.x,y:n.y*c.y-d.scrollTop*c.y+p.y+m.y}}function vne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function _ne(e){let t=Ru(e),n=e.ownerDocument.body,o=ti(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=ti(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+gb(e),s=-t.scrollTop;return gn(n).direction==="rtl"&&(i+=ti(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function kne(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=ot(e),i=Ii(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,p=0;if(s){let m=!fh()||t==="fixed";o?m||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,p=s.offsetTop))}if(gb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),w=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=Sne&&(a-=x)}return{width:a,height:d,x:c,y:p}}function Rne(e,t){let n=ec(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=kd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function DM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=kne(e,n,t);else if(t==="document")o=_ne(Ii(e));else if(Fe(t))o=Rne(t,n);else{let r=HM(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Ms(o)}function Cne(e,t){let n=t.get(e);if(n)return n;let o=Ma(e,[],!1).filter(a=>Fe(a)&&on(a)!=="body"),r=null,i=gn(e).position==="fixed",s=i?Pi(e):e;for(;Fe(s)&&!Ni(s);){let a=gn(s),d=uh(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(u=>u!==s):r=a,s=Pi(s)}return t.set(e,o),o}function Ene(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?ku(t)?[]:Cne(t,this._c):[].concat(n),o],a=DM(t,s[0],r),d=a.top,c=a.right,p=a.bottom,u=a.left;for(let m=1;m<s.length;m++){let g=DM(t,s[m],r);d=ti(g.top,d),c=La(g.right,c),p=La(g.bottom,p),u=ti(g.left,u)}return{width:c-u,height:p-d,x:u,y:d}}function Tne(e){let{width:t,height:n}=BM(e);return{width:t,height:n}}function Pne(e,t,n){let o=Ze(t),r=Ii(t),i=n==="fixed",s=ec(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Oi(0);if((o||!i)&&((on(t)!=="body"||Fl(r))&&(a=Ru(t)),o)){let m=ec(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=gb(r));let c=r&&!o&&!i?FM(r,a):Oi(0),p=s.left+a.scrollLeft-d.x-c.x,u=s.top+a.scrollTop-d.y-c.y;return{x:p,y:u,width:s.width,height:s.height}}function Z_(e){return gn(e).position==="static"}function VM(e,t){if(!Ze(e)||gn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Ii(e)===n&&(n=n.ownerDocument.body),n}function jM(e,t){let n=ot(e);if(ku(e))return n;if(!Ze(e)){let r=Pi(e);for(;r&&!Ni(r);){if(Fe(r)&&!Z_(r))return r;r=Pi(r)}return n}let o=VM(e,t);for(;o&&pN(o)&&Z_(o);)o=VM(o,t);return o&&Ni(o)&&Z_(o)&&!uh(o)?n:o||uN(e)||n}function Nne(e){return gn(e).direction==="rtl"}function zM(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Mne(e,t,n){let o=null,r,i=Ii(e);function s(){var p;clearTimeout(r),(p=o)==null||p.disconnect(),o=null}function a(p,u){p===void 0&&(p=!1),u===void 0&&(u=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:w,height:b}=m;if(p||t(),!w||!b)return;let x=Ou(h),y=Ou(i.clientWidth-(g+w)),k=Ou(i.clientHeight-(h+b)),v=Ou(g),S={rootMargin:-x+"px "+-y+"px "+-k+"px "+-v+"px",threshold:ti(0,La(1,u))||1},C=!0;function P(I){let O=I[0].intersectionRatio;if(!zM(m,e.getBoundingClientRect()))return a();if(O!==u){if(!C)return a();O?a(!1,O):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(P,{...S,root:i.ownerDocument})}catch{o=new IntersectionObserver(P,S)}o.observe(e)}let d=ot(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function Zu(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=J_(e),p=r||i?[...c?Ma(c):[],...t?Ma(t):[]]:[];p.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let u=c&&a?Mne(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var k;(k=g)==null||k.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,w=d?ec(e):null;d&&b();function b(){let x=ec(e);w&&!zM(w,x)&&n(),w=x,h=requestAnimationFrame(b)}return n(),()=>{var x;p.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),u?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var xne,Sne,Ine,Xu,UM,WM,$M,GM,qM,hb,Q_=f(()=>{"use strict";LM();As();It();xne=Oi(0);Sne=25;Ine=async function(e){let t=this.getOffsetParent||jM,n=this.getDimensions,o=await n(e.floating);return{reference:Pne(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};Xu={convertOffsetParentRelativeRectToViewportRelativeRect:wne,getDocumentElement:Ii,getClippingRect:Ene,getOffsetParent:jM,getElementRects:Ine,getClientRects:vne,getDimensions:Tne,getScale:kd,isElement:Fe,isRTL:Nne};UM=NM,WM=MM,$M=PM,GM=OM,qM=AM,hb=(e,t,n)=>{let o=new Map,r=n??{},i={...Xu,...r.platform,_c:o};return TM(e,t,{...r,platform:i})}});function xb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!xb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!xb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function ZM(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function YM(e,t){let n=ZM(e);return Math.round(t*n)/n}function eS(e){let t=sn.useRef(e);return bb(()=>{t.current=e}),t}function JM(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[p,u]=sn.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=sn.useState(o);xb(m,o)||g(o);let[h,w]=sn.useState(null),[b,x]=sn.useState(null),y=sn.useCallback(B=>{B!==S.current&&(S.current=B,w(B))},[]),k=sn.useCallback(B=>{B!==C.current&&(C.current=B,x(B))},[]),v=i||h,R=s||b,S=sn.useRef(null),C=sn.useRef(null),P=sn.useRef(p),I=d!=null,O=eS(d),_=eS(r),M=eS(c),E=sn.useCallback(()=>{if(!S.current||!C.current)return;let B={placement:t,strategy:n,middleware:m};_.current&&(B.platform=_.current),hb(S.current,C.current,B).then(H=>{let V={...H,isPositioned:M.current!==!1};A.current&&!xb(P.current,V)&&(P.current=V,XM.flushSync(()=>{u(V)}))})},[m,t,n,_,M]);bb(()=>{c===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,u(B=>({...B,isPositioned:!1})))},[c]);let A=sn.useRef(!1);bb(()=>(A.current=!0,()=>{A.current=!1}),[]),bb(()=>{if(v&&(S.current=v),R&&(C.current=R),v&&R){if(O.current)return O.current(v,R,E);E()}},[v,R,E,O,I]);let N=sn.useMemo(()=>({reference:S,floating:C,setReference:y,setFloating:k}),[y,k]),L=sn.useMemo(()=>({reference:v,floating:R}),[v,R]),j=sn.useMemo(()=>{let B={position:n,left:0,top:0};if(!L.floating)return B;let H=YM(L.floating,p.x),V=YM(L.floating,p.y);return a?{...B,transform:"translate("+H+"px, "+V+"px)",...ZM(L.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:H,top:V}},[n,a,L.floating,p.x,p.y]);return sn.useMemo(()=>({...p,update:E,refs:N,elements:L,floatingStyles:j}),[p,E,N,L,j])}var sn,KM,XM,One,Lne,bb,tS,nS,oS,rS,iS,sS=f(()=>{"use strict";Q_();Q_();sn=l(D(),1),KM=l(D(),1),XM=l(yr(),1),One=typeof document<"u",Lne=function(){},bb=One?KM.useLayoutEffect:Lne;tS=(e,t)=>{let n=UM(e);return{name:n.name,fn:n.fn,options:[e,t]}},nS=(e,t)=>{let n=WM(e);return{name:n.name,fn:n.fn,options:[e,t]}},oS=(e,t)=>({fn:qM(e).fn,options:[e,t]}),rS=(e,t)=>{let n=$M(e);return{name:n.name,fn:n.fn,options:[e,t]}},iS=(e,t)=>{let n=GM(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Zo=f(()=>{"use strict";KN();P4();jh();I4();M4();A4();hM();bM();xM();wM();_M();SM();RM();sS()});function QM({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,p]=aS.useState(0),[u,m]=aS.useState(0),g=c===0,h=Zl(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let b=mt(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===b||y===b||Se(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return yh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(w,b)=>{!e.select("open")&&!e.select("mounted")||(p(w),m(b))}),K(()=>{!o&&!r&&(p(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,u+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,u,t]),Kh(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:u}),null}var aS,eA=f(()=>{"use strict";"use client";aS=l(D(),1);He();Q0();Zo();Vs();Tr()});function kn(e){let t=yb.useContext(lS);if(!e&&t===void 0)throw new Error(it(27));return t}var yb,lS,Hi=f(()=>{"use strict";"use client";fn();yb=l(D(),1),lS=yb.createContext(void 0)});var Rd,cS=f(()=>{"use strict";wd();Rd=class extends Er{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function nA(){let e=new Vi;return new Rd(Object.freeze(oA(void 0,e)),Object.freeze(rA(e)),tA)}function oA(e,t,n,o=!1){return{...rb(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function rA(e){return{popupRef:wb.createRef(),backdropRef:wb.createRef(),internalBackdropRef:wb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var wb,tA,vb,dS=f(()=>{"use strict";wb=l(D(),1);wd();cS();Tr();tA={...ib,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},vb=class extends Er{constructor(t,n,o){let r=new Vi,i=oA(t,r,n,o);super(i,rA(r),tA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(E_(this.state,t,n.trigger)))}}});function sA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:p,triggerId:u,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",w=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",y=kn(!0),k=y!=null,v={modal:w,disablePointerDismissal:b,nested:k,role:x},R=Wh((_,M)=>new vb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:u,...v},_,M),!0);R.useControlledProp("openProp",o),R.useControlledProp("triggerIdProp",u),R.useSyncedValues(v),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let S=R.useState("open"),C=R.useState("mounted"),P=R.useState("payload");j4(R,S),qh(R);let{forceUnmount:I}=Yh(S,R);iA.useImperativeHandle(c,()=>({unmount:I,close:()=>R.setOpen(!1,ke(be.imperativeAction))}),[I,R]);let O=S||C||p!=null;return(0,Ju.jsxs)(lS.Provider,{value:R,children:[p&&(0,Ju.jsx)($h,{handle:p,store:R}),O&&(0,Ju.jsx)(QM,{store:R,parentContext:y?.context,isDrawer:g}),typeof n=="function"?n({payload:P}):n]})}var iA,Ju,aA=f(()=>{"use strict";"use client";iA=l(D(),1);eA();Hi();dS();At();Ot();Tr();Ju=l(T(),1)});var lA,cA,dA=f(()=>{"use strict";"use client";lA=l(D(),1);Hi();Xe();Re();cA=lA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=kn(),c=d.useState("open"),p=d.useState("nested"),u=d.useState("mounted"),m=d.useState("transitionStatus");return ve("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:cd,props:[{role:"presentation",hidden:!u,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!p})})});var pA,uA,fA=f(()=>{"use strict";"use client";pA=l(D(),1);Hi();Xe();Cu();At();Ot();uA=pA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=kn(),p=c.useState("open"),{getButtonProps:u,buttonRef:m}=Yo({disabled:s,native:a}),g={disabled:s};function h(w){p&&c.setOpen(!1,ke(be.closePress,w.nativeEvent))}return ve("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,u]})})});var mA,gA,hA=f(()=>{"use strict";"use client";mA=l(D(),1);Hi();Xe();Co();gA=mA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=kn(),c=Pt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),ve("p",t,{ref:n,props:[{id:c},a]})})});function Sb(){let e=_b.useContext(pS);if(e===void 0)throw new Error(it(26));return e}var _b,pS,kb=f(()=>{"use strict";"use client";fn();_b=l(D(),1),pS=_b.createContext(void 0)});function Dne(e){return Ze(e)&&e.tagName==="INPUT"}function fS(e){return!!(Dne(e)&&e.selectionStart!=null||Ze(e)&&e.tagName==="TEXTAREA")}function mS(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=bA(e,t,"left"),c=Rb(e),p=Rb(t);n==="ltr"&&(d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-p.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-p.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=bA(e,t,"top"),c=Rb(e),p=Rb(t);d-p.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-p.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+p.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+p.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function bA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Rb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Cb,Eb,Tb,Pb,Ib,Nb,Cd,uS,xA,Qu=f(()=>{"use strict";It();Vs();Cb="ArrowUp",Eb="ArrowDown",Tb="ArrowLeft",Pb="ArrowRight",Ib="Home",Nb="End",Cd=new Set([Cb,Eb,Tb,Pb,Ib,Nb]),uS="Shift",xA=[uS,"Control","Alt","Meta"]});var yA,Mb=f(()=>{"use strict";yA="--nested-dialogs"});var z0e,U0e,W0e,$0e,wA,Ab=f(()=>{"use strict";Re();z0e=F.open,U0e=F.closed,W0e=F.startingStyle,$0e=F.endingStyle,wA="data-nested-dialog-open"});var Ob,bS=f(()=>{"use strict";nn();Re();Ab();Ob={...Qr,...Ro,nestedDialogOpen(e){return e?{[wA]:""}:null}}});var vA,_A,SA,kA=f(()=>{"use strict";"use client";vA=l(D(),1);Zo();Hi();Xe();kb();Ia();Qu();Tr();Mb();bS();_A=l(T(),1),SA=vA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=kn(),p=c.useState("descriptionElementId"),u=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),w=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),y=c.useState("open"),k=c.useState("openMethod"),v=c.useState("titleElementId"),R=c.useState("transitionStatus"),S=c.useState("role"),C=m.useState("floatingId");Sb(),ko({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let P=a===void 0?H4(c.context.popupRef):a,I=x>0,O=c.useStateSetter("popupElement"),M=ve("div",t,{state:{open:y,nested:b,transitionStatus:R,nestedDialogOpen:I},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":p,role:S,...bd,hidden:!w,onKeyDown(E){Cd.has(E.key)&&E.stopPropagation()},style:{[yA]:x}},d],ref:[n,c.context.popupRef,O],stateAttributesMapping:Ob});return(0,_A.jsx)(Uu,{context:m,openInteractionType:k,disabled:!w,closeOnFocusOut:!u,initialFocus:P,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:M})})});function Ed(e){return ed(19)?e:e?"true":void 0}var Lb=f(()=>{"use strict";Xg()});var RA,CA,Db,xS=f(()=>{"use strict";RA=l(D(),1),CA=l(T(),1),Db=RA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,CA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var EA,ef,TA,PA=f(()=>{"use strict";"use client";EA=l(D(),1);Lb();Zo();Hi();kb();xS();ef=l(T(),1),TA=EA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=kn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,ef.jsx)(pS.Provider,{value:o,children:(0,ef.jsxs)(ju,{ref:n,...r,children:[s&&a===!0&&(0,ef.jsx)(Db,{ref:i.context.internalBackdropRef,inert:Ed(!d)}),t.children]})}):null})});var IA,NA,MA=f(()=>{"use strict";"use client";IA=l(D(),1);Hi();Xe();Co();NA=IA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=kn(),c=Pt(s);return d.useSyncedValueWithCleanup("titleElementId",c),ve("h2",t,{ref:n,props:[{id:c},a]})})});function AA(e){let t=tf.useRef(""),n=tf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:tf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var tf,OA=f(()=>{"use strict";"use client";tf=l(D(),1)});function Fi(e,t){let n=LA.useRef(e),o=ne(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var LA,Td=f(()=>{"use strict";"use client";LA=l(D(),1);He();dt()});function yS(e,t){let n=ne((i,s)=>{(typeof e=="function"?e():e)||t(s||(vt.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=AA(n);return nf.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function DA(e){let[t,n]=nf.useState(null),o=yS(e,n);return Fi(e,r=>{r&&!e&&n(null)}),nf.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var nf,wS=f(()=>{"use strict";"use client";nf=l(D(),1);dt();OA();Sr();Td()});var VA,BA,HA=f(()=>{"use strict";"use client";fn();VA=l(D(),1);yd();Hi();hh();Xe();Re();Yl();Tr();Co();Zo();wS();BA=Jh(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:p,...u}=t,m=kn(!0),h=sb(p)??m;if(!h)throw new Error(it(79));let w=Pt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",w),y=h.useState("triggerPopupId",w),k=VA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:R}=Gh(w,k,h,{payload:c}),{getButtonProps:S,buttonRef:C}=Yo({disabled:s,native:a}),P=$u(b),I=yS(()=>h.select("open"),M=>{h.set("openMethod",M)}),O={disabled:s,open:x},_=h.useState("triggerProps",R);return ve("button",t,{state:O,ref:[C,n,v,k],props:[P.reference,_,I,{[Hh]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},u,S],stateAttributesMapping:ld})})});var FA,jA,zA=f(()=>{"use strict";"use client";FA=l(D(),1);Xe();Hi();kb();bS();jA=FA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Sb(),c=kn(),p=c.useState("open"),u=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),w=c.useStateSetter("viewportElement"),b=g>0;return ve("div",t,{enabled:d||h,state:{open:p,nested:u,transitionStatus:m,nestedDialogOpen:b},ref:[n,w],stateAttributesMapping:Ob,props:[{role:"presentation",hidden:!h,style:{pointerEvents:p?void 0:"none"},children:s},a]})})});function UA(){return new of}var of,WA=f(()=>{"use strict";dS();At();Ot();zh();of=class extends hd{constructor(){super(nA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,ke(be.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var $A=f(()=>{"use strict"});var K_e,X_e,Z_e,J_e,vS=f(()=>{"use strict";Re();K_e=F.open,X_e=F.closed,Z_e=F.startingStyle,J_e=F.endingStyle});var Vb=f(()=>{"use strict"});var eSe,qA=f(()=>{"use strict";Re();eSe=$e.popupOpen});var nSe,oSe,rSe,iSe,SS=f(()=>{"use strict";Re();nSe=F.open,oSe=F.closed,rSe=F.startingStyle,iSe=F.endingStyle});var KA=f(()=>{"use strict";$A();vS();Vb();Mb();Ab();qA();SS()});function ZA(e){let t=XA.useRef(!0);t.current&&(t.current=!1,e())}var XA,JA=f(()=>{"use strict";"use client";XA=l(D(),1)});function QA(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var e6=f(()=>{"use strict"});function Bs(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function t6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!QA(e,t,(o,r)=>Bs(o,r,n)):e!==t}function kS(e,t,n){return e?e.some(o=>o===void 0?!1:Bs(t,o,n)):!1}function rf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Bs(o,t,n)):-1}function Hne(e,t){if(t!==RS)return o=>kS(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function CS(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(Hne(t,n)):rf(e,t,n);return r===-1?null:r}function n6(e,t,n,o,r,i){return kS(o,t,r)?i!=null&&e>i&&kS(o,n[i],r)?i:e:e===i?CS(n,o,r,!0):i}function o6(e,t,n){return e.filter(o=>!Bs(t,o,n))}var RS,sf=f(()=>{"use strict";e6();RS=(e,t)=>Object.is(e,t)});function Bb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var r6=f(()=>{"use strict"});function Fne(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function a6(e){return Fne(e?.[0])}function jne(e){return a6(e)?e.flatMap(t=>t.items):e}function l6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(a6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function ES(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Bb(e)}function ja(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Bb(e.value):Bb(e)}function TS(e,t,n){function o(){return ES(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=jne(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function c6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,s6.jsx)(i6.Fragment,{children:TS(r,t,n)},i)),o),[])}var i6,s6,Hb=f(()=>{"use strict";"use client";i6=l(D(),1);r6();s6=l(T(),1)});var d6,p6,PS=f(()=>{"use strict";d6="data-valid",p6="data-invalid"});var tc,zne,f6,an,Jo=f(()=>{"use strict";PS();tc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},zne={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},f6={disabled:!1,...zne},an={valid(e){return e===null?null:e?{[d6]:""}:{[p6]:""}}}});function Nt(e=!0){let t=Fb.useContext(IS);if(t.setValidityData===tt&&!e)throw new Error(it(28));return t}var Fb,Une,IS,lo=f(()=>{"use strict";"use client";fn();Fb=l(D(),1);zt();rd();Jo();Une={invalid:void 0,name:void 0,validityData:{state:tc,errors:[],error:"",value:"",initialValue:null},setValidityData:tt,disabled:void 0,setTouched:tt,setDirty:tt,setFilled:tt,setFocused:tt,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:f6,registerFieldControl:tt,validation:{getValidationProps:(e,t=nt)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:tt,getInputControl:()=>null,commit:async()=>{},change:tt}},IS=Fb.createContext(Une)});function za(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Nt(),a=ft(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var af=f(()=>{"use strict";"use client";He();jn();lo()});function Gn(){return jb.useContext(Wne)}var jb,Wne,Hs=f(()=>{"use strict";"use client";jb=l(D(),1);rd();Wne=jb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:tt,validationMode:"onSubmit",submitCountRef:{current:0}})});function Yt(){return zb.useContext(NS)}var zb,NS,Pr=f(()=>{"use strict";"use client";zb=l(D(),1);rd();NS=zb.createContext({controlId:void 0,registerControlId:tt,resetControlId:tt,labelId:void 0,setLabelId:tt,messageIds:[],setMessageIds:tt,getDescriptionProps:e=>e})});function Ua(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Yt(),s=Pt(),a=ft(()=>Symbol()),d=MS.useRef(!1),c=MS.useRef(!1),p=ne(()=>{!d.current||r===tt||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===tt){p();return}let u;if(t!==void 0)c.current=!0,u=t;else if(c.current)u=s;else{i();return}if(u===void 0){p();return}d.current=!0,r(a.current,u)},[t,n,r,i,s,a,p]),K(()=>p,[p]),(n?o:void 0)??t??s}var MS,lf=f(()=>{"use strict";"use client";MS=l(D(),1);He();dt();jn();rd();Co();Pr()});function ji(){return Ub.useContext(AS)?.direction??"ltr"}var Ub,AS,Pd=f(()=>{"use strict";"use client";Ub=l(D(),1),AS=Ub.createContext(void 0)});var VSe,BSe,OS=f(()=>{"use strict";Re();VSe=$e.popupOpen,BSe=$e.pressed});function Id(e,t,n){let{setFocused:o,focusOwnerRef:r}=Nt(),i=ne(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Wb=f(()=>{"use strict";"use client";He();dt();lo()});function g6(e,t){let n=$ne(t);return e.clientX>=n.left-$b&&e.clientX<=n.right+$b&&e.clientY>=n.top-$b&&e.clientY<=n.bottom+$b}function $ne(e){let t=e.getBoundingClientRect(),n=ot(e);if(vt.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,p=Math.max(t.width,s,d),u=Math.max(t.height,a,c),m=p-t.width,g=u-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var $b,h6=f(()=>{"use strict";hn();Sr();$b=5});function b6(e){return e==null?void 0:`${e}-label`}function x6(e,t){return e??t}var LS=f(()=>{"use strict";"use client"});function y6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,p]=Ir.useState(null),u=Ir.useRef(null),m=Cr(n),g=Ir.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=JM({...e,elements:{...g,...c&&{reference:c}}}),w=Ir.useCallback(k=>{let v=Fe(k)?{getBoundingClientRect:()=>k.getBoundingClientRect(),getClientRects:()=>k.getClientRects(),contextElement:k}:k;p(v),h.refs.setReference(v)},[h.refs]),b=Ir.useMemo(()=>({...h.refs,setPositionReference:w,domReference:u}),[h.refs,w]),x=Ir.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=Ir.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return K(()=>{s&&(u.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=y;let k=m?.nodesRef.current.find(v=>v.id===t);k&&(k.context=y)}),Ir.useMemo(()=>({...h,context:y,refs:b,elements:x,rootStore:o}),[h,b,x,y,o])}var Ir,w6=f(()=>{"use strict";"use client";Ir=l(D(),1);He();sS();It();Ds()});var Gne,v6,_6=f(()=>{"use strict";As();Gne=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:p=0}=Li(e,t)||{};if(c==null)return{};let u=Mh(p),m={x:n,y:o},g=Du(r),h=Lu(g),w=await s.getDimensions(c),b=g==="y",x=b?"top":"left",y=b?"bottom":"right",k=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],R=m[g]-i.reference[g],S=a.floating[k]||i.floating[h],C=v/2-R/2,P=S/2-w[h]/2-1,I=Math.min(u[x],P),O=Math.min(u[y],P),_=I,M=S-w[h]-O,E=S/2-w[h]/2+C,A=Ih(_,E,M),N=!d.arrow&&Xo(r)!=null&&E!==A&&i.reference[h]/2-(E<_?I:O)-w[h]/2<0,L=N?E<_?E-_:E-M:0;return{[g]:m[g]+L,data:{[g]:A,centerOffset:E-A-L,...N&&{alignmentOffset:L}},reset:N}}}),v6=(e,t)=>{let{name:n,fn:o}=Gne(e);return{name:n,fn:o,options:[e,t]}}});var S6,k6=f(()=>{"use strict";S6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Nd,DS=f(()=>{"use strict";Nd={sideX:"left",sideY:"top"}});var Gb,qb,R6,C6,E6,T6,P6,VS=f(()=>{"use strict";Gb="--available-width",qb="--available-height",R6="--anchor-width",C6="--anchor-height",E6="--transform-origin",T6="--positioner-width",P6="--positioner-height"});function L6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function A6(e,t,n){let{rects:o,placement:r}=e;return{side:L6(t,An(r),n),align:Xo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function Yb(e){return qne(e,y6)}function qne(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:p=!1,arrowPadding:u=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:w,mounted:b,collisionAvoidance:x,shift:y,nodeId:k,adaptiveOrigin:v,lazyFlip:R=!1,externalTree:S}=e,C=x.side||"flip",P=x.align||"flip",I=x.fallbackAxisSide||"end",O=y?.crossAxis??!1,_=y?.rootBoundary,M=typeof n=="function"?n:void 0,E=ne(M),A=M?E:n,N=wt(n),L=wt(b),B=ji()==="rtl",[H,V]=Qo.useState(null);!b&&H!==null&&V(null);let W=R==="placement",U=H?An(H):null,X=H&&W?Xo(H)||"center":null,z=U||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],G=X||s,J=G==="center"?z:`${z}-${G}`,q=c;typeof q=="number"?q={top:q,right:q,bottom:q,left:q}:q&&(q={top:q.top||0,right:q.right||0,bottom:q.bottom||0,left:q.left||0});let ce=1,ie=r==="bottom"?ce:0,ye=r==="top"?ce:0,Ce=r==="right"?ce:0,le=r==="left"?ce:0,he={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:q},re=Qo.useRef(null),_e=wt(i),de=wt(a),Y=typeof i!="function"?i:0,pe=typeof a!="function"?a:0,Q=[];g&&Q.push(g),Q.push(tS(et=>{let cn=A6(et,r,B),dn=typeof _e.current=="function"?_e.current(cn):_e.current,pn=typeof de.current=="function"?de.current(cn):de.current;return{mainAxis:dn,crossAxis:pn,alignmentAxis:pn}},[Y,pe,B,r]));let we=P==="none"&&C!=="shift",Z=!we&&(p||O||C==="shift"),fe=C==="none"?null:rS({...he,padding:{top:q.top+ce+ie,right:q.right+ce+le,bottom:q.bottom+ce+ye,left:q.left+ce+Ce},mainAxis:!O&&C==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),Ae=we?null:nS({...he,rootBoundary:_,mainAxis:P!=="none",crossAxis:Z,limiter:p||O?void 0:oS(et=>{if(!re.current)return{};let{width:cn,height:dn}=re.current.getBoundingClientRect(),pn=To(An(et.placement)),Wo=pn==="y"?cn:dn,tn=pn==="y"?q.left+q.right:q.top+q.bottom;return{offset:Wo/2+tn/2}})},[he,p,O,_,q,P]);C==="shift"||P==="shift"||G==="center"?Q.push(Ae,fe):Q.push(fe,Ae),Q.push(iS({...he,apply({elements:{floating:et},availableWidth:cn,availableHeight:dn,rects:pn}){if(!L.current)return;let Wo=et.style;Wo.setProperty(N6,`${cn}px`),Wo.setProperty(M6,`${dn}px`);let tn=ot(et).devicePixelRatio||1,{x:ks,y:Ke,width:Et,height:un}=pn.reference,_o=(Math.round((ks+Et)*tn)-Math.round(ks*tn))/tn,$o=(Math.round((Ke+un)*tn)-Math.round(Ke*tn))/tn;Wo.setProperty(R6,`${_o}px`),Wo.setProperty(C6,`${$o}px`)}}),v6(et=>({element:re.current||Oe(et.elements.floating).createElement("div"),padding:re.current?u:0}),[u]),{name:"transformOrigin",fn(et){let{elements:{floating:cn},middlewareData:dn,placement:pn,platform:Wo,rects:tn,y:ks}=et,Ke=An(pn),Et=Xo(pn),un=To(Ke)==="y",_o=re.current,$o=typeof i=="function"?i(A6(et,r,B)):i,Si;if(!_o&&Et&&Math.abs(un?dn.shift?.x||0:dn.shift?.y||0)<=1)Si=Et==="start"===(un&&Wo.isRTL?.(cn)===!0)?"100%":"0%";else{let Cs=un?dn.arrow?.x||0:dn.arrow?.y||0,uu=un?_o?.clientWidth||0:_o?.clientHeight||0;Si=`${Cs+uu/2}px`}let Rs=Ke==="top"||Ke==="left"?`calc(100% + ${$o}px)`:`${-$o}px`;return Z&&un&&Math.abs(dn.shift?.y||0)>$o&&(Rs=`${tn.reference.y+tn.reference.height/2-ks}px`),cn.style.setProperty(E6,un?`${Si} ${Rs}`:`${Rs} ${Si}`),{}}},S6,v),K(()=>{!b&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,w]);let je=Qo.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:$,elements:oe,x:se,y:te,middlewareData:me,update:Ye,placement:Ue,context:Qe,isPositioned:Ft,floatingStyles:_n}=t({rootContext:w,open:h?b:void 0,placement:J,middleware:Q,strategy:o,whileElementsMounted:h?void 0:(...et)=>Zu(...et,je),nodeId:k,externalTree:S}),{sideX:Qn,sideY:jo}=me.adaptiveOrigin||Nd,lt=Ft?o:"fixed",eo=Qo.useMemo(()=>{let et;return Ft?v?et={position:lt,[Qn]:se,[jo]:te}:et={..._n,position:lt}:et={position:lt,top:0,left:0},et[N6]="100vw",et[M6]="100vh",Ft||(et.opacity=0),et},[v,lt,Qn,se,jo,te,_n,Ft]),to=Qo.useRef(null);K(()=>{if(!b)return;let et=N.current,cn=typeof et=="function"?et():et,pn=(O6(cn)?cn.current:cn)||null||null;pn!==to.current&&($.setPositionReference(pn),to.current=pn)},[b,$,A,N]),Qo.useEffect(()=>{if(!b)return;let et=N.current;typeof et!="function"&&O6(et)&&et.current!==to.current&&($.setPositionReference(et.current),to.current=et.current)},[b,$,A,N]),Qo.useEffect(()=>{if(h&&b&&oe.reference&&oe.floating)return Zu(oe.reference,oe.floating,Ye,je)},[h,b,oe,Ye,je]);let zo=An(Ue),qt=L6(r,zo,B),vo=Xo(Ue)||"center",no=!!me.hide?.referenceHidden;K(()=>{R&&b&&Ft&&(zo!==z||W&&vo!==G)&&V(Ue)},[R,W,b,Ft,Ue,zo,vo,z,G]);let Uo=Qo.useMemo(()=>({position:"absolute",top:me.arrow?.y,left:me.arrow?.x}),[me.arrow]),xr=me.arrow?.centerOffset!==0;return Qo.useMemo(()=>({positionerStyles:eo,arrowStyles:Uo,arrowRef:re,arrowUncentered:xr,side:qt,align:vo,physicalSide:zo,anchorHidden:no,refs:$,context:Qe,isPositioned:Ft,update:Ye}),[eo,Uo,re,xr,qt,vo,zo,no,$,Qe,Ft,Ye])}function O6(e){return e!=null&&"current"in e}var Qo,N6,M6,BS=f(()=>{"use strict";"use client";Qo=l(D(),1);As();hn();He();Aa();dt();Zo();w6();Pd();_6();k6();DS();VS();N6=Gb,M6=qb});function Md(e){return e==="starting"?x4:nt}var Kb=f(()=>{"use strict";zt();Yl()});function Xb(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ve("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Md(o),r],stateAttributesMapping:Qr})}var HS=f(()=>{"use strict";"use client";Re();Xe();Kb()});function V6(e,t,n,o){let[r,i]=D6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Oe(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-Yne)},[e,t,n]),yh(e&&(!t||r),o)}var D6,Yne,B6=f(()=>{"use strict";"use client";D6=l(D(),1);hn();Q0();He();Yne=20});var H6,F6,j6=f(()=>{"use strict";"use client";H6=l(D(),1);Xe();F6=H6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ve("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var z6=f(()=>{"use strict"});var Tke,Pke,U6=f(()=>{"use strict";Re();Tke=$e.popupOpen,Pke=$e.pressed});var W6=f(()=>{"use strict"});var Nke,Mke,Ake,FS=f(()=>{"use strict";Re();Nke=$e.popupOpen,Mke=F.startingStyle,Ake=F.endingStyle});var $6=f(()=>{"use strict";FS()});var Dke,Vke,Bke,Hke,jS=f(()=>{"use strict";Re();Dke=F.open,Vke=F.closed,Bke=F.startingStyle,Hke=F.endingStyle});var zS=f(()=>{"use strict"});var jke,zke,Uke,Wke,$ke,US=f(()=>{"use strict";Re();jke=F.open,zke=F.closed,Uke=F.anchorHidden,Wke=F.side,$ke=F.align});var qke,Yke,Kke,Xke,Zke,Jke,Qke,WS=f(()=>{"use strict";Re();qke=F.open,Yke=F.closed,Kke=F.startingStyle,Xke=F.endingStyle,Zke=F.side,Jke=F.align,Qke=F.anchorHidden});var tRe,nRe,oRe,rRe,$S=f(()=>{"use strict";Re();tRe=F.open,nRe=F.closed,oRe=F.side,rRe=F.align});var Z6=f(()=>{"use strict"});var J6=f(()=>{"use strict"});var Wa=f(()=>{"use strict"});var Q6=f(()=>{"use strict";z6();U6();OS();W6();$6();jS();zS();US();WS();$S();J6();Wa()});var e8,GS,t8=f(()=>{"use strict";"use client";e8=l(D(),1);hh();Xe();GS=e8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:p,buttonRef:u}=Yo({disabled:i,focusableWhenDisabled:s,native:a});return ve("button",t,{state:{disabled:i},ref:[n,u],props:[c,p]})})});var n8=f(()=>{"use strict"});var qS=f(()=>{"use strict";t8();n8()});var o8=f(()=>{"use strict"});function Jb(){return Zb.useContext(YS)}var Zb,YS,Qb=f(()=>{"use strict";"use client";Zb=l(D(),1),YS=Zb.createContext({disabled:!1})});function i8(e,t,n,o=!0,r,i){let[s,a]=r8.useState(),d=Pt(r?`${r}-label`:void 0),c=!!i?.trim(),u=e??(c?void 0:t)??s;return K(()=>{let m=e||t||c||!o?void 0:roe(n.current,d);s!==m&&a(m)}),u}function roe(e,t){let n=ioe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function ioe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var r8,s8=f(()=>{"use strict";"use client";r8=l(D(),1);He();Co()});var a8=f(()=>{"use strict"});var hRe,bRe,l8=f(()=>{"use strict";nn();hRe=ze.startingStyle,bRe=ze.endingStyle});var c8=f(()=>{"use strict";a8();o8();l8()});function oc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var ex=f(()=>{"use strict"});function ZS(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function d8(e,t){let n=null;for(let o of e.keys())if(ZS(o,t)){if(!o.validity.valid)return o;n??=o}return n}function p8(e){return{...tc,valid:!e,customError:e}}function XS(e){return e&&e.validationMessage?[e.validationMessage]:[]}function u8(e){let{elementRef:t,formRef:n}=Gn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:p,validationMode:u,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Yt(),w=St(),b=Fs.useRef(null),x=ft(()=>new Map).current,y=Fs.useRef(0),k=Fs.useRef(null),v=Fs.useCallback((I,O)=>(x.set(I,O),()=>{x.delete(I)}),[x]),R=ne(()=>{let I=d8(x,t.current);return I&&x.get(I)?.controlRef.current||null}),S=ne(async(I,O=!1)=>{y.current+=1;let _=y.current;function M(z,G=a){let J=m.current??g;if(J==null)return;let q=n.current.fields.get(J);if(!q)return;let ce=oc(z,G);n.current.fields.set(J,{...q,validityData:ce})}function E(z,G){let J=z.valid===!1?G:[];return{value:I,state:z,error:J[0]??"",errors:J,initialValue:i.initialValue}}function A(z,G){let J=z.validity.customError?z.validationMessage:"",q=G.replace(/\r\n?/g,`
`);z.setCustomValidity(q),k.current=[z,q,J]}function N(){let z=k.current;k.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function L(z,G,J){let q=E(z,G);M(q,J),o(q)}function j(z){let G=KS.reduce((q,ce)=>(q[ce]=z.validity[ce],q),{}),J=!1;for(let q of KS)if(q!=="valid"){if(q==="valueMissing"&&G[q])J=!0;else if(G[q])return G}return J&&!d.current&&(G.valid=!0,G.valueMissing=!1),G}function B(){return x.size>0?d8(x,t.current):b.current}let H=B();function V(){return H=B(),H?.willValidate?j(H):p8(!1)}if(O){if(c.valid!==!1||!H)return;if(!H.validity.valueMissing){N();let z=B(),G=z?.validity.customError?XS(z):[];L(p8(G.length>0),G,!1);return}for(let z of KS)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&H.validity[z])return}w.clear(),N();let W=V(),U=XS(H),X=p();if(U.length===0||X){let z=Array.from(n.current.fields.values()).reduce((q,ce)=>(ce.name&&(q[ce.name]=ce.getValue()),q),{}),G=r(I,z),J;if(typeof G=="object"&&G!==null&&"then"in G){if(W.valid===!1?L(W,U):(u==="onSubmit"||!i.state.customError)&&(W.valid=null,L(W,U)),J=await G,_!==y.current)return;W=V()}else J=G;U=J?[].concat(J).filter(Boolean):[],U.length>0?(W.valid=!1,W.customError=!0,H?.willValidate&&A(H,U.join(`
`))):U=XS(H)}L(W,U)}),C=ne((I,O=!1)=>{if(w.clear(),y.current+=1,O)return;let _=p();_&&I!==""&&s?w.start(s,()=>{S(I)}):S(I,!_)}),P=Fs.useCallback((I,O={})=>_t(h(O),c.valid===!1&&!c.disabled&&!I?{"aria-invalid":!0}:nt),[h,c.disabled,c.valid]);return Fs.useMemo(()=>({getValidationProps:P,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:R,commit:S,change:C}),[P,x,v,R,S,C])}var Fs,KS,JS=f(()=>{"use strict";"use client";Fs=l(D(),1);zt();zn();dt();jn();Pr();Ta();Jo();Hs();ex();KS=Object.keys(tc)});var f8=f(()=>{"use strict"});var m8=f(()=>{"use strict";f8()});var g8=f(()=>{"use strict"});var h8=f(()=>{"use strict"});var MRe,ARe,b8=f(()=>{"use strict";nn();MRe=ze.startingStyle,ARe=ze.endingStyle});var x8=f(()=>{"use strict";h8();b8();cN();g8();lN()});function y8(e,t){let n=Pt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var w8=f(()=>{"use strict";"use client";He();Co()});function tx(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Yt(),d=ne(g=>{a(g),r?.(g)}),c=y8(t,d),p=s??n;function u(g){if(i){i(g,p);return}if(!p)return;let h=uoe(g.currentTarget,p);Ze(h)&&foe(h)}function m(g){let h=mt(g.nativeEvent);Jr(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&u(g))}return o?{id:c,htmlFor:p,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function uoe(e,t){let n=e.getRootNode();for(;qo(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Oe(e).getElementById(t)}function foe(e){e.focus({focusVisible:!0})}var QS=f(()=>{"use strict";"use client";It();hn();dt();Vs();w8();Pr()});var Ad,v8,_8=f(()=>{"use strict";"use client";Ad=l(D(),1);od();Ia();Xe();nn();v8=Ad.memo(Ad.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Ad.useRef(null),{transitionStatus:p,setMounted:u}=Ei(a),g=ve("span",t,{ref:[n,c],state:{selected:a,transitionStatus:p},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Ro});return ko({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||u(!1)}}),g}))});var S8=f(()=>{"use strict"});var k8=f(()=>{"use strict"});var ZRe,JRe,R8=f(()=>{"use strict";Re();ZRe=$e.popupOpen,JRe=$e.pressed});var eCe,tCe,C8=f(()=>{"use strict";nn();eCe=ze.startingStyle,tCe=ze.endingStyle});var E8=f(()=>{"use strict";S8();OS();k8();R8();jS();zS();US();WS();$S();Z6();C8();FS();Wa()});var ek=f(()=>{"use strict"});function P8(e){let t=nx.useContext(xoe);if(t===void 0&&!e)throw new Error(it(69));return t}var nx,xoe,I8=f(()=>{"use strict";"use client";fn();nx=l(D(),1),xoe=nx.createContext(void 0)});function ox(e){let[t,n]=N8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var N8,tk=f(()=>{"use strict";"use client";N8=l(D(),1)});function nk(e){let t=gn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Da(n)!==i||Da(o)!==s)&&(n=i,o=s),{width:n,height:o}}var M8=f(()=>{"use strict";As();It()});var cf,df,ok=f(()=>{"use strict";cf="--popup-width",df="--popup-height"});function L8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=nd(t,!0),p=ro(),u=sx.useRef(null),m=ne(i),g=ne(s),h=sx.useMemo(()=>yoe(a,d),[a,d]);K(()=>{if(!r){u.current=null;return}if(!t||!n)return;let w=O8(t,h);rk(t,"auto");let b=ix(t,"position","static"),x=ix(t,"transform","none"),y=ix(t,"scale","1"),k=O8(n,{[Gb]:"max-content",[qb]:"max-content"});function v(){b(),x(),k(),y()}if(m?.(),u.current===null){rx(n,"max-content");let P=nk(t);return u.current=P,rx(n,P),v(),g?.(null,P),w}rx(n,"max-content");let R=u.current,S=nk(t);u.current=S,rk(t,R),v(),g?.(R,S),rx(n,S);let C=new AbortController;return p.request(()=>{rk(t,S),c(()=>{t.style.setProperty(cf,"auto"),t.style.setProperty(df,"auto")},C.signal)}),()=>{C.abort(),p.cancel(),w()}},[o,t,n,c,p,r,m,g,h])}function yoe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?nt:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function ix(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function O8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(ix(e,o,r));return n.length?()=>{n.forEach(o=>o())}:tt}function rk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(cf,n),e.style.setProperty(df,o)}function rx(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(T6,n),e.style.setProperty(P6,o)}var sx,D8=f(()=>{"use strict";"use client";sx=l(D(),1);Ci();He();dt();zt();oh();M8();ok();VS()});var V8,B8,ax,H8=f(()=>{"use strict";"use client";V8=l(D(),1);Pd();B8=l(T(),1),ax=function(t){let{direction:n="ltr"}=t,o=V8.useMemo(()=>({direction:n}),[n]);return(0,B8.jsx)(AS.Provider,{value:o,children:t.children})}});var F8=f(()=>{"use strict";H8();Pd()});var lx=f(()=>{"use strict";F8()});var j8,z8=f(()=>{"use strict";hn();As();DS();j8={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=ot(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Nd};let u=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(u===d){let y=Oe(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(u)&&(m=await i.getDimensions(u));let g=An(a),h=t,w=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(w=m.height-(n+o.height));let b=g==="left"?"right":Nd.sideX,x=g==="top"?"bottom":Nd.sideY;return{x:h,y:w,data:{sideX:b,sideY:x}}}}});var U8,W8=f(()=>{"use strict";U8="data-activation-direction"});function Y8(e){let{store:t,side:n,children:o}=e,r=ji(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),p=t.useState("popupElement"),u=t.useState("positionerElement"),m=ox(a?i:null),g=Soe(s,d),h=Dn.useRef(null),[w,b]=Dn.useState(null),[x,y]=Dn.useState(null),k=Dn.useRef(null),v=Dn.useRef(null),R=nd(k,!0),S=ro(),C=Dn.useRef(null),[P,I]=Dn.useState(null),[O,_]=Dn.useState(!1);K(()=>(t.set("adaptiveOrigin",j8),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let M=ne(()=>{k.current?.style.setProperty("animation","none"),k.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),E=ne(H=>{k.current?.style.removeProperty("animation"),k.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),H&&I(H)}),A=ne(()=>{C.current?.abort();let H=new AbortController;C.current=H,R(()=>{b(null),I(null),h.current=null},H.signal)}),N=Dn.useRef(null);K(()=>{(!a||!c)&&(N.current=null)},[a,c]),K(()=>{if(a&&i&&m&&i!==m&&N.current!==i&&h.current){b(h.current),_(!0);let H=_oe(m,i);y(H),N.current=i}},[a,i,m]),K(()=>{w!=null&&(C.current?.abort(),_(!0),S.request(()=>{G8.flushSync(()=>{_(!1)}),A()}))},[g,w,A,S]),K(()=>{let H=k.current;if(!H)return;let V=Oe(H).createElement("div");for(let W of Array.from(H.childNodes))V.appendChild(W.cloneNode(!0));h.current=V});let L=w!=null,j;L?j=(0,Od.jsxs)(Dn.Fragment,{children:[(0,Od.jsx)("div",{"data-previous":!0,inert:Ed(!0),ref:v,style:{...P?{[cf]:`${P.width}px`,[df]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,Od.jsx)("div",{"data-current":!0,ref:k,"data-starting-style":O?"":void 0,children:o},g)]}):j=(0,Od.jsx)("div",{"data-current":!0,ref:k,children:o},g),K(()=>{let H=v.current;!H||!w||H.replaceChildren(...Array.from(w.childNodes))},[w]),L8({popupElement:p,positionerElement:u,mounted:c,content:d,onMeasureLayout:M,onMeasureLayoutComplete:E,side:n,direction:r});let B={activationDirection:voe(x),transitioning:L};return{children:j,state:B}}function voe(e){if(e)return`${$8(e.horizontal,5,"right","left")} ${$8(e.vertical,5,"down","up")}`}function $8(e,t,n,o){return e>t?n:e<-t?o:""}function _oe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Soe(e,t){let[n,o]=Dn.useState(0),r=Dn.useRef(e),i=Dn.useRef(t),s=Dn.useRef(!1);return K(()=>{let a=r.current,d=i.current,c=e!==a,p=t!==d;c?(o(u=>u+1),s.current=!p):s.current&&p&&(o(u=>u+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Dn,G8,Od,q8,K8=f(()=>{"use strict";"use client";Dn=l(D(),1),G8=l(yr(),1);Lb();Ci();tk();He();dt();hn();oh();D8();lx();z8();ok();W8();Od=l(T(),1),q8={activationDirection:e=>e?{[U8]:e}:null}});function cx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var ik=f(()=>{"use strict"});var X8=f(()=>{"use strict"});var FCe,jCe,zCe,UCe,sk=f(()=>{"use strict";Re();FCe=F.open,jCe=F.closed,zCe=F.side,UCe=F.align});var $Ce,GCe,qCe,YCe,ak=f(()=>{"use strict";Re();$Ce=F.open,GCe=F.closed,qCe=F.startingStyle,YCe=F.endingStyle});var XCe,ZCe,lk=f(()=>{"use strict";nn();XCe=ze.startingStyle,ZCe=ze.endingStyle});var ck=f(()=>{"use strict"});var dk=f(()=>{"use strict"});var QCe,e5e,t5e,n5e,o5e,r5e,pk=f(()=>{"use strict";Re();QCe=F.open,e5e=F.closed,t5e=F.startingStyle,n5e=F.endingStyle,o5e=F.side,r5e=F.align});var uk=f(()=>{"use strict"});var s5e,a5e,l5e,c5e,d5e,fk=f(()=>{"use strict";Re();s5e=F.open,a5e=F.closed,l5e=F.anchorHidden,c5e=F.side,d5e=F.align});var mk=f(()=>{"use strict"});var u5e,f5e,gk=f(()=>{"use strict";nn();u5e=ze.startingStyle,f5e=ze.endingStyle});var g5e,h5e,a7=f(()=>{"use strict";Re();g5e=$e.popupOpen,h5e=$e.pressed});var l7=f(()=>{"use strict"});var c7=f(()=>{"use strict"});var x5e,hk=f(()=>{"use strict";Re();x5e=$e.popupOpen});var p7=f(()=>{"use strict"});var u7=f(()=>{"use strict"});var f7=f(()=>{"use strict";X8();sk();ak();ek();lk();ck();dk();pk();uk();fk();mk();gk();a7();l7();c7();Wa();hk();p7();u7()});var m7=f(()=>{"use strict"});var v5e,_5e,g7=f(()=>{"use strict";Re();v5e=$e.popupOpen,_5e=$e.pressed});var h7=f(()=>{"use strict";m7();g7();ak();uk();fk();pk();sk();ck();ek();lk();dk();mk();gk();hk();Wa()});function b7(){return dx.useContext(Moe)??Aoe}var dx,Moe,Aoe,x7=f(()=>{"use strict";"use client";dx=l(D(),1),Moe=dx.createContext(void 0),Aoe={disableStyleElements:!1}});var y7=f(()=>{"use strict"});var w7,v7=f(()=>{"use strict";"use client";yd();aA();w7=Yu(function(t){return sA("dialog",t)})});var qn={};jt(qn,{Backdrop:()=>cA,Close:()=>uA,Description:()=>gA,Handle:()=>of,Popup:()=>SA,Portal:()=>TA,Root:()=>w7,Title:()=>NA,Trigger:()=>BA,Viewport:()=>jA,createHandle:()=>UA});var _7=f(()=>{"use strict";dA();fA();hA();kA();PA();v7();zA();MA();HA();WA()});var F5e,bk=f(()=>{"use strict";Re();F5e=$e.popupOpen});var $a=f(()=>{"use strict";_7();vS();Vb();Mb();Ab();SS();bk()});var k7=f(()=>{"use strict"});var R7=f(()=>{"use strict"});var U5e,W5e,$5e,G5e,C7=f(()=>{"use strict";Re();U5e=F.open,W5e=F.closed,$5e=F.startingStyle,G5e=F.endingStyle});function rc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var xk=f(()=>{"use strict"});var K5e,X5e,E7=f(()=>{"use strict";Re();K5e=F.open,X5e=F.closed});var T7=f(()=>{"use strict"});var P7=f(()=>{"use strict"});var J5e,Q5e,eEe,tEe,I7=f(()=>{"use strict";Re();J5e=F.open,Q5e=F.closed,eEe=F.startingStyle,tEe=F.endingStyle});var oEe,rEe,iEe,sEe,N7=f(()=>{"use strict";Re();oEe=F.open,rEe=F.closed,iEe=F.startingStyle,sEe=F.endingStyle});var M7=f(()=>{"use strict";P7();R7();I7();k7();C7();E7();T7();N7();bk();Vb()});function ux(e=!1){let t=px.useContext(zoe);if(!t&&!e)throw new Error(it(86));return t}var px,zoe,yk=f(()=>{"use strict";"use client";fn();px=l(D(),1),zoe=px.createContext(void 0)});var Ga,A7,fx,O7=f(()=>{"use strict";"use client";Ga=l(D(),1);dt();jn();Co();Pr();A7=l(T(),1),fx=function(t){let n=Pt(),[o,r]=Ga.useState(n),[i,s]=Ga.useState(),[a,d]=Ga.useState([]),c=o===void 0?n:o,p=ft(()=>new Map),{messageIds:u}=Yt(),m=ne((b,x)=>{let y=p.current;x===void 0?y.delete(b):y.set(b,x),r(k=>{if(y.size===0)return k;let v;for(let R of y.values()){if(R===k)return k;v===void 0&&(v=R)}return v})}),g=ne(()=>{p.current.size===0&&r(n)}),h=Ga.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...u,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[u,a]),w=Ga.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,A7.jsx)(NS.Provider,{value:w,children:t.children})}});var wk=f(()=>{"use strict";O7()});function L7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:p}=Gn(),u=mx.useRef(null),m=mx.useRef(null),g=mx.useRef(!1),h=ne(()=>{let R=m.current;if(R)return R.getValue?R.getValue():R.value});function w(R){return R.value===void 0?h():R.value}let b=ne(()=>{let R=m.current;if(r.current=!0,!R){n(c.value);return}n(w(R))});function x(){let R=m.current;!R||!R.id||p.current.fields.set(R.id,{getValue:h,name:i??R.name,controlRef:R.controlRef,validityData:oc(c,o),validate:b})}function y(R=m.current?.id){R&&p.current.fields.delete(R)}function k(R){if(g.current)return;g.current=!0;let S=w(R);d(C=>C.initialValue===S?C:{...C,initialValue:S})}K(()=>{let R=m.current;!R||!R.id||(s(i?void 0:R.name),p.current.fields.set(R.id,{getValue:h,name:i??R.name,controlRef:R.controlRef,validityData:oc(c,o),validate:b}))},[p,h,o,i,s,b,c]),K(()=>{let R=p.current.fields;return()=>{let S=m.current?.id;S&&R.delete(S)}},[p]);let v=ne((R,S)=>{if(!S){u.current===R&&(u.current=null,t(void 0,!0),y(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,P=u.current;P&&P!==R&&t(void 0,!0),u.current=R,m.current=S,i||s(S.name),a.current=S.id,C&&C!==S.id&&y(C),k(S),x()});return[b,v]}var mx,D7=f(()=>{"use strict";"use client";mx=l(D(),1);He();dt();ex();Hs()});var xn,gx,Uoe,V7,B7=f(()=>{"use strict";"use client";xn=l(D(),1);He();dt();lo();Jo();yk();Hs();wk();Xe();JS();D7();gx=l(T(),1),Uoe=xn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Gn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:p=r,name:u,disabled:m=!1,invalid:g,dirty:h,touched:w,actionsRef:b,style:x,...y}=t,k=ux(!0)?.disabled,v=ne(d||(()=>null)),R=k||m,[S,C]=xn.useState(!1),[P,I]=xn.useState(!1),[O,_]=xn.useState(!1),[M,E]=xn.useState(!1),A=xn.useRef(void 0),N=h??P,L=w??S,j=xn.useRef(N),B=xn.useRef(void 0),[H,V]=xn.useState(),W=u??H;K(()=>{h!==void 0&&(j.current=h)},[h]);let U=ne(Y=>{h===void 0&&(Y&&(j.current=!0),I(Y))}),X=ne(Y=>{w===void 0&&C(Y)}),z=ne(()=>p==="onChange"||p==="onSubmit"&&i.current>0),G=W&&Object.hasOwn(o,W)?o[W]:null,J=!!(Array.isArray(G)?G.length:G),q=g===!0||J,[ce,ie]=xn.useState({state:tc,error:"",errors:[],value:null,initialValue:null}),ye=!q&&(R?null:ce.state.valid),Ce=xn.useMemo(()=>({disabled:R,touched:L,dirty:N,valid:ye,filled:O,focused:M}),[R,L,N,ye,O,M]),le=u8({setValidityData:ie,validate:v,validityData:ce,validationDebounceTime:c,invalid:q,markedDirtyRef:j,state:Ce,shouldValidateOnChange:z,validationMode:p,registeredFieldIdRef:B}),[he,re]=L7({change:le.change,commit:le.commit,invalid:q,markedDirtyRef:j,name:u,setRegisteredFieldName:V,registeredFieldIdRef:B,setValidityData:ie,validityData:ce});xn.useImperativeHandle(b,()=>({validate:he}),[he]);let _e=xn.useMemo(()=>({invalid:q,name:W,validityData:ce,setValidityData:ie,disabled:R,setTouched:X,setDirty:U,setFilled:_,setFocused:E,focusOwnerRef:A,validationMode:p,shouldValidateOnChange:z,state:Ce,registerFieldControl:re,validation:le}),[q,W,ce,R,X,U,_,E,p,z,Ce,re,le]),de=ve("div",t,{ref:n,state:Ce,props:y,stateAttributesMapping:an});return(0,gx.jsx)(IS.Provider,{value:_e,children:de})}),V7=xn.forwardRef(function(t,n){return(0,gx.jsx)(fx,{children:(0,gx.jsx)(Uoe,{...t,ref:n})})})});var pf,H7,F7=f(()=>{"use strict";"use client";pf=l(D(),1);lo();Jo();Xe();Pr();QS();Qb();H7=pf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Nt(!1),p=Jb(),{labelId:u}=Yt(),m={...c.state,disabled:c.disabled||p.disabled},g=pf.useRef(null),h=tx({id:u??s,native:a});return ve("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:an})})});var ic,vk,Woe,j7,z7=f(()=>{"use strict";"use client";ic=l(D(),1);He();lo();Pr();Jo();Hs();Xe();Co();Ia();nn();od();vk=l(T(),1),Woe={...an,...Ro},j7=ic.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Pt(r),{validityData:p,state:u,name:m}=Nt(!1),{setMessageIds:g}=Yt(),{errors:h}=Gn(),w=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:u.disabled?y=!1:x?y=!!p.state[s]:y=b||p.state.valid===!1;let{mounted:k,transitionStatus:v,setMounted:R}=Ei(y);K(()=>{if(!(!y||!c))return g(L=>L.concat(c)),()=>{g(L=>L.filter(j=>j!==c))}},[y,c,g]);let S=ic.useRef(null),[C,P]=ic.useState(null),[I,O]=ic.useState(null),_=p.error;!x&&b?_=w:p.errors.length>1&&(_=p.errors);let M=_;Array.isArray(_)&&(M=_.length>1?(0,vk.jsx)("ul",{children:_.map(L=>(0,vk.jsx)("li",{children:L},L))}):_[0]);let E=Array.isArray(_)?JSON.stringify(_):_;y&&E!==I&&(O(E),P(M)),ko({open:y,ref:S,onComplete(){y||R(!1)}});let A={...u,transitionStatus:v},N=ve("div",t,{ref:[n,S],state:A,props:[{id:c,children:y?M:C},d],stateAttributesMapping:Woe,enabled:k});return k?N:null})});var U7,W7,$7=f(()=>{"use strict";"use client";U7=l(D(),1);He();lo();Pr();Jo();Co();Xe();Qb();W7=U7.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Pt(r),c=Nt(!1),p=Jb(),{setMessageIds:u}=Yt(),m={...c.state,disabled:c.disabled||p.disabled};return K(()=>{if(d)return u(h=>h.concat(d)),()=>{u(h=>h.filter(w=>w!==d))}},[d,u]),ve("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:an})})});var hx,G7,q7=f(()=>{"use strict";"use client";hx=l(D(),1);He();dt();zn();lo();Wb();af();Hs();Pr();lf();Jo();Xe();Td();At();Ot();G7=hx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:p,autoFocus:u=!1,style:m,...g}=t,{state:h,name:w,disabled:b,setTouched:x,setDirty:y,validityData:k,setFilled:v,validationMode:R,validation:S}=Nt(),{clearErrors:C,elementRef:P,submitCountRef:I}=Gn(),O=b||d,_=w??s,M={...h,disabled:O},{labelId:E}=Yt(),A=Ua({id:i}),N=a!==void 0,L=a==null?void 0:String(a),j=ne(()=>S.inputRef.current?.value);za(S.inputRef,A,L,j,!O,s),K(()=>{let U=L??S.inputRef.current?.value;U!==void 0&&v(U!=="")},[L,p,S.inputRef,v]),Fi(L,()=>{L!==void 0&&(C(_),y(L!==(k.initialValue??"")),S.change(L))});let B=hx.useRef(null),H=Id(O,B),V=St();return ve("input",t,{ref:[n,B],state:M,props:[{id:A,disabled:O,name:_,ref:S.inputRef,"aria-labelledby":E,autoFocus:u,...N?{value:a}:{defaultValue:p},onChange(U){let X=U.currentTarget.value,z=ke(be.none,U.nativeEvent);c?.(X,z),!N&&(y(X!==(k.initialValue??"")),v(X!==""),!U.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(_),S.change(X)))},onFocus(){H(!0)},onBlur(U){if(x(!0),H(!1),R==="onBlur"){let X=U.currentTarget.value;S.commit(X),N&&queueMicrotask(()=>{let z=S.inputRef.current?.value;z!==void 0&&z!==X&&z!==(k.initialValue??"")&&S.commit(z)})}},onKeyDown(U){if(U.currentTarget.tagName==="INPUT"&&U.key==="Enter"){x(!0);let X=U.currentTarget.value,z=U.currentTarget.form;if(z&&z===P.current&&!U.defaultPrevented){let G=U.currentTarget,J=I.current;V.start(0,()=>{I.current===J&&S.commit(G.value)})}else S.commit(X)}}},g,U=>S.getValidationProps(O,U)],stateAttributesMapping:an})})});var uf,Y7,K7,X7=f(()=>{"use strict";"use client";uf=l(D(),1);lo();ex();od();Y7=l(T(),1),K7=function(t){let{children:n}=t,{validityData:o,invalid:r}=Nt(!1),i=uf.useMemo(()=>oc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ei(s),d=uf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,Y7.jsx)(uf.Fragment,{children:n(d)})}});var bx,_k,Z7,J7=f(()=>{"use strict";"use client";bx=l(D(),1);lo();Jo();Xe();Qb();wk();_k=l(T(),1),Z7=bx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Nt(!1),p=c||s,u={...d,disabled:p},m=bx.useMemo(()=>({disabled:p}),[p]),g=ve("div",t,{ref:n,state:u,props:a,stateAttributesMapping:an});return(0,_k.jsx)(fx,{children:(0,_k.jsx)(YS.Provider,{value:m,children:g})})})});var Kt={};jt(Kt,{Control:()=>G7,Description:()=>W7,Error:()=>j7,Item:()=>Z7,Label:()=>H7,Root:()=>V7,Validity:()=>K7});var Q7=f(()=>{"use strict";B7();F7();z7();$7();q7();X7();J7()});var eO=f(()=>{"use strict"});var tO=f(()=>{"use strict"});var B2e,H2e,nO=f(()=>{"use strict";nn();B2e=ze.startingStyle,H2e=ze.endingStyle});var oO=f(()=>{"use strict"});var rO=f(()=>{"use strict"});var Nr=f(()=>{"use strict";Q7();eO();tO();nO();oO();PS();rO()});var iO=f(()=>{"use strict"});var sO=f(()=>{"use strict"});var aO=f(()=>{"use strict";iO();sO()});var lO=f(()=>{"use strict"});var cO,dO,ff,pO=f(()=>{"use strict";"use client";cO=l(D(),1);Nr();dO=l(T(),1),ff=cO.forwardRef(function(t,n){return(0,dO.jsx)(Kt.Control,{ref:n,...t})})});var uO=f(()=>{"use strict"});var xx=f(()=>{"use strict";pO();uO()});var Sk,fO=f(()=>{"use strict";Sk="data-composite-item-active"});function mO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:p,disabledIndices:u,modifierKeys:m=vr}=e,[g,h]=sc.useState(0),w=o!=null,b=sc.useRef(null),x=So(b,d),y=sc.useRef([]),k=sc.useRef(!1),v=sc.useRef(null),R=s??g,S=ne((_,M=!1)=>{if(v.current=y.current[_]??null,(a??h)(_),M){let E=y.current[_];mS(b.current,E,i,n)}}),C=ne(_=>{if(_.size===0)return;if(k.current){let N=y.current,L=N.indexOf(v.current);if(L===-1){let j=N[R];!j||Ls(N,R,u)?S(Qoe(N,u)):v.current=j}else L!==R&&S(L);return}k.current=!0;let M=Array.from(_.keys()),E=M.find(N=>N?.hasAttribute(Sk))??null,A=E?_.get(E)?.index??-1:-1;if(A!==-1)S(A);else if(Ls(M,R,u)){let N=Va(M,{disabledIndices:u});Os(M,N)||S(N)}mS(b.current,E,i,n)});K(()=>{if(u==null||s!=null||!k.current)return;let _=y.current;if(Ls(_,R,u)){let M=Va(_,{disabledIndices:u});Os(_,M)||S(M)}},[u,s,R,y,S]);let P=ne((_,M,E)=>r?r(_,M,E,y):E),I=ne(_=>{let M=_.key===Ib||_.key===Nb;if(!Cd.has(_.key)||!c&&M||ere(_,m)||!b.current)return;let A=i==="rtl",N=A?Tb:Pb,L=A?Pb:Tb,j=n==="vertical"?Eb:N,B=n==="vertical"?Cb:L,H=mt(_.nativeEvent);if(H!=null&&fS(H)&&!cx(H)){let G=H.selectionStart,J=H.selectionEnd,q=H.value;if(G==null||_.shiftKey||G!==J||_.key!==B&&G<q.length||_.key!==j&&G>0)return}let V=R,W=$l(y,u),U=ud(y,u);o!=null&&(V=o({disabledIndices:u,elementsRef:y,event:_,highlightedIndex:R,loopFocus:t,maxIndex:U,minIndex:W,onLoop:P,orientation:n,rtl:A}));let X=n!=="vertical"&&_.key===N||n!=="horizontal"&&_.key===Eb,z=n!=="vertical"&&_.key===L||n!=="horizontal"&&_.key===Cb;c&&(_.key===Ib?V=W:_.key===Nb&&(V=U)),V===R&&(X||z)&&(t&&V===U&&X?(V=W,r&&(V=r(_,R,V,y))):t&&V===W&&z?(V=U,r&&(V=r(_,R,V,y))):V=Va(y.current,{startingIndex:V,decrement:z,disabledIndices:u})),V!==R&&!Os(y.current,V)&&(p&&_.stopPropagation(),(w||M||X||z)&&_.preventDefault(),S(V,!0),queueMicrotask(()=>{y.current[V]?.focus()}))});return{props:{ref:x,onFocus(_){let M=b.current,E=mt(_.nativeEvent);!M||E==null||!fS(E)||E.setSelectionRange(0,E.value.length)},onKeyDown:I},highlightedIndex:R,onHighlightedIndexChange:S,elementsRef:y,onMapChange:C,relayKeyboardEvent:I}}function Qoe(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Ls(e,o,t))){if(r.hasAttribute(Sk))return o;n===-1&&(n=o)}}return Math.max(n,0)}function ere(e,t){for(let n of xA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var sc,gO=f(()=>{"use strict";"use client";sc=l(D(),1);ik();dt();Ol();He();zt();Qu();fO();Vs()});function bO(e){let{render:t,className:n,style:o,refs:r=vr,props:i=vr,state:s=nt,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:p,grid:u,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:w,stopEventPropagation:b=!0,rootRef:x,disabledIndices:y,modifierKeys:k,highlightItemOnHover:v=!1,tag:R="div",...S}=e,C=ji(),{props:P,highlightedIndex:I,onHighlightedIndexChange:O,elementsRef:_,onMapChange:M,relayKeyboardEvent:E}=mO({grid:u,loopFocus:m,onLoop:g,orientation:p,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:y,modifierKeys:k}),A=ve(R,e,{state:s,ref:r,props:[P,...i,S],stateAttributesMapping:a}),N=hO.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:O,highlightItemOnHover:v,relayKeyboardEvent:E}),[I,O,v,E]);return(0,kk.jsx)(H0.Provider,{value:N,children:(0,kk.jsx)(sh,{elementsRef:_,onMapChange:L=>{w?.(L),M(L)},children:A})})}var hO,kk,xO=f(()=>{"use strict";"use client";hO=l(D(),1);zt();D0();gO();F0();Xe();Pd();kk=l(T(),1)});var yO=f(()=>{"use strict"});var wO=f(()=>{"use strict";yO()});var vO=f(()=>{"use strict"});var _O=f(()=>{"use strict";vO()});var SO=f(()=>{"use strict"});var kO=f(()=>{"use strict"});var fTe,mTe,gTe,hTe,RO=f(()=>{"use strict";Re();fTe=F.open,mTe=F.closed,gTe=F.startingStyle,hTe=F.endingStyle});var CO=f(()=>{"use strict"});var xTe,yTe,EO=f(()=>{"use strict";Re();xTe=$e.popupOpen,yTe=$e.pressed});var vTe,_Te,STe,kTe,RTe,TO=f(()=>{"use strict";Re();vTe=F.open,_Te=F.closed,STe=F.anchorHidden,kTe=F.side,RTe=F.align});var ETe,TTe,PTe,ITe,PO=f(()=>{"use strict";Re();ETe=F.open,TTe=F.closed,PTe=F.startingStyle,ITe=F.endingStyle});var MTe,ATe,OTe,LTe,DTe,VTe,BTe,IO=f(()=>{"use strict";Re();MTe=F.open,ATe=F.closed,OTe=F.startingStyle,LTe=F.endingStyle,DTe=F.anchorHidden,VTe=F.side,BTe=F.align});var FTe,jTe,zTe,UTe,NO=f(()=>{"use strict";Re();FTe=F.open,jTe=F.closed,zTe=F.side,UTe=F.align});var MO=f(()=>{"use strict"});var $Te,AO=f(()=>{"use strict";Re();$Te=$e.popupOpen});var OO=f(()=>{"use strict";CO();RO();EO();SO();TO();PO();kO();IO();NO();MO();AO()});var LO=f(()=>{"use strict"});var DO=f(()=>{"use strict"});var VO=f(()=>{"use strict"});var BO=f(()=>{"use strict"});var HO=f(()=>{"use strict"});var FO=f(()=>{"use strict"});var jO=f(()=>{"use strict"});var zO=f(()=>{"use strict"});var UO=f(()=>{"use strict";LO();DO();VO();BO();HO();FO();jO();zO()});var WO=f(()=>{"use strict"});var $O=f(()=>{"use strict"});var GO=f(()=>{"use strict"});var qO=f(()=>{"use strict";WO();$O();GO();Wa()});var YO=f(()=>{"use strict"});var XTe,ZTe,KO=f(()=>{"use strict";Re();XTe=$e.popupOpen,ZTe=$e.pressed});var XO=f(()=>{"use strict"});var QTe,ePe,tPe,nPe,oPe,ZO=f(()=>{"use strict";Re();QTe=F.open,ePe=F.closed,tPe=F.anchorHidden,nPe=F.side,oPe=F.align});var JO=f(()=>{"use strict"});var iPe,sPe,aPe,lPe,cPe,dPe,QO=f(()=>{"use strict";Re();iPe=F.open,sPe=F.closed,aPe=F.startingStyle,lPe=F.endingStyle,cPe=F.side,dPe=F.align});var uPe,fPe,mPe,gPe,e9=f(()=>{"use strict";Re();uPe=F.open,fPe=F.closed,mPe=F.side,gPe=F.align});var bPe,xPe,yPe,wPe,t9=f(()=>{"use strict";Re();bPe=F.open,xPe=F.closed,yPe=F.startingStyle,wPe=F.endingStyle});var n9=f(()=>{"use strict"});var o9=f(()=>{"use strict"});var r9=f(()=>{"use strict";YO();KO();XO();ZO();JO();QO();e9();t9();n9();o9()});var yx,i9,s9,a9,l9=f(()=>{"use strict";"use client";yx=l(D(),1),i9=l(yr(),1);jh();s9=l(T(),1),a9=yx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:p}=Fh({container:r,ref:n,componentProps:t,elementProps:d});return!p&&!c?null:(0,s9.jsxs)(yx.Fragment,{children:[p,c&&i9.createPortal(o,c)]})})});var c9=f(()=>{"use strict"});var RPe,d9=f(()=>{"use strict";Re();RPe=$e.popupOpen});var p9=f(()=>{"use strict"});var EPe,TPe,PPe,IPe,NPe,u9=f(()=>{"use strict";Re();EPe=F.open,TPe=F.closed,PPe=F.anchorHidden,IPe=F.side,NPe=F.align});var APe,OPe,LPe,DPe,VPe,BPe,f9=f(()=>{"use strict";Re();APe=F.open,OPe=F.closed,LPe=F.startingStyle,DPe=F.endingStyle,VPe=F.side,BPe=F.align});var FPe,jPe,zPe,UPe,m9=f(()=>{"use strict";Re();FPe=F.open,jPe=F.closed,zPe=F.side,UPe=F.align});var $Pe,GPe,qPe,YPe,g9=f(()=>{"use strict";Re();$Pe=F.open,GPe=F.closed,qPe=F.startingStyle,YPe=F.endingStyle});var h9=f(()=>{"use strict"});var b9=f(()=>{"use strict"});var x9=f(()=>{"use strict";c9();d9();p9();u9();f9();m9();g9();h9();b9()});var y9=f(()=>{"use strict"});var w9=f(()=>{"use strict"});var v9=f(()=>{"use strict"});var _9=f(()=>{"use strict"});var S9=f(()=>{"use strict"});var k9=f(()=>{"use strict"});var R9=f(()=>{"use strict";w9();y9();v9();_9();S9();k9()});var C9=f(()=>{"use strict"});var Rk,E9,T9=f(()=>{"use strict";"use client";Rk=l(D(),1),E9=Rk.createContext(void 0)});var P9=f(()=>{"use strict"});var QPe,eIe,I9=f(()=>{"use strict";nn();QPe=ze.startingStyle,eIe=ze.endingStyle});var N9=f(()=>{"use strict";P9();C9();I9()});var ni,Ck,Qre,Ek,M9=f(()=>{"use strict";"use client";ni=l(D(),1);rh();He();Ol();dt();Co();Vs();Qu();xO();lo();af();Jo();JS();yk();Hs();Pr();Td();T9();Ck=l(T(),1),Qre=[uS],Ek=ni.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:p,form:u,name:m,inputRef:g,id:h,style:w,...b}=t,{setTouched:x,setFocused:y,validationMode:k,name:v,disabled:R,state:S,validation:C,setDirty:P,setFilled:I,validityData:O}=Nt(),{labelId:_}=Yt(),{clearErrors:M,elementRef:E}=Gn(),A=ux(!0),N=R||i,L=v??m,j=Pt(h),[B,H]=Vl({controlled:c,default:p,name:"RadioGroup",state:"value"}),[V,W]=ni.useState(!1),U=ne((de,Y)=>{d?.(de,Y),!Y.isCanceled&&H(de)}),X=C.getInputControl,z=ni.useMemo(()=>({get current(){return X()}}),[X]),G=ni.useRef(null),J=ni.useRef(null),q=So(G,g),ce=ni.useRef(q),ie=ne(de=>{G.current===de&&ce.current===q||(ce.current=q,q?.(de))});K(()=>{ie(G.current)},[q,ie]);let ye=ne(de=>{if(de){if(!de.disabled){J.current||(J.current=de);let Y=G.current;(de.checked||Y==null||Y.disabled)&&ie(de)}return()=>{J.current===de&&(J.current=null),G.current===de&&ie(null)}}}),Ce=ne(()=>{let de=E.current;if(!de)return B??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&ZS(Y,de))return B??null;return null});za(z,j,B??null,Ce,!N,m),Fi(B,()=>{M(L),P(B!==O.initialValue),I(B!=null),C.change(B);let de=J.current;B==null&&de&&!de.disabled&&ie(de)});let le=_??A?.legendId,he={...S,disabled:N??!1,required:a??!1,readOnly:s??!1},re=ni.useMemo(()=>({checkedValue:B,disabled:N,form:u,validation:C,name:L,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:U,setTouched:W,touched:V}),[B,N,u,C,L,s,ye,a,U,W,V]),_e={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":N||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(de){Se(de.currentTarget,de.relatedTarget)||(W(!1),x(!0),y(!1),k==="onBlur"&&C.commit(B))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&W(!0)}};return(0,Ck.jsx)(E9.Provider,{value:re,children:(0,Ck.jsx)(bO,{render:o,className:r,style:w,state:he,props:[_e,b,de=>C.getValidationProps(N??!1,de)],refs:[n],stateAttributesMapping:an,enableHomeAndEndKeys:!1,modifierKeys:Qre})})})});var A9=f(()=>{"use strict"});var Tk=f(()=>{"use strict";M9();A9()});var O9,wx,mf,Pk=f(()=>{"use strict";O9=l(T(),1),wx="base-ui-disable-scrollbar",mf={className:wx,getElement(e){return(0,O9.jsx)("style",{nonce:e,href:wx,precedence:"base-ui:low",children:`.${wx}{scrollbar-width:none}.${wx}::-webkit-scrollbar{display:none}`})}}});var L9=f(()=>{"use strict"});var D9=f(()=>{"use strict"});var V9=f(()=>{"use strict"});function Ld(e,t){return Math.max(0,e-t)}function Dd(e,t){if(t<=0)return 0;let n=rc(e,0,t),o=n,r=t-n,i=o<=er,s=r<=er;return i&&s?o<=r?0:t:i?0:s?t:n}var er,vx=f(()=>{"use strict";xk();er=1});var B9=f(()=>{"use strict"});var H9=f(()=>{"use strict"});var F9=f(()=>{"use strict"});var j9=f(()=>{"use strict"});var z9=f(()=>{"use strict"});var U9=f(()=>{"use strict"});var W9=f(()=>{"use strict";F9();D9();L9();B9();j9();H9();V9();z9();U9()});function Mt(){let e=Vd.useContext(Ik);if(e===void 0)throw new Error(it(60));return e}function _x(){let e=Vd.useContext(Nk);if(e===void 0)throw new Error(it(61));return e}var Vd,Ik,Nk,co=f(()=>{"use strict";"use client";fn();Vd=l(D(),1),Ik=Vd.createContext(void 0),Nk=Vd.createContext(void 0)});var $9,G9=f(()=>{"use strict";sf();Hb();$9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:ja(t,o)!==""},hasNullItemLabel:(e,t)=>t?l6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Bs(t,r,n)):Bs(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function q9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:p,disabled:u=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:w,inputRef:b,onOpenChangeComplete:x,items:y,multiple:k=!1,itemToStringLabel:v,itemToStringValue:R,isItemEqualToValue:S=RS,highlightItemOnHover:C=!0,children:P}=e,{clearErrors:I}=Gn(),{setDirty:O,setTouched:_,setFocused:M,validityData:E,setFilled:A,name:N,disabled:L,validation:j,validationMode:B}=Nt(),H=Ua({id:t}),V=L||u,W=N??d,[U,X]=Vl({controlled:n,default:k?o??vr:o,name:"Select",state:"value"}),[z,G]=Vl({controlled:i,default:s,name:"Select",state:"open"}),J=Dt.useRef([]),q=Dt.useRef([]),ce=Dt.useRef(null),ie=Dt.useRef(null),ye=Dt.useRef(0),Ce=Dt.useRef(null),le=Dt.useRef([]),he=Dt.useRef(!1),re=Dt.useRef(null),_e=Dt.useRef(null),de=Dt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Dt.useRef(!1),pe=Dt.useRef(U),{openMethod:Q,triggerProps:we}=DA(z),Z=ft(()=>new Er({id:H,labelId:void 0,modal:h,multiple:k,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:R,isItemEqualToValue:S,value:U,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:nt,triggerProps:nt,itemRoot:{props:nt,multiple:k,disabled:V,readOnly:m,isItemEqualToValue:S},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:tt,setOpen:tt,handleScrollArrowVisibility:tt,onOpenChangeComplete:tt,listRef:J,popupRef:ce,scrollHandlerRef:ie,scrollArrowsMountedCountRef:ye,valueRef:Ce,valuesRef:le,labelsRef:q,typingRef:he,selectionRef:de,firstItemTextRef:re,selectedItemTextRef:_e,alignItemWithTriggerActiveRef:Y,initialValueRef:pe},$9)).current,[fe,Ae]=Dt.useState(!1),{mounted:je,transitionStatus:$,forceUnmount:oe}=Uh({open:z,ref:ce,preventUnmountOnClose:fe,setPreventUnmountOnClose:Ae,onUnmount(){Z.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=Z.useState("activeIndex"),te=Z.useState("selectedIndex"),me=Z.useState("triggerElement"),Ye=Z.useState("positionerElement"),Ue=ox(Q),Qe=Q??Ue,Ft=Dt.useMemo(()=>k?"":ja(U,R),[k,U,R]),_n=Dt.useMemo(()=>k&&Array.isArray(U)?U.map(Ke=>ja(Ke,R)):ja(U,R),[k,U,R]),Qn=wt(me),jo=ne(()=>_n);za(Qn,H,U,jo,!V,d);let lt=k?Array.isArray(U)&&U.length>0:U!=null&&Ft!=="";K(()=>{A(lt)},[lt,A]),K(function(){let Et=CS(le.current,U,S,k);Et===null&&(_e.current=null),!z&&Z.set("selectedIndex",Et)},[k,z,U,S,Z]),Fi(U,()=>{I(W),O(t6(U,E.initialValue,S)),j.change(U)});let eo=ne((Ke,Et)=>{let un=Et,_o=T_(un);a?.(Ke,un),!Et.isCanceled&&(Ke||Ae(_o()),G(Ke),!Ke&&(Et.reason===be.focusOut||Et.reason===be.outsidePress)&&(_(!0),M(!1),B==="onBlur"&&j.commit(U)))});Dt.useImperativeHandle(w,()=>({unmount:oe,close:()=>{Z.state.open&&eo(!1,ke(be.imperativeAction))}}),[oe,eo,Z]);let to=ne((Ke,Et)=>{r?.(Ke,Et),!Et.isCanceled&&X(Ke)}),zo=ne(Ke=>{let Et=Ld(Ke.scrollHeight,Ke.clientHeight),un=Dd(Ke.scrollTop,Et),_o=un>0,$o=un<Et;Z.set("scrollUpArrowVisible",_o),Z.set("scrollDownArrowVisible",$o)}),qt=F_({open:z,onOpenChange:eo,elements:{reference:me,floating:Ye}}),vo=$u(qt,{enabled:!V,event:"mousedown"}),no=Zl(qt),Uo=Y_(qt,{enabled:!V,listRef:J,activeIndex:se,selectedIndex:te,disabledIndices:vr,onNavigate(Ke){Ke===null&&!z||Z.set("activeIndex",Ke)},focusItemOnHover:C}),xr=K_(qt,{enabled:!V&&(z||!m&&!k),listRef:q,activeIndex:se,selectedIndex:te,disabledIndices:Ke=>cx(J.current[Ke]),onMatch(Ke){z?Z.set("activeIndex",Ke):to(le.current[Ke],ke(be.none))},onTyping(Ke){he.current=Ke}}),et=Dt.useMemo(()=>_t(xr.reference,Uo.reference,no.reference,vo.reference,we),[vo.reference,xr.reference,Uo.reference,no.reference,we]),cn=Dt.useMemo(()=>_t(bd,xr.floating,Uo.floating,no.floating),[xr.floating,Uo.floating,no.floating]),dn=Uo.item??nt,pn=Dt.useMemo(()=>({props:dn,multiple:k,disabled:V,readOnly:m,isItemEqualToValue:S}),[dn,k,V,m,S]);Z.useContextCallback("setValue",to),Z.useContextCallback("setOpen",eo),Z.useContextCallback("handleScrollArrowVisibility",zo),Z.useContextCallback("onOpenChangeComplete",x),ZA(()=>{Z.update({popupProps:cn,triggerProps:et,itemRoot:pn})}),Z.useSyncedValues({id:H,modal:h,multiple:k,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,value:U,open:z,mounted:je,transitionStatus:$,popupProps:cn,triggerProps:et,itemRoot:pn,items:y,itemToStringLabel:v,itemToStringValue:R,isItemEqualToValue:S,openMethod:Qe});let Wo=So(b,j.inputRef),tn=k?void 0:W,ks=Dt.useMemo(()=>!k||!Array.isArray(U)||!W?null:U.map(Ke=>{let Et=ja(Ke,R);return(0,Bd.jsx)("input",{type:"hidden",form:c,name:W,value:Et,disabled:V},Et)}),[k,U,c,W,R,V]);return(0,Bd.jsxs)(Ik.Provider,{value:Z,children:[(0,Bd.jsx)(Nk.Provider,{value:qt,children:P}),(0,Bd.jsx)("input",{...j.getValidationProps(V,{onFocus(){Z.state.triggerElement?.focus({focusVisible:!0})},onChange(Ke){if(Ke.nativeEvent.defaultPrevented||V||m)return;let Et=Ke.currentTarget.value,un=ke(be.none,Ke.nativeEvent);function _o(){if(k)return;let $o=Et.toLowerCase(),Si=le.current.findIndex(Cs=>ja(Cs,R).toLowerCase()===$o||ES(Cs,v).toLowerCase()===$o);Si===-1&&(Si=le.current.findIndex((Cs,uu)=>{let $g=q.current[uu];return $g!=null&&$g.toLowerCase()===$o}));let Rs=le.current[Si];Rs!=null&&to(Rs,un)}Z.set("forceMount",!0),queueMicrotask(_o)}}),id:H&&tn==null?`${H}-hidden-input`:void 0,form:c,name:tn,autoComplete:p,value:Ft,disabled:V,required:g&&!(k&&lt),readOnly:m,ref:Wo,style:W?Ch:dd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),ks]})}var Dt,Bd,Y9=f(()=>{"use strict";"use client";Dt=l(D(),1);Eh();Ol();jn();JA();tk();ik();rh();He();dt();Aa();wd();zt();Zo();co();lo();af();lf();R_();G9();At();Ot();P_();Hs();Hb();sf();Td();wS();vx();Tr();Ta();rd();Bd=l(T(),1)});var K9,X9,Z9=f(()=>{"use strict";"use client";K9=l(D(),1);Xe();lo();Jo();QS();LS();co();X9=K9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Nt(),c=Mt(),p=c.useState("triggerElement"),u=c.useState("id"),m=b6(u),g=tx({id:m,fallbackControlId:p?.id??u,setLabelId(h){let w=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",w)}});return ve("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:an})})});var bNe,xNe,J9,Mk=f(()=>{"use strict";Re();bNe=$e.popupOpen,xNe=$e.pressed,J9="data-popup-side"});var Hd,die,pie,eL,tL=f(()=>{"use strict";"use client";Hd=l(D(),1);hn();zn();Aa();co();lo();Wb();Pr();Re();Jo();Xe();h6();Vs();Ta();Cu();At();Ot();lf();LS();Mk();die=400,pie={...UN,...an,popupSide:e=>e?{[J9]:e}:null,value:()=>null},eL=Hd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:p,validationMode:u,validation:m,state:g,disabled:h}=Nt(),{labelId:w}=Yt(),b=Mt(),x=b.useState("readOnly"),y=b.useState("required"),k=b.useState("disabled"),v=h||k||s,R=b.useState("open"),S=b.useState("mounted"),C=b.useState("value"),P=b.useState("triggerProps"),I=b.useState("positionerElement"),O=b.useState("listElement"),_=b.useState("popupSide"),M=b.useState("id"),E=b.useState("labelId"),A=b.useState("hasSelectedValue"),N=S&&I?_:null,L=i??M,j=x6(w,E);Ua({id:i});let B=wt(I),H=Hd.useRef(null),V=Id(v,H),{getButtonProps:W,buttonRef:U}=Yo({disabled:v,native:a}),X=b.useStateSetter("triggerElement"),z=St(),G=St(),J=St();Hd.useEffect(()=>{if(R)return J.start(die,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{J.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},G.clear()},[R,b,G,J]);let q=_t(P,{id:L,role:"combobox","aria-expanded":R,"aria-haspopup":"listbox","aria-controls":R?O?.id??Ul(I)?.id:void 0,"aria-labelledby":j,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(ye){V(!0),R&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,ke(be.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){Se(I,ye.relatedTarget)||(p(!0),V(!1),u==="onBlur"&&m.commit(C))},onMouseDown(ye){if(R)return;let Ce=Oe(ye.currentTarget);function le(he){if(!H.current)return;let re=he.target;Se(H.current,re)||Se(B.current,re)||g6(he,H.current)||b.context.setOpen(!1,ke(be.cancelOpen,he))}G.start(0,()=>{Ce.addEventListener("mouseup",le,{once:!0})})}},c,W),ce=m.getValidationProps(v,q);ce.role="combobox";let ie={...g,open:R,disabled:v,value:C,readOnly:x,popupSide:N,placeholder:!A};return ve("button",t,{ref:[n,H,U,X],state:ie,stateAttributesMapping:pie,props:ce})})});var nL,uie,oL,rL=f(()=>{"use strict";"use client";nL=l(D(),1);Xe();co();Hb();uie={value:()=>null},oL=nL.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Mt(),p=c.useState("value"),u=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,w=c.useState("hasNullItemLabel",h),b={value:p,placeholder:!g},x=null;return typeof i=="function"?x=i(p):i!=null?x=i:h&&!w?x=s:Array.isArray(p)?x=c6(p,u,m):x=TS(p,u,m),ve("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:uie})})});var iL,sL,aL=f(()=>{"use strict";"use client";iL=l(D(),1);Xe();co();Re();sL=iL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Mt().useState("open")};return ve("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:ld})})});var lL,cL,dL,pL=f(()=>{"use strict";"use client";lL=l(D(),1);Zo();co();cL=l(T(),1),dL=lL.forwardRef(function(t,n){let o=Mt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,cL.jsx)(ju,{ref:n,...t}):null})});var uL,fie,fL,mL=f(()=>{"use strict";"use client";uL=l(D(),1);co();Re();nn();Xe();fie={...Qr,...Ro},fL=uL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),d=a.useState("open"),c=a.useState("mounted"),p=a.useState("transitionStatus");return ve("div",t,{state:{open:d,transitionStatus:p},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:fie})})});function qa(){let e=Sx.useContext(Ak);if(!e)throw new Error(it(59));return e}var Sx,Ak,Fd=f(()=>{"use strict";"use client";fn();Sx=l(D(),1),Ak=Sx.createContext(void 0)});function jd(e,t){e&&Object.assign(e.style,t)}var kx,Rx=f(()=>{"use strict";kx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Mr,gf,mie,gL,hL=f(()=>{"use strict";"use client";Mr=l(D(),1);Lb();He();dt();co();D0();BS();Fd();xS();Yl();Rx();At();Ot();sf();HS();B6();gf=l(T(),1),mie={position:"fixed"},gL=Mr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:p,collisionBoundary:u="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:w,alignItemWithTrigger:b=!0,collisionAvoidance:x=y4,style:y,...k}=t,v=Mt(),R=_x(),S=v.useState("open"),C=v.useState("mounted"),P=v.useState("modal"),I=v.useState("value"),O=v.useState("openMethod"),_=v.useState("positionerElement"),M=v.useState("triggerElement"),E=v.useState("isItemEqualToValue"),A=v.useState("transitionStatus"),N=Mr.useRef(null),L=Mr.useRef(null),[j,B]=Mr.useState(b),H=C&&j&&O!=="touch";!C&&j!==b&&B(b),Mr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>H),V6((H||P)&&S,O==="touch",_,M);let V=Yb({anchor:o,floatingRootContext:R,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:p,arrowPadding:g,collisionBoundary:u,collisionPadding:m,sticky:h,disableAnchorTracking:w??H,collisionAvoidance:x,keepMounted:!0}),W=H?"none":V.side,U=H?mie:V.positionerStyles,X={open:S,side:W,align:V.align,anchorHidden:V.anchorHidden};K(()=>{v.set("popupSide",V.side)},[v,V.side]);let z=v.useStateSetter("positionerElement"),G=Xb(t,X,{styles:U,transitionStatus:A,props:k,refs:[n,z],hidden:!C,inert:!S}),J=Mr.useRef(0),q=ne(ie=>{if(v.context.valuesRef.current.length===0)return;let ye=J.current;J.current=ie.size;let Ce=ke(be.none);if(ye!==0&&!v.state.multiple&&I!==null&&rf(v.context.valuesRef.current,I,E)===-1){let he=v.context.initialValueRef.current,_e=he!=null&&rf(v.context.valuesRef.current,he,E)!==-1?he:null;v.context.setValue(_e,Ce),_e===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(I)){let le=I.filter(he=>rf(v.context.valuesRef.current,he,E)!==-1);le.length!==I.length&&(v.context.setValue(le,Ce),le.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(S&&H){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};jd(_,le),jd(v.context.popupRef.current,le)}}),ce=Mr.useMemo(()=>({...V,side:W,alignItemWithTriggerActive:H,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:N,scrollDownArrowRef:L}),[V,W,H,B]);return(0,gf.jsx)(sh,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:q,children:(0,gf.jsxs)(Ak.Provider,{value:ce,children:[C&&P&&(0,gf.jsx)(Db,{inert:Ed(!S),cutout:M}),G]})})})});var Ok,Lk=f(()=>{"use strict";Ok="--transform-origin"});function xL(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Cx(e){return Ld(e.scrollHeight,e.clientHeight)}function yL(e){return Xu.getScale(e)}function hf(e,t,n){return e/n[t]}function Ex(e,t){return Ms({x:hf(e.x,"x",t),y:hf(e.y,"y",t),width:hf(e.width,"x",t),height:hf(e.height,"y",t)})}function hie(e){let{style:t}=e,n={};for(let[o,r]of wL)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of wL){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Ar,Tx,gie,vL,wL,_L=f(()=>{"use strict";"use client";Ar=l(D(),1);As();Mi();Sr();dt();hn();He();Ci();xk();Zo();co();Re();Fd();Pk();nn();Ia();Xe();Rx();At();Ot();I8();Qu();Kb();vx();x7();Pd();Lk();Tx=l(T(),1),gie={...Qr,...Ro},vL=Ar.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Mt(),c=d.useState("multiple"),p=d.useState("readOnly"),u=d.useState("highlightItemOnHover"),m=_x(),{side:g,align:h,alignItemWithTriggerActive:w,isPositioned:b,setControlledAlignItemWithTrigger:x}=qa(),y=P8(!0)!=null,k=ji(),{nonce:v,disableStyleElements:R}=b7(),S=d.useState("id"),C=d.useState("open"),P=d.useState("openMethod"),I=d.useState("mounted"),O=d.useState("popupProps"),_=d.useState("transitionStatus"),M=d.useState("triggerElement"),E=d.useState("positionerElement"),A=d.useState("listElement"),N=Ar.useRef(!1),L=Ar.useRef(!1),j=Ar.useRef({}),B=ro(),H=ne(X=>{if(!E||!d.context.popupRef.current||!L.current)return;let z=E.style.top==="0px",G=E.style.bottom==="0px";if(N.current||!w||!z&&!G){d.context.handleScrollArrowVisibility(X);return}let J=yL(E),q=hf(E.getBoundingClientRect().height,"y",J),ce=Oe(E),ie=ot(E),ye=ie.getComputedStyle(E),Ce=parseFloat(ye.marginTop),le=parseFloat(ye.marginBottom),he=xL(ie.getComputedStyle(d.context.popupRef.current)),re=Math.min(ce.documentElement.clientHeight-Ce-le,he),_e=X.scrollTop,de=Cx(X),Y=null,pe=fe=>{E.style.height=`${fe}px`},Q=z?de-_e:_e,we=Math.min(q+Q,re);if(Q<=er){let fe=rc(Q,0,re-q);fe>0&&pe(q+fe),X.scrollTop=z?de:0,re-(q+fe)<=er&&(N.current=!0),d.context.handleScrollArrowVisibility(X);return}if(re-we>er)Y=z?1/0:0;else if(G&&_e<de){let fe=q+Q-re;Y=_e-(Q-fe)}let Z=Math.ceil(we);if(Z!==0&&pe(Z),Y!=null){let fe=rc(Y,0,Cx(X));Math.abs(X.scrollTop-fe)>er&&(X.scrollTop=fe)}Z>=re-er&&(N.current=!0),d.context.handleScrollArrowVisibility(X)});Ar.useImperativeHandle(d.context.scrollHandlerRef,()=>H,[H]),ko({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let V={open:C,transitionStatus:_,side:g,align:h};K(()=>{!E||!d.context.popupRef.current||Object.keys(j.current).length||(j.current={top:E.style.top||"0",left:E.style.left||"0",right:E.style.right,height:E.style.height,bottom:E.style.bottom,minHeight:E.style.minHeight,maxHeight:E.style.maxHeight,marginTop:E.style.marginTop,marginBottom:E.style.marginBottom})},[d,E]),K(()=>{C||w||(L.current=!1,N.current=!1,jd(E,j.current))},[C,w,E]),K(()=>{let X=d.context.popupRef.current;if(!C||!M||!E||!X||w&&!b||d.state.transitionStatus==="ending")return;if(L.current=!0,X.style.removeProperty(Ok),!w){B.request(()=>d.context.handleScrollArrowVisibility(A||X));return}let z=hie(X);try{let G=d.context.selectedItemTextRef.current;G?.isConnected||(G=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let J=d.context.valueRef.current,q=ot(E),ce=q.getComputedStyle(E),ie=q.getComputedStyle(X),ye=Oe(M),Ce=yL(M),le=Ex(M.getBoundingClientRect(),Ce),he=Ex(E.getBoundingClientRect(),Ce),re=le.height,_e=A||X,de=_e.scrollHeight,Y=parseFloat(ie.borderBottomWidth),pe=parseFloat(ce.marginTop)||10,Q=parseFloat(ce.marginBottom)||10,we=parseFloat(ce.minHeight)||100,Z=xL(ie),fe=5,Ae=5,je=20,$=ye.documentElement.clientHeight-pe-Q,oe=ye.documentElement.clientWidth,se=$-le.bottom+re,te,me=k==="rtl"?le.right-he.width:le.left,Ye=0;if(G&&J){let qt=Ex(J.getBoundingClientRect(),Ce);te=Ex(G.getBoundingClientRect(),Ce),me=he.left+(k==="rtl"?qt.right-te.right:qt.left-te.left);let vo=qt.top-le.top+qt.height/2;Ye=te.top-he.top+te.height/2-vo}let Ue=se+Ye+Q+Y,Qe=Math.min($,Ue),Ft=$-pe-Q,_n=Ue-Qe,Qn=oe-Ae;E.style.left=`${rc(me,fe,Qn-he.width)}px`,E.style.height=`${Qe}px`,E.style.maxHeight="none",E.style.marginTop=`${pe}px`,E.style.marginBottom=`${Q}px`,X.style.height="100%";let jo=Cx(_e),lt=_n>=jo-er;lt&&(Qe=Math.min($,he.height)-(_n-jo));let eo=le.top<je||le.bottom>$-je||Math.ceil(Qe)+er<Math.min(de,we),to=(q.visualViewport?.scale??1)!==1&&vt.engine.webkit;if(eo||to){jd(E,j.current),x(!1);return}let zo=Math.max(we,Qe);if(lt){let qt=Math.max(0,$-Ue);E.style.top=he.height>=Ft?"0":`${qt}px`,E.style.height=`${Qe}px`,_e.scrollTop=Cx(_e)}else E.style.bottom="0",_e.scrollTop=_n;if(te){let qt=he.top,vo=he.height,no=te.top+te.height/2,Uo=rc(vo>0?(no-qt)/vo*100:50,0,100);X.style.setProperty(Ok,`50% ${Uo}%`)}(zo===$||Qe>=Z)&&(N.current=!0),d.context.handleScrollArrowVisibility(_e),u&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,E,M,w,x,B,A,u,k,b]),Ar.useEffect(()=>{if(!w||!E||!C)return;let X=ot(E);function z(G){d.context.setOpen(!1,ke(be.windowResize,G))}return De(X,"resize",z)},[d,w,E,C]);let W={...A?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":p||void 0,id:`${S}-list`},onKeyDown(X){y&&Cd.has(X.key)&&X.stopPropagation()},onScroll(X){A||H(X.currentTarget)},...w&&{style:A?{height:"100%"}:kx},className:!A&&w?mf.className:void 0},U=ve("div",t,{ref:[n,d.context.popupRef],state:V,stateAttributesMapping:gie,props:[O,W,Md(_),a]});return(0,Tx.jsxs)(Ar.Fragment,{children:[!R&&mf.getElement(v),(0,Tx.jsx)(Uu,{context:m,modal:!1,disabled:!I,openInteractionType:P,returnFocus:s,restoreFocus:!0,children:U})]})});wL=[["transform","none"],["scale","1"],["translate","0 0"]]});var SL,kL,RL=f(()=>{"use strict";"use client";SL=l(D(),1);co();Fd();Xe();Pk();Rx();kL=SL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:p}=qa(),u=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...p&&{style:kx},className:u&&m!=="touch"?mf.className:void 0},w=a.useStateSetter("listElement");return ve("div",t,{ref:[n,w],props:[h,s]})})});function Ix(){let e=Px.useContext(Dk);if(!e)throw new Error(it(57));return e}var Px,Dk,Nx=f(()=>{"use strict";"use client";fn();Px=l(D(),1),Dk=Px.createContext(void 0)});var oi,CL,EL,TL=f(()=>{"use strict";"use client";oi=l(D(),1);He();co();aN();Xe();Nx();Cu();At();Ot();sf();kr();CL=l(T(),1),EL=oi.memo(oi.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...p}=t,u=oi.useRef(null),m=sN({guess:!0,label:a,textRef:u}),g=Mt(),{props:h,multiple:w,disabled:b,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),k=b||d,v=g.useState("isActive",m.index),R=g.useState("open"),S=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),P=m.index,I=oi.useRef(null);K(()=>{let V=g.context.valuesRef.current;return V[P]=s,()=>{delete V[P]}},[P,s,g]),K(()=>{let V=g.state.value,W=g.state.selectedIndex,U=W,X;w&&Array.isArray(V)?(U=n6(P,s,g.context.valuesRef.current,V,y,W),X=U===P,P===W&&!X&&(g.context.selectedItemTextRef.current=null)):(X=V!==void 0&&Bs(s,V,y),X&&(U=P)),g.set("selectedIndex",U),X&&u.current&&(g.context.selectedItemTextRef.current=u.current)},[P,w,y,g,s]);let O=oi.useRef("mouse"),_=oi.useRef(!1),{getButtonProps:M,buttonRef:E}=Yo({disabled:k,focusableWhenDisabled:!0,native:c,composite:!0}),A={disabled:k,selected:S,highlighted:v};function N(V){if(b||x)return;let W=g.state.value;if(w){let U=Array.isArray(W)?W:[],X=S?o6(U,s,y):[...U,s];g.context.setValue(X,ke(be.itemPress,V))}else g.context.setValue(s,ke(be.itemPress,V)),g.context.setOpen(!1,ke(be.itemPress,V))}function L(){g.context.selectionRef.current.dragY=0}let j={role:"option","aria-selected":S,tabIndex:R&&v?0:-1,onKeyDown(V){g.set("activeIndex",P),V.key===" "&&g.context.typingRef.current&&V.preventDefault()},onClick(V){let W=O.current!=="touch",U=V.nativeEvent.pointerType,X=W&&Ai(V.nativeEvent)&&(U!==void 0||v),z=W&&!X&&!_.current;_.current=!1,!(k||z)&&N(V.nativeEvent)},onPointerEnter(V){O.current=V.pointerType},onPointerMove(V){if(V.pointerType==="mouse"&&V.buttons===1){let W=g.context.selectionRef.current;W.dragY+=V.movementY,W.dragY**2>=64&&(W.allowUnselectedMouseUp=!0)}},onPointerDown(V){O.current=V.pointerType,_.current=!0,L()},onMouseUp(){if(L(),k||O.current==="touch"||_.current)return;let V=!g.context.selectionRef.current.allowSelectedMouseUp&&S,W=!g.context.selectionRef.current.allowUnselectedMouseUp&&!S;V||W||(_.current=!0,I.current?.click(),_.current=!1)}},B=ve("div",t,{ref:[E,n,m.ref,I],state:A,props:[h,j,p,M]}),H=oi.useMemo(()=>({selected:S,index:P,textRef:u,selectedByFocus:C}),[S,P,u,C]);return(0,CL.jsx)(Dk.Provider,{value:H,children:B})}))});var PL,IL,NL,ML=f(()=>{"use strict";"use client";PL=l(D(),1);Nx();_8();IL=l(T(),1),NL=PL.forwardRef(function(t,n){let{selected:o}=Ix();return t.keepMounted||o?(0,IL.jsx)(v8,{...t,selected:o,ref:n}):null})});var zd,AL,OL=f(()=>{"use strict";"use client";zd=l(D(),1);co();Nx();Xe();AL=zd.memo(zd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Ix(),s=Mt(),{render:a,className:d,style:c,...p}=t,u=zd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ve("div",t,{ref:[u,n,r],props:p})}))});var LL,DL,VL=f(()=>{"use strict";"use client";LL=l(D(),1);Fd();co();Re();Xe();DL=LL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Mt(),{side:d,align:c,arrowRef:p,arrowStyles:u,arrowUncentered:m,alignItemWithTriggerActive:g}=qa(),w={open:a.useState("open"),side:d,align:c,uncentered:m},b=ve("div",t,{state:w,ref:[p,n],props:[{style:u,"aria-hidden":!0},s],stateAttributesMapping:cd});return g?null:b})});function bie(e,t,n,o,r,i){if(t){let p=0,u=n+r-er;for(let h=0;h<e.length;h+=1){let w=e[h];if(w&&w.offsetTop>=u){p=h;break}}let m=Math.max(0,p-1),g=e[m];return m<p&&g?Dd(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+er;for(let p=0;p<e.length;p+=1){let u=e[p];if(u&&u.offsetTop+u.offsetHeight>a){s=Math.max(0,p-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?Dd(c.offsetTop+c.offsetHeight-o+r,i):i}var BL,Mx,Vk=f(()=>{"use strict";"use client";BL=l(D(),1);zn();He();co();Fd();od();Ia();Xe();nn();vx();Mx=BL.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",p=Mt(),{side:u,scrollDownArrowRef:m,scrollUpArrowRef:g}=qa(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",w=p.useState(h),b=p.useState("openMethod"),x=w&&b!=="touch",y=St(),k=c?g:m,{mounted:v,transitionStatus:R,setMounted:S}=Ei(x);K(()=>(p.context.scrollArrowsMountedCountRef.current+=1,p.set("hasScrollArrows",!0),()=>{p.context.scrollArrowsMountedCountRef.current=Math.max(0,p.context.scrollArrowsMountedCountRef.current-1),p.context.scrollArrowsMountedCountRef.current===0&&p.set("hasScrollArrows",!1)}),[p]),ko({open:x,ref:k,onComplete(){x||S(!1)}});let I=ve("div",t,{ref:[n,k],state:{direction:s,visible:x,side:u,transitionStatus:R},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(_){if(_.movementX===0&&_.movementY===0||y.isStarted())return;p.set("activeIndex",null);function M(){let E=p.state.listElement??p.context.popupRef.current;if(!E)return;p.set("activeIndex",null),p.context.handleScrollArrowVisibility(E);let A=Ld(E.scrollHeight,E.clientHeight),N=Dd(E.scrollTop,A),L=N===(c?0:A),j=p.context.listRef.current;if(N!==E.scrollTop&&(E.scrollTop=N),L){y.clear();return}if(j.length>0){let B=k.current?.offsetHeight||0;E.scrollTop=bie(j,c,N,E.clientHeight,B,A)}y.start(40,M)}y.start(40,M)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:Ro});return v||a?I:null})});var HL,FL,jL,zL=f(()=>{"use strict";"use client";HL=l(D(),1);Vk();FL=l(T(),1),jL=HL.forwardRef(function(t,n){return(0,FL.jsx)(Mx,{...t,ref:n,direction:"down"})})});var UL,WL,$L,GL=f(()=>{"use strict";"use client";UL=l(D(),1);Vk();WL=l(T(),1),$L=UL.forwardRef(function(t,n){return(0,WL.jsx)(Mx,{...t,ref:n,direction:"up"})})});function qL(){let e=Ax.useContext(Bk);if(e===void 0)throw new Error(it(56));return e}var Ax,Bk,Hk=f(()=>{"use strict";"use client";fn();Ax=l(D(),1),Bk=Ax.createContext(void 0)});var Ud,YL,KL,XL=f(()=>{"use strict";"use client";Ud=l(D(),1);Hk();Xe();YL=l(T(),1),KL=Ud.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Ud.useState(),c=Ud.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),p=ve("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,YL.jsx)(Bk.Provider,{value:c,children:p})})});var ZL,JL,QL=f(()=>{"use strict";"use client";ZL=l(D(),1);He();Co();Hk();Xe();JL=ZL.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=qL(),c=Pt(s);return K(()=>(d(c),()=>{d(u=>u===c?void 0:u)}),[c,d]),ve("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var eD,tD=f(()=>{"use strict";"use client";j6();eD=F6});var st={};jt(st,{Arrow:()=>DL,Backdrop:()=>fL,Group:()=>KL,GroupLabel:()=>JL,Icon:()=>sL,Item:()=>EL,ItemIndicator:()=>NL,ItemText:()=>AL,Label:()=>X9,List:()=>kL,Popup:()=>vL,Portal:()=>dL,Positioner:()=>gL,Root:()=>q9,ScrollDownArrow:()=>jL,ScrollUpArrow:()=>$L,Separator:()=>eD,Trigger:()=>eL,Value:()=>oL});var nD=f(()=>{"use strict";Y9();Z9();tL();rL();aL();pL();mL();hL();_L();RL();TL();ML();OL();VL();zL();GL();XL();QL();tD()});var oD=f(()=>{"use strict"});var mAe,rD=f(()=>{"use strict";Re();mAe=$e.popupOpen});var hAe,bAe,xAe,yAe,iD=f(()=>{"use strict";Re();hAe=F.open,bAe=F.closed,xAe=F.startingStyle,yAe=F.endingStyle});var vAe,_Ae,SAe,kAe,RAe,sD=f(()=>{"use strict";Re();vAe=F.open,_Ae=F.closed,SAe=F.anchorHidden,kAe=F.side,RAe=F.align});var EAe,TAe,PAe,IAe,NAe,MAe,aD=f(()=>{"use strict";Re();EAe=F.open,TAe=F.closed,PAe=F.startingStyle,IAe=F.endingStyle,NAe=F.side,MAe=F.align});var lD=f(()=>{"use strict"});var OAe,LAe,cD=f(()=>{"use strict";nn();OAe=ze.startingStyle,LAe=ze.endingStyle});var VAe,BAe,HAe,FAe,dD=f(()=>{"use strict";Re();VAe=F.open,BAe=F.closed,HAe=F.side,FAe=F.align});var zAe,UAe,WAe,pD=f(()=>{"use strict";Re();zAe=F.startingStyle,UAe=F.endingStyle,WAe=F.side});var GAe,qAe,YAe,uD=f(()=>{"use strict";Re();GAe=F.startingStyle,qAe=F.endingStyle,YAe=F.side});var Yn=f(()=>{"use strict";nD();Mk();oD();rD();iD();Lk();sD();aD();lD();cD();dD();pD();uD();Wa()});var fD=f(()=>{"use strict";Wa()});var mD=f(()=>{"use strict"});var gD=f(()=>{"use strict"});var hD=f(()=>{"use strict"});var bD=f(()=>{"use strict"});var xD=f(()=>{"use strict"});var yD=f(()=>{"use strict"});var wD=f(()=>{"use strict"});var vD=f(()=>{"use strict";gD();hD();bD();xD();yD();mD();wD()});function _D(){let e=Ox.useContext(Fk);if(e===void 0)throw new Error(it(63));return e}var Ox,Fk,jk=f(()=>{"use strict";"use client";fn();Ox=l(D(),1),Fk=Ox.createContext(void 0)});var SD,kD,zk=f(()=>{"use strict";SD="data-checked",kD="data-unchecked"});var Lx,Uk=f(()=>{"use strict";Jo();zk();Lx={...an,checked(e){return e?{[SD]:""}:{[kD]:""}}}});var ac,bf,CD,ED=f(()=>{"use strict";"use client";ac=l(D(),1);rh();Ol();He();Eh();zt();Xe();Co();Cu();jk();Uk();j0();lo();Wb();af();Hs();Pr();s8();lf();At();Ot();Td();bf=l(T(),1),CD=ac.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:p,nativeButton:u=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:w=!1,render:b,uncheckedValue:x,value:y,style:k,...v}=t,{clearErrors:R}=Gn(),{state:S,setTouched:C,setDirty:P,validityData:I,setFilled:O,validationMode:_,disabled:M,name:E,validation:A}=Nt(),{labelId:N}=Yt(),L=M||w,j=E??p,B=ac.useRef(null),H=So(B,c,A.inputRef),V=ac.useRef(null),W=Id(L,V),U=Pt(),X=Ua({id:d}),z=u?void 0:X,[G,J]=Vl({controlled:o,default:!!i,name:"Switch",state:"checked"});za(V,U,G,void 0,!L,p),K(()=>{O(G)},[G,O]),Fi(G,()=>{R(j),P(G!==I.initialValue),A.change(G)});let{getButtonProps:q,buttonRef:ce}=Yo({disabled:L,native:u}),ie=i8(s,N,B,!u,z,v["aria-label"]),ye={id:u?X:U,role:"switch","aria-checked":G,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":ie,onFocus(){W(!0)},onBlur(){let re=B.current;!re||L||(C(!0),W(!1),_==="onBlur"&&A.commit(re.checked))},onClick(re){if(g||L)return;re.preventDefault();let _e=B.current;_e&&id(_e,re)}},Ce={...A.getValidationProps(L),checked:G,disabled:L,form:a,id:z,name:j,required:h,style:j?Ch:dd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:H,onChange(re){if(re.nativeEvent.defaultPrevented)return;if(g){re.preventDefault();return}let _e=re.currentTarget.checked,de=ke(be.none,re.nativeEvent);m?.(_e,de),!de.isCanceled&&J(_e)},onClick(re){re.stopPropagation()},onFocus(){V.current?.focus()},...y!==void 0?{value:y}:nt},le=ac.useMemo(()=>({...S,checked:G,disabled:L,readOnly:g,required:h}),[S,G,L,g,h]),he=ve("span",t,{state:le,ref:[n,V,ce],props:[ye,v,q,re=>A.getValidationProps(L,re)],stateAttributesMapping:Lx});return(0,bf.jsxs)(Fk.Provider,{value:le,children:[he,!G&&j&&x!==void 0&&(0,bf.jsx)("input",{type:"hidden",form:a,name:j,value:x,disabled:L}),(0,bf.jsx)("input",{...Ce,suppressHydrationWarning:!0})]})})});var TD,PD,ID=f(()=>{"use strict";"use client";TD=l(D(),1);jk();Xe();Uk();PD=TD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=_D();return ve("span",t,{state:a,ref:n,stateAttributesMapping:Lx,props:s})})});var xf={};jt(xf,{Root:()=>CD,Thumb:()=>PD});var ND=f(()=>{"use strict";ED();ID()});var MD=f(()=>{"use strict"});var Wk=f(()=>{"use strict";ND();zk();MD()});var AD=f(()=>{"use strict"});var OD=f(()=>{"use strict"});var M6e,A6e,LD=f(()=>{"use strict";nn();M6e=ze.startingStyle,A6e=ze.endingStyle});var DD=f(()=>{"use strict"});var VD=f(()=>{"use strict"});var BD=f(()=>{"use strict"});var HD=f(()=>{"use strict"});var FD=f(()=>{"use strict";DD();AD();VD();OD();BD();LD();HD()});var jD=f(()=>{"use strict"});var zD=f(()=>{"use strict"});var D6e,V6e,UD=f(()=>{"use strict";nn();D6e=ze.startingStyle,V6e=ze.endingStyle});var WD=f(()=>{"use strict"});var $D=f(()=>{"use strict"});var GD=f(()=>{"use strict"});var qD=f(()=>{"use strict"});var YD=f(()=>{"use strict"});var KD=f(()=>{"use strict"});var XD=f(()=>{"use strict"});var ZD=f(()=>{"use strict"});var H6e,F6e,j6e,JD=f(()=>{"use strict";Re();H6e=F.anchorHidden,F6e=F.side,j6e=F.align});var U6e,W6e,QD=f(()=>{"use strict";Re();U6e=F.side,W6e=F.align});var e3=f(()=>{"use strict";WD();jD();$D();zD();UD();GD();qD();YD();KD();XD();ZD();JD();QD()});var t3=f(()=>{"use strict"});var n3=f(()=>{"use strict";t3()});var o3=f(()=>{"use strict"});var r3=f(()=>{"use strict";o3()});var i3=f(()=>{"use strict"});var s3=f(()=>{"use strict"});var a3=f(()=>{"use strict"});var l3=f(()=>{"use strict"});var c3=f(()=>{"use strict"});var d3=f(()=>{"use strict"});var p3=f(()=>{"use strict"});var u3=f(()=>{"use strict";i3();s3();a3();l3();c3();d3();p3()});function Or(e){let t=Dx.useContext($k);if(t===void 0&&!e)throw new Error(it(72));return t}var Dx,$k,Ya=f(()=>{"use strict";"use client";fn();Dx=l(D(),1),$k=Dx.createContext(void 0)});function g3(){let e=new Vi,t=new Rd(Object.freeze(h3(void 0,e)),Object.freeze(b3(e)),m3);return Object.assign(t,{setOpen:tt,cancelPendingOpen:tt})}function h3(e,t,n,o=!1){return{...rb(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function b3(e){return{popupRef:f3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var f3,m3,Vx,Gk=f(()=>{"use strict";f3=l(D(),1);wd();zt();At();Ot();cS();Tr();m3={...ib,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Vx=class extends Er{constructor(t,n,o){let r=new Vi;super(h3(t,r,n,o),b3(r),m3)}setOpen=(t,n)=>{F4(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ke(be.triggerPress,t))}}});function pse({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Zl(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=S_(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Wd.useMemo(()=>_t(i.reference,r.reference),[i.reference,r.reference]);return Kh(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??nt}),null}var Wd,yf,x3,y3=f(()=>{"use strict";"use client";Wd=l(D(),1);yd();zt();He();Ya();Zo();At();Tr();Ta();Gk();Ot();yf=l(T(),1),x3=Yu(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:p,triggerId:u,defaultTriggerId:m=null,children:g}=t,h=Wh((_,M)=>new Vx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:u},_,M));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",u),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let w=h.useState("open"),b=!n&&w,x=h.useState("activeTriggerId"),y=h.useState("mounted"),k=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),qh(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:R}=Yh(b,h),S=h.useState("isInstantPhase"),C=h.useState("instantType"),P=h.useState("lastOpenChangeReason"),I=Wd.useRef(null);K(()=>{w&&n&&h.setOpen(!1,ke(be.disabled))},[w,n,h]),K(()=>{R==="ending"&&P===be.none||R!=="ending"&&S?(C!=="delay"&&(I.current=C),h.set("instantType","delay")):I.current!==null&&(h.set("instantType",I.current),I.current=null)},[R,S,P,C,h]),K(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),Wd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,ke(be.imperativeAction))}),[v,h]);let O=b||y||!n&&s!=="none";return(0,yf.jsxs)($k.Provider,{value:h,children:[p&&(0,yf.jsx)($h,{handle:p,store:h}),O&&(0,yf.jsx)(pse,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:k}):g]})})});function w3(){return Bx.useContext(qk)}var Bx,qk,Yk=f(()=>{"use strict";"use client";Bx=l(D(),1),qk=Bx.createContext(void 0)});function _3(e){let t=mt(e);return Fe(t)?t:null}var Hx,v3,S3,k3=f(()=>{"use strict";"use client";fn();Hx=l(D(),1);It();yd();zn();Aa();Ya();Re();Xe();Tr();Co();Yk();Zo();so();kr();At();Ot();cb();Mu();Sh();v3="data-base-ui-tooltip-trigger";S3=Jh(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:p=!0,closeDelay:u,id:m,...g}=t,h=Or(!0),b=sb(s)??h;if(!b)throw new Error(it(82));let x=Pt(m),y=b.useState("isTriggerActive",x),k=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),R=Hx.useRef(null),S=u??0,{registerTrigger:C,isMountedByThisTrigger:P}=Gh(x,R,b,{payload:a,closeOnClick:p,closeDelay:S}),I=w3(),{activeIdRef:O,delayRef:_,isInstantPhase:M,hasProvider:E}=d_(v,{open:k}),A=Sd(v);b.useSyncedValue("isInstantPhase",M);let N=b.useState("disabled"),L=d??N,j=wt(L),B=b.useState("trackCursorAxis"),H=b.useState("disableHoverablePopup"),V=Hx.useRef(!1),W=St(),U=Hx.useRef(void 0);function X(){return E&&O.current!=null?0:c??I??600}function z(le){let he=R.current;if(!he||!le)return!1;let re=Jr(le,`[${v3}]`);return re!==null&&re!==he&&Se(he,re)}function G(le){let he=z(le);return V.current=he,he&&(A.openChangeTimeout.clear(),A.restTimeout.clear(),A.restTimeoutPending=!1,W.clear()),he}let J=G_(v,{enabled:!L,mouseOnly:!0,move:!1,handleClose:!H&&B!=="both"?X_():null,restMs:X,delay(){return u==null&&E?{close:ei(_.current,"close")}:{close:S}},triggerElementRef:R,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!V.current}}),q=z_(v,{enabled:!L}).reference,ce=le=>{let he=V.current,re=_3(le),_e=G(re),de=R.current,Y=de&&re&&Se(de,re);if(_e&&b.select("open")&&b.select("lastOpenChangeReason")===be.triggerHover){b.setOpen(!1,ke(be.triggerHover,le));return}if(he&&!_e&&Y&&!j.current&&!b.select("open")&&de&&Ko(U.current)){let pe=()=>{!V.current&&!j.current&&!b.select("open")&&b.setOpen(!0,ke(be.triggerHover,le,de))},Q=X();Q===0?(W.clear(),pe()):W.start(Q,pe)}},ie=b.useState("appliedTriggerProps",P||B!=="none");return ve("button",t,{state:{open:k},ref:[n,C,R],props:[J,q,ie,{onMouseOver(le){ce(le.nativeEvent)},onFocus(le){z(_3(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){V.current=!1,W.clear(),U.current=void 0},onPointerEnter(le){U.current=le.pointerType},onPointerDown(le){U.current=le.pointerType,b.set("closeOnClick",p),p&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){p&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:x,[Iu]:L?"":void 0,[v3]:L?void 0:""},g],stateAttributesMapping:ld})})});function R3(){let e=Fx.useContext(Kk);if(e===void 0)throw new Error(it(70));return e}var Fx,Kk,Xk=f(()=>{"use strict";"use client";fn();Fx=l(D(),1),Kk=Fx.createContext(void 0)});var C3,Zk,E3,T3=f(()=>{"use strict";"use client";C3=l(D(),1);Ya();Xk();l9();Zk=l(T(),1),E3=C3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Or().useState("mounted")||o?(0,Zk.jsx)(Kk.Provider,{value:o,children:(0,Zk.jsx)(a9,{ref:n,...r})}):null})});function $d(){let e=jx.useContext(Jk);if(e===void 0)throw new Error(it(71));return e}var jx,Jk,wf=f(()=>{"use strict";"use client";fn();jx=l(D(),1),Jk=jx.createContext(void 0)});var zx,P3,I3,N3=f(()=>{"use strict";"use client";zx=l(D(),1);Ya();wf();BS();Xk();Yl();HS();P3=l(T(),1),I3=zx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:p=0,collisionBoundary:u="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:w=!1,collisionAvoidance:b=w4,style:x,...y}=t,k=Or(),v=R3(),R=k.useState("open"),S=k.useState("mounted"),C=k.useState("trackCursorAxis"),P=k.useState("disableHoverablePopup"),I=k.useState("floatingRootContext"),O=k.useState("instantType"),_=k.useState("transitionStatus"),M=k.useState("adaptiveOrigin"),E=Yb({anchor:i,positionMethod:s,floatingRootContext:I,mounted:S,side:a,sideOffset:c,align:d,alignOffset:p,collisionBoundary:u,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:w,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:M}),A=zx.useMemo(()=>({open:R,side:E.side,align:E.align,anchorHidden:E.anchorHidden,instant:C!=="none"?"tracking-cursor":O}),[R,E.side,E.align,E.anchorHidden,C,O]),N=Xb(t,A,{styles:E.positionerStyles,transitionStatus:_,props:y,refs:[n,k.useStateSetter("positionerElement")],hidden:!S,inert:!R||C==="both"||P});return(0,P3.jsx)(Jk.Provider,{value:E,children:N})})});var M3,A3,O3=f(()=>{"use strict";"use client";M3=l(D(),1);Ya();wf();Re();Ia();Xe();Kb();Zo();Tr();A3=M3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Or(),{side:d,align:c}=$d(),p=a.useState("open"),u=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),w=a.useState("disabled"),b=a.useState("closeDelay");ko({open:p,ref:a.context.popupRef,onComplete(){p&&a.context.onOpenChangeComplete?.(!0)}}),$_(h,{enabled:!w,closeDelay:b});let x=a.useStateSetter("popupElement");return ve("div",t,{state:{open:p,side:d,align:c,instant:u,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[bd,g,Md(m),s],stateAttributesMapping:cd})})});var L3,D3,V3=f(()=>{"use strict";"use client";L3=l(D(),1);wf();Re();Xe();Ya();D3=L3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Or(),{arrowRef:d,side:c,align:p,arrowUncentered:u,arrowStyles:m}=$d(),g=a.useState("open"),h=a.useState("instantType");return ve("div",t,{state:{open:g,side:c,align:p,uncentered:u,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:Qr})})});var B3,Qk,H3,F3=f(()=>{"use strict";"use client";B3=l(D(),1);Zo();Yk();Qk=l(T(),1),H3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=B3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,Qk.jsx)(qk.Provider,{value:n,children:(0,Qk.jsx)(c_,{delay:i,timeoutMs:r,children:t.children})})}});var j3,z3,U3=f(()=>{"use strict";"use client";j3=l(D(),1);Ya();wf();Xe();K8();z3=j3.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Or(),c=$d(),p=d.useState("instantType"),{children:u,state:m}=Y8({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:p};return ve("div",t,{state:g,ref:n,props:[a,{children:u}],stateAttributesMapping:q8})})});function W3(){return new vf}var vf,$3=f(()=>{"use strict";Gk();zh();vf=class extends hd{constructor(){super(g3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Xt={};jt(Xt,{Arrow:()=>D3,Handle:()=>vf,Popup:()=>A3,Portal:()=>E3,Positioner:()=>I3,Provider:()=>H3,Root:()=>x3,Trigger:()=>S3,Viewport:()=>z3,createHandle:()=>W3});var G3=f(()=>{"use strict";y3();k3();T3();N3();O3();V3();F3();U3();$3()});var q3=f(()=>{"use strict"});var M7e,A7e,O7e,L7e,D7e,Y3=f(()=>{"use strict";Re();M7e=F.open,A7e=F.closed,O7e=F.anchorHidden,L7e=F.side,D7e=F.align});var B7e,H7e,F7e,j7e,z7e,U7e,K3=f(()=>{"use strict";Re();B7e=F.open,H7e=F.closed,F7e=F.startingStyle,j7e=F.endingStyle,z7e=F.side,U7e=F.align});var $7e,G7e,q7e,Y7e,X3=f(()=>{"use strict";Re();$7e=F.open,G7e=F.closed,q7e=F.side,Y7e=F.align});var Z3=f(()=>{"use strict"});var J3=f(()=>{"use strict"});var ri=f(()=>{"use strict";G3();Sh();q3();Y3();K3();X3();Z3();J3()});function Kn(e){return ve(e.defaultTagName??"div",e,e)}var Q3=f(()=>{"use strict";Xe()});var eV=f(()=>{"use strict";Q3()});var zi=f(()=>{"use strict";kN();KA();Q6();XI();qS();c8();m8();x8();E8();h7();y7();$a();lx();M7();Nr();aO();lO();xx();f7();wO();Ta();_O();OO();UO();qO();r9();x9();R9();N9();Tk();W9();Yn();fD();vD();Wk();FD();e3();n3();r3();u3();ri();eV();});var tr=bt((UOe,tV)=>{"use strict";tV.exports=window.wp.compose});function tR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yse(document)),e.__wpStyleRuntime}function xse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eR}]`))if(n.getAttribute(eR)===t)return!0;return!1}function nV(e,t,n){if(!e.head)return;let o=tR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yse(e){let t=tR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wse(e,t){let n=tR();n.styles.set(e,t);for(let o of n.documents.keys())nV(o,e,t)}var eR,nR,oV=f(()=>{"use strict";eR="data-wp-hash";typeof process>"u",wse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");nR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var rV,oR,rR,iV=f(()=>{"use strict";Me();rV=l(Ne(),1);oV();oR=l(T(),1),rR=(0,rV.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,oR.jsx)("svg",{className:ee(nR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,oR.jsx)("path",{className:nR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var iR=f(()=>{"use strict";iV()});function aR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&_se(document)),e.__wpStyleRuntime}function vse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sR}]`))if(n.getAttribute(sR)===t)return!0;return!1}function sV(e,t,n){if(!e.head)return;let o=aR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function _se(e){let t=aR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Sse(e,t){let n=aR();n.styles.set(e,t);for(let o of n.documents.keys())sV(o,e,t)}var sR,Io,Ux=f(()=>{"use strict";sR="data-wp-hash";typeof process>"u",Sse("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Io={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function cR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rse(document)),e.__wpStyleRuntime}function kse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${lR}]`))if(n.getAttribute(lR)===t)return!0;return!1}function aV(e,t,n){if(!e.head)return;let o=cR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(lR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rse(e){let t=cR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cse(e,t){let n=cR();n.styles.set(e,t);for(let o of n.documents.keys())aV(o,e,t)}var lR,Ka,_f=f(()=>{"use strict";lR="data-wp-hash";typeof process>"u",Cse("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ka={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Ese}from"@wordpress/a11y";var Wx,lV,$x,cV,dV=f(()=>{"use strict";qS();Me();Wx=l(Ne(),1),lV=l(Pe(),1);iR();Ux();Ps();_f();Ti();$x=l(T(),1),cV=(0,Wx.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,lV.__)("Loading"),children:c,...p},u){let m=ee(mn.button,Un["box-sizing"],Ka["outset-ring--focus-except-active"],n!=="unstyled"&&Io.button,Io[`is-${t}`],Io[`is-${n}`],Io[`is-${o}`],a&&Io["is-loading"],r);return(0,Wx.useEffect)(()=>{a&&d&&Ese(d)},[a,d]),(0,$x.jsxs)(GS,{ref:u,className:m,focusableWhenDisabled:i,disabled:s??a,...p,children:[c,a&&n!=="unstyled"&&(0,$x.jsx)(rR,{className:Io.spinner})]})})});var ae=bt((a9e,pV)=>{"use strict";pV.exports=window.wp.primitives});var uV,fV,mV,pt,gV=f(()=>{"use strict";uV=l(Ne(),1),fV=l(ae(),1),mV=l(T(),1),pt=(0,uV.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,mV.jsx)(fV.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var Xa=f(()=>{"use strict";gV()});var hV,bV,Sf,dR=f(()=>{"use strict";Me();hV=l(Ne(),1);Xa();Ux();bV=l(T(),1),Sf=(0,hV.forwardRef)(function({className:t,icon:n,...o},r){return(0,bV.jsx)(pt,{ref:r,icon:n,className:ee(Io.icon,t),size:24,...o})})});var Xn,pR=f(()=>{"use strict";dV();dR();Sf.displayName="Button.Icon";Xn=Object.assign(cV,{Icon:Sf})});var Gx,uR,fR,xV=f(()=>{"use strict";Gx=l(ae(),1),uR=l(T(),1),fR=(0,uR.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uR.jsx)(Gx.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var qx,mR,gR,yV=f(()=>{"use strict";qx=l(ae(),1),mR=l(T(),1),gR=(0,mR.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mR.jsx)(qx.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var Yx,hR,bR,wV=f(()=>{"use strict";Yx=l(ae(),1),hR=l(T(),1),bR=(0,hR.jsx)(Yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hR.jsx)(Yx.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var Kx,xR,kf,vV=f(()=>{"use strict";Kx=l(ae(),1),xR=l(T(),1),kf=(0,xR.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(Kx.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Xx,yR,Ui,_V=f(()=>{"use strict";Xx=l(ae(),1),yR=l(T(),1),Ui=(0,yR.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(Xx.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Zx,wR,Wi,SV=f(()=>{"use strict";Zx=l(ae(),1),wR=l(T(),1),Wi=(0,wR.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(Zx.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Jx,vR,_R,kV=f(()=>{"use strict";Jx=l(ae(),1),vR=l(T(),1),_R=(0,vR.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vR.jsx)(Jx.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var Qx,SR,Lr,RV=f(()=>{"use strict";Qx=l(ae(),1),SR=l(T(),1),Lr=(0,SR.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(Qx.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var ey,kR,RR,CV=f(()=>{"use strict";ey=l(ae(),1),kR=l(T(),1),RR=(0,kR.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kR.jsx)(ey.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Rf,Cf,Ef,EV=f(()=>{"use strict";Rf=l(ae(),1),Cf=l(T(),1),Ef=(0,Cf.jsxs)(Rf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cf.jsx)(Rf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Cf.jsx)(Rf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ty,CR,ER,TV=f(()=>{"use strict";ty=l(ae(),1),CR=l(T(),1),ER=(0,CR.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(ty.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ny,TR,Za,PV=f(()=>{"use strict";ny=l(ae(),1),TR=l(T(),1),Za=(0,TR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ny.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var oy,PR,IR,IV=f(()=>{"use strict";oy=l(ae(),1),PR=l(T(),1),IR=(0,PR.jsx)(oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PR.jsx)(oy.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Tf,Pf,NR,NV=f(()=>{"use strict";Tf=l(ae(),1),Pf=l(T(),1),NR=(0,Pf.jsxs)(Tf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Pf.jsx)(Tf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Pf.jsx)(Tf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var lc,cc,ry,MV=f(()=>{"use strict";lc=l(ae(),1),cc=l(T(),1),ry=(0,cc.jsxs)(lc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cc.jsx)(lc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,cc.jsx)(lc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,cc.jsx)(lc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,cc.jsx)(lc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var iy,MR,AR,AV=f(()=>{"use strict";iy=l(ae(),1),MR=l(T(),1),AR=(0,MR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(iy.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var sy,OR,Ja,OV=f(()=>{"use strict";sy=l(ae(),1),OR=l(T(),1),Ja=(0,OR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(sy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var ay,LR,If,LV=f(()=>{"use strict";ay=l(ae(),1),LR=l(T(),1),If=(0,LR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(ay.Path,{d:"M7 12L10 15L17 8"})})});var ly,DR,VR,DV=f(()=>{"use strict";ly=l(ae(),1),DR=l(T(),1),VR=(0,DR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(ly.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var cy,BR,nr,VV=f(()=>{"use strict";cy=l(ae(),1),BR=l(T(),1),nr=(0,BR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(cy.Path,{d:"M7 11L12 15L17 11"})})});var dy,HR,FR,BV=f(()=>{"use strict";dy=l(ae(),1),HR=l(T(),1),FR=(0,HR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(dy.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var py,jR,dc,HV=f(()=>{"use strict";py=l(ae(),1),jR=l(T(),1),dc=(0,jR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(py.Path,{d:"M14 6.5L9 12L14 17.5"})})});var uy,zR,UR,FV=f(()=>{"use strict";uy=l(ae(),1),zR=l(T(),1),UR=(0,zR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(uy.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var fy,WR,Nf,jV=f(()=>{"use strict";fy=l(ae(),1),WR=l(T(),1),Nf=(0,WR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(fy.Path,{d:"M10 6.5L15 12L10 17.5"})})});var my,$R,js,zV=f(()=>{"use strict";my=l(ae(),1),$R=l(T(),1),js=(0,$R.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(my.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var gy,GR,qR,UV=f(()=>{"use strict";gy=l(ae(),1),GR=l(T(),1),qR=(0,GR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(gy.Path,{d:"M5 19L19 5M19 19L5 5"})})});var hy,YR,KR,WV=f(()=>{"use strict";hy=l(ae(),1),YR=l(T(),1),KR=(0,YR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(hy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var by,XR,xy,$V=f(()=>{"use strict";by=l(ae(),1),XR=l(T(),1),xy=(0,XR.jsx)(by.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(by.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Gd,qd,ZR,GV=f(()=>{"use strict";Gd=l(ae(),1),qd=l(T(),1),ZR=(0,qd.jsxs)(Gd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qd.jsx)(Gd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,qd.jsx)(Gd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,qd.jsx)(Gd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var yy,JR,zs,qV=f(()=>{"use strict";yy=l(ae(),1),JR=l(T(),1),zs=(0,JR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(yy.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var wy,QR,eC,YV=f(()=>{"use strict";wy=l(ae(),1),QR=l(T(),1),eC=(0,QR.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(wy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Mf,Af,Us,KV=f(()=>{"use strict";Mf=l(ae(),1),Af=l(T(),1),Us=(0,Af.jsxs)(Mf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Af.jsx)(Mf.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Af.jsx)(Mf.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var po,uo,tC,XV=f(()=>{"use strict";po=l(ae(),1),uo=l(T(),1),tC=(0,uo.jsxs)(po.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uo.jsx)(po.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,uo.jsx)(po.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,uo.jsx)(po.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var vy,nC,oC,ZV=f(()=>{"use strict";vy=l(ae(),1),nC=l(T(),1),oC=(0,nC.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nC.jsx)(vy.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var _y,rC,Sy,JV=f(()=>{"use strict";_y=l(ae(),1),rC=l(T(),1),Sy=(0,rC.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rC.jsx)(_y.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var ky,iC,sC,QV=f(()=>{"use strict";ky=l(ae(),1),iC=l(T(),1),sC=(0,iC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iC.jsx)(ky.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Ry,aC,$i,eB=f(()=>{"use strict";Ry=l(ae(),1),aC=l(T(),1),$i=(0,aC.jsx)(Ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,aC.jsx)(Ry.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Of,Lf,Cy,tB=f(()=>{"use strict";Of=l(ae(),1),Lf=l(T(),1),Cy=(0,Lf.jsxs)(Of.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Lf.jsx)(Of.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Lf.jsx)(Of.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Df,Vf,lC,nB=f(()=>{"use strict";Df=l(ae(),1),Vf=l(T(),1),lC=(0,Vf.jsxs)(Df.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vf.jsx)(Df.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Vf.jsx)(Df.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Bf,Hf,cC,oB=f(()=>{"use strict";Bf=l(ae(),1),Hf=l(T(),1),cC=(0,Hf.jsxs)(Bf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Bf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Hf.jsx)(Bf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var Ey,dC,pC,rB=f(()=>{"use strict";Ey=l(ae(),1),dC=l(T(),1),pC=(0,dC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dC.jsx)(Ey.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Ty,uC,Ws,iB=f(()=>{"use strict";Ty=l(ae(),1),uC=l(T(),1),Ws=(0,uC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uC.jsx)(Ty.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Py,fC,Yd,sB=f(()=>{"use strict";Py=l(ae(),1),fC=l(T(),1),Yd=(0,fC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fC.jsx)(Py.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Ff,jf,mC,aB=f(()=>{"use strict";Ff=l(ae(),1),jf=l(T(),1),mC=(0,jf.jsxs)(Ff.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jf.jsx)(Ff.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,jf.jsx)(Ff.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var zf,Uf,Wf,lB=f(()=>{"use strict";zf=l(ae(),1),Uf=l(T(),1),Wf=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Uf.jsx)(zf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Iy,gC,Gi,cB=f(()=>{"use strict";Iy=l(ae(),1),gC=l(T(),1),Gi=(0,gC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gC.jsx)(Iy.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Ny,hC,$s,dB=f(()=>{"use strict";Ny=l(ae(),1),hC=l(T(),1),$s=(0,hC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(Ny.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var My,bC,xC,pB=f(()=>{"use strict";My=l(ae(),1),bC=l(T(),1),xC=(0,bC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bC.jsx)(My.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Ay,yC,wC,uB=f(()=>{"use strict";Ay=l(ae(),1),yC=l(T(),1),wC=(0,yC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(Ay.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Oy,vC,_C,fB=f(()=>{"use strict";Oy=l(ae(),1),vC=l(T(),1),_C=(0,vC.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vC.jsx)(Oy.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Ly,SC,kC,mB=f(()=>{"use strict";Ly=l(ae(),1),SC=l(T(),1),kC=(0,SC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SC.jsx)(Ly.Path,{d:"M5 12H19"})})});var Dy,RC,$f,gB=f(()=>{"use strict";Dy=l(ae(),1),RC=l(T(),1),$f=(0,RC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(Dy.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Vy,CC,By,hB=f(()=>{"use strict";Vy=l(ae(),1),CC=l(T(),1),By=(0,CC.jsx)(Vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CC.jsx)(Vy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Hy,EC,TC,bB=f(()=>{"use strict";Hy=l(ae(),1),EC=l(T(),1),TC=(0,EC.jsx)(Hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,EC.jsx)(Hy.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Gf,qf,Fy,xB=f(()=>{"use strict";Gf=l(ae(),1),qf=l(T(),1),Fy=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,qf.jsx)(Gf.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var jy,PC,IC,yB=f(()=>{"use strict";jy=l(ae(),1),PC=l(T(),1),IC=(0,PC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PC.jsx)(jy.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var zy,NC,MC,wB=f(()=>{"use strict";zy=l(ae(),1),NC=l(T(),1),MC=(0,NC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)(zy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Gs,qs,AC,vB=f(()=>{"use strict";Gs=l(ae(),1),qs=l(T(),1),AC=(0,qs.jsxs)(Gs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qs.jsx)(Gs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,qs.jsx)(Gs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var Uy,OC,Wy,_B=f(()=>{"use strict";Uy=l(ae(),1),OC=l(T(),1),Wy=(0,OC.jsx)(Uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OC.jsx)(Uy.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Yf,Kf,$y,SB=f(()=>{"use strict";Yf=l(ae(),1),Kf=l(T(),1),$y=(0,Kf.jsxs)(Yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kf.jsx)(Yf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Kf.jsx)(Yf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Gy,LC,Qa,kB=f(()=>{"use strict";Gy=l(ae(),1),LC=l(T(),1),Qa=(0,LC.jsx)(Gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)(Gy.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Xf,Zf,Jf,RB=f(()=>{"use strict";Xf=l(ae(),1),Zf=l(T(),1),Jf=(0,Zf.jsxs)(Xf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zf.jsx)(Xf.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Zf.jsx)(Xf.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var Qf,em,qy,CB=f(()=>{"use strict";Qf=l(ae(),1),em=l(T(),1),qy=(0,em.jsxs)(Qf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,em.jsx)(Qf.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,em.jsx)(Qf.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var tm,nm,Kd,EB=f(()=>{"use strict";tm=l(ae(),1),nm=l(T(),1),Kd=(0,nm.jsxs)(tm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,nm.jsx)(tm.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,nm.jsx)(tm.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Yy,DC,el,TB=f(()=>{"use strict";Yy=l(ae(),1),DC=l(T(),1),el=(0,DC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DC.jsx)(Yy.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Ky,VC,BC,PB=f(()=>{"use strict";Ky=l(ae(),1),VC=l(T(),1),BC=(0,VC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VC.jsx)(Ky.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Xy,HC,Xd,IB=f(()=>{"use strict";Xy=l(ae(),1),HC=l(T(),1),Xd=(0,HC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Xy.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Zy,FC,Zd,NB=f(()=>{"use strict";Zy=l(ae(),1),FC=l(T(),1),Zd=(0,FC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FC.jsx)(Zy.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var om,rm,jC,MB=f(()=>{"use strict";om=l(ae(),1),rm=l(T(),1),jC=(0,rm.jsxs)(om.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rm.jsx)(om.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,rm.jsx)(om.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Jy,zC,pc,AB=f(()=>{"use strict";Jy=l(ae(),1),zC=l(T(),1),pc=(0,zC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zC.jsx)(Jy.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Qy,UC,ew,OB=f(()=>{"use strict";Qy=l(ae(),1),UC=l(T(),1),ew=(0,UC.jsx)(Qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(Qy.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var tw,WC,Jd,LB=f(()=>{"use strict";tw=l(ae(),1),WC=l(T(),1),Jd=(0,WC.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(tw.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var nw,$C,ow,DB=f(()=>{"use strict";nw=l(ae(),1),$C=l(T(),1),ow=(0,$C.jsx)(nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$C.jsx)(nw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var rw,GC,qC,VB=f(()=>{"use strict";rw=l(ae(),1),GC=l(T(),1),qC=(0,GC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GC.jsx)(rw.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var iw,YC,uc,BB=f(()=>{"use strict";iw=l(ae(),1),YC=l(T(),1),uc=(0,YC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YC.jsx)(iw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var Qd,im,KC,HB=f(()=>{"use strict";Qd=l(ae(),1),im=l(T(),1),KC=(0,im.jsxs)(Qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,im.jsx)(Qd.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,im.jsx)(Qd.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var sw,XC,or,FB=f(()=>{"use strict";sw=l(ae(),1),XC=l(T(),1),or=(0,XC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(sw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var aw,ZC,JC,jB=f(()=>{"use strict";aw=l(ae(),1),ZC=l(T(),1),JC=(0,ZC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZC.jsx)(aw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var lw,QC,ep,zB=f(()=>{"use strict";lw=l(ae(),1),QC=l(T(),1),ep=(0,QC.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(lw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var cw,e5,t5,UB=f(()=>{"use strict";cw=l(ae(),1),e5=l(T(),1),t5=(0,e5.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e5.jsx)(cw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var dw,n5,tp,WB=f(()=>{"use strict";dw=l(ae(),1),n5=l(T(),1),tp=(0,n5.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n5.jsx)(dw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var pw,o5,r5,$B=f(()=>{"use strict";pw=l(ae(),1),o5=l(T(),1),r5=(0,o5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(pw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var uw,i5,fc,GB=f(()=>{"use strict";uw=l(ae(),1),i5=l(T(),1),fc=(0,i5.jsx)(uw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i5.jsx)(uw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var sm,am,np,qB=f(()=>{"use strict";sm=l(ae(),1),am=l(T(),1),np=(0,am.jsxs)(sm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,am.jsx)(sm.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,am.jsx)(sm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var lm,cm,fw,YB=f(()=>{"use strict";lm=l(ae(),1),cm=l(T(),1),fw=(0,cm.jsxs)(lm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cm.jsx)(lm.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,cm.jsx)(lm.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var mw,s5,dm,KB=f(()=>{"use strict";mw=l(ae(),1),s5=l(T(),1),dm=(0,s5.jsx)(mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(mw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var pm,um,a5,XB=f(()=>{"use strict";pm=l(ae(),1),um=l(T(),1),a5=(0,um.jsxs)(pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,um.jsx)(pm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,um.jsx)(pm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var fm,mm,gw,ZB=f(()=>{"use strict";fm=l(ae(),1),mm=l(T(),1),gw=(0,mm.jsxs)(fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mm.jsx)(fm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,mm.jsx)(fm.Path,{d:"M15 15L11.75 12.25V8"})]})});var hw,l5,tl,JB=f(()=>{"use strict";hw=l(ae(),1),l5=l(T(),1),tl=(0,l5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l5.jsx)(hw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var bw,c5,mc,QB=f(()=>{"use strict";bw=l(ae(),1),c5=l(T(),1),mc=(0,c5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c5.jsx)(bw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var gm,hm,d5,eH=f(()=>{"use strict";gm=l(ae(),1),hm=l(T(),1),d5=(0,hm.jsxs)(gm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,hm.jsx)(gm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,hm.jsx)(gm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var xw,p5,u5,tH=f(()=>{"use strict";xw=l(ae(),1),p5=l(T(),1),u5=(0,p5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p5.jsx)(xw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var yw,f5,m5,nH=f(()=>{"use strict";yw=l(ae(),1),f5=l(T(),1),m5=(0,f5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f5.jsx)(yw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var op,rp,ip,oH=f(()=>{"use strict";op=l(ae(),1),rp=l(T(),1),ip=(0,rp.jsxs)(op.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rp.jsx)(op.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,rp.jsx)(op.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,rp.jsx)(op.Path,{d:"M5 19.25H12"})]})});var ww,g5,bm,rH=f(()=>{"use strict";ww=l(ae(),1),g5=l(T(),1),bm=(0,g5.jsx)(ww.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,g5.jsx)(ww.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var iH=f(()=>{"use strict";xV();yV();wV();vV();_V();SV();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();VV();BV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eB();tB();nB();oB();rB();iB();sB();aB();lB();cB();dB();pB();uB();fB();mB();gB();hB();bB();xB();yB();wB();vB();_B();SB();kB();RB();CB();EB();TB();PB();IB();NB();MB();AB();OB();LB();DB();VB();BB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eH();tH();nH();oH();rH()});var Ge=f(()=>{"use strict";iH()});function b5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Pse(document)),e.__wpStyleRuntime}function Tse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${h5}]`))if(n.getAttribute(h5)===t)return!0;return!1}function sH(e,t,n){if(!e.head)return;let o=b5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Tse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(h5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Pse(e){let t=b5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ise(e,t){let n=b5();n.styles.set(e,t);for(let o of n.documents.keys())sH(o,e,t)}var h5,aH,lH=f(()=>{"use strict";h5="data-wp-hash";typeof process>"u",Ise("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");aH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var cH,gc,dH=f(()=>{"use strict";zi();cH=l(Ne(),1);lH();gc=(0,cH.forwardRef)(function({render:t,...n},o){return Kn({render:t,ref:o,props:_t({className:aH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var xm=f(()=>{"use strict";dH()});function pH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,ym.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var ym,_w,vw,uH,fH,mH=f(()=>{"use strict";ym=l(Ne(),1),_w=l(Pe(),1);xm();vw=l(T(),1);uH=(0,ym.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,vw.jsx)(gc,{id:t,"aria-hidden":"true",render:(0,vw.jsx)("span",{ref:o}),children:(0,_w.sprintf)((0,_w.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),fH=(0,ym.forwardRef)(function({className:t,shortcut:n},o){return(0,vw.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function gH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=rr.Children.toArray(e),s=(0,rr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,rr.isValidElement)(d)&&d.type===n);if(Nse&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function x5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,rr.useId)(),s=(0,rr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=gH(e,t),p=d?c??i:void 0,u=a.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...u])).join(" "),g=0,{Label:h,Description:w,descriptionValidationToken:b}=t;return{contentChildren:rr.Children.map(e,x=>{if(!(0,rr.isValidElement)(x))return x;if(x.type===h)return x.props.id===p?x:(0,rr.cloneElement)(x,{id:p});if(x.type!==w)return x;let y=u[g++];return!b&&x.props.id===y?x:(0,rr.cloneElement)(x,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:p,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:p)}}}var rr,Nse,hH=f(()=>{"use strict";rr=l(Ne(),1),Nse=!1});var bH=f(()=>{"use strict";hH()});function w5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ase(document)),e.__wpStyleRuntime}function Mse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${y5}]`))if(n.getAttribute(y5)===t)return!0;return!1}function xH(e,t,n){if(!e.head)return;let o=w5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Mse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(y5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ase(e){let t=w5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ose(e,t){let n=w5();n.styles.set(e,t);for(let o of n.documents.keys())xH(o,e,t)}var y5,v5,yH=f(()=>{"use strict";y5="data-wp-hash";typeof process>"u",Ose("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');v5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var wH,Ys,vH=f(()=>{"use strict";zi();Me();wH=l(Ne(),1);yH();Ti();Ys=(0,wH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Kn({render:n,defaultTagName:"span",ref:i,props:_t(r,{className:ee(v5.text,mn.heading,mn.p,v5[t],o)})})})});var sp=f(()=>{"use strict";vH()});function ap(e,t,n){return(0,_H.cloneElement)(e??t,{children:n})}var _H,_5=f(()=>{"use strict";_H=l(Ne(),1)});function k5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dse(document)),e.__wpStyleRuntime}function Lse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${S5}]`))if(n.getAttribute(S5)===t)return!0;return!1}function SH(e,t,n){if(!e.head)return;let o=k5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(S5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dse(e){let t=k5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)SH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vse(e,t){let n=k5();n.styles.set(e,t);for(let o of n.documents.keys())SH(o,e,t)}var S5,kt,qi=f(()=>{"use strict";S5="data-wp-hash";typeof process>"u",Vse("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');kt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function kH(e="anchor"){switch(e){case"available":return kt["is-width-available"];case"content":return kt["is-width-content"];case"lg":return kt["is-width-lg"];case"md":return kt["is-width-md"];case"sm":return kt["is-width-sm"];case"anchor":return kt["is-width-anchor"];default:return!1}}var RH=f(()=>{"use strict";qi()});function C5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hse(document)),e.__wpStyleRuntime}function Bse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${R5}]`))if(n.getAttribute(R5)===t)return!0;return!1}function CH(e,t,n){if(!e.head)return;let o=C5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(R5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hse(e){let t=C5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)CH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fse(e,t){let n=C5();n.styles.set(e,t);for(let o of n.documents.keys())CH(o,e,t)}var R5,E5,EH=f(()=>{"use strict";R5="data-wp-hash";typeof process>"u",Fse("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");E5={slot:"_9e7887c25dedb459__slot"}});function jse(){return typeof document>"u"?null:document}function zse(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function T5(e){return e.setAttribute("aria-hidden","false"),e}function Use(e){let t=e.createElement("div");return t.setAttribute(TH,""),E5.slot&&t.classList.add(E5.slot),e.body.appendChild(t),t}function Sw(){if(typeof window>"u"||!zse()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=jse();if(!e||!e.body)return;if(Yi&&Yi.ownerDocument===e&&Yi.isConnected)return T5(Yi);let t=e.querySelector(`[${TH}]`);return t instanceof HTMLDivElement?(Yi=T5(t),Yi):(Yi?.isConnected&&Yi.remove(),Yi=T5(Use(e)),Yi)}var TH,Yi,P5=f(()=>{"use strict";EH();TH="data-wp-compat-overlay-slot";Yi=null});var PH,IH=f(()=>{"use strict";PH={align:"start",sideOffset:8,collisionPadding:12}});function kw({children:e}){return(0,MH.jsx)(ax,{direction:(0,NH.isRTL)()?"rtl":"ltr",children:e})}var NH,MH,I5=f(()=>{"use strict";lx();NH=l(Pe(),1),MH=l(T(),1)});function AH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,lp.useRef)(null),i=e??r,[s,a]=(0,lp.useState)(t??!1),d=o??s;return(0,lp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,p){n?.(c,p),p.isCanceled||a(c)}}}var lp,OH=f(()=>{"use strict";lp=l(Ne(),1)});var LH,DH,VH,BH=f(()=>{"use strict";ri();LH=l(Ne(),1);P5();DH=l(T(),1),VH=(0,LH.forwardRef)(function({container:t,...n},o){return(0,DH.jsx)(Xt.Portal,{container:t===void 0?Sw():t,...n,ref:o})})});function M5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$se(document)),e.__wpStyleRuntime}function Wse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N5}]`))if(n.getAttribute(N5)===t)return!0;return!1}function HH(e,t,n){if(!e.head)return;let o=M5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Wse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function $se(e){let t=M5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)HH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gse(e,t){let n=M5();n.styles.set(e,t);for(let o of n.documents.keys())HH(o,e,t)}var N5,Rw,A5=f(()=>{"use strict";N5="data-wp-hash";typeof process>"u",Gse("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Rw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var FH,jH,zH,UH=f(()=>{"use strict";Me();ri();FH=l(Ne(),1);Ps();A5();jH=l(T(),1),zH=(0,FH.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,jH.jsx)(Xt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ee(Un["box-sizing"],Rw.positioner,n)})})});var WH,Cw,O5,$H=f(()=>{"use strict";Me();ri();WH=l(Ne(),1);BH();UH();_5();A5();Cw=l(T(),1),O5=(0,WH.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Cw.jsx)(Xt.Popup,{ref:s,className:ee(Rw.popup,r),...i,children:o}),d=ap(n,(0,Cw.jsx)(zH,{}),a);return ap(t,(0,Cw.jsx)(VH,{}),d)})});var GH,qH,L5,YH=f(()=>{"use strict";ri();GH=l(Ne(),1),qH=l(T(),1),L5=(0,GH.forwardRef)(function(t,n){return(0,qH.jsx)(Xt.Trigger,{ref:n,...t})})});function V5(e){return(0,D5.jsx)(kw,{children:(0,D5.jsx)(Xt.Root,{...e})})}var D5,KH=f(()=>{"use strict";ri();I5();D5=l(T(),1)});var XH=f(()=>{"use strict";$H();YH();KH()});function H5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kse(document)),e.__wpStyleRuntime}function Yse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${B5}]`))if(n.getAttribute(B5)===t)return!0;return!1}function ZH(e,t,n){if(!e.head)return;let o=H5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kse(e){let t=H5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ZH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xse(e,t){let n=H5();n.styles.set(e,t);for(let o of n.documents.keys())ZH(o,e,t)}var B5,hc,JH=f(()=>{"use strict";B5="data-wp-hash";typeof process>"u",Xse("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');hc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var QH,eF,bc,wm,tF=f(()=>{"use strict";zi();Me();QH=l(Ne(),1),eF=l(Pe(),1);Ps();_f();JH();Ti();bc=l(T(),1),wm=(0,QH.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let p=r||/^_blank$/i.test(i??"");return Kn({render:s,defaultTagName:"a",ref:c,props:_t(d,{className:ee(mn.a,Un["box-sizing"],Ka["outset-ring--focus-except-active"],n!=="unstyled"&&hc.link,n!=="unstyled"&&p&&hc["link-with-icon"],n!=="unstyled"&&hc[`is-${o}`],n==="unstyled"&&hc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,bc.jsxs)(bc.Fragment,{children:[p&&n!=="unstyled"?(0,bc.jsx)("span",{className:hc["link-contents"],children:t}):t,p&&(0,bc.jsx)("span",{className:hc["link-icon"],role:"img","aria-label":(0,eF.__)("(opens in a new tab)")})]})})})})});var F5=f(()=>{"use strict";tF()});function z5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Jse(document)),e.__wpStyleRuntime}function Zse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${j5}]`))if(n.getAttribute(j5)===t)return!0;return!1}function nF(e,t,n){if(!e.head)return;let o=z5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Zse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Jse(e){let t=z5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Qse(e,t){let n=z5();n.styles.set(e,t);for(let o of n.documents.keys())nF(o,e,t)}var j5,oF,rF=f(()=>{"use strict";j5="data-wp-hash";typeof process>"u",Qse("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");oF={stack:"_8e8e79c1a2eec43b__stack"}});var iF,eae,Dr,sF=f(()=>{"use strict";zi();iF=l(Ne(),1);rF();eae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Dr=(0,iF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&eae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Kn({render:s,ref:d,props:_t(a,{style:c,className:oF.stack})})})});var Ew=f(()=>{"use strict";sF()});function W5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nae(document)),e.__wpStyleRuntime}function tae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${U5}]`))if(n.getAttribute(U5)===t)return!0;return!1}function aF(e,t,n){if(!e.head)return;let o=W5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(tae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(U5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function nae(e){let t=W5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function oae(e,t){let n=W5();n.styles.set(e,t);for(let o of n.documents.keys())aF(o,e,t)}var U5,$5,lF=f(()=>{"use strict";U5="data-wp-hash";typeof process>"u",oae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");$5={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var cF,Vr,at,dF=f(()=>{"use strict";Me();cF=l(Ne(),1);pR();Xa();XH();mH();lF();Vr=l(T(),1),at=(0,cF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":p,"aria-keyshortcuts":u,...m},g){let h=ee($5["icon-button"],n),{descriptionId:w,targetProps:b}=pH({"aria-describedby":p,"aria-keyshortcuts":u,shortcut:d});return(0,Vr.jsxs)(V5,{children:[(0,Vr.jsxs)(L5,{ref:g,...b,disabled:r&&!i,render:(0,Vr.jsx)(Xn,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Vr.jsx)(pt,{icon:s,size:24,className:$5.icon}),d&&w&&(0,Vr.jsx)(uH,{descriptionId:w,shortcut:d})]}),(0,Vr.jsxs)(O5,{positioner:c,children:[t,d&&(0,Vr.jsxs)(Vr.Fragment,{children:[" ",(0,Vr.jsx)(fH,{shortcut:d})]})]})]})})});var G5=f(()=>{"use strict";dF()});function Y5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iae(document)),e.__wpStyleRuntime}function rae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${q5}]`))if(n.getAttribute(q5)===t)return!0;return!1}function pF(e,t,n){if(!e.head)return;let o=Y5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function iae(e){let t=Y5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)pF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sae(e,t){let n=Y5();n.styles.set(e,t);for(let o of n.documents.keys())pF(o,e,t)}var q5,uF,fF=f(()=>{"use strict";q5="data-wp-hash";typeof process>"u",sae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");uF={"button-link":"_536f317cc24e88ad__button-link"}});var mF,gF,hF,bF=f(()=>{"use strict";Me();mF=l(Ne(),1);F5();Ux();fF();gF=l(T(),1),hF=(0,mF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,gF.jsx)(wm,{ref:a,variant:"unstyled",className:ee(uF["button-link"],n!=="unstyled"&&Io.button,Io[`is-${t}`],Io[`is-${n}`],Io[`is-${o}`],r),...s,children:i})})});var xF,yF,K5,wF=f(()=>{"use strict";xF=l(Ne(),1);dR();yF=l(T(),1),K5=(0,xF.forwardRef)(function(t,n){return(0,yF.jsx)(Sf,{ref:n,...t})})});var IBe,vF=f(()=>{"use strict";bF();wF();K5.displayName="ButtonLink.Icon";IBe=Object.assign(hF,{Icon:K5})});function Z5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lae(document)),e.__wpStyleRuntime}function aae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${X5}]`))if(n.getAttribute(X5)===t)return!0;return!1}function _F(e,t,n){if(!e.head)return;let o=Z5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(aae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function lae(e){let t=Z5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cae(e,t){let n=Z5();n.styles.set(e,t);for(let o of n.documents.keys())_F(o,e,t)}var X5,cp,SF=f(()=>{"use strict";X5="data-wp-hash";typeof process>"u",cae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');cp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var kF,xc,J5,RF=f(()=>{"use strict";Me();kF=l(Ne(),1);Ge();SF();sp();Xa();Ti();xc=l(T(),1),J5=(0,kF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,xc.jsxs)(Ys,{ref:a,className:ee(cp.badge,cp[`is-${t}-intent`],n),...s,render:r?(0,xc.jsx)(r.popover.Trigger,{className:ee(cp["infotip-trigger"],mn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,xc.jsx)("span",{className:cp.label,children:o}),r&&(0,xc.jsx)(pt,{icon:Wf,size:16,"aria-hidden":"true",className:cp["infotip-icon"]})]});return r?(0,xc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var CF=f(()=>{"use strict";RF()});var EF=f(()=>{"use strict"});function eE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pae(document)),e.__wpStyleRuntime}function dae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Q5}]`))if(n.getAttribute(Q5)===t)return!0;return!1}function TF(e,t,n){if(!e.head)return;let o=eE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(dae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function pae(e){let t=eE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function uae(e,t){let n=eE();n.styles.set(e,t);for(let o of n.documents.keys())TF(o,e,t)}var Q5,tE,PF=f(()=>{"use strict";Q5="data-wp-hash";typeof process>"u",uae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");tE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function oE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mae(document)),e.__wpStyleRuntime}function fae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nE}]`))if(n.getAttribute(nE)===t)return!0;return!1}function IF(e,t,n){if(!e.head)return;let o=oE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mae(e){let t=oE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)IF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gae(e,t){let n=oE();n.styles.set(e,t);for(let o of n.documents.keys())IF(o,e,t)}var nE,Ki,rE=f(()=>{"use strict";nE="data-wp-hash";typeof process>"u",gae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Ki={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var vm,_m,NF,MF=f(()=>{"use strict";Me();vm=l(Ne(),1);Ti();Ps();rE();_m=l(T(),1),NF=(0,vm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,_m.jsxs)("div",{ref:c,className:ee(mn.div,Un["box-sizing"],Ki["input-layout"],Ki[`is-size-${r}`],o&&Ki["is-disabled"],i&&Ki["is-borderless"],t),...d,children:[vm.Children.count(s)>0&&(0,_m.jsx)("div",{className:Ki["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,vm.Children.count(a)>0&&(0,_m.jsx)("div",{className:Ki["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var AF,OF,iE,LF=f(()=>{"use strict";Me();AF=l(Ne(),1);rE();OF=l(T(),1),iE=(0,AF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,OF.jsx)("div",{ref:r,className:ee(Ki["input-layout-slot"],Ki[`is-padding-${t}`],n),...o})});iE.displayName="InputLayout.Slot"});var ii,dp=f(()=>{"use strict";MF();LF();ii=Object.assign(NF,{Slot:iE})});function DF(e){return e==null?"":String(e)}function VF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,pp.useRef)(null),[c,p]=(0,pp.useState)(()=>DF(o));(0,pp.useEffect)(()=>{let g=d.current;if(!a||!g)return;p(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>p(g.value))},{ownerDocument:w}=g;return w.addEventListener("reset",h),()=>w.removeEventListener("reset",h)},[a]);let u=(g,h)=>{a&&p(g),i?.(g,h)},m=a?c:DF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:u}}var pp,BF=f(()=>{"use strict";pp=l(Ne(),1)});var HF,FF,sE,nl,jF=f(()=>{"use strict";xx();Me();HF=l(tr(),1),FF=l(Ne(),1);Ti();_f();PF();dp();BF();sE=l(T(),1),nl=(0,FF.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:p,...u}=VF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,HF.useMergeRefs)([c,p]);return(0,sE.jsx)(ii,{className:ee(tE.layout,Ka["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,sE.jsx)(ff,{ref:m,className:ee(mn.input,tE.input),...u,...d})})})});var Tw=f(()=>{"use strict";jF()});function lE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bae(document)),e.__wpStyleRuntime}function hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${aE}]`))if(n.getAttribute(aE)===t)return!0;return!1}function zF(e,t,n){if(!e.head)return;let o=lE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(aE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function bae(e){let t=lE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)zF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xae(e,t){let n=lE();n.styles.set(e,t);for(let o of n.documents.keys())zF(o,e,t)}var aE,UF,WF=f(()=>{"use strict";aE="data-wp-hash";typeof process>"u",xae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");UF={"search-icon":"c77daded24059704__search-icon"}});function dE(){return(0,cE.jsx)(ii.Slot,{padding:"minimal",children:(0,cE.jsx)(pt,{icon:uc,className:UF["search-icon"]})})}var cE,$F=f(()=>{"use strict";Ge();Xa();dp();WF();cE=l(T(),1)});var GF=f(()=>{"use strict";$F()});function uE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wae(document)),e.__wpStyleRuntime}function yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pE}]`))if(n.getAttribute(pE)===t)return!0;return!1}function qF(e,t,n){if(!e.head)return;let o=uE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(pE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wae(e){let t=uE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)qF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vae(e,t){let n=uE();n.styles.set(e,t);for(let o of n.documents.keys())qF(o,e,t)}var pE,yc,YF=f(()=>{"use strict";pE="data-wp-hash";typeof process>"u",vae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");yc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var KF,fE,_ae,XF,ZF=f(()=>{"use strict";Me();Nr();KF=l(Ne(),1);Ps();Ew();fE=l(T(),1),_ae=e=>(0,fE.jsx)(Dr,{...e,direction:"column",gap:"sm"}),XF=(0,KF.forwardRef)(function({className:t,render:n=_ae,...o},r){return(0,fE.jsx)(Kt.Root,{ref:r,className:ee(Un["box-sizing"],t),render:n,...o})})});var JF,QF,ej,tj=f(()=>{"use strict";Nr();JF=l(Ne(),1),QF=l(T(),1),ej=(0,JF.forwardRef)(function(t,n){return(0,QF.jsx)(Kt.Item,{ref:n,...t})})});function gE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kae(document)),e.__wpStyleRuntime}function Sae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mE}]`))if(n.getAttribute(mE)===t)return!0;return!1}function nj(e,t,n){if(!e.head)return;let o=gE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Sae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kae(e){let t=gE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rae(e,t){let n=gE();n.styles.set(e,t);for(let o of n.documents.keys())nj(o,e,t)}var mE,Xi,Sm=f(()=>{"use strict";mE="data-wp-hash";typeof process>"u",Rae("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');Xi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var oj,hE,rj,ij=f(()=>{"use strict";Me();Nr();oj=l(Ne(),1);Sm();xm();hE=l(T(),1),rj=(0,oj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,hE.jsx)(Kt.Label,{ref:i,className:ee(Xi.label,o&&Xi[`is-${o}`],t),...r});return n?(0,hE.jsx)(gc,{render:s}):s})});var sj,aj,lj,cj=f(()=>{"use strict";Me();Nr();sj=l(Ne(),1);Ti();Sm();aj=l(T(),1),lj=(0,sj.forwardRef)(function({className:t,...n},o){return(0,aj.jsx)(Kt.Description,{ref:o,className:ee(mn.p,Xi.description,t),...n})})});var dj,pj,ol,uj,fj=f(()=>{"use strict";Me();Nr();dj=l(Ne(),1),pj=l(Pe(),1);Sm();xm();ol=l(T(),1),uj=(0,dj.forwardRef)(function({className:t,...n},o){return(0,ol.jsxs)(ol.Fragment,{children:[(0,ol.jsx)(gc,{render:(0,ol.jsx)(Kt.Description,{}),children:(0,pj.__)("More details follow the field.")}),(0,ol.jsx)("div",{ref:o,className:ee(Xi.description,t),...n})]})})});var mj,gj,hj,bj=f(()=>{"use strict";Nr();mj=l(Ne(),1),gj=l(T(),1),hj=(0,mj.forwardRef)(function(t,n){return(0,gj.jsx)(Kt.Control,{ref:n,...t})})});var xj,bE,yj=f(()=>{"use strict";zi();Me();xj=l(Ne(),1);Sm();bE=(0,xj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Kn({defaultTagName:"span",render:n,ref:i,props:_t(r,{className:ee(Xi.label,o&&Xi[`is-${o}`],t)})})});bE.displayName="Field.VisualLabel"});var Zt={};jt(Zt,{Control:()=>hj,Description:()=>lj,Details:()=>uj,Item:()=>ej,Label:()=>rj,Root:()=>XF,VisualLabel:()=>bE});var wj=f(()=>{"use strict";ZF();tj();ij();cj();fj();bj();yj()});var vj,_j,km,xE=f(()=>{"use strict";Yn();Me();vj=l(Ne(),1);qi();_j=l(T(),1),km=(0,vj.forwardRef)(function({className:t,children:n,...o},r){return(0,_j.jsx)(st.Group,{className:ee(kt.group,t),ref:r,...o,children:n})})});var Sj,yE,Rm,wE=f(()=>{"use strict";Yn();Me();Sj=l(Ne(),1);sp();qi();yE=l(T(),1),Rm=(0,Sj.forwardRef)(function({className:t,children:n,...o},r){return(0,yE.jsx)(Ys,{variant:"heading-sm",className:ee(kt["group-label"],t),render:(0,yE.jsx)(st.GroupLabel,{ref:r,...o}),children:n})})});var kj,Rj,Cj,wc,Pw=f(()=>{"use strict";Me();kj=l(Ne(),1);sp();qi();Rj=l(T(),1),Cj=Symbol(),wc=(0,kj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,Rj.jsx)(Ys,{ref:n,variant:"body-sm",className:ee(kt["item-description"],o),...i})})});var Ej,vE,vc,Iw=f(()=>{"use strict";Yn();Me();Ej=l(Ne(),1);sp();qi();vE=l(T(),1),vc=(0,Ej.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,vE.jsx)(Ys,{ref:i,variant:"body-md",render:(0,vE.jsx)(st.ItemText,{render:o}),className:ee(kt["item-label"],n),...r,children:t})})});var Tj,up,Cae,Pj,Ij=f(()=>{"use strict";Yn();Me();Tj=l(Ne(),1);Ge();bH();Ti();qi();Ps();Xa();Pw();Iw();up=l(T(),1),Cae={Label:vc,Description:wc,descriptionValidationToken:Cj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Pj=(0,Tj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:p,itemAriaProps:u}=x5(r,Cae,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,up.jsxs)(st.Item,{className:ee(mn.div,Un["box-sizing"],kt.item,o==="small"&&kt["is-size-small"],t),value:n,ref:c,...u,...d,children:[(0,up.jsx)("span",{className:kt["item-icon"],children:(0,up.jsx)(pt,{icon:If,className:kt["item-indicator-icon"],size:20})}),(0,up.jsx)("div",{className:kt["item-text"],children:p})]})})});var Nj,Mj,Nw,_E=f(()=>{"use strict";Yn();Nj=l(Ne(),1);P5();Mj=l(T(),1),Nw=(0,Nj.forwardRef)(function({container:t,...n},o){return(0,Mj.jsx)(st.Portal,{container:t===void 0?Sw():t,...n,ref:o})})});function kE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tae(document)),e.__wpStyleRuntime}function Eae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${SE}]`))if(n.getAttribute(SE)===t)return!0;return!1}function Aj(e,t,n){if(!e.head)return;let o=kE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Eae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(SE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tae(e){let t=kE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Aj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Pae(e,t){let n=kE();n.styles.set(e,t);for(let o of n.documents.keys())Aj(o,e,t)}var SE,Mw,RE=f(()=>{"use strict";SE="data-wp-hash";typeof process>"u",Pae("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Mw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Oj,Lj,Aw,CE=f(()=>{"use strict";Me();Yn();Oj=l(Ne(),1);Ps();qi();RE();IH();Lj=l(T(),1),Aw=(0,Oj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Lj.jsx)(st.Positioner,{...PH,...o,alignItemWithTrigger:n,ref:r,className:ee(Un["box-sizing"],Mw.positioner,n&&kt["is-align-item-with-trigger"],t)})})});var Dj,Cm,Vj,Bj=f(()=>{"use strict";Yn();Me();Dj=l(Ne(),1);_E();CE();_5();qi();RH();RE();Cm=l(T(),1),Vj=(0,Dj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Cm.jsx)(st.Popup,{ref:a,className:ee(kt.popup,kH(r),t),...s,children:(0,Cm.jsx)(st.List,{className:ee(kt["list-chrome"],kt["list-scroller"],Mw.list),children:i})}),c=ap(o,(0,Cm.jsx)(Aw,{}),d);return ap(n,(0,Cm.jsx)(Nw,{}),c)})});function Hj(e){let t=AH(e);return(0,EE.jsx)(kw,{children:(0,EE.jsx)(st.Root,{...e,...t})})}var EE,Fj=f(()=>{"use strict";Yn();I5();OH();EE=l(T(),1)});var jj,zj,Ow,TE=f(()=>{"use strict";Yn();Me();jj=l(Ne(),1);qi();zj=l(T(),1),Ow=(0,jj.forwardRef)(function({className:t,orientation:n,...o},r){return(0,zj.jsx)(st.Separator,{ref:r,className:ee(kt.separator,t),...o})})});var Uj,Wj,fp,$j,Gj=f(()=>{"use strict";Yn();Me();Uj=l(Ne(),1);Ge();Wj=l(Pe(),1);_f();YF();dp();Xa();fp=l(T(),1),$j=(0,Uj.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,Wj.__)("Select"),...s},a){return(0,fp.jsx)(ii,{className:ee(Ka["outset-ring--focus-within-except-active"],yc["trigger-wrapper"],o==="minimal"&&yc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,fp.jsxs)(st.Trigger,{...s,className:ee(yc.trigger,o==="minimal"&&yc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,fp.jsx)(st.Value,{placeholder:i,className:yc["trigger-value"],children:r}),(0,fp.jsx)(pt,{className:yc["trigger-caret"],icon:nr,size:18})]})})})});var si={};jt(si,{Group:()=>km,GroupLabel:()=>Rm,Item:()=>Pj,ItemDescription:()=>wc,ItemLabel:()=>vc,Popup:()=>Vj,Portal:()=>Nw,Positioner:()=>Aw,Root:()=>Hj,Separator:()=>Ow,Trigger:()=>$j});var qj=f(()=>{"use strict";xE();wE();Ij();Pw();Iw();Bj();_E();CE();Fj();TE();Gj()});function IE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Nae(document)),e.__wpStyleRuntime}function Iae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${PE}]`))if(n.getAttribute(PE)===t)return!0;return!1}function Yj(e,t,n){if(!e.head)return;let o=IE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Iae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(PE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Nae(e){let t=IE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Yj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Mae(e,t){let n=IE();n.styles.set(e,t);for(let o of n.documents.keys())Yj(o,e,t)}var PE,NE,Kj=f(()=>{"use strict";PE="data-wp-hash";typeof process>"u",Mae("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");NE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Aae(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Dw,mp,Lw,Em,Vw,Xj=f(()=>{"use strict";Me();Dw=l(tr(),1),mp=l(Ne(),1),Lw=l(Pe(),1);Ge();G5();Tw();dp();GF();Kj();Em=l(T(),1);Vw=(0,mp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Lw.__)("Search"),autoComplete:r="off",...i},s){let a=(0,mp.useRef)(null),d=(0,Dw.useMergeRefs)([a,s]),[c,p]=(0,mp.useState)(!1);(0,Dw.useIsomorphicLayoutEffect)(()=>{p(!!a.current?.labels?.length)});let u=()=>{let m=a.current;m&&(m.focus(),Aae(m))};return(0,Em.jsx)(nl,{ref:d,type:"search",className:ee(NE["search-input"],t),"aria-label":n??(c?void 0:(0,Lw.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Em.jsx)(dE,{}),suffix:(0,Em.jsx)(ii.Slot,{padding:"minimal",className:NE["clear-slot"],children:(0,Em.jsx)(at,{icon:js,label:(0,Lw.__)("Clear search"),onClick:u,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var Zj=f(()=>{"use strict";Xj()});function AE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Lae(document)),e.__wpStyleRuntime}function Oae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ME}]`))if(n.getAttribute(ME)===t)return!0;return!1}function Jj(e,t,n){if(!e.head)return;let o=AE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Oae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ME,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Lae(e){let t=AE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Jj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Dae(e,t){let n=AE();n.styles.set(e,t);for(let o of n.documents.keys())Jj(o,e,t)}var ME,rl,Qj=f(()=>{"use strict";ME="data-wp-hash";typeof process>"u",Dae("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');rl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var ez,_c,Ks,Vae,Bae,Bw,tz=f(()=>{"use strict";Wk();Me();ez=l(Ne(),1),_c=l(ae(),1);Ps();Qj();Ks=l(T(),1),Vae=(0,Ks.jsx)(_c.SVG,{className:ee(rl.label,rl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Ks.jsx)(_c.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Bae=(0,Ks.jsx)(_c.SVG,{className:ee(rl.label,rl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Ks.jsx)(_c.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Bw=(0,ez.forwardRef)(function({className:t,...n},o){return(0,Ks.jsxs)(xf.Root,{ref:o,className:ee(Un["box-sizing"],rl.root,t),...n,children:[(0,Ks.jsxs)("span",{className:rl.labels,children:[Vae,Bae]}),(0,Ks.jsx)(xf.Thumb,{className:rl.thumb})]})})});var nz=f(()=>{"use strict";tz()});function LE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fae(document)),e.__wpStyleRuntime}function Hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${OE}]`))if(n.getAttribute(OE)===t)return!0;return!1}function oz(e,t,n){if(!e.head)return;let o=LE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(OE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fae(e){let t=LE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jae(e,t){let n=LE();n.styles.set(e,t);for(let o of n.documents.keys())oz(o,e,t)}var OE,DE,rz=f(()=>{"use strict";OE="data-wp-hash";typeof process>"u",jae("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");DE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var BE,VE,zae,Hw,iz=f(()=>{"use strict";zi();Me();BE=l(Ne(),1);rz();Tw();Ti();VE=l(T(),1),zae=(0,BE.forwardRef)(function({render:t,...n},o){return Kn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Hw=(0,BE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,VE.jsx)(nl,{ref:p,className:ee(DE.wrapper,t),style:a,render:(0,VE.jsx)(zae,{className:ee(mn.textarea,DE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var sz=f(()=>{"use strict";iz()});var il=f(()=>{"use strict";wj();Tw();dp();qj();Zj();nz();sz()});var az=f(()=>{"use strict"});function FE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wae(document)),e.__wpStyleRuntime}function Uae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${HE}]`))if(n.getAttribute(HE)===t)return!0;return!1}function lz(e,t,n){if(!e.head)return;let o=FE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Uae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(HE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Wae(e){let t=FE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $ae(e,t){let n=FE();n.styles.set(e,t);for(let o of n.documents.keys())lz(o,e,t)}var HE,cz,dz=f(()=>{"use strict";HE="data-wp-hash";typeof process>"u",$ae("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");cz={root:"df5861c8fb684609__root"}});var pz,Sc,Tm,uz=f(()=>{"use strict";Me();pz=l(Ne(),1);il();dz();Sc=l(T(),1),Tm=(0,pz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Sc.jsxs)(Zt.Root,{className:ee(cz.root,t),children:[(0,Sc.jsx)(Zt.Label,{hideFromVision:i,children:n}),(0,Sc.jsx)(nl,{ref:a,...s}),o&&(0,Sc.jsx)(Zt.Description,{children:o}),r&&(0,Sc.jsx)(Zt.Details,{children:r})]})})});var fz=f(()=>{"use strict";uz()});var mz=f(()=>{"use strict"});var gz,hz,Pm,jE=f(()=>{"use strict";gz=l(Ne(),1);il();hz=l(T(),1),Pm=(0,gz.forwardRef)(function(t,n){return(0,hz.jsx)(si.Item,{ref:n,...t})})});var bz,xz,Im,zE=f(()=>{"use strict";bz=l(Ne(),1);il();xz=l(T(),1),Im=(0,bz.forwardRef)(function(t,n){return(0,xz.jsx)(si.Trigger,{ref:n,...t})})});var yz,Br,Gae,wz,vz=f(()=>{"use strict";zi();yz=l(Ne(),1);il();jE();zE();Br=l(T(),1),Gae=(0,Br.jsx)(Im,{}),wz=(0,yz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:p="default",trigger:u,...m},g){let h=Kn({render:u??Gae,ref:g,props:{placeholder:d,size:p}});return(0,Br.jsxs)(Zt.Root,{className:t,children:[(0,Br.jsx)(Zt.Label,{hideFromVision:a,children:r}),(0,Br.jsxs)(si.Root,{items:o,...m,children:[h,(0,Br.jsx)(si.Popup,{width:c,children:n!==void 0?n:o?.map(w=>(0,Br.jsxs)(Pm,{value:w,label:w.label,disabled:w.disabled,children:[(0,Br.jsx)(si.ItemLabel,{children:w.label}),w.description?(0,Br.jsx)(si.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,Br.jsx)(Zt.Description,{children:i}),s&&(0,Br.jsx)(Zt.Details,{children:s})]})})});var _z,Sz=f(()=>{"use strict";vz();xE();wE();Pw();Iw();TE();jE();zE();Im.displayName="SelectControl.Trigger";km.displayName="SelectControl.Group";Rm.displayName="SelectControl.GroupLabel";Pm.displayName="SelectControl.Item";vc.displayName="SelectControl.ItemLabel";wc.displayName="SelectControl.ItemDescription";_z=Object.assign(wz,{Trigger:Im,Group:km,GroupLabel:Rm,Item:Pm,ItemLabel:vc,ItemDescription:wc,Separator:Ow})});function WE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yae(document)),e.__wpStyleRuntime}function qae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${UE}]`))if(n.getAttribute(UE)===t)return!0;return!1}function kz(e,t,n){if(!e.head)return;let o=WE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(qae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(UE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Yae(e){let t=WE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Kae(e,t){let n=WE();n.styles.set(e,t);for(let o of n.documents.keys())kz(o,e,t)}var UE,Nm,Rz=f(()=>{"use strict";UE="data-wp-hash";typeof process>"u",Kae("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Nm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Fw,Hr,Xae,Zae,$E,Cz=f(()=>{"use strict";Me();Fw=l(Ne(),1);il();Ew();Rz();Hr=l(T(),1),Xae=(0,Hr.jsx)(Dr,{gap:"sm",align:"start"}),Zae=({isStack:e,...t})=>e?(0,Hr.jsx)(Dr,{direction:"column",gap:"xs",...t}):(0,Hr.jsx)(Fw.Fragment,{...t}),$E=(0,Fw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,Hr.jsxs)(Zt.Root,{name:s,className:ee(Nm.root,i),render:Xae,children:[(0,Hr.jsx)("div",{className:Nm["switch-wrapper"],children:(0,Hr.jsx)(Bw,{ref:d,className:Nm.switch,...a})}),(0,Hr.jsxs)(Zae,{isStack:c,children:[(0,Hr.jsx)(Zt.Label,{variant:"plain",hideFromVision:r,className:Nm.label,children:t}),n&&(0,Hr.jsx)(Zt.Description,{children:n}),o&&(0,Hr.jsx)(Zt.Details,{children:o})]})]})})});var Ez=f(()=>{"use strict";Cz()});var Tz,kc,GE,Pz=f(()=>{"use strict";Tz=l(Ne(),1);il();kc=l(T(),1),GE=(0,Tz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,kc.jsxs)(Zt.Root,{className:t,children:[(0,kc.jsx)(Zt.Label,{hideFromVision:i,children:n}),(0,kc.jsx)(Hw,{ref:a,...s}),o&&(0,kc.jsx)(Zt.Description,{children:o}),r&&(0,kc.jsx)(Zt.Details,{children:r})]})})});var Iz=f(()=>{"use strict";Pz()});var Nz=f(()=>{"use strict"});var Mz=f(()=>{"use strict"});var Az=f(()=>{"use strict";Nz();Mz()});var Oz=f(()=>{"use strict";il();az();fz();mz();Sz();Ez();Iz();Az()});var Lz=f(()=>{"use strict"});var Gt=f(()=>{"use strict";CF();pR();vF();EF();Oz();Xa();G5();F5();Lz();iR();Ew();sp();xm()});var rt=bt((wUe,Dz)=>{"use strict";Dz.exports=window.wp.components});var jw=bt((vUe,Vz)=>{"use strict";Vz.exports=window.wp.commands});var fo=bt((_Ue,Bz)=>{"use strict";Bz.exports=window.wp.notices});var qE=bt((SUe,Hz)=>{"use strict";Hz.exports=window.wp.plugins});var Fz,gp,zw=f(()=>{"use strict";Fz=l(D(),1),gp=(0,Fz.createContext)({})});function zz({title:e,...t}){let n=(0,jz.useMemo)(()=>({title:e}),[e]);return(0,YE.jsx)(qn.Root,{...t,children:(0,YE.jsx)(gp.Provider,{value:n,children:t.children})})}var jz,YE,Uz=f(()=>{"use strict";$a();jz=l(D(),1);zw();YE=l(T(),1)});var Wz,Gz,$z,qz=f(()=>{"use strict";Wz=l(D(),1);$a();Gz=l(T(),1),$z=(0,Wz.forwardRef)(function(t,n){return(0,Gz.jsx)(qn.Trigger,{ref:n,...t})})});var Zi,Mm=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Zi={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Uw,Am,Yz,Kz=f(()=>{"use strict";Uw=l(D(),1);Me();$a();Mm();zw();Am=l(T(),1),Yz=(0,Uw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,Uw.useContext)(gp);return(0,Am.jsxs)(qn.Portal,{children:[(0,Am.jsx)(qn.Backdrop,{className:Zi.backdrop}),(0,Am.jsx)(qn.Popup,{ref:i,className:ee(Zi.popup,t,n&&Zi[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var Xz,Jz,Zz,Qz=f(()=>{"use strict";Xz=l(D(),1);Me();Mm();Jz=l(T(),1),Zz=(0,Xz.forwardRef)(function({className:t,...n},o){return(0,Jz.jsx)("div",{ref:o,className:ee(Zi.header,t),...n})})});var Ww,tU,eU,nU=f(()=>{"use strict";Ww=l(D(),1);$a();Mm();zw();tU=l(T(),1),eU=(0,Ww.forwardRef)(function(t,n){let{title:o}=(0,Ww.useContext)(gp);return(0,tU.jsx)(qn.Title,{ref:n,className:Zi.heading,...t,children:o})})});var oU,rU,KE,iU,sU=f(()=>{"use strict";oU=l(D(),1);$a();Ge();rU=l(Pe(),1);Gt();KE=l(T(),1),iU=(0,oU.forwardRef)(function(t,n){return(0,KE.jsx)(qn.Close,{ref:n,render:(0,KE.jsx)(at,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:qR,label:(0,rU.__)("Close","wpds")})})})});var aU,XE,lU,cU=f(()=>{"use strict";aU=l(D(),1);$a();Gt();XE=l(T(),1),lU=(0,aU.forwardRef)(function({render:t,...n},o){return(0,XE.jsx)(qn.Close,{ref:o,render:(0,XE.jsx)(Xn,{render:t}),...n})})});var dU,uU,pU,fU=f(()=>{"use strict";dU=l(D(),1);Me();Mm();uU=l(T(),1),pU=(0,dU.forwardRef)(function({className:t,children:n,...o},r){return(0,uU.jsx)("div",{ref:r,className:ee(Zi.footer,t),...o,children:n})})});var Xs={};jt(Xs,{Action:()=>lU,CloseIcon:()=>iU,Footer:()=>pU,Header:()=>Zz,Heading:()=>eU,Popup:()=>Yz,Root:()=>zz,Trigger:()=>$z});var mU=f(()=>{"use strict";Uz();qz();Kz();Qz();nU();sU();cU();fU()});var gU=f(()=>{"use strict"});var Ji,hp=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ji={"box-sizing":"kgxacW-box-sizing"}});var $w,ZE=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}$w={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var hU=f(()=>{"use strict"});var Zs,JE=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Zs={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var bU,xU=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}bU={input:"d-Zr1W-input"}});var Js,QE=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Js={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function wU(){return(0,Gw.useContext)(yU)}function e2({type:e,children:t}){return t==null?null:(0,vU.jsx)(yU.Provider,{value:e,children:t})}var Gw,vU,yU,t2=f(()=>{"use strict";Gw=l(D(),1),vU=l(T(),1),yU=(0,Gw.createContext)(null)});var _U,Om,SU,kU=f(()=>{"use strict";Me();_U=l(D(),1);hp();QE();t2();Om=l(T(),1),SU=(0,_U.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Om.jsxs)("div",{ref:c,className:ee(Ji["box-sizing"],Js["input-layout"],Js[`is-size-${r}`],o&&Js["is-disabled"],i&&Js["is-borderless"],t),...d,children:[(0,Om.jsx)(e2,{type:"prefix",children:s}),n,(0,Om.jsx)(e2,{type:"suffix",children:a})]})})});var RU,CU,n2,EU=f(()=>{"use strict";Me();RU=l(D(),1);QE();t2();CU=l(T(),1),n2=(0,RU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=wU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,CU.jsx)("div",{ref:i,className:ee(Js["input-layout-slot"],Js[`is-${a}`],n!=="default"&&Js[`is-padding-${n}`],o),...r})});n2.displayName="InputLayout.Slot"});var qw,Yw=f(()=>{"use strict";kU();EU();qw=Object.assign(SU,{Slot:n2})});var TU,o2,r2,PU=f(()=>{"use strict";xx();Me();TU=l(D(),1);ZE();xU();Yw();o2=l(T(),1),r2=(0,TU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,o2.jsx)(qw,{className:ee($w["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,o2.jsx)(ff,{ref:a,className:bU.input,...s})})})});var i2=f(()=>{"use strict";PU()});var IU,NU=f(()=>{"use strict";IU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var sl,MU=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}sl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var AU=f(()=>{"use strict"});var Kw,OU=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Kw={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var LU,ele,mo,DU=f(()=>{"use strict";LU=l(D(),1);zi();Me();OU();ele=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,mo=(0,LU.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=ee(Kw.stack,Kw[`is-direction-${t}`],Kw[`is-${i}`]),p={"--wp-ui-stack-gap":ele(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Kn({render:s,ref:d,props:_t({style:p,className:c},a)})})});var s2=f(()=>{"use strict";DU()});var VU,a2,tle,BU,HU=f(()=>{"use strict";Me();Nr();VU=l(D(),1);hp();s2();a2=l(T(),1),tle=e=>(0,a2.jsx)(mo,{...e,direction:"column",gap:2}),BU=(0,VU.forwardRef)(function({className:t,render:n=tle,...o},r){return(0,a2.jsx)(Kt.Root,{ref:r,className:ee(Ji["box-sizing"],t),render:n,...o})})});var Lm,l2=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Lm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var FU,zU,jU,UU=f(()=>{"use strict";Me();Nr();FU=l(D(),1);l2();zU=l(T(),1),jU=(0,FU.forwardRef)(function({className:t,variant:n,...o},r){return(0,zU.jsx)(Kt.Label,{ref:r,className:ee(Lm.label,n&&Lm[`is-${n}`],t),...o})})});var WU,GU,$U,qU=f(()=>{"use strict";Me();Nr();WU=l(D(),1);l2();GU=l(T(),1),$U=(0,WU.forwardRef)(function({className:t,...n},o){return(0,GU.jsx)(Kt.Description,{ref:o,className:ee(Lm.description,t),...n})})});var YU=f(()=>{"use strict"});var KU=f(()=>{"use strict"});var XU=f(()=>{"use strict"});var ZU,JU,i$e,QU=f(()=>{"use strict";Tk();ZU=l(D(),1),JU=l(T(),1),i$e=(0,ZU.forwardRef)(function(t,n){return(0,JU.jsx)(Ek,{ref:n,...t})})});var eW,Dm,tW,nW=f(()=>{"use strict";Yn();Me();eW=l(D(),1);Ge();Gt();JE();hp();Dm=l(T(),1),tW=(0,eW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Dm.jsxs)(st.Item,{className:ee(Ji["box-sizing"],Zs.item,Zs["is-default"],Zs[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Dm.jsx)(pt,{icon:If,className:ee(Zs["item-indicator-icon"]),size:o==="small"?20:24}),(0,Dm.jsx)(st.ItemText,{children:r})]})})});var oW,rW=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}oW={positioner:"wLaC4W-positioner"}});var iW,sW,Rc,aW,lW=f(()=>{"use strict";Yn();Me();iW=l(D(),1),sW=l(Zc(),1);JE();hp();rW();NU();Rc=l(T(),1),aW=(0,iW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Rc.jsx)(st.Portal,{children:(0,Rc.jsx)(st.Positioner,{...IU,alignItemWithTrigger:!1,style:o,className:ee(Ji["box-sizing"],oW.positioner,t),children:(0,Rc.jsx)(sW.ThemeProvider,{children:(0,Rc.jsx)(st.Popup,{ref:i,className:Zs.popup,...r,children:(0,Rc.jsx)(st.List,{className:Zs.list,children:(0,Rc.jsx)("div",{className:Zs["list-scrollable-container"],children:n})})})})})})})});function cW(e){return(0,dW.jsx)(st.Root,{...e})}var dW,pW=f(()=>{"use strict";Yn();dW=l(T(),1)});var uW,bp,fW,mW=f(()=>{"use strict";Yn();Me();uW=l(D(),1);Ge();Gt();ZE();MU();Yw();bp=l(T(),1),fW=(0,uW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,bp.jsx)(qw,{className:ee($w["outset-ring--focus-within-except-active"],sl["trigger-wrapper"],o==="minimal"&&sl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,bp.jsxs)(st.Trigger,{...i,className:ee(sl.trigger,o==="minimal"&&sl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,bp.jsx)(st.Value,{className:a=>ee(sl["trigger-value"],a.value===""&&sl["is-placeholder"]),children:r}),(0,bp.jsx)(pt,{className:sl["trigger-caret"],icon:nr,size:18})]})})})});var al={};jt(al,{Item:()=>tW,Popup:()=>aW,Root:()=>cW,Trigger:()=>fW});var gW=f(()=>{"use strict";nW();lW();pW();mW()});var c2,hW=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}c2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Xw,d2,rle,j$e,bW=f(()=>{"use strict";Me();Xw=l(D(),1);zi();hW();i2();d2=l(T(),1),rle=(e,t)=>function(o){return typeof e=="function"?e(_t(o,t)):(0,Xw.cloneElement)(e,_t(o,t))},j$e=(0,Xw.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,d2.jsx)(r2,{className:ee(c2.wrapper,t),style:a,render:rle(i||(u=>(0,d2.jsx)("textarea",{...u})),{className:c2.textarea,ref:p,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var Zw=f(()=>{"use strict";hU();AU();YU();KU();i2();Yw();XU();QU();gW();bW()});var xW=f(()=>{"use strict"});function yW({className:e,label:t,description:n,children:o}){return(0,Vm.jsxs)(BU,{className:e,children:[(0,Vm.jsx)(jU,{children:t}),o,n&&(0,Vm.jsx)($U,{children:n})]})}var Vm,wW=f(()=>{"use strict";HU();UU();qU();Vm=l(T(),1)});var vW=f(()=>{"use strict"});var _W=f(()=>{"use strict"});var Jw,p2,SW,u2=f(()=>{"use strict";Jw=l(D(),1),p2=(0,Jw.createContext)(void 0),SW=()=>(0,Jw.useContext)(p2)});var kW,RW,Bm,f2=f(()=>{"use strict";kW=l(D(),1);Zw();u2();RW=l(T(),1),Bm=(0,kW.forwardRef)(function({size:t,...n},o){let r=SW(),i=t??r;return(0,RW.jsx)(al.Item,{size:i,ref:o,...n})})});var CW,ll,EW,TW=f(()=>{"use strict";CW=l(D(),1);Zw();wW();u2();f2();ll=l(T(),1),EW=(0,CW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,ll.jsx)(yW,{className:t,label:r,description:i,children:(0,ll.jsxs)(al.Root,{items:o,inputRef:c,...d,children:[(0,ll.jsx)(al.Trigger,{size:s,children:a}),(0,ll.jsx)(al.Popup,{children:(0,ll.jsx)(p2.Provider,{value:s,children:n||o?.map(p=>(0,ll.jsx)(Bm,{value:p.value,label:p.label,disabled:p.disabled,children:p.label},p.value))})})]})})})});var mGe,PW=f(()=>{"use strict";TW();f2();Bm.displayName="SelectControl.Item";mGe=Object.assign(EW,{Item:Bm})});var IW=f(()=>{"use strict"});var NW=f(()=>{"use strict";Zw();xW();vW();_W();PW();IW()});var MW=f(()=>{"use strict"});var m2,AW=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}m2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var OW,LW,Hm,DW,VW=f(()=>{"use strict";OW=l(D(),1);Me();ri();LW=l(Zc(),1);hp();AW();Hm=l(T(),1),DW=(0,OW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Hm.jsx)(Xt.Portal,{children:(0,Hm.jsx)(Xt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:ee(Ji["box-sizing"],i,m2.positioner),children:(0,Hm.jsx)(LW.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Hm.jsx)(Xt.Popup,{ref:d,className:m2.popup,...a,children:r})})})})})});var BW,FW,HW,jW=f(()=>{"use strict";BW=l(D(),1);ri();FW=l(T(),1),HW=(0,BW.forwardRef)(function({children:t,...n},o){return(0,FW.jsx)(Xt.Trigger,{ref:o,...n,children:t})})});function zW(e){return(0,UW.jsx)(Xt.Root,{...e})}var UW,WW=f(()=>{"use strict";ri();UW=l(T(),1)});function $W({children:e,...t}){return(0,GW.jsx)(Xt.Provider,{...t,children:e})}var GW,qW=f(()=>{"use strict";ri();GW=l(T(),1)});var Cc={};jt(Cc,{Popup:()=>DW,Provider:()=>$W,Root:()=>zW,Trigger:()=>HW});var YW=f(()=>{"use strict";VW();jW();WW();qW()});var cl=f(()=>{"use strict";mU();gU();NW();s2();MW();YW()});function sle(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function ale(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function lle(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function cle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function dle(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function ple(e=KW,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...KW,...t.context}}return e}function ule(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function fle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function mle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var XW,KW,ZW,JW=f(()=>{"use strict";XW=l(Te(),1);KW={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};ZW=(0,XW.combineReducers)({routes:sle,menuItems:ale,metaMenuItems:lle,dashboardWidgetTypes:cle,dashboardDefaultLayout:dle,dashboardContext:ple,nudges:ule,dashboardNotices:fle,modals:mle})});var g2={};jt(g2,{registerDashboardNotice:()=>Rle,registerMenuItem:()=>ble,registerModal:()=>Ple,registerRoute:()=>gle,registerSiteHubHelpMenuItem:()=>xle,setDashboardContext:()=>Sle,setDashboardDefaultLayout:()=>Tle,setDashboardWidgetTypes:()=>_le,setNudges:()=>kle,unregisterDashboardNotice:()=>Cle,unregisterMenuItem:()=>wle,unregisterModal:()=>Ile,unregisterRoute:()=>hle,unregisterSiteHubHelpMenuItem:()=>yle,updateDashboardNotice:()=>Ele,updateMenuItem:()=>vle});function gle(e){return{type:"REGISTER_ROUTE",route:e}}function hle(e){return{type:"UNREGISTER_ROUTE",path:e}}function ble(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function xle(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function yle(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function wle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function vle(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function _le(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Sle(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function kle(e){return{type:"SET_NUDGES",nudges:e}}function Rle(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Cle(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Ele(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Tle(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Ple(e){return{type:"REGISTER_MODAL",modal:e}}function Ile(e){return{type:"UNREGISTER_MODAL",id:e}}var QW=f(()=>{"use strict"});function e$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var t$=f(()=>{"use strict"});var h2={};jt(h2,{getCurrentNudge:()=>Vle,getDashboardContext:()=>Ole,getDashboardDefaultLayout:()=>Lle,getDashboardNotices:()=>zle,getDashboardWidgetTypes:()=>Ale,getMenuItems:()=>Mle,getMetaMenuItems:()=>Fle,getModals:()=>Ule,getNudgeByType:()=>Ble,getNudges:()=>Dle,getRoutes:()=>Nle,getSettingsRoute:()=>jle});function Nle(e){return e.routes}function Mle(e){return e.menuItems}function Ale(e){return e.dashboardWidgetTypes}function Ole(e){return e.dashboardContext}function Lle(e){return e.dashboardDefaultLayout}function Dle(e){return e.nudges}function Vle(e){return e.nudges[0]??null}function Ble(e,t){return e.nudges?.find(o=>o.type===t)??null}function jle(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function zle(e){return e.dashboardNotices}function Ule(e){return e.modals}var n$,Hle,Fle,o$=f(()=>{"use strict";n$=l(Te(),1);t$();Hle=[],Fle=(0,n$.createSelector)((e,t)=>e$(e.metaMenuItems).find(({id:r})=>r===t)?.children??Hle,e=>[e.metaMenuItems])});var Qw,Wle,$le,Le,go=f(()=>{"use strict";Qw=l(Te(),1);JW();QW();o$();Wle="spacepress-admin",$le={reducer:ZW,actions:g2,selectors:h2},Le=(0,Qw.createReduxStore)(Wle,$le);(0,Qw.register)(Le)});var av=bt((zqe,C$)=>{"use strict";C$.exports=window.wp.htmlEntities});var T$=bt((Uqe,E$)=>{"use strict";E$.exports=window.wp.keycodes});function S2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(P$);for(let o of Object.values(P$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function k2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function I$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function ea(e,t,n=4.5){let o=I$(k2(e,t)),r=I$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function N$(e){let t=S2();if(!t){e();return}let n=!1;for(let u of["primary","destructive"]){let m=t[u+"-fg"],g=t[u];((g[3]??1)<1||!ea(m,g)||!ea(m,t[u+"-hover"]))&&(e(u,u+"-foreground"),u==="destructive"&&(n=!0))}let o=n?S2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=u=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=k2(u[m],g);return!ea(u.fg,h)||!ea(u["muted-fg"],h)})),s=i(o),a=u=>r.every(m=>ea(u["muted-fg"],m)),d=r.every(u=>(u[3]??1)===1&&ea(o.fg,u)&&ea(o.ring,u,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let u=S2();d=!!u&&a(u)&&!i(u).length}let c=u=>r.every(m=>{let g=o[u+"-text"];return ea(g,m)&&ea(g,k2(o[u+"-soft"],m))}),p=!c("destructive");p&&e("destructive-text","destructive-soft"),(!d||!c("warning")||p&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var P$,M$=f(()=>{"use strict";P$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as sce,setHostThemeColorSettings as ace}from"@spacepress-admin/admin-toolkit";function ai(){return ul}function vp(e){return`${e.pathname}${e.search}${e.hash}`}function O$(e){return e==="light"||e==="dark"?e:void 0}function cce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function L$(e,t){C2=e,ace(e?sce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;R2.delete(i)&&n.style.removeProperty(i)};for(let r of A$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;cce(s)?(n.style.setProperty(i,s),R2.add(i)):o(r)}R2.size&&N$((...r)=>{for(let i of r.length?r:A$)o(i)})}function E2(){let e=new URLSearchParams;return ul&&(e.set("embed","1"),C2&&e.set("theme",C2)),e}function V$(e){if(!ul)return e;let t=new URL(e,window.location.origin);for(let[n,o]of E2())t.searchParams.set(n,o);return vp(t)}function T2(e){let t=new URL(e,window.location.origin);for(let n of lce)t.searchParams.delete(n);return vp(t)}function P2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function B$(e){ul&&(P2({type:D$?"spacepress:route":"spacepress:ready",route:e}),D$=!0)}function H$(e){ul&&P2({type:"spacepress:title",title:e})}function F$(e){ul&&P2({type:"spacepress:dirty",dirty:e})}function j$(e){ul=e.embed===!0,ul&&(document.documentElement.classList.add("is-embedded"),L$(O$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=O$(o);i&&L$(i,r)}))}var lce,A$,ul,C2,R2,D$,ta=f(()=>{"use strict";M$();lce=["embed","theme"],A$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ul=!1,R2=new Set;D$=!1});function U$(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function dce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function W$(e){let t=U$();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=dce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}z$=t}function Tc(){return z$??U$()}var z$,_p=f(()=>{"use strict"});function N2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function q$(e){try{return decodeURIComponent(e)}catch{return e}}function fce(e,t){let n=N2(q$(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function mce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Tc();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function Y$(e){return mce().some(t=>fce(e,t))}function M2(e){return e&&typeof e=="object"?e:{}}function zm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>pce||!t.startsWith("/")||t.startsWith("//")||$$.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(uce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return G$.test(n)||G$.test(o)||$$.test(o)||Y$(N2(o))?null:t}function gce(e){let t=new URLSearchParams(e),n=zm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return zm(r.searchParams.get("return"))}catch{return null}return null}function hce(){return zm(M2(window.history.state)[I2])}function lv(e,t=Sp){return t?{...M2(e),[I2]:t}:e}function bce(e=Sp){if(e)try{let t=window.history.state;if(M2(t)[I2]===e)return;window.history.replaceState(lv(t,e),"")}catch{}}function K$(e={}){if(ai()){Sp=null;return}let t=zm(e.return_path)??gce(window.location.search);if(t){Sp=t,bce(t);return}Sp=hce()}function fl(){return Sp}function A2(e,t){let n=e??"/",o=zm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=N2(q$(i.pathname));return Y$(s)?n:i.href}catch{return n}}function O2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),vp(t)):e}var I2,pce,$$,uce,G$,Sp,Um=f(()=>{"use strict";ta();_p();I2="spAdminReturnPath",pce=1024,$$=/[\\\x00-\x20\x7f]/,uce=/%(?![0-9a-fA-F]{2})/,G$=/(?:^|\/)\.\.(?:\/|$)/,Sp=null});function jce(e){return z2.add(e),()=>z2.delete(e)}function Cp(){return(0,gG.useSyncExternalStore)(jce,()=>bl)}function Nc(e){bl&&window.parent.postMessage({type:"spacepress:navigate",action:e},bl.origin)}function U2(e){bl&&window.parent.postMessage({type:"spacepress:editor",active:e},bl.origin)}function hG(e){if(!ai()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){bl={origin:n.origin,compact:o.compact};for(let r of z2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&bl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),bl=void 0}}var gG,bl,z2,gv=f(()=>{"use strict";gG=l(D(),1);ta();z2=new Set});function ede(e){return J2.add(e),()=>J2.delete(e)}function SG(){return(0,_G.useSyncExternalStore)(ede,()=>Z2)}function eT(e){Z2={...Z2,...e};for(let t of J2)t()}function kG(...e){for(let t of e)Pp.add(t)}function CG(e,t){if(!Pp.has(e)||!Pp.has(t))return!1;for(let n of Q2)n();return!0}function vv(e){return Q2.add(e),()=>{Q2.delete(e)}}function EG(e){return yv=e,()=>{yv===e&&(yv=void 0)}}function TG(){xl.clear(),Pp.clear(),ci.clear(),$m.clear(),eT({canvas:!1})}function IG(e,t){$m.get(e)?.edits!==t&&$m.delete(e)}function NG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},p)=>{c?.disabled&&a[p].remove()});for(let c of i.querySelectorAll(tde))c.remove();for(let c of nde)for(let p of i.querySelectorAll("."+c))p.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let p=o(c.getAttribute("data-block")??""),u=p&&c.querySelector(".wp-block-button__link");if(!u)continue;let m=r.createElement("a");for(let{name:g,value:h}of Array.from(u.attributes))m.setAttribute(g,h);m.setAttribute("href",p),m.append(...Array.from(u.childNodes)),u.replaceWith(m)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let p of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(p);for(let c of i.querySelectorAll("*"))for(let{name:p}of Array.from(c.attributes))(p==="contenteditable"||p==="inert"||p==="data-studio-chosen"||p==="data-studio-noted"||p==="draggable"||p==="tabindex"||p==="role"&&c.getAttribute(p)==="textbox"||p.startsWith("data-sp-edit")||p.startsWith("on"))&&c.removeAttribute(p);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),$m.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var _G,ts,Z2,J2,Pp,Q2,wv,RG,yv,tT,ci,xl,$m,PG,tde,nde,ns=f(()=>{"use strict";_G=l(D(),1),ts=(e,t)=>`${e}/${t}`,Z2={canvas:!1},J2=new Set;Pp=new Set,Q2=new Set;wv=()=>Pp.size>1,RG=e=>Pp.has(e);tT=()=>yv;ci=new Map,xl=new Map;$m=new Map,PG=e=>$m.get(e)?.html;tde="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",nde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var Ur=bt((dKe,OG)=>{"use strict";OG.exports=window.wp.editor});var DG=bt((pKe,LG)=>{"use strict";LG.exports=window.wp.mediaUtils});var VG=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as cde,viewToQuery as dde}from"@spacepress-admin/admin-toolkit";function pde(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function gde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,_v.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,ir.useState)(e),p=(0,Sv.useRegistry)(),{record:u,hasResolved:m}=(0,Lc.useEntityRecord)("root","postType",t),g=(0,Sv.useSelect)(O=>O(Lc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,w]=(0,ir.useState)();(0,ir.useEffect)(()=>{if(m&&!h){let O=u?.default_view??BG;w({...O,type:"pickerGrid",layout:{}})}},[u?.default_view,m,h]);let b=(0,ir.useMemo)(()=>h?dde(h,t):{},[t,h]),x=(0,ir.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:k}=s({postType:t}),{records:v,totalItems:R,totalPages:S,hasResolved:C}=fde("postType",t,x,{enabled:m&&!!h}),P=(0,ir.useMemo)(()=>[{id:"select",label:(0,_v.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},M=await p.resolveSelect(Lc.store).getEntityRecords("postType",t,O),E=r?M:M?.[0];E&&o(E)},supportsBulk:!!r}],[r,o,p,d,t,n]),I=(0,ir.useCallback)(O=>{m&&w(O)},[w,m]);return(0,yl.jsxs)(yl.Fragment,{children:[g&&u&&"import_handler"in u&&(0,yl.jsx)(HG.DropZone,{onFilesDrop:O=>{let _=O,M=n?.media_type;if(M){let E=Array.isArray(M)?M:M.split(",");_=O.filter(A=>E.some(N=>A.type===N||A.type.startsWith(N.replace("*",""))))}_.length>0&&typeof u.import_handler=="string"&&import(u.import_handler).then(E=>{pde(E)&&E.default(p,_)}).catch(E=>{console.error("Error loading import handler:",E)})},label:(0,_v.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,yl.jsx)(a,{data:v??[],fields:k,view:h??BG,actions:P,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!m||!C||y,paginationInfo:{totalItems:R??0,totalPages:S??0},selection:d,onChangeSelection:c,getItemId:mde,itemListLabel:i})]})}var ir,Lc,_v,HG,Sv,yl,ude,fde,mde,BG,hde,FG,jG=f(()=>{"use strict";ir=l(D(),1),Lc=l(yt(),1),_v=l(Pe(),1),HG=l(rt(),1),Sv=l(Te(),1);VG();yl=l(T(),1);ude=cde(Lc.privateApis),fde=ude.useEntityRecordsWithPermissions,mde=e=>e.id.toString(),BG={type:"pickerGrid",page:1,search:""};hde=(0,ir.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,yl.jsx)(gde,{...o,usePostFields:e,DataViewsPicker:t})}}}),FG=hde});var zG=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function rT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,kv.useState)(!1),a=(0,qG.useRegistry)(),d=(0,kv.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,rs.jsxs)(rs.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,rs.jsx)(Ip.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Gm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,rs.jsx)(Ip.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let p=c.target.files;if(p){let u=Array.from(p);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,u)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,Gm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(YG.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,rs.jsx)(Ip.Button,{icon:m5,onClick:c,children:(0,Gm.__)("Upload","spacepress-admin")})}),children:(0,rs.jsx)(WG.Suspense,{fallback:null,children:(0,rs.jsx)(FG,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(UG):UG(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,Gm.__)("Media list","spacepress-admin")})})})]})}var WG,$G,Ip,kv,GG,Gm,qG,YG,rs,bde,UG,Rv=f(()=>{"use strict";WG=l(D(),1),$G=l(Ra(),1),Ip=l(rt(),1),kv=l(Ne(),1),GG=l(DG(),1),Gm=l(Pe(),1);Ge();qG=l(Te(),1),YG=l(fo(),1);jG();zG();rs=l(T(),1),bde=e=>({...(0,GG.transformAttachment)(e),type:e.media_type}),UG=e=>bde(e);(0,$G.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>rT,10)});import{useEntityValidity as xde}from"@spacepress-admin/admin-toolkit";import{useParams as KG}from"@wordpress/route";function yde(){let e=KG({from:"/collections/$collection/$slug",shouldThrow:!1}),t=KG({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Np.useSelect)(i=>{let s=i(qm.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,Dc.jsx)(is.Suspense,{fallback:null,children:(0,Dc.jsx)(vde,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function wde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:p,collectionSpec:u,defaults:m,fromNative:g,toNative:h,useLoad:w,object:b,map:x}=r,[y]=(0,is.useState)(()=>new i),{setIsEntityValid:k}=xde(),{lockPostSaving:v,unlockPostSaving:R,lockPostAutosaving:S,unlockPostAutosaving:C}=(0,Np.useDispatch)(qm.store),P=w(()=>u(e),[e]),{base:I,edited:O,pending:_}=(0,Np.useSelect)(B=>{let H=B(iT.store);return{base:H.getEntityRecord("postType",t,n),edited:H.getEditedEntityRecord("postType",t,n),pending:H.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:M}=(0,Np.useDispatch)(iT.store),{record:E,values:A,omit:N}=(0,is.useMemo)(()=>{let B=I&&O&&{...O,meta:{...x(b(I).meta??{}),...x(b(O).meta??{})}},H=P.kind==="ready"&&B?g(P.value,B):void 0;if(!o&&P.kind==="ready"&&H){let{role:W}=p(),U=m(P.value.columns,z=>c(z.create,W)),X=g(P.value,_??{});for(let[z,G]of Object.entries(U))H[z]==null&&!(z in X)&&(H[z]=G)}let V=P.kind==="ready"?[P.value.primaryKey,P.value.title??"",P.value.content??"",P.value.slug??"","status","publishedAt"]:[];return{record:B,values:H,omit:V}},[P,I,O,_,o,c,p,m,g,x,b]),L=a(P.kind==="ready"&&A?{fields:P.value.columns,values:A,objects:y,omit:N,editing:o}:void 0),j=L.valid;return(0,is.useEffect)(()=>{let B=`spacepress-fields:${e}/${n}`;return k(j),j||(v(B),S(B)),()=>{R(B),C(B),k(!0)}},[j,e,n,k,v,R,S,C]),E?(0,Dc.jsx)(qm.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:P.kind!=="ready"?(0,Dc.jsx)(d,{state:P}):(0,Dc.jsx)(s,{fields:P.value.columns,editing:o,values:A??{},objects:y,jsonDrafts:L,omit:N,onChange:(B,H)=>{let V=h(P.value,{[B]:H});M("postType",t,n,{...V,...V.meta?{meta:{...x(b(_??{}).meta??{}),...b(V.meta??{})}}:{}})}})}):null}var is,XG,qm,Np,iT,Dc,vde,ZG=f(()=>{"use strict";is=l(D(),1),XG=l(qE(),1),qm=l(Ur(),1),Np=l(Te(),1),iT=l(yt(),1),Dc=l(T(),1);vde=(0,is.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,Dc.jsx)(wde,{...n,collection:o,schemaMod:e})}}});(0,XG.registerPlugin)("spacepress-admin-content-fields",{render:yde})});import{unlock as _de}from"@spacepress-admin/admin-toolkit";var JG,QG=f(()=>{"use strict";JG=l(Ra(),1);(0,JG.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=_de(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as tq}from"@spacepress-admin/admin-toolkit";function iq({postId:e,current:t}){let n=(0,Mp.useSelect)(r=>{let i=r(Cv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=tq((0,Mp.useDispatch)(Cv.store));return(0,ho.jsx)(No.DropdownMenu,{icon:KR,label:(0,Cn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,ho.jsx)(No.MenuGroup,{label:(0,Cn.sprintf)((0,Cn.__)("Current build %s","spacepress-admin"),t),children:(0,ho.jsx)(lq,{path:Sde(e),infoOf:rq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function sq(){return(0,Mp.useSelect)(t=>{let{getCurrentRevision:n}=tq(t(Cv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,ho.jsx)(No.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Cn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function aq({id:e,name:t}){let{createInfoNotice:n}=(0,Mp.useDispatch)(oq.store),o=i=>!eq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(eq(i))),n((0,Cn.sprintf)((0,Cn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,ho.jsx)(No.DropdownMenu,{icon:RR,label:(0,Cn.sprintf)((0,Cn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,ho.jsx)(No.MenuGroup,{label:(0,Cn.__)("Bring back text from","spacepress-admin"),children:(0,ho.jsx)(lq,{path:kde(e),isDisabled:o,infoOf:s=>s.textGone?(0,Cn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Cn.__)("Made for earlier code","spacepress-admin"):s.versionId?rq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function lq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,Ym.useState)(null),[s,a]=(0,Ym.useState)(!1);return(0,Ym.useEffect)(()=>{let d=new AbortController;return(0,nq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,ho.jsx)(No.MenuItem,{disabled:!0,children:(0,Cn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,ho.jsx)(ho.Fragment,{children:r.map(d=>(0,ho.jsx)(No.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,ho.jsx)(No.MenuItem,{disabled:!0,children:(0,Cn.__)("No saved revisions yet.","spacepress-admin")}):(0,ho.jsx)(No.Spinner,{})}var Ym,nq,No,Mp,Cv,Cn,oq,ho,rq,Sde,kde,eq,Ev=f(()=>{"use strict";Ym=l(D(),1),nq=l(oo(),1),No=l(rt(),1),Mp=l(Te(),1),Cv=l(Ur(),1),Cn=l(Pe(),1);Ge();oq=l(fo(),1),ho=l(T(),1),rq=({versionId:e})=>e?(0,Cn.sprintf)((0,Cn.__)("Build %s","spacepress-admin"),e):(0,Cn.__)("Build unknown","spacepress-admin"),Sde=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",kde=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",eq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var oa=f(()=>{"use strict"});var Cde,AKe,wl=f(()=>{"use strict";oa();Cde=new Map([["published","publish"],["scheduled","future"]]),AKe=new Map([...Cde].map(([e,t])=>[t,e]))});var pq,Ede,vl=f(()=>{"use strict";pq=l(T(),1),Ede=l(D(),1)});var uq,Ap,BKe,Vc=f(()=>{"use strict";uq=l(T(),1),Ap=l(D(),1);wl();vl();BKe=(0,Ap.createContext)(null)});function yn(e,t="default",n){return{...Tde[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Tde,di=f(()=>{"use strict";Tde={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var fq,mq,zKe,lT=f(()=>{"use strict";fq=l(T(),1),mq=l(D(),1);di();zKe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var dT,ra,JKe,pT=f(()=>{"use strict";dT=l(T(),1),ra=l(D(),1);di();wl();oa();Vc();lT();vl();JKe=(0,ra.createContext)(null)});function uT(e,t){return t?t.kind==="text"?ia(e).trim()?[ia(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>uT(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>uT(e[n],o)):[]:[]}function Iv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>uT(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Ade({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=u=>{let m=a.slice();u(m),r(e,m)},p=(u,m)=>c(g=>g.splice(m,0,...g.splice(u,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((u,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,w=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Lr,label:`Move ${h} up`,disabled:m===0,onClick:()=>p(m,m-1)}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Ui,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>p(m,m+1)}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Us,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(u)))}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:mc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ee.jsx)(fT,{...o,path:g,field:{...d,label:d.label||h},value:u,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(Xn,{...yn("secondary","compact"),onClick:()=>c(u=>u.push(i(d))),children:[(0,Ee.jsx)(Xn.Icon,{icon:pc})," Add"]})]})}function fT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,p={label:c,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(Ade,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([u,m])=>(0,Ee.jsx)(fT,{...i,path:`${e}.${u}`,field:{...m,label:m.label||u},value:n?.[u],required:t.required?.includes(u)},u))});case"boolean":return(0,Ee.jsx)($E,{label:c,checked:!!n,onCheckedChange:u=>s(e,u)});case"choice":{let u=(t.options??[]).map(h=>({label:h,value:h})),m=o?u:[{label:"Not set",value:null},...u],g=ia(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(_z,{...p,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:ia(n),label:c,onSelect:u=>s(e,u)}),(0,Ee.jsx)(Tm,{...p,label:`${c} address`,value:ia(n),onValueChange:u=>s(e,u)})]});case"number":return(0,Ee.jsx)(Tm,{...p,type:"number",value:ia(n),onValueChange:u=>s(e,u===""?void 0:Number(u))});case"url":return(0,Ee.jsx)(Tm,{...p,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ia(n),onValueChange:u=>s(e,u)});default:return(0,Ee.jsx)(GE,{...p,rows:1,value:ia(n),onValueChange:u=>s(e,u),onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&u.preventDefault()}})}}function Ode({keys:e,label:t,values:n,onChange:o,activePath:r}){let i=(0,bo.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(ii,{role:"group","aria-labelledby":i,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,a)=>(0,Ee.jsx)("textarea",{rows:1,value:ia(n[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${a+1} of ${e.length}`,onChange:d=>o(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function Lde({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)(Ode,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(fT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function Dde(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function Vde({shared:e,actions:t,children:n}){let o=(0,bo.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(pt,{icon:fw,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function Nv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onReveal:a,createItem:d,renderMedia:c,renderShared:p}){let u=(0,bo.useMemo)(()=>{let I=(t??[]).map(M=>M.map(E=>E.filter(A=>e[A])).filter(E=>E.length)).filter(M=>M.length),O=new Set(I.flat(2)),_=Object.keys(e).filter(M=>!O.has(M)).map(M=>[M]);return _.length?[...I,_]:I},[e,t]),[m,g]=(0,bo.useState)(null),[h,w]=(0,bo.useState)(""),b=(0,bo.useRef)(null),x=(0,bo.useRef)(null),y=u.length<2,k=y?0:m;(0,bo.useEffect)(()=>{i?.path===null&&g(null);let I=i?.path;if(!I)return;let O=u.findIndex(_=>_.flat().includes(Mde(I)));O>=0&&g(O)},[i,u]),(0,bo.useEffect)(()=>{i&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,k]),(0,bo.useEffect)(()=>{x.current&&(b.current?.querySelector(x.current)?.focus(),x.current=null)},[k]);let v=r?.map(I=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",I," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},I));if(!u.length)return v?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:v}):null;let R={onChange:s,createItem:d,renderMedia:c,activePath:i?.path??void 0},S=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function C(I){g(I),a?.(u[I].flat())}if(k===null||!u[k]){let I=h.trim().toLowerCase(),O=u.map((_,M)=>({index:M,shared:_.flat().every(E=>e[E]?.shared)&&_.flat().some(E=>!e[E].shared.alone),...Iv(_,e,o,M)})).filter(_=>_.search.includes(I));return(0,Ee.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,S,u.length>8&&(0,Ee.jsx)(Vw,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:w}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(_=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":_.index,onClick:()=>{x.current="h2",C(_.index)},children:[(0,Ee.jsx)("span",{children:_.title}),_.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(pt,{icon:fw,size:20})}),_.summary&&(0,Ee.jsx)("small",{children:_.summary})]})},_.index))}),!O.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let P=u[k];return(0,Ee.jsxs)("div",{ref:b,className:"sp-ui-content",children:[v,S,!y&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:dc,label:"All sections",onClick:()=>{x.current=`[data-section="${k}"]`,g(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:Iv(P,e,o,k).title}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Lr,label:"Previous section",disabled:k===0,onClick:()=>C(k-1)}),(0,Ee.jsx)(at,{...yn("ghost","compact"),icon:Ui,label:"Next section",disabled:k===u.length-1,onClick:()=>C(k+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:Dde(P,e).map(I=>{let O=I.lines.map(_=>(0,Ee.jsx)(Lde,{...R,keys:_,fields:e,values:o,required:n},_[0]));return I.shared?(0,Ee.jsx)(Vde,{shared:I.shared,actions:p?.(I.shared),children:O},I.lines[0][0]):O})},k)]})}var Ee,bo,Mde,ia,hq=f(()=>{"use strict";Ee=l(T(),1);Gt();Ge();bo=l(D(),1);di();Mde=e=>e.split(".")[0],ia=e=>typeof e=="string"||typeof e=="number"?String(e):""});var mT,Zm,Mv=f(()=>{"use strict";mT=l(T(),1),Zm=l(D(),1);di();wl();oa();lT();pT();Vc();vl()});var gT=f(()=>{"use strict";oa()});var hT,Jm,PXe,yq=f(()=>{"use strict";hT=l(T(),1),Jm=l(D(),1);di();gT();wl();oa();Vc();vl();PXe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var bT,qde,xT=f(()=>{"use strict";bT=l(T(),1),qde=l(D(),1);wl();oa();Mv();di();gT();Vc();vl()});var yT,Av,wq=f(()=>{"use strict";yT=l(T(),1),Av=l(D(),1);di();wl();oa();Mv();xT();Vc();vl()});var vq,_q=f(()=>{"use strict";vq=l(T(),1);di();vl()});var Sq,kq=f(()=>{"use strict";Sq=l(T(),1);di()});var wT=f(()=>{"use strict";oa();wl();Vc();di();pT();hq();Mv();yq();wq();xT();_q();kq()});var rn=bt((xZe,Rq)=>{"use strict";Rq.exports=window.wp.blockEditor});var Ov,Yde,vT,Vn,ss=f(()=>{"use strict";Ov=l(D(),1),Yde={on:!1,available:!1,body:null,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},vT=(0,Ov.createContext)(Yde),Vn=()=>(0,Ov.useContext)(vT)});function Bv(e,t,n){if(!t.url)return t.alt||n.alt;if(sa(t.url)===sa(n.url))return t.alt;let o=Iq.get(sa(t.url));return t.alt&&t.alt===o?n.alt:(Lv(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Nq({at:e,url:t,alt:n,describe:o}){let r=(0,pi.useSyncExternalStore)(s=>(ST.add(s),()=>ST.delete(s)),()=>_T.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,ht.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,Qt.__)("Description of the new picture","spacepress-admin"),children:[(0,ht.jsx)("p",{role:"status",children:n?(0,Qt.sprintf)((0,Qt.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,Qt.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,ht.jsxs)("div",{children:[i&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Lv(e),o(i)},children:(0,Qt.sprintf)((0,Qt.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Lv(e),o("")},children:(0,Qt.__)("Clear it","spacepress-admin")}),(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Lv(e),children:n?(0,Qt.__)("Keep it","spacepress-admin"):(0,Qt.__)("Leave it empty","spacepress-admin")})]})]})}function Cq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Xde(e){let[t,n]=(0,pi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Cq(r.contentDocument,window.location.origin))),[o]=(0,pi.useState)(e);return(0,pi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Kde).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Cq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Hv({value:e,of:t,choose:n,back:o}){let r=Xde(Vn().links),[i,s]=(0,pi.useState)(!1),{createErrorNotice:a}=(0,Vv.useDispatch)(Pq.store),{library:d,upload:c}=(0,Vv.useSelect)(g=>({library:g(Eq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Tq.store).getSettings().mediaUpload}),[]);(0,pi.useEffect)(()=>{for(let g of d??[])Iq.set(sa(g.source_url),g.alt_text??"")},[d]);let p=(0,pi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(sa(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[sa(h.url),g.get(sa(h.url))??h]),...g]).values())},[r,d]),u=e&&sa(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,Qt.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,ht.jsxs)("div",{className:"studio-pictures",children:[(0,ht.jsxs)("header",{children:[(0,ht.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,Qt.__)("Back","spacepress-admin"),onClick:o,children:(0,ht.jsx)(Dv.Icon,{icon:Wi,size:18})}),(0,ht.jsx)("h2",{children:(0,Qt.__)("Pictures","spacepress-admin")}),c&&(0,ht.jsx)(Dv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,Qt.__)("Uploading","spacepress-admin"):(0,Qt.__)("Upload","spacepress-admin")})]}),t&&(0,ht.jsx)(Nq,{...t,url:e}),(0,ht.jsx)("ul",{children:p.map(({thumb:g,...h})=>(0,ht.jsx)("li",{children:(0,ht.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":sa(h.url)===u,onClick:()=>n(h),children:(0,ht.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!p.length&&d!==null&&(0,ht.jsx)("p",{className:"studio-hint",children:(0,Qt.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function Qm({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,ht.jsxs)(ht.Fragment,{children:[t&&(0,ht.jsx)("div",{className:"studio-picture",children:(0,ht.jsx)("img",{src:t,alt:""})}),(0,ht.jsxs)("div",{className:"studio-pair",children:[(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,Qt.__)("Replace","spacepress-admin"):(0,Qt.__)("Choose picture","spacepress-admin")}),t&&r&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,Qt.__)("Remove","spacepress-admin")})]}),e&&i&&(0,ht.jsx)(Nq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,ht.jsxs)("label",{className:"studio-row",children:[(0,ht.jsx)("span",{children:(0,Qt.__)("Describe","spacepress-admin")}),(0,ht.jsx)("input",{type:"text",value:n??"",placeholder:(0,Qt.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var pi,Dv,Eq,Vv,Tq,Qt,Pq,ht,_T,ST,Lv,Iq,sa,Kde,kT=f(()=>{"use strict";pi=l(D(),1),Dv=l(rt(),1),Eq=l(yt(),1),Vv=l(Te(),1),Tq=l(rn(),1),Qt=l(Pe(),1);Ge();Pq=l(fo(),1);ss();ht=l(T(),1),_T=new Map,ST=new Set,Lv=(e,t)=>{t?_T.set(e,t):_T.delete(e);for(let n of ST)n()},Iq=new Map,sa=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Kde=12});function Op({label:e,className:t,children:n}){return(0,Mo.jsx)("div",{role:"group","aria-label":e,className:ee("studio-pill",t),children:n})}function aa({label:e,value:t,options:n,onChange:o,className:r}){return(0,Mo.jsx)("div",{role:"group","aria-label":e,className:ee("studio-segments",r),children:n.map(i=>(0,Mo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Mq,Fv,Mo,Aq,Oq,Lq,gt,as=f(()=>{"use strict";Mq=l(D(),1);Me();Fv=l(rt(),1),Mo=l(T(),1),Aq=(0,Mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Mo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Oq=(0,Mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Mo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),Lq=(0,Mo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Mo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,Mq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Mo.jsx)(Fv.Tooltip,{text:n,delay:500,children:(0,Mo.jsxs)("button",{ref:d,type:"button",...a,className:ee("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Mo.jsx)(Fv.Icon,{icon:t,size:o}),s]})})})});function Dq({fields:e,values:t,sections:n},o){let r=window.spInline?.alt?.(e,o);if(r)return r;let i=n?.flat().find(c=>c.includes(o))?.filter(c=>e[c]?.kind==="text"&&/ alt$/i.test(e[c].label??""))??[];if(i.length===1)return i[0];let s=o.split(".").slice(0,-1).join("."),a=s?RT(e,s)?.fields:e,d=Object.entries(a??{}).filter(([c,p])=>p.kind==="text"&&/^(alt|description|describe)$/i.test(c)&&typeof Bc(t,[s,c].filter(Boolean).join("."))!="object");return d.length===1?[s,d[0][0]].filter(Boolean).join("."):null}function Vq({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,xo.__)("On","spacepress-admin"),a=(0,xo.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(u=>({value:u,label:u})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),p=u=>o(t.kind==="boolean"?!!u:u);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:r}),(0,qe.jsx)("div",{children:d.length<=3?(0,qe.jsx)(aa,{label:r,value:c,onChange:p,options:d.map(u=>({...u,content:u.label}))}):(0,qe.jsx)("select",{"aria-label":r,value:c,onChange:u=>p(u.target.value),children:d.map(u=>(0,qe.jsx)("option",{value:u.value,children:u.label},u.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,qe.jsxs)("label",{className:"studio-row is-tall",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,qe.jsxs)("label",{className:"studio-row",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?Number(s.target.value)||0:s.target.value)})]})}function Zde({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,qe.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,qe.jsxs)("header",{children:[(0,qe.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,qe.jsxs)("details",{children:[(0,qe.jsx)("summary",{children:n}),(0,qe.jsx)("ul",{children:o.map(r=>(0,qe.jsx)("li",{children:r},r))})]}):(0,qe.jsx)("p",{children:n})]})}function Jde({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(p=>/^\d+$/.test(p));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),s=Bc(t.values,r);if(!Array.isArray(s)||!(i in s))return null;let a=RT(t.fields,r)?.minItems??0,d=p=>{let u=s.slice();p(u),t.onChange(r,u)},c=p=>d(u=>u.splice(p,0,...u.splice(i,1)));return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:(0,xo.sprintf)((0,xo.__)("Item %1$d of %2$d","spacepress-admin"),i+1,s.length)}),(0,qe.jsxs)("div",{role:"group","aria-label":(0,xo.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,qe.jsx)(gt,{icon:Lr,label:(0,xo.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(i-1)}),(0,qe.jsx)(gt,{icon:Ui,label:(0,xo.__)("Move item down","spacepress-admin"),disabled:i===s.length-1,onClick:()=>c(i+1)}),(0,qe.jsx)(gt,{icon:Us,label:(0,xo.__)("Duplicate item","spacepress-admin"),onClick:()=>d(p=>p.splice(i+1,0,structuredClone(p[i])))}),(0,qe.jsx)(gt,{icon:mc,label:(0,xo.__)("Remove item","spacepress-admin"),disabled:s.length<=a,onClick:()=>d(p=>p.splice(i,1))})]})]})}function Hq(e){let{body:t,active:n,fields:o,values:r,onChange:i,...s}=e,{setField:a,whole:d,setWhole:c}=Vn(),p=(0,Bq.useRegistry)(),u=d==="all"?null:n,[m,g]=(0,la.useState)(null),[h,w]=(0,la.useState)(!1),b=(0,la.useRef)(n);(0,la.useEffect)(()=>{b.current!==n&&(g(null),w(!1),c(null)),b.current=n},[n,c]);let x=u?.path??null,y=x?RT(o,x):void 0,k=y&&y.kind!=="list"&&y.kind!=="object"?y:void 0,v=k&&d!=="section"?k.label??null:null,R=(e.sections?.length??0)>1?e.sections.findIndex(L=>L.flat().includes(x?.split(".")[0]??"")):-1,S=R<0?void 0:Iv(e.sections[R],o,r,R).title;(0,la.useEffect)(()=>(a(v===null?null:{label:v,section:S}),()=>a(null)),[a,v,S]),(0,la.useEffect)(()=>{if(!x||!t)return;let L=CSS.escape(x),j=()=>{let H=t.querySelector(`[data-sp-edit-media="${L}"], [data-sp-edit="${L}"], [data-sp-edit-url="${L}"]`);H&&!H.hasAttribute("data-studio-chosen")&&H.setAttribute("data-studio-chosen","")};j();let B=new MutationObserver(j);return B.observe(t,{childList:!0,subtree:!0}),()=>{B.disconnect();for(let H of t.querySelectorAll("[data-studio-chosen]"))H.removeAttribute("data-studio-chosen")}},[x,t]);let C=L=>window.location.search+L,P=L=>String(Bc(r,L)??""),I=m&&Dq(e,m.path);if(m)return(0,qe.jsx)(Hv,{value:P(m.path)||m.value,back:()=>g(null),of:I?{at:C(m.path),alt:P(I),describe:L=>i(I,L)}:void 0,choose:({url:L,alt:j})=>{let B=I&&Bv(C(m.path),{url:P(m.path),alt:P(I)},{url:L,alt:j});if(!I||B===P(I))return m.choose(L);let H=m.path.split(".").slice(0,-1).join("."),V=W=>W.split(".").at(-1);if(H)return i(H,{...Bc(r,H),[V(m.path)]:L,[V(I)]:B});p.batch(()=>{i(m.path,L),i(I,B)})}});let O=(L,j,B)=>g({path:B,choose:j,value:L}),_=(0,qe.jsx)(Nv,{...s,active:u,fields:o,values:r,onChange:i,renderMedia:({value:L,label:j,onSelect:B})=>(0,qe.jsx)(Qm,{url:L||void 0,replace:()=>O(L,B,j)})}),M=Object.entries(o).filter(([L,j])=>(j.kind==="choice"||j.kind==="boolean")&&L!==x),E=Object.keys(o).length-(k?1:M.length);if(d==="section"&&k||!k&&(u?.path===null||(e.sections?.length??0)>1))return _;let A=x&&k?.kind==="media"?Dq(e,x):null,N=x&&k?.kind==="media"?String(Bc(r,x)??""):"";return(0,qe.jsxs)(qe.Fragment,{children:[e.held?.length?(0,qe.jsx)("p",{className:"studio-hint",children:(0,xo.sprintf)((0,xo.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,x&&k&&(k.kind==="media"?(0,qe.jsx)(Qm,{at:C(x),url:N||void 0,alt:A?String(Bc(r,A)??""):void 0,replace:()=>O(N,L=>i(x,L),x),remove:()=>i(x,""),describe:A?L=>i(A,L):void 0}):(0,qe.jsx)(Vq,{path:x,field:k,value:Bc(r,x),change:L=>i(x,L)})),x&&(0,qe.jsx)(Jde,{path:x,props:e}),k?.shared&&!k.shared.alone&&(0,qe.jsx)(Zde,{shared:k.shared,children:e.renderShared?.(k.shared)}),!k&&M.map(([L,j])=>(0,qe.jsx)(Vq,{path:L,field:j,value:r[L],change:B=>i(L,B)},L)),E>0&&(0,qe.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":h,onClick:()=>w(!h),children:h?(0,xo.__)("Hide other fields","spacepress-admin"):(0,xo.__)("All fields of this section","spacepress-admin")}),h&&_]})}var la,Bq,xo,qe,Bc,RT,Fq=f(()=>{"use strict";la=l(D(),1);wT();Bq=l(Te(),1),xo=l(Pe(),1);Ge();ss();kT();as();qe=l(T(),1),Bc=(e,t)=>t.split(".").reduce((n,o)=>n?.[o],e),RT=(e,t)=>t.split(".").reduce((n,o)=>n?.kind==="list"?n.item:n?.fields?.[o],{kind:"object",fields:e})});function tpe(e){let{on:t,body:n}=Vn(),o={...e,renderMedia:Qde,renderShared:epe};return t?(0,sr.jsx)(Hq,{...o,body:n}):(0,sr.jsx)(Nv,{...o})}var zv,CT,jv,jq,zq,sr,Qde,epe,Uq=f(()=>{"use strict";wT();zv=l(rn(),1),CT=l(Ra(),1),jv=l(Pe(),1),jq=l(Te(),1),zq=l(Ur(),1);Gt();Ev();Fq();ss();sr=l(T(),1),Qde=({value:e,onSelect:t})=>(0,sr.jsxs)(sr.Fragment,{children:[e&&(0,sr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,sr.jsx)(zv.MediaUploadCheck,{children:(0,sr.jsx)(zv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,sr.jsx)(Xn,{...yn("secondary","compact"),onClick:n,children:e?(0,jv.__)("Replace image","spacepress-admin"):(0,jv.__)("Choose image","spacepress-admin")})})})]}),epe=({id:e,name:t})=>e?(0,sr.jsx)(aq,{id:e,name:t},e):null;(0,CT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,jq.select)(zq.store).getCurrentPostType()==="sp_tsx_page"?(0,jv.__)("Content","spacepress-admin"):e);(0,CT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,sr.jsx)(tpe,{...t}))});function Wq(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function npe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),Wq(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),Wq(r,i),o.append(i)}return o}function Uv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function Yq(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return npe(e,n);if(!qq.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=Uv(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=Yq(e,a);d&&r.append(d)}return r}function Kq(e){return Array.from(e.attributes).filter(({name:t})=>ope.test(t))}function $q(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:p}of Kq(d))c==="class"?d.classList.forEach(u=>o.add(u)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,p);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function ET(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function Gq(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function TT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function rpe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function ipe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,p){for(let u of Array.from(c.childNodes))if(u===r[0])p.append(s);else if(a.has(u)){let m=u,g=e.createElement(qq.has(m.localName)?m.localName:"div");for(let{name:h,value:w}of Kq(m))g.setAttribute(h,w);p.append(g),d(m,g)}else if(!n){let m=Yq(e,u);m&&p.append(m)}}return d(o.content,i),{root:i,page:s}}function spe(e,t,n,o){let r=e.ownerDocument,i=ipe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),p=c.length===1?c[0]:null,u=r.createElement("div");u.hidden=!0,p?p.replaceWith(u):a.before(u),d.push(u);let m=ET(u,s),g=ET(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let R=v.dataset.spImageField;if(!R||!Object.hasOwn(o.fields,R))continue;let S=r.createElement("span");S.style.display="contents",v.replaceWith(S),h.push({target:S,field:R,kind:o.fields[R],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(S)}let w=new Set([s]);for(let v of d){w.add(v);for(let R of ET(v,s))w.add(R)}for(let v of w)if(!d.includes(v))for(let R of Array.from(v.children))w.has(R)||R.setAttribute("inert",""),R!==a&&R.setAttribute(R.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=rpe(e,b);function y(v,R,S){return Gq(e,v,C=>{let P=r.createComment("");C.before(P),b.set(C,P),R===a?TT(C,a,null):TT(C,R.parentNode,R);let I=$q(C,S.slice(-1));return()=>{I(),b.delete(C),e.contains(C)&&TT(C,e,P),P.remove()}})}let k=[y(".is-root-container",a,g),y(".editor-visual-editor__post-title-wrapper",u,m)];return p&&k.push(Gq(e,".editor-visual-editor__post-title-wrapper > h1",v=>$q(v,[p],!1))),o&&o.mount(h),()=>{k.forEach(v=>v()),x(),s.remove()}}function lpe(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function dpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(cpe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Wv(e,t,n,o=!1,r){let i=PT(e,n);return i?.render(t,o,r),i?.dispose}function PT(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(x,y=!1,k){i=()=>{o?.();let v=x?spe(e,x,y,k):void 0,R=lpe(n);o=()=>{R(),v?.()}},d()}let a=!1;function d(){r||a||(i?.(),i=void 0)}function c(){r--,d()}function p(x){a=x.type==="compositionstart",a||setTimeout(d)}n.addEventListener("compositionstart",p),n.addEventListener("compositionend",p);let u=n.createElement("style");u.textContent=ape+`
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
	`,t.length>0&&(u.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(u);let m,g=t.map(x=>{let y=n.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=dpe(n),c()},y.onerror=c,n.head.append(y),y}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",p),n.removeEventListener("compositionend",p),i=void 0,o?.(),u.remove(),m?.(),h&&e.classList.remove("spacepress-app");for(let x of g)x.onload=x.onerror=null,x.remove()}function b(x,y){return x===e&&y.length===t.length&&y.every((k,v)=>k===t[v])}return{matches:b,render:s,dispose:w}}function $v(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var qq,ope,ape,cpe,Gv=f(()=>{"use strict";qq=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));ope=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;ape=`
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
`;cpe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function NT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function eg(e){return NT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function ppe(e){return NT(e)?eg({...eg(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function Zq({postType:e,postId:t,slot:n,interact:o}){let r=(0,Xv.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:p,writable:u,loaded:m}=(0,Xv.useSelect)(b=>{let x=b(qv.store),y=x.getEntityRecord("postType",e,t),k=x.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&NT(y.meta)?y.meta:void 0,R=k&&Object.hasOwn(k,i)?k[i]:v?.[i],S=s==="media"&&typeof R=="number"&&R>0?x.getEntityRecord("postType","attachment",R):null;return{loaded:!!v,value:R,attachment:S,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?ppe(p):eg(c):eg(d),h=Uv(g.src),w=h&&(0,Kv.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!u||o?(0,IT.createPortal)(w,a):(0,Kv.jsx)(rT,{allowedTypes:["image"],render:({open:b})=>(0,IT.createPortal)((0,Kv.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,Yv.__)("Replace image","spacepress-admin"):(0,Yv.__)("Add image","spacepress-admin"),children:w||(0,Yv.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!Uv(x.url))return;let y=r.select(Xq.store),k=r.select(qv.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||k.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=k.getEntityRecordEdits("postType",e,t)?.meta,{width:R,height:S}=eg(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof R=="number"&&{width:R},...typeof S=="number"&&{height:S}};r.dispatch(qv.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var IT,Xv,qv,Xq,Yv,Kv,Jq=f(()=>{"use strict";IT=l(Ne(),1),Xv=l(Te(),1),qv=l(yt(),1),Xq=l(Ur(),1),Yv=l(Pe(),1);Rv();Gv();Kv=l(T(),1)});import{speak as eY}from"@wordpress/a11y";function MT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function tg(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!MT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function upe({target:e,source:t,position:n,finish:o}){let r=(0,Wr.useSelect)(ls.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Wr.useDispatch)(ls.store),{setIsInserterOpened:c}=(0,Wr.useDispatch)(Zv.store),p=(0,Wr.useSelect)(w=>tg(w(ls.store),e,t,n),[e,t,n]);if(!p)return null;function u(){let w=tg(r,e,t,n);w&&(o(),t?(a([t],r.getBlockRootClientId(t),w.root,w.index),d(t),eY((0,En.__)("Block moved.","spacepress-admin"))):c({rootClientId:w.root,insertionIndex:w.index}))}let m=()=>void s(p.root,p.marker),g=()=>void i(),h={before:t?(0,En.__)("Move before","spacepress-admin"):(0,En.__)("Insert before","spacepress-admin"),inside:t?(0,En.__)("Move inside","spacepress-admin"):(0,En.__)("Insert inside","spacepress-admin"),after:t?(0,En.__)("Move after","spacepress-admin"):(0,En.__)("Insert after","spacepress-admin")};return(0,Bn.jsx)(ui.MenuItem,{icon:{before:Lr,inside:mC,after:Ui}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:u,children:h[n]})}function Qq({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Wr.useDispatch)(ls.store),i=(0,Wr.useSelect)(d=>d(ls.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Lp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Bn.jsxs)(ui.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,En.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Bn.jsx)(ls.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function tY(){let[e,t]=(0,Lp.useState)(null),[n,o]=(0,Lp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Wr.useDispatch)(ls.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Wr.useDispatch)(Zv.store),d=(0,Wr.useSelect)(x=>x(Zv.store).isInserterOpened(),[]),{target:c,parent:p,children:u,canMove:m,validSource:g}=(0,Wr.useSelect)(x=>{let y=x(ls.store),k=y.getSelectedBlockClientId(),v=S=>y.getBlockEditingMode(S)!=="disabled",R=k&&v(k)?k:null;return{target:R,parent:R&&y.getBlockParents(R,!0).find(v),children:R&&n&&!y.areInnerBlocksControlled(R)?y.getBlockOrder(R):null,canMove:n&&R&&MT(y,R),validSource:!e||MT(y,e)}},[e,n]);(0,Lp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function w(){t(null),h()}function b(x){h(),r(x)}return(0,Bn.jsx)(ui.DropdownMenu,{label:e?(0,En.__)("Place block","spacepress-admin"):(0,En.__)("Block placement","spacepress-admin"),text:e?(0,En.__)("Place","spacepress-admin"):void 0,icon:Wy,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Bn.jsxs)(Bn.Fragment,{children:[c&&c!==e&&(0,Bn.jsxs)(ui.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Bn.jsx)(upe,{target:c,source:e,position:x,finish:w},x)),!e&&m&&(0,Bn.jsx)(ui.MenuItem,{icon:Wy,info:(0,En.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),eY((0,En.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,En.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Bn.jsx)(ui.MenuItem,{onClick:()=>{w(),r(e)},children:(0,En.__)("Cancel move","spacepress-admin")}),(0,Bn.jsxs)(ui.MenuGroup,{label:(0,En.__)("Select","spacepress-admin"),children:[p&&(0,Bn.jsx)(Qq,{id:p,choose:b}),u?.map((x,y)=>(0,Bn.jsx)(Qq,{id:x,index:y,choose:b},x)),(0,Bn.jsx)(ui.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,En.__)("Open List View","spacepress-admin")})]})]})})}var Lp,ls,ui,Wr,Zv,En,Bn,AT=f(()=>{"use strict";Lp=l(D(),1),ls=l(rn(),1),ui=l(rt(),1),Wr=l(Te(),1),Zv=l(Ur(),1),En=l(Pe(),1);Ge();Bn=l(T(),1)});var fi=bt((UZe,nY)=>{"use strict";nY.exports=window.wp.blocks});function fpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function oY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Dp.useState)(null),[s,a]=(0,Dp.useState)(null),d=(0,Vp.useSelect)(Jv.store),{selectBlock:c,duplicateBlocks:p,mergeBlocks:u}=(0,Vp.useDispatch)(Jv.store),{setIsListViewOpened:m}=(0,Vp.useDispatch)(OT.store),{order:g,current:h,multiple:w,canDuplicate:b,listOpen:x}=(0,Vp.useSelect)(v=>{let R=v(Jv.store),S=R.getBlockOrder(),C=R.getSelectedBlockClientId(),I=[C&&R.getBlockHierarchyRootClientId(C),s,S[n??0],S[0]].find(_=>_!=null&&S.includes(_)),O=I&&R.getBlockName(I);return{order:S,current:I,multiple:R.hasMultiSelection(),canDuplicate:O&&R.getBlockEditingMode(I)==="default"&&(0,Qv.hasBlockSupport)(O,"multiple",!0)&&R.canInsertBlockType(O,""),listOpen:v(OT.store).isListViewOpened()}},[s,n]),y=(r??t)&&!w;if((0,Dp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Dp.useLayoutEffect)(()=>{if(!y||!h)return;let v=e.ownerDocument,R=v.createElement("style"),S='[data-block="'+CSS.escape(h)+'"]';R.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${S}) > [data-block]:not(${S}) { display: none !important }
			.is-root-container > ${S} { margin-block: 0 !important }
		`,t&&(R.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${S} ),
				.is-root-container:has(> ${S}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${S} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${S}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${S} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(R),e.dataset.spFocus=t?"deck":"section";let C=P=>{if(P.defaultPrevented||P.isComposing||P.key!=="Backspace"&&P.key!=="Delete")return;let I=P.key==="Backspace",O=I?-1:1;if(!d.getAdjacentBlockClientId(h,O))return;let _=fpe(v,I);if(!_||_!==h&&d.getBlockRootClientId(_)!==h)return;let M=_!==h&&d.getAdjacentBlockClientId(_,O);if(M&&I)return;P.preventDefault();let E=d.getBlockName(_);M&&E&&d.canRemoveBlock(_)&&d.canRemoveBlock(M)&&(0,Qv.getBlockType)(E)?.merge&&u(_,M)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),R.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+S)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,u]),!h||g.length<2&&!y&&!t)return null;let k=g.indexOf(h);return(0,$r.jsxs)("div",{className:"spacepress-section-focus",children:[(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:pC,label:t?(0,cs.__)("Focus slide","spacepress-admin"):(0,cs.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,$r.jsxs)($r.Fragment,{children:[(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:dc,label:t?(0,cs.__)("Previous slide","spacepress-admin"):(0,cs.__)("Previous section","spacepress-admin"),disabled:k===0,onClick:()=>void c(g[k-1],null)}),(0,$r.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,cs.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,$r.jsxs)("span",{"aria-live":"polite",children:[k+1," / ",g.length]})}),(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:Nf,label:t?(0,cs.__)("Next slide","spacepress-admin"):(0,cs.__)("Next section","spacepress-admin"),disabled:k===g.length-1,onClick:()=>void c(g[k+1],null)}),o&&b&&(0,$r.jsx)(at,{variant:"minimal",tone:"neutral",icon:jC,label:t?(0,cs.__)("Duplicate slide","spacepress-admin"):(0,cs.__)("Duplicate section","spacepress-admin"),onClick:()=>void p([h])})]})]})}var Dp,Jv,Qv,Vp,OT,cs,$r,rY=f(()=>{"use strict";Dp=l(D(),1),Jv=l(rn(),1),Qv=l(fi(),1),Vp=l(Te(),1),OT=l(Ur(),1),cs=l(Pe(),1);Ge();Gt();$r=l(T(),1)});var ng=bt((qZe,iY)=>{"use strict";iY.exports=window.wp.preferences});function n1(e){return(0,t1.useSelect)(t=>!!t(LT.store).get(Hp,e),[e])}function lY(e,t,n,o){let[r,i]=(0,da.useState)("design"),[s,a]=(0,da.useState)(!1);(0,da.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function p(m){m!=="interact"&&i(m),a(m==="interact")}(0,da.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,da.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=mpe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let u=n1("markFields");return(0,da.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",u&&c==="content")},[e,o,u,c]),{mode:c,fixed:d,choose:p,exit:()=>a(!1)}}function cY({mode:e,choose:t}){let n={content:{icon:d5,title:(0,ca.__)("Content","spacepress-admin"),info:(0,ca.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Za,title:(0,ca.__)("Design","spacepress-admin"),info:(0,ca.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:Xd,title:(0,ca.__)("Interact","spacepress-admin"),info:(0,ca.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Bp.jsx)(_l.DropdownMenu,{label:(0,ca.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:nr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Bp.jsx)(_l.MenuGroup,{children:["content","design","interact"].map(r=>(0,Bp.jsx)(_l.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function dY({body:e,exit:t}){return(0,da.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Bp.jsx)("div",{className:"spacepress-interact-exit",children:(0,Bp.jsx)(_l.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ca.__)("Back to editing","spacepress-admin")})})}var da,_l,ca,t1,LT,Bp,Hp,Hc,sY,aY,e1,mpe,DT=f(()=>{"use strict";da=l(D(),1),_l=l(rt(),1),ca=l(Pe(),1);Ge();t1=l(Te(),1),LT=l(ng(),1),Bp=l(T(),1),Hp="spacepress-admin";(0,t1.dispatch)(LT.store).setDefaults(Hp,{markFields:!0,pageStyles:!0});Hc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",sY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",aY="[data-sp-shared][data-sp-shared]",e1=":not(:focus-visible, :hover, [data-sp-revealed])",mpe=`
	${Hc} [data-sp-edit] { cursor: text }
	${Hc} :is([data-sp-edit], [data-sp-edit-media], ${sY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Hc} :is([data-sp-edit], [data-sp-edit-media])${e1},
	body[data-sp-mark-fields] ${Hc} ${sY}${e1} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Hc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${e1} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Hc} ${aY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Hc} ${aY}${e1} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function VT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function mY(e,t){return t.isValid&&VT(e,t.clientId)&&(0,Ao.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>mY(e,n))}function pY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>VT(e,i)))return{};let o=new Set(t.filter(i=>(0,Ao.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Ao.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&mY(e,s)&&e.getBlockParents(i).every(a=>VT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function uY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Ao.createBlock)(e,o)}function gY(e){let[t,n]=(0,Fc.useState)(!1),[o]=(0,Fc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,wn.jsxs)(wn.Fragment,{children:[(0,wn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Yd,label:(0,pa.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,wn.jsx)(gpe,{names:o,...e,close:()=>n(!1)})]}):null}function gpe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,Fc.useState)(""),[s,a]=(0,Fc.useState)(),d=(0,og.useSelect)(Fp.store),{insertBlocks:c}=(0,og.useDispatch)(Fp.store),p=(0,og.useSelect)(b=>pY(b(Fp.store),e),[e]),u=Object.entries(p).flatMap(([b,x])=>{let y=(0,Ao.getBlockType)(b);if(!y)return[];let k=x&&(Ao.getBlockLabel??Ao.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),v=y.title;return[v,k].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:k,block:x}]:[]}),m=u.find(b=>b.name===s)??u[0],g=(0,Fc.useMemo)(()=>m&&uY(m.name,m.block),[m?.name,m?.block]),h=(0,fY.useRefEffect)(b=>$v(b,".block-editor-block-preview__content iframe",x=>Wv(x,t,n,!0)),[t,n]);function w(){let b=pY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),k=uY(m.name,b[m.name]);o(),c([(0,Ao.cloneSanitizedBlock)(k)],x,y,!0,null)}return(0,wn.jsx)(jp.Modal,{title:(0,pa.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,wn.jsxs)("div",{className:"spacepress-components",children:[(0,wn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,wn.jsx)(jp.SearchControl,{label:(0,pa.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,wn.jsx)("div",{className:"spacepress-components__list",children:u.map(({name:b,title:x,label:y})=>(0,wn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,y&&y!==x&&(0,wn.jsx)("span",{children:y})]},b))})]}),g?(0,wn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,wn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,wn.jsx)(Fp.BlockPreview,{blocks:g},m.name)}),(0,wn.jsx)(jp.Button,{variant:"primary",onClick:w,children:(0,pa.sprintf)((0,pa.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,wn.jsx)("p",{role:"status",children:r?(0,pa.__)("No matching components.","spacepress-admin"):(0,pa.__)("No components can be inserted here.","spacepress-admin")})]})})}var Fc,Fp,Ao,fY,jp,og,pa,wn,hY=f(()=>{"use strict";Fc=l(D(),1),Fp=l(rn(),1),Ao=l(fi(),1),fY=l(tr(),1);Gv();jp=l(rt(),1),og=l(Te(),1),pa=l(Pe(),1);Ge();Gt();wn=l(T(),1)});import{errorMessage as hpe}from"@spacepress-admin/admin-toolkit";function xY({postId:e,postType:t}){let[n,o]=(0,jc.useState)(!1);return t!=="page"?null:(0,Tn.jsxs)(Tn.Fragment,{children:[(0,Tn.jsx)(at,{variant:"minimal",tone:"neutral",icon:Us,label:(0,Gr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,Tn.jsx)(bpe,{postId:e,close:()=>o(!1)},e)]})}function bpe({postId:e,close:t}){let[n,o]=(0,jc.useState)(""),[r,i]=(0,jc.useState)(""),[s,a]=(0,jc.useState)(!1),[d,c]=(0,jc.useState)(""),[p,u]=(0,jc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,bY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});u(g.edit)}catch(g){c(hpe(g,(0,Gr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,Tn.jsx)(ds.Modal,{title:p?(0,Gr.__)("Draft created","spacepress-admin"):(0,Gr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:p?(0,Tn.jsxs)(Tn.Fragment,{children:[(0,Tn.jsx)("p",{children:(0,Gr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Tn.jsx)(ds.Button,{variant:"primary",href:p,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Gr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Tn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,Tn.jsx)("p",{children:(0,Gr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Tn.jsx)(ds.Notice,{status:"error",isDismissible:!1,children:d}),(0,Tn.jsx)(ds.TextControl,{label:(0,Gr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,Tn.jsx)(ds.TextControl,{label:(0,Gr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Gr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Tn.jsx)(ds.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Gr.__)("Create draft","spacepress-admin")})]})})}var jc,bY,ds,Gr,Tn,yY=f(()=>{"use strict";jc=l(D(),1),bY=l(oo(),1),ds=l(rt(),1);Ge();Gr=l(Pe(),1);Gt();Tn=l(T(),1)});import{SiteIconBackButton as xpe}from"@spacepress-admin/admin-toolkit";function HT(){if(ai()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(fl()??"/")}function vY({postType:e}){let t=Cp();return(0,wY.useSelect)(o=>!!o(Le).getDashboardContext().inplace,[])?(0,o1.jsx)(gt,{icon:Wi,label:(0,BT.__)("Back to page","spacepress-admin"),onClick:HT}):t?t.compact?(0,o1.jsx)(gt,{icon:Wi,label:(0,BT.__)("Go back","spacepress-admin"),onClick:()=>Nc("admin")}):null:(0,o1.jsx)(xpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!wv()})}var wY,BT,o1,FT=f(()=>{"use strict";wY=l(Te(),1),BT=l(Pe(),1);Ge();ta();gv();Um();go();ns();as();o1=l(T(),1)});import{unlock as CY}from"@spacepress-admin/admin-toolkit";function PY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function SY(e,t){return PY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function IY(e,t,n){let o=(0,ps.useSelect)(L=>L(Le).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,Pn.useState)(null),[a,d]=(0,Pn.useState)(null),c=n1("pageStyles"),[p,u]=(0,Pn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,ps.useSelect)(L=>{let j=m&&L(EY.store).getEntityRecord("postType",e,t);return{status:j&&"status"in j?j.status:void 0,slug:j&&"slug"in j?j.slug:void 0}},[m,e,t]),w=m&&p?.postId===t&&p.postType===e?p:null,b=(0,Pn.useMemo)(()=>w?.styles.length?w.styles:r?.styles??vpe,[w,r]);(0,Pn.useEffect)(()=>{if(!m)return;let L=new AbortController;return(0,kY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:L.signal}).then(j=>{L.signal.aborted||u(j)}).catch(()=>{L.signal.aborted||u({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>L.abort()},[t,e,m,g,h]);let x=(0,Pn.useRef)(null),y=(0,ps.useSelect)(L=>{if(r?.block==null||x.current===r)return null;let j=L(mi.store);return j.getCurrentPostType()!==e||String(j.getCurrentPostId())!==t?null:L(r1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:k}=(0,ps.useDispatch)(r1.store),v=(0,ps.useSelect)(L=>{let j=L(r1.store);return!n&&e==="sp_tsx_page"&&!j.hasSelectedBlock()?j.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:R}=(0,ps.useDispatch)(ype),{on:S}=Vn(),C=(0,Pn.useRef)(null);(0,Pn.useEffect)(()=>{!v||C.current===t||(C.current=t,k(v,null),!S&&window.matchMedia("(min-width: 782px)").matches&&R("core","edit-post/block"))},[v,t,k,R,S]);let[P,I]=(0,Pn.useState)([]),O=(0,Pn.useRef)(void 0);(0,Pn.useLayoutEffect)(()=>{if(I([]),!i||!c||!w&&!r){O.current?.dispose(),O.current=void 0;return}O.current?.matches(i,b)||(O.current?.dispose(),O.current=PT(i,b)),O.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:I}:void 0)},[i,r,w,c,b]);let _=(0,Pn.useRef)(null),M=(0,Pn.useRef)(null),E=(0,zp.useRefEffect)(L=>()=>{O.current?.dispose(),O.current=void 0;let B=Array.from(L.querySelectorAll(".is-root-container > [data-block]")).findIndex(H=>H.matches(".is-selected, .has-child-selected"));M.current=B<0?null:B},[]),A=(0,zp.useRefEffect)(L=>{if(!(!w&&!r))return $v(L,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',j=>{let B=c?Wv(j,w?.layout,b):void 0,H=M.current??r?.block??null;_.current=H;let V=H===null?void 0:SY(j,H);return()=>{V?.(),B?.()}})},[c,r,w,b]),N=(0,zp.useRefEffect)(L=>{let j=_.current;if(j!=null)return _.current=null,SY(L,j);if(r?.block==null||x.current===r)return;let B=()=>{x.current=r};return PY(L,()=>w&&y?L.querySelector('[data-block="'+y+'"]'):null,H=>{H.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),y&&k(y,null)},B)},[r,w,y,k]);return{page:r,site:w,pageStyles:b,images:P,body:i,setBody:s,deck:a===r,styleRef:E,focusRef:N,revisionsRef:A}}function NY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=Vn(),d=(0,zp.useViewportMatch)("medium"),c=(0,ps.useSelect)(g=>CY(g(mi.store)).isRevisionsMode(),[]),p=n1("pageStyles"),{toggle:u}=(0,ps.useDispatch)(TY.store),m=!!t?.layout||n.length>0;return(0,Ut.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Sl.__)("Page editing","spacepress-admin"),children:[e?(0,Ut.jsx)(at,{variant:"minimal",tone:"neutral",icon:Wi,label:(0,Sl.__)("Back to page","spacepress-admin"),onClick:HT}):s,a.available&&!c&&(d?(0,Ut.jsx)(RY.Button,{size:"compact",onClick:a.showStudio,children:(0,Sl.__)("Close editing tools","spacepress-admin")}):(0,Ut.jsx)(at,{variant:"minimal",tone:"neutral",icon:js,label:(0,Sl.__)("Close editing tools","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Ut.jsx)(cY,{...i}),!d&&!c&&(0,Ut.jsxs)(Ut.Fragment,{children:[(0,Ut.jsx)(mi.EditorHistoryUndo,{size:"compact"}),(0,Ut.jsx)(mi.EditorHistoryRedo,{size:"compact"})]}),(0,Ut.jsxs)(wpe,{children:[i.mode==="content"&&(0,Ut.jsx)(_Y,{scope:Hp,name:"markFields",label:(0,Sl.__)("Mark editable text","spacepress-admin")}),m&&(0,Ut.jsx)(_Y,{scope:Hp,name:"pageStyles",label:(0,Sl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Ut.jsx)(at,{variant:"minimal",tone:"neutral",icon:np,label:(0,Sl.__)("Use page styles","spacepress-admin"),"aria-pressed":p,onClick:()=>void u(Hp,"pageStyles")}),e&&o&&!i.fixed&&(0,Ut.jsx)(oY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Ut.jsxs)(Ut.Fragment,{children:[o&&(0,Ut.jsx)(gY,{layout:t?.layout,styles:n}),(0,Ut.jsx)(tY,{})]}),t?.canCopyPage&&(0,Ut.jsx)(xY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Ut.jsx)(iq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Ut.jsx)(mi.PostLastRevision,{})]})}var Pn,kY,RY,mi,r1,ps,EY,zp,Sl,TY,Ut,ype,_Y,wpe,vpe,MY=f(()=>{"use strict";Pn=l(D(),1),kY=l(oo(),1);Gv();AT();rY();DT();hY();Ev();yY();FT();ss();RY=l(rt(),1);Gt();Ge();mi=l(Ur(),1),r1=l(rn(),1),ps=l(Te(),1),EY=l(yt(),1),zp=l(tr(),1),Sl=l(Pe(),1),TY=l(ng(),1);go();Ut=l(T(),1),{interfaceStore:ype,MoreMenuPreferenceItem:_Y,ViewMoreMenuGroup:wpe}=CY(mi.privateApis);vpe=[]});var OY=bt((EJe,AY)=>{"use strict";AY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function zc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ua.get(Hn(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>zc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&i1 in t.meta&&(o.meta={...t.meta,[i1]:n.document});for(let[i,s]of Object.entries(n.params))if(VY.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Uc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Spe(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>VY.includes(i)||i.startsWith("c_"))?ua.set(Hn(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ua.delete(Hn(e,t.id))}function c1(e,t){ua.clear();let n=e.select(Up.store);for(let o of t){if(!o.params||o.stale)continue;let r=ar(o);ua.set(Hn(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Up.store).receiveEntityRecords("postType",r,[zc(r,i)])}}function ig(e){let t=rg();if(ua.clear(),!e)return;let n=e.select(Up.store);for(let o of t){let r=ar(o);n.hasEntityRecord("postType",r,o.id)&&(0,s1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Up.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Up.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var s1,a1,Up,Wp,l1,_pe,DY,i1,VY,ua,Hn,rg,ar,Uc,LY,jT,BY,d1=f(()=>{"use strict";s1=l(oo(),1),a1=l(fi(),1),Up=l(yt(),1),Wp={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},l1=Object.fromEntries(Object.entries(Wp).map(([e,t])=>[t,e])),_pe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,DY=/"_rev":"(?:[^"\\]|\\.)*"/,i1="_crdt_document",VY=["title","content","excerpt"],ua=new Map,Hn=(e,t)=>e+"/"+t,rg=()=>Array.from(ua.values()),ar=e=>l1[e.rest],Uc=(e,t)=>typeof t=="string"?e.replace(DY,()=>'"_rev":'+JSON.stringify(t)):e;LY=e=>(0,a1.serialize)((0,a1.parse)(e.replace(DY,'"_rev":""'))),jT=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||LY(e)===LY(t));s1.default.use((e,t)=>{let n=ua.size&&!e.bare?_pe.exec(e.path??""):null;if(!n)return t(e);let o=l1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(p=>zc(o,p)):zc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(p=>zc(o,p)):zc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ua.get(Hn(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(jT(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(Spe(o,s,i,a),zc(o,a)))});BY=({rest:e,id:t})=>(0,s1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function Rpe(e,t){let n=FY.get(e);if(n?.content===t)return n.text;let o=UY((0,sg.__unstableSerializeAndClean)((0,sg.parse)(t)));return FY.set(e,{content:t,text:o}),o}function Wc(e,t,n,o,r){let i=e.select(p1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,sg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function u1(e,t,n){let o=e.select(p1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=jY.get(s);if(c&&c.length===d.length&&c.every((u,m)=>u===d[m]))return;jY.set(s,d);let p=Object.entries(i).filter(([u,m])=>{let g=kpe(r[u]);if(u!=="content")return(0,zY.default)(HY(g),HY(m));let h=Wc(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&UY(h)===Rpe(s,g)});p.length&&e.dispatch(p1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(p))}var sg,p1,zY,kpe,HY,UY,FY,jY,ag=f(()=>{"use strict";sg=l(fi(),1),p1=l(yt(),1),zY=l(OY(),1);d1();kpe=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,HY=e=>{if(!e||typeof e!="object")return e;let{[i1]:t,...n}=e;return n},UY=e=>Uc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),FY=new Map;jY=new Map});import{useNavigate as Cpe}from"@wordpress/route";import{errorMessage as Epe}from"@spacepress-admin/admin-toolkit";function qY({close:e}){let t=(0,$c.useRegistry)(),n=Cpe(),{createSuccessNotice:o}=(0,$c.useDispatch)(GY.store),{clearEntityRecordEdits:r}=(0,$c.useDispatch)(g1.store),i=(0,$c.useSelect)(w=>w(g1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:w,name:b,key:x,title:y})=>w==="postType"&&x!==void 0&&Object.hasOwn(WY,b)?[{name:b,key:x,title:y||(0,lr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,f1.useState)(""),[p,u]=(0,f1.useState)(!1),[m,g]=(0,f1.useState)("");async function h(){if(!(p||!s.length)){u(!0),g("");try{let w=t.select(g1.store),{id:b}=await(0,m1.default)({path:$Y,method:"POST",data:{title:d.trim()}});for(let{name:x,key:y}of s){let k=w.getEntityRecordNonTransientEdits("postType",x,y),v="content"in k?{...k,content:Wc(t,x,y,k.content,Sn(x))}:k;await(0,m1.default)({path:`/wp/v2/${WY[x]}/${y}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,m1.default)({path:`${$Y}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:y}of s)Sn(x)||(ci.delete(x+"/"+y),r("postType",x,y))}),e(),s.some(({name:x})=>Sn(x))){o((0,lr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(w){g(Epe(w,(0,lr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),u(!1)}}}return(0,gi.jsx)(kl.Modal,{title:(0,lr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{p||e()},isDismissible:!p,children:(0,gi.jsxs)("form",{className:"spacepress-share-review",onSubmit:w=>{w.preventDefault(),h()},children:[(0,gi.jsx)("p",{children:(0,lr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,gi.jsx)("ul",{children:s.map(w=>(0,gi.jsx)("li",{children:w.title},w.name+w.key))}),a>0&&(0,gi.jsx)("p",{children:(0,lr.sprintf)((0,lr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,gi.jsx)(kl.Notice,{status:"error",isDismissible:!1,children:m}),(0,gi.jsx)(kl.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,lr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,lr.__)("June programme","spacepress-admin"),disabled:p}),(0,gi.jsx)(kl.Button,{type:"submit",variant:"primary",isBusy:p,disabled:p||!s.length,children:(0,lr.__)("Share","spacepress-admin")})]})})}var f1,m1,kl,g1,$c,lr,GY,gi,WY,$Y,YY=f(()=>{"use strict";f1=l(D(),1),m1=l(oo(),1),kl=l(rt(),1),g1=l(yt(),1),$c=l(Te(),1),lr=l(Pe(),1),GY=l(fo(),1);wr();ag();ns();gi=l(T(),1),WY={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},$Y="/spacepress-admin/v1/reviews"});import{unlock as Tpe}from"@spacepress-admin/admin-toolkit";function QY(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function KY(e){let t=String(e.id);return{key:ts("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,ZY.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,JY.__)("(no title)","spacepress-admin"),path:QY(e.link,e.status),saved:e.modified_gmt??""}}function eK({postType:e,postId:t},n,o){let r=n&&Rl(e),i=(0,$p.useRegistry)(),[s,a]=(0,cr.useState)(1),[d,c]=(0,cr.useState)(""),p=ts(e,t),{records:u,more:m,loading:g}=(0,$p.useSelect)(C=>{let P=[];if(!r)return{records:P,more:!1,loading:!1};let I=C(lg.store),O=N=>["postType","page",N],_=zT,M=!1;for(let N=1;N<=s;N++)_={...zT,page:N,...d&&{search:d}},P.push(...I.getEntityRecords(...O(_))??[]),M||=!I.hasFinishedResolution("getEntityRecords",O(_));let E=new Set(P.map(({id:N})=>N));for(let N of[p,...o]){let L=N.startsWith("page/")?Number(N.slice(5)):0,j=L&&!E.has(L)&&I.getEntityRecord("postType","page",L);j&&P.push(j)}let A=Tpe(I).getEntityRecordsPermissions("postType","page",P.map(({id:N})=>N));return{records:P.filter((N,L)=>A[L]?.update),more:(I.getEntityRecordsTotalPages(...O(_))??1)>s,loading:M}},[r,s,d,p,o]),[{react:h,unused:w},b]=(0,cr.useState)({react:[],unused:[]}),[x,y]=(0,cr.useState)(0);(0,cr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,UT.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:P,unused:I})=>b({react:P,unused:I}),()=>{}),()=>C.abort()},[r,x]);let k=(0,$p.useSelect)(C=>{let P=Rl(e)&&C(lg.store).getEntityRecord("postType",e,t);return P&&"modified_gmt"in P?String(P.modified_gmt):""},[e,t]),v=(0,cr.useMemo)(()=>{let C=[];for(let P of u)w.includes(P.id)||C.push(KY(P));for(let{path:P,title:I,id:O,link:_}of h)C.push({key:O===null?"route:"+P:ts(h1,O),postType:h1,id:O===null?null:String(O),title:I,link:_,path:QY(_,"publish"),status:"publish",saved:""});return C.map(P=>P.key===p&&k?{...P,saved:k}:P).sort(Ipe)},[u,h,w,p,k]),R=(0,cr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let P=h.find(({link:O})=>O===C.link)?.path,I=await(0,UT.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:P}});return y(O=>O+1),{postType:I.postType,postId:String(I.id)}},[h]),S=(0,cr.useCallback)(async C=>{let P=M=>M.path!==null&&cg(M.path)===cg(C),I=v.find(P),O=C.split("/").filter(Boolean).pop();return I||!O?I:(await i.resolveSelect(lg.store).getEntityRecords("postType","page",{...zT,slug:O}))?.map(KY).find(P)},[v,i]);return{pages:v,resolve:R,find:S,loading:g,more:m,loadMore:()=>a(C=>C+1),search:(0,XY.useDebounce)(C=>{c(C),a(1)},250)}}function tK(){let e=(0,$p.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(lg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?ts(h1,s):ts(r,i))}return Array.from(n).sort().join("|")},[]);return(0,cr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var cr,UT,lg,$p,XY,ZY,JY,h1,Rl,Ppe,zT,cg,Ipe,b1=f(()=>{"use strict";cr=l(D(),1),UT=l(oo(),1),lg=l(yt(),1),$p=l(Te(),1),XY=l(tr(),1),ZY=l(av(),1),JY=l(Pe(),1);ns();h1="sp_tsx_page",Rl=e=>e==="page"||e===h1,Ppe=50,zT={per_page:Ppe,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};cg=e=>e.replace(/\/*$/,"/"),Ipe=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Npe}from"@wordpress/route";import{errorMessage as Mpe,useRouter as Ape}from"@spacepress-admin/admin-toolkit";function Ope(e,t,n){let o=(0,Gc.useRegistry)(),r=(0,dr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,dr.useEffect)(()=>{if(!e)return;let i=o.select(dg.store),s=(c,p)=>Object.keys({...c,...p}).every(u=>c[u]===p[u]||typeof c[u]=="function"&&typeof p[u]=="string"),a=({name:c,id:p})=>{let{selection:u,...m}=i.getEntityRecordEdits("postType",c,p)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,p)}};for(let c of ci.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:p,key:u}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||u===void 0||Sn(p)||ci.has(p+"/"+u))continue;let m={name:p,id:u},g=a(m);ci.set(p+"/"+u,{record:m,...g,base:nK(g.saved)})}for(let c of ci.values()){let{edits:p,saved:u}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=nK(m.saved)),!(s(p,m.edits)||u!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,dg.store)},[e,o])}function sK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Rl(i),d=tK(),c=eK(e,a,d),{pages:p,resolve:u}=c,[m,g]=(0,dr.useState)(null),h=(0,Gc.useRegistry)(),w=Ape(),b=Npe(),{createErrorNotice:x,createInfoNotice:y}=(0,Gc.useDispatch)(iK.store),k=ts(i,s),v=(0,dr.useCallback)(async _=>{let M=r(_.postType,_.postId);kG(w.state.location.pathname,w.buildLocation({to:M}).pathname),await b({to:M,viewTransition:!1})},[r,b,w]),R=(0,dr.useCallback)(async _=>{if(_.key!==k){g(_.key);try{await v(await u(_))}catch(M){x(Mpe(M,(0,pg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[k,v,u,x]),S=(0,dr.useCallback)(()=>{let _=h.select(dg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return IG(k,_);let M=h.select(rK.store);NG(k,t,_,E=>{let A=M.getBlockAttributes(E)?.url;return typeof A=="string"?A:void 0})},[t,k,i,s,n,h]);(0,dr.useEffect)(()=>a?vv(S):void 0,[a,S]);let C=({name:_,id:M})=>{if(_!=="sp_tsx_text")return Rl(_)?{postType:_,postId:String(M)}:null;let E=window.spComponentText?.page?.(Number(M));return E?{postType:"sp_tsx_page",postId:String(E)}:null},P=(0,Gc.useSelect)(_=>{let M=a&&_(dg.store).getEntityRecord("postType",i,s);return M&&typeof M=="object"&&"tsxShared"in M&&Array.isArray(M.tsxShared)?M.tsxShared:void 0},[a,i,s]),I=_=>{let M=p.find(E=>E.key===ts(_.postType,_.postId))?.title;v(_).then(()=>{M&&y((0,pg.sprintf)((0,pg.__)("Showing the change on %s","spacepress-admin"),M),{type:"snackbar",id:"sp-undo-page"})})},O=(0,dr.useRef)(I);return O.current=I,(0,dr.useEffect)(()=>a?mI(_=>{let[M,E]=_.split("/");_!==k&&Rl(M)&&O.current({postType:M,postId:E})}):void 0,[a,k]),Ope(a,_=>{if(_.name==="sp_tsx_text"&&P?.some(({id:E})=>E===Number(_.id)))return!0;let M=C(_);return!M||ts(M.postType,M.postId)===k},_=>{let M=C(_);M&&I(M)}),{...c,enabled:a,unsaved:d,key:k,opening:m,open:R,capture:S}}var dr,oK,rK,dg,Gc,pg,iK,nK,aK=f(()=>{"use strict";dr=l(D(),1),oK=l(oo(),1),rK=l(rn(),1),dg=l(yt(),1),Gc=l(Te(),1),pg=l(Pe(),1),iK=l(fo(),1);wr();b1();ns();nK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;oK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!Sn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&ci.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function pK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(dK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(x1)&&fg(o))?n:[]}function WT(e,t){let n=pK(e);if(n.length)return n.flatMap((r,i)=>WT(r,`${t}.${i}`));let o=qr((fg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function uK(e){for(;e?.children.length===1&&!e.children[0].matches(x1);)e=e.children[0];let t=Array.from(e?.children??[]).filter(dK),n=t.filter(fg);return e&&pK(e).length?WT(e,"drawn"):(n.length?n:t).flatMap((o,r)=>WT(o,"drawn"+r))}function Vpe(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&$T(o))?n:[]}function GT(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([u,m])=>Dpe.test(u)&&typeof m=="string"&&qr(m))?.[1],s=u=>[{key:o,clientId:o,name:u}];if(i)return s(qr(i));let a=Vpe(e);if(a.length)return a.flatMap(u=>GT(u,t));let d=qr($T(e)?.attributes.content)||fK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),p=c&&fg(c);return s(qr(p?.textContent)||qr(n.alt)||us(r,!0))}var lK,ug,Lpe,us,qr,x1,Dpe,fg,cK,dK,$T,fK,mg=f(()=>{"use strict";lK=l(fi(),1),ug=l(Pe(),1),Lpe={"core/paragraph":()=>(0,ug.__)("Text","spacepress-admin"),"core/image":()=>(0,ug.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,ug.__)("Buttons","spacepress-admin")},us=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,ug.__)("Section","spacepress-admin"):Lpe[e]?.()??(0,lK.getBlockType)(e)?.title??e,qr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},x1="h1, h2, h3, h4",Dpe=/^(title|heading|headline|name)$/i,fg=e=>e.matches(x1)?e:e.querySelector(x1),cK=e=>{let t=fg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=qr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},dK=e=>e.getBoundingClientRect().height>0;$T=e=>e.name==="core/heading"&&qr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??$T(n),void 0),fK=e=>qr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||fK(n),"")});function hK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function y1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?fa(YT,o):[];return i.push(...[...fa(".studio-zoom",o),...fa(Bpe)].filter(s=>s.left<t.right+Gp&&s.right>t.left-Gp)),{top:Math.max(r.top,...fa(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+Gp,bottom:Math.min(r.bottom,hK(),...i.map(({top:s})=>s))-Gp,left:Math.max(r.left,...(n?[]:fa(".studio-outline",o)).map(({right:s})=>s))+Gp,right:Math.min(r.right,...(n?[]:fa(YT,o)).map(({left:s})=>s))-Gp}}function qT(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function bK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,gK.useSelect)(p=>p(mK.store).getSelectedBlockClientId(),[]),s=(0,hi.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,hi.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,hi.useCallback)(()=>{let p=a.current,{clientId:u,narrow:m}=s.current,g=n?.ownerDocument.defaultView?.frameElement,h=u&&n?.querySelector(`[data-block="${u}"]`),w=h&&(h.querySelector("[data-studio-chosen]")??h);if(!n||!t||!g||!w||p.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let b=g.getBoundingClientRect(),x=b.width/(g.offsetWidth||1),y=({left:L,right:j,top:B,bottom:H})=>({left:b.left+L*x,right:b.left+j*x,top:b.top+B*x,bottom:b.top+H*x}),k=y(w.getBoundingClientRect()),v=Hpe(n,h),{x:R,y:S}=p.point,C=v?y(v):p.mode==="pointer"?y({left:R-2,right:R+2,top:S-12,bottom:S+12}):null,P=fa(".studio-block-tools",t),I={left:Math.min(k.left,...P.map(({left:L})=>L)),right:k.right,top:Math.min(k.top,...P.filter(({bottom:L})=>L<=k.top+2).map(({top:L})=>L)),bottom:k.bottom},O=y1(t,I,m);if(O.bottom-O.top<24)return;let _=p.mode==="pointer"&&C?qT(C.top,C.bottom,O.top,O.bottom,[C.top,C.bottom]):qT(I.top,I.bottom,O.top,O.bottom,C?[C.top,C.bottom]:[I.top,I.top+O.bottom-O.top]),M=I.right-I.left>O.right-O.left?k:I,E=p.mode==="pointer"&&C?C:M,A=qT(E.left,E.right,O.left,O.right,C?[C.left,C.right]:[E.left,E.left+O.right-O.left]);if(A>1&&s.current.makeRoom()&&(A=0),Math.abs(_)<1&&Math.abs(A)<1)return;let N=p.mode==="caret"||m||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:_,left:A,behavior:N?"instant":"smooth"})},[n,t]),c=(0,hi.useCallback)((p,u)=>{let m=a.current;performance.now()<m.quiet||(m.mode=p,clearTimeout(m.timer),m.timer=window.setTimeout(d,u))},[d]);return(0,hi.useEffect)(()=>{let p=a.current;p.browsing=!1,p.follow=performance.now()+1500,!(!e||!i||p.down||performance.now()-p.pressed<qp)&&c("block",qp)},[e,i,c]),(0,hi.useEffect)(()=>{if(!e||!n||!t)return;let p=n.ownerDocument,u=a.current,m=()=>{u.down=!1,u.browsing=!0,u.follow=0,clearTimeout(u.timer)},g=y=>{Object.assign(u,{down:!0,browsing:!1,pressed:performance.now(),point:{x:y.clientX,y:y.clientY},follow:0}),clearTimeout(u.timer)},h=()=>{u.down&&(u.down=!1,c("pointer",qp))},w=()=>{u.browsing=!1,u.follow=performance.now()+1500,u.pressed=-1/0},b=()=>{u.down||performance.now()>u.follow||performance.now()-u.pressed<qp||c("caret",0)},x=()=>{w(),b()};p.addEventListener("pointerdown",g,!0);for(let y of[p,window])y.addEventListener("pointerup",h,!0),y.addEventListener("pointercancel",m,!0);return p.addEventListener("keydown",w,!0),p.addEventListener("input",x,!0),p.addEventListener("selectionchange",b),p.addEventListener("touchmove",m,{passive:!0}),t.addEventListener("touchmove",m,{passive:!0}),p.addEventListener("wheel",m,{passive:!0}),t.addEventListener("wheel",m,{passive:!0}),()=>{clearTimeout(u.timer),p.removeEventListener("pointerdown",g,!0);for(let y of[p,window])y.removeEventListener("pointerup",h,!0),y.removeEventListener("pointercancel",m,!0);p.removeEventListener("keydown",w,!0),p.removeEventListener("input",x,!0),p.removeEventListener("selectionchange",b),p.removeEventListener("touchmove",m),t.removeEventListener("touchmove",m),p.removeEventListener("wheel",m),t.removeEventListener("wheel",m)}},[e,n,t,c]),(0,hi.useEffect)(()=>{let p=t?.parentElement;if(!e||!t||!p)return;let u=document.documentElement,m=a.current,g=()=>{let{narrow:k}=s.current,v=k?fa(YT,p)[0]:void 0,R=fa(".studio-zoom",p)[0],S=Math.max(0,window.innerHeight-hK());if(p.toggleAttribute("data-keyboard",S>80),u.style.setProperty("--studio-keyboard",S+"px"),u.style.setProperty("--studio-below",Math.round(S+(v?.height??(k&&R?R.height+10:0)))+"px"),m.down||m.browsing)return;let C=performance.now()-m.pressed<2*qp,P=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(C&&!k?"pointer":P&&!C?"caret":"block",C?qp:30)},h=new ResizeObserver(g),w=()=>{h.disconnect();for(let k of p.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))h.observe(k)},b=new MutationObserver(w);b.observe(p,{childList:!0}),w();let x=document.querySelector(".spacepress-admin-notices__snackbar"),y=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&g()});return x&&y.observe(x,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",g),window.visualViewport?.addEventListener("scroll",g),()=>{h.disconnect(),b.disconnect(),y.disconnect(),window.visualViewport?.removeEventListener("resize",g),window.visualViewport?.removeEventListener("scroll",g),u.style.removeProperty("--studio-keyboard"),u.style.removeProperty("--studio-below")}},[e,t,n,c]),(0,hi.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[])}function Hpe(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var hi,mK,gK,Gp,qp,YT,Bpe,fa,KT=f(()=>{"use strict";hi=l(D(),1),mK=l(rn(),1),gK=l(Te(),1),Gp=8,qp=340,YT=".studio-inspector, .studio-notes",Bpe=".spacepress-admin-notices__snackbar .components-snackbar",fa=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as XT}from"@wordpress/a11y";function xK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let p=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return p?.width&&p.height?p:null},a=[],d=c=>{let p=e.getBlockOrder(c),u=e.getBlockListSettings(c)?.orientation==="horizontal",m=p.indexOf(n);if(c&&!p.length){let g=s(c),h=g&&tg(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}p.forEach((g,h)=>{let w=s(g),b=x=>{if(!w)return;let y=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),k=y?null:tg(e,g,n,x);if(!y&&!k)return;let v=x==="after";a.push({to:k,beside:g,position:x,line:u?{x:v?w.right+4:w.left-4,y:w.top,width:0,height:w.height}:{x:w.left,y:Math.max(2,v?w.bottom+6:w.top-6),width:w.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===p.length-1&&h!==m&&b("after")})};return d(""),a}function Fpe(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function jpe(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function wK({body:e,index:t,clientId:n,label:o}){let r=(0,w1.useSelect)(JT.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,w1.useDispatch)(JT.store),[c,p]=(0,Yr.useState)(null),[u,m]=(0,Yr.useState)(null),g=(0,Yr.useRef)(null),h=(0,Yr.useRef)(null),w=(0,Yr.useRef)(null),b=(0,Yr.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,y=_=>{b.current=_,m(_)},k=_=>{let M=_?b.current?.to:null;w.current=null,s(),p(null),y(null),M&&(a([n],r.getBlockRootClientId(n)??"",M.root,M.index),d(n,null),XT((0,bi.__)("Block moved.","spacepress-admin")))},v=(0,Yr.useRef)(k);v.current=k,(0,Yr.useEffect)(()=>{if(!c)return;let _=document.querySelector(".studio");_?.setAttribute("data-dragging",c);let M=A=>{A.key==="Escape"&&(A.preventDefault(),A.stopImmediatePropagation(),v.current(!1),XT((0,bi.__)("The block stays where it was.","spacepress-admin")))},E=e.ownerDocument;return window.addEventListener("keydown",M,!0),E.addEventListener("keydown",M,!0),()=>{_?.removeAttribute("data-dragging"),window.removeEventListener("keydown",M,!0),E.removeEventListener("keydown",M,!0)}},[c,e]),(0,Yr.useEffect)(()=>{let _=document.querySelector(".studio-stage");if(c!=="pointer"||!_||!x)return;let M=!!_.closest("[data-narrow]"),E=[],A=-1/0,N=requestAnimationFrame(function L(j){let B=w.current;if(!B)return;let H=x.getBoundingClientRect(),V=H.width/(x.offsetWidth||1);j-A>300&&(E=xK(r,e,n),A=j);let W=(B.y-H.top)/V,U=jpe(Fpe(r,e,n,W)?E.filter(({to:q})=>q):E,(B.x-H.left)/V,W);if((U?.beside!==b.current?.beside||U?.position!==b.current?.position||U?.line.y!==b.current?.line.y||U?.line.x!==b.current?.line.x)&&y(U),g.current){let{offsetWidth:q,offsetHeight:ce}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-q-28))}px, ${Math.min(B.y,window.innerHeight-ce-28)}px)`}let{top:X,bottom:z}=y1(_,{left:B.x,right:B.x},M),G=Math.min(90,(z-X)/6),J=B.y<X+G?B.y-X-G:B.y>z-G?B.y-z+G:0;J&&_.scrollBy(0,Math.max(-14,Math.min(14,J/4))),N=requestAnimationFrame(L)});return()=>cancelAnimationFrame(N)},[c,e,r,n,x]);function R(_){if(_.button!==0||!_.isPrimary)return;_.currentTarget.setPointerCapture(_.pointerId);let M={x:_.clientX,y:_.clientY};w.current={id:_.pointerId,...M,from:M}}function S(_){let M=w.current;M?.id===_.pointerId&&(Object.assign(M,{x:_.clientX,y:_.clientY}),!(c||Math.hypot(M.x-M.from.x,M.y-M.from.y)<4)&&(p("pointer"),i([n])))}function C(_,M){w.current?.id===_.pointerId&&(c?k(M):w.current=null)}function P(_){if(c==="pointer")return;let M={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[_.key];if(_.key==="Enter"||_.key===" "){if(_.preventDefault(),c)return k(!0)}else if(!M||!c)return;_.preventDefault(),_.stopPropagation();let E=xK(r,e,n),A=b.current?E.findIndex(({beside:L,position:j})=>L===b.current.beside&&j===b.current.position):E.findIndex(({to:L})=>!L),N=E[Math.min(E.length-1,Math.max(0,A+(M??0)))];N&&(p("keys"),y(N),O(N),XT(N.to?I(N):(0,bi.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function I({beside:_,position:M}){let E=e.querySelector(`[data-block="${_}"]`),A=E&&cK(E)||us(r.getBlockName(_),!r.getBlockRootClientId(_));return(0,bi.sprintf)({before:(0,bi.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,bi.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,bi.__)("After \u201C%s\u201D","spacepress-admin")}[M],A)}function O({line:_}){let M=document.querySelector(".studio-stage");if(!M||!x)return;let E=x.getBoundingClientRect(),A=E.width/(x.offsetWidth||1),{top:N,bottom:L}=y1(M,{left:E.left,right:E.right},!!M.closest("[data-narrow]")),j=E.top+_.y*A;(j<N+20||j>L-20)&&M.scrollBy({top:j-(N+L)/2,behavior:"instant"})}return(0,fs.jsxs)(fs.Fragment,{children:[(0,fs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,bi.__)("Drag to move","spacepress-admin"),"aria-description":(0,bi.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:R,onPointerMove:S,onPointerUp:_=>C(_,!0),onPointerCancel:_=>C(_,!1),onKeyDown:P,onBlur:()=>{c==="keys"&&k(!1)},children:(0,fs.jsx)(yK.Icon,{icon:tC,size:16})}),c==="pointer"&&(0,ZT.createPortal)((0,fs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,u?.to&&(0,fs.jsx)("small",{children:I(u)})]}),document.querySelector(".studio")??document.body),c&&u?.to&&(0,ZT.createPortal)((0,fs.jsx)("div",{className:"studio-drop","data-upright":u.line.height>0||void 0,style:QT(t,u.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Yr,ZT,JT,yK,w1,bi,fs,QT,vK=f(()=>{"use strict";Yr=l(D(),1),ZT=l(yr(),1),JT=l(rn(),1),yK=l(rt(),1),w1=l(Te(),1),bi=l(Pe(),1);Ge();AT();mg();KT();fs=l(T(),1),QT=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Upe(e,t,n){let[o,r]=(0,v1.useState)(null),i=(0,Yp.useSelect)(s=>t?s(gg.store).getBlocks():null,[t]);return(0,v1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:p,top:u,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===p&&h.y===u&&h.width===m&&h.height===g?h:{x:p,y:u,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Wpe(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function $pe({body:e,clientId:t,close:n}){let o=(0,Yp.useSelect)(gg.store),{insertBlock:r}=(0,Yp.useDispatch)(gg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,ma.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let p=window.spContentBlocks?.[c],u=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,ma.createBlock)("core/buttons",{},[(0,ma.createBlock)("core/button")]):c==="core/group"?(0,ma.createBlock)(c,{layout:{type:"default"}},[(0,ma.createBlock)("core/heading"),(0,ma.createBlock)("core/paragraph")]):(0,ma.createBlock)(c,p&&window.spInline?.empty({...p,kind:"object"}));r(u,o.getBlockIndex(t)+1,i,!0,0),Wpe(e,u.innerBlocks[0]?.clientId??u.clientId)}return(0,pr.jsxs)(Kr.NavigableMenu,{role:"menu","aria-label":(0,ms.__)("Add below","spacepress-admin"),children:[(0,pr.jsx)(Kr.MenuGroup,{children:zpe.filter(({name:c,top:p})=>s(c)&&(!p||!i)).map(({name:c,label:p,icon:u})=>(0,pr.jsx)(Kr.MenuItem,{icon:u,iconPosition:"left",onClick:()=>d(c),children:p()},c))}),a.length>0&&(0,pr.jsx)(Kr.MenuGroup,{label:(0,ms.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,pr.jsx)(Kr.MenuItem,{onClick:()=>d(c),children:us(c)},c))})]})}function _1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,Yp.useSelect)(u=>{let m=u(gg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",w=g?m.getBlockRootClientId(g):null;return{clientId:g,root:w,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(w??void 0)}},[]),c=Upe(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let p=us(s,i==="");return(0,pr.jsxs)("div",{role:"toolbar","aria-label":p,className:"studio-block-tools",style:c?QT(t,c):void 0,children:[d&&(0,pr.jsx)(Kr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:u,onToggle:m})=>(0,pr.jsx)("button",{type:"button","aria-label":(0,ms.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":u,onClick:m,children:(0,pr.jsx)(Kr.Icon,{icon:pc,size:16})}),renderContent:({onClose:u})=>(0,pr.jsx)($pe,{body:e,clientId:r,close:u})}),a&&(0,pr.jsx)(wK,{body:e,index:t,clientId:r,label:p},r)]})}var v1,gg,ma,Kr,Yp,ms,pr,zpe,eP=f(()=>{"use strict";v1=l(D(),1),gg=l(rn(),1),ma=l(fi(),1),Kr=l(rt(),1),Yp=l(Te(),1),ms=l(Pe(),1);Ge();vK();mg();as();pr=l(T(),1),zpe=[{name:"core/heading",label:()=>(0,ms.__)("Heading","spacepress-admin"),icon:Oq,top:!1},{name:"core/paragraph",label:()=>(0,ms.__)("Text","spacepress-admin"),icon:Lq,top:!1},{name:"core/button",label:()=>(0,ms.__)("Button","spacepress-admin"),icon:IR,top:!1},{name:"core/image",label:()=>(0,ms.__)("Picture","spacepress-admin"),icon:$s,top:!1},{name:"core/group",label:()=>(0,ms.__)("Section","spacepress-admin"),icon:t5,top:!0},{name:"core/icon",label:()=>(0,ms.__)("Icon","spacepress-admin"),icon:tp,top:!1}]});import{unlock as Gpe}from"@spacepress-admin/admin-toolkit";function kK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&hu(),i=`${t}/${n}`,s=(0,oP.useSelect)(S=>S(nP.store).getCurrentUser()?.id,[]),a=(0,oP.useSelect)(S=>r?rP(S(nP.store),t,n):void 0,[r,t,n]),[d,c]=(0,In.useState)([]),[p,u]=(0,In.useState)([]),[m,g]=(0,In.useState)(()=>!x0(i));(0,In.useEffect)(()=>{let S=()=>g(!x0(i));return S(),Ts(S)},[i]);let h=(0,In.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||p.length>0,(0,In.useEffect)(()=>(g0(r&&m?i:null),()=>g0(null)),[r,m,i]);let w=(0,In.useRef)(null),b=(0,In.useRef)(()=>{});(0,In.useEffect)(()=>{if(!r||!Number(n))return c([]);let S=0,C=!0,P=(M,E=!1)=>(0,tP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Jc,post:M},keepalive:E}),I=async()=>{clearTimeout(S);let M=h.current.busy?SK:qpe;try{let{allowed:E,people:A,versions:N}=await P(Number(n));if(!C)return;E||Kg(i),c(A),xI(A.map(({tab:L})=>L)),A.length&&(M=SK),w.current!==null&&w.current!==N&&h.current.onVersions(),w.current=N}catch(E){if(!C)return;let A=Ype(E);if(A===404)return;(A===401||A===403)&&Kg(i),c([])}document.visibilityState==="visible"&&(S=window.setTimeout(()=>void I(),M))},O=()=>{document.visibilityState==="visible"&&I()},_=()=>void P(0,!0).catch(()=>{});return b.current=O,I(),document.addEventListener("visibilitychange",O),window.addEventListener("pagehide",_),()=>{C=!1,clearTimeout(S),document.removeEventListener("visibilitychange",O),window.removeEventListener("pagehide",_)}},[r,n,i]),(0,In.useEffect)(()=>r?()=>void(0,tP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Jc,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",y=(0,In.useRef)(new Map),k=(0,In.useCallback)(()=>{let S=x?Ea(i,s):[],C=!1;for(let{client:I,shared:O}of S)C||=y.current.has(I)&&y.current.get(I)!==O?.versions,y.current.set(I,O?.versions);C&&h.current.onVersions();let P=new Map;for(let{client:I,info:O}of S){let _=O.id??I;P.set(_,{user:_,name:O.name,avatar:O.avatar_urls?.["48"]??"",color:S1(_),page:i,here:!0})}u(I=>{let O=Array.from(P.values());return JSON.stringify(I)===JSON.stringify(O)?I:O})},[x,i,s]);(0,In.useEffect)(()=>(k(),Ts(k)),[k]);let v=p.length>0;(0,In.useEffect)(()=>{v&&b.current()},[v]);let R=[...p];if(r&&m)for(let{user:S,name:C,avatar:P,page:I}of d)S!==s&&!R.some(O=>O.user===S)&&R.push({user:S,name:C,avatar:P,color:S1(S),page:I,here:!1});return{enabled:r,access:m,connection:a,people:R,page:i}}var In,tP,nP,oP,_K,S1,Kp,qpe,SK,rP,Ype,hg=f(()=>{"use strict";In=l(D(),1),tP=l(oo(),1),nP=l(yt(),1),oP=l(Te(),1);wr();_K=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],S1=e=>_K[e%_K.length],Kp=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",qpe=12e3,SK=5e3,rP=(e,t,n)=>Gpe(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,Ype=e=>e?.data?.status});function CK({person:e,size:t=22}){let[n,o]=(0,RK.useState)(!1);return(0,Zn.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":Kp(e.color)},children:e.avatar&&!n?(0,Zn.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function k1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,Zn.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,Nn.sprintf)((0,Nn.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,Zn.jsx)(CK,{person:o,size:16},o.user)),n.length>3&&(0,Zn.jsxs)("small",{children:["+",n.length-3]})]}):null}function EK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,Nn.__)("Another page","spacepress-admin");return(0,Zn.jsx)(ga.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Zn.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,Nn.sprintf)((0,Nn._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,Zn.jsx)(CK,{person:d},d.user)),e.length>3&&(0,Zn.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,Zn.jsxs)(ga.NavigableMenu,{role:"menu","aria-label":(0,Nn.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,Zn.jsxs)(ga.MenuGroup,{label:(0,Nn.sprintf)((0,Nn.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,Zn.jsx)(ga.MenuItem,{onClick:()=>{s(),o(a)},children:(0,Nn.sprintf)((0,Nn.__)("Go to %s","spacepress-admin"),a.name)}),(0,Zn.jsx)(ga.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,Nn.sprintf)((0,Nn.__)("Stop following %s","spacepress-admin"),a.name):(0,Nn.sprintf)((0,Nn.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,Zn.jsx)("p",{className:"studio-hint",children:(0,Nn.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var RK,ga,Nn,Zn,R1=f(()=>{"use strict";RK=l(D(),1),ga=l(rt(),1),Nn=l(Pe(),1);hg();Zn=l(T(),1)});function C1(){return(0,PK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,TK.__)("Unsaved changes","spacepress-admin")})}function Kpe(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function E1({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,IK.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:Kpe(e,t)},onLoad:i=>n?.(i.currentTarget)})}var TK,PK,IK,T1=f(()=>{"use strict";TK=l(Pe(),1),PK=l(T(),1),IK=l(D(),1)});function Jpe(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(Zpe,(c,p)=>Number(p)*P1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function Qpe(e){let t=e.contentDocument?.documentElement;if(!t)return P1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(Xpe,Math.max(120,Math.ceil(o)))}function iP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,Jpe(n,i),t(Qpe(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,p=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},u=new MutationObserver(p);u.observe(n.body,{childList:!0,subtree:!0}),p();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),u.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function NK(e,t,n,o){let[r,i]=(0,bg.useState)(null),[s,a]=(0,bg.useState)(null);return(0,bg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,p=c.createElement("style");p.dataset.studio="",p.textContent=eue,c.head.append(p);let u=iP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(w),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),w=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(w),u(),p.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var bg,P1,Xpe,Zpe,gs,eue,sP=f(()=>{"use strict";bg=l(D(),1),P1=640,Xpe=2e4,Zpe=/(-?\d*\.?\d+)[sld]?vh\b/g;gs="var(--studio-line, 1.5px)",eue=`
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
`});function nue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,AK.useDispatch)(OK.store),r=e.path===null?"":e.link,i=(0,MK.useCopyToClipboard)(r,()=>void o((0,Jn.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Vt.jsxs)("div",{className:"studio-board__tools",children:[(0,Vt.jsx)(gt,{icon:Xd,size:16,label:(0,Jn.sprintf)((0,Jn.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Vt.jsx)(gt,{ref:i,icon:$f,size:16,label:(0,Jn.sprintf)((0,Jn.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Vt.jsx)(hs.DropdownMenu,{icon:AC,label:(0,Jn.sprintf)((0,Jn.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Vt.jsxs)(hs.MenuGroup,{children:[r&&(0,Vt.jsx)(hs.MenuItem,{icon:$i,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,Jn.__)("Open live page","spacepress-admin")}),(0,Vt.jsx)(hs.MenuItem,{icon:Xd,iconPosition:"left",onClick:()=>{s(),t()},children:(0,Jn.__)("Preview","spacepress-admin")}),n&&(0,Vt.jsx)(hs.MenuItem,{icon:or,iconPosition:"left",onClick:()=>{s(),n()},children:(0,Jn.__)("Page settings","spacepress-admin")})]})})]})}function oue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:p,open:u,preview:m,openTools:g}){let[h,w]=(0,Cl.useState)(P1),b=(0,Cl.useRef)(void 0);(0,Cl.useEffect)(()=>()=>b.current?.(),[]);let x=s??h;return(0,Cl.useEffect)(()=>p(e.key,x),[p,e.key,x]),(0,Vt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:tue(t,x),"aria-label":e.title,children:[(0,Vt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Vt.jsx)(hs.Icon,{icon:Gi,size:15}),(0,Vt.jsx)("span",{className:"studio-board__name",children:e.title}),d&&(0,Vt.jsx)(C1,{}),(0,Vt.jsx)(k1,{people:c,page:e.key}),e.path===null&&(0,Vt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,Jn.__)("Scheduled","spacepress-admin"):(0,Jn.__)("Draft","spacepress-admin")}),(0,Vt.jsx)(nue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,Vt.jsxs)("div",{className:"studio-board__sheet",children:[(0,Vt.jsx)(E1,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:h},onLoad:y=>{b.current?.(),b.current=iP(y,w)}}),(!i||!a)&&(0,Vt.jsx)("button",{type:"button",onClick:y=>{let k=y.currentTarget.getBoundingClientRect();u(y.detail?(y.clientY-k.top)/k.height*x:0)},"aria-label":(0,Jn.sprintf)((0,Jn.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function LK({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:p,preview:u,openTools:m}){let{pages:g,key:h,unsaved:w}=e,b=(0,Cl.useRef)(new Map),x=y=>((!i||y.key!==h||!b.current.has(y.key))&&b.current.set(y.key,a(y)),b.current.get(y.key)??null);return(0,Vt.jsx)(Vt.Fragment,{children:g.map((y,k)=>(o||y.key===h)&&(0,Vt.jsx)(oue,{page:y,index:o?k:0,copy:x(y),home:y.path!==null&&y.path===t,width:r,active:y.key===h,editorHeight:y.key===h?s:void 0,editable:n.editable,unsaved:w.has(y.key),people:d,onHeight:c,open:v=>p(y,k,v),preview:()=>u(y),openTools:m},y.key))})}var Cl,hs,MK,AK,Jn,OK,Vt,tue,DK=f(()=>{"use strict";Cl=l(D(),1),hs=l(rt(),1),MK=l(tr(),1),AK=l(Te(),1),Jn=l(Pe(),1);Ge();OK=l(fo(),1);R1();T1();sP();as();Vt=l(T(),1),tue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as rue}from"@spacepress-admin/admin-toolkit";function BK({versions:e,close:t}){let[n]=(0,xg.useState)(e.draft),[o,r]=(0,xg.useState)(()=>e.versions.find(({id:p})=>p===n?.id)?.chat??[]),[i,s]=(0,xg.useState)(!1),[a,d]=(0,xg.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,VK.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(p){d(rue(p,(0,ha.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,ba.jsxs)(xa.Modal,{title:(0,ha.sprintf)((0,ha.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,ba.jsx)("p",{children:(0,ha.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,ba.jsx)(xa.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:p,title:u})=>(0,ba.jsx)(xa.CheckboxControl,{__nextHasNoMarginBottom:!0,label:u||(0,ha.__)("(no title)","spacepress-admin"),checked:o.includes(p),disabled:i,onChange:m=>r(m?[...o,p]:o.filter(g=>g!==p))},p)),(0,ba.jsxs)("footer",{children:[(0,ba.jsx)(xa.Button,{variant:"tertiary",onClick:t,children:(0,ha.__)("Cancel","spacepress-admin")}),(0,ba.jsx)(xa.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,ha.__)("Use these pages","spacepress-admin")})]})]})}var xg,VK,xa,ha,ba,HK=f(()=>{"use strict";xg=l(D(),1),VK=l(oo(),1),xa=l(rt(),1),ha=l(Pe(),1),ba=l(T(),1)});import{unlock as iue}from"@spacepress-admin/admin-toolkit";function sue(){let e=(0,UK.useSelect)(n=>n(I1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!FK)return null;let t=e.split(" ");return(0,Ct.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Ct.jsx)(FK.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function WK({notes:e}){return e.supported?(0,Ct.jsx)(gt,{icon:eC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,Wt.sprintf)((0,Wt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,Wt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Ct.jsx)("small",{children:e.waiting})}):null}function $K({notes:e,comments:t,room:n}){let[o,r]=(0,jK.useState)("notes");return e.open?(0,Ct.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,Wt.__)("Notes and comments","spacepress-admin"),children:[(0,Ct.jsxs)("header",{children:[t?(0,Ct.jsx)(aa,{label:(0,Wt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,Wt.__)("Editor notes","spacepress-admin"),content:(0,Wt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,Wt.__)("Page comments","spacepress-admin"),content:(0,Wt.__)("Page comments","spacepress-admin")}]}):(0,Ct.jsx)("strong",{children:(0,Wt.__)("Editor notes","spacepress-admin")}),(0,Ct.jsx)(gt,{icon:js,label:(0,Wt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Ct.jsxs)("div",{className:"studio-notes__comments",children:[(0,Ct.jsx)("p",{children:(0,Wt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Ct.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Ct.jsx)(zK.Icon,{icon:$i,size:16}),(0,Wt.__)("Open page comments","spacepress-admin")]})]}):(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Ct.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Ct.jsxs)("p",{children:[(0,Wt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Ct.jsx)("div",{children:(0,Ct.jsx)("button",{type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,Wt.__)("Attach to what is selected","spacepress-admin"):(0,Wt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.sprintf)((0,Wt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("About the whole page.","spacepress-admin")}),(0,Ct.jsx)(sue,{}),!e.total&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Ct.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var jK,I1,zK,UK,Wt,Ct,FK,aP=f(()=>{"use strict";jK=l(D(),1),I1=l(rn(),1),zK=l(rt(),1),UK=l(Te(),1),Wt=l(Pe(),1);Ge();as();Ct=l(T(),1),{NoteIconSlotFill:FK}=iue(I1.privateApis)});function Xp(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function aue(e,{doc:t,Y:n},o){let r=e.select(cP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let p=s&&c<s.length?s.get(c):void 0;if(!s||!p)return null;if(d===a.length-1)return i&&p.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=p.get("innerBlocks")}return null}function YK(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!lP(a.get(0))){let m=s.type;for(;m&&!(lP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=GK(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!lP(m))break;a=m.parent,d=GK(a,m)}let p=e.select(cP.store),u="";for(let m of c){let g=p.getBlockOrder(u)[m];if(!g)return null;u=g}return o&&p.getBlockName(u)!==o?null:u}function GK(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function dP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&aue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(yg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:wg(d)},x:qK(o,c.left,c.width),y:qK(r,c.top,c.height)}}function M1(e,t,n,{block:o,name:r,field:i}){let s=YK(e,t,o,r),a=s&&vg(n,s);return a?i===void 0?a:Xp(a,i):null}function _g(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?YK(e,t,o):n?.startEndpoint?_g(e,t,n.startEndpoint):null}function fP(e,{field:t,words:n,length:o}){if(!t)return null;let r=Xp(e,t),i=pP(t);if(!i||!n||N1(r)===n)return r;let[,s,,a=""]=i,d=uP(e,s),c=Array.from({length:d},(p,u)=>Xp(e,`${s}.${u}${a}`)).filter(p=>N1(p)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var cP,yg,wg,vg,lP,qK,N1,pP,uP,Sg=f(()=>{"use strict";cP=l(rn(),1),yg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",wg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";vg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);lP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;qK=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;N1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),pP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),uP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>wg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function XK(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function uue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let p of o.getClientRects())if(i>=p.left&&i<=p.right&&r>=p.top&&r<=p.bottom)return!0}}return!1}function JK({page:e,body:t,stage:n,me:o}){let r=(0,A1.useRef)(null),i=(0,ZK.useRegistry)();return(0,A1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,u=0,m=(x,y)=>{let k=Zp("studio-pointer",s);k.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${lue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=Zp("studio-pointer__name",k),R=Zp("studio-beside",s),S=Zp("studio-face",R),C=Zp("studio-beside__name",R),P=Zp("studio-their-field",s);v.textContent=C.textContent=R.title=x,S.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let I of[k,R,P])I.style.setProperty("--person",y),I.style.setProperty("--person-ink",Kp(y));return{pointer:k,flag:v,badge:R,label:C,field:P,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let y of[x.pointer,x.badge,x.field])y.remove()};function h(x){p=0;let y=Go(e),k=y?Ea(e,o):[];for(let[N,L]of d)k.some(j=>j.client===N)||(g(L),d.delete(N));if(!y||!k.length)return;let v=Math.min(.05,u?(x-u)/1e3:.016);u=x;let R=s.getBoundingClientRect(),S=a.getBoundingClientRect(),C=S.width/(a.offsetWidth||1),P=n.getBoundingClientRect(),I=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],N=>N.getBoundingClientRect()).filter(N=>N.width&&N.top<P.top+200),O=Array.from(n.querySelectorAll(".studio-board"),N=>N.getBoundingClientRect()).filter(N=>N.left>S.right),_=Math.min(P.right,...[...I,...O].map(N=>N.left)),M=_-S.right,E=N=>{let j=(N&&M1(i,y,t,N))?.getBoundingClientRect();return j&&j.width?{left:S.left+j.left*C,top:S.top+j.top*C,width:j.width*C,height:j.height*C}:null},A=new Map;for(let{client:N,info:L,shared:j,selection:B}of k){let H=S1(L.id??N),V=d.get(N);V||d.set(N,V=m(L.name,H));let W=E(j?.pointer);if(W&&j?.pointer){let J=W.left+W.width*j.pointer.x-R.left,q=W.top+W.height*j.pointer.y-R.top,ce=JSON.stringify(j.pointer);if(ce!==V.anchor){V.anchor=ce,V.moved=x;let ye=V.flag.offsetWidth;V.side=cue.find(([Ce,le,he])=>{let re=J+R.left+(Ce.endsWith("left")?le-ye:le),_e=q+R.top+he;if(re<P.left||re+ye>_||_e<P.top)return!1;let de=(Z,fe)=>[(Z-S.left)/C,(fe-S.top)/C],[Y,pe]=de(re,_e),[Q,we]=de(re+ye,_e+20);return!uue(t.ownerDocument,{left:Y,top:pe,right:Q,bottom:we},5/C)})?.[0]??null,V.pointer.dataset.side=V.side??""}!V.shown||c.matches?Object.assign(V,{x:J,y:q,vx:0,vy:0,shown:!0}):([V.x,V.vx]=XK(V.x,V.vx,J,v),[V.y,V.vy]=XK(V.y,V.vy,q,v));let ie=V.y<P.top-R.top||V.y>P.bottom-R.top||V.x>P.right-R.left||V.x<0;V.pointer.hidden=ie,V.pointer.style.transform=`translate(${V.x}px, ${V.y}px)`,V.pointer.dataset.kind=j.touch?"touch":"mouse",V.pointer.toggleAttribute("data-named",V.side!==null&&x-V.moved<KK),V.pointer.toggleAttribute("data-resting",x-V.moved>due)}else V.pointer.hidden=!0,V.shown=!1;let U=E(j?.focus);V.field.hidden=!U,U&&Object.assign(V.field.style,{transform:`translate(${U.left-R.left-4}px, ${U.top-R.top-4}px)`,width:U.width+8+"px",height:U.height+8+"px"});let X=_g(i,y,B),z=X?vg(t,X)?.getBoundingClientRect():void 0,G=U??(z&&{left:0,top:S.top+z.top*C,width:0,height:z.height*C});if(X!==V.block&&(V.block=X,V.since=x),V.badge.hidden=!G,G){let J=Math.max(P.top+50,Math.min(G.top,P.bottom-30)),q=G.top+G.height<P.top+50||G.top>P.bottom-20,ce=Math.round(G.top),ie=A.get(ce)??0;A.set(ce,ie+1),V.badge.hidden=q,V.badge.dataset.kind=M>=mP?"face":"bar",V.badge.toggleAttribute("data-named",M>=pue&&x-V.since<KK),V.badge.style.transform=M>=mP?`translate(${S.right-R.left+5}px, ${J-R.top+ie*24}px)`:`translate(${(M>=6?S.right+2+ie*4:Math.max(P.left,S.left-5-ie*4))-R.left}px, ${G.top-R.top}px)`,V.badge.style.height=M>=mP?"":G.height+"px"}}p=requestAnimationFrame(h)}let w=()=>{p||=requestAnimationFrame(h)};w();let b=Ts(w);return()=>{b(),cancelAnimationFrame(p);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,QK.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var A1,ZK,QK,lue,cue,KK,due,mP,pue,Zp,eX=f(()=>{"use strict";A1=l(D(),1),ZK=l(Te(),1);Sg();wr();hg();QK=l(T(),1),lue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",cue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],KK=1600,due=5e3,mP=28,pue=92,Zp=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function nX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,O1.useRegistry)(),{createInfoNotice:d}=(0,O1.useDispatch)(tX.store),[c,p]=(0,Oo.useState)(null),{pages:u,key:m,open:g,loading:h}=n,w=c?e.find(({user:I})=>I===c.user):void 0,b=(0,Oo.useRef)({name:""});w&&(b.current.name=w.name);let x=(0,Oo.useCallback)(I=>{p(null),I&&d(I,{type:"snackbar",id:"studio-follow"})},[d]),y=(0,Oo.useCallback)((I,O)=>{let _=Go(m),M=_&&Ea(m,t).find(({client:N,info:L})=>(L.id??N)===I);if(!_||!M||!o)return;let{view:E,pointer:A}=M.shared??{};for(let N of O?[E,A]:[A,E]){let L=N&&M1(a,_,o,N)?.getBoundingClientRect();if(N&&L)return L.top+L.height*N.y;let j=_g(a,_,M.selection),B=j?vg(o,j)?.getBoundingClientRect():void 0;if(B)return B.top}},[m,t,o,a]);(0,Oo.useEffect)(()=>{c&&!w&&x((0,kg.sprintf)((0,kg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,w,x]);let k=w?.page,v=(0,Oo.useRef)(null);(0,Oo.useEffect)(()=>{if(!c||!k||k===m){v.current=null;return}if(v.current===k)return;let I=u.find(O=>O.key===k);I?(v.current=k,g(I)):h||x((0,kg.__)("That page is not in this list.","spacepress-admin"))},[c,k,m,u,g,h,x]);let{show:R}=i,S=(0,Oo.useRef)(R);S.current=R,(0,Oo.useEffect)(()=>{if(!c||k!==m||!r)return;let I,O=()=>{let E=y(c.user,c.stay);E===void 0||I!==void 0&&Math.abs(E-I)<24||(I=E,S.current(s,E),c.stay||p(null))};O();let _=c.stay?0:window.setTimeout(()=>p(null),1500),M=Ts(O);return()=>{clearTimeout(_),M()}},[c,k,m,r,s,y]);let C=c?.stay?c.user:null,P=i.stage;return(0,Oo.useEffect)(()=>{if(C===null)return;let I=M=>{M instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(M.key)||x()},O=o?.ownerDocument,_=[window,O].filter(M=>!!M);for(let M of _)M.addEventListener("keydown",I,!0);for(let M of[P,O])for(let E of["wheel","touchmove","pointerdown"])M?.addEventListener(E,I,{capture:!0,passive:!0});return()=>{for(let M of _)M.removeEventListener("keydown",I,!0);for(let M of[P,O])for(let E of["wheel","touchmove","pointerdown"])M?.removeEventListener(E,I,!0)}},[C,o,P,x]),{following:C!==null&&w?w:null,go:({user:I})=>p({user:I,stay:!1}),follow:I=>I?p({user:I.user,stay:!0}):x()}}var Oo,O1,kg,tX,oX=f(()=>{"use strict";Oo=l(D(),1),O1=l(Te(),1),kg=l(Pe(),1),tX=l(fo(),1);Sg();wr()});import{errorMessage as fue,unlock as lX}from"@spacepress-admin/admin-toolkit";function cX({on:e,postType:t,postId:n,body:o}){let r=(0,ur.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,ur.useDispatch)(aX.store),a=t===rX,d=(0,ur.useSelect)(_=>{let M=e&&_(Rg.store).getPostType(t)?.supports?.editor;return Array.isArray(M)&&M.some(E=>E.notes)},[e,t]),c=(0,ur.useSelect)(_=>_(iX).getActiveComplementaryArea("core")===D1,[])&&e&&d,p=(0,ur.useSelect)(_=>d&&Number(n)?_(Rg.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,Fn.useEffect)(()=>{if(!d||!Number(n))return;let _=`${t}/${n}`,M=new Map,E=!0,A=()=>{let N=!1;for(let{client:L,shared:j}of Ea(_,void 0))N||=!E&&j?.notes!==void 0&&M.get(L)!==j.notes,M.set(L,j?.notes);E=!1,N&&r.dispatch(Rg.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return A(),Ts(A)},[d,t,n,r]);let u=(0,Fn.useMemo)(()=>(p??[]).filter(({parent:_,status:M})=>!_&&M!=="trash"),[p]),m=u.filter(({status:_})=>_==="hold").length,g=(0,ur.useSelect)(_=>lX(_(B1.store)).getSelectedNote?.(),[]),h=(0,Fn.useCallback)(_=>{let M=r.dispatch(iX);_?M.enableComplementaryArea("core",D1):M.disableComplementaryArea("core")},[r]),w=(0,Fn.useCallback)((_,M,E=!1)=>{let A=r.dispatch(bs.store);A.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),A.updateBlockAttributes(_,M),E||A.__unstableMarkLastChangeAsPersistent()},[r]);(0,Fn.useEffect)(()=>{if(!e||!d||a||!o)return;let _=r.select(bs.store),M=()=>{let N=new Map,L=_.getClientIdsWithDescendants();for(let j of L)for(let B of Jp(_.getBlockAttributes(j)))N.set(B,[...N.get(B)??[],j]);return{ids:new Set(L),found:N}},E=M(),A=_.getBlocks();return r.subscribe(()=>{if(_.getBlocks()===A)return;A=_.getBlocks();let N=E;E=M();for(let[L,j]of E.found){let B=j.filter(W=>N.ids.has(W));if(!B.length||B.length===j.length)continue;let H=j.filter(W=>sX(_.getBlockAttributes(W),L)),V=H.some(W=>B.includes(W))||!H.length?B:H;for(let W of j){if(V.includes(W))continue;let U=_.getBlockAttributes(W),X=Object.fromEntries(Object.entries(U).flatMap(([z,G])=>z!=="metadata"&&sX({value:G},L)?[[z,String(G).replace(new RegExp(`<mark[^>]*data-id="${L}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));w(W,{...X,metadata:gP(U,Jp(U).filter(z=>z!==L))})}}},bs.store)},[e,d,a,o,r,w]);let b=(0,ur.useSelect)(_=>a?_(bs.store).getBlockOrder()[0]??null:null,[a]),x=(0,ur.useSelect)(_=>b?Jp(_(bs.store).getBlockAttributes(b)).join():"",[b]);(0,Fn.useEffect)(()=>{if(!e||!b||!p||!o)return;let _=u.map(({id:E})=>E),M=r.select(bs.store).getBlockAttributes(b);M&&Jp(M).join()!==_.join()&&w(b,{metadata:gP(M,_)},!0),u1(r,rX,n)},[e,b,p,o,u,x,r,w,n]);let[y,k]=(0,Fn.useState)(null);(0,Fn.useEffect)(()=>{let _=o?.ownerDocument;if(!e||!a||!_)return k(null);let M=E=>{let A=E.target.closest?.(yg);k(A?wg(A):null)};return _.addEventListener("click",M,!0),()=>_.removeEventListener("click",M,!0)},[e,a,o]),(0,Fn.useEffect)(()=>{if(!(!e||!a||!o))return Cg=()=>{let _=y?Xp(o,y):null,M=_&&wg(_);if(!M)return null;let E=pP(M);return{field:M,words:N1(_),label:_.getAttribute("aria-label")?.slice(0,200)||void 0,...E&&{length:uP(o,E[1])}}},()=>{Cg=null}},[e,a,o,y]);let v=u.find(({id:_})=>_===g),R=v?.meta?._sp_note_target,S=(0,ur.useSelect)(_=>{let M=_(bs.store);return v&&!a?M.getClientIdsWithDescendants().some(E=>Jp(M.getBlockAttributes(E)).includes(v.id)):!0},[v,a]),C=(0,Fn.useRef)(null),P=v?a?R?.field?o&&fP(o,R)?"here":"lost":"page":S?"here":"lost":null;(0,Fn.useEffect)(()=>{if(!c||!a||!o||!R&&!y)return;let _=()=>{let E=R?fP(o,R):Xp(o,y);E!==C.current&&(C.current?.removeAttribute("data-studio-noted"),E?.setAttribute("data-studio-noted",""),C.current=E)};_();let M=new MutationObserver(_);return M.observe(o,{childList:!0,subtree:!0}),()=>{M.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,R,y]);let I=(0,ur.useSelect)(_=>_(bs.store).getSelectedBlockClientId(),[]),O=(0,Fn.useCallback)(async()=>{if(!(!v||!I))try{if(a){let _=Cg?.();if(!_?.field)throw new Error((0,L1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Rg.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:_}},{throwOnError:!0})}else{let _=r.select(bs.store).getBlockAttributes(I);w(I,{metadata:gP(_,[...Jp(_),v.id])})}s((0,L1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(_){i(fue(_,(0,L1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,I,a,r,w,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:u.length,react:a,place:P,label:R?.label??R?.words,reattach:I&&(!a||y)?O:null}}var Fn,V1,bs,Rg,ur,B1,L1,aX,D1,rX,iX,Jp,gP,sX,mue,gue,Cg,dX=f(()=>{"use strict";Fn=l(D(),1),V1=l(oo(),1),bs=l(rn(),1),Rg=l(yt(),1),ur=l(Te(),1),B1=l(Ur(),1),L1=l(Pe(),1),aX=l(fo(),1);Sg();wr();ag();D1="edit-post/collab-history-sidebar",rX="sp_tsx_page",{interfaceStore:iX}=lX(B1.privateApis),Jp=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},gP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},sX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),mue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,gue=e=>e.replace(mue,"");V1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:gue(n.content)}}:e)});Cg=null;V1.default.use((e,t)=>{let n=e.data,o=Cg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Cg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});V1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(gI,()=>{}),n})});function fX({on:e,page:t,body:n,stage:o}){let r=(0,uX.useRegistry)();(0,pX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,c=0,p=0,u=0,m={pointer:"null",view:"null",focus:"null"},g=(O,_,M=!1)=>{let E=JSON.stringify(_);m[O]!==E&&(m[O]=E,h0({[O]:_,...O==="pointer"&&{touch:M||void 0}}))},h=(O,_)=>{let M=Go(t),E=a.getBoundingClientRect(),A=E.width/(a.offsetWidth||1),N={x:(O-E.left)/A,y:(_-E.top)/A};return M?dP(r,M,i.elementFromPoint(N.x,N.y),N.x,N.y):null},w=(O,_)=>{for(let M of[0,16,-16,40,-40,90]){let E=h(O,_+M);if(E)return E}return null},b=()=>{p=0,g("pointer",d&&w(d.x,d.y),c>0)},x=()=>{p||=window.setTimeout(b,hue)},y=O=>{let _=a.getBoundingClientRect(),M=_.width/(a.offsetWidth||1),E=O.pointerType==="touch";E&&O.type==="pointermove"||(d={x:_.left+O.clientX*M,y:_.top+O.clientY*M},clearTimeout(c),c=E?window.setTimeout(k,xue):0,x())},k=()=>{d=null,c=0,clearTimeout(p),p=0,g("pointer",null)},v=O=>{!O.relatedTarget&&O.pointerType!=="touch"&&k()},R=()=>{document.visibilityState==="hidden"&&k()},S=()=>{let O=i.activeElement?.closest(yg),_=Go(t);g("focus",O&&_?dP(r,_,O,0,0):null)},C=()=>{u=0;let O=o.getBoundingClientRect(),_=a.getBoundingClientRect();g("view",w(_.left+_.width/2,O.top+O.height/3))},P=()=>{d&&x(),u||=window.setTimeout(C,bue)};i.addEventListener("pointermove",y,{passive:!0}),i.addEventListener("pointerdown",y,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",R),i.addEventListener("focusin",S),i.addEventListener("focusout",S),o.addEventListener("scroll",P,{passive:!0}),s.addEventListener("blur",k);let I=new ResizeObserver(P);return I.observe(a),P(),S(),()=>{clearTimeout(p),clearTimeout(c),clearTimeout(u),i.removeEventListener("pointermove",y),i.removeEventListener("pointerdown",y),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",R),i.removeEventListener("focusin",S),i.removeEventListener("focusout",S),o.removeEventListener("scroll",P),s.removeEventListener("blur",k),I.disconnect(),h0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var pX,uX,hue,bue,xue,mX=f(()=>{"use strict";pX=l(D(),1),uX=l(Te(),1);Sg();wr();hue=80,bue=250,xue=1500});import{useNavigate as yue}from"@wordpress/route";function bX({close:e}){let t=yue(),[n,o]=(0,H1.useState)([]);return(0,H1.useEffect)(()=>{let r=new AbortController;return(0,gX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,hP.jsx)(F1.MenuGroup,{label:(0,hX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,hP.jsx)(F1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var H1,gX,F1,hX,hP,xX=f(()=>{"use strict";H1=l(D(),1),gX=l(oo(),1),F1=l(rt(),1),hX=l(Pe(),1),hP=l(T(),1)});import{useNavigate as wue}from"@wordpress/route";function xP({label:e,children:t}){return(0,Ie.jsx)($t.NavigableMenu,{role:"menu","aria-label":e,children:t})}function vue({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,ge.__)("No access","spacepress-admin"),info:(0,ge.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,ge.__)("Reconnecting","spacepress-admin"),info:(0,ge.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,ge.__)("Saving paused","spacepress-admin"),info:(0,ge.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,ge.__)("Syncing\u2026","spacepress-admin"),info:(0,ge.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,ge.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,ge.sprintf)((0,ge.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,ge.sprintf)((0,ge.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(Sn)?(0,ge.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,ge.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,ge.sprintf)((0,ge.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,ge.sprintf)((0,ge.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,vX(s.createdAt)),(0,ge.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,ge.__)("Published","spacepress-admin"),info:t?(0,ge.sprintf)((0,ge.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,ge.__)("This is what visitors see.","spacepress-admin")}}function _ue(e=[]){let t=e.length-2;return t>1?(0,ge.sprintf)((0,ge.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function Sue({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=wue(),{draft:s,live:a,unsaved:d,versions:c}=e,p=s?.number??a,u=!!s&&c.find(({id:k})=>k===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,ge.__)("Unsaved","spacepress-admin"),saved:(0,ge.__)("Saved privately","spacepress-admin"),live:(0,ge.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,ge.sprintf)((0,ge.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,ge.__)("Only you see these changes.","spacepress-admin"),saved:(0,ge.sprintf)((0,ge.__)("Version %d is private. Visitors see the live pages.","spacepress-admin"),p??0),live:p?(0,ge.sprintf)((0,ge.__)("Version %d is what visitors see.","spacepress-admin"),p):(0,ge.__)("This is what visitors see.","spacepress-admin")}[m],{state:w,label:b,info:x}=e.shared||e.hold==="access"?vue(e):{state:m,label:g,info:h},y=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(Op,{label:(0,ge.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)($t.Dropdown,{popoverProps:{...bP,placement:"bottom-end"},renderToggle:({isOpen:k,onToggle:v})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":k,"aria-label":`${b}. ${x}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":w}),(0,Ie.jsx)("span",{children:n&&w==="saved"?e.shared?yX(p??0):(0,ge.__)("Private","spacepress-admin"):b}),(0,Ie.jsx)($t.Icon,{icon:nr,size:16})]}),renderContent:({onClose:k})=>(0,Ie.jsx)(xP,{label:(0,ge.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)($t.MenuGroup,{label:x,children:[c.map(v=>(0,Ie.jsx)($t.MenuItem,{info:[v.number===a?(0,ge.__)("Live","spacepress-admin"):v.state==="published"?(0,ge.__)("Published earlier","spacepress-admin"):(0,ge.__)("Not published","spacepress-admin"),v.author,vX(v.createdAt),e.shared&&_ue(v.pages)].filter(Boolean).join(", "),onClick:()=>{k(),i({to:"/reviews/"+v.id})},children:yX(v.number)},v.id)),u&&(0,Ie.jsx)($t.MenuItem,{onClick:()=>{k(),o()},children:(0,ge.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)($t.MenuItem,{icon:$i,iconPosition:"left",onClick:()=>{k(),y()},children:(0,ge.__)("View live page","spacepress-admin")}),!c.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,ge.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(gt,{icon:KC,label:(0,ge.__)("View live page","spacepress-admin"),onClick:y})]})}function kue({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Pg.useDispatch)(Eg.store),{hasUndo:r,hasRedo:i}=(0,Pg.useSelect)(y=>({hasUndo:y(Eg.store).hasUndo(),hasRedo:y(Eg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:p,review:u,dismiss:m}=e,g=!!e.hold,h=(0,Tg.useRef)(null),w=(0,Tg.useRef)(null);(0,Tg.useEffect)(()=>{c&&w.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,ge.__)("Saving","spacepress-admin"):a==="publish"?(0,ge.__)("Publishing","spacepress-admin"):s?(0,ge.__)("Save Version","spacepress-admin"):d?(0,ge.__)("Review & publish","spacepress-admin"):c?(0,ge.__)("Live","spacepress-admin"):(0,ge.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(Op,{label:(0,ge.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(gt,{icon:u5,label:(0,ge.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(gt,{icon:qC,label:(0,ge.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ie.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:y=>{y.detail<2&&(s?p():d?u():x())},children:b}),(0,Ie.jsx)($t.Dropdown,{popoverProps:{...bP,placement:"bottom-end"},renderToggle:({isOpen:y,onToggle:k})=>(0,Ie.jsx)("button",{type:"button","aria-label":(0,ge.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":y,disabled:!!a,onClick:k,children:(0,Ie.jsx)($t.Icon,{icon:nr,size:16})}),renderContent:({onClose:y})=>(0,Ie.jsxs)(xP,{label:(0,ge.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)($t.MenuItem,{icon:Lr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{y(),u()},children:s?(0,ge.__)("Save and review to publish","spacepress-admin"):(0,ge.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:$i,iconPosition:"left",disabled:!t,onClick:()=>{y(),x()},children:(0,ge.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ie.jsxs)($t.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,ge.sprintf)((0,ge.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ie.jsx)("p",{children:c.hidden.length?(0,ge.sprintf)((0,ge.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,ge.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)("button",{ref:w,type:"button",className:"studio-action",onClick:x,children:(0,ge.__)("Open","spacepress-admin")})]})]})}function _X({back:e,previewing:t,setPreviewing:n,phone:o,setPhone:r,outline:i,setOutline:s,all:a,setAll:d,many:c,narrow:p,versions:u,liveUrl:m,shareable:g,share:h,openTools:w,people:b,pages:x,follow:y,notes:k,chat:v}){let R=(0,Pg.useSelect)(C=>C(Eg.store).getEntityRecord("root","__unstableBase",void 0),[]),S=(0,wX.decodeEntities)(R?.name??"")||(0,ge.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,ge.__)("Page tools","spacepress-admin"),children:[(0,Ie.jsxs)(Op,{label:(0,ge.__)("Space","spacepress-admin"),className:"studio-space",children:[e,(0,Ie.jsx)($t.Dropdown,{popoverProps:bP,renderToggle:({isOpen:C,onToggle:P})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:P,"aria-haspopup":"true","aria-expanded":C,children:[(0,Ie.jsx)("span",{children:S}),(0,Ie.jsx)($t.Icon,{icon:nr,size:16})]}),renderContent:({onClose:C})=>{let P=I=>()=>{C(),I()};return(0,Ie.jsxs)(xP,{label:S,children:[(0,Ie.jsxs)($t.MenuGroup,{children:[c&&(0,Ie.jsx)($t.MenuItem,{icon:Jf,iconPosition:"left",onClick:P(()=>d(!a)),children:a?(0,ge.__)("Edit one page","spacepress-admin"):(0,ge.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:JC,iconPosition:"left",disabled:!g,onClick:P(h),children:(0,ge.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:or,iconPosition:"left",onClick:P(w),children:(0,ge.__)("Editing tools","spacepress-admin")})]}),(0,Ie.jsx)(bX,{close:C})]})}}),(0,Ie.jsx)(gt,{icon:oC,label:(0,ge.__)("Pages and sections","spacepress-admin"),pressed:i,"data-studio-outline":!0,disabled:t,onClick:()=>s(!i)})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(Op,{label:(0,ge.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(aa,{label:(0,ge.__)("Mode","spacepress-admin"),value:t?"preview":"edit",onChange:C=>n(C==="preview"),options:[{value:"edit",label:(0,ge.__)("Edit","spacepress-admin"),content:(0,ge.__)("Edit","spacepress-admin")},{value:"preview",label:(0,ge.__)("Preview","spacepress-admin"),content:(0,ge.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(Op,{label:(0,ge.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(gt,{icon:Aq,label:(0,ge.__)("Desktop","spacepress-admin"),pressed:!o,onClick:()=>r(!1)}),(0,Ie.jsx)(gt,{icon:MC,label:(0,ge.__)("Phone","spacepress-admin"),pressed:o,onClick:()=>r(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),u.supported&&(0,Ie.jsxs)(Sue,{versions:u,liveUrl:m,narrow:p,chat:v,children:[(0,Ie.jsx)(EK,{people:b,pages:x,following:y.following?.user??null,go:y.go,follow:y.follow}),!t&&(0,Ie.jsx)(WK,{notes:k})]}),(0,Ie.jsx)(kue,{versions:u,homeUrl:R?.home})]})}var Tg,$t,Eg,Pg,wX,ge,Ie,bP,yX,vX,SX=f(()=>{"use strict";Tg=l(D(),1),$t=l(rt(),1),Eg=l(yt(),1),Pg=l(Te(),1),wX=l(av(),1),ge=l(Pe(),1);Ge();xX();wr();aP();R1();as();Ie=l(T(),1),bP={placement:"bottom-start",offset:6,className:"studio-menu"};yX=e=>(0,ge.sprintf)((0,ge.__)("Version %d","spacepress-admin"),e);vX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function Qp(e,t,n){let[o,...r]=t,i={...e},s=r.length?Qp(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function kX(e){let n=Object.values((0,fr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,fr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,fr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,fr.hasBlockSupport)(e,"typography.textAlign"),color:(0,fr.hasBlockSupport)(e,"color")&&(0,fr.hasBlockSupport)(e,"color.text",!0),background:(0,fr.hasBlockSupport)(e,"color")&&(0,fr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,fr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,fr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:yP(e,"spacing.padding","top"),sides:yP(e,"spacing.padding","left"),gap:yP(e,"spacing.margin","bottom")}}function RX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=vP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function _P(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var fr,Ig,yP,wP,ya,vP,CX=f(()=>{"use strict";fr=l(fi(),1);Ig=(e,t)=>t.reduce((n,o)=>n?.[o],e),yP=(e,t,n)=>{let o=(0,fr.hasBlockSupport)(e,t)&&Ig(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};wP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,ya={bold:"core/bold",italic:"core/italic",link:"core/link"},vP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Ng(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function TX(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Rue)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(Cue))continue;let c=t.getComputedStyle(a);o(Ng(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(p=>p.nodeType===Node.TEXT_NODE&&p.nodeValue?.trim())&&o(Ng(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Ng(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,EX);return s.includes("#ffffff")||s.splice(EX-1,1,"#ffffff"),s}function kP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,El.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,El.jsx)("button",{type:"button",className:"is-none","aria-label":(0,SP.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,El.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,El.jsx)(j1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,El.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,SP.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,El.jsx)(j1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var j1,SP,El,Rue,Cue,EX,PX=f(()=>{"use strict";j1=l(rt(),1),SP=l(Pe(),1),El=l(T(),1),Rue=400,Cue='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',EX=5});function Tl({label:e,children:t}){return(0,xe.jsxs)("div",{className:"studio-row",children:[(0,xe.jsx)("span",{"aria-hidden":"true",children:e}),(0,xe.jsx)("div",{children:t})]})}function Mg({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,yo.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,xe.jsx)(Tl,{label:e,children:(0,xe.jsxs)("div",{className:"studio-length",children:[(0,xe.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,xe.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Be.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Eue({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,qc.useSelect)(g=>{let h=g(xi.store).getSelectionStart(),w=g(xi.store).getSelectionEnd();return h.clientId===e&&w.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&w.offset!==void 0?{start:Math.min(h.offset,w.offset),end:Math.max(h.offset,w.offset)}:null},[e,r]),[s,a]=(0,yo.useState)(null),d=String(n[r]??""),c=_P(d,i);if(!c||!NX(t,r))return null;let p=t==="core/button",u=p?String(n.url??""):c.active(ya.link)?.attributes?.url??"",m=g=>{if(p)return o({url:g});let h=_P(d,s);g?o({[r]:h.toggle(ya.link,{url:g})}):h.active(ya.link)&&o({[r]:h.toggle(ya.link)})};return(0,xe.jsx)(Tl,{label:(0,Be.__)("Words","spacepress-admin"),children:(0,xe.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(ya.bold),onClick:()=>o({[r]:c.toggle(ya.bold)}),children:(0,xe.jsx)(xs.Icon,{icon:lC,size:18})}),(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(ya.italic),onClick:()=>o({[r]:c.toggle(ya.italic)}),children:(0,xe.jsx)(xs.Icon,{icon:cC,size:18})}),(0,xe.jsx)(xs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,xe.jsx)("button",{type:"button","aria-label":(0,Be.__)("Link","spacepress-admin"),"aria-pressed":!!u,"aria-expanded":g,onClick:h,children:(0,xe.jsx)(xs.Icon,{icon:$f,size:17})}),renderContent:({onClose:g})=>(0,xe.jsx)(xi.LinkControl,{value:u?{url:u}:void 0,settings:[],forceIsEditingLink:!u,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Tue({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=NX(e,o)&&RX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,xe.jsx)(Tl,{label:(0,Be.__)("Icon","spacepress-admin"),children:(0,xe.jsxs)("div",{className:"studio-pair is-small",children:[(0,xe.jsx)(xs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Be.__)("Change icon","spacepress-admin"):(0,Be.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Be.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,xe.jsx)("div",{className:"studio-symbols",children:vP.map(a=>(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,xe.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Be.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Be.__)("Remove","spacepress-admin")})]})})}function Pue({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,qc.useDispatch)(xi.store),a=_=>void s(e,_),d=(0,yo.useMemo)(()=>kX(t),[t]),[c,p]=(0,yo.useState)([]);(0,yo.useEffect)(()=>p(TX(o)),[o,e]);let[u,m]=(0,yo.useState)({}),{style:g}=n;(0,yo.useEffect)(()=>{let _=()=>{let E=o.querySelector(`[data-block="${e}"]`),A=o.ownerDocument.defaultView;if(!E||!A)return;let N=A.getComputedStyle(wP(E,t)),L=A.getComputedStyle(t==="core/image"||t==="core/button"?E:wP(E,t));m({size:N.fontSize,weight:N.fontWeight,align:N.textAlign,color:N.color,background:N.backgroundColor,corners:N.borderTopLeftRadius,vertical:N.paddingTop,sides:N.paddingLeft,gap:L.marginBottom})};_();let M=setTimeout(_,120);return()=>clearTimeout(M)},[o,e,t,n,r]);let h=(..._)=>a({style:_.reduce((M,[E,A])=>Qp(M,E,A),g)}),w=_=>Math.max(0,Math.round(parseFloat(_??"")||0)),b=(..._)=>M=>h(..._.map(E=>[E,M+"px"])),x=(_,M)=>{let E=Ig(g,_);return typeof E=="string"&&/^#[\da-f]{6}$/i.test(E)?E.toLowerCase():Ng(M??"")},y=(_,M,E)=>a({[M]:void 0,style:Qp(g,["color",_],E)}),k=Number(u.weight)<450?"400":Number(u.weight)<600?"500":"700",v=u.align==="center"?"center":u.align==="right"||u.align==="end"?"right":"left",R=Ig(g,["background","backgroundImage"]),S=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Align","spacepress-admin"),children:(0,xe.jsx)(aa,{label:(0,Be.__)("Align","spacepress-admin"),value:v,onChange:_=>h([["typography","textAlign"],_]),options:[{value:"left",label:(0,Be.__)("Left","spacepress-admin"),content:(0,xe.jsx)(xs.Icon,{icon:gR,size:18})},{value:"center",label:(0,Be.__)("Center","spacepress-admin"),content:(0,xe.jsx)(xs.Icon,{icon:fR,size:18})},{value:"right",label:(0,Be.__)("Right","spacepress-admin"),content:(0,xe.jsx)(xs.Icon,{icon:bR,size:18})}]})}),P=d.color&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Color","spacepress-admin"),children:(0,xe.jsx)(kP,{label:(0,Be.__)("Color","spacepress-admin"),value:x(["color","text"],u.color),colors:c,onChange:_=>y("text","textColor",_)})}),{text:I}=d,O=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,xe.jsxs)(xe.Fragment,{children:[I&&(0,xe.jsxs)("div",{className:"studio-group",children:[d.size&&(0,xe.jsx)(Mg,{label:(0,Be.__)("Size","spacepress-admin"),min:10,max:120,value:w(u.size),onChange:_=>a({fontSize:void 0,style:Qp(g,["typography","fontSize"],_+"px")})}),d.weight&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Weight","spacepress-admin"),children:(0,xe.jsx)(aa,{label:(0,Be.__)("Weight","spacepress-admin"),value:k,onChange:_=>h([["typography","fontWeight"],_]),options:[{value:"400",label:(0,Be.__)("Regular","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Be.__)("Medium","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Be.__)("Bold weight","spacepress-admin"),content:(0,xe.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,xe.jsx)(Eue,{clientId:e,name:t,attributes:n,update:a}),P,(0,xe.jsx)(Tue,{name:t,attributes:n,update:a})]}),O&&(0,xe.jsxs)("div",{className:"studio-group",children:[d.background&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Background","spacepress-admin"),children:(0,xe.jsx)(kP,{none:!0,label:(0,Be.__)("Background","spacepress-admin"),value:x(["color","background"],u.background),colors:c,onChange:_=>y("background","backgroundColor",_)})}),d.picture&&(0,xe.jsx)(Tl,{label:(0,Be.__)("Picture","spacepress-admin"),children:(0,xe.jsxs)("div",{className:"studio-pair is-small",children:[(0,xe.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:R?.url?(0,Be.__)("Replace","spacepress-admin"):(0,Be.__)("Add","spacepress-admin")}),R?.url&&(0,xe.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Be.__)("Remove","spacepress-admin")})]})}),!I&&P,!I&&C,d.corners&&(0,xe.jsx)(Mg,{label:(0,Be.__)("Corners","spacepress-admin"),max:60,value:w(u.corners),onChange:b(["border","radius"])}),d.vertical&&(0,xe.jsx)(Mg,{label:(0,Be.__)("Top, bottom","spacepress-admin"),max:160,value:w(u.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,xe.jsx)(Mg,{label:(0,Be.__)("Sides","spacepress-admin"),max:160,value:w(u.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)(Mg,{label:(0,Be.__)("Gap below","spacepress-admin"),max:200,value:w(u.gap),onChange:b(["spacing","margin","bottom"])})}),S&&(I||O||d.gap)&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Be.__)("Reset Style","spacepress-admin")})})]})}function MX({body:e,index:t,height:n,locked:o,field:r,narrow:i}){let{selectBlock:s,clearSelectedBlock:a,moveBlocksUp:d,moveBlocksDown:c,duplicateBlocks:p,removeBlock:u,updateBlockAttributes:m}=(0,qc.useDispatch)(xi.store),g=(0,qc.useSelect)(E=>{let A=E(xi.store),N=A.getSelectedBlockClientId(),L=N&&A.getBlock(N);if(!L)return null;let j=A.getBlockRootClientId(N),B=A.getBlockOrder(j??""),H=B.indexOf(N),V=A.getBlockEditingMode(N)==="default";return{clientId:N,block:L,free:V,up:V&&H>0&&A.canMoveBlock(N),down:V&&H<B.length-1&&A.canMoveBlock(N),remove:V&&A.canRemoveBlock(N),duplicate:V&&(0,z1.hasBlockSupport)(L.name,"multiple",!0)&&A.canInsertBlockType(L.name,j??void 0)}},[]),h=g?.clientId,w=(0,qc.useSelect)(E=>{let A=E(xi.store);return h?A.getBlockParents(h).map(N=>N+"|"+A.getBlockName(N)).join(" "):""},[h]),[b,x]=(0,yo.useState)(!1),[y,k]=(0,yo.useState)(!i),{setWhole:v}=Vn();if((0,yo.useEffect)(()=>()=>v(null),[h,v]),(0,yo.useEffect)(()=>x(!1),[h]),(0,yo.useEffect)(()=>{r&&k(!0)},[r]),!g)return null;let{block:R}=g,{name:S}=R,C=R.attributes,P=w.split(" ").filter(Boolean).map(E=>E.split("|")),I=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,S),O=({id:E,url:A,alt:N})=>{m(R.clientId,S==="core/image"?{id:E,url:A,alt:Bv(R.clientId,{url:C.url,alt:qr(C.alt)},{url:A,alt:N})}:{style:Qp(C.style,["background","backgroundImage"],{id:E,url:A,source:"file"})})},_=E=>void m(R.clientId,{alt:E}),M=S==="core/image"?C.url:Ig(C.style,["background","backgroundImage"])?.url;return(0,xe.jsx)("aside",{className:"studio-panel studio-inspector","data-open":y||void 0,"aria-label":(0,Be.__)("Selected block","spacepress-admin"),children:b?(0,xe.jsx)(Hv,{value:M,of:S==="core/image"?{at:R.clientId,alt:qr(C.alt),describe:_}:void 0,choose:O,back:()=>x(!1)}):(0,xe.jsxs)(xe.Fragment,{children:[(0,xe.jsxs)("div",{className:"studio-trail",children:[(0,xe.jsx)("nav",{"aria-label":(0,Be.__)("Where the block is","spacepress-admin"),children:(0,xe.jsx)("ol",{children:[(0,xe.jsx)("button",{type:"button",onClick:()=>void a(),children:(0,Be.__)("Content","spacepress-admin")},"page"),...P.map(([E,A])=>(0,xe.jsx)("button",{type:"button",onClick:()=>void s(E,null),children:us(A,E===P[0][0])},E)),...r?[(0,xe.jsx)("button",{type:"button",onClick:()=>v("all"),children:us(S,!P.length)},"block"),...r.section?[(0,xe.jsx)("button",{type:"button",title:r.section,onClick:()=>v("section"),children:r.section},"section")]:[],r.label]:[us(S,!P.length)]].slice(-3).map((E,A,N)=>(0,xe.jsx)("li",{"aria-current":A===N.length-1?"true":void 0,children:E},A))})}),i&&(0,xe.jsx)(gt,{icon:nr,className:"studio-sheet-toggle",label:y?(0,Be.__)("Hide settings","spacepress-admin"):(0,Be.__)("Show settings","spacepress-admin"),"aria-expanded":y,onClick:()=>k(!y)})]}),!o&&(i||g.up||g.down||g.remove||g.duplicate)&&(0,xe.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,xe.jsx)(_1,{body:e,index:t,docked:!0}),(0,xe.jsx)(gt,{icon:Lr,label:(0,Be.__)("Move up","spacepress-admin"),disabled:!g.up,onClick:()=>void d([R.clientId],IX(P))}),(0,xe.jsx)(gt,{icon:Ui,label:(0,Be.__)("Move down","spacepress-admin"),disabled:!g.down,onClick:()=>void c([R.clientId],IX(P))}),(0,xe.jsx)(gt,{icon:Us,label:(0,Be.__)("Duplicate","spacepress-admin"),disabled:!g.duplicate,onClick:()=>void p([R.clientId])}),(0,xe.jsx)(gt,{icon:mc,label:(0,Be.__)("Remove","spacepress-admin"),disabled:!g.remove,onClick:()=>void u(R.clientId)})]}),(0,xe.jsxs)("div",{className:"studio-settings",children:[S==="core/image"&&(0,xe.jsx)("div",{className:"studio-group",children:(0,xe.jsx)(Qm,{at:R.clientId,url:C.url,alt:C.alt,replace:()=>x(!0),remove:()=>void m(R.clientId,{id:void 0,url:void 0,alt:""}),describe:_})}),I&&(0,xe.jsx)("div",{className:"studio-group studio-fields",children:(0,xe.jsx)(xi.InspectorControls.Slot,{})}),g.free&&!o&&!r&&(0,xe.jsx)(Pue,{clientId:R.clientId,name:S,attributes:C,body:e,height:n,choosePicture:()=>x(!0)},R.clientId)]})]})})}var yo,xi,z1,xs,qc,Be,xe,NX,IX,AX=f(()=>{"use strict";yo=l(D(),1),xi=l(rn(),1),z1=l(fi(),1),xs=l(rt(),1),qc=l(Te(),1),Be=l(Pe(),1);Ge();CX();eP();PX();ss();mg();kT();as();xe=l(T(),1);NX=(e,t)=>(0,z1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";IX=e=>e.at(-1)?.[0]??""});function LX({versions:e}){let t=(0,tu.useSelect)(c=>c(eu.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},p,u)=>c!=="wpEditorAutosaveRestore"||!u.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,tu.useDispatch)(eu.store),o=(0,tu.useRegistry)();(0,OX.useLayoutEffect)(()=>{let c=()=>{for(let{id:p}of o.select(eu.store).getNotices())p.startsWith("collab-")&&o.dispatch(eu.store).removeNotice(p)};return c(),o.subscribe(c,eu.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,wo.jsxs)("div",{className:"studio-notices",children:[d&&(0,wo.jsx)("div",{role:"status","data-status":"warning",children:(0,wo.jsx)("p",{children:i==="access"?(0,ys.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,ys.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,wo.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,wo.jsx)("p",{children:(0,ys.sprintf)((0,ys.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,wo.jsx)("a",{className:"studio-action",href:Tc().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,ys.__)("Compare","spacepress-admin")}),(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,ys.__)("Keep mine","spacepress-admin")}),(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,ys.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:p,content:u,actions:m,isDismissible:g})=>(0,wo.jsxs)("div",{role:p==="error"?"alert":"status","data-status":p,children:[(0,wo.jsx)("p",{children:u}),m?.map(({label:h,url:w,onClick:b})=>w?(0,wo.jsx)("a",{className:"studio-action",href:w,children:h},h):(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,wo.jsx)(gt,{icon:js,label:(0,ys.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var OX,tu,ys,eu,wo,DX=f(()=>{"use strict";OX=l(D(),1),tu=l(Te(),1),ys=l(Pe(),1);Ge();eu=l(fo(),1);_p();as();wo=l(T(),1)});function Iue(e,t){let n=(0,Og.useSelect)(o=>o(U1.store).getBlocks(),[]);return(0,W1.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>VX(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ag.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?uK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>GT(s,r))).map(s=>({...s,at:()=>VX(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ag.__)("Footer","spacepress-admin"))]},[e,n,t])}function HX({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:p,unsaved:u,opening:m,more:g,loading:h,loadMore:w}=t,{selectBlock:b,clearSelectedBlock:x}=(0,Og.useDispatch)(U1.store),y=(0,Og.useSelect)(C=>{let P=C(U1.store),I=P.getSelectedBlockClientId();return I?[I,...P.getBlockParents(I)].join(" "):""},[]).split(" "),[k,v]=(0,W1.useState)(""),R=Iue(o,r),{setWhole:S}=Vn();return(0,Lo.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),a())},"aria-label":(0,Ag.__)("Pages and sections","spacepress-admin"),children:[(0,Lo.jsx)("ul",{children:c.map((C,P)=>(0,Lo.jsxs)("li",{children:[(0,Lo.jsxs)("button",{type:"button","aria-current":C.key===p?"page":void 0,"aria-busy":m===C.key,onClick:()=>i(C,P),children:[(0,Lo.jsx)(BX.Icon,{icon:C.path!==null&&C.path===n?Gi:Qa,size:16}),(0,Lo.jsx)("span",{children:C.title}),(0,Lo.jsx)(k1,{people:e,page:C.key}),u.has(C.key)&&(0,Lo.jsx)(C1,{})]}),C.key===p&&R.length>0&&(0,Lo.jsx)("ul",{children:R.map(I=>(0,Lo.jsx)("li",{children:(0,Lo.jsx)("button",{type:"button","aria-current":(I.clientId?y.includes(I.clientId):I.key===k)?"true":void 0,onClick:()=>{S("all"),v(I.key),I.clientId?b(I.clientId,null):x(),s(I.at())},children:I.name})},I.key))})]},C.path??C.key))}),g&&(0,Lo.jsx)("button",{type:"button",className:"studio-action",disabled:h,onClick:w,children:(0,Ag.__)("Show more pages","spacepress-admin")})]})}var W1,BX,U1,Og,Ag,Lo,VX,FX=f(()=>{"use strict";W1=l(D(),1),BX=l(rt(),1),U1=l(rn(),1),Og=l(Te(),1),Ag=l(Pe(),1);Ge();R1();ss();mg();T1();Lo=l(T(),1),VX=e=>e?.getBoundingClientRect().top??0});function jX(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Yc(e,t){let n=jX(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??RP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function nu(e,t){let n=jX(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,RP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??RP(e))-r)}var RP,$1=f(()=>{"use strict";RP=e=>e.documentElement.scrollHeight});function zX({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,Do.useState)(t),[c,p]=(0,Do.useState)(""),u=(0,Do.useRef)(i);u.current=i;let m=(0,Do.useRef)(null),g=(0,Do.useRef)(n);(0,Do.useEffect)(()=>{s.current=()=>{let k=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:k?.defaultView&&k.readyState==="complete"?Yc(k,k.defaultView.scrollY):null}}},[s,a]),(0,Do.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(k,v){let R=k.getAttribute("href"),S=new URL(v.link,window.location.origin);if(!R||!URL.canParse(R,S))return;let C=new URL(R,S),P=C.origin===window.location.origin?await e.find(C.pathname):void 0;P?(p(""),g.current=null,d(P)):p((0,Lg.sprintf)((0,Lg.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function w(k){k.key==="Escape"&&!k.defaultPrevented&&u.current()}(0,Do.useEffect)(()=>(document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)),[]);let b=(0,Do.useRef)(a);b.current=a;let x=(0,Do.useRef)(new WeakSet);function y(k){!k||x.current.has(k)||(x.current.add(k),k.addEventListener("click",v=>{let R=v.target.closest("a[href], area[href]");!R||R.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(R,b.current))},!0),k.addEventListener("auxclick",v=>v.preventDefault(),!0),k.addEventListener("keydown",w))}return(0,Do.useEffect)(()=>{let k=requestAnimationFrame(function v(){let R=m.current?.querySelector("iframe")?.contentDocument;y(R),(!R||R.URL==="about:blank"||R.readyState!=="complete")&&(k=requestAnimationFrame(v))});return()=>cancelAnimationFrame(k)},[a]),(0,Dg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Lg.__)("Preview","spacepress-admin"),children:[(0,Dg.jsx)(E1,{page:a,copy:r(a),onLoad:({contentDocument:k})=>{y(k),k&&g.current&&k.defaultView?.scrollTo(0,nu(k,g.current))}},a.key),(0,Dg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var Do,Lg,Dg,UX=f(()=>{"use strict";Do=l(D(),1),Lg=l(Pe(),1);T1();$1();Dg=l(T(),1)});import{ReviewItems as Nue,useReview as Mue}from"@spacepress-admin/admin-toolkit";function WX({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:p}=Mue(String(e)),u=r&&!a?r:null,m=u?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=u?.items.filter(b=>b.notes)??[],w=r?(0,Bt.sprintf)((0,Bt.__)("Publish %s?","spacepress-admin"),r.title):(0,Bt.__)("Review & publish","spacepress-admin");return(0,vn.jsxs)(mr.Modal,{title:w,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,vn.jsx)(mr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,Bt.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,vn.jsx)(mr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,Bt.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,Bt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),u?.outdated&&(0,vn.jsx)(mr.Notice,{status:"warning",isDismissible:!1,children:(0,Bt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),u&&!m&&(0,vn.jsx)("p",{children:u.state==="published"?(0,Bt.__)("This version is already published.","spacepress-admin"):(0,Bt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,vn.jsx)(mr.Spinner,{}),r&&(m||a)&&(0,vn.jsxs)(vn.Fragment,{children:[(0,vn.jsx)("p",{className:"studio-publish__lead",children:(0,Bt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,vn.jsx)("p",{className:"studio-publish__lead",children:(0,Bt.sprintf)((0,Bt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,vn.jsx)(mr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,Bt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,Bt.sprintf)((0,Bt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,Bt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,vn.jsxs)(mr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,Bt.sprintf)((0,Bt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,Bt.__)("Visitors never see notes.","spacepress-admin")]}),(0,vn.jsx)(Nue,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,vn.jsxs)("footer",{children:[(0,vn.jsx)(mr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,Bt.__)("Keep editing","spacepress-admin")}),m&&(0,vn.jsx)(mr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void p("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,Bt.__)("Publishing","spacepress-admin"):(0,Bt.__)("Publish","spacepress-admin")})]})]})}var mr,Bt,vn,$X=f(()=>{"use strict";mr=l(rt(),1),Bt=l(Pe(),1),vn=l(T(),1)});function Due(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function GX(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Vue(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(yi.store).getEditedEntityRecord("postType",t,n);if(i&&XX({...i,content:Wc(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function qX(e,{records:t,build:n},o){let r=e.resolveSelect(yi.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),p=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(p&&XX(p,a.data))continue;if(Sn(a.name)){await Vue(e,a)||s.push(a);continue}(!!p&&a.build===void 0&&n===o.build&&a.version===o.versionOf(IP(a))&&a.base===(d?p._rev:p.sp_base)&&!e.select(yi.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function Bue(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,NP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([p,u])=>p.startsWith("_")||/^(style|className|url|id)$/.test(p)?[]:t(typeof u=="object"&&u&&"toHTMLString"in u?String(u):u)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function ZX({ready:e,build:t,draft:n,collect:o}){let r=(0,ou.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,ou.useDispatch)(KX.store),c=(0,ou.useSelect)(h=>{let w=h(yi.store).getCurrentUser()?.id,b=h(yi.store).getEntityRecord("root","__unstableBase",void 0)?.home;return w&&b?[Lue,w,new URL(b).pathname].join("-"):null},[]),p=(0,Pl.useRef)({build:t,draft:n,collect:o});p.current={build:t,draft:n,collect:o};let u=(0,Pl.useCallback)(h=>{let{draft:w}=p.current;return w?.items.some(b=>Hn(l1[b.rest],b.id)===h)?w.id:null},[]),m=(0,Pl.useCallback)(()=>{if(!c)return;if(TP)return GX(c,null);let h=r.select(yi.store),w=p.current.collect().flatMap(({name:k,id:v,data:R})=>{if(!Number(v))return[];let S=Hn(k,v),C=k==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,P=h.getEditedEntityRecord("postType",k,v);return[{name:k,id:Number(v),title:String(PP(P&&P.title)||(0,Vo.__)("(no title)","spacepress-admin")),version:u(S),data:R,base:(k==="sp_tsx_text"?C?.rev:ci.get(S)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(w.map(IP)),x=Vg.get(c),y=(x?.records??[]).filter(k=>!b.has(IP(k))).map(k=>x.build===p.current.build?k:{...k,build:x.build});GX(c,{at:w.length||!x?Date.now():x.at,build:p.current.build,records:[...w,...y]})},[c,r,u]),g=(0,Pl.useCallback)(async h=>{if(!c)return;let w=S=>S.length?Vg.set(c,{...h,records:S}):Vg.delete(c),{fresh:b,old:x}=await qX(r,h,{build:p.current.build,versionOf:u});if(!b.length&&!x.length){w([]),d(CP),m();return}w([...b,...x]);let y=S=>{w(S),d(CP),d(Aue),m(),S.length&&g({...h,records:S})},k=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let S=await qX(r,h,{build:p.current.build,versionOf:u}),{editEntityRecord:C}=r.dispatch(yi.store),P=[...S.old],I=!0;for(let _ of S.fresh){let M=I?{}:{isCached:!0};if(_.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(_.id,_.page,_.base,_.data,M)){P.push(_);continue}}else{let E=r.select(yi.store).getRawEntityRecord("postType",_.name,_.id),{content:A,...N}=_.data,L=typeof A=="string"?Uc(A,E?._rev):void 0;await C("postType",_.name,_.id,{...N,...L!==void 0&&{content:L,blocks:(0,NP.parse)(L)}},M)}I=!1}y(P);let O=S.fresh.filter(_=>!P.includes(_));O.length&&s((0,Vo.sprintf)((0,Vo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),EP(O)),{type:"snackbar",id:"studio-recovered"})},R=()=>navigator.clipboard.writeText(Bue(x)).then(()=>void s((0,Vo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Vo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Vo.sprintf)((0,Vo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),EP(b),k),x.length>0&&(0,Vo.sprintf)((0,Vo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),EP(x),k)].filter(Boolean).join(" "),{id:CP,isDismissible:!1,actions:[...b.length?[{label:(0,Vo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,Vo.__)("Copy text","spacepress-admin"),onClick:()=>void R()}]:[],{label:(0,Vo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:S}of[...b,...x])window.sessionStorage.removeItem(Oue(S));y([])}}]})},[c,r,u,m,d,s,a,i]);(0,Pl.useEffect)(()=>{if(!e||!c)return;TP=!1;let h=Vg.get(c)??(r.select(yi.store).__experimentalGetDirtyEntityRecords().length?null:Due(c));h&&(Vg.set(c,h),g(h));let w=0,b=()=>{w||=window.setTimeout(()=>{w=0,m()},400)},x=()=>{clearTimeout(w),w=0,m()},y=r.subscribe(b,yi.store);return window.addEventListener("pagehide",x),()=>{y(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Pl,NP,yi,ou,YX,Vo,KX,CP,Aue,Oue,Lue,Vg,TP,PP,IP,EP,XX,JX=f(()=>{"use strict";Pl=l(D(),1),NP=l(fi(),1),yi=l(yt(),1),ou=l(Te(),1),YX=l(Ra(),1),Vo=l(Pe(),1),KX=l(fo(),1);ns();wr();ag();d1();CP="studio-recovery",Aue="wpEditorAutosaveRestore",Oue=e=>"wp-autosave-block-editor-post-"+e,Lue="wp-autosave-spacepress-pages",Vg=new Map,TP=!1;(0,YX.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{TP=!0});PP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,IP=({name:e,id:t})=>Hn(e,t),EP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),XX=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?jT(PP(e.content),o):JSON.stringify(PP(e[n]))===JSON.stringify(o))});function QX({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Bg.useRef)(null);(0,Bg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let p=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!p||c.button!==0||c.target.closest("button"))return;let u=p.getBoundingClientRect(),m=u.width/(p.querySelector("iframe")?.offsetWidth||u.width);i.current={page:n,x:(c.clientX-u.left)/m,y:(c.clientY-u.top)/m,keys:[]}},a=c=>{let p=i.current;if(!p||c.altKey||c.isComposing)return;let u=c.ctrlKey||c.metaKey;(u?c.key.toLowerCase()!=="a":c.key.length>1&&!Fue.includes(c.key))||(p.keys.push(u?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Bg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+Hue,p=a.getSelection(),u=()=>{let b=p?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&p?.collapse(y.offsetNode,y.offset)},w=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let y=(p?.anchorNode instanceof d.Element?p.anchorNode:p?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&p?.selectAllChildren(y)}else if(x==="End"||x==="Home")p?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let y=x;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(u())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}w=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(w)},[t,n,r])}var Bg,Hue,Fue,eZ=f(()=>{"use strict";Bg=l(D(),1),Hue=2e3,Fue=["End","Home","Backspace"]});function Gue({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?zue:0,s=o?12:jue,a=e*t+(e-1)*q1;return{inset:i,edge:s,overview:Math.min(.5,G1((r.width-i-s*2)/a)),focus:G1(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Hg,Math.min(1,(r.width-i-s-(o?s:sZ))/t))}}function aZ(e,t,n){let[o,r]=(0,Mn.useState)(null),[i,s]=(0,Mn.useState)({width:0,height:0}),[a,d]=(0,Mn.useState)(null),c=(0,oZ.useReducedMotion)(),{width:p,all:u}=e,{inset:m,edge:g,overview:h,focus:w,single:b}=Gue(e,i),x=a??(u?h:b),y=u?0:i.width-m-g-(e.aside&&!e.narrow?sZ:g),k=(0,Mn.useCallback)(E=>m+g+Math.max(0,(y-p*E)/2),[m,g,y,p]),v=k(x),R=(0,Mn.useRef)({zoom:0,start:0}),S=(0,Mn.useRef)(null),C=(0,Mn.useRef)(0),[P,I]=(0,Mn.useState)(0);(0,Mn.useEffect)(()=>{if(!o)return;let E=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return E.observe(o),()=>E.disconnect()},[o]);let O=(0,Mn.useCallback)((E,A)=>{R.current={zoom:E,start:A},o?.style.setProperty("--z",String(E)),o?.style.setProperty("--x",A+"px")},[o]);(0,Mn.useLayoutEffect)(()=>{if(!o||!i.width)return;let E={...R.current,left:o.scrollLeft,top:o.scrollTop},A=S.current;cancelAnimationFrame(C.current);let N=E.zoom===0;if(!N&&!A&&E.zoom===x&&E.start===v)return;let L=(H,V,W)=>{if(A&&"page"in A){let U=A.page*(p+q1)*x,X=A.at===void 0?0:Math.max(0,A.top?A.at*x+wi-nZ:A.at*x-(i.height-wi)/3);o.scrollTo(E.left+(U-E.left)*H,E.top+(X-E.top)*H)}else{let{x:U,y:X}=A?A.point:{x:v,y:wi};o.scrollTo((E.left+U-E.start)/E.zoom*V+W-U,(E.top+X-wi)/E.zoom*V+wi-X)}};if(N||c||A?.now){O(x,v),(!N||A)&&L(1,x,v),S.current=null;return}let j=performance.now(),B=H=>{let V=Math.min(1,Math.max(0,(H-j)/$ue)),W=1-(1-V)**3,U=E.zoom*(x/E.zoom)**W,X=E.start+(v-E.start)*W;O(U,X),L(W,U,X),V<1?C.current=requestAnimationFrame(B):S.current=null};return C.current=requestAnimationFrame(B),()=>cancelAnimationFrame(C.current)},[o,i.width,i.height,x,v,p,c,O,P]);let _=(0,Mn.useCallback)((E,A)=>{S.current=A,d(E),I(N=>N+1)},[]),M={x:i.width/2,y:i.height/2};return(0,Mn.useEffect)(()=>{if(!t||!o)return;let E=n?.ownerDocument.documentElement,A=n?.ownerDocument.defaultView?.frameElement,N=new AbortController,{signal:L}=N,j=()=>{S.current&&(cancelAnimationFrame(C.current),S.current=null,d(R.current.zoom))},B=(q,ce,ie)=>{let ye=o.getBoundingClientRect(),Ce=q===E?A?.getBoundingClientRect():null,le=Ce?R.current.zoom:1;return{x:(Ce?.left??0)+ce*le-ye.left,y:(Ce?.top??0)+ie*le-ye.top}},H=q=>{if(!q.ctrlKey&&!q.metaKey)return j();q.preventDefault(),_(G1(R.current.zoom*Math.exp(-q.deltaY/240)),{point:B(q.currentTarget,q.clientX,q.clientY),now:!0})},V,W=0,U,X=()=>{W=0,U?.(),U=void 0},z=q=>{if(j(),q.touches.length!==2||!R.current.zoom)return;let[ce,ie]=q.touches,ye=Math.hypot(ce.screenX-ie.screenX,ce.screenY-ie.screenY);if(!ye)return;q.preventDefault();let{zoom:Ce,start:le}=R.current,he=B(q.currentTarget,(ce.clientX+ie.clientX)/2,(ce.clientY+ie.clientY)/2),re=(o.scrollLeft+he.x-le)/Ce,_e=(o.scrollTop+he.y-wi)/Ce;V=(de,Y)=>{let pe=G1(Ce*Math.hypot(de.screenX-Y.screenX,de.screenY-Y.screenY)/ye),Q=(de.screenX+Y.screenX-ce.screenX-ie.screenX)/2,we=(de.screenY+Y.screenY-ce.screenY-ie.screenY)/2,Z=k(pe);O(pe,Z),o.scrollTo(re*pe+Z-he.x-Q,_e*pe+wi-he.y-we)}},G=q=>{if(!V||q.touches.length!==2)return;let[ce,ie]=q.touches;U=()=>V?.(ce,ie),W||=requestAnimationFrame(X)},J=()=>{V&&(cancelAnimationFrame(W),X(),V=void 0,d(R.current.zoom))};for(let q of[o,E])q?.addEventListener("wheel",H,{passive:!1,signal:L}),q?.addEventListener("touchstart",z,{passive:!1,signal:L}),q?.addEventListener("touchmove",G,{passive:!0,signal:L}),q?.addEventListener("touchend",J,{signal:L}),q?.addEventListener("touchcancel",J,{signal:L});return()=>{N.abort(),cancelAnimationFrame(W)}},[o,t,n,_,O,k]),{setStage:r,stage:o,room:i,zoom:x,narrow:e.narrow,tail:u&&x>=Hg?Math.max(g,i.width-v-p*x):g,editable:x>=Hg,inFit:a===null,fit:()=>_(null,u?{page:0}:{point:{x:v,y:wi}}),at:()=>Math.max(0,((o?.scrollTop??0)+nZ-wi)/(R.current.zoom||1)),step(E,A=M){let N=E>0?tZ.find(L=>L>x+.01):tZ.findLast(L=>L<x-.01);N&&_(N,{point:A})},show(E,A,N=!1){_(x>=Hg?a:u?Math.max(Hg,w):null,{page:u?E:0,at:A,top:N})},land:(E,A)=>_(a,{page:u?E:0,at:A,top:!0,now:!0}),reset:()=>_(null,{page:0,now:!0})}}var Mn,oZ,rZ,iZ,q1,wi,jue,zue,sZ,Hg,Uue,Wue,tZ,$ue,nZ,G1,lZ=f(()=>{"use strict";Mn=l(D(),1),oZ=l(tr(),1),rZ=994,iZ=390,q1=94,wi=87,jue=19,zue=199,sZ=247,Hg=.4,Uue=.1,Wue=2,tZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],$ue=280,nZ=52,G1=e=>Math.min(Wue,Math.max(Uue,e))});import{unlock as que}from"@spacepress-admin/admin-toolkit";function uZ(e,t){let n=que(e.select(AP.store)).getUndoManager();if(!dZ.has(n)){dZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:p})=>{if(typeof p=="string")return!0;let u=`${p.name}/${p.recordId}`;return p.kind!==cZ?!MP.get(u):(MP.set(u,(MP.get(u)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(AP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:cZ,name:o,recordId:r},changes:{text:{from:pZ,to:++pZ}}}])}var AP,cZ,dZ,MP,pZ,fZ=f(()=>{"use strict";AP=l(yt(),1),cZ="spacepress/theirs",dZ=new WeakSet,MP=new Map,pZ=0});import{errorMessage as Yue}from"@spacepress-admin/admin-toolkit";function bZ(e,{page:t,access:n,others:o}){let r=(0,Kc.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,Kc.useDispatch)(hZ.store),[p,u]=(0,ct.useState)(null),[m,g]=(0,ct.useState)(!0),[h,w]=(0,ct.useState)(null),[b,x]=(0,ct.useState)(null),y=(0,ct.useRef)(!1),k=(0,Kc.useSelect)(Y=>Y(Bo.store).__experimentalGetDirtyEntityRecords(),[]),v=k.filter(({kind:Y,name:pe,key:Q})=>Y==="postType"&&Q!==void 0&&Object.hasOwn(Wp,pe)),R=k.length-v.length,S=e&&hu(),{postType:C,postId:P}=t,I=(0,ct.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let pe=Y(Bo.store),we=(S?[{name:C,id:P},...pe.__experimentalGetDirtyEntityRecords().flatMap(({kind:Z,name:fe,key:Ae})=>Z==="postType"&&Ae!==void 0?[{name:fe,id:Ae}]:[]),...rg().map(Z=>({name:ar(Z),id:Z.id}))]:[]).filter(({name:Z})=>Sn(Z)).map(({name:Z,id:fe})=>rP(pe,Z,fe));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":Y(gZ.store).isPostSavingLocked()?"locked":null},[e,n,S,C,P]),O=(0,Kc.useSelect)(I,[I]),[_,M]=(0,ct.useState)(!1);(0,ct.useEffect)(()=>{if(O!=="locked")return M(!1);let Y=setTimeout(()=>M(!0),4e3);return()=>clearTimeout(Y)},[O]);let E=O==="locked"&&S&&!_?"syncing":O,A=(0,ct.useRef)({holdOf:I,company:!1,found:p});A.current.holdOf=I,A.current.found=p,A.current.company||=o;let N=(0,ct.useCallback)(()=>{let Y=A.current.holdOf(r.select);if(Y==="access")throw new Error((0,xt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,xt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,xt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),L=(0,ct.useRef)(!1),j=(0,ct.useRef)(new Set),B=(0,ct.useCallback)(async()=>{let Y=await(0,Xr.default)({path:wa+"/versions"});return L.current&&(Y.draft?c1(r,Y.draft.items):ig(),u(Y)),Y},[r]);(0,ct.useEffect)(()=>{if(!e)return;let Y=!0;return L.current=!0,B().then(({draft:pe})=>{let Q=Y&&Y1(pe);!pe||!Q||d((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Q,pe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),u(Kue))}),()=>{Y=!1,L.current=!1,ig(r)}},[e,B,r,d]);let H=(0,ct.useCallback)(()=>{let Y=r.select(Bo.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:pe,name:Q,key:we})=>{if(pe!=="postType"||we===void 0||!Object.hasOwn(Wp,Q))return[];let Z=Y.getEntityRecordNonTransientEdits("postType",Q,we);if(!Object.keys(Z).length)return[];let fe="content"in Z?{...Z,content:Wc(r,Q,we,Z.content,Sn(Q))}:Z;return[{name:Q,id:we,edits:Z,data:fe}]})},[r]),V=(0,ct.useCallback)(()=>{for(let{kind:Y,name:pe,key:Q}of r.select(Bo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Q!==void 0&&Object.hasOwn(Wp,pe)&&Sn(pe)&&u1(r,pe,Q)},[r]);(0,ct.useEffect)(()=>{if(!S||!p)return;let Y=0,pe=()=>{Y||=window.setTimeout(()=>{Y=0,y.current||V()},250)};pe();let Q=r.subscribe(pe,Bo.store);return()=>{Q(),clearTimeout(Y)}},[S,p,r,V]);let[W,U]=(0,ct.useState)(null),X=(0,ct.useCallback)(async(Y,pe=null)=>{let Q=r.select(Bo.store),we=A.current.found?.draft??null,Z=new Map(rg().map(se=>[Hn(ar(se),se.id),se])),fe=new Map((Y.draft?.items??[]).map(se=>[Hn(ar(se),se.id),se])),Ae=Array.from(fe).filter(([se,te])=>!Sn(ar(te))&&K1(te)!==K1(Z.get(se))&&Q.hasEditsForEntityRecord("postType",ar(te),te.id));if(Ae.length&&!pe){let se=Y.versions.find(({id:te})=>te===Y.draft.id);return U({version:se,next:Y,pages:Ae.map(([,{title:te}])=>`\u201C${te}\u201D`).join(", ")}),!1}let je=Array.from(Z).filter(([se,te])=>fe.get(se)?.base!==te.base&&Q.hasEntityRecord("postType",ar(te),te.id)),$=await Promise.all(je.map(async([,se])=>({item:se,row:await BY(se)})));if(!L.current)return!1;let oe=we!==null&&Y.versions.find(({id:se})=>se===we.id)?.state==="published";return r.batch(()=>{ig();for(let{item:se,row:te}of $){let me=ar(se),Ye=Q.getEntityRecord("postType",me,se.id);oe&&typeof Ye?._rev=="string"&&typeof te._rev=="string"&&(me==="sp_tsx_page"?window.spPageCopies?.became(Ye._rev,te._rev):window.spComponentText?.became?.(se.id,te._rev)),r.dispatch(Bo.store).receiveEntityRecords("postType",me,[te])}Y.draft&&c1(r,Y.draft.items);for(let se of new Set([...Z.keys(),...fe.keys()])){let[te,me]=se.split("/");Sn(te)||K1(fe.get(se))===K1(Z.get(se))||!Q.hasEntityRecord("postType",te,me)||oe&&!fe.has(se)||Q.hasEditsForEntityRecord("postType",te,me)&&!(pe==="theirs"&&Ae.some(([Ue])=>Ue===se))||(r.dispatch(Bo.store).clearEntityRecordEdits("postType",te,me),uZ(r,se))}}),A.current.found=Y,u(Y),U(null),V(),!0},[r,V]),z=(0,ct.useRef)(!1),G=(0,ct.useCallback)(async()=>{if(!S||!A.current.found)return!0;if(y.current)return z.current=!0,!0;let Y=await(0,Xr.default)({path:wa+"/versions"});if(!L.current||y.current)return!0;let pe=A.current.found,Q=({versions:Ae})=>Ae.map(({id:je,state:$})=>je+$).join();if(Q(Y)===Q(pe)&&Y.live===pe.live)return!0;let we=new Map(pe.versions.map(({id:Ae,state:je})=>[Ae,je])),Z=Y.versions.find(({id:Ae,state:je})=>we.get(Ae)!==je),fe=await X(Y);return fe&&Z&&!Z.mine&&!we.has(Z.id)?s((0,xt.sprintf)((0,xt.__)("%1$s saved Version %2$d.","spacepress-admin"),Z.author,Z.number),{id:"studio-peer",type:"snackbar"}):fe&&Z?.state==="published"&&s((0,xt.sprintf)((0,xt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),Z.number),{id:"studio-peer",type:"snackbar"}),fe},[S,X,s]),J=(0,ct.useCallback)(async()=>{if(!S)return;let Y=await(0,Xr.default)({path:wa+"/versions"});if(Y.draft?.id!==A.current.found?.draft?.id&&!await X(Y))throw new Error((0,xt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[S,X]),q=(0,ct.useCallback)(async()=>{let Y=r.select(Bo.store);if(N(),S&&!await hI())throw new Error((0,xt.__)("Others are typing. Try again in a moment.","spacepress-admin"));V(),r.dispatch(mZ.store).__unstableMarkLastChangeAsPersistent();let pe=!!A.current.found?.documents,Q=H().map(se=>{let te=Sn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof te?.sp_base=="string"&&{sp_base:te.sp_base},...te&&pe&&{sp_document:bI(Hn(se.name,se.id))}}}}),we=new Set(Q.map(({name:se,id:te})=>Hn(se,te))),Z=rg(),{id:fe}=await(0,Xr.default)({path:wa+"/reviews",method:"POST",data:{version:!0,...S&&{together:A.current.company}}}),Ae=(se,te,me)=>(0,Xr.default)({path:`/wp/v2/${Wp[se]}/${te}`,method:"POST",data:{...me,sp_review:fe}}),je=0;for(let se of Z){let te=ar(se);if(we.has(Hn(te,se.id)))continue;let{content:me,_rev:Ye,...Ue}=se.params;await Ae(te,se.id,{...Ue,...te==="page"&&{sp_base:se.base},...Ye!==void 0&&{_rev:Ye},...me!==void 0&&{content:Uc(String(me),Ye)},...pe&&se.document&&{sp_document:se.document}}),je++}for(let{name:se,id:te,data:me,extra:Ye}of Q){let Ue=Z.find(Qe=>Hn(ar(Qe),Qe.id)===Hn(se,te))?.params;await Ae(se,te,{...Ue,...me,...Ye}),je++}N(),await(0,Xr.default)({path:`${wa}/reviews/${fe}/seal`,method:"POST",data:{count:je,...S&&{after:A.current.found?.draft?.id??0}}}),S&&b0();let $=await(0,Xr.default)({path:wa+"/versions"}),{draft:oe}=$;if(oe?.id!==fe)throw new Error((0,xt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{c1(r,oe.items);for(let{name:se,id:te,edits:me}of Q){let Ye=Y.getEntityRecord("postType",se,te);Ye&&r.dispatch(Bo.store).receiveEntityRecords("postType",se,[Ye],void 0,!1,me)}}),A.current.company=o,S?(A.current.found=$,u($),V()):await B(),oe},[r,H,B,N,S,V,o]),ce=(0,ct.useCallback)(async()=>{await J();try{return await q()}catch(Y){if(Y.code!=="version_moved")throw Y;return await J(),q()}},[J,q]),[ie,ye]=(0,ct.useState)(null),Ce=(0,ct.useCallback)(async Y=>{let pe=r.select(Bo.store);for(let Q of Y){let we=ar(Q),Z=pe.getEntityRecord("postType",we,Q.id);if(!Z)continue;let fe=await(0,Xr.default)({path:`/wp/v2/${Q.rest}/${Q.id}?context=edit`});typeof Z._rev=="string"&&typeof fe._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(Z._rev,fe._rev):window.spComponentText?.became?.(Q.id,fe._rev)),r.dispatch(Bo.store).receiveEntityRecords("postType",we,[fe])}},[r]),le=(0,ct.useCallback)(async(Y,pe,Q)=>{if(y.current)return!1;y.current=!0,w(Y),c("studio-save");try{return await pe(),!0}catch(we){return i(Yue(we,Q),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{y.current=!1,w(null),z.current&&(z.current=!1,G().catch(()=>{}))}},[i,c,G]),he=(0,ct.useCallback)(()=>le("save",async()=>{if(N(),!H().length)return;let Y=p?.draft&&Y1(p.draft),{number:pe}=await ce();c("studio-stale"),a(Y?(0,xt.sprintf)((0,xt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),pe,Y,p.draft.number):(0,xt.sprintf)((0,xt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),pe),{id:"studio-save",type:"snackbar"})},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,p,H,ce,N,a,c]),re=(0,ct.useCallback)(()=>le("save",async()=>{if(N(),S){await J(),V();let fe=A.current.found?.draft??null,Ae=Y1(fe);if(Ae&&!H().length)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,fe.number));if((H().length||fe?.outdated)&&(fe=await ce()),!fe)throw new Error((0,xt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ye(fe);return}let Y=p?.draft??null,pe=await(0,Xr.default)({path:wa+"/versions"}),Q=pe.draft&&pe.draft.id!==Y?.id?pe.versions.find(({id:fe})=>fe===pe.draft.id):void 0;if(Q&&!j.current.has(Q.id))throw j.current.add(Q.id),u(fe=>fe&&{...fe,versions:pe.versions}),new Error((0,xt.sprintf)((0,xt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Q.number,Q.author));if(Y&&pe.draft?.id===Y.id&&(Y=pe.draft),Y&&pe.versions.find(({id:fe})=>fe===Y.id)?.state!=="ready"&&!H().length)throw await B(),new Error((0,xt.sprintf)((0,xt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let Z=Y1(Y);if(Z)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Z,Y.number));(!Y||Y.outdated||H().length)&&(Y=await ce()),c("studio-stale"),ye(Y)},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,p,B,H,ce,c,N,S,J,V]),_e=(0,ct.useCallback)(async Y=>{let pe=S?ie:p?.draft;if(N(),y.current||pe?.id!==Y)throw new Error((0,xt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));y.current=!0,w("publish");try{let Q;await(0,Xr.default)({path:`${wa}/reviews/${Y}/publish`,method:"POST"}).catch($=>{Q=$});let we=await(0,Xr.default)({path:wa+"/versions"}),Z=we.versions.find($=>$.id===Y)?.state==="ready",fe={...we,draft:Z?pe:null};if(S&&we.versions.find($=>$.id===Y)?.state==="published")b0(),await X(we);else if(we.live!==pe.number)throw S||u(fe),Q??new Error((0,xt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));S||(ig(),await Ce(pe.items),u(fe));let Ae=r.select(Bo.store),je=pe.items.flatMap($=>($.rest==="pages"?Ae.getEntityRecord("postType","page",$.id)?.status:"publish")==="publish"?[]:[$.title]);x({number:pe.number,hidden:je})}finally{y.current=!1,w(null)}},[p,ie,S,X,N,Ce,r]),de=v.length>0;return(0,ct.useEffect)(()=>{de&&x(null)},[de]),{ready:p!==null,supported:m,busy:h,unsaved:de,others:R,save:he,review:re,reviewing:ie,closeReview:()=>ye(null),publish:_e,announced:b,reload:B,collect:H,sync:G,hold:E,shared:S,open:v.map(({name:Y})=>Y),conflict:W,settleConflict:Y=>{W&&X(W.next,Y)},build:p?.build??null,draft:p?.draft??null,live:p?.live??null,versions:p?.versions??[],dismiss:()=>x(null)}}var ct,Xr,mZ,Bo,Kc,gZ,xt,hZ,wa,Y1,K1,Kue,xZ=f(()=>{"use strict";ct=l(D(),1),Xr=l(oo(),1),mZ=l(rn(),1),Bo=l(yt(),1),Kc=l(Te(),1),gZ=l(Ur(),1),xt=l(Pe(),1),hZ=l(fo(),1);wr();ag();fZ();hg();d1();wa="/spacepress-admin/v1",Y1=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",K1=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},Kue={draft:null,live:null,versions:[]}});function wZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,yZ.useRegistry)(),{at:s}=r,a=(0,Fg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(X1.store),p=c.getSelectedBlockClientId(),u=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Yc(o.ownerDocument,s())};p&&(g.block={name:c.getBlockName(p)??"",path:[...c.getBlockParents(p),p].map(h=>c.getBlockIndex(h)),...u.clientId===p&&m.clientId===p&&u.attributeKey&&u.attributeKey===m.attributeKey&&u.offset!==void 0&&m.offset!==void 0&&{text:{key:u.attributeKey,start:u.offset,end:m.offset}}}),xl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Fg.useEffect)(()=>e?vv(a):void 0,[e,a]);let d=(0,Fg.useCallback)(({block:c})=>{let p=i.select(X1.store);if(!c||p.getSelectedBlockClientId())return;let u="";for(let h of c.path)u=p.getBlockOrder(u)[h]??"gone";if(p.getBlockName(u)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(X1.store);c.text?g(u,c.text.key,c.text.start,c.text.end):m(u,null)},[i]);return{remember:a,reselect:d}}var Fg,X1,yZ,vZ=f(()=>{"use strict";Fg=l(D(),1),X1=l(rn(),1),yZ=l(Te(),1);ns();$1()});var _Z=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='01d23939ef']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","01d23939ef"),e.appendChild(document.createTextNode(`.studio-off {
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
`)),document.head.appendChild(e)}});var RZ={};jt(RZ,{Studio:()=>Zue});import{unlock as Xue}from"@spacepress-admin/admin-toolkit";function Zue({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,vi.useRegistry)(),s=(0,kZ.useViewportMatch)("medium","<"),{canvas:a}=SG(),[d,c]=(0,Ve.useState)(null),p=d?.postType===e&&d.postId===t?d:null,u=p?.body??null,m=sK({postType:e,postId:t},u,!!p?.layout,n,o),g=(0,Ve.useRef)(()=>{}),h=kK({on:m.enabled,postType:e,postId:t,onVersions:(0,Ve.useCallback)(()=>g.current(),[])}),{people:w}=h,b=bZ(m.enabled,{page:{postType:e,postId:t},access:h.access,others:w.length>0}),{sync:x}=b;g.current=()=>void x().catch(()=>{});let y=(0,vi.useSelect)(ue=>{let We=m.enabled&&ue(J1.store).getEntityRecord("postType",e,t);return!!We&&We.status==="auto-draft"},[m.enabled,e,t]),k=m.enabled&&b.supported&&!y,[v,R]=(0,Ve.useState)(null);(0,Ve.useEffect)(()=>{y&&R(!0)},[y]);let S=k&&!(v??!!p?.deck),{pages:C,key:P,capture:I}=m,O=C.findIndex(ue=>ue.key===P),_=Math.max(0,O),M=O>=0,E=C.find(ue=>ue.key===P),[A,N]=(0,Ve.useState)(s),[L,j]=(0,Ve.useState)(!1),[B,H]=(0,Ve.useState)(null),[V,W]=(0,Ve.useState)(!1),[U,X]=(0,Ve.useState)(!1),[z,G]=(0,Ve.useState)(null),[J,q]=(0,Ve.useState)(null),[ce,ie]=(0,Ve.useState)(null),[ye,Ce]=(0,Ve.useState)(!1),le=A?iZ:rZ,he=aZ({count:Math.max(1,C.length),width:le,all:a,outline:L&&!B,narrow:s,aside:ye},S&&!B,u),re=NK(u,P,!!p?.layout,S),[_e,de]=(0,Ve.useState)({}),Y=(0,Ve.useCallback)((ue,We)=>de(ut=>ut[ue]===We?ut:{...ut,[ue]:We}),[]),pe=Math.max(...(a?C:C.filter(ue=>ue.key===P)).map(ue=>_e[ue.key]??0),0),Q=(0,vi.useSelect)(ue=>{let We=ue(J1.store).getEntityRecord("root","__unstableBase",void 0);return We?.home?new URL(We.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:we}=b,Z=we&&!we.outdated&&!we.items.some(({stale:ue})=>ue)?we.id:null,fe=ue=>{let We=m.unsaved.has(ue.key)?PG(ue.key):void 0;return We?{html:We}:Z?{version:Z}:null};(0,Ve.useLayoutEffect)(()=>{if(S)return(0,iu.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,iu.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,iu.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,iu.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[S,s]);let Ae=(0,vi.useSelect)(ue=>ue(Z1).getActiveComplementaryArea("core"),[]),je=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{!S||!Ae||Ae===D1||(je.current=Ae,i.dispatch(Z1).disableComplementaryArea("core"))},[S,Ae,i]),(0,Ve.useEffect)(()=>{if(S)return()=>{je.current&&i.dispatch(Z1).enableComplementaryArea("core",je.current),je.current=null}},[S,i]);let{enableComplementaryArea:$}=(0,vi.useDispatch)(Z1),oe=ue=>{H(null),R(!0),s||setTimeout(()=>void $("core",ue))},{reload:se,save:te}=b;ZX({ready:S&&b.ready,build:b.build,draft:b.draft,collect:b.collect});let me=(0,Ve.useCallback)(()=>{R(!1),se()},[se]);(0,Ve.useEffect)(()=>{if(!S)return;let ue=u?.ownerDocument,We=ut=>{ut.key.toLowerCase()!=="s"||!(ut.metaKey||ut.ctrlKey)||ut.shiftKey||ut.altKey||(ut.preventDefault(),ut.stopImmediatePropagation(),te())};return window.addEventListener("keydown",We,!0),ue?.defaultView?.addEventListener("keydown",We,!0),()=>{window.removeEventListener("keydown",We,!0),ue?.defaultView?.removeEventListener("keydown",We,!0)}},[S,u,te]),(0,Ve.useEffect)(()=>S?EG(te):void 0,[S,te]);let{zoom:Ye,stage:Ue,show:Qe,land:Ft}=he;(0,Ve.useEffect)(()=>{u?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Ye+"px")},[u,Ye]);let _n=(0,Ve.useRef)(P),Qn=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{_n.current===P||!M||(_n.current=P,S&&Qe(_,Qn.current?.key===P||a?void 0:xl.get(P)?.place.y,!0))},[P,_,M,S,Qe,a]);let jo=(0,Ve.useRef)(null),lt=S&&re.ready&&re.height!==void 0&&(M||!a);(0,Ve.useLayoutEffect)(()=>{if(!lt||!("activeViewTransition"in document))return;let ue=document.activeViewTransition;ue instanceof ViewTransition&&ue.skipTransition()},[lt,P]),(0,Ve.useEffect)(()=>{if(!lt||!u||jo.current)return;jo.current=P;let ue=i.select(ru.store),We=ue.getSelectedBlockClientId(),ut=We&&ue.getBlockOrder().length>1?u.querySelector(`[data-block="${We}"]`):null;ut&&Qe(_,ut.getBoundingClientRect().top)},[lt,u,P,_,i,Qe]);let{remember:eo,reselect:to}=wZ({on:S,live:lt,page:P,body:u,stage:he}),[zo,qt]=(0,Ve.useState)(!1),vo=(0,Ve.useCallback)(()=>a||s||ye?!1:(Ce(!0),!0),[a,s,ye]),no=bK({on:lt&&he.editable&&!B,stage:Ue,body:u,narrow:s,makeRoom:vo}),Uo=(0,vi.useSelect)(ue=>!!ue(ru.store).getSelectedBlockClientId(),[]);(0,Ve.useEffect)(()=>{if(Uo||!ye)return;let ue=setTimeout(()=>Ce(!1),600);return()=>clearTimeout(ue)},[Uo,ye]);let xr=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{if(!lt||!u){xr.current=null;return}if(xr.current===P)return;xr.current=P;let ue=Qn.current?.key===P?Qn.current.place:void 0;Qn.current=null;let We=xl.get(P);if(ue){jo.current??=P,no(),Ft(_,nu(u.ownerDocument,ue));return}!We||a||(no(),Ft(_,nu(u.ownerDocument,We.place)),to(We))},[lt,u,P,_,a,zo,Ft,to,no]),QX({on:S&&he.editable&&!B,live:lt,page:P,stage:Ue,body:u});let et=lt&&he.editable&&!B,cn=(0,vi.useSelect)(ue=>ue(J1.store).getCurrentUser()?.id,[]),dn=cX({on:S&&!B,postType:e,postId:t,body:lt?u:null}),pn=(0,vi.useSelect)(ue=>!!ue(Le).getDashboardContext()?.page_comments,[]),Wo=w.some(ue=>ue.here);fX({on:et&&Wo,page:P,body:u,stage:Ue});let tn=nX({people:S&&!B?w:[],me:cn,switcher:m,body:lt?u:null,live:lt,stage:he,index:_}),ks=(ue,We,ut)=>{eo(),Qe(We,ut),s&&j(!1),ue.key!==P&&(_n.current=ue.id===null||!a?_n.current:ue.key,m.open(ue))},Ke=ue=>{I(),eo();let We=lt&&u&&he.editable?Yc(u.ownerDocument,he.at()):xl.get(P)?.place;he.reset(),eT({canvas:ue}),!ue&&We&&(Qn.current={key:P,place:We},xr.current=null,qt(ut=>!ut))},Et=ue=>{ue&&(I(),eo(),un.current=ue.key===P&&lt&&u?Yc(u.ownerDocument,he.at()):xl.get(ue.key)?.place??null,H(ue))},un=(0,Ve.useRef)(null),_o=(0,Ve.useRef)(null),$o=()=>{let ue=_o.current?.();if(H(null),!ue)return;let{page:We,place:ut}=ue;if(We.key===P){ut&&u&&Ft(_,nu(u.ownerDocument,ut)),no();return}ut&&(Qn.current={key:We.key,place:ut}),m.open(We)},Si=ue=>{let We=new URL(ue,window.location.origin).pathname;Et(C.find(ut=>ut.path!==null&&cg(ut.path)===cg(We))??E)},Rs=ue=>{let We=i.select(ru.store).getSelectedBlockClientId(),ut=lt&&u?.ownerDocument.defaultView?.frameElement,ki=We&&u?.querySelector(`[data-block="${We}"]`)?.getBoundingClientRect(),Al=Ue?.getBoundingClientRect();if(!ut||!ki||!Al)return he.step(ue);let fu=ut.getBoundingClientRect(),ka={x:fu.left-Al.left+(ki.left+ki.width/2)*Ye,y:fu.top-Al.top+(ki.top+Math.min(ki.height,80)/2)*Ye};he.step(ue,ka.x>0&&ka.x<Al.width&&ka.y>0&&ka.y<Al.height?ka:void 0)},Cs=(0,Ve.useRef)(null),uu=()=>{j(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,Ve.useEffect)(()=>{if(!L||!s)return;Cs.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ue=ut=>{let ki=ut.target;!Cs.current?.contains(ki)&&!ki.closest?.("[data-studio-outline]")&&j(!1)},We=u?.ownerDocument;return document.addEventListener("pointerdown",ue,!0),We?.addEventListener("pointerdown",ue,!0),()=>{document.removeEventListener("pointerdown",ue,!0),We?.removeEventListener("pointerdown",ue,!0)}},[L,s,u]);let $g=ue=>{if(ue.button!==0||ue.pointerType==="touch"||!Ue||ue.target!==ue.currentTarget&&ue.target!==ue.currentTarget.firstElementChild)return;i.dispatch(ru.store).clearSelectedBlock();let{clientX:We,clientY:ut}=ue,{scrollLeft:ki,scrollTop:Al}=Ue,fu=JP=>Ue.scrollTo(ki-JP.clientX+We,Al-JP.clientY+ut),ka=()=>{Ue.removeAttribute("data-panning"),window.removeEventListener("pointermove",fu),window.removeEventListener("pointerup",ka)};Ue.setAttribute("data-panning",""),window.addEventListener("pointermove",fu),window.addEventListener("pointerup",ka)},XP=(0,Ve.useCallback)(ue=>c(ue),[]),ZP=(0,Ve.useMemo)(()=>C.flatMap(ue=>ue.path===null?[]:[ue.link]),[C]),zJ=(0,Ve.useMemo)(()=>({on:S,available:k,body:u,links:ZP,report:XP,showStudio:me,setField:q,whole:ce,setWhole:ie,notesRoom:S?z:null}),[S,k,u,ZP,XP,me,ce,z]);return(0,Tt.jsx)(vT.Provider,{value:zJ,children:(0,Tt.jsxs)("div",{className:S?"studio":"studio-off","data-narrow":s||void 0,"data-previewing":B?"":void 0,style:{"--top":wi+"px","--w":le,"--gap":q1,"--count":a?Math.max(1,C.length):1,"--tall":pe,"--tail":he.tail+"px"},children:[S&&(0,Tt.jsx)(_X,{back:(0,Tt.jsx)(vY,{postType:e}),previewing:!!B,setPreviewing:ue=>{ue!==!!B&&(ue?Et(E):$o())},phone:A,setPhone:N,outline:L,setOutline:j,all:a,setAll:Ke,many:C.length>1,narrow:s,versions:b,liveUrl:E&&E.path!==null?E.link:void 0,shareable:b.unsaved&&!b.hold,share:()=>W(!0),people:w,pages:C,follow:tn,notes:dn,chat:()=>X(!0),openTools:()=>oe(i.select(ru.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Tt.jsx)("div",{ref:he.setStage,className:S?"studio-stage":"studio-off",inert:S&&B?"true":void 0,onPointerDown:S?$g:void 0,children:(0,Tt.jsxs)("div",{className:S?"studio-row-of-pages":"studio-off",children:[S&&(0,Tt.jsx)(LK,{switcher:m,homePath:Q,stage:he,all:a,width:le,live:lt,editorHeight:lt?re.height:void 0,copyOf:fe,people:w,onHeight:Y,open:ks,preview:Et,openTools:()=>oe("edit-post/document")}),(0,Tt.jsx)("div",{className:S?"studio-editor":"studio-off","data-live":lt||void 0,inert:S&&!et?"true":void 0,style:S?{"--i":a?_:0,"--h":re.height??640}:void 0,children:(!m.enabled||b.ready)&&r}),et&&u&&!s&&(0,Tt.jsx)(_1,{body:u,index:a?_:0,height:re.height})]})}),S&&L&&!B&&(0,Tt.jsx)(HX,{people:w,switcher:m,homePath:Q,body:lt?u:null,height:re.height,region:Cs,close:uu,open:ks,reveal:ue=>{Qe(_,ue),s&&j(!1)}}),S&&!B&&lt&&u&&Ue&&Wo&&(0,Tt.jsx)(JK,{page:P,body:u,stage:Ue,me:cn}),S&&!B&&(0,Tt.jsx)($K,{notes:dn,room:G,comments:pn&&E&&E.path!==null?E.link+"#spacefastPanel=comments":null}),S&&tn.following&&(0,Tt.jsx)("div",{className:"studio-following",role:"status",style:{"--person":tn.following.color,"--person-ink":Kp(tn.following.color)},children:(0,Tt.jsx)("button",{type:"button",onClick:()=>tn.follow(null),children:(0,ws.sprintf)((0,ws.__)("Following %s. Stop","spacepress-admin"),tn.following.name)})}),et&&u&&!dn.open&&(0,Tt.jsx)(MX,{index:a?_:0,body:u,height:re.height,locked:!!p?.locked,field:J,narrow:s}),S&&B&&(0,Tt.jsx)(zX,{switcher:m,start:B,from:un.current,shown:_o,phone:A,copyOf:fe,exit:()=>H(null)},B.key),S&&!B&&(0,Tt.jsxs)("div",{role:"group","aria-label":(0,ws.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Tt.jsx)(gt,{icon:kC,label:(0,ws.__)("Zoom out","spacepress-admin"),onClick:()=>Rs(-1)}),(0,Tt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,ws.__)("Fit to the window","spacepress-admin"),onClick:he.fit,children:[Math.round(Ye*100),"%"]}),(0,Tt.jsx)(gt,{icon:pc,label:(0,ws.__)("Zoom in","spacepress-admin"),onClick:()=>Rs(1)}),C.length>1&&(0,Tt.jsx)(gt,{icon:Jf,label:a?(0,ws.__)("Edit one page","spacepress-admin"):(0,ws.__)("Show all pages","spacepress-admin"),pressed:a,onClick:()=>Ke(!a)})]}),S&&(0,Tt.jsx)(LX,{versions:b}),S&&b.reviewing!==null&&(0,Tt.jsx)(WX,{id:b.reviewing.id,versions:b,close:b.closeReview,look:Si},b.reviewing.id),U&&(0,Tt.jsx)(BK,{versions:b,close:()=>X(!1)}),V&&(0,Tt.jsx)(qY,{close:()=>W(!1)})]})})}var Ve,ru,SZ,kZ,J1,vi,iu,ws,Tt,Z1,CZ=f(()=>{"use strict";Ve=l(D(),1),ru=l(rn(),1),SZ=l(Ur(),1),kZ=l(tr(),1),J1=l(yt(),1),vi=l(Te(),1),iu=l(Ra(),1),ws=l(Pe(),1);Ge();YY();b1();aK();ns();FT();eP();DK();sP();HK();aP();eX();oX();dX();hg();mX();go();ss();SX();AX();DX();FX();$1();UX();$X();JX();as();KT();eZ();lZ();xZ();vZ();_Z();Tt=l(T(),1),{interfaceStore:Z1}=Xue(SZ.privateApis)});function TZ(e){return(0,EZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(CZ(),RZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,OP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,OP.jsx)(e,{...o})})}})}var EZ,OP,PZ=f(()=>{"use strict";EZ=l(D(),1),OP=l(T(),1)});function LZ(){let{on:e,notesRoom:t,body:n}=Vn(),[o]=(0,Il.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Il.useState)(!1);(0,Il.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,AZ.useSelect)(a=>[a(MZ.store).getSettings().isPreviewMode,a(OZ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Il.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Il.useEffect)(()=>()=>o.remove(),[o]),r?(0,IZ.createPortal)((0,DZ.jsx)(NZ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Il,IZ,NZ,MZ,AZ,OZ,DZ,VZ=f(()=>{"use strict";Il=l(D(),1),IZ=l(yr(),1),NZ=l(rt(),1),MZ=l(rn(),1),AZ=l(Te(),1),OZ=l(ng(),1);ss();DZ=l(T(),1)});var BZ=f(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Jue,privateApis as Que}from"@wordpress/route";import{unlock as efe,useRouter as tfe}from"@spacepress-admin/admin-toolkit";function HZ(e,t,n){let o=Jue(),r=tfe(),i=nfe(),s=(0,Nl.useRef)(t?null:e??null);(0,Nl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Nl.useCallback)(p=>{o({to:n(p.postType,p.postId)})},[o,n]),d=e&&!Rl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Nl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Nl,nfe,FZ=f(()=>{"use strict";Nl=l(D(),1);b1();({useCanGoBack:nfe}=efe(Que))});function ofe(){let e=(0,zZ.useSelect)(t=>t(UZ.store).get("core","showIconLabels"),[]);(0,jZ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var jZ,zZ,UZ,WZ,$Z=f(()=>{"use strict";jZ=l(D(),1),zZ=l(Te(),1),UZ=l(ng(),1);WZ=ofe});import{useNavigate as rfe}from"@wordpress/route";function YZ(e,t,n){let o=rfe(),r=(0,Q1.useRef)(null),i=(0,GZ.useSelect)(s=>{let a=s(qZ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,Q1.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var Q1,GZ,qZ,KZ=f(()=>{"use strict";Q1=l(D(),1),GZ=l(Te(),1),qZ=l(yt(),1)});function JZ(e,t){let n=(0,e0.useSelect)(r=>{let i=r(ZZ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!ife.includes(i.code))return null;let s=r(LP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,e0.useDispatch)(LP.store);(0,XZ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var XZ,e0,ZZ,LP,ife,QZ=f(()=>{"use strict";XZ=l(D(),1),e0=l(Te(),1),ZZ=l(yt(),1),LP=l(fo(),1),ife=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as sfe,useLinkProps as afe}from"@wordpress/route";import{unlock as lfe,SiteIconBackButton as cfe}from"@spacepress-admin/admin-toolkit";function eJ(){let{permalink:e,label:t}=(0,jg.useSelect)(o=>{let r=o(va.store),i=r.getCurrentPostType(),s=i?o(tJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ht.jsx)(va.PluginMoreMenuItem,{icon:$i,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,su.__)("View post","spacepress-admin")}):null}function mfe({to:e}){let t=Cp(),n=(0,Ml.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,gr.useEffect)(()=>{if(t)return U2(!0),()=>U2(!1)},[t]),t?.compact?(0,Ht.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,su.__)("Dashboard","spacepress-admin"),children:[(0,Ht.jsx)(at,{variant:"minimal",tone:"neutral",icon:Wi,label:(0,su.__)("Go back","spacepress-admin"),onClick:()=>Nc("admin")}),(0,Ht.jsx)(va.PluginMoreMenuItem,{icon:uc,onClick:()=>Nc("palette"),children:(0,su.__)("Search","spacepress-admin")}),n&&(0,Ht.jsx)(eJ,{})]}):(0,Ht.jsxs)(Ht.Fragment,{children:[!t&&(0,Ht.jsx)(cfe,{to:e,canRestore:()=>!wv()}),n&&(0,Ht.jsx)(eJ,{})]})}function gfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function hfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);WZ(),YZ(t,n,i),JZ(t,n);let a=sfe(),d=(0,gr.useRef)(),c=(0,Ml.useRefEffect)(A=>{A.inert=!0;function N(){r!==null&&a({to:s})}return A.parentElement?.addEventListener("click",N),()=>{A.parentElement?.removeEventListener("click",N),A.inert=!1}},[a,s,r]),{page:p,site:u,pageStyles:m,images:g,body:h,setBody:w,deck:b,styleRef:x,focusRef:y,revisionsRef:k}=IY(t,n,o),v=lY(h,t,n,o),{report:R}=Vn();(0,gr.useEffect)(()=>R({postType:t,postId:n,body:u?h:null,layout:!!u?.layout,locked:v.mode==="content",deck:!!p&&b}),[R,t,n,h,u,p,v.mode,b]);let S=(0,Ml.useMergeRefs)([x,y,o?c:null,d,w]),C=(0,gr.useRef)(null),P=afe({to:s}),I=(0,Ml.usePrevious)(o)??o;(0,gr.useEffect)(()=>{o!==I&&(o?C.current?.focus():d.current?.focus())},[o,I]);let O=HZ({postType:t,postId:n},o,i),_=(0,jg.useSelect)(A=>A(va.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:M}=(0,jg.useDispatch)(va.store);(0,gr.useLayoutEffect)(()=>{_&&M("post-only")},[_,M]);let E=(0,gr.useMemo)(()=>({...e,...O,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,O,v.mode]);return!t||!n?null:(0,Ht.jsxs)("div",{ref:k,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Ht.jsxs)(dfe,{postType:t,postId:n,settings:E,styles:e.styles,forceDisableBlockTools:o,contentRef:S,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ht.jsx)(ufe,{children:(0,Ht.jsx)(NY,{canvas:v,page:p,site:u,pageStyles:m,body:h,deck:b,children:(0,Ht.jsx)(mfe,{to:gfe(t,n,s)})})}),u&&g.map((A,N)=>(0,Ht.jsx)(Zq,{postId:n,postType:t,slot:A,interact:v.mode==="interact"},n+":"+N)),(0,Ht.jsx)(ffe,{}),!o&&(0,Ht.jsx)(LZ,{})]}),v.fixed&&(0,Ht.jsx)(sq,{}),v.mode==="interact"&&(0,Ht.jsx)(dY,{body:h,exit:v.exit}),(0,Ht.jsx)(pfe,{isActive:!o}),o&&r!==null&&(0,Ht.jsx)("a",{...P,className:ee("spacepress-admin-site-editor__hyperlink",P.className),"aria-label":(0,su.__)("Edit","spacepress-admin"),ref:C})]})}var gr,tJ,jg,va,su,Ml,Ht,dfe,pfe,ufe,ffe,bfe,nJ,oJ=f(()=>{"use strict";Me();Gt();Ge();gv();gr=l(D(),1),tJ=l(yt(),1),jg=l(Te(),1),va=l(Ur(),1),su=l(Pe(),1),Ml=l(tr(),1);Rv();ZG();QG();Ev();Uq();Jq();MY();DT();ns();PZ();ss();VZ();BZ();FZ();$Z();KZ();QZ();Ht=l(T(),1),{Editor:dfe,FullscreenMode:pfe,BackButton:ufe,PreferencesModal:ffe}=lfe(va.privateApis);bfe=(0,gr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ht.jsx)(hfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),nJ=TZ(bfe)});function zg({children:e}){return(0,rJ.jsx)(mo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var rJ,DP=f(()=>{"use strict";cl();rJ=l(T(),1)});import{unlock as xfe}from"@spacepress-admin/admin-toolkit";function wfe({settings:e,template:t,postType:n,postId:o}){let r=(0,t0.useRef)(null);return(0,_a.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,_a.jsx)(vs.BlockContextProvider,{value:{postId:o,postType:n},children:(0,_a.jsx)(yfe,{value:t,settings:e,children:(0,_a.jsx)(vs.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,_a.jsxs)(iJ.Disabled,{children:[(0,_a.jsx)(vs.__unstableEditorStyles,{styles:e.styles}),(0,_a.jsx)(vs.BlockList,{renderAppender:!1})]})})})})})}var t0,iJ,vs,_a,yfe,vfe,sJ,aJ=f(()=>{"use strict";t0=l(D(),1),iJ=l(rt(),1),vs=l(rn(),1);Rv();_a=l(T(),1),{ExperimentalBlockEditorProvider:yfe}=xfe(vs.privateApis);vfe=(0,t0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(wfe))}}),sJ=vfe});function VP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,cJ.jsx)("iframe",{src:t.toString(),title:(0,lJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var lJ,cJ,dJ=f(()=>{"use strict";lJ=l(Pe(),1),cJ=l(T(),1)});var uJ=bt((pnt,pJ)=>{"use strict";pJ.exports=window.wp.blockSerializationDefaultParser});function _fe(e){let t=(0,Sa.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Sa.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Sa.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Sa.createBlock)("core/html",{content:e})]}function fJ(e,t,n){if(!Gg(e))return;let o=(0,n0.select)(BP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Sa.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?_fe(s.originalContent):[s]);(0,n0.dispatch)(BP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Sa,BP,n0,mJ=f(()=>{"use strict";Sa=l(fi(),1),BP=l(yt(),1),n0=l(Te(),1);d0()});import{unlock as Sfe}from"@spacepress-admin/admin-toolkit";function*hJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*hJ(t.innerBlocks))}function HP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function gJ(e){return e?bJ((0,FP.parse)(e)):void 0}async function bJ(e){let t=[];for(let n of hJ(e))if(n.blockName==="core/navigation"){t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>gJ(HP(r)))):t.push(Sfe((0,Ho.resolveSelect)(Fo.store)).getNavigationFallbackId().then(r=>(0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>gJ(HP(i)))))}else n.blockName==="core/page-list"&&t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function kfe(e){if(e)return Promise.allSettled([(0,Ho.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ho.resolveSelect)(Fo.store).getEntityRecord("root","globalStyles",e)])}async function Ug(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new au("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType",t,n).then(o=>{let r=HP(o),i=r?(0,FP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&fJ(t,n,r),bJ(i)}),(0,Ho.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"site"}),(0,Ho.resolveSelect)(Fo.store).__experimentalGetCurrentGlobalStylesId().then(kfe),(0,Ho.resolveSelect)(Fo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ho,Fo,FP,au,jP=f(()=>{"use strict";Ho=l(Te(),1),Fo=l(yt(),1),FP=l(uJ(),1);mJ();au=class extends Error{}});var wJ={};jt(wJ,{default:()=>yJ});import{privateApis as Rfe}from"@wordpress/route";import{unlock as Cfe}from"@spacepress-admin/admin-toolkit";function Tfe(e){return"url"in e?(0,Xc.jsx)(VP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Xc.jsx)(sJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Xc.jsx)(nJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function yJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=Efe({from:e})??{},[o,r]=(0,Wg.useState)(),[i,s]=(0,Wg.useState)({isLoaded:!1,template:[]});if((0,Wg.useEffect)(()=>{let c=!1;return t&&Pfe(t,n).then(p=>{c||s({isLoaded:!0,template:p.template})}).catch(p=>{if(p instanceof au){c||r(p);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Tfe,...d}=t;return i.isLoaded?(0,Xc.jsx)(a,{...d,template:i.template??[]}):(0,Xc.jsx)(zg,{children:(0,Xc.jsx)(xJ.ProgressBar,{})})}var Wg,xJ,Xc,Efe,Pfe,vJ=f(()=>{"use strict";Wg=l(Ne(),1),xJ=l(rt(),1);oJ();DP();aJ();dJ();jP();Xc=l(T(),1),{useLoaderData:Efe}=Cfe(Rfe);Pfe=async(e,t)=>{try{await(t??Ug(e))}catch(o){if(!t||!(o instanceof au))throw o;await Ug(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var FJ=l(tI(),1),jJ=l(oo(),1);var sI=l(yt(),1),aI=l(Te(),1),lI=l(c0(),1);d0();var cI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,aI.select)(sI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&Gg(c));return t(a?{...e,path:(0,lI.addQueryArgs)(n,{_embed:"author"})}:e)};var s0=l(D(),1),br=l(Te(),1),lot=l(Zc(),1);wr();import{privateApis as rme}from"@wordpress/route";import{unlock as ime}from"@spacepress-admin/admin-toolkit";var KP=l(D(),1),NJ=l(Zc(),1);Me();var MJ=l(Pe(),1),GP=l(Te(),1),qP=l(yt(),1);import{privateApis as Ufe}from"@wordpress/route";import{Page as Wfe,useColorPreference as $fe,unlock as Gfe}from"@spacepress-admin/admin-toolkit";Me();var en=l(D(),1);Gt();var o0=l(Zc(),1);Ge();var _s=l(rt(),1),SJ=l(yt(),1),lu=l(Pe(),1),r0=l(tr(),1),kJ=l(jw(),1),_i=l(Te(),1),i0=l(fo(),1),RJ=l(qE(),1);import{NavigableRegion as Ife,useColorPreference as Nfe,Page as Mfe,unlock as Afe,EntityValidityProvider as Ofe,formatDocumentTitle as _J,useRouterState as UP,useSiteName as Lfe}from"@spacepress-admin/admin-toolkit";import{speak as Dfe}from"@wordpress/a11y";import{privateApis as Vfe}from"@wordpress/route";var Ic=l(D(),1);cl();var hl=l(Pe(),1),F2=l(Te(),1);Ge();go();Me();Gt();var m$=l(rt(),1);Ge();var r$=l(D(),1),i$=l(rt(),1),s$=l(T(),1);import{privateApis as Gle}from"@wordpress/route";import{unlock as qle}from"@spacepress-admin/admin-toolkit";var{createLink:Yle}=qle(Gle);function Kle(e,t){return(0,s$.jsx)(i$.__experimentalItem,{as:"a",ref:t,...e})}var Xle=(0,r$.forwardRef)(Kle),Zle=Yle(Xle),ev=Zle;var p$=l(D(),1);Gt();cl();var nv=l(rt(),1),u$=l(Pe(),1);Ge();Gt();var a$=l(T(),1);function b2({badge:e}){return e==null||e===""?null:(0,a$.jsx)(J5,{children:String(e)})}var f$=l(ae(),1);Ge();var tv={home:Gi,dashboard:Gi,page:Qa,pages:Qa,post:ip,verse:ip,book:Jd,docs:Jd,postContent:Jd,postList:ow,list:ow,listView:By,table:dm,database:dm,grid:Yd,image:$s,media:$s,brush:Za,calendar:NR,design:Za,settings:or,cog:or,gear:or,clock:gw,location:Fy,star:tp,person:ew,mail:Sy,people:el,pin:BC,users:el,plugins:Zd,postAuthor:ew,comment:zs,comments:zs,commentContent:zs,envelope:Sy,store:fc,commerce:fc,cart:fc,products:fc,globe:Ws,globals:Ws,shield:ep,starEmpty:tp,identity:ep,lock:TC,mapMarker:Fy,key:wC,tool:tl,tools:tl,chartBar:Ja,analytics:Ja,layout:_C,box:ER,archive:kf,bell:Ef,tag:a5,time:gw,category:ry,code:xy,file:Cy,wordpress:bm,styles:np,navigation:$y,payment:Kd,paragraph:qy,"admin-home":Gi,"admin-page":Qa,"admin-post":ip,"admin-media":$s,"admin-comments":zs,"admin-appearance":Za,"admin-plugins":Zd,"admin-users":el,"admin-tools":tl,"admin-settings":or,"admin-generic":or,"admin-site":Ws,"admin-site-alt3":Ws,"admin-network":Ws,"admin-customizer":np,"admin-links":$y,"book-alt":Jd,"chart-bar":Ja,"chart-area":Ja,"chart-line":Ja,"chart-pie":Ja,"editor-code":xy,"editor-table":dm,"grid-view":Yd,"list-view":By,"media-document":Cy,"media-archive":kf,"shield-alt":ep,"wordpress-alt":bm,groups:el,networking:Ws,"products-alt":fc,money:Kd,"money-alt":Kd,art:Za,category_icon:ry};function l$(e){let t=e.trim();if(t){if(Object.hasOwn(tv,t))return tv[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(tv,n))return tv[n]}}}var Jle={dashboard:Gi,settings:or,"settings-general":or,"settings-users":el,"settings-reading":qy,"settings-discussion":zs,"settings-plugins":Zd,"settings-tools":tl,"settings-deployments":kf,"settings-experiments":tl,page:Qa,post:ip,plugins:Zd,attachment:$s,media:$s,comment:zs,comments:zs,globals:Ws,tools:tl,users:el,"users-identity":ep,classic:bm,finance:Kd};function c$(e){for(let[t,n]of Object.entries(Jle))e(t,{icon:n})}var Qi=l(T(),1);function d$(e){return(0,p$.isValidElement)(e)&&(e.type===f$.SVG||e.type==="svg")}function x2(e){if(d$(e))return(0,Qi.jsx)(pt,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Qi.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=l$(e);if(d$(t))return(0,Qi.jsx)(pt,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,Qi.jsx)(nv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function ov(){return(0,Qi.jsx)(pt,{icon:(0,u$.isRTL)()?FR:UR})}function dl({icon:e,badge:t,trailing:n,children:o}){return(0,Qi.jsxs)(mo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[x2(e),(0,Qi.jsx)(nv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,Qi.jsx)(b2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var xp=l(T(),1);function Fm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,xp.jsx)(dl,{icon:t,badge:o,children:n});return s?(0,xp.jsxs)(m$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:ee("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,xp.jsx)(pt,{icon:_R,size:20})]}):(0,xp.jsx)(ev,{to:r,className:ee("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var g$=l(rt(),1);var rv=l(T(),1);function y2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,rv.jsx)(g$.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,rv.jsx)(dl,{icon:n,badge:r,trailing:(0,rv.jsx)(ov,{}),children:o})})}Me();var h$=l(D(),1);Gt();var yp=l(rt(),1);Ge();var b$=l(tr(),1),x$=l(Te(),1);go();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var Qs=l(T(),1),Qle=.2;function w2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,x$.useSelect)(p=>p(Le).getMenuItems(),[]),d=(0,h$.useMemo)(()=>a.filter(p=>p.parent===t),[a,t]),c=(0,b$.useReducedMotion)();return(0,Qs.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,Qs.jsx)(yp.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:p=>{p.preventDefault(),p.stopPropagation(),s()},onMouseDown:p=>p.preventDefault(),children:(0,Qs.jsx)(dl,{icon:n,badge:r,trailing:(0,Qs.jsx)(pt,{icon:VR,className:ee("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,Qs.jsx)(yp.__unstableAnimatePresence,{initial:!1,children:i&&(0,Qs.jsx)(yp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:Qle,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((p,u)=>(0,Qs.jsx)(Fm,{to:p.to,badge:p.badge,icon:p.icon,children:p.label},u))})})]})}var iv=l(T(),1);function v2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,iv.jsx)(ev,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,iv.jsx)(dl,{icon:n,badge:r,trailing:(0,iv.jsx)(ov,{}),children:o})})}Gt();cl();var wp=l(rt(),1),sv=l(Pe(),1);Ge();var w$=l(tr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var pl=l(T(),1);import{useNavigate as ece}from"@wordpress/route";var tce=.3,y$=e=>({x:e==="forward"?100:-100,opacity:0}),nce={initial:y$,animate:{x:0,opacity:1},exit:y$};function _2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,sv.isRTL)()?Nf:dc,c=(0,w$.useReducedMotion)(),p=ece(),u=async m=>{m.preventDefault(),await p({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,pl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,pl.jsx)(wp.__unstableAnimatePresence,{initial:!1,children:(0,pl.jsxs)(wp.__unstableMotion.div,{custom:o,variants:nce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:tce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,pl.jsxs)(mo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,pl.jsx)(at,{icon:d,onClick:u,label:(0,sv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,pl.jsx)(wp.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Gt();cl();var v$=l(rt(),1);Ge();var jm=l(Pe(),1),_$=l(Ne(),1),S$=l(Te(),1),k$=l(yt(),1);go();import{Link as oce}from"@wordpress/route";import{unlock as rce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Rn=l(T(),1),{Menu:Ec}=rce(v$.privateApis);function ice(){let{currentUser:e,logoutUrl:t}=(0,S$.useSelect)(i=>{let{getCurrentUser:s}=i(k$.store),{getDashboardContext:a}=i(Le);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,_$.useState)();return(0,Rn.jsx)(Cc.Provider,{delay:0,children:(0,Rn.jsxs)(Cc.Root,{children:[(0,Rn.jsxs)(Ec,{onOpenChange:()=>{},children:[(0,Rn.jsx)(Ec.TriggerButton,{render:(0,Rn.jsx)(Cc.Trigger,{"aria-label":(0,jm.__)("Account","spacepress-admin"),render:(0,Rn.jsx)(Xn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,Rn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Rn.jsx)(pt,{size:22,icon:ZR})})}),(0,Rn.jsxs)(Ec.Popover,{children:[(0,Rn.jsx)(Ec.Item,{render:(0,Rn.jsx)(oce,{to:"/profile"}),children:(0,Rn.jsx)(Ec.ItemLabel,{children:(0,jm.__)("Profile","spacepress-admin")})}),(0,Rn.jsx)(Ec.Item,{render:(0,Rn.jsx)("a",{href:t}),children:(0,Rn.jsx)(Ec.ItemLabel,{children:(0,jm.__)("Log out","spacepress-admin")})})]})]}),(0,Rn.jsx)(Cc.Popup,{children:(0,jm.__)("Account","spacepress-admin")})]})})}var R$=ice;Me();Gt();var cv=l(Te(),1),ml=l(Pe(),1),X$=l(yt(),1),Z$=l(av(),1);Ge();var kp=l(T$(),1),J$=l(jw(),1),L2=l(c0(),1);Um();import{SiteIconLink as xce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var es=l(T(),1),yce={displayShortcut:kp.displayShortcut.primary("k"),ariaKeyShortcut:kp.rawShortcut.primary("k"),label:kp.shortcutAriaLabel.primary("k")};function wce(){let{homeUrl:e,siteTitle:t}=(0,cv.useSelect)(a=>{let{getEntityRecord:d}=a(X$.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,L2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,cv.useDispatch)(J$.store),o=(0,ml.__)("Open command palette","spacepress-admin"),r=fl(),i,s;return r?r==="/"?(i={href:A2(e,r),"aria-label":(0,ml.__)("Back to site","spacepress-admin")},s=(0,ml.__)("\u2190 Back to site","spacepress-admin")):(i={href:A2(e,r),"aria-label":(0,ml.sprintf)((0,ml.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,L2.filterURLForDisplay)(e):"/"),(0,es.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,es.jsx)(xce,{to:"/","aria-label":(0,ml.__)("Go to the Dashboard","spacepress-admin")}),(0,es.jsx)(wm,{...i,className:ee("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,es.jsxs)("span",{children:[(0,es.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,Z$.decodeEntities)(t)}),(0,es.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,es.jsx)(Dr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,es.jsx)(at,{variant:"minimal",tone:"neutral",icon:uc,onClick:()=>n(),size:"compact",label:o,shortcut:yce})})]})}var Q$=wce;var Wm=l(D(),1),nG=l(Te(),1);go();import{useMatches as _ce}from"@spacepress-admin/admin-toolkit";var eG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},vce=(e,t,n)=>{if(!n||n===e)return!1;let o=eG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},dv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=eG(e),r=null,i=0;for(let s of t)s.to&&vce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Rp=(e,t)=>e?t.find(n=>n.id===e):void 0,D2=(e,t)=>{let n=Rp(Rp(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:D2(n.id,t)},tG=(e,t)=>{let n=Rp(Rp(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},V2=(e,t)=>{let n=Rp(e,t);if(n)return n.parent_type==="submenu"?n.id:V2(Rp(n.parent,t)?.id,t)};var Sce=(e,t)=>{if(e)return e.parent_type==="drilldown"?D2(e.id,t):V2(e.id,t)},B2=(e,t)=>{let n=dv(e,t);return[Sce(n,t),tG(n?.id,t)]};function oG(){let e=_ce(),t=(0,nG.useSelect)(a=>a(Le).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Wm.useState)(()=>B2(n,t)[0]),[i,s]=(0,Wm.useState)(()=>B2(n,t)[1]);return(0,Wm.useEffect)(()=>{let[a,d]=B2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Gt();var iG=l(rt(),1);Ge();var gl=l(Pe(),1);import{Link as kce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var li=l(T(),1),Rce={info:xC,warning:AR,star:r5,bell:Ef},rG={primary:"solid",secondary:"outline",link:"minimal"},Cce={info:(0,gl.__)("Information","spacepress-admin"),warning:(0,gl.__)("Warning","spacepress-admin"),urgent:(0,gl.__)("Urgent","spacepress-admin"),error:(0,gl.__)("Error","spacepress-admin")},Ece={info:"info",warning:"warning",urgent:"error",error:"error"};function sG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Rce[e.icon]:void 0,n=e.action?.style&&rG[e.action.style]?rG[e.action.style]:"outline";return(0,li.jsx)(iG.Notice,{status:Ece[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,li.jsxs)(Dr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,li.jsx)(pt,{icon:t,size:24,"aria-label":(0,gl.sprintf)((0,gl.__)("%s notification","spacepress-admin"),Cce[e.severity]||e.severity)}),(0,li.jsxs)(Dr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,li.jsxs)(Dr,{direction:"column",children:[(0,li.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,li.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,li.jsx)(Xn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,li.jsx)(kce,{to:e.action.url}),children:e.action.text})]})]})})}var aG=l(D(),1);cl();var pv=l(Pe(),1),uv=l(rt(),1),Pc=l(T(),1);import{Page as Tce}from"@spacepress-admin/admin-toolkit";var na=class extends aG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Pc.jsx)(Tce,{title:(0,pv.__)("Something went wrong","spacepress-admin"),children:(0,Pc.jsxs)(mo,{direction:"column",gap:4,align:"flex-start",children:[(0,Pc.jsx)("div",{style:{width:"100%"},children:(0,Pc.jsx)(uv.Notice,{status:"error",isDismissible:!1,children:(0,pv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Pc.jsx)(uv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,pv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var fv=l(D(),1);Gt();var lG=l(Te(),1),mv=l(Pe(),1),cG=l(rt(),1);go();var ln=l(T(),1);import{Link as Pce,useNavigate as Ice}from"@wordpress/route";import{unlock as Nce}from"@spacepress-admin/admin-toolkit";var{Menu:Fr}=Nce(cG.privateApis);function dG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function pG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!dG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Mce(e){if(!(e.callback||!e.to))return dG(e)?(0,ln.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,ln.jsx)(Pce,{to:e.to})}function Ace(e,t){return(0,ln.jsx)(Fr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:pG(e,t),children:e.label?(0,ln.jsx)(Fr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Oce(e,t){return(0,ln.jsxs)(fv.default.Fragment,{children:[(0,ln.jsx)(Fr.Separator,{}),(0,ln.jsxs)(Fr.Group,{children:[e.label&&(0,ln.jsx)(Fr.GroupLabel,{children:e.label}),H2(e.children,t)]})]},`group-${e.id}`)}function Lce(e,t){return(0,ln.jsxs)(Fr,{children:[(0,ln.jsx)(Fr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,ln.jsx)(Fr.ItemLabel,{children:e.label})}),(0,ln.jsx)(Fr.Popover,{children:H2(e.children,t)})]},`submenu-${e.id}`)}function H2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?Oce({...n,children:o},t):Lce({...n,children:o},t):Ace(n,t)})}function Dce({icon:e,item:t}){let[n,o]=(0,fv.useState)(!1),r=pG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,ln.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,mv.sprintf)((0,mv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Mce(t)})}function Vce({parent:e,icon:t,label:n}){let o=(0,lG.useSelect)(s=>s(Le).getMetaMenuItems(e),[e]),r=o.length,i=Ice();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,ln.jsx)(Dce,{icon:t,item:o[0]}):(0,ln.jsxs)(Fr,{children:[(0,ln.jsx)(Fr.TriggerButton,{render:(0,ln.jsx)(at,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,ln.jsx)(Fr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:H2(o,i)})]})}var uG=Vce;var Jt=l(T(),1),fG=["home","content","commerce","data","site","extensions"],mG={content:(0,hl.__)("Content","spacepress-admin"),commerce:(0,hl.__)("Commerce","spacepress-admin"),data:(0,hl.__)("Data","spacepress-admin"),site:(0,hl.__)("Manage","spacepress-admin"),extensions:(0,hl.__)("Extensions","spacepress-admin"),system:(0,hl.__)("System","spacepress-admin")};function Bce(e,t){return t||(e in mG?mG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Hce(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Bce(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!fG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...fG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Fce(){let e=(0,F2.useSelect)(b=>b(Le).getCurrentNudge(),[]),[t,n]=(0,Ic.useState)(),[o,r,i,s]=oG(),a=(0,F2.useSelect)(b=>b(Le).getMenuItems(),[]),d=(0,Ic.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",p=({id:b,direction:x})=>{n(x),r(b)},u=b=>{s(i===b?void 0:b)},m=(0,Ic.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Ic.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,Jt.jsx)(w2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>u(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Jt.jsx)(y2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:p,children:b.label},b.id):b.parent_type==="submenu"?(0,Jt.jsx)(v2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:p,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Jt.jsx)(Fm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),w=(0,Ic.useMemo)(()=>d?null:Hce(m),[d,m]);return(0,Jt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Jt.jsx)(Q$,{}),(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Jt.jsx)(_2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:p,content:w?(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(b=>(0,Jt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Jt.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Jt.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,Jt.jsx)(na,{children:(0,Jt.jsx)(sG,{nudge:e})}),(0,Jt.jsx)(mo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Jt.jsxs)(mo,{direction:"row",align:"center",justify:"space-between",children:[(0,Jt.jsx)(R$,{}),(0,Jt.jsx)(mo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Jt.jsx)(uG,{parent:"wp-logo",icon:Wf,label:(0,hl.__)("Help","spacepress-admin")})})]})})]})}var j2=Fce;var Mc=l(jw(),1),Ac=l(Ne(),1),Ep=l(Pe(),1);gv();var hv=l(Te(),1);import{useNavigate as zce}from"@wordpress/route";go();function Uce(){let e=zce(),t=(0,hv.useSelect)(o=>o(Le).getMenuItems(),[]);return{commands:(0,Ac.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Ep._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Ep.sprintf)((0,Ep.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:x2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,p=c?c.to:a.to;/^https?:\/\//i.test(p)||p.startsWith("//")?window.location.assign(p):e({to:p}),d()}}))},[t,e])}}function bG(){return(0,Mc.useCommandLoader)({name:"spacepress-admin/navigate",hook:Uce}),null}function xG(){let e=(0,hv.useRegistry)(),t=Cp(),n=(0,Ac.useRef)(!1);(0,Ac.useLayoutEffect)(()=>hG(()=>{n.current=!0,e.dispatch(Mc.store).open()}),[e]),(0,Ac.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Mc.store).isOpen()?n.current||(e.dispatch(Mc.store).close(),Nc("palette")):n.current=!1},Mc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var bv=l(Te(),1),yG="core",W2=!1;async function $2(){if(!W2){W2=!0;try{await(0,bv.resolveSelect)(yG).getPostTypes({per_page:-1})}catch{W2=!1}}}function Wce(){try{let t=(0,bv.select)(yG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var $ce=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function Gce(e,t){let n=t.filter(o=>o.slug!=="product");return $ce.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function qce(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Yce(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=qce(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function G2(e,t){try{let n=Wce(),o=e.flatMap(i=>Gce(i.path,n));return{menuItems:Yce(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}go();var q2=l(Ne(),1);ta();var wG=l(Te(),1),vG=l(yt(),1);import{useEntityValidity as Kce}from"@spacepress-admin/admin-toolkit";function xv(){let{isEntityValid:e,documentChanges:t}=Kce(),n=(0,wG.useSelect)(i=>i(vG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function Y2(){let{isDirty:e}=xv();return(0,q2.useEffect)(()=>{F$(e)},[e]),(0,q2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Tp=l(D(),1);import{unlock as Xce}from"@spacepress-admin/admin-toolkit";import{privateApis as Zce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var K2=l(T(),1),{useRouterState:Jce}=Xce(Zce),Qce=150;function X2(){let{isLoading:e,isTransitioning:t}=Jce({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Tp.useState)(0),[r,i]=(0,Tp.useState)(!1);return(0,Tp.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},Qce);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Tp.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,K2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,K2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}ta();Gt();cl();var nT=l(yt(),1),Oc=l(Te(),1),MG=l(Ra(),1),jr=l(Pe(),1);Ge();var AG=l(fo(),1),os=l(D(),1);import{errorMessage as ode,getNoticeFromSettledResults as rde,saveDirtyEntitiesSettled as ide,useBlocker as sde,useRouter as ade}from"@spacepress-admin/admin-toolkit";ns();var zr=l(T(),1),lde={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function oT(){let e=ade(),t=(0,Oc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=xv(),{clearEntityRecordEdits:s}=(0,Oc.useDispatch)(nT.store),{createErrorNotice:a}=(0,Oc.useDispatch)(AG.store),d=(0,Oc.useSelect)(P=>i.some(I=>P(nT.store).isSavingEntityRecord(I.kind,I.name,I.key)),[i]),[c,p]=(0,os.useState)(!1),u=(0,os.useRef)(!1),m=(0,os.useRef)(!1),g=(0,os.useRef)(i),h=(0,os.useRef)(o);h.current=o;let w=(0,os.useRef)(!1);w.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=sde({shouldBlockFn:({current:P,next:I})=>h.current&&P.pathname!==I.pathname&&!(w.current&&CG(P.pathname,I.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,os.useEffect)(()=>e.subscribe("onResolved",({toLocation:P})=>{if(RG(P.pathname)||TG(),!!m.current){for(let I of g.current)I.key!==void 0&&s(I.kind,I.name,I.key);m.current=!1,g.current=[]}}),[s,e]);let y=n?(0,jr.__)("Save changes before leaving?","spacepress-admin"):(0,jr.__)("Fix errors before leaving?","spacepress-admin"),k=n?(0,jr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,jr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,jr.__)("Discard changes","spacepress-admin"),R=n?tT()?(0,jr.__)("Save Version","spacepress-admin"):(0,jr.__)("Save changes","spacepress-admin"):(0,jr.__)("Continue editing","spacepress-admin"),S=P=>void a(P,{...lde,icon:(0,zr.jsx)(pt,{icon:sC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,zr.jsx)(Xs.Root,{open:!0,title:y,onOpenChange:P=>{P||C()},children:(0,zr.jsxs)(Xs.Popup,{children:[(0,zr.jsxs)(Xs.Header,{children:[(0,zr.jsx)(Xs.Heading,{}),(0,zr.jsx)(Xs.CloseIcon,{})]}),(0,zr.jsx)("p",{children:k}),(0,zr.jsxs)(Xs.Footer,{children:[(0,zr.jsx)(Xn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,MG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,zr.jsx)(Xn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,jr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!u.current){u.current=!0,p(!0),m.current=!1,g.current=[];try{let P=tT();if(P){await P()&&x.proceed();return}let I=await ide({registry:t,dirtyEntityRecords:i});if(r?.dirty&&I.push(...await Promise.allSettled([r.save()])),I.every(_=>_.status==="fulfilled")){x.proceed();return}let O=rde({results:I,messages:{error:(0,jr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});O.kind==="error"&&S(O.message)}catch(P){S(ode(P,(0,jr.__)("Unable to save changes.","spacepress-admin")))}finally{u.current=!1,p(!1)}}},children:R})]})]})}):null}var Je=l(T(),1),Bfe=(0,en.lazy)(()=>import("@spacepress-admin/ai-agent")),Hfe=(0,en.lazy)(()=>Promise.resolve().then(()=>(vJ(),wJ))),{Outlet:zP,useLoaderData:CJ}=Afe(Vfe),Ffe=.2,cu=(0,en.createContext)("");function jfe(e){let t=(0,en.useRef)(!1),n=UP({select:m=>m.location.pathname}),o=CJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=Lfe(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,_i.useSelect)(m=>({labels:!a&&i?m(SJ.store).getPostType(i)?.labels:void 0,menuItems:m(Le).getMenuItems()}),[a,i]),{fullTitle:p,leafTitle:u}=(0,en.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=dv(n,c);if(m){let w=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:_J(m,w,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:_J(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,en.useLayoutEffect)(()=>{p&&(document.title=p)},[p]),(0,en.useEffect)(()=>{u&&H$(u)},[u]),(0,en.useEffect)(()=>{if(!t.current){t.current=!0;return}u&&Dfe(u,"assertive")},[u])}function zfe(){let e=(0,_i.useSelect)(b=>b(Le).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Nfe(),n=(0,r0.useViewportMatch)("medium","<"),[o,r]=(0,en.useState)(!1),i=(0,_s.__unstableUseNavigateRegions)(),s=(0,r0.useReducedMotion)(),a=UP({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=UP({select:b=>b.location.pathname});jfe(a),bG(),xG();let{createErrorNotice:c}=(0,_i.useDispatch)(i0.store);function p(b){c((0,lu.sprintf)((0,lu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:u}=CJ({from:a})??{};(0,en.useEffect)(()=>{r(!1)},[d,n]);let m=ai(),g=u?.isPreview&&n&&!m;(0,en.useEffect)(()=>{B$(d)},[d]),(0,en.useEffect)(()=>{if(!e)return;let b=!0,x;return $2(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(x=y,(0,_i.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>G2((0,_i.select)(Le).getRoutes(),(0,_i.select)(Le).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,_i.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Je.jsx)(at,{variant:"minimal",tone:"neutral",icon:IC,onClick:()=>r(!0),label:(0,lu.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:Ffe,ease:"easeOut"};return(0,Je.jsx)(_s.SlotFillProvider,{children:(0,Je.jsxs)(Ofe,{children:[(0,Je.jsxs)(o0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Je.jsx)(X2,{}),(0,Je.jsxs)(o0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Je.jsx)(Mfe.SidebarToggleFill,{children:h}),(0,Je.jsx)(Y2,{}),(0,Je.jsx)(oT,{}),(0,Je.jsx)(kJ.CommandMenu,{}),(0,Je.jsx)(i0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Je.jsx)("div",{...i,ref:i.ref,className:ee("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":u&&!u.isPreview,"is-canvas-compact":u?.size==="compact"}),children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Je.jsx)(_s.__unstableAnimatePresence,{children:n&&o&&(0,Je.jsx)(_s.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Je.jsx)(_s.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Je.jsx)(_s.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Je.jsx)(j2,{})})}),!n&&!m&&(0,Je.jsx)(Ife,{ariaLabel:(0,lu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Je.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Je.jsx)(j2,{})})}),(0,Je.jsx)(cu.Provider,{value:"base",children:(0,Je.jsx)(zP,{})}),(0,Je.jsx)(cu.Provider,{value:"stage",children:(0,Je.jsx)(zP,{})}),(0,Je.jsx)(cu.Provider,{value:"inspector",children:(0,Je.jsx)(zP,{})}),u&&(0,Je.jsx)(o0.ThemeProvider,{color:t.app,children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Je.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Je.jsx)("div",{className:ee("spacepress-admin-layout__canvas",{"is-full-canvas":!u.isPreview,"has-mobile-drawer":g}),children:(0,Je.jsx)(na,{children:(0,Je.jsx)(en.Suspense,{fallback:null,children:(0,Je.jsx)(Hfe,{currentRouteId:a})})})})]})})]})})]})]}),(0,Je.jsx)(RJ.PluginArea,{onError:p}),e&&(0,Je.jsx)(na,{children:(0,Je.jsx)(en.Suspense,{fallback:null,children:(0,Je.jsx)(Bfe,{})})})]})})}var WP=zfe;DP();jP();function EJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}_p();ta();Um();var hr=l(T(),1),{createRootRoute:qfe,createRoute:TJ,createRouter:Yfe,createLazyRoute:Kfe,createBrowserHistory:AJ,useLoaderData:Xfe,parseHref:OJ}=Gfe(Ufe),du=e=>import(e);function YP({children:e,wrapperClassname:t}){let{themeColorSettings:n}=$fe();return(0,hr.jsx)(NJ.ThemeProvider,{color:n.app,children:(0,hr.jsx)("div",{className:ee("spacepress-admin-layout__surface",t),children:(0,hr.jsx)(na,{children:e})})})}function Zfe(){let e=(0,KP.useContext)(cu);if(!e)return(0,hr.jsx)(WP,{});if(e==="stage")return(0,hr.jsx)(YP,{wrapperClassname:"is-stage",children:(0,hr.jsx)(Wfe,{children:(0,hr.jsx)(zg,{children:(0,hr.jsx)("h1",{children:(0,MJ.__)("Route not found","spacepress-admin")})})})})}var $P=qfe({component:WP,loader:async()=>{await Promise.all([(0,GP.resolveSelect)(qP.store).getEntityRecord("root","__unstableBase"),(0,GP.resolveSelect)(qP.store).getCurrentUser()])}});function PJ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=Ug(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function Jfe(e,t){return function(){let{inspector:o}=Xfe({from:e})??{};switch((0,KP.useContext)(cu)){case"inspector":return t.inspector&&o?(0,hr.jsx)(YP,{wrapperClassname:"is-inspector",children:(0,hr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,hr.jsx)(YP,{wrapperClassname:"is-stage",children:(0,hr.jsx)(t.stage,{})}):null}return null}}var IJ=({search:e})=>({search:e});function Qfe(e,t,n){return n?e.lazy(()=>du(n).then(o=>Kfe(t)({component:Jfe(t,o)}))):e}var eme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?TJ({getParentRoute:()=>$P,loaderDeps:IJ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await du(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await du(o);if(s)return PJ({...n,...s})(i)}}):TJ({getParentRoute:()=>$P,loaderDeps:IJ,path:n.path,loader:PJ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return Qfe(r,n.path,n.content_module)});return $P.addChildren(t)};function LJ(e){let t=fl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),vp(n)}function tme(e){return AJ({parseLocation:()=>{let t=new URL(window.location.href),n=O2(T2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return OJ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of E2())o.set(r,i);return LJ(`${window.location.pathname}?${o}`)}})}function nme(){let e=ai();return AJ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=O2(e?T2(t):t);return OJ(n,window.history.state)},createHref:e?V$:LJ})}function ome(e){if(!fl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,lv(i),s),e.replace=(r,i,s)=>o(r,lv(i),s),e}var DJ=(e=[])=>{let t=eme(e),{mountPath:n}=Tc(),o=EJ(window.location.pathname,n)==="browser"?nme():tme(n),r=ome(o);return Yfe({context:{returnPath:fl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Zfe,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};_p();ta();Um();go();var VJ=l(Te(),1);go();var HJ=l(T(),1);function BJ(){let t=(0,VJ.useSelect)(r=>r(Le).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,HJ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var pu=l(T(),1),{RouterProvider:sme}=ime(rme);jJ.default.use(cI);function ame(){let e=(0,br.useSelect)(n=>n(Le).getRoutes(),[]),t=(0,s0.useMemo)(()=>DJ(e),[e]);return(0,pu.jsx)(sme,{router:t})}async function lme(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};W$(a),j$(a),K$(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:p}=await du(c.route_module);return{...c,...p}}return c})),e.forEach((0,br.dispatch)(Le).registerRoute),t.forEach(c=>{(0,br.dispatch)(Le).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,br.dispatch)(Le).registerSiteHubHelpMenuItem(c.id,c)}),c$((0,br.dispatch)(Le).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let p=await du(c);typeof p.init=="function"&&await p.init()}catch(p){console.error(`Failed to load init module ${c}:`,p)}})),r?.dashboard_widget_types&&(0,br.dispatch)(Le).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,br.dispatch)(Le).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,br.dispatch)(Le).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,FJ.createRoot)(s);return d.render((0,pu.jsxs)(s0.StrictMode,{children:[(0,pu.jsx)(ame,{}),(0,pu.jsx)(BJ,{})]})),()=>{d.unmount();for(let c of e)(0,br.dispatch)(Le).unregisterRoute(c.path);for(let c of t)(0,br.dispatch)(Le).unregisterMenuItem(c.id);for(let c of n)(0,br.dispatch)(Le).unregisterSiteHubHelpMenuItem(c.id)}}var cme=lme;var Ss=l(Te(),1);go();function dme(e,t){(0,Ss.dispatch)(Le).updateMenuItem(e,t)}function pme(e){(0,Ss.dispatch)(Le).unregisterSiteHubHelpMenuItem(e)}function ume(e){(0,Ss.dispatch)(Le).setNudges(e)}function fme(e){(0,Ss.dispatch)(Le).registerDashboardNotice(e)}function mme(e){(0,Ss.dispatch)(Le).unregisterDashboardNotice(e)}function gme(e,t){(0,Ss.dispatch)(Le).updateDashboardNotice(e,t)}function hme(e){(0,Ss.dispatch)(Le).registerModal(e)}function bme(e){(0,Ss.dispatch)(Le).unregisterModal(e)}function xme(e){(0,Ss.dispatch)(Le).setDashboardContext(e)}go();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}_p();ta();export{G2 as buildSitemapData,cme as init,ai as isEmbedded,$2 as preloadSitemapData,fme as registerDashboardNotice,hme as registerModal,xme as setDashboardContext,ume as setNudges,Tc as siteConfig,Le as store,mme as unregisterDashboardNotice,bme as unregisterModal,pme as unregisterSiteHubHelpMenuItem,gme as updateDashboardNotice,dme as updateMenuItem};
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
