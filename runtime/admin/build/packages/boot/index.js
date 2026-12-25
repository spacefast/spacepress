import '__i18n__';
var WJ=Object.create;var s0=Object.defineProperty;var $J=Object.getOwnPropertyDescriptor;var GJ=Object.getOwnPropertyNames;var qJ=Object.getPrototypeOf,YJ=Object.prototype.hasOwnProperty;var u=(e,t)=>()=>(e&&(t=e(e=0)),t);var bt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),jt=(e,t)=>{for(var n in t)s0(e,n,{get:t[n],enumerable:!0})},KJ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of GJ(t))!YJ.call(e,r)&&r!==n&&s0(e,r,{get:()=>t[r],enumerable:!(o=$J(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?WJ(qJ(e)):{},KJ(t||!e||!e.__esModule?s0(n,"default",{value:e,enumerable:!0}):n,e));var wr=bt((vme,QP)=>{"use strict";QP.exports=window.ReactDOM});var tI=bt(a0=>{"use strict";var eI=wr();a0.createRoot=eI.createRoot,a0.hydrateRoot=eI.hydrateRoot;var _me});var oo=bt((kme,nI)=>{"use strict";nI.exports=window.wp.apiFetch});var yt=bt((Rme,oI)=>{"use strict";oI.exports=window.wp.coreData});var Ee=bt((Cme,rI)=>{"use strict";rI.exports=window.wp.data});var l0=bt((Eme,iI)=>{"use strict";iI.exports=window.wp.url});function $g(e){return e!=="attachment"&&!e.startsWith("wp_")}var c0=u(()=>{"use strict"});var D=bt((Nme,dI)=>{"use strict";dI.exports=window.React});var Jc=bt((Mme,pI)=>{"use strict";pI.exports=window.wp.theme});var Ra=bt((Ame,uI)=>{"use strict";uI.exports=window.wp.hooks});function Rs(e){return d0.add(e),()=>{d0.delete(e)}}function mI(e){return p0.add(e),()=>{p0.delete(e)}}function ed(e){let t=e.key===ks?{tab:Qc,...Ri}:{tab:Qc,away:!0,versions:Ri.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===ks?e.selection:qg,spacepress:t}})}function XJ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Ca.get(a)?.doc===n)return Ca.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:qg,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(p,f)=>{if(p!=="editorState")return c(p,f);a===ks&&(d.selection=f?.selection??qg,ed(d))},o.on("change",mu),n.on("afterTransaction",({origin:p,changed:f})=>{if(f.size&&d.changes++,p instanceof i.UndoManager&&f.size)for(let m of p0)m(a)}),Ca.set(a,d),ed(d),mu(),d}function m0(e){if(e===ks)return;let t=Go(ks);ks=e,Ri={versions:Ri.versions};for(let n of[t,Go(e)])n&&(n.selection=qg,ed(n));mu()}function g0(e){Ri={...Ri,...e};let t=Go(ks);t&&ed(t)}function h0(){Ri={...Ri,versions:Date.now()};for(let e of Ca.values())ed(e)}function gI(){Ri={...Ri,notes:Date.now()};let e=Go(ks);e&&ed(e)}async function hI(){let e=()=>Array.from(Ca.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function bI(e){let t=Ca.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function xI(e){let t=Array.from(Go(ks)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)u0.set(n,n===Qc||e.includes(n)?0:(u0.get(n)??0)+1);mu()}function Yg(e){gu.has(e)||(gu.add(e),yI.has(e)||Ca.get(e)?.leave(),mu())}function Ea(e,t){let n=Go(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(u0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var fI,f0,qg,Ca,d0,p0,ks,Ri,Qc,hu,_n,Go,mu,u0,gu,yI,b0,Gg,vr=u(()=>{"use strict";fI=l(oo(),1),f0=l(Ra(),1),qg={type:"none"},Ca=new Map,d0=new Set,p0=new Set,ks=null,Ri={},Qc=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),hu=()=>!!window.__experimentalEnableRealTimeCollaboration,_n=e=>{let t=window._wpCollaborationDisabledPostTypes;return hu()&&!(Array.isArray(t)&&t.includes(e))},Go=e=>e===null?void 0:Ca.get(e),mu=()=>{for(let e of d0)e()};(0,f0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=XJ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),gu.has(o.key)&&o.leave()}),r}),100);(0,f0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));u0=new Map;gu=new Set,yI=new Set,b0=e=>gu.has(e);Gg=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");fI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=Gg(i);s&&yI.add(s)}let o=({room:i})=>!gu.has(Gg(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:p})=>p)).map(Gg);if(a!==403||!c.some(Boolean))throw s;for(let p of c)p&&Yg(p);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>Gg(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:p})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:p},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function wI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=wI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function ZJ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=wI(e))&&(o&&(o+=" "),o+=t);return o}var X,Me=u(()=>{"use strict";X=ZJ});var Te=bt((Dme,vI)=>{"use strict";vI.exports=window.wp.i18n});function ft(e,t){let n=SI.useRef(_I);return n.current===_I&&(n.current=e(t)),n}var SI,_I,Wn=u(()=>{"use strict";"use client";SI=l(D(),1),_I={}});function Co(e,t,n,o){let r=ft(RI).current;return JJ(r,e,t,n,o)&&CI(r,[e,t,n,o]),r.callback}function kI(e){let t=ft(RI).current;return QJ(t,e)&&CI(t,e),t.callback}function RI(){return{callback:null,cleanup:null,refs:[]}}function JJ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function QJ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function CI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Ll=u(()=>{"use strict";Wn()});function td(e){return eQ>=e}var EI,eQ,Kg=u(()=>{"use strict";EI=l(D(),1),eQ=parseInt(EI.version,10)});function x0(e){if(!TI.isValidElement(e))return null;let t=e,n=t.props;return(td(19)?n?.ref:t.ref)??null}var TI,PI=u(()=>{"use strict";TI=l(D(),1);Kg()});function bu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var y0=u(()=>{"use strict"});function et(){}var _r,tt,zt=u(()=>{"use strict";_r=Object.freeze([]),tt=Object.freeze({})});function II(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var NI=u(()=>{"use strict"});function MI(e,t){return typeof e=="function"?e(t):e}var AI=u(()=>{"use strict"});function OI(e,t){return typeof e=="function"?e(t):e}var LI=u(()=>{"use strict"});function _t(e,t,n,o,r){if(!n&&!o&&!r&&!e)return Xg(t);let i=Xg(e);return t&&(i=xu(i,t)),n&&(i=xu(i,n)),o&&(i=xu(i,o)),r&&(i=xu(i,r)),i}function VI(e){if(e.length===0)return DI;if(e.length===1)return Xg(e[0]);let t=Xg(e[0]);for(let n=1;n<e.length;n+=1)t=xu(t,e[n]);return t}function Xg(e){return HI(e)?{...e(DI)}:tQ(e)}function xu(e,t){return HI(t)?t(e):nQ(e,t)}function tQ(e){let t={...e};for(let n in t){let o=t[n];BI(n,o)&&(t[n]=FI(o))}return t}function nQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=bu(e.style,o);break}case"className":{e[n]=w0(e.className,o);break}default:BI(n,o)?e[n]=oQ(e[n],o):e[n]=o}}return e}function BI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function HI(e){return typeof e=="function"}function oQ(e,t){return t?e?(...n)=>{let o=n[0];if(jI(o)){let i=o;yu(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:FI(t):e}function FI(e){return e&&((...t)=>{let n=t[0];return jI(n)&&yu(n),e(...t)})}function yu(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function w0(e,t){return t?e?t+" "+e:t:e}function jI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var DI,zI=u(()=>{"use strict";y0();DI={}});var Ta=u(()=>{"use strict";zI()});function ye(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=aQ(o));let r=rQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??tt;return lQ(e,o,r,i)}function rQ(e,t,n){let{className:o,style:r}=e,{state:i=tt,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,p=c?MI(o,i):void 0,f=c?OI(r,i):void 0,m=c?II(i,d):tt,g=c&&a?iQ(a):void 0,h=c?bu(m,g)??{}:tt;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=kI([h.ref,x0(n),...s]):h.ref=Co(h.ref,x0(n),s):Co(null,null)),c?(p!==void 0&&(h.className=w0(h.className,p)),f!==void 0&&(h.style=bu(h.style,f)),h):tt}function iQ(e){return Array.isArray(e)?VI(e):_t(void 0,e)}function aQ(e){if(e?.$$typeof!==sQ)return e;let t=Pa.Children.toArray(e)[0];return Pa.isValidElement(t)?t:e}function lQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=_t(n,t.props);return r.ref=n.ref,Pa.cloneElement(t,r)}return cQ(e,n)}function cQ(e,t){return e==="button"?(0,v0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,v0.createElement)("img",{alt:"",...t,key:t.key}):Pa.createElement(e,t)}var Pa,v0,sQ,Xe=u(()=>{"use strict";Pa=l(D(),1);Ll();PI();y0();zt();NI();AI();LI();Ta();v0=l(D(),1);sQ=Symbol.for("react.lazy")});function dQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var pQ,rt,pn=u(()=>{"use strict";pQ=dQ("https://base-ui.com/production-error","Base UI"),rt=pQ});var E=bt((lge,UI)=>{"use strict";UI.exports=window.ReactJSXRuntime});var uQ,wu,_0=u(()=>{"use strict";uQ=l(D(),1),wu={...uQ}});function ne(e){let t=ft(mQ).current;return t.next=e,fQ(t.effect),t.trampoline}function mQ(){let e={next:void 0,callback:gQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function gQ(){}var S0,fQ,dt=u(()=>{"use strict";"use client";_0();Wn();S0=wu.useInsertionEffect,fQ=S0&&S0!==wu.useLayoutEffect?S0:e=>e()});var WI,hQ,Y,Fe=u(()=>{"use strict";"use client";WI=l(D(),1),hQ=()=>{},Y=typeof document<"u"?WI.useLayoutEffect:hQ});function nd(e){$I.useEffect(e,_r)}var $I,Zg=u(()=>{"use strict";"use client";$I=l(D(),1);zt()});function ro(){let e=ft(Sr.create).current;return nd(e.disposeEffect),e}var Jg,xge,k0,Qg,Sr,Ci=u(()=>{"use strict";"use client";Wn();Zg();Jg=null,xge=globalThis.requestAnimationFrame,k0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},Qg=new k0,Sr=class e{static create(){return new e}static request(t){return Qg.request(t)}static cancel(t){return Qg.cancel(t)}currentId=Jg;request(t){this.cancel(),this.currentId=Qg.request(()=>{this.currentId=Jg,t()})}cancel=()=>{this.currentId!==Jg&&(Qg.cancel(this.currentId),this.currentId=Jg)};disposeEffect=()=>this.cancel}});function Jr(e){return e==null?e:"current"in e?e.current:e}var R0=u(()=>{"use strict"});function C0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var GI=u(()=>{"use strict"});var We={};jt(We,{endingStyle:()=>vu,startingStyle:()=>Dl});var Dl,vu,eh=u(()=>{"use strict";Dl="data-starting-style",vu="data-ending-style"});function bQ(e){if(!th){let t=[];th=t,queueMicrotask(()=>{th=null,E0.flushSync(()=>{for(let n of t)n()})})}th.push(e)}function od(e,t=!1,n=!1){let o=ro();return ne((r,i=null)=>{o.cancel();let s=Jr(e);if(s==null)return;let a=s,d=()=>{if(!n){E0.flushSync(r);return}bQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(C0(a).map(p=>p.finished.then(et))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(C0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let p=Dl;if(!a.hasAttribute(p)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(p)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[p]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var E0,th,nh=u(()=>{"use strict";"use client";E0=l(wr(),1);Ci();dt();zt();R0();GI();eh();th=null});function Eo(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=ne(i),a=od(o,n,r);qI.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var qI,Ia=u(()=>{"use strict";"use client";qI=l(D(),1);dt();nh()});var xQ,yQ,To,on=u(()=>{"use strict";eh();xQ={[Dl]:""},yQ={[vu]:""},To={transitionStatus(e){return e==="starting"?xQ:e==="ending"?yQ:null}}});function Ei(e,t=!1,n=!1,o=!1){let[r,i]=T0.useState(e&&t?"idle":void 0),[s,a]=T0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),Y(()=>{if(!e&&s&&r!=="ending"&&n){let d=Sr.request(()=>{i("ending")});return()=>{Sr.cancel(d)}}},[e,s,r,n]),Y(()=>{if(!e||t||r===void 0)return;let d=Sr.request(()=>{i(void 0)});return()=>{Sr.cancel(d)}},[t,e,r]),Y(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=Sr.request(()=>{i("idle")});return()=>{Sr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var T0,rd=u(()=>{"use strict";"use client";T0=l(D(),1);Fe();Ci()});var id=u(()=>{"use strict";zt()});function St(){let e=ft(io.create).current;return nd(e.disposeEffect),e}var _u,io,$n=u(()=>{"use strict";"use client";Wn();Zg();_u=0,io=class e{static create(){return new e}currentId=_u;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=_u,n()},t)}isStarted(){return this.currentId!==_u}clear=()=>{this.currentId!==_u&&(clearTimeout(this.currentId),this.currentId=_u)};disposeEffect=()=>this.clear}});var YI=u(()=>{"use strict"});var jge,zge,KI=u(()=>{"use strict";on();jge=We.startingStyle,zge=We.endingStyle});var XI=u(()=>{"use strict";YI();KI()});var Ne=bt((Wge,ZI)=>{"use strict";ZI.exports=window.wp.element});function I0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&SQ(document)),e.__wpStyleRuntime}function _Q(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${P0}]`))if(n.getAttribute(P0)===t)return!0;return!1}function JI(e,t,n){if(!e.head)return;let o=I0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_Q(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function SQ(e){let t=I0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)JI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function kQ(e,t){let n=I0();n.styles.set(e,t);for(let o of n.documents.keys())JI(o,e,t)}var P0,Gn,Cs=u(()=>{"use strict";P0="data-wp-hash";typeof process>"u",kQ("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Gn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function M0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&CQ(document)),e.__wpStyleRuntime}function RQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N0}]`))if(n.getAttribute(N0)===t)return!0;return!1}function QI(e,t,n){if(!e.head)return;let o=M0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(RQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function CQ(e){let t=M0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QI(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function EQ(e,t){let n=M0();n.styles.set(e,t);for(let o of n.documents.keys())QI(o,e,t)}var N0,un,Ti=u(()=>{"use strict";N0="data-wp-hash";typeof process>"u",EQ("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');un={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Bl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=Vl.useRef(e!==void 0),[i,s]=Vl.useState(()=>t),a=r&&e!==void 0?e:i,d=Vl.useCallback(c=>{r||s(c)},[]);return[a,d]}var Vl,oh=u(()=>{"use strict";"use client";Vl=l(D(),1)});function eN(){return rh.useContext(A0)}var rh,A0,O0=u(()=>{"use strict";"use client";rh=l(D(),1),A0=rh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function ih(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=ne(r),[,s]=Es.useState(0),a=ft(PQ).current,d=ft(TQ).current,c=Es.useRef(0),p=Es.useRef(!0),f=Es.useRef(null),m=Es.useRef(null),g=ne(()=>{p.current||(p.current=!0,s(R=>R+1))}),h=ne((R,k)=>{d.set(R,k),g()}),w=ne(R=>{d.delete(R),g()}),b=ne(R=>{let k=new Map;return n.current.length=0,o&&(o.current.length=0),R.forEach(C=>{k.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,k});function x(R){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||R.length<2)return;let k=new MutationObserver(T=>{if(!MQ(T))return;let I=null;for(let A of R)if(A.isConnected){if(I&&nN(I,A)>0){k.disconnect(),g();return}I=A}});m.current=k;let C=new Set;for(let T=1;T<R.length;T+=1){let I=NQ(R[T-1],R[T]);I&&C.add(I)}C.forEach(T=>k.observe(T,{childList:!0}))}let y=ne(()=>{let[R,k]=IQ(d),C=b(R),T=f.current,I=!T||T.length!==R.length||R.some((A,v)=>{let N=T[v];return A.index!==N.index||A.element!==N.element||A.registration.index!==N.registration.index||A.registration.metadata!==N.registration.metadata});x(k),f.current=R,p.current=!1,I&&(a.forEach(A=>A(C)),i(C))});Y(()=>(!p.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),Y(()=>{p.current&&y()}),Y(()=>()=>{m.current?.disconnect(),p.current=!0},[]);let S=ne(R=>(a.add(R),()=>{a.delete(R)})),_=Es.useMemo(()=>({register:h,unregister:w,subscribeMapChange:S,nextIndexRef:c}),[h,w,S,c]);return(0,tN.jsx)(A0.Provider,{value:_,children:t})}function TQ(){return new Map}function PQ(){return new Set}function IQ(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>nN(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function NQ(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function MQ(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function nN(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Es,tN,L0=u(()=>{"use strict";"use client";Es=l(D(),1);Wn();dt();Fe();O0();tN=l(E(),1)});function ah(){let[,e]=sh.useState({});return sh.useCallback(()=>{e({})},[])}var sh,D0=u(()=>{"use strict";"use client";sh=l(D(),1)});function AQ(e,t="mui"){let n=lh.useRef(void 0),o=ah(),r=e??n.current;return lh.useEffect(()=>{n.current==null&&(oN+=1,n.current=`${t}-${oN}`,e==null&&o())},[e,t,o]),r}function Na(e,t){if(rN!==void 0){let n=rN();return e??(t?`${t}-${n}`:n)}return AQ(e,t)}var lh,oN,rN,Su=u(()=>{"use strict";"use client";lh=l(D(),1);_0();D0();oN=0;rN=wu.useId});function It(e){return Na(e,"base-ui")}var Po=u(()=>{"use strict";"use client";Su()});function ke(e,t,n,o){let r=!1,i=!1,s=o??tt;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Ot=u(()=>{"use strict";zt()});var ge={};jt(ge,{cancelOpen:()=>lee,chipRemovePress:()=>UQ,clearPress:()=>zQ,closePress:()=>FQ,closeWatcher:()=>eee,decrementPress:()=>GQ,disabled:()=>dee,drag:()=>ree,escapeKey:()=>QQ,focusOut:()=>JQ,imperativeAction:()=>fee,incrementPress:()=>$Q,initial:()=>uee,inputBlur:()=>KQ,inputChange:()=>qQ,inputClear:()=>YQ,inputPaste:()=>XQ,inputPress:()=>ZQ,itemPress:()=>HQ,keyboard:()=>nee,linkPress:()=>jQ,listNavigation:()=>tee,missing:()=>pee,none:()=>OQ,outsidePress:()=>BQ,pointer:()=>oee,popupClose:()=>aee,scrub:()=>see,siblingOpen:()=>cee,swipe:()=>mee,trackPress:()=>WQ,triggerFocus:()=>VQ,triggerHover:()=>DQ,triggerPress:()=>LQ,wheel:()=>iee,windowResize:()=>gee});var OQ,LQ,DQ,VQ,BQ,HQ,FQ,jQ,zQ,UQ,WQ,$Q,GQ,qQ,YQ,KQ,XQ,ZQ,JQ,QQ,eee,tee,nee,oee,ree,iee,see,aee,lee,cee,dee,pee,uee,fee,mee,gee,iN=u(()=>{"use strict";OQ="none",LQ="trigger-press",DQ="trigger-hover",VQ="trigger-focus",BQ="outside-press",HQ="item-press",FQ="close-press",jQ="link-press",zQ="clear-press",UQ="chip-remove-press",WQ="track-press",$Q="increment-press",GQ="decrement-press",qQ="input-change",YQ="input-clear",KQ="input-blur",XQ="input-paste",ZQ="input-press",JQ="focus-out",QQ="escape-key",eee="close-watcher",tee="list-navigation",nee="keyboard",oee="pointer",ree="drag",iee="wheel",see="scrub",aee="popup-close",lee="cancel-open",cee="sibling-open",dee="disabled",pee="missing",uee="initial",fee="imperative-action",mee="swipe",gee="window-resize"});var Lt=u(()=>{"use strict";iN()});function sN(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=eN(),p=Hl.useRef(-1),[f,m]=Hl.useState(i==null&&t?()=>{if(p.current===-1){let b=c.current;c.current+=1,p.current=b}return p.current}:-1),g=i??f,h=Hl.useRef(null),w=Hl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return Y(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:w,index:g}}var Hl,aN=u(()=>{"use strict";"use client";Hl=l(D(),1);Fe();O0()});var fhe,mhe,lN=u(()=>{"use strict";on();fhe=We.startingStyle,mhe=We.endingStyle});var cN=u(()=>{"use strict"});var dN=u(()=>{"use strict"});function ch(){return typeof window<"u"}function rn(e){return dh(e)?(e.nodeName||"").toLowerCase():"#document"}function nt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Ii(e){var t;return(t=(dh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function dh(e){return ch()?e instanceof Node||e instanceof nt(e).Node:!1}function je(e){return ch()?e instanceof Element||e instanceof nt(e).Element:!1}function Ze(e){return ch()?e instanceof HTMLElement||e instanceof nt(e).HTMLElement:!1}function qo(e){return!ch()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof nt(e).ShadowRoot}function jl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=fn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function pN(e){return/^(table|td|th)$/.test(rn(e))}function ku(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function ph(e){let t=je(e)?fn(e):e;return Fl(t.transform)||Fl(t.translate)||Fl(t.scale)||Fl(t.rotate)||Fl(t.perspective)||!uh()&&(Fl(t.backdropFilter)||Fl(t.filter))||yee.test(t.willChange||"")||wee.test(t.contain||"")}function uN(e){let t=Pi(e);for(;Ze(t)&&!Ni(t);){if(ph(t))return t;if(ku(t))return null;t=Pi(t)}return null}function uh(){return V0==null&&(V0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),V0}function Ni(e){return/^(html|body|#document)$/.test(rn(e))}function fn(e){return nt(e).getComputedStyle(e)}function Ru(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Pi(e){if(rn(e)==="html")return e;let t=e.assignedSlot||e.parentNode||qo(e)&&e.host||Ii(e);return qo(t)?t.host:t}function fN(e){let t=Pi(e);return Ni(t)?(e.ownerDocument||e).body:Ze(t)&&jl(t)?t:fN(t)}function Ma(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=fN(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=nt(r);if(i){let a=fh(s);return t.concat(s,s.visualViewport||[],jl(r)?r:[],a&&n?Ma(a):[])}else return t.concat(r,Ma(r,[],n))}function fh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var yee,wee,Fl,V0,Nt=u(()=>{"use strict";yee=/transform|translate|scale|rotate|perspective|filter/,wee=/paint|layout|strict|content/,Fl=e=>!!e&&e!=="none"});function mN(e=!1){let t=mh.useContext(B0);if(t===void 0&&!e)throw new Error(rt(16));return t}var mh,B0,H0=u(()=>{"use strict";"use client";pn();mh=l(D(),1),B0=mh.createContext(void 0)});function hN(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:gN.useMemo(()=>{let c={onKeyDown(p){n&&t&&p.key!=="Tab"&&p.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var gN,bN=u(()=>{"use strict";"use client";gN=l(D(),1)});function Oe(e){return e?.ownerDocument||document}var mn=u(()=>{"use strict";Nt()});function sd(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(nt(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var F0=u(()=>{"use strict";mn()});function Yo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=ad.useRef(null),a=mN(!0),d=i??a!==void 0,{props:c}=hN({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),p=ad.useCallback(()=>{let g=s.current;j0(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);Y(p,[p]);let f=ad.useCallback((g={})=>{let{onClick:h,onMouseDown:w,onKeyUp:b,onKeyDown:x,onPointerDown:y,...S}=g;return _t({onClick(_){if(t){_.preventDefault();return}h?.(_)},onMouseDown(_){t||w?.(_)},onKeyDown(_){if(t||(yu(_),x?.(_),_.baseUIHandlerPrevented))return;let R=_.target===_.currentTarget,k=_.currentTarget,C=j0(k),T=!r&&vee(k),I=R&&(r?C:!T),A=_.key==="Enter",v=_.key===" ",N=k.getAttribute("role"),P=N?.startsWith("menuitem")||N==="option"||N==="gridcell";if(R&&d&&v){if(_.defaultPrevented&&P)return;_.preventDefault(),(!r||C)&&(_.preventBaseUIHandler(),sd(k,_));return}if(!I||r||!v&&!A){R&&T&&v&&_.preventDefault();return}_.defaultPrevented||(_.preventDefault(),A&&(_.preventBaseUIHandler(),sd(k,_)))},onKeyUp(_){if(!t){if(yu(_),b?.(_),_.target===_.currentTarget&&r&&d&&j0(_.currentTarget)&&_.key===" "){_.preventDefault();return}_.baseUIHandlerPrevented||_.target===_.currentTarget&&!r&&!d&&!_.defaultPrevented&&_.key===" "&&(_.preventBaseUIHandler(),sd(_.currentTarget,_))}},onPointerDown(_){if(t){_.preventDefault();return}y?.(_)}},r?{type:"button"}:{role:"button"},c,S)},[t,c,d,r]),m=ne(g=>{s.current=g,p()});return{getButtonProps:f,buttonRef:m}}function j0(e){return Ze(e)&&e.tagName==="BUTTON"}function vee(e){return Ze(e)&&e.tagName==="A"&&!!e.href}var ad,gh=u(()=>{"use strict";"use client";ad=l(D(),1);Nt();dt();Fe();Ta();H0();bN();F0()});var Cu=u(()=>{"use strict";gh()});function De(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Mi=u(()=>{"use strict"});function wt(e){let t=ft(_ee,e).current;return t.next=e,Y(t.effect),t}function _ee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Aa=u(()=>{"use strict";"use client";Fe();Wn()});var xN=u(()=>{"use strict"});var yN=u(()=>{"use strict"});var wN=u(()=>{"use strict"});var vN=u(()=>{"use strict"});var _N=u(()=>{"use strict"});var Bhe,Hhe,SN=u(()=>{"use strict";on();Bhe=We.startingStyle,Hhe=We.endingStyle});var kN=u(()=>{"use strict";yN();wN();dN();vN();_N();xN();SN()});function Pee(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Iee,Nee,RN,zl,Ul,hh=u(()=>{"use strict";({userAgent:Iee,platform:Nee,maxTouchPoints:RN}=Pee()),zl=Iee.toLowerCase(),Ul=Nee.toLowerCase()});var W0={};jt(W0,{android:()=>EN,apple:()=>U0,ios:()=>z0,linux:()=>Aee,mac:()=>TN,windows:()=>Mee});var z0,CN,EN,TN,Mee,Aee,U0,$0=u(()=>{"use strict";hh();z0=/^i(os$|p)/.test(Ul)||Ul==="macintel"&&RN>1,CN="android",EN=Ul===CN||zl.includes(CN),TN=!z0&&Ul.startsWith("mac"),Mee=Ul.startsWith("win"),Aee=!EN&&/^(linux|chrome os)/.test(Ul),U0=TN||z0});var q0={};jt(q0,{blink:()=>Lee,gecko:()=>Oee,webkit:()=>G0});var G0,Oee,Lee,PN=u(()=>{"use strict";hh();G0=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Oee=!G0&&zl.includes("firefox"),Lee=!G0&&zl.includes("chrom")});var Y0={};jt(Y0,{voiceOver:()=>Dee});var Dee,IN=u(()=>{"use strict";$0();Dee=U0});var K0={};jt(K0,{jsdom:()=>Vee});var Vee,NN=u(()=>{"use strict";hh();Vee=/jsdom|happydom/.test(zl)});var X0={};jt(X0,{iOS:()=>Bee});var Bee,MN=u(()=>{"use strict";Bee="@supports (-webkit-touch-callout: none)"});var vt={};jt(vt,{engine:()=>q0,env:()=>K0,mediaQuery:()=>X0,os:()=>W0,screenReader:()=>Y0});var AN=u(()=>{"use strict";$0();PN();IN();NN();MN()});var kr=u(()=>{"use strict";AN()});function bh(e,t){return jl(e)?e:t}function VN(e,t,n){return/hidden|clip/.test(e.getComputedStyle(bh(t,n)).overflowY)}function Hee(e){if(typeof document>"u")return!1;let t=Oe(e);return nt(t).innerWidth-t.documentElement.clientWidth>0}function Fee(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Oe(e),o=n.documentElement,r=n.body,i=bh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function jee(e){let t=Oe(e),n=t.documentElement,o=t.body,r=bh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function zee(e){let t=Oe(e),n=t.documentElement,o=t.body,r=nt(n),i=0,s=0,a=!1,d=Sr.create();if(vt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,ON={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},DN=n.style.scrollBehavior,LN={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,S=n.scrollWidth>n.clientWidth,_=g.overflowY==="scroll"||h.overflowY==="scroll",R=g.overflowX==="scroll"||h.overflowX==="scroll",k=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),T=parseFloat(h.marginTop)+parseFloat(h.marginBottom),I=parseFloat(h.marginLeft)+parseFloat(h.marginRight),A=bh(n,o);if(a=Fee(e),a){n.style.scrollbarGutter=x,A.style.overflowY="hidden",A.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(y||_)&&(n.style.overflowY="scroll"),(S||R)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:T||C?`calc(100dvh - ${T+C}px)`:"100dvh",width:I||k?`calc(100vw - ${I+k}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function p(){Object.assign(n.style,ON),Object.assign(o.style,LN),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=DN)}function f(){p(),d.request(c)}c();let m=De(r,"resize",f);return()=>{d.cancel(),p(),typeof r.removeEventListener=="function"&&m()}}function xh(e=!0,t=null){Y(()=>{if(e)return Uee.acquire(t)},[e,t])}var ON,LN,DN,Z0,Uee,J0=u(()=>{"use strict";"use client";Nt();Mi();kr();mn();Fe();$n();Ci();ON={},LN={},DN="";Z0=class{lockCount=0;restore=null;timeoutLock=io.create();timeoutUnlock=io.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Oe(t),o=n.documentElement,r=n.body,i=nt(o);if(VN(i,o,r)){let a=new i.MutationObserver(()=>{VN(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=vt.os.ios||!Hee(t);this.restore=s?jee(t):zee(t)}},Uee=new Z0});function Io(e){e.preventDefault(),e.stopPropagation()}function BN(e){return"nativeEvent"in e}function Ai(e){return e.pointerType===""&&e.isTrusted?!0:vt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function ld(e){return vt.env.jsdom?!1:!vt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(vt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Ko(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function HN(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Rr=u(()=>{"use strict";kr()});function gn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function _e(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&qo(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function Qr(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(qo(n)?n.host:null)}return null}function mt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var FN=u(()=>{"use strict";Nt()});var Eu,Q0,Tu,Pu,e_,yh,wh=u(()=>{"use strict";Eu="data-base-ui-focusable",Q0="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Tu="ArrowLeft",Pu="ArrowRight",e_="ArrowUp",yh="ArrowDown"});var F={};jt(F,{align:()=>qee,anchorHidden:()=>o_,closed:()=>n_,endingStyle:()=>$ee,open:()=>t_,side:()=>Gee,startingStyle:()=>Wee});var t_,n_,Wee,$ee,o_,Gee,qee,jN=u(()=>{"use strict";eh();t_="data-open",n_="data-closed",Wee=Dl,$ee=vu,o_="data-anchor-hidden",Gee="data-side",qee="data-align"});var $e={};jt($e,{popupOpen:()=>vh,pressed:()=>r_});var vh,r_,zN=u(()=>{"use strict";vh="data-popup-open",r_="data-pressed"});var Yee,Kee,Xee,Zee,Jee,cd,UN,ei,dd,Re=u(()=>{"use strict";on();jN();zN();Yee={[vh]:""},Kee={[vh]:"",[r_]:""},Xee={[t_]:""},Zee={[n_]:""},Jee={[o_]:""},cd={open(e){return e?Yee:null}},UN={open(e){return e?Kee:null}},ei={open(e){return e?Xee:Zee},anchorHidden(e){return e?Jee:null}},dd={...ei,...To}});var cbe,Iu,_h=u(()=>{"use strict";Re();cbe=$e.popupOpen,Iu="data-trigger-disabled"});function Oa(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Iu);for(let[,o]of t.entries())if(_e(o,n))return!o.hasAttribute(Iu);return!1}function Sh(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function WN(e){return e.matches("html,body")}function Ts(e){return Ze(e)&&e.matches(Q0)}function s_(e){return Qr(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Q0}`)!=null}function Nu(e){return e?e.getAttribute("role")==="combobox"&&Ts(e):!1}function $N(e){if(!e||vt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Wl(e){return e?e.hasAttribute(Eu)?e:e.querySelector(`[${Eu}]`)||e:null}var so=u(()=>{"use strict";Nt();kr();FN();wh();_h()});function Qee(e,t){return t!=null&&!Ko(t)?0:typeof e=="function"?e():e}function ti(e,t,n){let o=Qee(e,n);return typeof o=="number"?o:o?.[t]}function a_(e){return typeof e=="function"?e():e}function kh(e,t){return t||e==="click"||e==="mousedown"}function GN(e){return e?.includes("mouse")&&e!=="mousedown"}var Mu=u(()=>{"use strict";Rr();so()});function ete(e,t){e.current=t.current}function l_(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=ao.useRef(n),i=ao.useRef(n),s=ao.useRef(null),a=ao.useRef(null),d=St();return Y(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ti(r.current,"open"),close:ti(n,"close")}},[n,s,r,i]),(0,qN.jsx)(YN.Provider,{value:ao.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function c_(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=ao.useContext(YN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:p,timeout:f}=r,[m,g]=ao.useState(!1),h=ao.useRef(n);return Y(()=>{h.current=n},[n]),Y(()=>{function w(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||w()}),()=>{(h.current||i.current!==b)&&f.clear()}}w()}},[n,o,i,s,a,d,c,f,e]),Y(()=>{if(!n)return;let w=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ti(d.current,"close")},b!==null&&b!==o?(g(!0),w?.setIsInstantPhase(!0),w?.onOpenChange(!1,ke(ge.none))):(g(!1),w?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),Y(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,ete(s,d),f.clear()}},[c,i,s,o,d,f]),ao.useMemo(()=>({activeIdRef:i,hasProvider:p,delayRef:s,isInstantPhase:m}),[i,p,s,m])}var ao,qN,YN,KN=u(()=>{"use strict";"use client";ao=l(D(),1);$n();Fe();Mu();Ot();Lt();qN=l(E(),1),YN=ao.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new io,currentIdRef:{current:null},currentContextRef:{current:null}})});function qn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var $l=u(()=>{"use strict"});var XN,pd,Rh,Ch=u(()=>{"use strict";XN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},pd={...XN,position:"fixed",margin:0,top:0,left:0},Rh={...XN,position:"absolute"}});var Eh,ZN,ud,d_=u(()=>{"use strict";"use client";Eh=l(D(),1);Fe();kr();Ch();ZN=l(E(),1),ud=Eh.forwardRef(function(t,n){let[o,r]=Eh.useState();return Y(()=>{vt.screenReader.voiceOver&&vt.engine.webkit&&r("button")},[]),(0,ZN.jsx)("span",{...t,ref:n,style:pd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Ph(e,t,n){return ni(e,La(t,n))}function Li(e,t){return typeof e=="function"?e(t):e}function An(e){return e.split("-")[0]}function Xo(e){return e.split("-")[1]}function Ih(e){return e==="x"?"y":"x"}function Lu(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Du(e){return Ih(No(e))}function e4(e,t,n){n===void 0&&(n=!1);let o=Xo(e),r=Du(e),i=Lu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Au(s)),[s,Au(s)]}function t4(e){let t=Au(e);return[Th(e),t,Th(t)]}function Th(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function rte(e,t,n){switch(e){case"top":case"bottom":return n?t?QN:JN:t?JN:QN;case"left":case"right":return t?nte:ote;default:return[]}}function n4(e,t,n,o){let r=Xo(e),i=rte(An(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Th)))),i}function Au(e){let t=An(e);return tte[t]+e.slice(t.length)}function ite(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Nh(e){return typeof e!="number"?ite(e):{top:e,right:e,bottom:e,left:e}}function Ps(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var La,ni,Da,Ou,Oi,tte,JN,QN,nte,ote,Is=u(()=>{"use strict";La=Math.min,ni=Math.max,Da=Math.round,Ou=Math.floor,Oi=e=>({x:e,y:e}),tte={left:"right",right:"left",bottom:"top",top:"bottom"};JN=["left","right"],QN=["right","left"],nte=["top","bottom"],ote=["bottom","top"]});function Ns(e,t){return t<0||t>=e.length}function Gl(e,t){return Va(e.current,{disabledIndices:t})}function fd(e,t){return Va(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function o4(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Va(e,{startingIndex:t,decrement:o,disabledIndices:s}),p,f=!1;if(!r)p=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?p=-1:(p=o?d:a,f=!0)}else p=c();return{index:Ns(e,p)?-1:p,wrapped:f}}function Va(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Ms(e,i,o));return i}function Ms(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!ql(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function ste(e){return e.visibility==="hidden"||e.visibility==="collapse"}function ql(e,t=e?fn(e):null){return!e||!e.isConnected||!t||ste(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var md=u(()=>{"use strict";Nt()});function lte(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return qo(n)?n.host:null}function u_(e){for(let t of Array.from(e.children))if(rn(t)==="summary")return t;return null}function cte(e,t){let n=u_(t);return!!n&&(e===n||_e(n,e))}function r4(e){let t=e?rn(e):"";return e!=null&&e.matches(ate)&&(t!=="summary"||e.parentElement!=null&&rn(e.parentElement)==="details"&&u_(e.parentElement)===e)&&(t!=="details"||u_(e)==null)&&(t!=="input"||e.type!=="hidden")}function i4(e){if(!r4(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=lte(t)){let n=t!==e,o=rn(t)==="slot";if(t.hasAttribute("inert")||n&&rn(t)==="details"&&!t.open&&!cte(e,t)||t.hasAttribute("hidden")||!o&&!dte(t,n))return!1}return!0}function dte(e,t){let n=fn(e);return t?n.display!=="none":ql(e,n)}function s4(e){let t=e.tabIndex;if(t<0){let n=rn(e);if(n==="details"||n==="audio"||n==="video"||Ze(e)&&e.isContentEditable)return 0}return t}function p_(e){if(rn(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function pte(e,t){let n=p_(e);if(!n)return!0;let o=t.find(r=>{let i=p_(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=p_(r);return i?.name===n.name&&i.form===n.form})===n}function a4(e){if(Ze(e)&&rn(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ze(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function l4(e,t){a4(e).forEach(n=>{r4(n)&&t.push(n),l4(n,t)})}function c4(e,t,n){a4(e).forEach(o=>{Ze(o)&&o.matches(t)&&n.push(o),c4(o,t,n)})}function Mh(e){return i4(e)&&s4(e)>=0}function f_(e){let t=[];return l4(e,t),t.filter(i4)}function Vu(e){let t=f_(e);return t.filter(n=>s4(n)>=0&&pte(n,t))}function d4(e,t){let n=Vu(e),o=n.length;if(o===0)return;let r=gn(Oe(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Ah(e){return d4(Oe(e).body,1)||e}function Oh(e){return d4(Oe(e).body,-1)||e}function Yl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!_e(n,o)}function p4(e){Vu(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function m_(e){let t=[];c4(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var ate,Lh=u(()=>{"use strict";Nt();mn();so();md();ate='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Cr(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Cr(e,r.id,n)])}function g_(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var gd=u(()=>{"use strict"});function Di(e){return`data-base-ui-${e}`}var Bu=u(()=>{"use strict"});function hd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Dh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),et;let s=requestAnimationFrame(i);return Dh=s,()=>{Dh===s&&(cancelAnimationFrame(s),Dh=0)}}var Dh,h_=u(()=>{"use strict";zt();Dh=0});function h4(e){return e?qo(e)?e.host:h4(e.parentNode):null}function ute(e,t,n,{mark:o=!0}){let r=f4(t,e),i=o?g4(t,m4(r),new Set(r)):[],s=[],a=[];if(n){let d=f4(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);g4(t,m4(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Hu.get(f)||0)+1;Hu.set(f,h),s.push(f),h===1&&g&&Vh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Fu.get(d)||0)+1;Fu.set(d,c),a.push(d),c===1&&d.setAttribute(u4,"")}),b_+=1,()=>{s.forEach(d=>{let c=(Hu.get(d)||0)-1;Hu.set(d,c),c||(Vh.has(d)||d.removeAttribute("aria-hidden"),Vh.delete(d))}),o&&a.forEach(d=>{let c=(Fu.get(d)||0)-1;Fu.set(d,c),c||d.removeAttribute(u4)}),b_-=1,b_||(Hu=new WeakMap,Vh=new WeakSet,Fu=new WeakMap)}}function x_(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Oe(e[0]).body;return ute(e,r,n,{mark:o})}var u4,Hu,Vh,Fu,b_,f4,m4,g4,b4=u(()=>{"use strict";Nt();mn();u4="data-base-ui-inert",Hu=new WeakMap,Vh=new WeakSet,Fu=new WeakMap,b_=0;f4=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=h4(n);return e.contains(o)?o:null}).filter(n=>n!=null),m4=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},g4=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{rn(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var x4,Bh,fte,mte,$be,Gbe,y4,w4,v4,Kl=u(()=>{"use strict";x4={style:{transition:"none"}},Bh="data-base-ui-click-trigger",fte="data-base-ui-swipe-ignore",mte="data-swipe-ignore",$be=`[${fte}]`,Gbe=`[${mte}]`,y4={fallbackAxisSide:"none"},w4={fallbackAxisSide:"end"},v4={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Hh(e={}){let{ref:t,container:n,componentProps:o=tt,elementProps:r}=e,i=Na(),a=w_()?.portalNode,[d,c]=Dt.useState(null),[p,f]=Dt.useState(null),m=ne(b=>{b!==null&&f(b)}),g=Dt.useRef(null);Y(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(dh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=ye("div",o,{ref:[t,m],props:[{id:i,[gte]:""},r]}),w=d&&h?y_.createPortal(h,d):null;return{node:p,nodeId:Dt.isValidElement(h)?h.props.id:void 0,subtree:w}}var Dt,y_,Xl,_4,w_,gte,ju,Fh=u(()=>{"use strict";"use client";Dt=l(D(),1),y_=l(wr(),1);Nt();Mi();$l();Su();Fe();dt();zt();d_();Lh();Ot();Lt();Bu();Xe();Kl();Xl=l(E(),1),_4=Dt.createContext(null),w_=()=>Dt.useContext(_4),gte=Di("portal");ju=Dt.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:p,nodeId:f,subtree:m}=Hh({container:a,ref:n,componentProps:t,elementProps:c}),g=Dt.useRef(null),h=Dt.useRef(null),w=Dt.useRef(null),b=Dt.useRef(null),[x,y]=Dt.useState(null),S=Dt.useRef(!1),_=x?.modal,R=x?.open,k=!!x&&!x.modal&&x.open&&!!p;Dt.useEffect(()=>{if(!p||_)return;function T(I){p&&I.relatedTarget&&Yl(I)&&(I.type==="focusin"?S.current&&(m_(p),S.current=!1):(p4(p),S.current=!0))}return qn(De(p,"focusin",T,!0),De(p,"focusout",T,!0))},[p,_]),Y(()=>{!p||R!==!0||!S.current||(m_(p),S.current=!1)},[R,p]);let C=Dt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:w,afterInsideRef:b,portalNode:p,setFocusManagerState:y}),[p]);return(0,Xl.jsxs)(Dt.Fragment,{children:[m,(0,Xl.jsxs)(_4.Provider,{value:C,children:[k&&p&&(0,Xl.jsx)(ud,{"data-type":"outside",ref:g,onFocus:T=>{if(Yl(T,p))w.current?.focus();else{let I=x?x.domReference:null;Oh(I)?.focus()}}}),k&&p&&(0,Xl.jsx)("span",{role:d,"aria-owns":f,style:v4}),p&&y_.createPortal(s,p),k&&p&&(0,Xl.jsx)(ud,{"data-type":"outside",ref:h,onFocus:T=>{if(Yl(T,p))b.current?.focus();else{let I=x?x.domReference:null;Ah(I)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,ke(ge.focusOut,T.nativeEvent))}}})]})]})})});function S4(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var k4=u(()=>{"use strict"});var Zl,hte,bte,xte,Ba,Er,As=u(()=>{"use strict";"use client";Zl=l(D(),1),hte=l(E(),1),bte=Zl.createContext(null),xte=Zl.createContext(null),Ba=()=>Zl.useContext(bte)?.id||null,Er=e=>{let t=Zl.useContext(xte);return e??t}});function yte(e,t){let n=nt(mt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Ai(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function v_(){Ha=Ha.filter(e=>e.deref()?.isConnected)}function C4(e){v_(),e&&rn(e)!=="body"&&(Ha.push(new WeakRef(e)),Ha.length>R4&&(Ha=Ha.slice(-R4)))}function E4(){return v_(),Ha[Ha.length-1]?.deref()}function wte(e){return e?Mh(e)?e:Vu(e)[0]||e:null}function T4(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=f_(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Mh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Uu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:p="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:w}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:S,dataRef:_}=t.context,R=ne(()=>_.current.floatingContext?.nodeId),k=r===!1,C=Nu(x)&&k,T=wt(r),I=wt(i),A=wt(s),v=wt(p),N=wt(b),P=Er(h),O=w_(),M=On.useRef(!1),L=On.useRef(!1),j=On.useRef(!1),B=On.useRef(null),H=On.useRef(""),V=On.useRef(""),W=On.useRef(null),G=On.useRef(null),te=Co(W,g,O?.beforeInsideRef),z=Co(G,O?.afterInsideRef),$=St(),ee=St(),Z=ro(),be=O!=null,ae=Wl(y),ve=ne((re=ae)=>re?Vu(re):[]),Pe=ne(()=>w?.().filter(re=>re!=null)??[]);On.useEffect(()=>{if(o||!d)return;function re(fe){fe.key==="Tab"&&_e(ae,gn(Oe(ae)))&&ve().length===0&&!C&&Io(fe)}let Se=Oe(ae);return De(Se,"keydown",re)},[o,ae,d,C,ve]),On.useEffect(()=>{if(o||!b)return;let re=Oe(ae);function Se(){j.current=!1}function fe(me){let J=mt(me),we=Pe(),K=_e(y,J)||_e(x,J)||_e(O?.portalNode,J)||we.some(ce=>ce===J||_e(ce,J));j.current=!K,V.current=me.pointerType||"keyboard",Qr(J,`[${Bh}]`)&&(L.current=!0,ee.start(0,()=>{L.current=!1}))}function q(){V.current="keyboard"}return qn(De(re,"pointerdown",fe,!0),De(re,"pointerup",Se,!0),De(re,"pointercancel",Se,!0),De(re,"keydown",q,!0),Se)},[o,y,x,ae,b,O,ee,Pe]),On.useEffect(()=>{if(o||!c)return;let re=Oe(ae);function Se(){L.current=!0,ee.start(0,()=>{L.current=!1})}function fe(we){let K=mt(we);Mh(K)&&(B.current=K)}function q(we){let K=we.relatedTarget,ce=we.currentTarget,Ae=mt(we);d&&K==null&&Ae!=null&&_e(y,Ae)&&C4(Ae),queueMicrotask(()=>{let ze=R(),U=t.context.triggerElements,oe=Pe(),ie=K?.hasAttribute(Di("focus-guard"))&&[W.current,G.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,Jr(m),Jr(f)].includes(K),Q=!(_e(x,K)||_e(y,K)||_e(K,y)||_e(O?.portalNode,K)||oe.some(de=>de===K||_e(de,K))||U.hasMatchingElement(de=>_e(de,K))||ie||P&&(Cr(P.nodesRef.current,ze).find(de=>_e(de.context?.elements.floating,K)||_e(de.context?.elements.domReference,K))||g_(P.nodesRef.current,ze).find(de=>[de.context?.elements.floating,Wl(de.context?.elements.floating)].includes(K)||de.context?.elements.domReference===K)));if(ce===x&&ae&&T4(ae),a&&ce!==x&&!ql(Ae)&&gn(re)===re.body){if(Ze(ae)&&(ae.focus(),a==="popup")){Z.request(()=>{ae.focus()});return}let de=ve(),Ye=B.current,He=(Ye&&de.includes(Ye)?Ye:null)||de[de.length-1]||ae;Ze(He)&&He.focus()}if(_.current.insideReactTree){_.current.insideReactTree=!1;return}(C||!d)&&K&&Q&&!L.current&&(C||K!==E4())&&(M.current=!0,t.setOpen(!1,ke(ge.focusOut,we)))})}function me(){j.current||(_.current.insideReactTree=!0,$.start(0,()=>{_.current.insideReactTree=!1}))}let J=Ze(x)?x:null;if(!(!y&&!J))return qn(J&&De(J,"focusout",q),J&&De(J,"pointerdown",Se),y&&De(y,"focusin",fe),y&&De(y,"focusout",q),y&&O&&De(y,"focusout",me,!0))},[o,x,y,ae,d,P,O,t,c,a,ve,C,R,_,$,ee,Z,f,m,Pe]),On.useEffect(()=>{if(o||!y||!b)return;let re=Array.from(O?.portalNode?.querySelectorAll(`[${Di("portal")}]`)||[]),fe=(P?g_(P.nodesRef.current,R()):[]).find(ce=>Nu(ce.context?.elements.domReference||null))?.context?.elements.domReference,me=[...[y,...re,W.current,G.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...Pe()],fe,Jr(m),Jr(f),C?x:null].filter(ce=>ce!=null),J=x_(me,{ariaHidden:d||C,mark:!1}),we=[y,...re].filter(ce=>ce!=null),K=x_(we);return()=>{K(),J()}},[b,o,x,y,d,O,C,P,R,f,m,Pe]),Y(()=>{if(!b||o||!Ze(ae))return;H.current="",V.current="";let re=Oe(ae),Se=gn(re);queueMicrotask(()=>{let fe=T.current,q=typeof fe=="function"?fe(v.current||""):fe;if(q===void 0||q===!1||_e(ae,Se))return;let J=null,we=()=>(J==null&&(J=ve(ae)),J[0]||ae),K;q===!0||q===null?K=we():K=Jr(q),K=K||we();let ce=_e(ae,gn(re)),Ae=_.current.openEvent,ze=Ae?.type==="mousedown"&&Ai(Ae);hd(K,{sync:ze,preventScroll:K===ae,shouldFocus(){if(!N.current)return!1;if(ce)return!0;let U=gn(re);return!(U!==K&&_e(ae,U))}})})},[o,b,ae,ve,T,v,N,_]);let ue=On.useRef(null);Y(()=>{if(o||!ae){ue.current=null;return}ue.current&&(ue.current.cancelled=!0,ue.current=null);let re=Oe(ae),Se=gn(re),fe=v.current==null;C4(Se);function q(J){if(J.open||(H.current=yte(J.nativeEvent,V.current)),(J.reason===ge.focusOut&&J.triggerElement?.hasAttribute(Di("focus-guard"))||J.reason===ge.triggerHover&&J.nativeEvent.type==="mouseleave")&&(M.current=!0),J.reason===ge.outsidePress)if(J.nested)M.current=!1;else if(Ai(J.nativeEvent)||ld(J.nativeEvent))M.current=!1;else{let we=!1;Oe(ae).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?M.current=!1:M.current=!0}}S.on("openchange",q);function me(J){let we=I.current,K=typeof we=="function"?we(J):we;if(K===void 0||K===!1)return null;K===null&&(K=!0);let ce=x?.isConnected?x:null,Ae=Se?.isConnected&&rn(Se)!=="body"?Se:null,ze=fe?Ae||ce:ce||Ae;return ze||(ze=E4()||null),typeof K=="boolean"?ze:Jr(K)||ze||null}return()=>{S.off("openchange",q);let J=gn(re),we=Pe(),K=_e(y,J)||we.some(oe=>oe===J||_e(oe,J))||P&&Cr(P.nodesRef.current,R(),!1).some(oe=>_e(oe.context?.elements.floating,J)),ce=I.current,Ae=H.current,ze=me(Ae),U={cancelled:!1};ue.current=U,queueMicrotask(()=>{ue.current===U&&(ue.current=null);let oe=wte(ze),ie=A.current??typeof ce!="boolean";if(!U.cancelled&&ce&&!M.current&&Ze(oe)&&(!(!ie&&oe!==J&&J!==re.body)||K)){let Q={preventScroll:!0};Ae==="keyboard"&&(Q.focusVisible=!0),oe.focus(Q)}M.current=!1})}},[o,y,ae,I,A,v,S,P,x,R,Pe]),Y(()=>{if(!vt.engine.webkit||b||!y)return;let re=gn(Oe(y));!Ze(re)||!Ts(re)||_e(y,re)&&re.blur()},[b,y]),Y(()=>{if(!(o||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[o,O,d,b,t,c,x]),Y(()=>{if(!(o||!ae))return T4(ae),()=>{queueMicrotask(v_)}},[o,ae]);let xe=!o&&(d?!C:!0)&&(be||d);return(0,zu.jsxs)(On.Fragment,{children:[xe&&(0,zu.jsx)(ud,{"data-type":"inside",ref:te,onFocus:re=>{if(d){let Se=ve();hd(Se[Se.length-1])}else O?.portalNode&&(M.current=!1,Yl(re,O.portalNode)?Ah(x)?.focus():Jr(m??O.beforeOutsideRef)?.focus())}}),n,xe&&(0,zu.jsx)(ud,{"data-type":"inside",ref:z,onFocus:re=>{d?hd(ve()[0]):O?.portalNode&&(c&&(M.current=!0),Yl(re,O.portalNode)?Oh(x)?.focus():Jr(f??O.afterOutsideRef)?.focus())}})]})}var On,zu,R4,Ha,P4=u(()=>{"use strict";"use client";On=l(D(),1);Nt();Mi();$l();Ll();Aa();dt();Fe();$n();kr();Ci();mn();d_();so();Rr();Lh();gd();md();Ot();Lt();Bu();h_();b4();Fh();As();Kl();R0();zu=l(E(),1);R4=20,Ha=[]});function $u(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=ge.triggerPress}=t,c=e.context.dataRef,p=Wu.useRef(void 0),f=ro(),m=St(),g=Wu.useMemo(()=>{function h(b,x,y,S){let _=ke(d,x,y);b&&S==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,_)}):e.setOpen(b,_)}function w(b,x,y){let S=c.current.openEvent,_=e.select("domReferenceElement")!==x;return b&&_||!b||!r?!0:S&&(typeof s=="function"?s():s)?!y(S.type):!1}return{onPointerDown(b){p.current=Ko(b.pointerType,!0)&&ld(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=p.current,y=b.nativeEvent,S=e.select("open");if(b.button!==0||o==="click"||Ko(x,!0)&&i)return;let _=w(S,b.currentTarget,T=>T==="click"||T==="mousedown"),R=mt(y),k=Ts(R);if(k||x==="virtual"){h(_,y,k?R:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(_,y,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=p.current;if(o==="mousedown"&&x){p.current=void 0;return}if(Ko(x,!0)&&i)return;let y=e.select("open"),S=w(y,b.currentTarget,_=>_==="click"||_==="mousedown"||_==="keydown"||_==="keyup");h(S,b.nativeEvent,b.currentTarget,x)},onKeyDown(){p.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return Wu.useMemo(()=>n?{reference:g}:tt,[n,g])}var Wu,I4=u(()=>{"use strict";"use client";Wu=l(D(),1);Ci();$n();zt();so();Rr();Ot();Lt()});function vte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,p=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:p,x:f,y:m,top:m,right:f+c,bottom:m+p,left:f}}}}function N4(e){return e!=null&&e.clientX!=null}function __(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Mo.useRef(!1),c=Mo.useRef(null),[p,f]=Mo.useState(),[m,g]=Mo.useState([]),h=ne(S=>{e.set("positionReference",S)}),w=ne((S,_,R)=>{d.current||a.current.openEvent&&!N4(a.current.openEvent)||e.set("positionReference",vte(R??s,{x:S,y:_,axis:o,dataRef:a,pointerType:p}))}),b=ne(S=>{r?c.current||(w(S.clientX,S.clientY,S.currentTarget),g([])):w(S.clientX,S.clientY,S.currentTarget)}),x=Ko(p)?i:r;Mo.useEffect(()=>{if(!n){h(s);return}if(!x)return;function S(){c.current?.(),c.current=null}let _=nt(i);function R(k){let C=mt(k);_e(i,C)?S():w(k.clientX,k.clientY)}return!a.current.openEvent||N4(a.current.openEvent)?c.current=De(_,"mousemove",R):h(s),S},[x,n,i,a,s,e,w,h,m]),Mo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Mo.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Mo.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=Mo.useMemo(()=>{function S(_){f(_.pointerType)}return{onPointerDown:S,onPointerEnter:S,onMouseMove:b,onMouseEnter:b}},[b]);return Mo.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Mo,M4=u(()=>{"use strict";"use client";Mo=l(D(),1);Mi();dt();Nt();so();Rr()});function _te(){return!1}function Ste(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function Jl(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=_te,bubbles:a,externalTree:d}=t,c=e.useState("open"),p=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Er(d),h=ne(typeof r=="function"?r:()=>!1),w=typeof r=="function"?h:r,b=w!==!1,x=ne(()=>i),{escapeKey:y,outsidePress:S}=Ste(a),_=Yn.useRef(!1),R=Yn.useRef(!1),k=Yn.useRef(!1),C=Yn.useRef(!1),T=Yn.useRef(!1),I=Yn.useRef(""),A=Yn.useRef(null),v=St(),N=St(),P=St(),O=ne(()=>{N.clear(),f.current.insideReactTree=!1}),M=ne(z=>{let $=f.current.floatingContext?.nodeId;return(g?Cr(g.nodesRef.current,$):[]).some(Z=>Z.context?.open&&!Z.context.dataRef.current[z])}),L=ne(z=>Sh(z,e.select("floatingElement"))||Sh(z,e.select("domReferenceElement"))),j=ne(z=>{s()&&e.setOpen(!1,ke(ge.triggerPress,z.nativeEvent))}),B=ne(z=>{if(!c||!n||!o||z.key!=="Escape")return;let $=BN(z)?z.nativeEvent:z;if(T.current||$.isComposing||!y&&M("__escapeKeyBubbles"))return;let ee=ke(ge.escapeKey,$);e.setOpen(!1,ee),ee.isCanceled||z.preventDefault(),!y&&!ee.isPropagationAllowed&&z.stopPropagation()}),H=ne(()=>{f.current.insideReactTree=!0,N.start(0,O)}),V=ne(z=>{if(!c||!n||z.button!==0)return;let $=mt(z.nativeEvent);_e(e.select("floatingElement"),$)&&(_.current||(_.current=!0,R.current=!1))}),W=ne(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&_.current&&(R.current=!0)});Yn.useEffect(()=>{function z($){$.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Yn.useEffect(()=>O,[O]),Yn.useEffect(()=>{if(!c||!n)return c||(C.current=!1,T.current=!1,I.current="",A.current=null),O;f.current.__escapeKeyBubbles=y,f.current.__outsidePressBubbles=S;let z=new io,$=Oe(p);function ee(){P.clear(),T.current=!0}function Z(){T.current=!0,P.start(vt.engine.webkit?5:0,()=>{T.current=!1})}function be(){k.current=!0,z.start(0,()=>{k.current=!1})}function ae(){_.current=!1,R.current=!1}function ve(){let U=I.current,oe=U==="pen"||!U?"mouse":U,ie=x(),Q=typeof ie=="function"?ie():ie;return typeof Q=="string"?Q:Q[oe]}function Pe(U){let oe=ve();return oe==="intentional"&&U.type!=="click"||oe==="sloppy"&&U.type==="click"}function ue(U){let oe=f.current.floatingContext?.nodeId,ie=g&&Cr(g.nodesRef.current,oe).some(Q=>Sh(U,Q.context?.elements.floating));return L(U)||ie}function xe(U){if(Pe(U)){U.type!=="click"&&!L(U)&&(z.clear(),k.current=!1),O();return}if(f.current.insideReactTree){O();return}let oe=mt(U),ie=`[${Di("inert")}]`,Q=je(oe)?oe.getRootNode():null,de=Array.from((qo(Q)?Q:Oe(e.select("floatingElement"))).querySelectorAll(ie)),Ye=e.context.triggerElements;if(oe&&(Ye.hasElement(oe)||Ye.hasMatchingElement(at=>_e(at,oe))))return;let He=je(oe)?oe:null;for(;He&&!Ni(He);){let at=Pi(He);if(Ni(at)||!je(at))break;He=at}if(!(de.length&&je(oe)&&!WN(oe)&&!_e(oe,e.select("floatingElement"))&&de.every(at=>!_e(He,at)))){if(Ze(oe)&&!("touches"in U)){let at=Ni(oe),Tt=fn(oe),wn=/auto|scroll/,Wo=at||wn.test(Tt.overflowX),zn=at||wn.test(Tt.overflowY),Nn=Wo&&oe.clientWidth>0&&oe.scrollWidth>oe.clientWidth,ut=zn&&oe.clientHeight>0&&oe.scrollHeight>oe.clientHeight,Un=Tt.direction==="rtl",vo=ut&&(Un?U.offsetX<=oe.offsetWidth-oe.clientWidth:U.offsetX>oe.clientWidth),qt=Nn&&U.offsetY>oe.clientHeight;if(vo||qt)return}if(!ue(U)){if(ve()==="intentional"){if(U.detail!==0&&!Ai(U)&&!C.current)return;if(k.current){z.clear(),k.current=!1;return}}typeof w=="function"&&!w(U)||M("__outsidePressBubbles")||(e.setOpen(!1,ke(ge.outsidePress,U)),O())}}}function re(U){ve()!=="sloppy"||U.pointerType==="touch"||!e.select("open")||!n||L(U)||xe(U)}function Se(U){if(ve()!=="sloppy"||!e.select("open")||!n||L(U))return;let oe=U.touches[0];oe&&(A.current={startTime:Date.now(),startX:oe.clientX,startY:oe.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},v.start(1e3,()=>{A.current&&(A.current.dismissOnTouchEnd=!1,A.current.dismissOnMouseDown=!1)}))}function fe(U,oe){let ie=mt(U);if(!ie)return;let Q=De(ie,U.type,()=>{oe(U),Q()})}function q(U){I.current="touch",fe(U,Se)}function me(U){v.clear(),U.type==="pointerdown"&&(U.button===0&&(C.current=!0),I.current=U.pointerType),!(U.type==="mousedown"&&A.current&&!A.current.dismissOnMouseDown)&&fe(U,oe=>{oe.type==="pointerdown"?re(oe):xe(oe)})}function J(U){if(U.type==="pointercancel"&&(C.current=!1),!_.current)return;let oe=R.current;if(ae(),ve()==="intentional"){if(U.type==="pointercancel"){oe&&be();return}if(!ue(U)){if(oe){be();return}typeof w=="function"&&!w(U)||(z.clear(),k.current=!0,O())}}}function we(U){if(ve()!=="sloppy"||!A.current||L(U))return;let oe=U.touches[0];if(!oe)return;let ie=Math.abs(oe.clientX-A.current.startX),Q=Math.abs(oe.clientY-A.current.startY),de=Math.sqrt(ie*ie+Q*Q);de>5&&(A.current.dismissOnTouchEnd=!0),de>10&&(xe(U),v.clear(),A.current=null)}function K(U){fe(U,we)}function ce(U){ve()!=="sloppy"||!A.current||L(U)||(A.current.dismissOnTouchEnd&&xe(U),v.clear(),A.current=null)}function Ae(U){fe(U,ce)}let ze=qn(o&&qn(De($,"keydown",B),De($,"compositionstart",ee),De($,"compositionend",Z)),b&&qn(De($,"click",me,!0),De($,"pointerdown",me,!0),De($,"pointerup",J,!0),De($,"pointercancel",J,!0),De($,"mousedown",me,!0),De($,"mouseup",J,!0),De($,"touchstart",q,{capture:!0,passive:!0}),De($,"touchmove",K,{capture:!0,passive:!0}),De($,"touchend",Ae,{capture:!0,passive:!0})));return()=>{ze(),z.clear(),ae(),k.current=!1}},[f,p,o,b,w,c,n,y,S,B,O,x,M,L,g,e,v,P]);let G=Yn.useMemo(()=>({onKeyDown:B,onPointerDown:j,onClick:j}),[B,j]),te=Yn.useMemo(()=>({onKeyDown:B,onPointerDown:W,onMouseDown:W,onClickCapture:H,onMouseDownCapture(z){H(),V(z)},onPointerDownCapture(z){H(),V(z)},onMouseUpCapture:H,onTouchEndCapture:H,onTouchMoveCapture:H}),[B,H,V,W]);return Yn.useMemo(()=>n?{reference:G,floating:te,trigger:G}:{},[n,G,te])}var Yn,A4=u(()=>{"use strict";"use client";Yn=l(D(),1);Mi();$l();mn();dt();$n();Nt();kr();As();Ot();Lt();Bu();so();Rr();gd()});var O4=u(()=>{"use strict"});var bd,jh=u(()=>{"use strict";pn();Ot();Lt();bd=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(rt(99,this.componentName,t,this.componentName));n.setOpen(!0,ke(ge.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ke(ge.imperativeAction))}}});function L4(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),p=s;return t.useSyncedValue("floatingId",r),Y(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=p,o.context.nested=i,o}var D4=u(()=>{"use strict";"use client";Fe();Nt()});function zh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=ne(r),{mounted:d,setMounted:c,transitionStatus:p}=Ei(t,!1,!1,s),f=t?!1:o;Y(()=>{t&&a(!1)},[t,a]);let m=S_.useRef(d),g=S_.useRef(!1),h=ah(),w=()=>{m.current=!1,c(!1),i()};Y(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&w())});let b=ne(()=>{if(m.current){if(t){g.current=!0,h();return}w()}});return Eo({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:p,preventUnmountingOnClose:f,forceUnmount:b}}var S_,k_=u(()=>{"use strict";"use client";S_=l(D(),1);dt();Fe();D0();rd();Ia()});function H4(e){return t=>t==="touch"?e.current:!0}function Uh(e,t=!1){let n=Na(),o=Ba()!=null,r=ft(()=>e(n,o)).current;return L4({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Wh({handle:e,store:t}){return Y(()=>e.attachStore(t),[e,t]),null}function V4(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function kte(e,t){let n=R_.useRef(null);return ne(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),V4(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),V4(t))})}function C_(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function E_(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function F4(e,t,n,o={}){let r=n.reason,i=r===ge.triggerHover,s=t&&r===ge.triggerFocus,a=!t&&(r===ge.triggerPress||r===ge.escapeKey),d=E_(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let p=C_(e.state,t,n.trigger,d()),f={...o.extraState,...p};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?B4.flushSync(c):c()}function $h(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=kte(e,n),s=ne(d=>{let c=n.select("open"),p=n.select("activeTriggerId");if(p===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(p==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=ne(d=>{i(d),d&&s(d)});return Y(()=>(a(t.current),()=>a(null)),[a,t,n,e]),Y(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Gh(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=R_.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");Y(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let p=e.select("activeTriggerId"),f=null;if(p){let m=e.context.triggerElements.getById(p);if(m)o.current=p,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===p?f=p:o.current=null)}}else o.current=null;if(!f&&!p&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=ke(ge.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function qh(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=zh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ft(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Yh(e,t){e.useSyncedValues(t),Y(()=>()=>{e.update({activeTriggerProps:tt,inactiveTriggerProps:tt,popupProps:tt})},[e])}function j4(e,t){Y(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),Y(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var R_,B4,xd,T_=u(()=>{"use strict";"use client";R_=l(D(),1),B4=l(wr(),1);zt();Su();dt();Fe();Wn();wh();As();D4();k_();Ot();Lt();xd={tabIndex:-1,[Eu]:""}});var Vi,z4=u(()=>{"use strict";Vi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var U4=u(()=>{"use strict"});function Gu(){return{s:Ete,v:void 0,o:null,p:null}}function Tte(e){return e instanceof $4?e.deref():e}function Pte(e,t={}){let n=Gu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,p=!1;function f(){a>=r&&(s=n,n=Gu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,y=h;x<y;x++){let S=arguments[x];if(typeof S=="function"||typeof S=="object"&&S!==null){let _=g.o;_===null&&(g.o=_=new WeakMap);let R=_.get(S);R===void 0?(g=Gu(),_.set(S,g)):g=R}else{let _=g.p;_===null&&(g.p=_=new Map);let R=_.get(S);R===void 0?(g=Gu(),_.set(S,g),a++):g=R}}if(g.s===Kh)return g.v;if(s!==null){let x=s;for(let y=0,S=h;y<S;y++){let _=arguments[y],R;if(typeof _=="function"||typeof _=="object"&&_!==null){let k=x.o;R=k!==null?k.get(_):void 0}else{let k=x.p;R=k!==null?k.get(_):void 0}if(R===void 0){x=null;break}x=R}if(x!==null&&x.s===Kh){let y=g;return y.s=Kh,y.v=x.v,f(),x.v}}let w=g,b=e.apply(null,arguments);if(c++,o){let x=Tte(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new $4(b):b}return w.s=Kh,w.v=b,i&&f(),b}return m.clearCache=()=>{n=Gu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function Ite(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function Nte(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function Mte(e){let t=Array.isArray(e[0])?e[0]:e;return Nte(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function G4(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),Ite(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let p={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=Pte,argsMemoizeOptions:h=[]}=p,w=W4(m),b=W4(h),x=Mte(r),y=f(function(){return i++,c.apply(null,arguments)},...w),S=!0,_=g(function(){s++;let{length:k}=x,C=new Array(k);for(let T=0;T<k;T++)C[T]=x[T].apply(null,arguments);return a=y.apply(null,C),a},...b);return Object.assign(_,{resultFunc:c,memoizedResultFunc:y,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function Ate(e){let t;return{get(n){return t&&e(t.key,n)?t.value:P_},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function Ote(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return P_}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:p}=c;for(let f=0;f<p;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function Dte(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function I_(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=Lte,maxSize:r=1,resultEqualityCheck:i}=n,s=Dte(o),a=0,d=r<=1?Ate(s):Ote(r,s);function c(){let p=d.get(arguments);if(p===P_){if(p=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(p,i);f&&(p=f.value,a!==0&&a--)}d.put(arguments,p)}return p}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var Rte,Cte,$4,Ete,Kh,P_,W4,Lte,N_=u(()=>{"use strict";Rte=class{constructor(e){this.value=e}deref(){return this.value}},Cte=()=>typeof WeakRef>"u"?Rte:WeakRef,$4=Cte(),Ete=0,Kh=1;P_=Symbol("NOT_FOUND");W4=e=>Array.isArray(e)?e:[e];Lte=(e,t)=>e===t});var q4=u(()=>{"use strict";N_()});var Y4,Vte,Bte,Yye,K4=u(()=>{"use strict";pn();N_();q4();Y4={maxSize:1,equalityCheck:Object.is},Vte=G4({memoize:I_,memoizeOptions:Y4}),Bte=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...Y4,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(rt(2));return(f,m,g,h)=>{let w=f.__cacheKey__;w||(w={id:i},f.__cacheKey__=w,i+=1);let b=r.get(w);if(!b){let x=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>y[0],s];break}case 2:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{x=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(x=[...x,n]),b=Vte(...x),b.selectorArgs=y,r.set(w,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},Yye=Bte()});var Z4=bt(X4=>{"use strict";var yd=D();function Hte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Fte=typeof Object.is=="function"?Object.is:Hte,jte=yd.useState,zte=yd.useEffect,Ute=yd.useLayoutEffect,Wte=yd.useDebugValue;function $te(e,t){var n=t(),o=jte({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Ute(function(){r.value=n,r.getSnapshot=t,M_(r)&&i({inst:r})},[e,n,t]),zte(function(){return M_(r)&&i({inst:r}),e(function(){M_(r)&&i({inst:r})})},[e]),Wte(n),n}function M_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Fte(e,n)}catch{return!0}}function Gte(e,t){return t()}var qte=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Gte:$te;X4.useSyncExternalStore=yd.useSyncExternalStore!==void 0?yd.useSyncExternalStore:qte});var qu=bt((Zye,J4)=>{"use strict";J4.exports=Z4()});var eM=bt(Q4=>{"use strict";var Xh=D(),Yte=qu();function Kte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xte=typeof Object.is=="function"?Object.is:Kte,Zte=Yte.useSyncExternalStore,Jte=Xh.useRef,Qte=Xh.useEffect,ene=Xh.useMemo,tne=Xh.useDebugValue;Q4.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Jte(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=ene(function(){function d(g){if(!c){if(c=!0,p=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,Xte(p,g))return h;var w=o(g);return r!==void 0&&r(h,w)?(p=g,h):(p=g,f=w)}var c=!1,p,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=Zte(e,i[0],i[1]);return Qte(function(){s.hasValue=!0,s.value=a},[a]),tne(a),a}});var nM=bt((Qye,tM)=>{"use strict";tM.exports=eM()});function rM(){return O_}function iM(e){A_.push(e)}function Yu(e){let t=(n,o)=>{let r=ft(nne).current,i;try{O_=r;for(let s of A_)s.before(r);i=e(n,o);for(let s of A_)s.after(r);r.didInitialize=!0}finally{O_=void 0}return i};return t.displayName=e.displayName||e.name,t}function Zh(e){return oM.forwardRef(Yu(e))}function nne(){return{didInitialize:!1}}var oM,A_,O_,wd=u(()=>{"use strict";oM=l(D(),1);Wn();A_=[]});function Jh(e,t,n,o,r){return rne(e,t,n,o,r)}function ine(e,t,n,o,r){let i=sM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,L_.useSyncExternalStore)(e.subscribe,i,i)}function sne(e,t,n,o,r){let i=rM();if(!i)return ine(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function ane(e,t,n,o,r){return(0,aM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var sM,L_,aM,one,rne,Qh=u(()=>{"use strict";sM=l(D(),1),L_=l(qu(),1),aM=l(nM(),1);Kg();wd();one=td(19),rne=one?sne:ane;iM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,L_.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var eb,D_=u(()=>{"use strict";Qh();eb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return Jh(this,t,n,o,r)}}});var Ql,Tr,lM=u(()=>{"use strict";"use client";Ql=l(D(),1);D_();Qh();dt();Fe();zt();Tr=class extends eb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){Ql.useDebugValue(t);let o=this;Y(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;Y(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);Y(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){Ql.useDebugValue(t);let o=this,r=n!==void 0;Y(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return Ql.useDebugValue(t),Jh(this,this.selectors[t],n,o,r)}useContextCallback(t,n){Ql.useDebugValue(t);let o=ne(n??et);this.context[t]=o}useStateSetter(t){let n=Ql.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var tb,lne,cne,cM,dM=u(()=>{"use strict";"use client";tb=l(D(),1),lne=l(wr(),1),cne=l(qu(),1),cM=l(E(),1)});var vd=u(()=>{"use strict";U4();K4();Qh();D_();lM();dM()});var Os=u(()=>{"use strict";so();gd();Rr();md();Lh()});var dne,_d,V_=u(()=>{"use strict";vd();k4();Os();dne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},_d=class extends Tr{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:S4(),nested:o,triggerElements:i},dne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&HN(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function ob(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new _d({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:tt,inactiveTriggerProps:tt,popupProps:tt}}function uM(e,t){return t!==void 0&&nb(e)&&Ku(e)===t}function pne(e,t){return uM(e,t)?!0:t!==void 0&&nb(e)&&Ku(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Ku,nb,pM,rb,fM=u(()=>{"use strict";zt();V_();Ku=e=>e.triggerIdProp??e.activeTriggerId,nb=e=>e.openProp??e.open,pM=e=>(e.popupElement?.id??e.floatingId)||void 0;rb={open:nb,mounted:e=>e.mounted,transitionStatus:e=>nb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Ku,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:pM,isTriggerActive:(e,t)=>t!==void 0&&Ku(e)===t,isOpenedByTrigger:(e,t)=>uM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Ku(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>pne(e,t)?pM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function ib(e){let t=B_.useCallback(o=>e===void 0?et:e.subscribeStore(o),[e]),n=B_.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,mM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var B_,mM,gM=u(()=>{"use strict";"use client";B_=l(D(),1),mM=l(qu(),1);zt()});var Pr=u(()=>{"use strict";O4();jh();T_();z4();fM();gM()});function H_(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Na(),i=Ba()!=null,s=ft(()=>new _d({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Vi,floatingId:r,syncOnly:!1,nested:i})).current;return Y(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var hM=u(()=>{"use strict";"use client";Nt();Su();Fe();Wn();Pr();As();V_()});function j_(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Bi.useRef(!1),a=Bi.useRef(null),d=Bi.useRef(!0),c=St();Bi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=nt(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ze(b)&&b===gn(Oe(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function w(){d.current=!1}return qn(De(m,"blur",g),F_&&De(m,"keydown",h,!0),F_&&De(m,"pointerdown",w,!0))},[e,n]),Bi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===ge.triggerPress||m.reason===ge.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let p=Bi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=mt(m.nativeEvent);if(je(h)){if(F_&&!m.relatedTarget){if(!d.current&&!Ts(h))return}else if(!$N(h))return}let w=Oa(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&w||!o){e.setOpen(!0,ke(ge.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,ke(ge.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,w=je(g)&&g.hasAttribute(Di("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=gn(Oe(b));!g&&x===b||_e(i.current.floatingContext?.refs.floating.current,x)||_e(b,x)||w||Oa(g??x,e.context.triggerElements)||e.setOpen(!1,ke(ge.triggerFocus,h))})}}},[i,o,e,c]);return Bi.useMemo(()=>n?{reference:p,trigger:p}:{},[n,p])}var Bi,F_,bM=u(()=>{"use strict";"use client";Bi=l(D(),1);Mi();kr();$l();mn();$n();Nt();Bu();so();Ot();Lt();F_=vt.os.mac&&vt.engine.webkit});function Sd(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&sb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),sb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function ab(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=sb.get(n);i&&i!==e&&Sd(i),Sd(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,sb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function kd(e){let t=e.context.dataRef.current,n=ft(()=>t.hoverInteractionState??z_.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),nd(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var z_,sb,lb=u(()=>{"use strict";"use client";Zg();Wn();$n();Os();z_=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new io;restTimeout=new io;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},sb=new WeakMap});function W_(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Er(),p=Ba(),f=kd(e),m=St(),g=ne(()=>kh(d.current.openEvent?.type,f.interactedInside)),h=ne(()=>GN(d.current.openEvent?.type)),w=ne(()=>{Sd(f)});Y(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,w())},[i,f,w]),U_.useEffect(()=>w,[w]),Y(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,x=s,y=Oe(s),S=c?.nodesRef.current.find(C=>C.id===p)?.context?.elements.floating;S&&(S.style.pointerEvents="");let _=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,R=S!==x?S:null,k=f.handleCloseOptions?.getScope?.()??_??R??Qr(b,"[data-rootownerid]")??y.body;return ab(f,{scopeElement:k,referenceElement:b,floatingElement:x}),()=>{w()}}},[n,i,a,s,f,h,c,p,w]),U_.useEffect(()=>{if(!n)return;function b(){return!!(c&&p&&Cr(c.nodesRef.current,p).length>0)}function x(C){let T=ti(o,"close",f.pointerType),I=()=>{e.setOpen(!1,ke(ge.triggerHover,C)),c?.events.emit("floating.closed",C)};T?f.openChangeTimeout.start(T,I):(f.openChangeTimeout.clear(),I())}function y(C){let T=mt(C);if(!s_(T)){f.interactedInside=!1;return}f.interactedInside=Qr(T,"[aria-haspopup]")!=null}function S(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",R),w()}function _(C){if(b()&&c){c.events.on("floating.closed",R);return}if(Oa(C.relatedTarget,e.context.triggerElements))return;let T=d.current.floatingContext?.nodeId??r,I=C.relatedTarget;if(!(c&&T&&je(I)&&Cr(c.nodesRef.current,T,!1).some(v=>_e(v.context?.elements.floating,I)))){if(f.handler){f.handler(C);return}w(),h()&&!g()&&x(C)}}function R(C){!c||!p||b()||m.start(0,()=>{c.events.off("floating.closed",R),e.setOpen(!1,ke(ge.triggerHover,C)),c.events.emit("floating.closed",C)})}let k=s;return qn(k&&De(k,"mouseenter",S),k&&De(k,"mouseleave",_),k&&De(k,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",R)})},[n,s,e,d,o,r,h,g,w,f,c,p,m])}var U_,xM=u(()=>{"use strict";"use client";U_=l(D(),1);Mi();$l();Fe();mn();dt();$n();Nt();Ot();Lt();As();so();gd();lb();Mu()});function $_(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=une,externalTree:c,isActiveTrigger:p=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:w,events:b}=e.context,x=Er(c),y=kd(e),S=Fa.useRef(!1),_=wt(r),R=wt(o),k=wt(s),C=wt(n),T=wt(g),I=wt(m),A=ne(()=>kh(w.current.openEvent?.type,y.interactedInside)),v=ne(()=>T.current?.()!==!1),N=ne((M,L,j)=>{let B=e.context.triggerElements;if(B.hasElement(L))return!M||!_e(M,L);if(!je(j))return!1;let H=j;return B.hasMatchingElement(V=>_e(V,H))&&(!M||!_e(M,H))}),P=ne(()=>{if(!y.handler)return;Oe(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),O=ne(()=>{Sd(y)});return p&&(y.handleCloseOptions=r?.__options),Fa.useEffect(()=>P,[P]),Fa.useEffect(()=>{if(!n)return;function M(L){L.open?S.current=!1:(S.current=L.reason===ge.triggerHover,P(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",M),()=>{b.off("openchange",M)}},[n,b,y,P]),Fa.useEffect(()=>{if(!n)return;function M(W,G=!0){let te=ti(R.current,"close",y.pointerType);te?y.openChangeTimeout.start(te,()=>{e.setOpen(!1,ke(ge.triggerHover,W)),x?.events.emit("floating.closed",W)}):G&&(y.openChangeTimeout.clear(),e.setOpen(!1,ke(ge.triggerHover,W)),x?.events.emit("floating.closed",W))}let L=d.current??(p?e.select("domReferenceElement"):null);if(!je(L))return;function j(W){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!Ko(y.pointerType))return;let G=a_(k.current),te=ti(R.current,"open",y.pointerType),z=mt(W),$=W.currentTarget??null,ee=e.select("domReferenceElement"),Z=$;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let fe of e.context.triggerElements.elements())if(_e(fe,z)){Z=fe;break}}je($)&&je(ee)&&!e.context.triggerElements.hasElement($)&&_e($,ee)&&(Z=ee);let be=Z==null?!1:N(ee,Z,z),ae=e.select("open"),ve=I.current?.()??e.select("transitionStatus")==="ending",Pe=!ae&&ve&&S.current,ue=!be&&je(Z)&&je(ee)&&_e(ee,Z)&&Pe,xe=G>0&&!te,re=be&&(ae||Pe)||ue,Se=!ae||be;if(re){v()&&e.setOpen(!0,ke(ge.triggerHover,W,Z));return}xe||(te?y.openChangeTimeout.start(te,()=>{Se&&v()&&e.setOpen(!0,ke(ge.triggerHover,W,Z))}):Se&&v()&&e.setOpen(!0,ke(ge.triggerHover,W,Z)))}function B(W){if(A()){O();return}P();let G=e.select("domReferenceElement"),te=Oe(G);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=w.current.floatingContext??f?.();if(Oa(W.relatedTarget,e.context.triggerElements))return;if(_.current&&z){e.select("open")||y.openChangeTimeout.clear();let ee=d.current;y.handler=_.current({...z,tree:x,x:W.clientX,y:W.clientY,onClose(){O(),P(),C.current&&!A()&&ee===e.select("domReferenceElement")&&M(W,!0)}}),te.addEventListener("mousemove",y.handler),y.handler(W);return}(y.pointerType==="touch"?!_e(e.select("floatingElement"),W.relatedTarget):!0)&&M(W)}function H(W){_e(L,W.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let V=h?De(L,"mouseout",H):void 0;return a?qn(De(L,"mousemove",j,{once:!0}),De(L,"mouseenter",j),De(L,"mouseleave",B),V):qn(De(L,"mouseenter",j),De(L,"mouseleave",B),V)},[P,O,w,R,e,n,_,y,p,N,A,i,a,k,d,x,C,f,I,v,h]),Fa.useMemo(()=>{if(!n)return;function M(L){y.pointerType=L.pointerType}return{onPointerDown:M,onPointerEnter:M,onMouseMove(L){let{nativeEvent:j}=L,B=L.currentTarget,H=e.select("domReferenceElement"),V=e.select("open"),W=N(H,B,L.target);if(i&&!Ko(y.pointerType))return;if(V&&W&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let $=y.handleCloseOptions?.getScope?.()??B.ownerDocument.body;ab(y,{scopeElement:$,referenceElement:B,floatingElement:z})}}let G=a_(k.current);if(V&&!W||G===0||!W&&y.restTimeoutPending&&L.movementX**2+L.movementY**2<2)return;y.restTimeout.clear();function te(){if(y.restTimeoutPending=!1,A())return;let z=e.select("open");!y.blockMouseMove&&(!z||W)&&v()&&e.setOpen(!0,ke(ge.triggerHover,j,B))}y.pointerType==="touch"?yM.flushSync(()=>{te()}):W&&V?te():(y.restTimeoutPending=!0,y.restTimeout.start(G,te))}}},[n,y,A,N,i,e,k,v])}var Fa,yM,une,wM=u(()=>{"use strict";"use client";Fa=l(D(),1),yM=l(wr(),1);Mi();$l();mn();dt();Aa();Nt();Ot();Lt();As();so();Rr();lb();Mu();une={current:null}});function vM(e){return vt.engine.webkit&&e.movementX===0&&e.movementY===0}function db(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function cb(e,t){return db(t,e===e_||e===yh,e===Tu||e===Pu)}function G_(e,t,n){return db(t,e===yh,n?e===Tu:e===Pu)||e==="Enter"||e===" "||e===""}function fne(e,t,n){return db(t,n?e===Tu:e===Pu,e===yh)}function mne(e,t,n,o){let r=n?e===Pu:e===Tu,i=e===e_;return t==="both"||t==="horizontal"&&o?e==="Escape":db(t,r,i)}function q_(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:p=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:w=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:y,id:S,resetOnPointerLeave:_=!0,externalTree:R,nestedReturnFocusRef:k,grid:C}=t,T=C!=null,I=e.useState("open"),A=e.useState("floatingElement"),v=e.useState("domReferenceElement"),N=e.context.dataRef,P=Wl(A),O=Nu(v),M=wt(P),L=Ba(),j=Er(R),B=Ln.useRef(m),H=Ln.useRef(s??-1),V=Ln.useRef(null),W=Ln.useRef(!0),G=ne(U=>{r(H.current===-1?null:H.current,U)}),te=Ln.useRef(!!A),z=Ln.useRef(I),$=Ln.useRef(!1),ee=Ln.useRef(!1),Z=Ln.useRef(null),be=wt(w),ae=wt(I),ve=wt(s),Pe=wt(_),ue=ro(),xe=ro(),re=ne(()=>{ue.cancel();function U(de){f||(Z.current=hd(de,{sync:$.current,preventScroll:!0}))}let oe=n.current[H.current],ie=ee.current;oe&&U(oe),($.current?de=>de():de=>ue.request(de))(()=>{let de=n.current[H.current]||oe;if(!de)return;oe||U(de),we&&(ie||!W.current)&&de.scrollIntoView?.({block:"nearest",inline:"nearest"})})});Y(()=>{N.current.orientation=b},[N,b]),Y(()=>{I||(V.current=null),(!I||m!=="auto")&&(B.current=m)},[I,m]),Y(()=>{i&&(I&&A?(H.current=s??-1,B.current&&s!=null&&(ee.current=!0,G())):te.current&&(H.current=-1,G()))},[i,I,A,s,G]),Y(()=>{if(i){if(!I){$.current=!1;return}if(A)if(o==null){if($.current=!1,ve.current!=null)return;if(te.current&&(H.current=-1,re()),(!z.current||!te.current)&&B.current&&(V.current!=null||B.current===!0&&V.current==null)){let U=0,oe=()=>{n.current[0]==null?(U<2&&(U?Q=>xe.request(Q):queueMicrotask)(oe),U+=1):(H.current=V.current==null||G_(V.current,x,p)||c?Gl(n):fd(n),V.current=null,G())};oe()}}else Ns(n.current,o)||(H.current=o,re(),ee.current=!1)}},[i,I,A,o,ve,c,n,x,p,G,re,xe]),Y(()=>{if(!i||A||!j||f||!te.current)return;let U=j.nodesRef.current,oe=U.find(de=>de.id===L)?.context?.elements.floating,ie=gn(Oe(v??oe??null)),Q=U.some(de=>de.context&&_e(de.context.elements.floating,ie));oe&&!Q&&W.current&&oe.focus({preventScroll:!0})},[i,A,v,j,L,f]),Y(()=>{z.current=I,te.current=!!A});let Se=o!=null,fe=ne(U=>{if(!ae.current)return;let oe=n.current.indexOf(U.currentTarget);oe!==-1&&(H.current!==oe||o!==oe)&&(H.current=oe,G(U))}),q=ne(()=>y??j?.nodesRef.current.find(U=>U.id===L)?.context?.dataRef?.current.orientation),me=ne(()=>Gl(n,be.current)),J=ne(U=>{if(W.current=!1,$.current=!0,U.which===229||!ae.current&&U.currentTarget===M.current)return;if(c&&mne(U.key,b,p,T)){cb(U.key,q())||Io(U),e.setOpen(!1,ke(ge.listNavigation,U.nativeEvent));let de=k?.current??v;Ze(de)&&de.focus();return}o!=null&&o!==H.current&&!Ns(n.current,o)&&(H.current=o);let oe=H.current,ie=Gl(n,w),Q=fd(n,w);if(O||(U.key==="Home"&&(Io(U),H.current=ie,G(U)),U.key==="End"&&(Io(U),H.current=Q,G(U))),C!=null){let de=C(U,H.current,n,b,d,p,w,ie,Q);if(de!=null&&de!==H.current&&(H.current=de,G(U)),b==="both")return}if(cb(U.key,b)){Io(U);let de=gn(U.currentTarget.ownerDocument);if(I&&!f&&_e(U.currentTarget,de)&&!n.current.some(at=>at!=null&&_e(at,de))){H.current=G_(U.key,b,p)?ie:Q,G(U),o===H.current&&re();return}let{index:Ye,wrapped:He}=o4(n.current,oe,{decrement:!G_(U.key,b,p),loopFocus:d,allowEscape:a,disabledIndices:w,minIndex:ie,maxIndex:Q});He&&($.current=!1),H.current=Ye,G(U)}}),we=Ln.useMemo(()=>({onFocus(oe){$.current=!0,fe(oe)},onClick({currentTarget:oe}){f||oe.focus({preventScroll:!0})},onMouseMove(oe){vM(oe)||($.current=!0,ee.current=!1,g&&fe(oe))},onPointerLeave(oe){if(!ae.current||!W.current||oe.pointerType==="touch")return;$.current=!0;let ie=oe.relatedTarget;if(!(!g||n.current.includes(ie))&&Pe.current&&(Z.current?.(),Z.current=null,H.current=-1,G(oe),!f)){let Q=M.current,de=gn(Oe(Q));Q&&_e(Q,de)&&Q.focus({preventScroll:!0})}}}),[fe,ae,M,g,n,G,Pe,f]),K=Ln.useMemo(()=>f&&I&&Se&&{"aria-activedescendant":`${S}-${o}`},[f,I,Se,S,o]),ce=Ln.useMemo(()=>({...O?{}:K,onKeyDown(U){if(U.key==="Tab"&&U.shiftKey&&I&&!f){let oe=mt(U.nativeEvent);if(oe&&!_e(M.current,oe))return;Io(U);let ie=ke(ge.focusOut,U.nativeEvent);e.setOpen(!1,ie);let Q=k?.current??v;!ie.isCanceled&&Ze(Q)&&Q.focus();return}J(U)},onPointerMove(U){vM(U)||(W.current=!0)}}),[K,J,M,O,e,I,f,v,k]),Ae=Ln.useMemo(()=>{function U(Q){e.setOpen(!0,ke(ge.listNavigation,Q.nativeEvent,Q.currentTarget))}function oe(Q){m==="auto"&&Ai(Q.nativeEvent)&&(B.current=!f)}function ie(Q){B.current=m,m==="auto"&&ld(Q.nativeEvent)&&(B.current=!0)}return{onKeyDown(Q){let de=e.select("open");W.current=!1;let Ye=Q.key.startsWith("Arrow"),He=fne(Q.key,q(),p),at=cb(Q.key,de?b:x),Tt=(c?He:at)||Q.key==="Enter"||Q.key.trim()==="";if(f&&de&&(!c||Ts(Q.currentTarget)))return J(Q);if(!(!de&&!h&&Ye)){if(Tt){let wn=cb(Q.key,q());V.current=c&&wn?null:Q.key}if(c){He&&(Io(Q),de?(H.current=me(),G(Q),f&&M.current?.focus()):U(Q));return}at&&(ve.current!=null&&(H.current=ve.current),Io(Q),!de&&h?U(Q):J(Q),de&&G(Q))}},onFocus(Q){Q.target===Q.currentTarget&&e.select("open")&&!f&&(H.current=-1,G(Q))},onPointerDown:ie,onPointerEnter:ie,onMouseDown:oe,onClick:oe}},[J,m,me,c,G,e,h,b,x,q,p,ve,f,M]),ze=Ln.useMemo(()=>({...K,...Ae}),[K,Ae]);return Ln.useMemo(()=>i?{reference:ze,floating:ce,item:we,trigger:Ae}:{},[i,ze,ce,Ae,we])}var Ln,_M=u(()=>{"use strict";"use client";Ln=l(D(),1);Ci();Fe();mn();dt();Aa();kr();Nt();Ot();Lt();As();md();wh();so();h_();Rr()});function Y_(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:p=null}=t,f=ne(a),m=e.useState("open"),g=St(),h=ec.useRef(""),w=ec.useRef(p??r??-1),b=ec.useRef(null),x=ne(_=>{function R(O){return o?.current[O]}function k(O){let M=R(O);return M&&!ql(M)||M?.matches(":disabled")?!1:s==null||!Ms(_r,O,s)}function C(O,M,L=0){if(O.length===0)return-1;let j=(L%O.length+O.length)%O.length,B=M.toLowerCase();for(let H=0;H<O.length;H+=1){let V=(j+H)%O.length;if(!(!O[V]?.toLowerCase().startsWith(B)||!k(V)))return V}return-1}let T=n.current;if(h.current.length>0&&_.key===" "&&(Io(_),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(T,h.current)===-1&&_.key!==" "&&f?.(!1),T==null||_.key.length!==1||_.ctrlKey||_.metaKey||_.altKey)return;m&&_.key!==" "&&(Io(_),f?.(!0));let I=h.current==="";I&&(w.current=p??r??-1),T.every((O,M)=>O&&k(M)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&h.current===_.key&&(h.current="",w.current=b.current),h.current+=_.key,g.start(c,()=>{h.current="",w.current=b.current,f?.(!1)});let N=((I?p??r??-1:w.current)??0)+1,P=C(T,h.current,N);P!==-1?(i?.(P,_),b.current=P):_.key!==" "&&(h.current="",f?.(!1))}),y=ne(_=>{let R=_.relatedTarget,k=e.select("domReferenceElement"),C=e.select("floatingElement");_e(k,R)||_e(C,R)||(g.clear(),h.current="",w.current=b.current,f?.(!1))});Y(()=>{!m&&p!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,p,g,f]);let S=ec.useMemo(()=>({onKeyDown:x,onBlur:y}),[x,y]);return ec.useMemo(()=>d?{reference:S,floating:S}:{},[d,S])}var ec,SM=u(()=>{"use strict";"use client";ec=l(D(),1);Fe();dt();$n();zt();md();so();Rr()});function pb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function ub(e,t,n,o,r,i,s,a,d,c){let p=!1;return pb(e,t,n,o,r,i)&&(p=!p),pb(e,t,r,i,s,a)&&(p=!p),pb(e,t,s,a,d,c)&&(p=!p),pb(e,t,d,c,n,o)&&(p=!p),p}function hne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function fb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function K_(e={}){let{blockPointerEvents:t=!1}=e,n=new io,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:p})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,w=typeof performance<"u"?performance.now():0;function b(y,S){let _=performance.now(),R=_-w;if(g===null||h===null||R===0)return g=y,h=S,w=_,!1;let k=y-g,C=S-h,T=k*k+C*C,I=R*R*gne;return g=y,h=S,w=_,T<I}function x(){n.clear(),d()}return function(S){n.clear();let _=a.domReference,R=a.floating;if(!_||!R||f==null||r==null||i==null)return;let{clientX:k,clientY:C}=S,T=mt(S),I=S.type==="mouseleave",A=_e(R,T),v=_e(_,T);if(A&&(m=!0,!I))return;if(v&&(m=!1,!I)){m=!0;return}if(I&&je(S.relatedTarget)&&_e(R,S.relatedTarget))return;function N(){return!!(p&&Cr(p.nodesRef.current,c).length>0)}function P(){N()||x()}if(N())return;let O=_.getBoundingClientRect(),M=R.getBoundingClientRect(),L=r>M.right-M.width/2,j=i>M.bottom-M.height/2,B=M.width>O.width,H=M.height>O.height,V=(B?O:M).left,W=(B?O:M).right,G=(H?O:M).top,te=(H?O:M).bottom;if(f==="top"&&i>=O.bottom-1||f==="bottom"&&i<=O.top+1||f==="left"&&r>=O.right-1||f==="right"&&r<=O.left+1){P();return}let z=!1;switch(f){case"top":z=fb(k,C,V,O.top+1,W,M.bottom-1);break;case"bottom":z=fb(k,C,V,M.top+1,W,O.bottom-1);break;case"left":z=fb(k,C,M.right-1,te,O.left+1,G);break;case"right":z=fb(k,C,O.right-1,te,M.left+1,G);break;default:}if(z)return;if(m&&!hne(k,C,O)){P();return}if(!I&&b(k,C)){P();return}let $=!1;switch(f){case"top":{let ee=B?Rt/2:Rt*4,Z=B||L?r+ee:r-ee,be=B?r-ee:L?r+ee:r-ee,ae=i+Rt+1,ve=L||B?M.bottom-Rt:M.top,Pe=L?B?M.bottom-Rt:M.top:M.bottom-Rt;$=ub(k,C,Z,ae,be,ae,M.left,ve,M.right,Pe);break}case"bottom":{let ee=B?Rt/2:Rt*4,Z=B||L?r+ee:r-ee,be=B?r-ee:L?r+ee:r-ee,ae=i-Rt,ve=L||B?M.top+Rt:M.bottom,Pe=L?B?M.top+Rt:M.bottom:M.top+Rt;$=ub(k,C,Z,ae,be,ae,M.left,ve,M.right,Pe);break}case"left":{let ee=H?Rt/2:Rt*4,Z=H||j?i+ee:i-ee,be=H?i-ee:j?i+ee:i-ee,ae=r+Rt+1,ve=j||H?M.right-Rt:M.left,Pe=j?H?M.right-Rt:M.left:M.right-Rt;$=ub(k,C,ve,M.top,Pe,M.bottom,ae,Z,ae,be);break}case"right":{let ee=H?Rt/2:Rt*4,Z=H||j?i+ee:i-ee,be=H?i-ee:j?i+ee:i-ee,ae=r-Rt,ve=j||H?M.left+Rt:M.right,Pe=j?H?M.left+Rt:M.right:M.left+Rt;$=ub(k,C,ae,Z,ae,be,ve,M.top,Pe,M.bottom);break}default:}$?m||n.start(40,P):P()}};return o.__options={...e,blockPointerEvents:t},o}var kM,gne,Rt,RM=u(()=>{"use strict";Nt();$n();so();gd();kM=.1,gne=kM*kM,Rt=.5});function CM(e,t,n){let{reference:o,floating:r}=e,i=No(t),s=Du(t),a=Lu(s),d=An(t),c=i==="y",p=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:p,y:o.y-r.height};break;case"bottom":g={x:p,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=Xo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function EM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=Li(t,e),h=Nh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Ps(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:d})),y=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),_=await(i.isElement==null?void 0:i.isElement(S))&&await(i.getScale==null?void 0:i.getScale(S))||{x:1,y:1},R=Ps(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:S,strategy:d}):y);return{top:(x.top-R.top+h.top)/_.y,bottom:(R.bottom-x.bottom+h.bottom)/_.y,left:(x.left-R.left+h.left)/_.x,right:(R.right-x.right+h.right)/_.x}}async function xne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=An(n),a=Xo(n),d=No(n)==="y",c=IM.has(s)?-1:1,p=i&&d?-1:1,f=Li(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*p,y:m*c}:{x:m*c,y:g*p}}var bne,TM,PM,IM,NM,MM,AM,OM,LM=u(()=>{"use strict";Is();Is();bne=50,TM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:EM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:p,y:f}=CM(c,o,d),m=o,g=0,h={};for(let w=0;w<i.length;w++){let b=i[w];if(!b)continue;let{name:x,fn:y}=b,{x:S,y:_,data:R,reset:k}=await y({x:p,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});p=S??p,f=_??f,h[x]={...h[x],...R},k&&g<bne&&(g++,typeof k=="object"&&(k.placement&&(m=k.placement),k.rects&&(c=k.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):k.rects),{x:p,y:f}=CM(c,m,d)),w=-1)}return{x:p,y:f,placement:m,strategy:r,middlewareData:h}},PM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:p=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:w=!0,...b}=Li(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=An(r),y=No(a),S=An(a)===a,_=await(d.isRTL==null?void 0:d.isRTL(c.floating)),R=m||(S||!w?[Au(a)]:t4(a)),k=h!=="none";!m&&k&&R.push(...n4(a,w,h,_));let C=[a,...R],T=await d.detectOverflow(t,b),I=[],A=((o=i.flip)==null?void 0:o.overflows)||[];if(p&&I.push(T[x]),f){let O=e4(r,s,_);I.push(T[O[0]],T[O[1]])}if(A=[...A,{placement:r,overflows:I}],!I.every(O=>O<=0)){var v,N;let O=(((v=i.flip)==null?void 0:v.index)||0)+1,M=C[O];if(M&&(!(f==="alignment"?y!==No(M):!1)||A.every(B=>No(B.placement)===y?B.overflows[0]>0:!0)))return{data:{index:O,overflows:A},reset:{placement:M}};let L=(N=A.filter(j=>j.overflows[0]<=0).sort((j,B)=>j.overflows[1]-B.overflows[1])[0])==null?void 0:N.placement;if(!L)switch(g){case"bestFit":{var P;let j=(P=A.filter(B=>{if(k){let H=No(B.placement);return H===y||H==="y"}return!0}).map(B=>[B.placement,B.overflows.filter(H=>H>0).reduce((H,V)=>H+V,0)]).sort((B,H)=>B[1]-H[1])[0])==null?void 0:P[0];j&&(L=j);break}case"initialPlacement":L=a;break}if(r!==L)return{reset:{placement:L}}}return{}}}},IM=new Set(["left","top"]);NM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await xne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},MM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:S,y:_}=y;return{x:S,y:_}}},...c}=Li(e,t),p={x:n,y:o},f=await i.detectOverflow(t,c),m=No(r),g=Ih(m),h=p[g],w=p[m],b=(y,S)=>Ph(S+f[y==="y"?"top":"left"],S,S-f[y==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(w=b(m,w));let x=d.fn({...t,[g]:h,[m]:w});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},AM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:p=!0,crossAxis:f=!0}=Li(e,t),m={x:r,y:i},g=No(s),h=Ih(g),w=m[h],b=m[g],x=Li(c,t),y=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(p){let R=h==="y"?"height":"width",k=a.reference[h]-a.floating[R]+y.mainAxis,C=a.reference[h]+a.reference[R]-y.mainAxis;w<k?w=k:w>C&&(w=C)}if(f){var S,_;let R=h==="y"?"width":"height",k=IM.has(An(s)),C=a.reference[g]-a.floating[R]+(k&&((S=d.offset)==null?void 0:S[g])||0)+(k?0:y.crossAxis),T=a.reference[g]+a.reference[R]+(k?0:((_=d.offset)==null?void 0:_[g])||0)-(k?y.crossAxis:0);b<C?b=C:b>T&&(b=T)}return{[h]:w,[g]:b}}}},OM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Li(e,t),d=await r.detectOverflow(t,a),c=An(n),p=Xo(n),f=No(n)==="y",{width:m,height:g}=o.floating,h,w;c==="top"||c==="bottom"?(h=c,w=p===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(w=c,h=p==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,y=La(g-d[h],b),S=La(m-d[w],x),_=t.middlewareData.shift,R=!_,k=y,C=S;_!=null&&_.enabled.x&&(C=x),_!=null&&_.enabled.y&&(k=b),R&&!p&&(f?C=m-2*ni(d.left,d.right):k=g-2*ni(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:k});let T=await r.getDimensions(i.floating);return m!==T.width||g!==T.height?{reset:{rects:!0}}:{}}}}});function BM(e){let t=fn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Da(n)!==i||Da(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function Z_(e){return je(e)?e:e.contextElement}function Rd(e){let t=Z_(e);if(!Ze(t))return Oi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=BM(t),s=(i?Da(n.width):n.width)/o,a=(i?Da(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function HM(e){let t=nt(e);return!uh()||!t.visualViewport?yne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function wne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===nt(e)}function tc(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=Z_(e),s=Oi(1);t&&(o?je(o)&&(s=Rd(o)):s=Rd(e));let a=wne(i,n,o)?HM(i):Oi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,p=r.width/s.x,f=r.height/s.y;if(i&&o){let m=nt(i),g=je(o)?nt(o):o,h=m,w=fh(h);for(;w&&g!==h;){let b=Rd(w),x=w.getBoundingClientRect(),y=fn(w),S=x.left+(w.clientLeft+parseFloat(y.paddingLeft))*b.x,_=x.top+(w.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,p*=b.x,f*=b.y,d+=S,c+=_,h=nt(w),w=fh(h)}}return Ps({width:p,height:f,x:d,y:c})}function mb(e,t){let n=Ru(e).scrollLeft;return t?t.left+n:tc(Ii(e)).left+n}function FM(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-mb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function vne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Ii(o),a=t?ku(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Oi(1),p=Oi(0),f=Ze(o);if((f||!i)&&((rn(o)!=="body"||jl(s))&&(d=Ru(o)),f)){let g=tc(o);c=Rd(o),p.x=g.x+o.clientLeft,p.y=g.y+o.clientTop}let m=s&&!f&&!i?FM(s,d):Oi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+p.x+m.x,y:n.y*c.y-d.scrollTop*c.y+p.y+m.y}}function _ne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Sne(e){let t=Ru(e),n=e.ownerDocument.body,o=ni(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=ni(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+mb(e),s=-t.scrollTop;return fn(n).direction==="rtl"&&(i+=ni(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function Rne(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=nt(e),i=Ii(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,p=0;if(s){let m=!uh()||t==="fixed";o?m||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,p=s.offsetTop))}if(mb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),w=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-w),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=kne&&(a-=x)}return{width:a,height:d,x:c,y:p}}function Cne(e,t){let n=tc(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Rd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function DM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Rne(e,n,t);else if(t==="document")o=Sne(Ii(e));else if(je(t))o=Cne(t,n);else{let r=HM(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Ps(o)}function Ene(e,t){let n=t.get(e);if(n)return n;let o=Ma(e,[],!1).filter(a=>je(a)&&rn(a)!=="body"),r=null,i=fn(e).position==="fixed",s=i?Pi(e):e;for(;je(s)&&!Ni(s);){let a=fn(s),d=ph(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Pi(s)}return t.set(e,o),o}function Tne(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?ku(t)?[]:Ene(t,this._c):[].concat(n),o],a=DM(t,s[0],r),d=a.top,c=a.right,p=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=DM(t,s[m],r);d=ni(g.top,d),c=La(g.right,c),p=La(g.bottom,p),f=ni(g.left,f)}return{width:c-f,height:p-d,x:f,y:d}}function Pne(e){let{width:t,height:n}=BM(e);return{width:t,height:n}}function Ine(e,t,n){let o=Ze(t),r=Ii(t),i=n==="fixed",s=tc(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Oi(0);if((o||!i)&&((rn(t)!=="body"||jl(r))&&(a=Ru(t)),o)){let m=tc(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=mb(r));let c=r&&!o&&!i?FM(r,a):Oi(0),p=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:p,y:f,width:s.width,height:s.height}}function X_(e){return fn(e).position==="static"}function VM(e,t){if(!Ze(e)||fn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Ii(e)===n&&(n=n.ownerDocument.body),n}function jM(e,t){let n=nt(e);if(ku(e))return n;if(!Ze(e)){let r=Pi(e);for(;r&&!Ni(r);){if(je(r)&&!X_(r))return r;r=Pi(r)}return n}let o=VM(e,t);for(;o&&pN(o)&&X_(o);)o=VM(o,t);return o&&Ni(o)&&X_(o)&&!ph(o)?n:o||uN(e)||n}function Mne(e){return fn(e).direction==="rtl"}function zM(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Ane(e,t,n){let o=null,r,i=Ii(e);function s(){var p;clearTimeout(r),(p=o)==null||p.disconnect(),o=null}function a(p,f){p===void 0&&(p=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:w,height:b}=m;if(p||t(),!w||!b)return;let x=Ou(h),y=Ou(i.clientWidth-(g+w)),S=Ou(i.clientHeight-(h+b)),_=Ou(g),k={rootMargin:-x+"px "+-y+"px "+-S+"px "+-_+"px",threshold:ni(0,La(1,f))||1},C=!0;function T(I){let A=I[0].intersectionRatio;if(!zM(m,e.getBoundingClientRect()))return a();if(A!==f){if(!C)return a();A?a(!1,A):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(T,{...k,root:i.ownerDocument})}catch{o=new IntersectionObserver(T,k)}o.observe(e)}let d=nt(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function Zu(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=Z_(e),p=r||i?[...c?Ma(c):[],...t?Ma(t):[]]:[];p.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=c&&a?Ane(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[y]=x;y&&y.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var S;(S=g)==null||S.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,w=d?tc(e):null;d&&b();function b(){let x=tc(e);w&&!zM(w,x)&&n(),w=x,h=requestAnimationFrame(b)}return n(),()=>{var x;p.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var yne,kne,Nne,Xu,UM,WM,$M,GM,qM,gb,J_=u(()=>{"use strict";LM();Is();Nt();yne=Oi(0);kne=25;Nne=async function(e){let t=this.getOffsetParent||jM,n=this.getDimensions,o=await n(e.floating);return{reference:Ine(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};Xu={convertOffsetParentRelativeRectToViewportRelativeRect:vne,getDocumentElement:Ii,getClippingRect:Tne,getOffsetParent:jM,getElementRects:Nne,getClientRects:_ne,getDimensions:Pne,getScale:Rd,isElement:je,isRTL:Mne};UM=NM,WM=MM,$M=PM,GM=OM,qM=AM,gb=(e,t,n)=>{let o=new Map,r=n??{},i={...Xu,...r.platform,_c:o};return TM(e,t,{...r,platform:i})}});function bb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!bb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!bb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function ZM(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function YM(e,t){let n=ZM(e);return Math.round(t*n)/n}function Q_(e){let t=ln.useRef(e);return hb(()=>{t.current=e}),t}function JM(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[p,f]=ln.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=ln.useState(o);bb(m,o)||g(o);let[h,w]=ln.useState(null),[b,x]=ln.useState(null),y=ln.useCallback(B=>{B!==k.current&&(k.current=B,w(B))},[]),S=ln.useCallback(B=>{B!==C.current&&(C.current=B,x(B))},[]),_=i||h,R=s||b,k=ln.useRef(null),C=ln.useRef(null),T=ln.useRef(p),I=d!=null,A=Q_(d),v=Q_(r),N=Q_(c),P=ln.useCallback(()=>{if(!k.current||!C.current)return;let B={placement:t,strategy:n,middleware:m};v.current&&(B.platform=v.current),gb(k.current,C.current,B).then(H=>{let V={...H,isPositioned:N.current!==!1};O.current&&!bb(T.current,V)&&(T.current=V,XM.flushSync(()=>{f(V)}))})},[m,t,n,v,N]);hb(()=>{c===!1&&T.current.isPositioned&&(T.current.isPositioned=!1,f(B=>({...B,isPositioned:!1})))},[c]);let O=ln.useRef(!1);hb(()=>(O.current=!0,()=>{O.current=!1}),[]),hb(()=>{if(_&&(k.current=_),R&&(C.current=R),_&&R){if(A.current)return A.current(_,R,P);P()}},[_,R,P,A,I]);let M=ln.useMemo(()=>({reference:k,floating:C,setReference:y,setFloating:S}),[y,S]),L=ln.useMemo(()=>({reference:_,floating:R}),[_,R]),j=ln.useMemo(()=>{let B={position:n,left:0,top:0};if(!L.floating)return B;let H=YM(L.floating,p.x),V=YM(L.floating,p.y);return a?{...B,transform:"translate("+H+"px, "+V+"px)",...ZM(L.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:H,top:V}},[n,a,L.floating,p.x,p.y]);return ln.useMemo(()=>({...p,update:P,refs:M,elements:L,floatingStyles:j}),[p,P,M,L,j])}var ln,KM,XM,Lne,Dne,hb,eS,tS,nS,oS,rS,iS=u(()=>{"use strict";J_();J_();ln=l(D(),1),KM=l(D(),1),XM=l(wr(),1),Lne=typeof document<"u",Dne=function(){},hb=Lne?KM.useLayoutEffect:Dne;eS=(e,t)=>{let n=UM(e);return{name:n.name,fn:n.fn,options:[e,t]}},tS=(e,t)=>{let n=WM(e);return{name:n.name,fn:n.fn,options:[e,t]}},nS=(e,t)=>({fn:qM(e).fn,options:[e,t]}),oS=(e,t)=>{let n=$M(e);return{name:n.name,fn:n.fn,options:[e,t]}},rS=(e,t)=>{let n=GM(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Zo=u(()=>{"use strict";KN();P4();Fh();I4();M4();A4();hM();bM();xM();wM();_M();SM();RM();iS()});function QM({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,p]=sS.useState(0),[f,m]=sS.useState(0),g=c===0,h=Jl(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(w){if(!e.context.outsidePressEnabledRef.current||"button"in w&&w.button!==0)return!1;if("touches"in w){if(w.type==="touchend"){if(w.changedTouches.length!==1||w.touches.length!==0)return!1}else if(w.touches.length!==1)return!1}let b=mt(w);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return x||y?x===b||y===b||_e(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return xh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(w,b)=>{!e.select("open")&&!e.select("mounted")||(p(w),m(b))}),Y(()=>{!o&&!r&&(p(0),m(0))},[o,r]),Y(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),Yh(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var sS,eA=u(()=>{"use strict";"use client";sS=l(D(),1);Fe();J0();Zo();Os();Pr()});function Sn(e){let t=xb.useContext(aS);if(!e&&t===void 0)throw new Error(rt(27));return t}var xb,aS,Hi=u(()=>{"use strict";"use client";pn();xb=l(D(),1),aS=xb.createContext(void 0)});var Cd,lS=u(()=>{"use strict";vd();Cd=class extends Tr{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function nA(){let e=new Vi;return new Cd(Object.freeze(oA(void 0,e)),Object.freeze(rA(e)),tA)}function oA(e,t,n,o=!1){return{...ob(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function rA(e){return{popupRef:yb.createRef(),backdropRef:yb.createRef(),internalBackdropRef:yb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var yb,tA,wb,cS=u(()=>{"use strict";yb=l(D(),1);vd();lS();Pr();tA={...rb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},wb=class extends Tr{constructor(t,n,o){let r=new Vi,i=oA(t,r,n,o);super(i,rA(r),tA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(C_(this.state,t,n.trigger)))}}});function sA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:p,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",w=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",y=Sn(!0),S=y!=null,_={modal:w,disablePointerDismissal:b,nested:S,role:x},R=Uh((v,N)=>new wb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,..._},v,N),!0);R.useControlledProp("openProp",o),R.useControlledProp("triggerIdProp",f),R.useSyncedValues(_),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let k=R.useState("open"),C=R.useState("mounted"),T=R.useState("payload");j4(R,k),Gh(R);let{forceUnmount:I}=qh(k,R);iA.useImperativeHandle(c,()=>({unmount:I,close:()=>R.setOpen(!1,ke(ge.imperativeAction))}),[I,R]);let A=k||C||p!=null;return(0,Ju.jsxs)(aS.Provider,{value:R,children:[p&&(0,Ju.jsx)(Wh,{handle:p,store:R}),A&&(0,Ju.jsx)(QM,{store:R,parentContext:y?.context,isDrawer:g}),typeof n=="function"?n({payload:T}):n]})}var iA,Ju,aA=u(()=>{"use strict";"use client";iA=l(D(),1);eA();Hi();cS();Ot();Lt();Pr();Ju=l(E(),1)});var lA,cA,dA=u(()=>{"use strict";"use client";lA=l(D(),1);Hi();Xe();Re();cA=lA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=Sn(),c=d.useState("open"),p=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return ye("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:dd,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!p})})});var pA,uA,fA=u(()=>{"use strict";"use client";pA=l(D(),1);Hi();Xe();Cu();Ot();Lt();uA=pA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=Sn(),p=c.useState("open"),{getButtonProps:f,buttonRef:m}=Yo({disabled:s,native:a}),g={disabled:s};function h(w){p&&c.setOpen(!1,ke(ge.closePress,w.nativeEvent))}return ye("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var mA,gA,hA=u(()=>{"use strict";"use client";mA=l(D(),1);Hi();Xe();Po();gA=mA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Sn(),c=It(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),ye("p",t,{ref:n,props:[{id:c},a]})})});function _b(){let e=vb.useContext(dS);if(e===void 0)throw new Error(rt(26));return e}var vb,dS,Sb=u(()=>{"use strict";"use client";pn();vb=l(D(),1),dS=vb.createContext(void 0)});function Vne(e){return Ze(e)&&e.tagName==="INPUT"}function uS(e){return!!(Vne(e)&&e.selectionStart!=null||Ze(e)&&e.tagName==="TEXTAREA")}function fS(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=bA(e,t,"left"),c=kb(e),p=kb(t);n==="ltr"&&(d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-p.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-p.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-p.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+p.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+p.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=bA(e,t,"top"),c=kb(e),p=kb(t);d-p.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-p.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+p.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+p.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function bA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function kb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Rb,Cb,Eb,Tb,Pb,Ib,Ed,pS,xA,Qu=u(()=>{"use strict";Nt();Os();Rb="ArrowUp",Cb="ArrowDown",Eb="ArrowLeft",Tb="ArrowRight",Pb="Home",Ib="End",Ed=new Set([Rb,Cb,Eb,Tb,Pb,Ib]),pS="Shift",xA=[pS,"Control","Alt","Meta"]});var yA,Nb=u(()=>{"use strict";yA="--nested-dialogs"});var U0e,W0e,$0e,G0e,wA,Mb=u(()=>{"use strict";Re();U0e=F.open,W0e=F.closed,$0e=F.startingStyle,G0e=F.endingStyle,wA="data-nested-dialog-open"});var Ab,hS=u(()=>{"use strict";on();Re();Mb();Ab={...ei,...To,nestedDialogOpen(e){return e?{[wA]:""}:null}}});var vA,_A,SA,kA=u(()=>{"use strict";"use client";vA=l(D(),1);Zo();Hi();Xe();Sb();Ia();Qu();Pr();Nb();hS();_A=l(E(),1),SA=vA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=Sn(),p=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),w=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),y=c.useState("open"),S=c.useState("openMethod"),_=c.useState("titleElementId"),R=c.useState("transitionStatus"),k=c.useState("role"),C=m.useState("floatingId");_b(),Eo({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let T=a===void 0?H4(c.context.popupRef):a,I=x>0,A=c.useStateSetter("popupElement"),N=ye("div",t,{state:{open:y,nested:b,transitionStatus:R,nestedDialogOpen:I},props:[g,{id:C,"aria-labelledby":_,"aria-describedby":p,role:k,...xd,hidden:!w,onKeyDown(P){Ed.has(P.key)&&P.stopPropagation()},style:{[yA]:x}},d],ref:[n,c.context.popupRef,A],stateAttributesMapping:Ab});return(0,_A.jsx)(Uu,{context:m,openInteractionType:S,disabled:!w,closeOnFocusOut:!f,initialFocus:T,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:N})})});function Td(e){return td(19)?e:e?"true":void 0}var Ob=u(()=>{"use strict";Kg()});var RA,CA,Lb,bS=u(()=>{"use strict";RA=l(D(),1),CA=l(E(),1),Lb=RA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,CA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var EA,ef,TA,PA=u(()=>{"use strict";"use client";EA=l(D(),1);Ob();Zo();Hi();Sb();bS();ef=l(E(),1),TA=EA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Sn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,ef.jsx)(dS.Provider,{value:o,children:(0,ef.jsxs)(ju,{ref:n,...r,children:[s&&a===!0&&(0,ef.jsx)(Lb,{ref:i.context.internalBackdropRef,inert:Td(!d)}),t.children]})}):null})});var IA,NA,MA=u(()=>{"use strict";"use client";IA=l(D(),1);Hi();Xe();Po();NA=IA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Sn(),c=It(s);return d.useSyncedValueWithCleanup("titleElementId",c),ye("h2",t,{ref:n,props:[{id:c},a]})})});function AA(e){let t=tf.useRef(""),n=tf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:tf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var tf,OA=u(()=>{"use strict";"use client";tf=l(D(),1)});function Fi(e,t){let n=LA.useRef(e),o=ne(t);Y(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var LA,Pd=u(()=>{"use strict";"use client";LA=l(D(),1);Fe();dt()});function xS(e,t){let n=ne((i,s)=>{(typeof e=="function"?e():e)||t(s||(vt.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=AA(n);return nf.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function DA(e){let[t,n]=nf.useState(null),o=xS(e,n);return Fi(e,r=>{r&&!e&&n(null)}),nf.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var nf,yS=u(()=>{"use strict";"use client";nf=l(D(),1);dt();OA();kr();Pd()});var VA,BA,HA=u(()=>{"use strict";"use client";pn();VA=l(D(),1);wd();Hi();gh();Xe();Re();Kl();Pr();Po();Zo();yS();BA=Zh(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:p,...f}=t,m=Sn(!0),h=ib(p)??m;if(!h)throw new Error(rt(79));let w=It(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",w),y=h.useState("triggerPopupId",w),S=VA.useRef(null),{registerTrigger:_,isMountedByThisTrigger:R}=$h(w,S,h,{payload:c}),{getButtonProps:k,buttonRef:C}=Yo({disabled:s,native:a}),T=$u(b),I=xS(()=>h.select("open"),N=>{h.set("openMethod",N)}),A={disabled:s,open:x},v=h.useState("triggerProps",R);return ye("button",t,{state:A,ref:[C,n,_,S],props:[T.reference,v,I,{[Bh]:"",id:w,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":y},f,k],stateAttributesMapping:cd})})});var FA,jA,zA=u(()=>{"use strict";"use client";FA=l(D(),1);Xe();Hi();Sb();hS();jA=FA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=_b(),c=Sn(),p=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),w=c.useStateSetter("viewportElement"),b=g>0;return ye("div",t,{enabled:d||h,state:{open:p,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,w],stateAttributesMapping:Ab,props:[{role:"presentation",hidden:!h,style:{pointerEvents:p?void 0:"none"},children:s},a]})})});function UA(){return new of}var of,WA=u(()=>{"use strict";cS();Ot();Lt();jh();of=class extends bd{constructor(){super(nA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,ke(ge.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var $A=u(()=>{"use strict"});var X_e,Z_e,J_e,Q_e,wS=u(()=>{"use strict";Re();X_e=F.open,Z_e=F.closed,J_e=F.startingStyle,Q_e=F.endingStyle});var Db=u(()=>{"use strict"});var tSe,qA=u(()=>{"use strict";Re();tSe=$e.popupOpen});var oSe,rSe,iSe,sSe,_S=u(()=>{"use strict";Re();oSe=F.open,rSe=F.closed,iSe=F.startingStyle,sSe=F.endingStyle});var KA=u(()=>{"use strict";$A();wS();Db();Nb();Mb();qA();_S()});function ZA(e){let t=XA.useRef(!0);t.current&&(t.current=!1,e())}var XA,JA=u(()=>{"use strict";"use client";XA=l(D(),1)});function QA(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var e6=u(()=>{"use strict"});function Ls(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function t6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!QA(e,t,(o,r)=>Ls(o,r,n)):e!==t}function SS(e,t,n){return e?e.some(o=>o===void 0?!1:Ls(t,o,n)):!1}function rf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Ls(o,t,n)):-1}function Fne(e,t){if(t!==kS)return o=>SS(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function RS(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(Fne(t,n)):rf(e,t,n);return r===-1?null:r}function n6(e,t,n,o,r,i){return SS(o,t,r)?i!=null&&e>i&&SS(o,n[i],r)?i:e:e===i?RS(n,o,r,!0):i}function o6(e,t,n){return e.filter(o=>!Ls(t,o,n))}var kS,sf=u(()=>{"use strict";e6();kS=(e,t)=>Object.is(e,t)});function Vb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var r6=u(()=>{"use strict"});function jne(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function a6(e){return jne(e?.[0])}function zne(e){return a6(e)?e.flatMap(t=>t.items):e}function l6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(a6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function CS(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Vb(e)}function ja(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Vb(e.value):Vb(e)}function ES(e,t,n){function o(){return CS(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=zne(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function c6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,s6.jsx)(i6.Fragment,{children:ES(r,t,n)},i)),o),[])}var i6,s6,Bb=u(()=>{"use strict";"use client";i6=l(D(),1);r6();s6=l(E(),1)});var d6,p6,TS=u(()=>{"use strict";d6="data-valid",p6="data-invalid"});var nc,Une,f6,cn,Jo=u(()=>{"use strict";TS();nc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},Une={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},f6={disabled:!1,...Une},cn={valid(e){return e===null?null:e?{[d6]:""}:{[p6]:""}}}});function Mt(e=!0){let t=Hb.useContext(PS);if(t.setValidityData===et&&!e)throw new Error(rt(28));return t}var Hb,Wne,PS,lo=u(()=>{"use strict";"use client";pn();Hb=l(D(),1);zt();id();Jo();Wne={invalid:void 0,name:void 0,validityData:{state:nc,errors:[],error:"",value:"",initialValue:null},setValidityData:et,disabled:void 0,setTouched:et,setDirty:et,setFilled:et,setFocused:et,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:f6,registerFieldControl:et,validation:{getValidationProps:(e,t=tt)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:et,getInputControl:()=>null,commit:async()=>{},change:et}},PS=Hb.createContext(Wne)});function za(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Mt(),a=ft(()=>Symbol());Y(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),Y(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var af=u(()=>{"use strict";"use client";Fe();Wn();lo()});function Kn(){return Fb.useContext($ne)}var Fb,$ne,Ds=u(()=>{"use strict";"use client";Fb=l(D(),1);id();$ne=Fb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:et,validationMode:"onSubmit",submitCountRef:{current:0}})});function Yt(){return jb.useContext(IS)}var jb,IS,Ir=u(()=>{"use strict";"use client";jb=l(D(),1);id();IS=jb.createContext({controlId:void 0,registerControlId:et,resetControlId:et,labelId:void 0,setLabelId:et,messageIds:[],setMessageIds:et,getDescriptionProps:e=>e})});function Ua(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Yt(),s=It(),a=ft(()=>Symbol()),d=NS.useRef(!1),c=NS.useRef(!1),p=ne(()=>{!d.current||r===et||(d.current=!1,r(a.current,void 0))});return Y(()=>{if(!n||r===et){p();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){p();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,p]),Y(()=>p,[p]),(n?o:void 0)??t??s}var NS,lf=u(()=>{"use strict";"use client";NS=l(D(),1);Fe();dt();Wn();id();Po();Ir()});function ji(){return zb.useContext(MS)?.direction??"ltr"}var zb,MS,Id=u(()=>{"use strict";"use client";zb=l(D(),1),MS=zb.createContext(void 0)});var BSe,HSe,AS=u(()=>{"use strict";Re();BSe=$e.popupOpen,HSe=$e.pressed});function Nd(e,t,n){let{setFocused:o,focusOwnerRef:r}=Mt(),i=ne(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return Y(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Ub=u(()=>{"use strict";"use client";Fe();dt();lo()});function g6(e,t){let n=Gne(t);return e.clientX>=n.left-Wb&&e.clientX<=n.right+Wb&&e.clientY>=n.top-Wb&&e.clientY<=n.bottom+Wb}function Gne(e){let t=e.getBoundingClientRect(),n=nt(e);if(vt.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,p=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=p-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Wb,h6=u(()=>{"use strict";mn();kr();Wb=5});function b6(e){return e==null?void 0:`${e}-label`}function x6(e,t){return e??t}var OS=u(()=>{"use strict";"use client"});function y6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,p]=Nr.useState(null),f=Nr.useRef(null),m=Er(n),g=Nr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=JM({...e,elements:{...g,...c&&{reference:c}}}),w=Nr.useCallback(S=>{let _=je(S)?{getBoundingClientRect:()=>S.getBoundingClientRect(),getClientRects:()=>S.getClientRects(),contextElement:S}:S;p(_),h.refs.setReference(_)},[h.refs]),b=Nr.useMemo(()=>({...h.refs,setPositionReference:w,domReference:f}),[h.refs,w]),x=Nr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=Nr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return Y(()=>{s&&(f.current=s)},[s]),Y(()=>{o.context.dataRef.current.floatingContext=y;let S=m?.nodesRef.current.find(_=>_.id===t);S&&(S.context=y)}),Nr.useMemo(()=>({...h,context:y,refs:b,elements:x,rootStore:o}),[h,b,x,y,o])}var Nr,w6=u(()=>{"use strict";"use client";Nr=l(D(),1);Fe();iS();Nt();As()});var qne,v6,_6=u(()=>{"use strict";Is();qne=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:p=0}=Li(e,t)||{};if(c==null)return{};let f=Nh(p),m={x:n,y:o},g=Du(r),h=Lu(g),w=await s.getDimensions(c),b=g==="y",x=b?"top":"left",y=b?"bottom":"right",S=b?"clientHeight":"clientWidth",_=i.reference[h]+i.reference[g]-m[g]-i.floating[h],R=m[g]-i.reference[g],k=a.floating[S]||i.floating[h],C=_/2-R/2,T=k/2-w[h]/2-1,I=Math.min(f[x],T),A=Math.min(f[y],T),v=I,N=k-w[h]-A,P=k/2-w[h]/2+C,O=Ph(v,P,N),M=!d.arrow&&Xo(r)!=null&&P!==O&&i.reference[h]/2-(P<v?I:A)-w[h]/2<0,L=M?P<v?P-v:P-N:0;return{[g]:m[g]+L,data:{[g]:O,centerOffset:P-O-L,...M&&{alignmentOffset:L}},reset:M}}}),v6=(e,t)=>{let{name:n,fn:o}=qne(e);return{name:n,fn:o,options:[e,t]}}});var S6,k6=u(()=>{"use strict";S6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Md,LS=u(()=>{"use strict";Md={sideX:"left",sideY:"top"}});var $b,Gb,R6,C6,E6,T6,P6,DS=u(()=>{"use strict";$b="--available-width",Gb="--available-height",R6="--anchor-width",C6="--anchor-height",E6="--transform-origin",T6="--positioner-width",P6="--positioner-height"});function L6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function A6(e,t,n){let{rects:o,placement:r}=e;return{side:L6(t,An(r),n),align:Xo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function qb(e){return Yne(e,y6)}function Yne(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:p=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:w,mounted:b,collisionAvoidance:x,shift:y,nodeId:S,adaptiveOrigin:_,lazyFlip:R=!1,externalTree:k}=e,C=x.side||"flip",T=x.align||"flip",I=x.fallbackAxisSide||"end",A=y?.crossAxis??!1,v=y?.rootBoundary,N=typeof n=="function"?n:void 0,P=ne(N),O=N?P:n,M=wt(n),L=wt(b),B=ji()==="rtl",[H,V]=Qo.useState(null);!b&&H!==null&&V(null);let W=R==="placement",G=H?An(H):null,te=H&&W?Xo(H)||"center":null,z=G||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":B?"left":"right","inline-start":B?"right":"left"}[r],$=te||s,ee=$==="center"?z:`${z}-${$}`,Z=c;typeof Z=="number"?Z={top:Z,right:Z,bottom:Z,left:Z}:Z&&(Z={top:Z.top||0,right:Z.right||0,bottom:Z.bottom||0,left:Z.left||0});let be=1,ae=r==="bottom"?be:0,ve=r==="top"?be:0,Pe=r==="right"?be:0,ue=r==="left"?be:0,xe={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:Z},re=Qo.useRef(null),Se=wt(i),fe=wt(a),q=typeof i!="function"?i:0,me=typeof a!="function"?a:0,J=[];g&&J.push(g),J.push(eS(Qe=>{let tn=A6(Qe,r,B),vn=typeof Se.current=="function"?Se.current(tn):Se.current,nn=typeof fe.current=="function"?fe.current(tn):fe.current;return{mainAxis:vn,crossAxis:nn,alignmentAxis:nn}},[q,me,B,r]));let we=T==="none"&&C!=="shift",K=!we&&(p||A||C==="shift"),ce=C==="none"?null:oS({...xe,padding:{top:Z.top+be+ae,right:Z.right+be+ue,bottom:Z.bottom+be+ve,left:Z.left+be+Pe},mainAxis:!A&&C==="flip",crossAxis:T==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),Ae=we?null:tS({...xe,rootBoundary:v,mainAxis:T!=="none",crossAxis:K,limiter:p||A?void 0:nS(Qe=>{if(!re.current)return{};let{width:tn,height:vn}=re.current.getBoundingClientRect(),nn=No(An(Qe.placement)),yr=nn==="y"?tn:vn,Mn=nn==="y"?Z.left+Z.right:Z.top+Z.bottom;return{offset:yr/2+Mn/2}})},[xe,p,A,v,Z,T]);C==="shift"||T==="shift"||$==="center"?J.push(Ae,ce):J.push(ce,Ae),J.push(rS({...xe,apply({elements:{floating:Qe},availableWidth:tn,availableHeight:vn,rects:nn}){if(!L.current)return;let yr=Qe.style;yr.setProperty(N6,`${tn}px`),yr.setProperty(M6,`${vn}px`);let Mn=nt(Qe).devicePixelRatio||1,{x:$o,y:Ke,width:Pt,height:an}=nn.reference,So=(Math.round(($o+Pt)*Mn)-Math.round($o*Mn))/Mn,ko=(Math.round((Ke+an)*Mn)-Math.round(Ke*Mn))/Mn;yr.setProperty(R6,`${So}px`),yr.setProperty(C6,`${ko}px`)}}),v6(Qe=>({element:re.current||Oe(Qe.elements.floating).createElement("div"),padding:re.current?f:0}),[f]),{name:"transformOrigin",fn(Qe){let{elements:{floating:tn},middlewareData:vn,placement:nn,platform:yr,rects:Mn,y:$o}=Qe,Ke=An(nn),Pt=Xo(nn),an=No(Ke)==="y",So=re.current,ko=typeof i=="function"?i(A6(Qe,r,B)):i,ki;if(!So&&Pt&&Math.abs(an?vn.shift?.x||0:vn.shift?.y||0)<=1)ki=Pt==="start"===(an&&yr.isRTL?.(tn)===!0)?"100%":"0%";else{let Sa=an?vn.arrow?.x||0:vn.arrow?.y||0,Al=an?So?.clientWidth||0:So?.clientHeight||0;ki=`${Sa+Al/2}px`}let _a=Ke==="top"||Ke==="left"?`calc(100% + ${ko}px)`:`${-ko}px`;return K&&an&&Math.abs(vn.shift?.y||0)>ko&&(_a=`${Mn.reference.y+Mn.reference.height/2-$o}px`),tn.style.setProperty(E6,an?`${ki} ${_a}`:`${_a} ${ki}`),{}}},S6,_),Y(()=>{!b&&w&&w.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,w]);let ze=Qo.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:U,elements:oe,x:ie,y:Q,middlewareData:de,update:Ye,placement:He,context:at,isPositioned:Tt,floatingStyles:wn}=t({rootContext:w,open:h?b:void 0,placement:ee,middleware:J,strategy:o,whileElementsMounted:h?void 0:(...Qe)=>Zu(...Qe,ze),nodeId:S,externalTree:k}),{sideX:Wo,sideY:zn}=de.adaptiveOrigin||Md,Nn=Tt?o:"fixed",ut=Qo.useMemo(()=>{let Qe;return Tt?_?Qe={position:Nn,[Wo]:ie,[zn]:Q}:Qe={...wn,position:Nn}:Qe={position:Nn,top:0,left:0},Qe[N6]="100vw",Qe[M6]="100vh",Tt||(Qe.opacity=0),Qe},[_,Nn,Wo,ie,zn,Q,wn,Tt]),Un=Qo.useRef(null);Y(()=>{if(!b)return;let Qe=M.current,tn=typeof Qe=="function"?Qe():Qe,nn=(O6(tn)?tn.current:tn)||null||null;nn!==Un.current&&(U.setPositionReference(nn),Un.current=nn)},[b,U,O,M]),Qo.useEffect(()=>{if(!b)return;let Qe=M.current;typeof Qe!="function"&&O6(Qe)&&Qe.current!==Un.current&&(U.setPositionReference(Qe.current),Un.current=Qe.current)},[b,U,O,M]),Qo.useEffect(()=>{if(h&&b&&oe.reference&&oe.floating)return Zu(oe.reference,oe.floating,Ye,ze)},[h,b,oe,Ye,ze]);let vo=An(He),qt=L6(r,vo,B),_o=Xo(He)||"center",xr=!!de.hide?.referenceHidden;Y(()=>{R&&b&&Tt&&(vo!==z||W&&_o!==$)&&V(He)},[R,W,b,Tt,He,vo,_o,z,$]);let no=Qo.useMemo(()=>({position:"absolute",top:de.arrow?.y,left:de.arrow?.x}),[de.arrow]),Si=de.arrow?.centerOffset!==0;return Qo.useMemo(()=>({positionerStyles:ut,arrowStyles:no,arrowRef:re,arrowUncentered:Si,side:qt,align:_o,physicalSide:vo,anchorHidden:xr,refs:U,context:at,isPositioned:Tt,update:Ye}),[ut,no,re,Si,qt,_o,vo,xr,U,at,Tt,Ye])}function O6(e){return e!=null&&"current"in e}var Qo,N6,M6,VS=u(()=>{"use strict";"use client";Qo=l(D(),1);Is();mn();Fe();Aa();dt();Zo();w6();Id();_6();k6();LS();DS();N6=$b,M6=Gb});function Ad(e){return e==="starting"?x4:tt}var Yb=u(()=>{"use strict";zt();Kl()});function Kb(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ye("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Ad(o),r],stateAttributesMapping:ei})}var BS=u(()=>{"use strict";"use client";Re();Xe();Yb()});function V6(e,t,n,o){let[r,i]=D6.useState(!1);Y(()=>{if(!e||!t||n==null){i(!1);return}let s=Oe(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-Kne)},[e,t,n]),xh(e&&(!t||r),o)}var D6,Kne,B6=u(()=>{"use strict";"use client";D6=l(D(),1);mn();J0();Fe();Kne=20});var H6,F6,j6=u(()=>{"use strict";"use client";H6=l(D(),1);Xe();F6=H6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ye("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var z6=u(()=>{"use strict"});var Pke,Ike,U6=u(()=>{"use strict";Re();Pke=$e.popupOpen,Ike=$e.pressed});var W6=u(()=>{"use strict"});var Mke,Ake,Oke,HS=u(()=>{"use strict";Re();Mke=$e.popupOpen,Ake=F.startingStyle,Oke=F.endingStyle});var $6=u(()=>{"use strict";HS()});var Vke,Bke,Hke,Fke,FS=u(()=>{"use strict";Re();Vke=F.open,Bke=F.closed,Hke=F.startingStyle,Fke=F.endingStyle});var jS=u(()=>{"use strict"});var zke,Uke,Wke,$ke,Gke,zS=u(()=>{"use strict";Re();zke=F.open,Uke=F.closed,Wke=F.anchorHidden,$ke=F.side,Gke=F.align});var Yke,Kke,Xke,Zke,Jke,Qke,eRe,US=u(()=>{"use strict";Re();Yke=F.open,Kke=F.closed,Xke=F.startingStyle,Zke=F.endingStyle,Jke=F.side,Qke=F.align,eRe=F.anchorHidden});var nRe,oRe,rRe,iRe,WS=u(()=>{"use strict";Re();nRe=F.open,oRe=F.closed,rRe=F.side,iRe=F.align});var Z6=u(()=>{"use strict"});var J6=u(()=>{"use strict"});var Wa=u(()=>{"use strict"});var Q6=u(()=>{"use strict";z6();U6();AS();W6();$6();FS();jS();zS();US();WS();J6();Wa()});var e8,$S,t8=u(()=>{"use strict";"use client";e8=l(D(),1);gh();Xe();$S=e8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:p,buttonRef:f}=Yo({disabled:i,focusableWhenDisabled:s,native:a});return ye("button",t,{state:{disabled:i},ref:[n,f],props:[c,p]})})});var n8=u(()=>{"use strict"});var GS=u(()=>{"use strict";t8();n8()});var o8=u(()=>{"use strict"});function Zb(){return Xb.useContext(qS)}var Xb,qS,Jb=u(()=>{"use strict";"use client";Xb=l(D(),1),qS=Xb.createContext({disabled:!1})});function i8(e,t,n,o=!0,r,i){let[s,a]=r8.useState(),d=It(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return Y(()=>{let m=e||t||c||!o?void 0:ioe(n.current,d);s!==m&&a(m)}),f}function ioe(e,t){let n=soe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function soe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var r8,s8=u(()=>{"use strict";"use client";r8=l(D(),1);Fe();Po()});var a8=u(()=>{"use strict"});var bRe,xRe,l8=u(()=>{"use strict";on();bRe=We.startingStyle,xRe=We.endingStyle});var c8=u(()=>{"use strict";a8();o8();l8()});function rc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var Qb=u(()=>{"use strict"});function XS(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function d8(e,t){let n=null;for(let o of e.keys())if(XS(o,t)){if(!o.validity.valid)return o;n??=o}return n}function p8(e){return{...nc,valid:!e,customError:e}}function KS(e){return e&&e.validationMessage?[e.validationMessage]:[]}function u8(e){let{elementRef:t,formRef:n}=Kn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:p,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Yt(),w=St(),b=Vs.useRef(null),x=ft(()=>new Map).current,y=Vs.useRef(0),S=Vs.useRef(null),_=Vs.useCallback((I,A)=>(x.set(I,A),()=>{x.delete(I)}),[x]),R=ne(()=>{let I=d8(x,t.current);return I&&x.get(I)?.controlRef.current||null}),k=ne(async(I,A=!1)=>{y.current+=1;let v=y.current;function N(z,$=a){let ee=m.current??g;if(ee==null)return;let Z=n.current.fields.get(ee);if(!Z)return;let be=rc(z,$);n.current.fields.set(ee,{...Z,validityData:be})}function P(z,$){let ee=z.valid===!1?$:[];return{value:I,state:z,error:ee[0]??"",errors:ee,initialValue:i.initialValue}}function O(z,$){let ee=z.validity.customError?z.validationMessage:"",Z=$.replace(/\r\n?/g,`
`);z.setCustomValidity(Z),S.current=[z,Z,ee]}function M(){let z=S.current;S.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function L(z,$,ee){let Z=P(z,$);N(Z,ee),o(Z)}function j(z){let $=YS.reduce((Z,be)=>(Z[be]=z.validity[be],Z),{}),ee=!1;for(let Z of YS)if(Z!=="valid"){if(Z==="valueMissing"&&$[Z])ee=!0;else if($[Z])return $}return ee&&!d.current&&($.valid=!0,$.valueMissing=!1),$}function B(){return x.size>0?d8(x,t.current):b.current}let H=B();function V(){return H=B(),H?.willValidate?j(H):p8(!1)}if(A){if(c.valid!==!1||!H)return;if(!H.validity.valueMissing){M();let z=B(),$=z?.validity.customError?KS(z):[];L(p8($.length>0),$,!1);return}for(let z of YS)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&H.validity[z])return}w.clear(),M();let W=V(),G=KS(H),te=p();if(G.length===0||te){let z=Array.from(n.current.fields.values()).reduce((Z,be)=>(be.name&&(Z[be.name]=be.getValue()),Z),{}),$=r(I,z),ee;if(typeof $=="object"&&$!==null&&"then"in $){if(W.valid===!1?L(W,G):(f==="onSubmit"||!i.state.customError)&&(W.valid=null,L(W,G)),ee=await $,v!==y.current)return;W=V()}else ee=$;G=ee?[].concat(ee).filter(Boolean):[],G.length>0?(W.valid=!1,W.customError=!0,H?.willValidate&&O(H,G.join(`
`))):G=KS(H)}L(W,G)}),C=ne((I,A=!1)=>{if(w.clear(),y.current+=1,A)return;let v=p();v&&I!==""&&s?w.start(s,()=>{k(I)}):k(I,!v)}),T=Vs.useCallback((I,A={})=>_t(h(A),c.valid===!1&&!c.disabled&&!I?{"aria-invalid":!0}:tt),[h,c.disabled,c.valid]);return Vs.useMemo(()=>({getValidationProps:T,inputRef:b,registeredInputs:x,registerInput:_,getInputControl:R,commit:k,change:C}),[T,x,_,R,k,C])}var Vs,YS,ZS=u(()=>{"use strict";"use client";Vs=l(D(),1);zt();$n();dt();Wn();Ir();Ta();Jo();Ds();Qb();YS=Object.keys(nc)});var f8=u(()=>{"use strict"});var m8=u(()=>{"use strict";f8()});var g8=u(()=>{"use strict"});var h8=u(()=>{"use strict"});var ARe,ORe,b8=u(()=>{"use strict";on();ARe=We.startingStyle,ORe=We.endingStyle});var x8=u(()=>{"use strict";h8();b8();cN();g8();lN()});function y8(e,t){let n=It(e);return Y(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var w8=u(()=>{"use strict";"use client";Fe();Po()});function ex(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Yt(),d=ne(g=>{a(g),r?.(g)}),c=y8(t,d),p=s??n;function f(g){if(i){i(g,p);return}if(!p)return;let h=foe(g.currentTarget,p);Ze(h)&&moe(h)}function m(g){let h=mt(g.nativeEvent);Qr(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:p,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function foe(e,t){let n=e.getRootNode();for(;qo(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Oe(e).getElementById(t)}function moe(e){e.focus({focusVisible:!0})}var JS=u(()=>{"use strict";"use client";Nt();mn();dt();Os();w8();Ir()});var Od,v8,_8=u(()=>{"use strict";"use client";Od=l(D(),1);rd();Ia();Xe();on();v8=Od.memo(Od.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Od.useRef(null),{transitionStatus:p,setMounted:f}=Ei(a),g=ye("span",t,{ref:[n,c],state:{selected:a,transitionStatus:p},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var S8=u(()=>{"use strict"});var k8=u(()=>{"use strict"});var JRe,QRe,R8=u(()=>{"use strict";Re();JRe=$e.popupOpen,QRe=$e.pressed});var tCe,nCe,C8=u(()=>{"use strict";on();tCe=We.startingStyle,nCe=We.endingStyle});var E8=u(()=>{"use strict";S8();AS();k8();R8();FS();jS();zS();US();WS();Z6();C8();HS();Wa()});var QS=u(()=>{"use strict"});function P8(e){let t=tx.useContext(yoe);if(t===void 0&&!e)throw new Error(rt(69));return t}var tx,yoe,I8=u(()=>{"use strict";"use client";pn();tx=l(D(),1),yoe=tx.createContext(void 0)});function nx(e){let[t,n]=N8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var N8,ek=u(()=>{"use strict";"use client";N8=l(D(),1)});function tk(e){let t=fn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ze(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Da(n)!==i||Da(o)!==s)&&(n=i,o=s),{width:n,height:o}}var M8=u(()=>{"use strict";Is();Nt()});var cf,df,nk=u(()=>{"use strict";cf="--popup-width",df="--popup-height"});function L8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=od(t,!0),p=ro(),f=ix.useRef(null),m=ne(i),g=ne(s),h=ix.useMemo(()=>woe(a,d),[a,d]);Y(()=>{if(!r){f.current=null;return}if(!t||!n)return;let w=O8(t,h);ok(t,"auto");let b=rx(t,"position","static"),x=rx(t,"transform","none"),y=rx(t,"scale","1"),S=O8(n,{[$b]:"max-content",[Gb]:"max-content"});function _(){b(),x(),S(),y()}if(m?.(),f.current===null){ox(n,"max-content");let T=tk(t);return f.current=T,ox(n,T),_(),g?.(null,T),w}ox(n,"max-content");let R=f.current,k=tk(t);f.current=k,ok(t,R),_(),g?.(R,k),ox(n,k);let C=new AbortController;return p.request(()=>{ok(t,k),c(()=>{t.style.setProperty(cf,"auto"),t.style.setProperty(df,"auto")},C.signal)}),()=>{C.abort(),p.cancel(),w()}},[o,t,n,c,p,r,m,g,h])}function woe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?tt:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function rx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function O8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(rx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:et}function ok(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(cf,n),e.style.setProperty(df,o)}function ox(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(T6,n),e.style.setProperty(P6,o)}var ix,D8=u(()=>{"use strict";"use client";ix=l(D(),1);Ci();Fe();dt();zt();nh();M8();nk();DS()});var V8,B8,sx,H8=u(()=>{"use strict";"use client";V8=l(D(),1);Id();B8=l(E(),1),sx=function(t){let{direction:n="ltr"}=t,o=V8.useMemo(()=>({direction:n}),[n]);return(0,B8.jsx)(MS.Provider,{value:o,children:t.children})}});var F8=u(()=>{"use strict";H8();Id()});var ax=u(()=>{"use strict";F8()});var j8,z8=u(()=>{"use strict";mn();Is();LS();j8={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=nt(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Md};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let y=Oe(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=An(a),h=t,w=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(w=m.height-(n+o.height));let b=g==="left"?"right":Md.sideX,x=g==="top"?"bottom":Md.sideY;return{x:h,y:w,data:{sideX:b,sideY:x}}}}});var U8,W8=u(()=>{"use strict";U8="data-activation-direction"});function Y8(e){let{store:t,side:n,children:o}=e,r=ji(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),p=t.useState("popupElement"),f=t.useState("positionerElement"),m=nx(a?i:null),g=koe(s,d),h=Dn.useRef(null),[w,b]=Dn.useState(null),[x,y]=Dn.useState(null),S=Dn.useRef(null),_=Dn.useRef(null),R=od(S,!0),k=ro(),C=Dn.useRef(null),[T,I]=Dn.useState(null),[A,v]=Dn.useState(!1);Y(()=>(t.set("adaptiveOrigin",j8),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let N=ne(()=>{S.current?.style.setProperty("animation","none"),S.current?.style.setProperty("transition","none"),_.current?.style.setProperty("display","none")}),P=ne(H=>{S.current?.style.removeProperty("animation"),S.current?.style.removeProperty("transition"),_.current?.style.removeProperty("display"),H&&I(H)}),O=ne(()=>{C.current?.abort();let H=new AbortController;C.current=H,R(()=>{b(null),I(null),h.current=null},H.signal)}),M=Dn.useRef(null);Y(()=>{(!a||!c)&&(M.current=null)},[a,c]),Y(()=>{if(a&&i&&m&&i!==m&&M.current!==i&&h.current){b(h.current),v(!0);let H=Soe(m,i);y(H),M.current=i}},[a,i,m]),Y(()=>{w!=null&&(C.current?.abort(),v(!0),k.request(()=>{G8.flushSync(()=>{v(!1)}),O()}))},[g,w,O,k]),Y(()=>{let H=S.current;if(!H)return;let V=Oe(H).createElement("div");for(let W of Array.from(H.childNodes))V.appendChild(W.cloneNode(!0));h.current=V});let L=w!=null,j;L?j=(0,Ld.jsxs)(Dn.Fragment,{children:[(0,Ld.jsx)("div",{"data-previous":!0,inert:Td(!0),ref:_,style:{...T?{[cf]:`${T.width}px`,[df]:`${T.height}px`}:null,position:"absolute"},"data-ending-style":A?void 0:""},"previous"),(0,Ld.jsx)("div",{"data-current":!0,ref:S,"data-starting-style":A?"":void 0,children:o},g)]}):j=(0,Ld.jsx)("div",{"data-current":!0,ref:S,children:o},g),Y(()=>{let H=_.current;!H||!w||H.replaceChildren(...Array.from(w.childNodes))},[w]),L8({popupElement:p,positionerElement:f,mounted:c,content:d,onMeasureLayout:N,onMeasureLayoutComplete:P,side:n,direction:r});let B={activationDirection:_oe(x),transitioning:L};return{children:j,state:B}}function _oe(e){if(e)return`${$8(e.horizontal,5,"right","left")} ${$8(e.vertical,5,"down","up")}`}function $8(e,t,n,o){return e>t?n:e<-t?o:""}function Soe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function koe(e,t){let[n,o]=Dn.useState(0),r=Dn.useRef(e),i=Dn.useRef(t),s=Dn.useRef(!1);return Y(()=>{let a=r.current,d=i.current,c=e!==a,p=t!==d;c?(o(f=>f+1),s.current=!p):s.current&&p&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Dn,G8,Ld,q8,K8=u(()=>{"use strict";"use client";Dn=l(D(),1),G8=l(wr(),1);Ob();Ci();ek();Fe();dt();mn();nh();D8();ax();z8();nk();W8();Ld=l(E(),1),q8={activationDirection:e=>e?{[U8]:e}:null}});function lx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var rk=u(()=>{"use strict"});var X8=u(()=>{"use strict"});var jCe,zCe,UCe,WCe,ik=u(()=>{"use strict";Re();jCe=F.open,zCe=F.closed,UCe=F.side,WCe=F.align});var GCe,qCe,YCe,KCe,sk=u(()=>{"use strict";Re();GCe=F.open,qCe=F.closed,YCe=F.startingStyle,KCe=F.endingStyle});var ZCe,JCe,ak=u(()=>{"use strict";on();ZCe=We.startingStyle,JCe=We.endingStyle});var lk=u(()=>{"use strict"});var ck=u(()=>{"use strict"});var e5e,t5e,n5e,o5e,r5e,i5e,dk=u(()=>{"use strict";Re();e5e=F.open,t5e=F.closed,n5e=F.startingStyle,o5e=F.endingStyle,r5e=F.side,i5e=F.align});var pk=u(()=>{"use strict"});var a5e,l5e,c5e,d5e,p5e,uk=u(()=>{"use strict";Re();a5e=F.open,l5e=F.closed,c5e=F.anchorHidden,d5e=F.side,p5e=F.align});var fk=u(()=>{"use strict"});var f5e,m5e,mk=u(()=>{"use strict";on();f5e=We.startingStyle,m5e=We.endingStyle});var h5e,b5e,a7=u(()=>{"use strict";Re();h5e=$e.popupOpen,b5e=$e.pressed});var l7=u(()=>{"use strict"});var c7=u(()=>{"use strict"});var y5e,gk=u(()=>{"use strict";Re();y5e=$e.popupOpen});var p7=u(()=>{"use strict"});var u7=u(()=>{"use strict"});var f7=u(()=>{"use strict";X8();ik();sk();QS();ak();lk();ck();dk();pk();uk();fk();mk();a7();l7();c7();Wa();gk();p7();u7()});var m7=u(()=>{"use strict"});var _5e,S5e,g7=u(()=>{"use strict";Re();_5e=$e.popupOpen,S5e=$e.pressed});var h7=u(()=>{"use strict";m7();g7();sk();pk();uk();dk();ik();lk();QS();ak();ck();fk();mk();gk();Wa()});function b7(){return cx.useContext(Aoe)??Ooe}var cx,Aoe,Ooe,x7=u(()=>{"use strict";"use client";cx=l(D(),1),Aoe=cx.createContext(void 0),Ooe={disableStyleElements:!1}});var y7=u(()=>{"use strict"});var w7,v7=u(()=>{"use strict";"use client";wd();aA();w7=Yu(function(t){return sA("dialog",t)})});var Xn={};jt(Xn,{Backdrop:()=>cA,Close:()=>uA,Description:()=>gA,Handle:()=>of,Popup:()=>SA,Portal:()=>TA,Root:()=>w7,Title:()=>NA,Trigger:()=>BA,Viewport:()=>jA,createHandle:()=>UA});var _7=u(()=>{"use strict";dA();fA();hA();kA();PA();v7();zA();MA();HA();WA()});var j5e,hk=u(()=>{"use strict";Re();j5e=$e.popupOpen});var $a=u(()=>{"use strict";_7();wS();Db();Nb();Mb();_S();hk()});var k7=u(()=>{"use strict"});var R7=u(()=>{"use strict"});var W5e,$5e,G5e,q5e,C7=u(()=>{"use strict";Re();W5e=F.open,$5e=F.closed,G5e=F.startingStyle,q5e=F.endingStyle});function ic(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var bk=u(()=>{"use strict"});var X5e,Z5e,E7=u(()=>{"use strict";Re();X5e=F.open,Z5e=F.closed});var T7=u(()=>{"use strict"});var P7=u(()=>{"use strict"});var Q5e,eEe,tEe,nEe,I7=u(()=>{"use strict";Re();Q5e=F.open,eEe=F.closed,tEe=F.startingStyle,nEe=F.endingStyle});var rEe,iEe,sEe,aEe,N7=u(()=>{"use strict";Re();rEe=F.open,iEe=F.closed,sEe=F.startingStyle,aEe=F.endingStyle});var M7=u(()=>{"use strict";P7();R7();I7();k7();C7();E7();T7();N7();hk();Db()});function px(e=!1){let t=dx.useContext(Uoe);if(!t&&!e)throw new Error(rt(86));return t}var dx,Uoe,xk=u(()=>{"use strict";"use client";pn();dx=l(D(),1),Uoe=dx.createContext(void 0)});var Ga,A7,ux,O7=u(()=>{"use strict";"use client";Ga=l(D(),1);dt();Wn();Po();Ir();A7=l(E(),1),ux=function(t){let n=It(),[o,r]=Ga.useState(n),[i,s]=Ga.useState(),[a,d]=Ga.useState([]),c=o===void 0?n:o,p=ft(()=>new Map),{messageIds:f}=Yt(),m=ne((b,x)=>{let y=p.current;x===void 0?y.delete(b):y.set(b,x),r(S=>{if(y.size===0)return S;let _;for(let R of y.values()){if(R===S)return S;_===void 0&&(_=R)}return _})}),g=ne(()=>{p.current.size===0&&r(n)}),h=Ga.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),w=Ga.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,A7.jsx)(IS.Provider,{value:w,children:t.children})}});var yk=u(()=>{"use strict";O7()});function L7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:p}=Kn(),f=fx.useRef(null),m=fx.useRef(null),g=fx.useRef(!1),h=ne(()=>{let R=m.current;if(R)return R.getValue?R.getValue():R.value});function w(R){return R.value===void 0?h():R.value}let b=ne(()=>{let R=m.current;if(r.current=!0,!R){n(c.value);return}n(w(R))});function x(){let R=m.current;!R||!R.id||p.current.fields.set(R.id,{getValue:h,name:i??R.name,controlRef:R.controlRef,validityData:rc(c,o),validate:b})}function y(R=m.current?.id){R&&p.current.fields.delete(R)}function S(R){if(g.current)return;g.current=!0;let k=w(R);d(C=>C.initialValue===k?C:{...C,initialValue:k})}Y(()=>{let R=m.current;!R||!R.id||(s(i?void 0:R.name),p.current.fields.set(R.id,{getValue:h,name:i??R.name,controlRef:R.controlRef,validityData:rc(c,o),validate:b}))},[p,h,o,i,s,b,c]),Y(()=>{let R=p.current.fields;return()=>{let k=m.current?.id;k&&R.delete(k)}},[p]);let _=ne((R,k)=>{if(!k){f.current===R&&(f.current=null,t(void 0,!0),y(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,T=f.current;T&&T!==R&&t(void 0,!0),f.current=R,m.current=k,i||s(k.name),a.current=k.id,C&&C!==k.id&&y(C),S(k),x()});return[b,_]}var fx,D7=u(()=>{"use strict";"use client";fx=l(D(),1);Fe();dt();Qb();Ds()});var hn,mx,Woe,V7,B7=u(()=>{"use strict";"use client";hn=l(D(),1);Fe();dt();lo();Jo();xk();Ds();yk();Xe();ZS();D7();mx=l(E(),1),Woe=hn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Kn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:p=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:w,actionsRef:b,style:x,...y}=t,S=px(!0)?.disabled,_=ne(d||(()=>null)),R=S||m,[k,C]=hn.useState(!1),[T,I]=hn.useState(!1),[A,v]=hn.useState(!1),[N,P]=hn.useState(!1),O=hn.useRef(void 0),M=h??T,L=w??k,j=hn.useRef(M),B=hn.useRef(void 0),[H,V]=hn.useState(),W=f??H;Y(()=>{h!==void 0&&(j.current=h)},[h]);let G=ne(q=>{h===void 0&&(q&&(j.current=!0),I(q))}),te=ne(q=>{w===void 0&&C(q)}),z=ne(()=>p==="onChange"||p==="onSubmit"&&i.current>0),$=W&&Object.hasOwn(o,W)?o[W]:null,ee=!!(Array.isArray($)?$.length:$),Z=g===!0||ee,[be,ae]=hn.useState({state:nc,error:"",errors:[],value:null,initialValue:null}),ve=!Z&&(R?null:be.state.valid),Pe=hn.useMemo(()=>({disabled:R,touched:L,dirty:M,valid:ve,filled:A,focused:N}),[R,L,M,ve,A,N]),ue=u8({setValidityData:ae,validate:_,validityData:be,validationDebounceTime:c,invalid:Z,markedDirtyRef:j,state:Pe,shouldValidateOnChange:z,validationMode:p,registeredFieldIdRef:B}),[xe,re]=L7({change:ue.change,commit:ue.commit,invalid:Z,markedDirtyRef:j,name:f,setRegisteredFieldName:V,registeredFieldIdRef:B,setValidityData:ae,validityData:be});hn.useImperativeHandle(b,()=>({validate:xe}),[xe]);let Se=hn.useMemo(()=>({invalid:Z,name:W,validityData:be,setValidityData:ae,disabled:R,setTouched:te,setDirty:G,setFilled:v,setFocused:P,focusOwnerRef:O,validationMode:p,shouldValidateOnChange:z,state:Pe,registerFieldControl:re,validation:ue}),[Z,W,be,R,te,G,v,P,p,z,Pe,re,ue]),fe=ye("div",t,{ref:n,state:Pe,props:y,stateAttributesMapping:cn});return(0,mx.jsx)(PS.Provider,{value:Se,children:fe})}),V7=hn.forwardRef(function(t,n){return(0,mx.jsx)(ux,{children:(0,mx.jsx)(Woe,{...t,ref:n})})})});var pf,H7,F7=u(()=>{"use strict";"use client";pf=l(D(),1);lo();Jo();Xe();Ir();JS();Jb();H7=pf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Mt(!1),p=Zb(),{labelId:f}=Yt(),m={...c.state,disabled:c.disabled||p.disabled},g=pf.useRef(null),h=ex({id:f??s,native:a});return ye("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:cn})})});var sc,wk,$oe,j7,z7=u(()=>{"use strict";"use client";sc=l(D(),1);Fe();lo();Ir();Jo();Ds();Xe();Po();Ia();on();rd();wk=l(E(),1),$oe={...cn,...To},j7=sc.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=It(r),{validityData:p,state:f,name:m}=Mt(!1),{setMessageIds:g}=Yt(),{errors:h}=Kn(),w=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(w)?w.length:w),x=typeof s=="string",y=!1;s===!0?y=!0:f.disabled?y=!1:x?y=!!p.state[s]:y=b||p.state.valid===!1;let{mounted:S,transitionStatus:_,setMounted:R}=Ei(y);Y(()=>{if(!(!y||!c))return g(L=>L.concat(c)),()=>{g(L=>L.filter(j=>j!==c))}},[y,c,g]);let k=sc.useRef(null),[C,T]=sc.useState(null),[I,A]=sc.useState(null),v=p.error;!x&&b?v=w:p.errors.length>1&&(v=p.errors);let N=v;Array.isArray(v)&&(N=v.length>1?(0,wk.jsx)("ul",{children:v.map(L=>(0,wk.jsx)("li",{children:L},L))}):v[0]);let P=Array.isArray(v)?JSON.stringify(v):v;y&&P!==I&&(A(P),T(N)),Eo({open:y,ref:k,onComplete(){y||R(!1)}});let O={...f,transitionStatus:_},M=ye("div",t,{ref:[n,k],state:O,props:[{id:c,children:y?N:C},d],stateAttributesMapping:$oe,enabled:S});return S?M:null})});var U7,W7,$7=u(()=>{"use strict";"use client";U7=l(D(),1);Fe();lo();Ir();Jo();Po();Xe();Jb();W7=U7.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=It(r),c=Mt(!1),p=Zb(),{setMessageIds:f}=Yt(),m={...c.state,disabled:c.disabled||p.disabled};return Y(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(w=>w!==d))}},[d,f]),ye("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:cn})})});var gx,G7,q7=u(()=>{"use strict";"use client";gx=l(D(),1);Fe();dt();$n();lo();Ub();af();Ds();Ir();lf();Jo();Xe();Pd();Ot();Lt();G7=gx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:p,autoFocus:f=!1,style:m,...g}=t,{state:h,name:w,disabled:b,setTouched:x,setDirty:y,validityData:S,setFilled:_,validationMode:R,validation:k}=Mt(),{clearErrors:C,elementRef:T,submitCountRef:I}=Kn(),A=b||d,v=w??s,N={...h,disabled:A},{labelId:P}=Yt(),O=Ua({id:i}),M=a!==void 0,L=a==null?void 0:String(a),j=ne(()=>k.inputRef.current?.value);za(k.inputRef,O,L,j,!A,s),Y(()=>{let G=L??k.inputRef.current?.value;G!==void 0&&_(G!=="")},[L,p,k.inputRef,_]),Fi(L,()=>{L!==void 0&&(C(v),y(L!==(S.initialValue??"")),k.change(L))});let B=gx.useRef(null),H=Nd(A,B),V=St();return ye("input",t,{ref:[n,B],state:N,props:[{id:O,disabled:A,name:v,ref:k.inputRef,"aria-labelledby":P,autoFocus:f,...M?{value:a}:{defaultValue:p},onChange(G){let te=G.currentTarget.value,z=ke(ge.none,G.nativeEvent);c?.(te,z),!M&&(y(te!==(S.initialValue??"")),_(te!==""),!G.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(v),k.change(te)))},onFocus(){H(!0)},onBlur(G){if(x(!0),H(!1),R==="onBlur"){let te=G.currentTarget.value;k.commit(te),M&&queueMicrotask(()=>{let z=k.inputRef.current?.value;z!==void 0&&z!==te&&z!==(S.initialValue??"")&&k.commit(z)})}},onKeyDown(G){if(G.currentTarget.tagName==="INPUT"&&G.key==="Enter"){x(!0);let te=G.currentTarget.value,z=G.currentTarget.form;if(z&&z===T.current&&!G.defaultPrevented){let $=G.currentTarget,ee=I.current;V.start(0,()=>{I.current===ee&&k.commit($.value)})}else k.commit(te)}}},g,G=>k.getValidationProps(A,G)],stateAttributesMapping:cn})})});var uf,Y7,K7,X7=u(()=>{"use strict";"use client";uf=l(D(),1);lo();Qb();rd();Y7=l(E(),1),K7=function(t){let{children:n}=t,{validityData:o,invalid:r}=Mt(!1),i=uf.useMemo(()=>rc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ei(s),d=uf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,Y7.jsx)(uf.Fragment,{children:n(d)})}});var hx,vk,Z7,J7=u(()=>{"use strict";"use client";hx=l(D(),1);lo();Jo();Xe();Jb();yk();vk=l(E(),1),Z7=hx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Mt(!1),p=c||s,f={...d,disabled:p},m=hx.useMemo(()=>({disabled:p}),[p]),g=ye("div",t,{ref:n,state:f,props:a,stateAttributesMapping:cn});return(0,vk.jsx)(ux,{children:(0,vk.jsx)(qS.Provider,{value:m,children:g})})})});var Kt={};jt(Kt,{Control:()=>G7,Description:()=>W7,Error:()=>j7,Item:()=>Z7,Label:()=>H7,Root:()=>V7,Validity:()=>K7});var Q7=u(()=>{"use strict";B7();F7();z7();$7();q7();X7();J7()});var eO=u(()=>{"use strict"});var tO=u(()=>{"use strict"});var H2e,F2e,nO=u(()=>{"use strict";on();H2e=We.startingStyle,F2e=We.endingStyle});var oO=u(()=>{"use strict"});var rO=u(()=>{"use strict"});var Mr=u(()=>{"use strict";Q7();eO();tO();nO();oO();TS();rO()});var iO=u(()=>{"use strict"});var sO=u(()=>{"use strict"});var aO=u(()=>{"use strict";iO();sO()});var lO=u(()=>{"use strict"});var cO,dO,ff,pO=u(()=>{"use strict";"use client";cO=l(D(),1);Mr();dO=l(E(),1),ff=cO.forwardRef(function(t,n){return(0,dO.jsx)(Kt.Control,{ref:n,...t})})});var uO=u(()=>{"use strict"});var bx=u(()=>{"use strict";pO();uO()});var _k,fO=u(()=>{"use strict";_k="data-composite-item-active"});function mO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:p,disabledIndices:f,modifierKeys:m=_r}=e,[g,h]=ac.useState(0),w=o!=null,b=ac.useRef(null),x=Co(b,d),y=ac.useRef([]),S=ac.useRef(!1),_=ac.useRef(null),R=s??g,k=ne((v,N=!1)=>{if(_.current=y.current[v]??null,(a??h)(v),N){let P=y.current[v];fS(b.current,P,i,n)}}),C=ne(v=>{if(v.size===0)return;if(S.current){let M=y.current,L=M.indexOf(_.current);if(L===-1){let j=M[R];!j||Ms(M,R,f)?k(ere(M,f)):_.current=j}else L!==R&&k(L);return}S.current=!0;let N=Array.from(v.keys()),P=N.find(M=>M?.hasAttribute(_k))??null,O=P?v.get(P)?.index??-1:-1;if(O!==-1)k(O);else if(Ms(N,R,f)){let M=Va(N,{disabledIndices:f});Ns(N,M)||k(M)}fS(b.current,P,i,n)});Y(()=>{if(f==null||s!=null||!S.current)return;let v=y.current;if(Ms(v,R,f)){let N=Va(v,{disabledIndices:f});Ns(v,N)||k(N)}},[f,s,R,y,k]);let T=ne((v,N,P)=>r?r(v,N,P,y):P),I=ne(v=>{let N=v.key===Pb||v.key===Ib;if(!Ed.has(v.key)||!c&&N||tre(v,m)||!b.current)return;let O=i==="rtl",M=O?Eb:Tb,L=O?Tb:Eb,j=n==="vertical"?Cb:M,B=n==="vertical"?Rb:L,H=mt(v.nativeEvent);if(H!=null&&uS(H)&&!lx(H)){let $=H.selectionStart,ee=H.selectionEnd,Z=H.value;if($==null||v.shiftKey||$!==ee||v.key!==B&&$<Z.length||v.key!==j&&$>0)return}let V=R,W=Gl(y,f),G=fd(y,f);o!=null&&(V=o({disabledIndices:f,elementsRef:y,event:v,highlightedIndex:R,loopFocus:t,maxIndex:G,minIndex:W,onLoop:T,orientation:n,rtl:O}));let te=n!=="vertical"&&v.key===M||n!=="horizontal"&&v.key===Cb,z=n!=="vertical"&&v.key===L||n!=="horizontal"&&v.key===Rb;c&&(v.key===Pb?V=W:v.key===Ib&&(V=G)),V===R&&(te||z)&&(t&&V===G&&te?(V=W,r&&(V=r(v,R,V,y))):t&&V===W&&z?(V=G,r&&(V=r(v,R,V,y))):V=Va(y.current,{startingIndex:V,decrement:z,disabledIndices:f})),V!==R&&!Ns(y.current,V)&&(p&&v.stopPropagation(),(w||N||te||z)&&v.preventDefault(),k(V,!0),queueMicrotask(()=>{y.current[V]?.focus()}))});return{props:{ref:x,onFocus(v){let N=b.current,P=mt(v.nativeEvent);!N||P==null||!uS(P)||P.setSelectionRange(0,P.value.length)},onKeyDown:I},highlightedIndex:R,onHighlightedIndexChange:k,elementsRef:y,onMapChange:C,relayKeyboardEvent:I}}function ere(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Ms(e,o,t))){if(r.hasAttribute(_k))return o;n===-1&&(n=o)}}return Math.max(n,0)}function tre(e,t){for(let n of xA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var ac,gO=u(()=>{"use strict";"use client";ac=l(D(),1);rk();dt();Ll();Fe();zt();Qu();fO();Os()});function bO(e){let{render:t,className:n,style:o,refs:r=_r,props:i=_r,state:s=tt,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:p,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:w,stopEventPropagation:b=!0,rootRef:x,disabledIndices:y,modifierKeys:S,highlightItemOnHover:_=!1,tag:R="div",...k}=e,C=ji(),{props:T,highlightedIndex:I,onHighlightedIndexChange:A,elementsRef:v,onMapChange:N,relayKeyboardEvent:P}=mO({grid:f,loopFocus:m,onLoop:g,orientation:p,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:y,modifierKeys:S}),O=ye(R,e,{state:s,ref:r,props:[T,...i,k],stateAttributesMapping:a}),M=hO.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:A,highlightItemOnHover:_,relayKeyboardEvent:P}),[I,A,_,P]);return(0,Sk.jsx)(B0.Provider,{value:M,children:(0,Sk.jsx)(ih,{elementsRef:v,onMapChange:L=>{w?.(L),N(L)},children:O})})}var hO,Sk,xO=u(()=>{"use strict";"use client";hO=l(D(),1);zt();L0();gO();H0();Xe();Id();Sk=l(E(),1)});var yO=u(()=>{"use strict"});var wO=u(()=>{"use strict";yO()});var vO=u(()=>{"use strict"});var _O=u(()=>{"use strict";vO()});var SO=u(()=>{"use strict"});var kO=u(()=>{"use strict"});var mTe,gTe,hTe,bTe,RO=u(()=>{"use strict";Re();mTe=F.open,gTe=F.closed,hTe=F.startingStyle,bTe=F.endingStyle});var CO=u(()=>{"use strict"});var yTe,wTe,EO=u(()=>{"use strict";Re();yTe=$e.popupOpen,wTe=$e.pressed});var _Te,STe,kTe,RTe,CTe,TO=u(()=>{"use strict";Re();_Te=F.open,STe=F.closed,kTe=F.anchorHidden,RTe=F.side,CTe=F.align});var TTe,PTe,ITe,NTe,PO=u(()=>{"use strict";Re();TTe=F.open,PTe=F.closed,ITe=F.startingStyle,NTe=F.endingStyle});var ATe,OTe,LTe,DTe,VTe,BTe,HTe,IO=u(()=>{"use strict";Re();ATe=F.open,OTe=F.closed,LTe=F.startingStyle,DTe=F.endingStyle,VTe=F.anchorHidden,BTe=F.side,HTe=F.align});var jTe,zTe,UTe,WTe,NO=u(()=>{"use strict";Re();jTe=F.open,zTe=F.closed,UTe=F.side,WTe=F.align});var MO=u(()=>{"use strict"});var GTe,AO=u(()=>{"use strict";Re();GTe=$e.popupOpen});var OO=u(()=>{"use strict";CO();RO();EO();SO();TO();PO();kO();IO();NO();MO();AO()});var LO=u(()=>{"use strict"});var DO=u(()=>{"use strict"});var VO=u(()=>{"use strict"});var BO=u(()=>{"use strict"});var HO=u(()=>{"use strict"});var FO=u(()=>{"use strict"});var jO=u(()=>{"use strict"});var zO=u(()=>{"use strict"});var UO=u(()=>{"use strict";LO();DO();VO();BO();HO();FO();jO();zO()});var WO=u(()=>{"use strict"});var $O=u(()=>{"use strict"});var GO=u(()=>{"use strict"});var qO=u(()=>{"use strict";WO();$O();GO();Wa()});var YO=u(()=>{"use strict"});var ZTe,JTe,KO=u(()=>{"use strict";Re();ZTe=$e.popupOpen,JTe=$e.pressed});var XO=u(()=>{"use strict"});var ePe,tPe,nPe,oPe,rPe,ZO=u(()=>{"use strict";Re();ePe=F.open,tPe=F.closed,nPe=F.anchorHidden,oPe=F.side,rPe=F.align});var JO=u(()=>{"use strict"});var sPe,aPe,lPe,cPe,dPe,pPe,QO=u(()=>{"use strict";Re();sPe=F.open,aPe=F.closed,lPe=F.startingStyle,cPe=F.endingStyle,dPe=F.side,pPe=F.align});var fPe,mPe,gPe,hPe,e9=u(()=>{"use strict";Re();fPe=F.open,mPe=F.closed,gPe=F.side,hPe=F.align});var xPe,yPe,wPe,vPe,t9=u(()=>{"use strict";Re();xPe=F.open,yPe=F.closed,wPe=F.startingStyle,vPe=F.endingStyle});var n9=u(()=>{"use strict"});var o9=u(()=>{"use strict"});var r9=u(()=>{"use strict";YO();KO();XO();ZO();JO();QO();e9();t9();n9();o9()});var xx,i9,s9,a9,l9=u(()=>{"use strict";"use client";xx=l(D(),1),i9=l(wr(),1);Fh();s9=l(E(),1),a9=xx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:p}=Hh({container:r,ref:n,componentProps:t,elementProps:d});return!p&&!c?null:(0,s9.jsxs)(xx.Fragment,{children:[p,c&&i9.createPortal(o,c)]})})});var c9=u(()=>{"use strict"});var CPe,d9=u(()=>{"use strict";Re();CPe=$e.popupOpen});var p9=u(()=>{"use strict"});var TPe,PPe,IPe,NPe,MPe,u9=u(()=>{"use strict";Re();TPe=F.open,PPe=F.closed,IPe=F.anchorHidden,NPe=F.side,MPe=F.align});var OPe,LPe,DPe,VPe,BPe,HPe,f9=u(()=>{"use strict";Re();OPe=F.open,LPe=F.closed,DPe=F.startingStyle,VPe=F.endingStyle,BPe=F.side,HPe=F.align});var jPe,zPe,UPe,WPe,m9=u(()=>{"use strict";Re();jPe=F.open,zPe=F.closed,UPe=F.side,WPe=F.align});var GPe,qPe,YPe,KPe,g9=u(()=>{"use strict";Re();GPe=F.open,qPe=F.closed,YPe=F.startingStyle,KPe=F.endingStyle});var h9=u(()=>{"use strict"});var b9=u(()=>{"use strict"});var x9=u(()=>{"use strict";c9();d9();p9();u9();f9();m9();g9();h9();b9()});var y9=u(()=>{"use strict"});var w9=u(()=>{"use strict"});var v9=u(()=>{"use strict"});var _9=u(()=>{"use strict"});var S9=u(()=>{"use strict"});var k9=u(()=>{"use strict"});var R9=u(()=>{"use strict";w9();y9();v9();_9();S9();k9()});var C9=u(()=>{"use strict"});var kk,E9,T9=u(()=>{"use strict";"use client";kk=l(D(),1),E9=kk.createContext(void 0)});var P9=u(()=>{"use strict"});var eIe,tIe,I9=u(()=>{"use strict";on();eIe=We.startingStyle,tIe=We.endingStyle});var N9=u(()=>{"use strict";P9();C9();I9()});var oi,Rk,eie,Ck,M9=u(()=>{"use strict";"use client";oi=l(D(),1);oh();Fe();Ll();dt();Po();Os();Qu();xO();lo();af();Jo();ZS();xk();Ds();Ir();Pd();T9();Rk=l(E(),1),eie=[pS],Ck=oi.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:p,form:f,name:m,inputRef:g,id:h,style:w,...b}=t,{setTouched:x,setFocused:y,validationMode:S,name:_,disabled:R,state:k,validation:C,setDirty:T,setFilled:I,validityData:A}=Mt(),{labelId:v}=Yt(),{clearErrors:N,elementRef:P}=Kn(),O=px(!0),M=R||i,L=_??m,j=It(h),[B,H]=Bl({controlled:c,default:p,name:"RadioGroup",state:"value"}),[V,W]=oi.useState(!1),G=ne((fe,q)=>{d?.(fe,q),!q.isCanceled&&H(fe)}),te=C.getInputControl,z=oi.useMemo(()=>({get current(){return te()}}),[te]),$=oi.useRef(null),ee=oi.useRef(null),Z=Co($,g),be=oi.useRef(Z),ae=ne(fe=>{$.current===fe&&be.current===Z||(be.current=Z,Z?.(fe))});Y(()=>{ae($.current)},[Z,ae]);let ve=ne(fe=>{if(fe){if(!fe.disabled){ee.current||(ee.current=fe);let q=$.current;(fe.checked||q==null||q.disabled)&&ae(fe)}return()=>{ee.current===fe&&(ee.current=null),$.current===fe&&ae(null)}}}),Pe=ne(()=>{let fe=P.current;if(!fe)return B??null;for(let q of C.registeredInputs.keys())if(q.checked&&XS(q,fe))return B??null;return null});za(z,j,B??null,Pe,!M,m),Fi(B,()=>{N(L),T(B!==A.initialValue),I(B!=null),C.change(B);let fe=ee.current;B==null&&fe&&!fe.disabled&&ae(fe)});let ue=v??O?.legendId,xe={...k,disabled:M??!1,required:a??!1,readOnly:s??!1},re=oi.useMemo(()=>({checkedValue:B,disabled:M,form:f,validation:C,name:L,readOnly:s,registerInputRef:ve,required:a,setCheckedValue:G,setTouched:W,touched:V}),[B,M,f,C,L,s,ve,a,G,W,V]),Se={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":M||void 0,"aria-readonly":s||void 0,"aria-labelledby":ue,onBlur(fe){_e(fe.currentTarget,fe.relatedTarget)||(W(!1),x(!0),y(!1),S==="onBlur"&&C.commit(B))},onKeyDownCapture(fe){fe.key.startsWith("Arrow")&&W(!0)}};return(0,Rk.jsx)(E9.Provider,{value:re,children:(0,Rk.jsx)(bO,{render:o,className:r,style:w,state:xe,props:[Se,b,fe=>C.getValidationProps(M??!1,fe)],refs:[n],stateAttributesMapping:cn,enableHomeAndEndKeys:!1,modifierKeys:eie})})})});var A9=u(()=>{"use strict"});var Ek=u(()=>{"use strict";M9();A9()});var O9,yx,mf,Tk=u(()=>{"use strict";O9=l(E(),1),yx="base-ui-disable-scrollbar",mf={className:yx,getElement(e){return(0,O9.jsx)("style",{nonce:e,href:yx,precedence:"base-ui:low",children:`.${yx}{scrollbar-width:none}.${yx}::-webkit-scrollbar{display:none}`})}}});var L9=u(()=>{"use strict"});var D9=u(()=>{"use strict"});var V9=u(()=>{"use strict"});function Dd(e,t){return Math.max(0,e-t)}function Vd(e,t){if(t<=0)return 0;let n=ic(e,0,t),o=n,r=t-n,i=o<=er,s=r<=er;return i&&s?o<=r?0:t:i?0:s?t:n}var er,wx=u(()=>{"use strict";bk();er=1});var B9=u(()=>{"use strict"});var H9=u(()=>{"use strict"});var F9=u(()=>{"use strict"});var j9=u(()=>{"use strict"});var z9=u(()=>{"use strict"});var U9=u(()=>{"use strict"});var W9=u(()=>{"use strict";F9();D9();L9();B9();j9();H9();V9();z9();U9()});function At(){let e=Bd.useContext(Pk);if(e===void 0)throw new Error(rt(60));return e}function vx(){let e=Bd.useContext(Ik);if(e===void 0)throw new Error(rt(61));return e}var Bd,Pk,Ik,co=u(()=>{"use strict";"use client";pn();Bd=l(D(),1),Pk=Bd.createContext(void 0),Ik=Bd.createContext(void 0)});var $9,G9=u(()=>{"use strict";sf();Bb();$9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:ja(t,o)!==""},hasNullItemLabel:(e,t)=>t?l6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Ls(t,r,n)):Ls(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function q9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:p,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:w,inputRef:b,onOpenChangeComplete:x,items:y,multiple:S=!1,itemToStringLabel:_,itemToStringValue:R,isItemEqualToValue:k=kS,highlightItemOnHover:C=!0,children:T}=e,{clearErrors:I}=Kn(),{setDirty:A,setTouched:v,setFocused:N,validityData:P,setFilled:O,name:M,disabled:L,validation:j,validationMode:B}=Mt(),H=Ua({id:t}),V=L||f,W=M??d,[G,te]=Bl({controlled:n,default:S?o??_r:o,name:"Select",state:"value"}),[z,$]=Bl({controlled:i,default:s,name:"Select",state:"open"}),ee=Vt.useRef([]),Z=Vt.useRef([]),be=Vt.useRef(null),ae=Vt.useRef(null),ve=Vt.useRef(0),Pe=Vt.useRef(null),ue=Vt.useRef([]),xe=Vt.useRef(!1),re=Vt.useRef(null),Se=Vt.useRef(null),fe=Vt.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),q=Vt.useRef(!1),me=Vt.useRef(G),{openMethod:J,triggerProps:we}=DA(z),K=ft(()=>new Tr({id:H,labelId:void 0,modal:h,multiple:S,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:_,itemToStringValue:R,isItemEqualToValue:k,value:G,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:tt,triggerProps:tt,itemRoot:{props:tt,multiple:S,disabled:V,readOnly:m,isItemEqualToValue:k},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:et,setOpen:et,handleScrollArrowVisibility:et,onOpenChangeComplete:et,listRef:ee,popupRef:be,scrollHandlerRef:ae,scrollArrowsMountedCountRef:ve,valueRef:Pe,valuesRef:ue,labelsRef:Z,typingRef:xe,selectionRef:fe,firstItemTextRef:re,selectedItemTextRef:Se,alignItemWithTriggerActiveRef:q,initialValueRef:me},$9)).current,[ce,Ae]=Vt.useState(!1),{mounted:ze,transitionStatus:U,forceUnmount:oe}=zh({open:z,ref:be,preventUnmountOnClose:ce,setPreventUnmountOnClose:Ae,onUnmount(){K.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),ie=K.useState("activeIndex"),Q=K.useState("selectedIndex"),de=K.useState("triggerElement"),Ye=K.useState("positionerElement"),He=nx(J),at=J??He,Tt=Vt.useMemo(()=>S?"":ja(G,R),[S,G,R]),wn=Vt.useMemo(()=>S&&Array.isArray(G)?G.map(Ke=>ja(Ke,R)):ja(G,R),[S,G,R]),Wo=wt(de),zn=ne(()=>wn);za(Wo,H,G,zn,!V,d);let Nn=S?Array.isArray(G)&&G.length>0:G!=null&&Tt!=="";Y(()=>{O(Nn)},[Nn,O]),Y(function(){let Pt=RS(ue.current,G,k,S);Pt===null&&(Se.current=null),!z&&K.set("selectedIndex",Pt)},[S,z,G,k,K]),Fi(G,()=>{I(W),A(t6(G,P.initialValue,k)),j.change(G)});let ut=ne((Ke,Pt)=>{let an=Pt,So=E_(an);a?.(Ke,an),!Pt.isCanceled&&(Ke||Ae(So()),$(Ke),!Ke&&(Pt.reason===ge.focusOut||Pt.reason===ge.outsidePress)&&(v(!0),N(!1),B==="onBlur"&&j.commit(G)))});Vt.useImperativeHandle(w,()=>({unmount:oe,close:()=>{K.state.open&&ut(!1,ke(ge.imperativeAction))}}),[oe,ut,K]);let Un=ne((Ke,Pt)=>{r?.(Ke,Pt),!Pt.isCanceled&&te(Ke)}),vo=ne(Ke=>{let Pt=Dd(Ke.scrollHeight,Ke.clientHeight),an=Vd(Ke.scrollTop,Pt),So=an>0,ko=an<Pt;K.set("scrollUpArrowVisible",So),K.set("scrollDownArrowVisible",ko)}),qt=H_({open:z,onOpenChange:ut,elements:{reference:de,floating:Ye}}),_o=$u(qt,{enabled:!V,event:"mousedown"}),xr=Jl(qt),no=q_(qt,{enabled:!V,listRef:ee,activeIndex:ie,selectedIndex:Q,disabledIndices:_r,onNavigate(Ke){Ke===null&&!z||K.set("activeIndex",Ke)},focusItemOnHover:C}),Si=Y_(qt,{enabled:!V&&(z||!m&&!S),listRef:Z,activeIndex:ie,selectedIndex:Q,disabledIndices:Ke=>lx(ee.current[Ke]),onMatch(Ke){z?K.set("activeIndex",Ke):Un(ue.current[Ke],ke(ge.none))},onTyping(Ke){xe.current=Ke}}),Qe=Vt.useMemo(()=>_t(Si.reference,no.reference,xr.reference,_o.reference,we),[_o.reference,Si.reference,no.reference,xr.reference,we]),tn=Vt.useMemo(()=>_t(xd,Si.floating,no.floating,xr.floating),[Si.floating,no.floating,xr.floating]),vn=no.item??tt,nn=Vt.useMemo(()=>({props:vn,multiple:S,disabled:V,readOnly:m,isItemEqualToValue:k}),[vn,S,V,m,k]);K.useContextCallback("setValue",Un),K.useContextCallback("setOpen",ut),K.useContextCallback("handleScrollArrowVisibility",vo),K.useContextCallback("onOpenChangeComplete",x),ZA(()=>{K.update({popupProps:tn,triggerProps:Qe,itemRoot:nn})}),K.useSyncedValues({id:H,modal:h,multiple:S,disabled:V,readOnly:m,required:g,highlightItemOnHover:C,value:G,open:z,mounted:ze,transitionStatus:U,popupProps:tn,triggerProps:Qe,itemRoot:nn,items:y,itemToStringLabel:_,itemToStringValue:R,isItemEqualToValue:k,openMethod:at});let yr=Co(b,j.inputRef),Mn=S?void 0:W,$o=Vt.useMemo(()=>!S||!Array.isArray(G)||!W?null:G.map(Ke=>{let Pt=ja(Ke,R);return(0,Hd.jsx)("input",{type:"hidden",form:c,name:W,value:Pt,disabled:V},Pt)}),[S,G,c,W,R,V]);return(0,Hd.jsxs)(Pk.Provider,{value:K,children:[(0,Hd.jsx)(Ik.Provider,{value:qt,children:T}),(0,Hd.jsx)("input",{...j.getValidationProps(V,{onFocus(){K.state.triggerElement?.focus({focusVisible:!0})},onChange(Ke){if(Ke.nativeEvent.defaultPrevented||V||m)return;let Pt=Ke.currentTarget.value,an=ke(ge.none,Ke.nativeEvent);function So(){if(S)return;let ko=Pt.toLowerCase(),ki=ue.current.findIndex(Sa=>ja(Sa,R).toLowerCase()===ko||CS(Sa,_).toLowerCase()===ko);ki===-1&&(ki=ue.current.findIndex((Sa,Al)=>{let Wg=Z.current[Al];return Wg!=null&&Wg.toLowerCase()===ko}));let _a=ue.current[ki];_a!=null&&Un(_a,an)}K.set("forceMount",!0),queueMicrotask(So)}}),id:H&&Mn==null?`${H}-hidden-input`:void 0,form:c,name:Mn,autoComplete:p,value:Tt,disabled:V,required:g&&!(S&&Nn),readOnly:m,ref:yr,style:W?Rh:pd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),$o]})}var Vt,Hd,Y9=u(()=>{"use strict";"use client";Vt=l(D(),1);Ch();Ll();Wn();JA();ek();rk();oh();Fe();dt();Aa();vd();zt();Zo();co();lo();af();lf();k_();G9();Ot();Lt();T_();Ds();Bb();sf();Pd();yS();wx();Pr();Ta();id();Hd=l(E(),1)});var K9,X9,Z9=u(()=>{"use strict";"use client";K9=l(D(),1);Xe();lo();Jo();JS();OS();co();X9=K9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Mt(),c=At(),p=c.useState("triggerElement"),f=c.useState("id"),m=b6(f),g=ex({id:m,fallbackControlId:p?.id??f,setLabelId(h){let w=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",w)}});return ye("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:cn})})});var xNe,yNe,J9,Nk=u(()=>{"use strict";Re();xNe=$e.popupOpen,yNe=$e.pressed,J9="data-popup-side"});var Fd,pie,uie,eL,tL=u(()=>{"use strict";"use client";Fd=l(D(),1);mn();$n();Aa();co();lo();Ub();Ir();Re();Jo();Xe();h6();Os();Ta();Cu();Ot();Lt();lf();OS();Nk();pie=400,uie={...UN,...cn,popupSide:e=>e?{[J9]:e}:null,value:()=>null},eL=Fd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:p,validationMode:f,validation:m,state:g,disabled:h}=Mt(),{labelId:w}=Yt(),b=At(),x=b.useState("readOnly"),y=b.useState("required"),S=b.useState("disabled"),_=h||S||s,R=b.useState("open"),k=b.useState("mounted"),C=b.useState("value"),T=b.useState("triggerProps"),I=b.useState("positionerElement"),A=b.useState("listElement"),v=b.useState("popupSide"),N=b.useState("id"),P=b.useState("labelId"),O=b.useState("hasSelectedValue"),M=k&&I?v:null,L=i??N,j=x6(w,P);Ua({id:i});let B=wt(I),H=Fd.useRef(null),V=Nd(_,H),{getButtonProps:W,buttonRef:G}=Yo({disabled:_,native:a}),te=b.useStateSetter("triggerElement"),z=St(),$=St(),ee=St();Fd.useEffect(()=>{if(R)return ee.start(pie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{ee.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},$.clear()},[R,b,$,ee]);let Z=_t(T,{id:L,role:"combobox","aria-expanded":R,"aria-haspopup":"listbox","aria-controls":R?A?.id??Wl(I)?.id:void 0,"aria-labelledby":j,"aria-readonly":x||void 0,"aria-required":y||void 0,tabIndex:_?-1:0,onFocus(ve){V(!0),R&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,ke(ge.none,ve.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ve){_e(I,ve.relatedTarget)||(p(!0),V(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ve){if(R)return;let Pe=Oe(ve.currentTarget);function ue(xe){if(!H.current)return;let re=xe.target;_e(H.current,re)||_e(B.current,re)||g6(xe,H.current)||b.context.setOpen(!1,ke(ge.cancelOpen,xe))}$.start(0,()=>{Pe.addEventListener("mouseup",ue,{once:!0})})}},c,W),be=m.getValidationProps(_,Z);be.role="combobox";let ae={...g,open:R,disabled:_,value:C,readOnly:x,popupSide:M,placeholder:!O};return ye("button",t,{ref:[n,H,G,te],state:ae,stateAttributesMapping:uie,props:be})})});var nL,fie,oL,rL=u(()=>{"use strict";"use client";nL=l(D(),1);Xe();co();Bb();fie={value:()=>null},oL=nL.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=At(),p=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,w=c.useState("hasNullItemLabel",h),b={value:p,placeholder:!g},x=null;return typeof i=="function"?x=i(p):i!=null?x=i:h&&!w?x=s:Array.isArray(p)?x=c6(p,f,m):x=ES(p,f,m),ye("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:fie})})});var iL,sL,aL=u(()=>{"use strict";"use client";iL=l(D(),1);Xe();co();Re();sL=iL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:At().useState("open")};return ye("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:cd})})});var lL,cL,dL,pL=u(()=>{"use strict";"use client";lL=l(D(),1);Zo();co();cL=l(E(),1),dL=lL.forwardRef(function(t,n){let o=At(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,cL.jsx)(ju,{ref:n,...t}):null})});var uL,mie,fL,mL=u(()=>{"use strict";"use client";uL=l(D(),1);co();Re();on();Xe();mie={...ei,...To},fL=uL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=At(),d=a.useState("open"),c=a.useState("mounted"),p=a.useState("transitionStatus");return ye("div",t,{state:{open:d,transitionStatus:p},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:mie})})});function qa(){let e=_x.useContext(Mk);if(!e)throw new Error(rt(59));return e}var _x,Mk,jd=u(()=>{"use strict";"use client";pn();_x=l(D(),1),Mk=_x.createContext(void 0)});function zd(e,t){e&&Object.assign(e.style,t)}var Sx,kx=u(()=>{"use strict";Sx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Ar,gf,gie,gL,hL=u(()=>{"use strict";"use client";Ar=l(D(),1);Ob();Fe();dt();co();L0();VS();jd();bS();Kl();kx();Ot();Lt();sf();BS();B6();gf=l(E(),1),gie={position:"fixed"},gL=Ar.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:p,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:w,alignItemWithTrigger:b=!0,collisionAvoidance:x=y4,style:y,...S}=t,_=At(),R=vx(),k=_.useState("open"),C=_.useState("mounted"),T=_.useState("modal"),I=_.useState("value"),A=_.useState("openMethod"),v=_.useState("positionerElement"),N=_.useState("triggerElement"),P=_.useState("isItemEqualToValue"),O=_.useState("transitionStatus"),M=Ar.useRef(null),L=Ar.useRef(null),[j,B]=Ar.useState(b),H=C&&j&&A!=="touch";!C&&j!==b&&B(b),Ar.useImperativeHandle(_.context.alignItemWithTriggerActiveRef,()=>H),V6((H||T)&&k,A==="touch",v,N);let V=qb({anchor:o,floatingRootContext:R,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:p,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:w??H,collisionAvoidance:x,keepMounted:!0}),W=H?"none":V.side,G=H?gie:V.positionerStyles,te={open:k,side:W,align:V.align,anchorHidden:V.anchorHidden};Y(()=>{_.set("popupSide",V.side)},[_,V.side]);let z=_.useStateSetter("positionerElement"),$=Kb(t,te,{styles:G,transitionStatus:O,props:S,refs:[n,z],hidden:!C,inert:!k}),ee=Ar.useRef(0),Z=ne(ae=>{if(_.context.valuesRef.current.length===0)return;let ve=ee.current;ee.current=ae.size;let Pe=ke(ge.none);if(ve!==0&&!_.state.multiple&&I!==null&&rf(_.context.valuesRef.current,I,P)===-1){let xe=_.context.initialValueRef.current,Se=xe!=null&&rf(_.context.valuesRef.current,xe,P)!==-1?xe:null;_.context.setValue(Se,Pe),Se===null&&(_.set("selectedIndex",null),_.context.selectedItemTextRef.current=null)}if(ve!==0&&_.state.multiple&&Array.isArray(I)){let ue=I.filter(xe=>rf(_.context.valuesRef.current,xe,P)!==-1);ue.length!==I.length&&(_.context.setValue(ue,Pe),ue.length===0&&(_.set("selectedIndex",null),_.context.selectedItemTextRef.current=null))}if(k&&H){_.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let ue={height:""};zd(v,ue),zd(_.context.popupRef.current,ue)}}),be=Ar.useMemo(()=>({...V,side:W,alignItemWithTriggerActive:H,setControlledAlignItemWithTrigger:B,scrollUpArrowRef:M,scrollDownArrowRef:L}),[V,W,H,B]);return(0,gf.jsx)(ih,{elementsRef:_.context.listRef,labelsRef:_.context.labelsRef,onMapChange:Z,children:(0,gf.jsxs)(Mk.Provider,{value:be,children:[C&&T&&(0,gf.jsx)(Lb,{inert:Td(!k),cutout:N}),$]})})})});var Ak,Ok=u(()=>{"use strict";Ak="--transform-origin"});function xL(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Rx(e){return Dd(e.scrollHeight,e.clientHeight)}function yL(e){return Xu.getScale(e)}function hf(e,t,n){return e/n[t]}function Cx(e,t){return Ps({x:hf(e.x,"x",t),y:hf(e.y,"y",t),width:hf(e.width,"x",t),height:hf(e.height,"y",t)})}function bie(e){let{style:t}=e,n={};for(let[o,r]of wL)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of wL){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Or,Ex,hie,vL,wL,_L=u(()=>{"use strict";"use client";Or=l(D(),1);Is();Mi();kr();dt();mn();Fe();Ci();bk();Zo();co();Re();jd();Tk();on();Ia();Xe();kx();Ot();Lt();I8();Qu();Yb();wx();x7();Id();Ok();Ex=l(E(),1),hie={...ei,...To},vL=Or.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=At(),c=d.useState("multiple"),p=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=vx(),{side:g,align:h,alignItemWithTriggerActive:w,isPositioned:b,setControlledAlignItemWithTrigger:x}=qa(),y=P8(!0)!=null,S=ji(),{nonce:_,disableStyleElements:R}=b7(),k=d.useState("id"),C=d.useState("open"),T=d.useState("openMethod"),I=d.useState("mounted"),A=d.useState("popupProps"),v=d.useState("transitionStatus"),N=d.useState("triggerElement"),P=d.useState("positionerElement"),O=d.useState("listElement"),M=Or.useRef(!1),L=Or.useRef(!1),j=Or.useRef({}),B=ro(),H=ne(te=>{if(!P||!d.context.popupRef.current||!L.current)return;let z=P.style.top==="0px",$=P.style.bottom==="0px";if(M.current||!w||!z&&!$){d.context.handleScrollArrowVisibility(te);return}let ee=yL(P),Z=hf(P.getBoundingClientRect().height,"y",ee),be=Oe(P),ae=nt(P),ve=ae.getComputedStyle(P),Pe=parseFloat(ve.marginTop),ue=parseFloat(ve.marginBottom),xe=xL(ae.getComputedStyle(d.context.popupRef.current)),re=Math.min(be.documentElement.clientHeight-Pe-ue,xe),Se=te.scrollTop,fe=Rx(te),q=null,me=ce=>{P.style.height=`${ce}px`},J=z?fe-Se:Se,we=Math.min(Z+J,re);if(J<=er){let ce=ic(J,0,re-Z);ce>0&&me(Z+ce),te.scrollTop=z?fe:0,re-(Z+ce)<=er&&(M.current=!0),d.context.handleScrollArrowVisibility(te);return}if(re-we>er)q=z?1/0:0;else if($&&Se<fe){let ce=Z+J-re;q=Se-(J-ce)}let K=Math.ceil(we);if(K!==0&&me(K),q!=null){let ce=ic(q,0,Rx(te));Math.abs(te.scrollTop-ce)>er&&(te.scrollTop=ce)}K>=re-er&&(M.current=!0),d.context.handleScrollArrowVisibility(te)});Or.useImperativeHandle(d.context.scrollHandlerRef,()=>H,[H]),Eo({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let V={open:C,transitionStatus:v,side:g,align:h};Y(()=>{!P||!d.context.popupRef.current||Object.keys(j.current).length||(j.current={top:P.style.top||"0",left:P.style.left||"0",right:P.style.right,height:P.style.height,bottom:P.style.bottom,minHeight:P.style.minHeight,maxHeight:P.style.maxHeight,marginTop:P.style.marginTop,marginBottom:P.style.marginBottom})},[d,P]),Y(()=>{C||w||(L.current=!1,M.current=!1,zd(P,j.current))},[C,w,P]),Y(()=>{let te=d.context.popupRef.current;if(!C||!N||!P||!te||w&&!b||d.state.transitionStatus==="ending")return;if(L.current=!0,te.style.removeProperty(Ak),!w){B.request(()=>d.context.handleScrollArrowVisibility(O||te));return}let z=bie(te);try{let $=d.context.selectedItemTextRef.current;$?.isConnected||($=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let ee=d.context.valueRef.current,Z=nt(P),be=Z.getComputedStyle(P),ae=Z.getComputedStyle(te),ve=Oe(N),Pe=yL(N),ue=Cx(N.getBoundingClientRect(),Pe),xe=Cx(P.getBoundingClientRect(),Pe),re=ue.height,Se=O||te,fe=Se.scrollHeight,q=parseFloat(ae.borderBottomWidth),me=parseFloat(be.marginTop)||10,J=parseFloat(be.marginBottom)||10,we=parseFloat(be.minHeight)||100,K=xL(ae),ce=5,Ae=5,ze=20,U=ve.documentElement.clientHeight-me-J,oe=ve.documentElement.clientWidth,ie=U-ue.bottom+re,Q,de=S==="rtl"?ue.right-xe.width:ue.left,Ye=0;if($&&ee){let qt=Cx(ee.getBoundingClientRect(),Pe);Q=Cx($.getBoundingClientRect(),Pe),de=xe.left+(S==="rtl"?qt.right-Q.right:qt.left-Q.left);let _o=qt.top-ue.top+qt.height/2;Ye=Q.top-xe.top+Q.height/2-_o}let He=ie+Ye+J+q,at=Math.min(U,He),Tt=U-me-J,wn=He-at,Wo=oe-Ae;P.style.left=`${ic(de,ce,Wo-xe.width)}px`,P.style.height=`${at}px`,P.style.maxHeight="none",P.style.marginTop=`${me}px`,P.style.marginBottom=`${J}px`,te.style.height="100%";let zn=Rx(Se),Nn=wn>=zn-er;Nn&&(at=Math.min(U,xe.height)-(wn-zn));let ut=ue.top<ze||ue.bottom>U-ze||Math.ceil(at)+er<Math.min(fe,we),Un=(Z.visualViewport?.scale??1)!==1&&vt.engine.webkit;if(ut||Un){zd(P,j.current),x(!1);return}let vo=Math.max(we,at);if(Nn){let qt=Math.max(0,U-He);P.style.top=xe.height>=Tt?"0":`${qt}px`,P.style.height=`${at}px`,Se.scrollTop=Rx(Se)}else P.style.bottom="0",Se.scrollTop=wn;if(Q){let qt=xe.top,_o=xe.height,xr=Q.top+Q.height/2,no=ic(_o>0?(xr-qt)/_o*100:50,0,100);te.style.setProperty(Ak,`50% ${no}%`)}(vo===U||at>=K)&&(M.current=!0),d.context.handleScrollArrowVisibility(Se),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,P,N,w,x,B,O,f,S,b]),Or.useEffect(()=>{if(!w||!P||!C)return;let te=nt(P);function z($){d.context.setOpen(!1,ke(ge.windowResize,$))}return De(te,"resize",z)},[d,w,P,C]);let W={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":p||void 0,id:`${k}-list`},onKeyDown(te){y&&Ed.has(te.key)&&te.stopPropagation()},onScroll(te){O||H(te.currentTarget)},...w&&{style:O?{height:"100%"}:Sx},className:!O&&w?mf.className:void 0},G=ye("div",t,{ref:[n,d.context.popupRef],state:V,stateAttributesMapping:hie,props:[A,W,Ad(v),a]});return(0,Ex.jsxs)(Or.Fragment,{children:[!R&&mf.getElement(_),(0,Ex.jsx)(Uu,{context:m,modal:!1,disabled:!I,openInteractionType:T,returnFocus:s,restoreFocus:!0,children:G})]})});wL=[["transform","none"],["scale","1"],["translate","0 0"]]});var SL,kL,RL=u(()=>{"use strict";"use client";SL=l(D(),1);co();jd();Xe();Tk();kx();kL=SL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=At(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:p}=qa(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...p&&{style:Sx},className:f&&m!=="touch"?mf.className:void 0},w=a.useStateSetter("listElement");return ye("div",t,{ref:[n,w],props:[h,s]})})});function Px(){let e=Tx.useContext(Lk);if(!e)throw new Error(rt(57));return e}var Tx,Lk,Ix=u(()=>{"use strict";"use client";pn();Tx=l(D(),1),Lk=Tx.createContext(void 0)});var ri,CL,EL,TL=u(()=>{"use strict";"use client";ri=l(D(),1);Fe();co();aN();Xe();Ix();Cu();Ot();Lt();sf();Rr();CL=l(E(),1),EL=ri.memo(ri.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...p}=t,f=ri.useRef(null),m=sN({guess:!0,label:a,textRef:f}),g=At(),{props:h,multiple:w,disabled:b,readOnly:x,isItemEqualToValue:y}=g.useState("itemRoot"),S=b||d,_=g.useState("isActive",m.index),R=g.useState("open"),k=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),T=m.index,I=ri.useRef(null);Y(()=>{let V=g.context.valuesRef.current;return V[T]=s,()=>{delete V[T]}},[T,s,g]),Y(()=>{let V=g.state.value,W=g.state.selectedIndex,G=W,te;w&&Array.isArray(V)?(G=n6(T,s,g.context.valuesRef.current,V,y,W),te=G===T,T===W&&!te&&(g.context.selectedItemTextRef.current=null)):(te=V!==void 0&&Ls(s,V,y),te&&(G=T)),g.set("selectedIndex",G),te&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[T,w,y,g,s]);let A=ri.useRef("mouse"),v=ri.useRef(!1),{getButtonProps:N,buttonRef:P}=Yo({disabled:S,focusableWhenDisabled:!0,native:c,composite:!0}),O={disabled:S,selected:k,highlighted:_};function M(V){if(b||x)return;let W=g.state.value;if(w){let G=Array.isArray(W)?W:[],te=k?o6(G,s,y):[...G,s];g.context.setValue(te,ke(ge.itemPress,V))}else g.context.setValue(s,ke(ge.itemPress,V)),g.context.setOpen(!1,ke(ge.itemPress,V))}function L(){g.context.selectionRef.current.dragY=0}let j={role:"option","aria-selected":k,tabIndex:R&&_?0:-1,onKeyDown(V){g.set("activeIndex",T),V.key===" "&&g.context.typingRef.current&&V.preventDefault()},onClick(V){let W=A.current!=="touch",G=V.nativeEvent.pointerType,te=W&&Ai(V.nativeEvent)&&(G!==void 0||_),z=W&&!te&&!v.current;v.current=!1,!(S||z)&&M(V.nativeEvent)},onPointerEnter(V){A.current=V.pointerType},onPointerMove(V){if(V.pointerType==="mouse"&&V.buttons===1){let W=g.context.selectionRef.current;W.dragY+=V.movementY,W.dragY**2>=64&&(W.allowUnselectedMouseUp=!0)}},onPointerDown(V){A.current=V.pointerType,v.current=!0,L()},onMouseUp(){if(L(),S||A.current==="touch"||v.current)return;let V=!g.context.selectionRef.current.allowSelectedMouseUp&&k,W=!g.context.selectionRef.current.allowUnselectedMouseUp&&!k;V||W||(v.current=!0,I.current?.click(),v.current=!1)}},B=ye("div",t,{ref:[P,n,m.ref,I],state:O,props:[h,j,p,N]}),H=ri.useMemo(()=>({selected:k,index:T,textRef:f,selectedByFocus:C}),[k,T,f,C]);return(0,CL.jsx)(Lk.Provider,{value:H,children:B})}))});var PL,IL,NL,ML=u(()=>{"use strict";"use client";PL=l(D(),1);Ix();_8();IL=l(E(),1),NL=PL.forwardRef(function(t,n){let{selected:o}=Px();return t.keepMounted||o?(0,IL.jsx)(v8,{...t,selected:o,ref:n}):null})});var Ud,AL,OL=u(()=>{"use strict";"use client";Ud=l(D(),1);co();Ix();Xe();AL=Ud.memo(Ud.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Px(),s=At(),{render:a,className:d,style:c,...p}=t,f=Ud.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ye("div",t,{ref:[f,n,r],props:p})}))});var LL,DL,VL=u(()=>{"use strict";"use client";LL=l(D(),1);jd();co();Re();Xe();DL=LL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=At(),{side:d,align:c,arrowRef:p,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=qa(),w={open:a.useState("open"),side:d,align:c,uncentered:m},b=ye("div",t,{state:w,ref:[p,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:dd});return g?null:b})});function xie(e,t,n,o,r,i){if(t){let p=0,f=n+r-er;for(let h=0;h<e.length;h+=1){let w=e[h];if(w&&w.offsetTop>=f){p=h;break}}let m=Math.max(0,p-1),g=e[m];return m<p&&g?Vd(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+er;for(let p=0;p<e.length;p+=1){let f=e[p];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,p-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?Vd(c.offsetTop+c.offsetHeight-o+r,i):i}var BL,Nx,Dk=u(()=>{"use strict";"use client";BL=l(D(),1);$n();Fe();co();jd();rd();Ia();Xe();on();wx();Nx=BL.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",p=At(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=qa(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",w=p.useState(h),b=p.useState("openMethod"),x=w&&b!=="touch",y=St(),S=c?g:m,{mounted:_,transitionStatus:R,setMounted:k}=Ei(x);Y(()=>(p.context.scrollArrowsMountedCountRef.current+=1,p.set("hasScrollArrows",!0),()=>{p.context.scrollArrowsMountedCountRef.current=Math.max(0,p.context.scrollArrowsMountedCountRef.current-1),p.context.scrollArrowsMountedCountRef.current===0&&p.set("hasScrollArrows",!1)}),[p]),Eo({open:x,ref:S,onComplete(){x||k(!1)}});let I=ye("div",t,{ref:[n,S],state:{direction:s,visible:x,side:f,transitionStatus:R},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(v){if(v.movementX===0&&v.movementY===0||y.isStarted())return;p.set("activeIndex",null);function N(){let P=p.state.listElement??p.context.popupRef.current;if(!P)return;p.set("activeIndex",null),p.context.handleScrollArrowVisibility(P);let O=Dd(P.scrollHeight,P.clientHeight),M=Vd(P.scrollTop,O),L=M===(c?0:O),j=p.context.listRef.current;if(M!==P.scrollTop&&(P.scrollTop=M),L){y.clear();return}if(j.length>0){let B=S.current?.offsetHeight||0;P.scrollTop=xie(j,c,M,P.clientHeight,B,O)}y.start(40,N)}y.start(40,N)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:To});return _||a?I:null})});var HL,FL,jL,zL=u(()=>{"use strict";"use client";HL=l(D(),1);Dk();FL=l(E(),1),jL=HL.forwardRef(function(t,n){return(0,FL.jsx)(Nx,{...t,ref:n,direction:"down"})})});var UL,WL,$L,GL=u(()=>{"use strict";"use client";UL=l(D(),1);Dk();WL=l(E(),1),$L=UL.forwardRef(function(t,n){return(0,WL.jsx)(Nx,{...t,ref:n,direction:"up"})})});function qL(){let e=Mx.useContext(Vk);if(e===void 0)throw new Error(rt(56));return e}var Mx,Vk,Bk=u(()=>{"use strict";"use client";pn();Mx=l(D(),1),Vk=Mx.createContext(void 0)});var Wd,YL,KL,XL=u(()=>{"use strict";"use client";Wd=l(D(),1);Bk();Xe();YL=l(E(),1),KL=Wd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Wd.useState(),c=Wd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),p=ye("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,YL.jsx)(Vk.Provider,{value:c,children:p})})});var ZL,JL,QL=u(()=>{"use strict";"use client";ZL=l(D(),1);Fe();Po();Bk();Xe();JL=ZL.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=qL(),c=It(s);return Y(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),ye("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var eD,tD=u(()=>{"use strict";"use client";j6();eD=F6});var it={};jt(it,{Arrow:()=>DL,Backdrop:()=>fL,Group:()=>KL,GroupLabel:()=>JL,Icon:()=>sL,Item:()=>EL,ItemIndicator:()=>NL,ItemText:()=>AL,Label:()=>X9,List:()=>kL,Popup:()=>vL,Portal:()=>dL,Positioner:()=>gL,Root:()=>q9,ScrollDownArrow:()=>jL,ScrollUpArrow:()=>$L,Separator:()=>eD,Trigger:()=>eL,Value:()=>oL});var nD=u(()=>{"use strict";Y9();Z9();tL();rL();aL();pL();mL();hL();_L();RL();TL();ML();OL();VL();zL();GL();XL();QL();tD()});var oD=u(()=>{"use strict"});var gAe,rD=u(()=>{"use strict";Re();gAe=$e.popupOpen});var bAe,xAe,yAe,wAe,iD=u(()=>{"use strict";Re();bAe=F.open,xAe=F.closed,yAe=F.startingStyle,wAe=F.endingStyle});var _Ae,SAe,kAe,RAe,CAe,sD=u(()=>{"use strict";Re();_Ae=F.open,SAe=F.closed,kAe=F.anchorHidden,RAe=F.side,CAe=F.align});var TAe,PAe,IAe,NAe,MAe,AAe,aD=u(()=>{"use strict";Re();TAe=F.open,PAe=F.closed,IAe=F.startingStyle,NAe=F.endingStyle,MAe=F.side,AAe=F.align});var lD=u(()=>{"use strict"});var LAe,DAe,cD=u(()=>{"use strict";on();LAe=We.startingStyle,DAe=We.endingStyle});var BAe,HAe,FAe,jAe,dD=u(()=>{"use strict";Re();BAe=F.open,HAe=F.closed,FAe=F.side,jAe=F.align});var UAe,WAe,$Ae,pD=u(()=>{"use strict";Re();UAe=F.startingStyle,WAe=F.endingStyle,$Ae=F.side});var qAe,YAe,KAe,uD=u(()=>{"use strict";Re();qAe=F.startingStyle,YAe=F.endingStyle,KAe=F.side});var Zn=u(()=>{"use strict";nD();Nk();oD();rD();iD();Ok();sD();aD();lD();cD();dD();pD();uD();Wa()});var fD=u(()=>{"use strict";Wa()});var mD=u(()=>{"use strict"});var gD=u(()=>{"use strict"});var hD=u(()=>{"use strict"});var bD=u(()=>{"use strict"});var xD=u(()=>{"use strict"});var yD=u(()=>{"use strict"});var wD=u(()=>{"use strict"});var vD=u(()=>{"use strict";gD();hD();bD();xD();yD();mD();wD()});function _D(){let e=Ax.useContext(Hk);if(e===void 0)throw new Error(rt(63));return e}var Ax,Hk,Fk=u(()=>{"use strict";"use client";pn();Ax=l(D(),1),Hk=Ax.createContext(void 0)});var SD,kD,jk=u(()=>{"use strict";SD="data-checked",kD="data-unchecked"});var Ox,zk=u(()=>{"use strict";Jo();jk();Ox={...cn,checked(e){return e?{[SD]:""}:{[kD]:""}}}});var lc,bf,CD,ED=u(()=>{"use strict";"use client";lc=l(D(),1);oh();Ll();Fe();Ch();zt();Xe();Po();Cu();Fk();zk();F0();lo();Ub();af();Ds();Ir();s8();lf();Ot();Lt();Pd();bf=l(E(),1),CD=lc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:p,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:w=!1,render:b,uncheckedValue:x,value:y,style:S,..._}=t,{clearErrors:R}=Kn(),{state:k,setTouched:C,setDirty:T,validityData:I,setFilled:A,validationMode:v,disabled:N,name:P,validation:O}=Mt(),{labelId:M}=Yt(),L=N||w,j=P??p,B=lc.useRef(null),H=Co(B,c,O.inputRef),V=lc.useRef(null),W=Nd(L,V),G=It(),te=Ua({id:d}),z=f?void 0:te,[$,ee]=Bl({controlled:o,default:!!i,name:"Switch",state:"checked"});za(V,G,$,void 0,!L,p),Y(()=>{A($)},[$,A]),Fi($,()=>{R(j),T($!==I.initialValue),O.change($)});let{getButtonProps:Z,buttonRef:be}=Yo({disabled:L,native:f}),ae=i8(s,M,B,!f,z,_["aria-label"]),ve={id:f?te:G,role:"switch","aria-checked":$,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":ae,onFocus(){W(!0)},onBlur(){let re=B.current;!re||L||(C(!0),W(!1),v==="onBlur"&&O.commit(re.checked))},onClick(re){if(g||L)return;re.preventDefault();let Se=B.current;Se&&sd(Se,re)}},Pe={...O.getValidationProps(L),checked:$,disabled:L,form:a,id:z,name:j,required:h,style:j?Rh:pd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:H,onChange(re){if(re.nativeEvent.defaultPrevented)return;if(g){re.preventDefault();return}let Se=re.currentTarget.checked,fe=ke(ge.none,re.nativeEvent);m?.(Se,fe),!fe.isCanceled&&ee(Se)},onClick(re){re.stopPropagation()},onFocus(){V.current?.focus()},...y!==void 0?{value:y}:tt},ue=lc.useMemo(()=>({...k,checked:$,disabled:L,readOnly:g,required:h}),[k,$,L,g,h]),xe=ye("span",t,{state:ue,ref:[n,V,be],props:[ve,_,Z,re=>O.getValidationProps(L,re)],stateAttributesMapping:Ox});return(0,bf.jsxs)(Hk.Provider,{value:ue,children:[xe,!$&&j&&x!==void 0&&(0,bf.jsx)("input",{type:"hidden",form:a,name:j,value:x,disabled:L}),(0,bf.jsx)("input",{...Pe,suppressHydrationWarning:!0})]})})});var TD,PD,ID=u(()=>{"use strict";"use client";TD=l(D(),1);Fk();Xe();zk();PD=TD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=_D();return ye("span",t,{state:a,ref:n,stateAttributesMapping:Ox,props:s})})});var xf={};jt(xf,{Root:()=>CD,Thumb:()=>PD});var ND=u(()=>{"use strict";ED();ID()});var MD=u(()=>{"use strict"});var Uk=u(()=>{"use strict";ND();jk();MD()});var AD=u(()=>{"use strict"});var OD=u(()=>{"use strict"});var A6e,O6e,LD=u(()=>{"use strict";on();A6e=We.startingStyle,O6e=We.endingStyle});var DD=u(()=>{"use strict"});var VD=u(()=>{"use strict"});var BD=u(()=>{"use strict"});var HD=u(()=>{"use strict"});var FD=u(()=>{"use strict";DD();AD();VD();OD();BD();LD();HD()});var jD=u(()=>{"use strict"});var zD=u(()=>{"use strict"});var V6e,B6e,UD=u(()=>{"use strict";on();V6e=We.startingStyle,B6e=We.endingStyle});var WD=u(()=>{"use strict"});var $D=u(()=>{"use strict"});var GD=u(()=>{"use strict"});var qD=u(()=>{"use strict"});var YD=u(()=>{"use strict"});var KD=u(()=>{"use strict"});var XD=u(()=>{"use strict"});var ZD=u(()=>{"use strict"});var F6e,j6e,z6e,JD=u(()=>{"use strict";Re();F6e=F.anchorHidden,j6e=F.side,z6e=F.align});var W6e,$6e,QD=u(()=>{"use strict";Re();W6e=F.side,$6e=F.align});var e3=u(()=>{"use strict";WD();jD();$D();zD();UD();GD();qD();YD();KD();XD();ZD();JD();QD()});var t3=u(()=>{"use strict"});var n3=u(()=>{"use strict";t3()});var o3=u(()=>{"use strict"});var r3=u(()=>{"use strict";o3()});var i3=u(()=>{"use strict"});var s3=u(()=>{"use strict"});var a3=u(()=>{"use strict"});var l3=u(()=>{"use strict"});var c3=u(()=>{"use strict"});var d3=u(()=>{"use strict"});var p3=u(()=>{"use strict"});var u3=u(()=>{"use strict";i3();s3();a3();l3();c3();d3();p3()});function Lr(e){let t=Lx.useContext(Wk);if(t===void 0&&!e)throw new Error(rt(72));return t}var Lx,Wk,Ya=u(()=>{"use strict";"use client";pn();Lx=l(D(),1),Wk=Lx.createContext(void 0)});function g3(){let e=new Vi,t=new Cd(Object.freeze(h3(void 0,e)),Object.freeze(b3(e)),m3);return Object.assign(t,{setOpen:et,cancelPendingOpen:et})}function h3(e,t,n,o=!1){return{...ob(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function b3(e){return{popupRef:f3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var f3,m3,Dx,$k=u(()=>{"use strict";f3=l(D(),1);vd();zt();Ot();Lt();lS();Pr();m3={...rb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Dx=class extends Tr{constructor(t,n,o){let r=new Vi;super(h3(t,r,n,o),b3(r),m3)}setOpen=(t,n)=>{F4(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ke(ge.triggerPress,t))}}});function use({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=Jl(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=__(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=$d.useMemo(()=>_t(i.reference,r.reference),[i.reference,r.reference]);return Yh(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??tt}),null}var $d,yf,x3,y3=u(()=>{"use strict";"use client";$d=l(D(),1);wd();zt();Fe();Ya();Zo();Ot();Pr();Ta();$k();Lt();yf=l(E(),1),x3=Yu(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:p,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=Uh((v,N)=>new Dx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},v,N));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let w=h.useState("open"),b=!n&&w,x=h.useState("activeTriggerId"),y=h.useState("mounted"),S=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Gh(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:_,transitionStatus:R}=qh(b,h),k=h.useState("isInstantPhase"),C=h.useState("instantType"),T=h.useState("lastOpenChangeReason"),I=$d.useRef(null);Y(()=>{w&&n&&h.setOpen(!1,ke(ge.disabled))},[w,n,h]),Y(()=>{R==="ending"&&T===ge.none||R!=="ending"&&k?(C!=="delay"&&(I.current=C),h.set("instantType","delay")):I.current!==null&&(h.set("instantType",I.current),I.current=null)},[R,k,T,C,h]),Y(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),$d.useImperativeHandle(a,()=>({unmount:_,close:()=>h.setOpen(!1,ke(ge.imperativeAction))}),[_,h]);let A=b||y||!n&&s!=="none";return(0,yf.jsxs)(Wk.Provider,{value:h,children:[p&&(0,yf.jsx)(Wh,{handle:p,store:h}),A&&(0,yf.jsx)(use,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:S}):g]})})});function w3(){return Vx.useContext(Gk)}var Vx,Gk,qk=u(()=>{"use strict";"use client";Vx=l(D(),1),Gk=Vx.createContext(void 0)});function _3(e){let t=mt(e);return je(t)?t:null}var Bx,v3,S3,k3=u(()=>{"use strict";"use client";pn();Bx=l(D(),1);Nt();wd();$n();Aa();Ya();Re();Xe();Pr();Po();qk();Zo();so();Rr();Ot();Lt();lb();Mu();_h();v3="data-base-ui-tooltip-trigger";S3=Zh(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:p=!0,closeDelay:f,id:m,...g}=t,h=Lr(!0),b=ib(s)??h;if(!b)throw new Error(rt(82));let x=It(m),y=b.useState("isTriggerActive",x),S=b.useState("isOpenedByTrigger",x),_=b.useState("floatingRootContext"),R=Bx.useRef(null),k=f??0,{registerTrigger:C,isMountedByThisTrigger:T}=$h(x,R,b,{payload:a,closeOnClick:p,closeDelay:k}),I=w3(),{activeIdRef:A,delayRef:v,isInstantPhase:N,hasProvider:P}=c_(_,{open:S}),O=kd(_);b.useSyncedValue("isInstantPhase",N);let M=b.useState("disabled"),L=d??M,j=wt(L),B=b.useState("trackCursorAxis"),H=b.useState("disableHoverablePopup"),V=Bx.useRef(!1),W=St(),G=Bx.useRef(void 0);function te(){return P&&A.current!=null?0:c??I??600}function z(ue){let xe=R.current;if(!xe||!ue)return!1;let re=Qr(ue,`[${v3}]`);return re!==null&&re!==xe&&_e(xe,re)}function $(ue){let xe=z(ue);return V.current=xe,xe&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,W.clear()),xe}let ee=$_(_,{enabled:!L,mouseOnly:!0,move:!1,handleClose:!H&&B!=="both"?K_():null,restMs:te,delay(){return f==null&&P?{close:ti(v.current,"close")}:{close:k}},triggerElementRef:R,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!V.current}}),Z=j_(_,{enabled:!L}).reference,be=ue=>{let xe=V.current,re=_3(ue),Se=$(re),fe=R.current,q=fe&&re&&_e(fe,re);if(Se&&b.select("open")&&b.select("lastOpenChangeReason")===ge.triggerHover){b.setOpen(!1,ke(ge.triggerHover,ue));return}if(xe&&!Se&&q&&!j.current&&!b.select("open")&&fe&&Ko(G.current)){let me=()=>{!V.current&&!j.current&&!b.select("open")&&b.setOpen(!0,ke(ge.triggerHover,ue,fe))},J=te();J===0?(W.clear(),me()):W.start(J,me)}},ae=b.useState("appliedTriggerProps",T||B!=="none");return ye("button",t,{state:{open:S},ref:[n,C,R],props:[ee,Z,ae,{onMouseOver(ue){be(ue.nativeEvent)},onFocus(ue){z(_3(ue.nativeEvent))&&ue.preventBaseUIHandler()},onMouseLeave(){V.current=!1,W.clear(),G.current=void 0},onPointerEnter(ue){G.current=ue.pointerType},onPointerDown(ue){G.current=ue.pointerType,b.set("closeOnClick",p),p&&!b.select("open")&&b.cancelPendingOpen(ue.nativeEvent)},onClick(ue){p&&!b.select("open")&&b.cancelPendingOpen(ue.nativeEvent)},id:x,[Iu]:L?"":void 0,[v3]:L?void 0:""},g],stateAttributesMapping:cd})})});function R3(){let e=Hx.useContext(Yk);if(e===void 0)throw new Error(rt(70));return e}var Hx,Yk,Kk=u(()=>{"use strict";"use client";pn();Hx=l(D(),1),Yk=Hx.createContext(void 0)});var C3,Xk,E3,T3=u(()=>{"use strict";"use client";C3=l(D(),1);Ya();Kk();l9();Xk=l(E(),1),E3=C3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Lr().useState("mounted")||o?(0,Xk.jsx)(Yk.Provider,{value:o,children:(0,Xk.jsx)(a9,{ref:n,...r})}):null})});function Gd(){let e=Fx.useContext(Zk);if(e===void 0)throw new Error(rt(71));return e}var Fx,Zk,wf=u(()=>{"use strict";"use client";pn();Fx=l(D(),1),Zk=Fx.createContext(void 0)});var jx,P3,I3,N3=u(()=>{"use strict";"use client";jx=l(D(),1);Ya();wf();VS();Kk();Kl();BS();P3=l(E(),1),I3=jx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:p=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:w=!1,collisionAvoidance:b=w4,style:x,...y}=t,S=Lr(),_=R3(),R=S.useState("open"),k=S.useState("mounted"),C=S.useState("trackCursorAxis"),T=S.useState("disableHoverablePopup"),I=S.useState("floatingRootContext"),A=S.useState("instantType"),v=S.useState("transitionStatus"),N=S.useState("adaptiveOrigin"),P=qb({anchor:i,positionMethod:s,floatingRootContext:I,mounted:k,side:a,sideOffset:c,align:d,alignOffset:p,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:w,keepMounted:_,collisionAvoidance:b,adaptiveOrigin:N}),O=jx.useMemo(()=>({open:R,side:P.side,align:P.align,anchorHidden:P.anchorHidden,instant:C!=="none"?"tracking-cursor":A}),[R,P.side,P.align,P.anchorHidden,C,A]),M=Kb(t,O,{styles:P.positionerStyles,transitionStatus:v,props:y,refs:[n,S.useStateSetter("positionerElement")],hidden:!k,inert:!R||C==="both"||T});return(0,P3.jsx)(Zk.Provider,{value:P,children:M})})});var M3,A3,O3=u(()=>{"use strict";"use client";M3=l(D(),1);Ya();wf();Re();Ia();Xe();Yb();Zo();Pr();A3=M3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lr(),{side:d,align:c}=Gd(),p=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),w=a.useState("disabled"),b=a.useState("closeDelay");Eo({open:p,ref:a.context.popupRef,onComplete(){p&&a.context.onOpenChangeComplete?.(!0)}}),W_(h,{enabled:!w,closeDelay:b});let x=a.useStateSetter("popupElement");return ye("div",t,{state:{open:p,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[xd,g,Ad(m),s],stateAttributesMapping:dd})})});var L3,D3,V3=u(()=>{"use strict";"use client";L3=l(D(),1);wf();Re();Xe();Ya();D3=L3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lr(),{arrowRef:d,side:c,align:p,arrowUncentered:f,arrowStyles:m}=Gd(),g=a.useState("open"),h=a.useState("instantType");return ye("div",t,{state:{open:g,side:c,align:p,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:ei})})});var B3,Jk,H3,F3=u(()=>{"use strict";"use client";B3=l(D(),1);Zo();qk();Jk=l(E(),1),H3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=B3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,Jk.jsx)(Gk.Provider,{value:n,children:(0,Jk.jsx)(l_,{delay:i,timeoutMs:r,children:t.children})})}});var j3,z3,U3=u(()=>{"use strict";"use client";j3=l(D(),1);Ya();wf();Xe();K8();z3=j3.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Lr(),c=Gd(),p=d.useState("instantType"),{children:f,state:m}=Y8({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:p};return ye("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:q8})})});function W3(){return new vf}var vf,$3=u(()=>{"use strict";$k();jh();vf=class extends bd{constructor(){super(g3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Xt={};jt(Xt,{Arrow:()=>D3,Handle:()=>vf,Popup:()=>A3,Portal:()=>E3,Positioner:()=>I3,Provider:()=>H3,Root:()=>x3,Trigger:()=>S3,Viewport:()=>z3,createHandle:()=>W3});var G3=u(()=>{"use strict";y3();k3();T3();N3();O3();V3();F3();U3();$3()});var q3=u(()=>{"use strict"});var A7e,O7e,L7e,D7e,V7e,Y3=u(()=>{"use strict";Re();A7e=F.open,O7e=F.closed,L7e=F.anchorHidden,D7e=F.side,V7e=F.align});var H7e,F7e,j7e,z7e,U7e,W7e,K3=u(()=>{"use strict";Re();H7e=F.open,F7e=F.closed,j7e=F.startingStyle,z7e=F.endingStyle,U7e=F.side,W7e=F.align});var G7e,q7e,Y7e,K7e,X3=u(()=>{"use strict";Re();G7e=F.open,q7e=F.closed,Y7e=F.side,K7e=F.align});var Z3=u(()=>{"use strict"});var J3=u(()=>{"use strict"});var ii=u(()=>{"use strict";G3();_h();q3();Y3();K3();X3();Z3();J3()});function Jn(e){return ye(e.defaultTagName??"div",e,e)}var Q3=u(()=>{"use strict";Xe()});var eV=u(()=>{"use strict";Q3()});var zi=u(()=>{"use strict";kN();KA();Q6();XI();GS();c8();m8();x8();E8();h7();y7();$a();ax();M7();Mr();aO();lO();bx();f7();wO();Ta();_O();OO();UO();qO();r9();x9();R9();N9();Ek();W9();Zn();fD();vD();Uk();FD();e3();n3();r3();u3();ii();eV();});var tr=bt((WOe,tV)=>{"use strict";tV.exports=window.wp.compose});function eR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wse(document)),e.__wpStyleRuntime}function yse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Qk}]`))if(n.getAttribute(Qk)===t)return!0;return!1}function nV(e,t,n){if(!e.head)return;let o=eR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Qk,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wse(e){let t=eR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vse(e,t){let n=eR();n.styles.set(e,t);for(let o of n.documents.keys())nV(o,e,t)}var Qk,tR,oV=u(()=>{"use strict";Qk="data-wp-hash";typeof process>"u",vse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");tR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var rV,nR,oR,iV=u(()=>{"use strict";Me();rV=l(Ne(),1);oV();nR=l(E(),1),oR=(0,rV.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,nR.jsx)("svg",{className:X(tR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,nR.jsx)("path",{className:tR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var rR=u(()=>{"use strict";iV()});function sR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sse(document)),e.__wpStyleRuntime}function _se(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${iR}]`))if(n.getAttribute(iR)===t)return!0;return!1}function sV(e,t,n){if(!e.head)return;let o=sR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_se(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(iR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sse(e){let t=sR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function kse(e,t){let n=sR();n.styles.set(e,t);for(let o of n.documents.keys())sV(o,e,t)}var iR,Ao,zx=u(()=>{"use strict";iR="data-wp-hash";typeof process>"u",kse("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Ao={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function lR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Cse(document)),e.__wpStyleRuntime}function Rse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${aR}]`))if(n.getAttribute(aR)===t)return!0;return!1}function aV(e,t,n){if(!e.head)return;let o=lR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Rse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(aR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Cse(e){let t=lR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ese(e,t){let n=lR();n.styles.set(e,t);for(let o of n.documents.keys())aV(o,e,t)}var aR,Ka,_f=u(()=>{"use strict";aR="data-wp-hash";typeof process>"u",Ese("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ka={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Tse}from"@wordpress/a11y";var Ux,lV,Wx,cV,dV=u(()=>{"use strict";GS();Me();Ux=l(Ne(),1),lV=l(Te(),1);rR();zx();Cs();_f();Ti();Wx=l(E(),1),cV=(0,Ux.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,lV.__)("Loading"),children:c,...p},f){let m=X(un.button,Gn["box-sizing"],Ka["outset-ring--focus-except-active"],n!=="unstyled"&&Ao.button,Ao[`is-${t}`],Ao[`is-${n}`],Ao[`is-${o}`],a&&Ao["is-loading"],r);return(0,Ux.useEffect)(()=>{a&&d&&Tse(d)},[a,d]),(0,Wx.jsxs)($S,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...p,children:[c,a&&n!=="unstyled"&&(0,Wx.jsx)(oR,{className:Ao.spinner})]})})});var se=bt((l9e,pV)=>{"use strict";pV.exports=window.wp.primitives});var uV,fV,mV,pt,gV=u(()=>{"use strict";uV=l(Ne(),1),fV=l(se(),1),mV=l(E(),1),pt=(0,uV.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,mV.jsx)(fV.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var Xa=u(()=>{"use strict";gV()});var hV,bV,Sf,cR=u(()=>{"use strict";Me();hV=l(Ne(),1);Xa();zx();bV=l(E(),1),Sf=(0,hV.forwardRef)(function({className:t,icon:n,...o},r){return(0,bV.jsx)(pt,{ref:r,icon:n,className:X(Ao.icon,t),size:24,...o})})});var Qn,dR=u(()=>{"use strict";dV();cR();Sf.displayName="Button.Icon";Qn=Object.assign(cV,{Icon:Sf})});var $x,pR,uR,xV=u(()=>{"use strict";$x=l(se(),1),pR=l(E(),1),uR=(0,pR.jsx)($x.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pR.jsx)($x.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Gx,fR,mR,yV=u(()=>{"use strict";Gx=l(se(),1),fR=l(E(),1),mR=(0,fR.jsx)(Gx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fR.jsx)(Gx.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var qx,gR,hR,wV=u(()=>{"use strict";qx=l(se(),1),gR=l(E(),1),hR=(0,gR.jsx)(qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gR.jsx)(qx.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var Yx,bR,kf,vV=u(()=>{"use strict";Yx=l(se(),1),bR=l(E(),1),kf=(0,bR.jsx)(Yx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bR.jsx)(Yx.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Kx,xR,Ui,_V=u(()=>{"use strict";Kx=l(se(),1),xR=l(E(),1),Ui=(0,xR.jsx)(Kx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(Kx.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Xx,yR,Wi,SV=u(()=>{"use strict";Xx=l(se(),1),yR=l(E(),1),Wi=(0,yR.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yR.jsx)(Xx.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Zx,wR,vR,kV=u(()=>{"use strict";Zx=l(se(),1),wR=l(E(),1),vR=(0,wR.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(Zx.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var Jx,_R,Dr,RV=u(()=>{"use strict";Jx=l(se(),1),_R=l(E(),1),Dr=(0,_R.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(Jx.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Qx,SR,kR,CV=u(()=>{"use strict";Qx=l(se(),1),SR=l(E(),1),kR=(0,SR.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(Qx.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Rf,Cf,Ef,EV=u(()=>{"use strict";Rf=l(se(),1),Cf=l(E(),1),Ef=(0,Cf.jsxs)(Rf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cf.jsx)(Rf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Cf.jsx)(Rf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var ey,RR,CR,TV=u(()=>{"use strict";ey=l(se(),1),RR=l(E(),1),CR=(0,RR.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RR.jsx)(ey.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var ty,ER,Za,PV=u(()=>{"use strict";ty=l(se(),1),ER=l(E(),1),Za=(0,ER.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(ty.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var ny,TR,PR,IV=u(()=>{"use strict";ny=l(se(),1),TR=l(E(),1),PR=(0,TR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ny.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Tf,Pf,IR,NV=u(()=>{"use strict";Tf=l(se(),1),Pf=l(E(),1),IR=(0,Pf.jsxs)(Tf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Pf.jsx)(Tf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Pf.jsx)(Tf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var cc,dc,oy,MV=u(()=>{"use strict";cc=l(se(),1),dc=l(E(),1),oy=(0,dc.jsxs)(cc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dc.jsx)(cc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,dc.jsx)(cc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,dc.jsx)(cc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,dc.jsx)(cc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var ry,NR,MR,AV=u(()=>{"use strict";ry=l(se(),1),NR=l(E(),1),MR=(0,NR.jsx)(ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NR.jsx)(ry.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var iy,AR,Ja,OV=u(()=>{"use strict";iy=l(se(),1),AR=l(E(),1),Ja=(0,AR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(iy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var sy,OR,If,LV=u(()=>{"use strict";sy=l(se(),1),OR=l(E(),1),If=(0,OR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(sy.Path,{d:"M7 12L10 15L17 8"})})});var ay,LR,DR,DV=u(()=>{"use strict";ay=l(se(),1),LR=l(E(),1),DR=(0,LR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(ay.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ly,VR,nr,VV=u(()=>{"use strict";ly=l(se(),1),VR=l(E(),1),nr=(0,VR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(ly.Path,{d:"M7 11L12 15L17 11"})})});var cy,BR,HR,BV=u(()=>{"use strict";cy=l(se(),1),BR=l(E(),1),HR=(0,BR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(cy.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var dy,FR,pc,HV=u(()=>{"use strict";dy=l(se(),1),FR=l(E(),1),pc=(0,FR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FR.jsx)(dy.Path,{d:"M14 6.5L9 12L14 17.5"})})});var py,jR,zR,FV=u(()=>{"use strict";py=l(se(),1),jR=l(E(),1),zR=(0,jR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(py.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var uy,UR,Nf,jV=u(()=>{"use strict";uy=l(se(),1),UR=l(E(),1),Nf=(0,UR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(uy.Path,{d:"M10 6.5L15 12L10 17.5"})})});var fy,WR,Bs,zV=u(()=>{"use strict";fy=l(se(),1),WR=l(E(),1),Bs=(0,WR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(fy.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var my,$R,GR,UV=u(()=>{"use strict";my=l(se(),1),$R=l(E(),1),GR=(0,$R.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(my.Path,{d:"M5 19L19 5M19 19L5 5"})})});var gy,qR,YR,WV=u(()=>{"use strict";gy=l(se(),1),qR=l(E(),1),YR=(0,qR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qR.jsx)(gy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var hy,KR,by,$V=u(()=>{"use strict";hy=l(se(),1),KR=l(E(),1),by=(0,KR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KR.jsx)(hy.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var qd,Yd,XR,GV=u(()=>{"use strict";qd=l(se(),1),Yd=l(E(),1),XR=(0,Yd.jsxs)(qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yd.jsx)(qd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Yd.jsx)(qd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Yd.jsx)(qd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var xy,ZR,Hs,qV=u(()=>{"use strict";xy=l(se(),1),ZR=l(E(),1),Hs=(0,ZR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(xy.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var yy,JR,QR,YV=u(()=>{"use strict";yy=l(se(),1),JR=l(E(),1),QR=(0,JR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(yy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Mf,Af,Fs,KV=u(()=>{"use strict";Mf=l(se(),1),Af=l(E(),1),Fs=(0,Af.jsxs)(Mf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Af.jsx)(Mf.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Af.jsx)(Mf.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var po,uo,eC,XV=u(()=>{"use strict";po=l(se(),1),uo=l(E(),1),eC=(0,uo.jsxs)(po.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uo.jsx)(po.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,uo.jsx)(po.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,uo.jsx)(po.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,uo.jsx)(po.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,uo.jsx)(po.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var wy,tC,nC,ZV=u(()=>{"use strict";wy=l(se(),1),tC=l(E(),1),nC=(0,tC.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tC.jsx)(wy.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var vy,oC,_y,JV=u(()=>{"use strict";vy=l(se(),1),oC=l(E(),1),_y=(0,oC.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oC.jsx)(vy.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Sy,rC,iC,QV=u(()=>{"use strict";Sy=l(se(),1),rC=l(E(),1),iC=(0,rC.jsx)(Sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rC.jsx)(Sy.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var ky,sC,$i,eB=u(()=>{"use strict";ky=l(se(),1),sC=l(E(),1),$i=(0,sC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(ky.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Of,Lf,Ry,tB=u(()=>{"use strict";Of=l(se(),1),Lf=l(E(),1),Ry=(0,Lf.jsxs)(Of.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Lf.jsx)(Of.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Lf.jsx)(Of.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Df,Vf,aC,nB=u(()=>{"use strict";Df=l(se(),1),Vf=l(E(),1),aC=(0,Vf.jsxs)(Df.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vf.jsx)(Df.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Vf.jsx)(Df.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Bf,Hf,lC,oB=u(()=>{"use strict";Bf=l(se(),1),Hf=l(E(),1),lC=(0,Hf.jsxs)(Bf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Bf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Hf.jsx)(Bf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var Cy,cC,dC,rB=u(()=>{"use strict";Cy=l(se(),1),cC=l(E(),1),dC=(0,cC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cC.jsx)(Cy.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Ey,pC,js,iB=u(()=>{"use strict";Ey=l(se(),1),pC=l(E(),1),js=(0,pC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pC.jsx)(Ey.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Ty,uC,Kd,sB=u(()=>{"use strict";Ty=l(se(),1),uC=l(E(),1),Kd=(0,uC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uC.jsx)(Ty.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Ff,jf,fC,aB=u(()=>{"use strict";Ff=l(se(),1),jf=l(E(),1),fC=(0,jf.jsxs)(Ff.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jf.jsx)(Ff.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,jf.jsx)(Ff.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var zf,Uf,Wf,lB=u(()=>{"use strict";zf=l(se(),1),Uf=l(E(),1),Wf=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Uf.jsx)(zf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Py,mC,Gi,cB=u(()=>{"use strict";Py=l(se(),1),mC=l(E(),1),Gi=(0,mC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mC.jsx)(Py.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Iy,gC,zs,dB=u(()=>{"use strict";Iy=l(se(),1),gC=l(E(),1),zs=(0,gC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,gC.jsx)(Iy.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Ny,hC,bC,pB=u(()=>{"use strict";Ny=l(se(),1),hC=l(E(),1),bC=(0,hC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(Ny.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var My,xC,yC,uB=u(()=>{"use strict";My=l(se(),1),xC=l(E(),1),yC=(0,xC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xC.jsx)(My.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Ay,wC,vC,fB=u(()=>{"use strict";Ay=l(se(),1),wC=l(E(),1),vC=(0,wC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wC.jsx)(Ay.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Oy,_C,SC,mB=u(()=>{"use strict";Oy=l(se(),1),_C=l(E(),1),SC=(0,_C.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_C.jsx)(Oy.Path,{d:"M5 12H19"})})});var Ly,kC,$f,gB=u(()=>{"use strict";Ly=l(se(),1),kC=l(E(),1),$f=(0,kC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kC.jsx)(Ly.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Dy,RC,Vy,hB=u(()=>{"use strict";Dy=l(se(),1),RC=l(E(),1),Vy=(0,RC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(Dy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var By,CC,EC,bB=u(()=>{"use strict";By=l(se(),1),CC=l(E(),1),EC=(0,CC.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CC.jsx)(By.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Gf,qf,Hy,xB=u(()=>{"use strict";Gf=l(se(),1),qf=l(E(),1),Hy=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,qf.jsx)(Gf.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Fy,TC,PC,yB=u(()=>{"use strict";Fy=l(se(),1),TC=l(E(),1),PC=(0,TC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TC.jsx)(Fy.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var jy,IC,NC,wB=u(()=>{"use strict";jy=l(se(),1),IC=l(E(),1),NC=(0,IC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IC.jsx)(jy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Us,Ws,MC,vB=u(()=>{"use strict";Us=l(se(),1),Ws=l(E(),1),MC=(0,Ws.jsxs)(Us.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ws.jsx)(Us.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,Ws.jsx)(Us.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,Ws.jsx)(Us.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,Ws.jsx)(Us.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,Ws.jsx)(Us.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,Ws.jsx)(Us.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var zy,AC,Uy,_B=u(()=>{"use strict";zy=l(se(),1),AC=l(E(),1),Uy=(0,AC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AC.jsx)(zy.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Yf,Kf,Wy,SB=u(()=>{"use strict";Yf=l(se(),1),Kf=l(E(),1),Wy=(0,Kf.jsxs)(Yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kf.jsx)(Yf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Kf.jsx)(Yf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var $y,OC,Qa,kB=u(()=>{"use strict";$y=l(se(),1),OC=l(E(),1),Qa=(0,OC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OC.jsx)($y.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Xf,Zf,Jf,RB=u(()=>{"use strict";Xf=l(se(),1),Zf=l(E(),1),Jf=(0,Zf.jsxs)(Xf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zf.jsx)(Xf.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,Zf.jsx)(Xf.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var Qf,em,Gy,CB=u(()=>{"use strict";Qf=l(se(),1),em=l(E(),1),Gy=(0,em.jsxs)(Qf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,em.jsx)(Qf.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,em.jsx)(Qf.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var tm,nm,Xd,EB=u(()=>{"use strict";tm=l(se(),1),nm=l(E(),1),Xd=(0,nm.jsxs)(tm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,nm.jsx)(tm.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,nm.jsx)(tm.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var qy,LC,el,TB=u(()=>{"use strict";qy=l(se(),1),LC=l(E(),1),el=(0,LC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)(qy.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Yy,DC,VC,PB=u(()=>{"use strict";Yy=l(se(),1),DC=l(E(),1),VC=(0,DC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DC.jsx)(Yy.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Ky,BC,Zd,IB=u(()=>{"use strict";Ky=l(se(),1),BC=l(E(),1),Zd=(0,BC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BC.jsx)(Ky.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Xy,HC,Jd,NB=u(()=>{"use strict";Xy=l(se(),1),HC=l(E(),1),Jd=(0,HC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Xy.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var om,rm,FC,MB=u(()=>{"use strict";om=l(se(),1),rm=l(E(),1),FC=(0,rm.jsxs)(om.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rm.jsx)(om.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,rm.jsx)(om.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Zy,jC,uc,AB=u(()=>{"use strict";Zy=l(se(),1),jC=l(E(),1),uc=(0,jC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(Zy.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Jy,zC,Qy,OB=u(()=>{"use strict";Jy=l(se(),1),zC=l(E(),1),Qy=(0,zC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zC.jsx)(Jy.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var ew,UC,Qd,LB=u(()=>{"use strict";ew=l(se(),1),UC=l(E(),1),Qd=(0,UC.jsx)(ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(ew.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var tw,WC,nw,DB=u(()=>{"use strict";tw=l(se(),1),WC=l(E(),1),nw=(0,WC.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(tw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var ow,$C,GC,VB=u(()=>{"use strict";ow=l(se(),1),$C=l(E(),1),GC=(0,$C.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$C.jsx)(ow.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var rw,qC,fc,BB=u(()=>{"use strict";rw=l(se(),1),qC=l(E(),1),fc=(0,qC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qC.jsx)(rw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ep,im,YC,HB=u(()=>{"use strict";ep=l(se(),1),im=l(E(),1),YC=(0,im.jsxs)(ep.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,im.jsx)(ep.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,im.jsx)(ep.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var iw,KC,or,FB=u(()=>{"use strict";iw=l(se(),1),KC=l(E(),1),or=(0,KC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(iw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var sw,XC,ZC,jB=u(()=>{"use strict";sw=l(se(),1),XC=l(E(),1),ZC=(0,XC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(sw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var aw,JC,tp,zB=u(()=>{"use strict";aw=l(se(),1),JC=l(E(),1),tp=(0,JC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(aw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var lw,QC,e5,UB=u(()=>{"use strict";lw=l(se(),1),QC=l(E(),1),e5=(0,QC.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(lw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var cw,t5,np,WB=u(()=>{"use strict";cw=l(se(),1),t5=l(E(),1),np=(0,t5.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t5.jsx)(cw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var dw,n5,o5,$B=u(()=>{"use strict";dw=l(se(),1),n5=l(E(),1),o5=(0,n5.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n5.jsx)(dw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var pw,r5,mc,GB=u(()=>{"use strict";pw=l(se(),1),r5=l(E(),1),mc=(0,r5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(pw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var sm,am,op,qB=u(()=>{"use strict";sm=l(se(),1),am=l(E(),1),op=(0,am.jsxs)(sm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,am.jsx)(sm.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,am.jsx)(sm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var lm,cm,uw,YB=u(()=>{"use strict";lm=l(se(),1),cm=l(E(),1),uw=(0,cm.jsxs)(lm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cm.jsx)(lm.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,cm.jsx)(lm.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var fw,i5,dm,KB=u(()=>{"use strict";fw=l(se(),1),i5=l(E(),1),dm=(0,i5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i5.jsx)(fw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var pm,um,s5,XB=u(()=>{"use strict";pm=l(se(),1),um=l(E(),1),s5=(0,um.jsxs)(pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,um.jsx)(pm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,um.jsx)(pm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var fm,mm,mw,ZB=u(()=>{"use strict";fm=l(se(),1),mm=l(E(),1),mw=(0,mm.jsxs)(fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mm.jsx)(fm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,mm.jsx)(fm.Path,{d:"M15 15L11.75 12.25V8"})]})});var gw,a5,tl,JB=u(()=>{"use strict";gw=l(se(),1),a5=l(E(),1),tl=(0,a5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a5.jsx)(gw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var hw,l5,gc,QB=u(()=>{"use strict";hw=l(se(),1),l5=l(E(),1),gc=(0,l5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l5.jsx)(hw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var gm,hm,c5,eH=u(()=>{"use strict";gm=l(se(),1),hm=l(E(),1),c5=(0,hm.jsxs)(gm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,hm.jsx)(gm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,hm.jsx)(gm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var bw,d5,p5,tH=u(()=>{"use strict";bw=l(se(),1),d5=l(E(),1),p5=(0,d5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d5.jsx)(bw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var xw,u5,f5,nH=u(()=>{"use strict";xw=l(se(),1),u5=l(E(),1),f5=(0,u5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u5.jsx)(xw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var rp,ip,sp,oH=u(()=>{"use strict";rp=l(se(),1),ip=l(E(),1),sp=(0,ip.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ip.jsx)(rp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,ip.jsx)(rp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,ip.jsx)(rp.Path,{d:"M5 19.25H12"})]})});var yw,m5,bm,rH=u(()=>{"use strict";yw=l(se(),1),m5=l(E(),1),bm=(0,m5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,m5.jsx)(yw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var iH=u(()=>{"use strict";xV();yV();wV();vV();_V();SV();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();VV();BV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eB();tB();nB();oB();rB();iB();sB();aB();lB();cB();dB();pB();uB();fB();mB();gB();hB();bB();xB();yB();wB();vB();_B();SB();kB();RB();CB();EB();TB();PB();IB();NB();MB();AB();OB();LB();DB();VB();BB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eH();tH();nH();oH();rH()});var Ge=u(()=>{"use strict";iH()});function h5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ise(document)),e.__wpStyleRuntime}function Pse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${g5}]`))if(n.getAttribute(g5)===t)return!0;return!1}function sH(e,t,n){if(!e.head)return;let o=h5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(g5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ise(e){let t=h5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)sH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nse(e,t){let n=h5();n.styles.set(e,t);for(let o of n.documents.keys())sH(o,e,t)}var g5,aH,lH=u(()=>{"use strict";g5="data-wp-hash";typeof process>"u",Nse("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");aH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var cH,hc,dH=u(()=>{"use strict";zi();cH=l(Ne(),1);lH();hc=(0,cH.forwardRef)(function({render:t,...n},o){return Jn({render:t,ref:o,props:_t({className:aH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var xm=u(()=>{"use strict";dH()});function pH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,ym.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var ym,vw,ww,uH,fH,mH=u(()=>{"use strict";ym=l(Ne(),1),vw=l(Te(),1);xm();ww=l(E(),1);uH=(0,ym.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,ww.jsx)(hc,{id:t,"aria-hidden":"true",render:(0,ww.jsx)("span",{ref:o}),children:(0,vw.sprintf)((0,vw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),fH=(0,ym.forwardRef)(function({className:t,shortcut:n},o){return(0,ww.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function gH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=rr.Children.toArray(e),s=(0,rr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,rr.isValidElement)(d)&&d.type===n);if(Mse&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function b5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,rr.useId)(),s=(0,rr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=gH(e,t),p=d?c??i:void 0,f=a.map((x,y)=>x??`${s}-${y}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:w,descriptionValidationToken:b}=t;return{contentChildren:rr.Children.map(e,x=>{if(!(0,rr.isValidElement)(x))return x;if(x.type===h)return x.props.id===p?x:(0,rr.cloneElement)(x,{id:p});if(x.type!==w)return x;let y=f[g++];return!b&&x.props.id===y?x:(0,rr.cloneElement)(x,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:p,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:p)}}}var rr,Mse,hH=u(()=>{"use strict";rr=l(Ne(),1),Mse=!1});var bH=u(()=>{"use strict";hH()});function y5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ose(document)),e.__wpStyleRuntime}function Ase(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${x5}]`))if(n.getAttribute(x5)===t)return!0;return!1}function xH(e,t,n){if(!e.head)return;let o=y5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ase(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(x5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ose(e){let t=y5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Lse(e,t){let n=y5();n.styles.set(e,t);for(let o of n.documents.keys())xH(o,e,t)}var x5,w5,yH=u(()=>{"use strict";x5="data-wp-hash";typeof process>"u",Lse("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');w5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var wH,$s,vH=u(()=>{"use strict";zi();Me();wH=l(Ne(),1);yH();Ti();$s=(0,wH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Jn({render:n,defaultTagName:"span",ref:i,props:_t(r,{className:X(w5.text,un.heading,un.p,w5[t],o)})})})});var ap=u(()=>{"use strict";vH()});function lp(e,t,n){return(0,_H.cloneElement)(e??t,{children:n})}var _H,v5=u(()=>{"use strict";_H=l(Ne(),1)});function S5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Vse(document)),e.__wpStyleRuntime}function Dse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_5}]`))if(n.getAttribute(_5)===t)return!0;return!1}function SH(e,t,n){if(!e.head)return;let o=S5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Dse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Vse(e){let t=S5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)SH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bse(e,t){let n=S5();n.styles.set(e,t);for(let o of n.documents.keys())SH(o,e,t)}var _5,kt,qi=u(()=>{"use strict";_5="data-wp-hash";typeof process>"u",Bse("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');kt={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function kH(e="anchor"){switch(e){case"available":return kt["is-width-available"];case"content":return kt["is-width-content"];case"lg":return kt["is-width-lg"];case"md":return kt["is-width-md"];case"sm":return kt["is-width-sm"];case"anchor":return kt["is-width-anchor"];default:return!1}}var RH=u(()=>{"use strict";qi()});function R5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fse(document)),e.__wpStyleRuntime}function Hse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${k5}]`))if(n.getAttribute(k5)===t)return!0;return!1}function CH(e,t,n){if(!e.head)return;let o=R5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(k5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fse(e){let t=R5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)CH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jse(e,t){let n=R5();n.styles.set(e,t);for(let o of n.documents.keys())CH(o,e,t)}var k5,C5,EH=u(()=>{"use strict";k5="data-wp-hash";typeof process>"u",jse("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");C5={slot:"_9e7887c25dedb459__slot"}});function zse(){return typeof document>"u"?null:document}function Use(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function E5(e){return e.setAttribute("aria-hidden","false"),e}function Wse(e){let t=e.createElement("div");return t.setAttribute(TH,""),C5.slot&&t.classList.add(C5.slot),e.body.appendChild(t),t}function _w(){if(typeof window>"u"||!Use()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=zse();if(!e||!e.body)return;if(Yi&&Yi.ownerDocument===e&&Yi.isConnected)return E5(Yi);let t=e.querySelector(`[${TH}]`);return t instanceof HTMLDivElement?(Yi=E5(t),Yi):(Yi?.isConnected&&Yi.remove(),Yi=E5(Wse(e)),Yi)}var TH,Yi,T5=u(()=>{"use strict";EH();TH="data-wp-compat-overlay-slot";Yi=null});var PH,IH=u(()=>{"use strict";PH={align:"start",sideOffset:8,collisionPadding:12}});function Sw({children:e}){return(0,MH.jsx)(sx,{direction:(0,NH.isRTL)()?"rtl":"ltr",children:e})}var NH,MH,P5=u(()=>{"use strict";ax();NH=l(Te(),1),MH=l(E(),1)});function AH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,cp.useRef)(null),i=e??r,[s,a]=(0,cp.useState)(t??!1),d=o??s;return(0,cp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,p){n?.(c,p),p.isCanceled||a(c)}}}var cp,OH=u(()=>{"use strict";cp=l(Ne(),1)});var LH,DH,VH,BH=u(()=>{"use strict";ii();LH=l(Ne(),1);T5();DH=l(E(),1),VH=(0,LH.forwardRef)(function({container:t,...n},o){return(0,DH.jsx)(Xt.Portal,{container:t===void 0?_w():t,...n,ref:o})})});function N5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gse(document)),e.__wpStyleRuntime}function $se(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${I5}]`))if(n.getAttribute(I5)===t)return!0;return!1}function HH(e,t,n){if(!e.head)return;let o=N5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($se(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Gse(e){let t=N5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)HH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qse(e,t){let n=N5();n.styles.set(e,t);for(let o of n.documents.keys())HH(o,e,t)}var I5,kw,M5=u(()=>{"use strict";I5="data-wp-hash";typeof process>"u",qse("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');kw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var FH,jH,zH,UH=u(()=>{"use strict";Me();ii();FH=l(Ne(),1);Cs();M5();jH=l(E(),1),zH=(0,FH.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,jH.jsx)(Xt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:X(Gn["box-sizing"],kw.positioner,n)})})});var WH,Rw,A5,$H=u(()=>{"use strict";Me();ii();WH=l(Ne(),1);BH();UH();v5();M5();Rw=l(E(),1),A5=(0,WH.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Rw.jsx)(Xt.Popup,{ref:s,className:X(kw.popup,r),...i,children:o}),d=lp(n,(0,Rw.jsx)(zH,{}),a);return lp(t,(0,Rw.jsx)(VH,{}),d)})});var GH,qH,O5,YH=u(()=>{"use strict";ii();GH=l(Ne(),1),qH=l(E(),1),O5=(0,GH.forwardRef)(function(t,n){return(0,qH.jsx)(Xt.Trigger,{ref:n,...t})})});function D5(e){return(0,L5.jsx)(Sw,{children:(0,L5.jsx)(Xt.Root,{...e})})}var L5,KH=u(()=>{"use strict";ii();P5();L5=l(E(),1)});var XH=u(()=>{"use strict";$H();YH();KH()});function B5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xse(document)),e.__wpStyleRuntime}function Kse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${V5}]`))if(n.getAttribute(V5)===t)return!0;return!1}function ZH(e,t,n){if(!e.head)return;let o=B5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Kse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(V5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Xse(e){let t=B5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ZH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zse(e,t){let n=B5();n.styles.set(e,t);for(let o of n.documents.keys())ZH(o,e,t)}var V5,bc,JH=u(()=>{"use strict";V5="data-wp-hash";typeof process>"u",Zse("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');bc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var QH,eF,xc,wm,tF=u(()=>{"use strict";zi();Me();QH=l(Ne(),1),eF=l(Te(),1);Cs();_f();JH();Ti();xc=l(E(),1),wm=(0,QH.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let p=r||/^_blank$/i.test(i??"");return Jn({render:s,defaultTagName:"a",ref:c,props:_t(d,{className:X(un.a,Gn["box-sizing"],Ka["outset-ring--focus-except-active"],n!=="unstyled"&&bc.link,n!=="unstyled"&&p&&bc["link-with-icon"],n!=="unstyled"&&bc[`is-${o}`],n==="unstyled"&&bc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,xc.jsxs)(xc.Fragment,{children:[p&&n!=="unstyled"?(0,xc.jsx)("span",{className:bc["link-contents"],children:t}):t,p&&(0,xc.jsx)("span",{className:bc["link-icon"],role:"img","aria-label":(0,eF.__)("(opens in a new tab)")})]})})})})});var H5=u(()=>{"use strict";tF()});function j5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qse(document)),e.__wpStyleRuntime}function Jse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${F5}]`))if(n.getAttribute(F5)===t)return!0;return!1}function nF(e,t,n){if(!e.head)return;let o=j5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Jse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qse(e){let t=j5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function eae(e,t){let n=j5();n.styles.set(e,t);for(let o of n.documents.keys())nF(o,e,t)}var F5,oF,rF=u(()=>{"use strict";F5="data-wp-hash";typeof process>"u",eae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");oF={stack:"_8e8e79c1a2eec43b__stack"}});var iF,tae,Vr,sF=u(()=>{"use strict";zi();iF=l(Ne(),1);rF();tae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Vr=(0,iF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&tae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Jn({render:s,ref:d,props:_t(a,{style:c,className:oF.stack})})})});var Cw=u(()=>{"use strict";sF()});function U5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oae(document)),e.__wpStyleRuntime}function nae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${z5}]`))if(n.getAttribute(z5)===t)return!0;return!1}function aF(e,t,n){if(!e.head)return;let o=U5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(nae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function oae(e){let t=U5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function rae(e,t){let n=U5();n.styles.set(e,t);for(let o of n.documents.keys())aF(o,e,t)}var z5,W5,lF=u(()=>{"use strict";z5="data-wp-hash";typeof process>"u",rae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");W5={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var cF,Br,st,dF=u(()=>{"use strict";Me();cF=l(Ne(),1);dR();Xa();XH();mH();lF();Br=l(E(),1),st=(0,cF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":p,"aria-keyshortcuts":f,...m},g){let h=X(W5["icon-button"],n),{descriptionId:w,targetProps:b}=pH({"aria-describedby":p,"aria-keyshortcuts":f,shortcut:d});return(0,Br.jsxs)(D5,{children:[(0,Br.jsxs)(O5,{ref:g,...b,disabled:r&&!i,render:(0,Br.jsx)(Qn,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Br.jsx)(pt,{icon:s,size:24,className:W5.icon}),d&&w&&(0,Br.jsx)(uH,{descriptionId:w,shortcut:d})]}),(0,Br.jsxs)(A5,{positioner:c,children:[t,d&&(0,Br.jsxs)(Br.Fragment,{children:[" ",(0,Br.jsx)(fH,{shortcut:d})]})]})]})})});var $5=u(()=>{"use strict";dF()});function q5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sae(document)),e.__wpStyleRuntime}function iae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${G5}]`))if(n.getAttribute(G5)===t)return!0;return!1}function pF(e,t,n){if(!e.head)return;let o=q5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(iae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function sae(e){let t=q5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)pF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function aae(e,t){let n=q5();n.styles.set(e,t);for(let o of n.documents.keys())pF(o,e,t)}var G5,uF,fF=u(()=>{"use strict";G5="data-wp-hash";typeof process>"u",aae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");uF={"button-link":"_536f317cc24e88ad__button-link"}});var mF,gF,hF,bF=u(()=>{"use strict";Me();mF=l(Ne(),1);H5();zx();fF();gF=l(E(),1),hF=(0,mF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,gF.jsx)(wm,{ref:a,variant:"unstyled",className:X(uF["button-link"],n!=="unstyled"&&Ao.button,Ao[`is-${t}`],Ao[`is-${n}`],Ao[`is-${o}`],r),...s,children:i})})});var xF,yF,Y5,wF=u(()=>{"use strict";xF=l(Ne(),1);cR();yF=l(E(),1),Y5=(0,xF.forwardRef)(function(t,n){return(0,yF.jsx)(Sf,{ref:n,...t})})});var NBe,vF=u(()=>{"use strict";bF();wF();Y5.displayName="ButtonLink.Icon";NBe=Object.assign(hF,{Icon:Y5})});function X5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cae(document)),e.__wpStyleRuntime}function lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${K5}]`))if(n.getAttribute(K5)===t)return!0;return!1}function _F(e,t,n){if(!e.head)return;let o=X5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(K5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cae(e){let t=X5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dae(e,t){let n=X5();n.styles.set(e,t);for(let o of n.documents.keys())_F(o,e,t)}var K5,dp,SF=u(()=>{"use strict";K5="data-wp-hash";typeof process>"u",dae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');dp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var kF,yc,Z5,RF=u(()=>{"use strict";Me();kF=l(Ne(),1);Ge();SF();ap();Xa();Ti();yc=l(E(),1),Z5=(0,kF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,yc.jsxs)($s,{ref:a,className:X(dp.badge,dp[`is-${t}-intent`],n),...s,render:r?(0,yc.jsx)(r.popover.Trigger,{className:X(dp["infotip-trigger"],un.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,yc.jsx)("span",{className:dp.label,children:o}),r&&(0,yc.jsx)(pt,{icon:Wf,size:16,"aria-hidden":"true",className:dp["infotip-icon"]})]});return r?(0,yc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var CF=u(()=>{"use strict";RF()});var EF=u(()=>{"use strict"});function Q5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&uae(document)),e.__wpStyleRuntime}function pae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${J5}]`))if(n.getAttribute(J5)===t)return!0;return!1}function TF(e,t,n){if(!e.head)return;let o=Q5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(pae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(J5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function uae(e){let t=Q5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function fae(e,t){let n=Q5();n.styles.set(e,t);for(let o of n.documents.keys())TF(o,e,t)}var J5,eE,PF=u(()=>{"use strict";J5="data-wp-hash";typeof process>"u",fae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");eE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function nE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gae(document)),e.__wpStyleRuntime}function mae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tE}]`))if(n.getAttribute(tE)===t)return!0;return!1}function IF(e,t,n){if(!e.head)return;let o=nE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(mae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function gae(e){let t=nE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)IF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function hae(e,t){let n=nE();n.styles.set(e,t);for(let o of n.documents.keys())IF(o,e,t)}var tE,Ki,oE=u(()=>{"use strict";tE="data-wp-hash";typeof process>"u",hae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');Ki={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var vm,_m,NF,MF=u(()=>{"use strict";Me();vm=l(Ne(),1);Ti();Cs();oE();_m=l(E(),1),NF=(0,vm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,_m.jsxs)("div",{ref:c,className:X(un.div,Gn["box-sizing"],Ki["input-layout"],Ki[`is-size-${r}`],o&&Ki["is-disabled"],i&&Ki["is-borderless"],t),...d,children:[vm.Children.count(s)>0&&(0,_m.jsx)("div",{className:Ki["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,vm.Children.count(a)>0&&(0,_m.jsx)("div",{className:Ki["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var AF,OF,rE,LF=u(()=>{"use strict";Me();AF=l(Ne(),1);oE();OF=l(E(),1),rE=(0,AF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,OF.jsx)("div",{ref:r,className:X(Ki["input-layout-slot"],Ki[`is-padding-${t}`],n),...o})});rE.displayName="InputLayout.Slot"});var si,pp=u(()=>{"use strict";MF();LF();si=Object.assign(NF,{Slot:rE})});function DF(e){return e==null?"":String(e)}function VF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,up.useRef)(null),[c,p]=(0,up.useState)(()=>DF(o));(0,up.useEffect)(()=>{let g=d.current;if(!a||!g)return;p(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>p(g.value))},{ownerDocument:w}=g;return w.addEventListener("reset",h),()=>w.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&p(g),i?.(g,h)},m=a?c:DF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var up,BF=u(()=>{"use strict";up=l(Ne(),1)});var HF,FF,iE,nl,jF=u(()=>{"use strict";bx();Me();HF=l(tr(),1),FF=l(Ne(),1);Ti();_f();PF();pp();BF();iE=l(E(),1),nl=(0,FF.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:p,...f}=VF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,HF.useMergeRefs)([c,p]);return(0,iE.jsx)(si,{className:X(eE.layout,Ka["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,iE.jsx)(ff,{ref:m,className:X(un.input,eE.input),...f,...d})})})});var Ew=u(()=>{"use strict";jF()});function aE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&xae(document)),e.__wpStyleRuntime}function bae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sE}]`))if(n.getAttribute(sE)===t)return!0;return!1}function zF(e,t,n){if(!e.head)return;let o=aE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(bae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function xae(e){let t=aE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)zF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function yae(e,t){let n=aE();n.styles.set(e,t);for(let o of n.documents.keys())zF(o,e,t)}var sE,UF,WF=u(()=>{"use strict";sE="data-wp-hash";typeof process>"u",yae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");UF={"search-icon":"c77daded24059704__search-icon"}});function cE(){return(0,lE.jsx)(si.Slot,{padding:"minimal",children:(0,lE.jsx)(pt,{icon:fc,className:UF["search-icon"]})})}var lE,$F=u(()=>{"use strict";Ge();Xa();pp();WF();lE=l(E(),1)});var GF=u(()=>{"use strict";$F()});function pE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vae(document)),e.__wpStyleRuntime}function wae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dE}]`))if(n.getAttribute(dE)===t)return!0;return!1}function qF(e,t,n){if(!e.head)return;let o=pE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vae(e){let t=pE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)qF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _ae(e,t){let n=pE();n.styles.set(e,t);for(let o of n.documents.keys())qF(o,e,t)}var dE,wc,YF=u(()=>{"use strict";dE="data-wp-hash";typeof process>"u",_ae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");wc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var KF,uE,Sae,XF,ZF=u(()=>{"use strict";Me();Mr();KF=l(Ne(),1);Cs();Cw();uE=l(E(),1),Sae=e=>(0,uE.jsx)(Vr,{...e,direction:"column",gap:"sm"}),XF=(0,KF.forwardRef)(function({className:t,render:n=Sae,...o},r){return(0,uE.jsx)(Kt.Root,{ref:r,className:X(Gn["box-sizing"],t),render:n,...o})})});var JF,QF,ej,tj=u(()=>{"use strict";Mr();JF=l(Ne(),1),QF=l(E(),1),ej=(0,JF.forwardRef)(function(t,n){return(0,QF.jsx)(Kt.Item,{ref:n,...t})})});function mE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rae(document)),e.__wpStyleRuntime}function kae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fE}]`))if(n.getAttribute(fE)===t)return!0;return!1}function nj(e,t,n){if(!e.head)return;let o=mE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rae(e){let t=mE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cae(e,t){let n=mE();n.styles.set(e,t);for(let o of n.documents.keys())nj(o,e,t)}var fE,Xi,Sm=u(()=>{"use strict";fE="data-wp-hash";typeof process>"u",Cae("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');Xi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var oj,gE,rj,ij=u(()=>{"use strict";Me();Mr();oj=l(Ne(),1);Sm();xm();gE=l(E(),1),rj=(0,oj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,gE.jsx)(Kt.Label,{ref:i,className:X(Xi.label,o&&Xi[`is-${o}`],t),...r});return n?(0,gE.jsx)(hc,{render:s}):s})});var sj,aj,lj,cj=u(()=>{"use strict";Me();Mr();sj=l(Ne(),1);Ti();Sm();aj=l(E(),1),lj=(0,sj.forwardRef)(function({className:t,...n},o){return(0,aj.jsx)(Kt.Description,{ref:o,className:X(un.p,Xi.description,t),...n})})});var dj,pj,ol,uj,fj=u(()=>{"use strict";Me();Mr();dj=l(Ne(),1),pj=l(Te(),1);Sm();xm();ol=l(E(),1),uj=(0,dj.forwardRef)(function({className:t,...n},o){return(0,ol.jsxs)(ol.Fragment,{children:[(0,ol.jsx)(hc,{render:(0,ol.jsx)(Kt.Description,{}),children:(0,pj.__)("More details follow the field.")}),(0,ol.jsx)("div",{ref:o,className:X(Xi.description,t),...n})]})})});var mj,gj,hj,bj=u(()=>{"use strict";Mr();mj=l(Ne(),1),gj=l(E(),1),hj=(0,mj.forwardRef)(function(t,n){return(0,gj.jsx)(Kt.Control,{ref:n,...t})})});var xj,hE,yj=u(()=>{"use strict";zi();Me();xj=l(Ne(),1);Sm();hE=(0,xj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Jn({defaultTagName:"span",render:n,ref:i,props:_t(r,{className:X(Xi.label,o&&Xi[`is-${o}`],t)})})});hE.displayName="Field.VisualLabel"});var Zt={};jt(Zt,{Control:()=>hj,Description:()=>lj,Details:()=>uj,Item:()=>ej,Label:()=>rj,Root:()=>XF,VisualLabel:()=>hE});var wj=u(()=>{"use strict";ZF();tj();ij();cj();fj();bj();yj()});var vj,_j,km,bE=u(()=>{"use strict";Zn();Me();vj=l(Ne(),1);qi();_j=l(E(),1),km=(0,vj.forwardRef)(function({className:t,children:n,...o},r){return(0,_j.jsx)(it.Group,{className:X(kt.group,t),ref:r,...o,children:n})})});var Sj,xE,Rm,yE=u(()=>{"use strict";Zn();Me();Sj=l(Ne(),1);ap();qi();xE=l(E(),1),Rm=(0,Sj.forwardRef)(function({className:t,children:n,...o},r){return(0,xE.jsx)($s,{variant:"heading-sm",className:X(kt["group-label"],t),render:(0,xE.jsx)(it.GroupLabel,{ref:r,...o}),children:n})})});var kj,Rj,Cj,vc,Tw=u(()=>{"use strict";Me();kj=l(Ne(),1);ap();qi();Rj=l(E(),1),Cj=Symbol(),vc=(0,kj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,Rj.jsx)($s,{ref:n,variant:"body-sm",className:X(kt["item-description"],o),...i})})});var Ej,wE,_c,Pw=u(()=>{"use strict";Zn();Me();Ej=l(Ne(),1);ap();qi();wE=l(E(),1),_c=(0,Ej.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,wE.jsx)($s,{ref:i,variant:"body-md",render:(0,wE.jsx)(it.ItemText,{render:o}),className:X(kt["item-label"],n),...r,children:t})})});var Tj,fp,Eae,Pj,Ij=u(()=>{"use strict";Zn();Me();Tj=l(Ne(),1);Ge();bH();Ti();qi();Cs();Xa();Tw();Pw();fp=l(E(),1),Eae={Label:_c,Description:vc,descriptionValidationToken:Cj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Pj=(0,Tj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:p,itemAriaProps:f}=b5(r,Eae,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,fp.jsxs)(it.Item,{className:X(un.div,Gn["box-sizing"],kt.item,o==="small"&&kt["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,fp.jsx)("span",{className:kt["item-icon"],children:(0,fp.jsx)(pt,{icon:If,className:kt["item-indicator-icon"],size:20})}),(0,fp.jsx)("div",{className:kt["item-text"],children:p})]})})});var Nj,Mj,Iw,vE=u(()=>{"use strict";Zn();Nj=l(Ne(),1);T5();Mj=l(E(),1),Iw=(0,Nj.forwardRef)(function({container:t,...n},o){return(0,Mj.jsx)(it.Portal,{container:t===void 0?_w():t,...n,ref:o})})});function SE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Pae(document)),e.__wpStyleRuntime}function Tae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_E}]`))if(n.getAttribute(_E)===t)return!0;return!1}function Aj(e,t,n){if(!e.head)return;let o=SE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Tae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_E,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Pae(e){let t=SE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Aj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Iae(e,t){let n=SE();n.styles.set(e,t);for(let o of n.documents.keys())Aj(o,e,t)}var _E,Nw,kE=u(()=>{"use strict";_E="data-wp-hash";typeof process>"u",Iae("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Nw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Oj,Lj,Mw,RE=u(()=>{"use strict";Me();Zn();Oj=l(Ne(),1);Cs();qi();kE();IH();Lj=l(E(),1),Mw=(0,Oj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Lj.jsx)(it.Positioner,{...PH,...o,alignItemWithTrigger:n,ref:r,className:X(Gn["box-sizing"],Nw.positioner,n&&kt["is-align-item-with-trigger"],t)})})});var Dj,Cm,Vj,Bj=u(()=>{"use strict";Zn();Me();Dj=l(Ne(),1);vE();RE();v5();qi();RH();kE();Cm=l(E(),1),Vj=(0,Dj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Cm.jsx)(it.Popup,{ref:a,className:X(kt.popup,kH(r),t),...s,children:(0,Cm.jsx)(it.List,{className:X(kt["list-chrome"],kt["list-scroller"],Nw.list),children:i})}),c=lp(o,(0,Cm.jsx)(Mw,{}),d);return lp(n,(0,Cm.jsx)(Iw,{}),c)})});function Hj(e){let t=AH(e);return(0,CE.jsx)(Sw,{children:(0,CE.jsx)(it.Root,{...e,...t})})}var CE,Fj=u(()=>{"use strict";Zn();P5();OH();CE=l(E(),1)});var jj,zj,Aw,EE=u(()=>{"use strict";Zn();Me();jj=l(Ne(),1);qi();zj=l(E(),1),Aw=(0,jj.forwardRef)(function({className:t,orientation:n,...o},r){return(0,zj.jsx)(it.Separator,{ref:r,className:X(kt.separator,t),...o})})});var Uj,Wj,mp,$j,Gj=u(()=>{"use strict";Zn();Me();Uj=l(Ne(),1);Ge();Wj=l(Te(),1);_f();YF();pp();Xa();mp=l(E(),1),$j=(0,Uj.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,Wj.__)("Select"),...s},a){return(0,mp.jsx)(si,{className:X(Ka["outset-ring--focus-within-except-active"],wc["trigger-wrapper"],o==="minimal"&&wc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,mp.jsxs)(it.Trigger,{...s,className:X(wc.trigger,o==="minimal"&&wc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,mp.jsx)(it.Value,{placeholder:i,className:wc["trigger-value"],children:r}),(0,mp.jsx)(pt,{className:wc["trigger-caret"],icon:nr,size:18})]})})})});var ai={};jt(ai,{Group:()=>km,GroupLabel:()=>Rm,Item:()=>Pj,ItemDescription:()=>vc,ItemLabel:()=>_c,Popup:()=>Vj,Portal:()=>Iw,Positioner:()=>Mw,Root:()=>Hj,Separator:()=>Aw,Trigger:()=>$j});var qj=u(()=>{"use strict";bE();yE();Ij();Tw();Pw();Bj();vE();RE();Fj();EE();Gj()});function PE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mae(document)),e.__wpStyleRuntime}function Nae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${TE}]`))if(n.getAttribute(TE)===t)return!0;return!1}function Yj(e,t,n){if(!e.head)return;let o=PE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(TE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mae(e){let t=PE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Yj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Aae(e,t){let n=PE();n.styles.set(e,t);for(let o of n.documents.keys())Yj(o,e,t)}var TE,IE,Kj=u(()=>{"use strict";TE="data-wp-hash";typeof process>"u",Aae("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");IE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Oae(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Lw,gp,Ow,Em,Dw,Xj=u(()=>{"use strict";Me();Lw=l(tr(),1),gp=l(Ne(),1),Ow=l(Te(),1);Ge();$5();Ew();pp();GF();Kj();Em=l(E(),1);Dw=(0,gp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Ow.__)("Search"),autoComplete:r="off",...i},s){let a=(0,gp.useRef)(null),d=(0,Lw.useMergeRefs)([a,s]),[c,p]=(0,gp.useState)(!1);(0,Lw.useIsomorphicLayoutEffect)(()=>{p(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),Oae(m))};return(0,Em.jsx)(nl,{ref:d,type:"search",className:X(IE["search-input"],t),"aria-label":n??(c?void 0:(0,Ow.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Em.jsx)(cE,{}),suffix:(0,Em.jsx)(si.Slot,{padding:"minimal",className:IE["clear-slot"],children:(0,Em.jsx)(st,{icon:Bs,label:(0,Ow.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var Zj=u(()=>{"use strict";Xj()});function ME(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dae(document)),e.__wpStyleRuntime}function Lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${NE}]`))if(n.getAttribute(NE)===t)return!0;return!1}function Jj(e,t,n){if(!e.head)return;let o=ME(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(NE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dae(e){let t=ME();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Jj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vae(e,t){let n=ME();n.styles.set(e,t);for(let o of n.documents.keys())Jj(o,e,t)}var NE,rl,Qj=u(()=>{"use strict";NE="data-wp-hash";typeof process>"u",Vae("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');rl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var ez,Sc,Gs,Bae,Hae,Vw,tz=u(()=>{"use strict";Uk();Me();ez=l(Ne(),1),Sc=l(se(),1);Cs();Qj();Gs=l(E(),1),Bae=(0,Gs.jsx)(Sc.SVG,{className:X(rl.label,rl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Gs.jsx)(Sc.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Hae=(0,Gs.jsx)(Sc.SVG,{className:X(rl.label,rl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Gs.jsx)(Sc.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Vw=(0,ez.forwardRef)(function({className:t,...n},o){return(0,Gs.jsxs)(xf.Root,{ref:o,className:X(Gn["box-sizing"],rl.root,t),...n,children:[(0,Gs.jsxs)("span",{className:rl.labels,children:[Bae,Hae]}),(0,Gs.jsx)(xf.Thumb,{className:rl.thumb})]})})});var nz=u(()=>{"use strict";tz()});function OE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jae(document)),e.__wpStyleRuntime}function Fae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${AE}]`))if(n.getAttribute(AE)===t)return!0;return!1}function oz(e,t,n){if(!e.head)return;let o=OE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Fae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(AE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function jae(e){let t=OE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function zae(e,t){let n=OE();n.styles.set(e,t);for(let o of n.documents.keys())oz(o,e,t)}var AE,LE,rz=u(()=>{"use strict";AE="data-wp-hash";typeof process>"u",zae("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");LE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var VE,DE,Uae,Bw,iz=u(()=>{"use strict";zi();Me();VE=l(Ne(),1);rz();Ew();Ti();DE=l(E(),1),Uae=(0,VE.forwardRef)(function({render:t,...n},o){return Jn({render:t,defaultTagName:"textarea",ref:o,props:n})}),Bw=(0,VE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,DE.jsx)(nl,{ref:p,className:X(LE.wrapper,t),style:a,render:(0,DE.jsx)(Uae,{className:X(un.textarea,LE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var sz=u(()=>{"use strict";iz()});var il=u(()=>{"use strict";wj();Ew();pp();qj();Zj();nz();sz()});var az=u(()=>{"use strict"});function HE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$ae(document)),e.__wpStyleRuntime}function Wae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${BE}]`))if(n.getAttribute(BE)===t)return!0;return!1}function lz(e,t,n){if(!e.head)return;let o=HE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Wae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function $ae(e){let t=HE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gae(e,t){let n=HE();n.styles.set(e,t);for(let o of n.documents.keys())lz(o,e,t)}var BE,cz,dz=u(()=>{"use strict";BE="data-wp-hash";typeof process>"u",Gae("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");cz={root:"df5861c8fb684609__root"}});var pz,kc,Tm,uz=u(()=>{"use strict";Me();pz=l(Ne(),1);il();dz();kc=l(E(),1),Tm=(0,pz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,kc.jsxs)(Zt.Root,{className:X(cz.root,t),children:[(0,kc.jsx)(Zt.Label,{hideFromVision:i,children:n}),(0,kc.jsx)(nl,{ref:a,...s}),o&&(0,kc.jsx)(Zt.Description,{children:o}),r&&(0,kc.jsx)(Zt.Details,{children:r})]})})});var fz=u(()=>{"use strict";uz()});var mz=u(()=>{"use strict"});var gz,hz,Pm,FE=u(()=>{"use strict";gz=l(Ne(),1);il();hz=l(E(),1),Pm=(0,gz.forwardRef)(function(t,n){return(0,hz.jsx)(ai.Item,{ref:n,...t})})});var bz,xz,Im,jE=u(()=>{"use strict";bz=l(Ne(),1);il();xz=l(E(),1),Im=(0,bz.forwardRef)(function(t,n){return(0,xz.jsx)(ai.Trigger,{ref:n,...t})})});var yz,Hr,qae,wz,vz=u(()=>{"use strict";zi();yz=l(Ne(),1);il();FE();jE();Hr=l(E(),1),qae=(0,Hr.jsx)(Im,{}),wz=(0,yz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:p="default",trigger:f,...m},g){let h=Jn({render:f??qae,ref:g,props:{placeholder:d,size:p}});return(0,Hr.jsxs)(Zt.Root,{className:t,children:[(0,Hr.jsx)(Zt.Label,{hideFromVision:a,children:r}),(0,Hr.jsxs)(ai.Root,{items:o,...m,children:[h,(0,Hr.jsx)(ai.Popup,{width:c,children:n!==void 0?n:o?.map(w=>(0,Hr.jsxs)(Pm,{value:w,label:w.label,disabled:w.disabled,children:[(0,Hr.jsx)(ai.ItemLabel,{children:w.label}),w.description?(0,Hr.jsx)(ai.ItemDescription,{children:w.description}):null]},w.value??"null"))})]}),i&&(0,Hr.jsx)(Zt.Description,{children:i}),s&&(0,Hr.jsx)(Zt.Details,{children:s})]})})});var _z,Sz=u(()=>{"use strict";vz();bE();yE();Tw();Pw();EE();FE();jE();Im.displayName="SelectControl.Trigger";km.displayName="SelectControl.Group";Rm.displayName="SelectControl.GroupLabel";Pm.displayName="SelectControl.Item";_c.displayName="SelectControl.ItemLabel";vc.displayName="SelectControl.ItemDescription";_z=Object.assign(wz,{Trigger:Im,Group:km,GroupLabel:Rm,Item:Pm,ItemLabel:_c,ItemDescription:vc,Separator:Aw})});function UE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kae(document)),e.__wpStyleRuntime}function Yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${zE}]`))if(n.getAttribute(zE)===t)return!0;return!1}function kz(e,t,n){if(!e.head)return;let o=UE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(zE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kae(e){let t=UE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xae(e,t){let n=UE();n.styles.set(e,t);for(let o of n.documents.keys())kz(o,e,t)}var zE,Nm,Rz=u(()=>{"use strict";zE="data-wp-hash";typeof process>"u",Xae("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Nm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Hw,Fr,Zae,Jae,WE,Cz=u(()=>{"use strict";Me();Hw=l(Ne(),1);il();Cw();Rz();Fr=l(E(),1),Zae=(0,Fr.jsx)(Vr,{gap:"sm",align:"start"}),Jae=({isStack:e,...t})=>e?(0,Fr.jsx)(Vr,{direction:"column",gap:"xs",...t}):(0,Fr.jsx)(Hw.Fragment,{...t}),WE=(0,Hw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,Fr.jsxs)(Zt.Root,{name:s,className:X(Nm.root,i),render:Zae,children:[(0,Fr.jsx)("div",{className:Nm["switch-wrapper"],children:(0,Fr.jsx)(Vw,{ref:d,className:Nm.switch,...a})}),(0,Fr.jsxs)(Jae,{isStack:c,children:[(0,Fr.jsx)(Zt.Label,{variant:"plain",hideFromVision:r,className:Nm.label,children:t}),n&&(0,Fr.jsx)(Zt.Description,{children:n}),o&&(0,Fr.jsx)(Zt.Details,{children:o})]})]})})});var Ez=u(()=>{"use strict";Cz()});var Tz,Rc,$E,Pz=u(()=>{"use strict";Tz=l(Ne(),1);il();Rc=l(E(),1),$E=(0,Tz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Rc.jsxs)(Zt.Root,{className:t,children:[(0,Rc.jsx)(Zt.Label,{hideFromVision:i,children:n}),(0,Rc.jsx)(Bw,{ref:a,...s}),o&&(0,Rc.jsx)(Zt.Description,{children:o}),r&&(0,Rc.jsx)(Zt.Details,{children:r})]})})});var Iz=u(()=>{"use strict";Pz()});var Nz=u(()=>{"use strict"});var Mz=u(()=>{"use strict"});var Az=u(()=>{"use strict";Nz();Mz()});var Oz=u(()=>{"use strict";il();az();fz();mz();Sz();Ez();Iz();Az()});var Lz=u(()=>{"use strict"});var Gt=u(()=>{"use strict";CF();dR();vF();EF();Oz();Xa();$5();H5();Lz();rR();Cw();ap();xm()});var ot=bt((vUe,Dz)=>{"use strict";Dz.exports=window.wp.components});var Fw=bt((_Ue,Vz)=>{"use strict";Vz.exports=window.wp.commands});var fo=bt((SUe,Bz)=>{"use strict";Bz.exports=window.wp.notices});var GE=bt((kUe,Hz)=>{"use strict";Hz.exports=window.wp.plugins});var Fz,hp,jw=u(()=>{"use strict";Fz=l(D(),1),hp=(0,Fz.createContext)({})});function zz({title:e,...t}){let n=(0,jz.useMemo)(()=>({title:e}),[e]);return(0,qE.jsx)(Xn.Root,{...t,children:(0,qE.jsx)(hp.Provider,{value:n,children:t.children})})}var jz,qE,Uz=u(()=>{"use strict";$a();jz=l(D(),1);jw();qE=l(E(),1)});var Wz,Gz,$z,qz=u(()=>{"use strict";Wz=l(D(),1);$a();Gz=l(E(),1),$z=(0,Wz.forwardRef)(function(t,n){return(0,Gz.jsx)(Xn.Trigger,{ref:n,...t})})});var Zi,Mm=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Zi={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var zw,Am,Yz,Kz=u(()=>{"use strict";zw=l(D(),1);Me();$a();Mm();jw();Am=l(E(),1),Yz=(0,zw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,zw.useContext)(hp);return(0,Am.jsxs)(Xn.Portal,{children:[(0,Am.jsx)(Xn.Backdrop,{className:Zi.backdrop}),(0,Am.jsx)(Xn.Popup,{ref:i,className:X(Zi.popup,t,n&&Zi[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var Xz,Jz,Zz,Qz=u(()=>{"use strict";Xz=l(D(),1);Me();Mm();Jz=l(E(),1),Zz=(0,Xz.forwardRef)(function({className:t,...n},o){return(0,Jz.jsx)("div",{ref:o,className:X(Zi.header,t),...n})})});var Uw,tU,eU,nU=u(()=>{"use strict";Uw=l(D(),1);$a();Mm();jw();tU=l(E(),1),eU=(0,Uw.forwardRef)(function(t,n){let{title:o}=(0,Uw.useContext)(hp);return(0,tU.jsx)(Xn.Title,{ref:n,className:Zi.heading,...t,children:o})})});var oU,rU,YE,iU,sU=u(()=>{"use strict";oU=l(D(),1);$a();Ge();rU=l(Te(),1);Gt();YE=l(E(),1),iU=(0,oU.forwardRef)(function(t,n){return(0,YE.jsx)(Xn.Close,{ref:n,render:(0,YE.jsx)(st,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:GR,label:(0,rU.__)("Close","wpds")})})})});var aU,KE,lU,cU=u(()=>{"use strict";aU=l(D(),1);$a();Gt();KE=l(E(),1),lU=(0,aU.forwardRef)(function({render:t,...n},o){return(0,KE.jsx)(Xn.Close,{ref:o,render:(0,KE.jsx)(Qn,{render:t}),...n})})});var dU,uU,pU,fU=u(()=>{"use strict";dU=l(D(),1);Me();Mm();uU=l(E(),1),pU=(0,dU.forwardRef)(function({className:t,children:n,...o},r){return(0,uU.jsx)("div",{ref:r,className:X(Zi.footer,t),...o,children:n})})});var qs={};jt(qs,{Action:()=>lU,CloseIcon:()=>iU,Footer:()=>pU,Header:()=>Zz,Heading:()=>eU,Popup:()=>Yz,Root:()=>zz,Trigger:()=>$z});var mU=u(()=>{"use strict";Uz();qz();Kz();Qz();nU();sU();cU();fU()});var gU=u(()=>{"use strict"});var Ji,bp=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ww={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var hU=u(()=>{"use strict"});var Ys,ZE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Ys={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var bU,xU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}bU={input:"d-Zr1W-input"}});var Ks,JE=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Ks={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function wU(){return(0,$w.useContext)(yU)}function QE({type:e,children:t}){return t==null?null:(0,vU.jsx)(yU.Provider,{value:e,children:t})}var $w,vU,yU,e2=u(()=>{"use strict";$w=l(D(),1),vU=l(E(),1),yU=(0,$w.createContext)(null)});var _U,Om,SU,kU=u(()=>{"use strict";Me();_U=l(D(),1);bp();JE();e2();Om=l(E(),1),SU=(0,_U.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Om.jsxs)("div",{ref:c,className:X(Ji["box-sizing"],Ks["input-layout"],Ks[`is-size-${r}`],o&&Ks["is-disabled"],i&&Ks["is-borderless"],t),...d,children:[(0,Om.jsx)(QE,{type:"prefix",children:s}),n,(0,Om.jsx)(QE,{type:"suffix",children:a})]})})});var RU,CU,t2,EU=u(()=>{"use strict";Me();RU=l(D(),1);JE();e2();CU=l(E(),1),t2=(0,RU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=wU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,CU.jsx)("div",{ref:i,className:X(Ks["input-layout-slot"],Ks[`is-${a}`],n!=="default"&&Ks[`is-padding-${n}`],o),...r})});t2.displayName="InputLayout.Slot"});var Gw,qw=u(()=>{"use strict";kU();EU();Gw=Object.assign(SU,{Slot:t2})});var TU,n2,o2,PU=u(()=>{"use strict";bx();Me();TU=l(D(),1);XE();xU();qw();n2=l(E(),1),o2=(0,TU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,n2.jsx)(Gw,{className:X(Ww["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,n2.jsx)(ff,{ref:a,className:bU.input,...s})})})});var r2=u(()=>{"use strict";PU()});var IU,NU=u(()=>{"use strict";IU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var sl,MU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}sl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var AU=u(()=>{"use strict"});var Yw,OU=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Yw={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var LU,tle,mo,DU=u(()=>{"use strict";LU=l(D(),1);zi();Me();OU();tle=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,mo=(0,LU.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=X(Yw.stack,Yw[`is-direction-${t}`],Yw[`is-${i}`]),p={"--wp-ui-stack-gap":tle(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Jn({render:s,ref:d,props:_t({style:p,className:c},a)})})});var i2=u(()=>{"use strict";DU()});var VU,s2,nle,BU,HU=u(()=>{"use strict";Me();Mr();VU=l(D(),1);bp();i2();s2=l(E(),1),nle=e=>(0,s2.jsx)(mo,{...e,direction:"column",gap:2}),BU=(0,VU.forwardRef)(function({className:t,render:n=nle,...o},r){return(0,s2.jsx)(Kt.Root,{ref:r,className:X(Ji["box-sizing"],t),render:n,...o})})});var Lm,a2=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Lm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var FU,zU,jU,UU=u(()=>{"use strict";Me();Mr();FU=l(D(),1);a2();zU=l(E(),1),jU=(0,FU.forwardRef)(function({className:t,variant:n,...o},r){return(0,zU.jsx)(Kt.Label,{ref:r,className:X(Lm.label,n&&Lm[`is-${n}`],t),...o})})});var WU,GU,$U,qU=u(()=>{"use strict";Me();Mr();WU=l(D(),1);a2();GU=l(E(),1),$U=(0,WU.forwardRef)(function({className:t,...n},o){return(0,GU.jsx)(Kt.Description,{ref:o,className:X(Lm.description,t),...n})})});var YU=u(()=>{"use strict"});var KU=u(()=>{"use strict"});var XU=u(()=>{"use strict"});var ZU,JU,s$e,QU=u(()=>{"use strict";Ek();ZU=l(D(),1),JU=l(E(),1),s$e=(0,ZU.forwardRef)(function(t,n){return(0,JU.jsx)(Ck,{ref:n,...t})})});var eW,Dm,tW,nW=u(()=>{"use strict";Zn();Me();eW=l(D(),1);Ge();Gt();ZE();bp();Dm=l(E(),1),tW=(0,eW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Dm.jsxs)(it.Item,{className:X(Ji["box-sizing"],Ys.item,Ys["is-default"],Ys[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Dm.jsx)(pt,{icon:If,className:X(Ys["item-indicator-icon"]),size:o==="small"?20:24}),(0,Dm.jsx)(it.ItemText,{children:r})]})})});var oW,rW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}oW={positioner:"wLaC4W-positioner"}});var iW,sW,Cc,aW,lW=u(()=>{"use strict";Zn();Me();iW=l(D(),1),sW=l(Jc(),1);ZE();bp();rW();NU();Cc=l(E(),1),aW=(0,iW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Cc.jsx)(it.Portal,{children:(0,Cc.jsx)(it.Positioner,{...IU,alignItemWithTrigger:!1,style:o,className:X(Ji["box-sizing"],oW.positioner,t),children:(0,Cc.jsx)(sW.ThemeProvider,{children:(0,Cc.jsx)(it.Popup,{ref:i,className:Ys.popup,...r,children:(0,Cc.jsx)(it.List,{className:Ys.list,children:(0,Cc.jsx)("div",{className:Ys["list-scrollable-container"],children:n})})})})})})})});function cW(e){return(0,dW.jsx)(it.Root,{...e})}var dW,pW=u(()=>{"use strict";Zn();dW=l(E(),1)});var uW,xp,fW,mW=u(()=>{"use strict";Zn();Me();uW=l(D(),1);Ge();Gt();XE();MU();qw();xp=l(E(),1),fW=(0,uW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,xp.jsx)(Gw,{className:X(Ww["outset-ring--focus-within-except-active"],sl["trigger-wrapper"],o==="minimal"&&sl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,xp.jsxs)(it.Trigger,{...i,className:X(sl.trigger,o==="minimal"&&sl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,xp.jsx)(it.Value,{className:a=>X(sl["trigger-value"],a.value===""&&sl["is-placeholder"]),children:r}),(0,xp.jsx)(pt,{className:sl["trigger-caret"],icon:nr,size:18})]})})})});var al={};jt(al,{Item:()=>tW,Popup:()=>aW,Root:()=>cW,Trigger:()=>fW});var gW=u(()=>{"use strict";nW();lW();pW();mW()});var l2,hW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}l2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Kw,c2,ile,z$e,bW=u(()=>{"use strict";Me();Kw=l(D(),1);zi();hW();r2();c2=l(E(),1),ile=(e,t)=>function(o){return typeof e=="function"?e(_t(o,t)):(0,Kw.cloneElement)(e,_t(o,t))},z$e=(0,Kw.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},p){return(0,c2.jsx)(o2,{className:X(l2.wrapper,t),style:a,render:ile(i||(f=>(0,c2.jsx)("textarea",{...f})),{className:l2.textarea,ref:p,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var Xw=u(()=>{"use strict";hU();AU();YU();KU();r2();qw();XU();QU();gW();bW()});var xW=u(()=>{"use strict"});function yW({className:e,label:t,description:n,children:o}){return(0,Vm.jsxs)(BU,{className:e,children:[(0,Vm.jsx)(jU,{children:t}),o,n&&(0,Vm.jsx)($U,{children:n})]})}var Vm,wW=u(()=>{"use strict";HU();UU();qU();Vm=l(E(),1)});var vW=u(()=>{"use strict"});var _W=u(()=>{"use strict"});var Zw,d2,SW,p2=u(()=>{"use strict";Zw=l(D(),1),d2=(0,Zw.createContext)(void 0),SW=()=>(0,Zw.useContext)(d2)});var kW,RW,Bm,u2=u(()=>{"use strict";kW=l(D(),1);Xw();p2();RW=l(E(),1),Bm=(0,kW.forwardRef)(function({size:t,...n},o){let r=SW(),i=t??r;return(0,RW.jsx)(al.Item,{size:i,ref:o,...n})})});var CW,ll,EW,TW=u(()=>{"use strict";CW=l(D(),1);Xw();wW();p2();u2();ll=l(E(),1),EW=(0,CW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,ll.jsx)(yW,{className:t,label:r,description:i,children:(0,ll.jsxs)(al.Root,{items:o,inputRef:c,...d,children:[(0,ll.jsx)(al.Trigger,{size:s,children:a}),(0,ll.jsx)(al.Popup,{children:(0,ll.jsx)(d2.Provider,{value:s,children:n||o?.map(p=>(0,ll.jsx)(Bm,{value:p.value,label:p.label,disabled:p.disabled,children:p.label},p.value))})})]})})})});var gGe,PW=u(()=>{"use strict";TW();u2();Bm.displayName="SelectControl.Item";gGe=Object.assign(EW,{Item:Bm})});var IW=u(()=>{"use strict"});var NW=u(()=>{"use strict";Xw();xW();vW();_W();PW();IW()});var MW=u(()=>{"use strict"});var f2,AW=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}f2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var OW,LW,Hm,DW,VW=u(()=>{"use strict";OW=l(D(),1);Me();ii();LW=l(Jc(),1);bp();AW();Hm=l(E(),1),DW=(0,OW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Hm.jsx)(Xt.Portal,{children:(0,Hm.jsx)(Xt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:X(Ji["box-sizing"],i,f2.positioner),children:(0,Hm.jsx)(LW.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Hm.jsx)(Xt.Popup,{ref:d,className:f2.popup,...a,children:r})})})})})});var BW,FW,HW,jW=u(()=>{"use strict";BW=l(D(),1);ii();FW=l(E(),1),HW=(0,BW.forwardRef)(function({children:t,...n},o){return(0,FW.jsx)(Xt.Trigger,{ref:o,...n,children:t})})});function zW(e){return(0,UW.jsx)(Xt.Root,{...e})}var UW,WW=u(()=>{"use strict";ii();UW=l(E(),1)});function $W({children:e,...t}){return(0,GW.jsx)(Xt.Provider,{...t,children:e})}var GW,qW=u(()=>{"use strict";ii();GW=l(E(),1)});var Ec={};jt(Ec,{Popup:()=>DW,Provider:()=>$W,Root:()=>zW,Trigger:()=>HW});var YW=u(()=>{"use strict";VW();jW();WW();qW()});var cl=u(()=>{"use strict";mU();gU();NW();i2();MW();YW()});function ale(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function lle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function cle(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function dle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function ple(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function ule(e=KW,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...KW,...t.context}}return e}function fle(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function mle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function gle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var XW,KW,ZW,JW=u(()=>{"use strict";XW=l(Ee(),1);KW={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};ZW=(0,XW.combineReducers)({routes:ale,menuItems:lle,metaMenuItems:cle,dashboardWidgetTypes:dle,dashboardDefaultLayout:ple,dashboardContext:ule,nudges:fle,dashboardNotices:mle,modals:gle})});var m2={};jt(m2,{registerDashboardNotice:()=>Cle,registerMenuItem:()=>xle,registerModal:()=>Ile,registerRoute:()=>hle,registerSiteHubHelpMenuItem:()=>yle,setDashboardContext:()=>kle,setDashboardDefaultLayout:()=>Ple,setDashboardWidgetTypes:()=>Sle,setNudges:()=>Rle,unregisterDashboardNotice:()=>Ele,unregisterMenuItem:()=>vle,unregisterModal:()=>Nle,unregisterRoute:()=>ble,unregisterSiteHubHelpMenuItem:()=>wle,updateDashboardNotice:()=>Tle,updateMenuItem:()=>_le});function hle(e){return{type:"REGISTER_ROUTE",route:e}}function ble(e){return{type:"UNREGISTER_ROUTE",path:e}}function xle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function yle(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function wle(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function vle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function _le(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Sle(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function kle(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Rle(e){return{type:"SET_NUDGES",nudges:e}}function Cle(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Ele(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Tle(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Ple(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Ile(e){return{type:"REGISTER_MODAL",modal:e}}function Nle(e){return{type:"UNREGISTER_MODAL",id:e}}var QW=u(()=>{"use strict"});function e$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var t$=u(()=>{"use strict"});var g2={};jt(g2,{getCurrentNudge:()=>Ble,getDashboardContext:()=>Lle,getDashboardDefaultLayout:()=>Dle,getDashboardNotices:()=>Ule,getDashboardWidgetTypes:()=>Ole,getMenuItems:()=>Ale,getMetaMenuItems:()=>jle,getModals:()=>Wle,getNudgeByType:()=>Hle,getNudges:()=>Vle,getRoutes:()=>Mle,getSettingsRoute:()=>zle});function Mle(e){return e.routes}function Ale(e){return e.menuItems}function Ole(e){return e.dashboardWidgetTypes}function Lle(e){return e.dashboardContext}function Dle(e){return e.dashboardDefaultLayout}function Vle(e){return e.nudges}function Ble(e){return e.nudges[0]??null}function Hle(e,t){return e.nudges?.find(o=>o.type===t)??null}function zle(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function Ule(e){return e.dashboardNotices}function Wle(e){return e.modals}var n$,Fle,jle,o$=u(()=>{"use strict";n$=l(Ee(),1);t$();Fle=[],jle=(0,n$.createSelector)((e,t)=>e$(e.metaMenuItems).find(({id:r})=>r===t)?.children??Fle,e=>[e.metaMenuItems])});var Jw,$le,Gle,Le,go=u(()=>{"use strict";Jw=l(Ee(),1);JW();QW();o$();$le="spacepress-admin",Gle={reducer:ZW,actions:m2,selectors:g2},Le=(0,Jw.createReduxStore)($le,Gle);(0,Jw.register)(Le)});var sv=bt((Uqe,C$)=>{"use strict";C$.exports=window.wp.htmlEntities});var T$=bt((Wqe,E$)=>{"use strict";E$.exports=window.wp.keycodes});function _2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(P$);for(let o of Object.values(P$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function S2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function I$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function Zs(e,t,n=4.5){let o=I$(S2(e,t)),r=I$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function N$(e){let t=_2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!Zs(m,g)||!Zs(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?_2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=S2(f[m],g);return!Zs(f.fg,h)||!Zs(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>Zs(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&Zs(o.fg,f)&&Zs(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=_2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return Zs(g,m)&&Zs(g,S2(o[f+"-soft"],m))}),p=!c("destructive");p&&e("destructive-text","destructive-soft"),(!d||!c("warning")||p&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var P$,M$=u(()=>{"use strict";P$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as ace,setHostThemeColorSettings as lce}from"@spacepress-admin/admin-toolkit";function li(){return ul}function _p(e){return`${e.pathname}${e.search}${e.hash}`}function O$(e){return e==="light"||e==="dark"?e:void 0}function dce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function L$(e,t){R2=e,lce(e?ace[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;k2.delete(i)&&n.style.removeProperty(i)};for(let r of A$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;dce(s)?(n.style.setProperty(i,s),k2.add(i)):o(r)}k2.size&&N$((...r)=>{for(let i of r.length?r:A$)o(i)})}function C2(){let e=new URLSearchParams;return ul&&(e.set("embed","1"),R2&&e.set("theme",R2)),e}function V$(e){if(!ul)return e;let t=new URL(e,window.location.origin);for(let[n,o]of C2())t.searchParams.set(n,o);return _p(t)}function E2(e){let t=new URL(e,window.location.origin);for(let n of cce)t.searchParams.delete(n);return _p(t)}function T2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function B$(e){ul&&(T2({type:D$?"spacepress:route":"spacepress:ready",route:e}),D$=!0)}function H$(e){ul&&T2({type:"spacepress:title",title:e})}function F$(e){ul&&T2({type:"spacepress:dirty",dirty:e})}function j$(e){ul=e.embed===!0,ul&&(document.documentElement.classList.add("is-embedded"),L$(O$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=O$(o);i&&L$(i,r)}))}var cce,A$,ul,R2,k2,D$,Js=u(()=>{"use strict";M$();cce=["embed","theme"],A$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],ul=!1,k2=new Set;D$=!1});function U$(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function pce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function W$(e){let t=U$();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=pce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}z$=t}function Pc(){return z$??U$()}var z$,Sp=u(()=>{"use strict"});function I2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function q$(e){try{return decodeURIComponent(e)}catch{return e}}function mce(e,t){let n=I2(q$(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function gce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Pc();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function Y$(e){return gce().some(t=>mce(e,t))}function N2(e){return e&&typeof e=="object"?e:{}}function zm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>uce||!t.startsWith("/")||t.startsWith("//")||$$.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(fce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return G$.test(n)||G$.test(o)||$$.test(o)||Y$(I2(o))?null:t}function hce(e){let t=new URLSearchParams(e),n=zm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return zm(r.searchParams.get("return"))}catch{return null}return null}function bce(){return zm(N2(window.history.state)[P2])}function av(e,t=kp){return t?{...N2(e),[P2]:t}:e}function xce(e=kp){if(e)try{let t=window.history.state;if(N2(t)[P2]===e)return;window.history.replaceState(av(t,e),"")}catch{}}function K$(e={}){if(li()){kp=null;return}let t=zm(e.return_path)??hce(window.location.search);if(t){kp=t,xce(t);return}kp=bce()}function fl(){return kp}function M2(e,t){let n=e??"/",o=zm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=I2(q$(i.pathname));return Y$(s)?n:i.href}catch{return n}}function A2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),_p(t)):e}var P2,uce,$$,fce,G$,kp,Um=u(()=>{"use strict";Js();Sp();P2="spAdminReturnPath",uce=1024,$$=/[\\\x00-\x20\x7f]/,fce=/%(?![0-9a-fA-F]{2})/,G$=/(?:^|\/)\.\.(?:\/|$)/,kp=null});function zce(e){return j2.add(e),()=>j2.delete(e)}function Ep(){return(0,gG.useSyncExternalStore)(zce,()=>bl)}function Mc(e){bl&&window.parent.postMessage({type:"spacepress:navigate",action:e},bl.origin)}function z2(e){bl&&window.parent.postMessage({type:"spacepress:editor",active:e},bl.origin)}function hG(e){if(!li()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){bl={origin:n.origin,compact:o.compact};for(let r of j2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&bl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),bl=void 0}}var gG,bl,j2,mv=u(()=>{"use strict";gG=l(D(),1);Js();j2=new Set});function tde(e){return Z2.add(e),()=>Z2.delete(e)}function SG(){return(0,_G.useSyncExternalStore)(tde,()=>X2)}function Q2(e){X2={...X2,...e};for(let t of Z2)t()}function kG(...e){for(let t of e)Ip.add(t)}function CG(e,t){if(!Ip.has(e)||!Ip.has(t))return!1;for(let n of J2)n();return!0}function wv(e){return J2.add(e),()=>{J2.delete(e)}}function EG(e){return xv=e,()=>{xv===e&&(xv=void 0)}}function TG(){xl.clear(),Ip.clear(),di.clear(),$m.clear(),Q2({canvas:!1})}function IG(e,t){$m.get(e)?.edits!==t&&$m.delete(e)}function NG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},p)=>{c?.disabled&&a[p].remove()});for(let c of i.querySelectorAll(nde))c.remove();for(let c of ode)for(let p of i.querySelectorAll("."+c))p.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let p=o(c.getAttribute("data-block")??""),f=p&&c.querySelector(".wp-block-button__link");if(!f)continue;let m=r.createElement("a");for(let{name:g,value:h}of Array.from(f.attributes))m.setAttribute(g,h);m.setAttribute("href",p),m.append(...Array.from(f.childNodes)),f.replaceWith(m)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let p of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(p);for(let c of i.querySelectorAll("*"))for(let{name:p}of Array.from(c.attributes))(p==="contenteditable"||p==="inert"||p==="data-studio-chosen"||p==="data-studio-noted"||p==="draggable"||p==="tabindex"||p==="role"&&c.getAttribute(p)==="textbox"||p.startsWith("data-sp-edit")||p.startsWith("on"))&&c.removeAttribute(p);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),$m.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var _G,ts,X2,Z2,Ip,J2,yv,RG,xv,eT,di,xl,$m,PG,nde,ode,ns=u(()=>{"use strict";_G=l(D(),1),ts=(e,t)=>`${e}/${t}`,X2={canvas:!1},Z2=new Set;Ip=new Set,J2=new Set;yv=()=>Ip.size>1,RG=e=>Ip.has(e);eT=()=>xv;di=new Map,xl=new Map;$m=new Map,PG=e=>$m.get(e)?.html;nde="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",ode=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var Wr=bt((pKe,OG)=>{"use strict";OG.exports=window.wp.editor});var DG=bt((uKe,LG)=>{"use strict";LG.exports=window.wp.mediaUtils});var VG=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as dde,viewToQuery as pde}from"@spacepress-admin/admin-toolkit";function ude(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function hde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,vv.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,ir.useState)(e),p=(0,_v.useRegistry)(),{record:f,hasResolved:m}=(0,Dc.useEntityRecord)("root","postType",t),g=(0,_v.useSelect)(A=>A(Dc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,w]=(0,ir.useState)();(0,ir.useEffect)(()=>{if(m&&!h){let A=f?.default_view??BG;w({...A,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,ir.useMemo)(()=>h?pde(h,t):{},[t,h]),x=(0,ir.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:S}=s({postType:t}),{records:_,totalItems:R,totalPages:k,hasResolved:C}=mde("postType",t,x,{enabled:m&&!!h}),T=(0,ir.useMemo)(()=>[{id:"select",label:(0,vv.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let A={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},N=await p.resolveSelect(Dc.store).getEntityRecords("postType",t,A),P=r?N:N?.[0];P&&o(P)},supportsBulk:!!r}],[r,o,p,d,t,n]),I=(0,ir.useCallback)(A=>{m&&w(A)},[w,m]);return(0,yl.jsxs)(yl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,yl.jsx)(HG.DropZone,{onFilesDrop:A=>{let v=A,N=n?.media_type;if(N){let P=Array.isArray(N)?N:N.split(",");v=A.filter(O=>P.some(M=>O.type===M||O.type.startsWith(M.replace("*",""))))}v.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(P=>{ude(P)&&P.default(p,v)}).catch(P=>{console.error("Error loading import handler:",P)})},label:(0,vv.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,yl.jsx)(a,{data:_??[],fields:S,view:h??BG,actions:T,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!m||!C||y,paginationInfo:{totalItems:R??0,totalPages:k??0},selection:d,onChangeSelection:c,getItemId:gde,itemListLabel:i})]})}var ir,Dc,vv,HG,_v,yl,fde,mde,gde,BG,bde,FG,jG=u(()=>{"use strict";ir=l(D(),1),Dc=l(yt(),1),vv=l(Te(),1),HG=l(ot(),1),_v=l(Ee(),1);VG();yl=l(E(),1);fde=dde(Dc.privateApis),mde=fde.useEntityRecordsWithPermissions,gde=e=>e.id.toString(),BG={type:"pickerGrid",page:1,search:""};bde=(0,ir.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,yl.jsx)(hde,{...o,usePostFields:e,DataViewsPicker:t})}}}),FG=bde});var zG=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function oT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Sv.useState)(!1),a=(0,qG.useRegistry)(),d=(0,Sv.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,rs.jsxs)(rs.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,rs.jsx)(Np.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Gm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,rs.jsx)(Np.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let p=c.target.files;if(p){let f=Array.from(p);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,Gm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(YG.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,rs.jsx)(Np.Button,{icon:f5,onClick:c,children:(0,Gm.__)("Upload","spacepress-admin")})}),children:(0,rs.jsx)(WG.Suspense,{fallback:null,children:(0,rs.jsx)(FG,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(UG):UG(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,Gm.__)("Media list","spacepress-admin")})})})]})}var WG,$G,Np,Sv,GG,Gm,qG,YG,rs,xde,UG,kv=u(()=>{"use strict";WG=l(D(),1),$G=l(Ra(),1),Np=l(ot(),1),Sv=l(Ne(),1),GG=l(DG(),1),Gm=l(Te(),1);Ge();qG=l(Ee(),1),YG=l(fo(),1);jG();zG();rs=l(E(),1),xde=e=>({...(0,GG.transformAttachment)(e),type:e.media_type}),UG=e=>xde(e);(0,$G.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>oT,10)});import{useEntityValidity as yde}from"@spacepress-admin/admin-toolkit";import{useParams as KG}from"@wordpress/route";function wde(){let e=KG({from:"/collections/$collection/$slug",shouldThrow:!1}),t=KG({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Mp.useSelect)(i=>{let s=i(qm.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,Vc.jsx)(is.Suspense,{fallback:null,children:(0,Vc.jsx)(_de,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function vde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:p,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:w,object:b,map:x}=r,[y]=(0,is.useState)(()=>new i),{setIsEntityValid:S}=yde(),{lockPostSaving:_,unlockPostSaving:R,lockPostAutosaving:k,unlockPostAutosaving:C}=(0,Mp.useDispatch)(qm.store),T=w(()=>f(e),[e]),{base:I,edited:A,pending:v}=(0,Mp.useSelect)(B=>{let H=B(rT.store);return{base:H.getEntityRecord("postType",t,n),edited:H.getEditedEntityRecord("postType",t,n),pending:H.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:N}=(0,Mp.useDispatch)(rT.store),{record:P,values:O,omit:M}=(0,is.useMemo)(()=>{let B=I&&A&&{...A,meta:{...x(b(I).meta??{}),...x(b(A).meta??{})}},H=T.kind==="ready"&&B?g(T.value,B):void 0;if(!o&&T.kind==="ready"&&H){let{role:W}=p(),G=m(T.value.columns,z=>c(z.create,W)),te=g(T.value,v??{});for(let[z,$]of Object.entries(G))H[z]==null&&!(z in te)&&(H[z]=$)}let V=T.kind==="ready"?[T.value.primaryKey,T.value.title??"",T.value.content??"",T.value.slug??"","status","publishedAt"]:[];return{record:B,values:H,omit:V}},[T,I,A,v,o,c,p,m,g,x,b]),L=a(T.kind==="ready"&&O?{fields:T.value.columns,values:O,objects:y,omit:M,editing:o}:void 0),j=L.valid;return(0,is.useEffect)(()=>{let B=`spacepress-fields:${e}/${n}`;return S(j),j||(_(B),k(B)),()=>{R(B),C(B),S(!0)}},[j,e,n,S,_,R,k,C]),P?(0,Vc.jsx)(qm.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:T.kind!=="ready"?(0,Vc.jsx)(d,{state:T}):(0,Vc.jsx)(s,{fields:T.value.columns,editing:o,values:O??{},objects:y,jsonDrafts:L,omit:M,onChange:(B,H)=>{let V=h(T.value,{[B]:H});N("postType",t,n,{...V,...V.meta?{meta:{...x(b(v??{}).meta??{}),...b(V.meta??{})}}:{}})}})}):null}var is,XG,qm,Mp,rT,Vc,_de,ZG=u(()=>{"use strict";is=l(D(),1),XG=l(GE(),1),qm=l(Wr(),1),Mp=l(Ee(),1),rT=l(yt(),1),Vc=l(E(),1);_de=(0,is.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,Vc.jsx)(vde,{...n,collection:o,schemaMod:e})}}});(0,XG.registerPlugin)("spacepress-admin-content-fields",{render:wde})});import{unlock as Sde}from"@spacepress-admin/admin-toolkit";var JG,QG=u(()=>{"use strict";JG=l(Ra(),1);(0,JG.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=Sde(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as tq}from"@spacepress-admin/admin-toolkit";function iq({postId:e,current:t}){let n=(0,Ap.useSelect)(r=>{let i=r(Rv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=tq((0,Ap.useDispatch)(Rv.store));return(0,ho.jsx)(Oo.DropdownMenu,{icon:YR,label:(0,Rn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,ho.jsx)(Oo.MenuGroup,{label:(0,Rn.sprintf)((0,Rn.__)("Current build %s","spacepress-admin"),t),children:(0,ho.jsx)(lq,{path:kde(e),infoOf:rq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function sq(){return(0,Ap.useSelect)(t=>{let{getCurrentRevision:n}=tq(t(Rv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,ho.jsx)(Oo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Rn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function aq({id:e,name:t}){let{createInfoNotice:n}=(0,Ap.useDispatch)(oq.store),o=i=>!eq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(eq(i))),n((0,Rn.sprintf)((0,Rn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,ho.jsx)(Oo.DropdownMenu,{icon:kR,label:(0,Rn.sprintf)((0,Rn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,ho.jsx)(Oo.MenuGroup,{label:(0,Rn.__)("Bring back text from","spacepress-admin"),children:(0,ho.jsx)(lq,{path:Rde(e),isDisabled:o,infoOf:s=>s.textGone?(0,Rn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Rn.__)("Made for earlier code","spacepress-admin"):s.versionId?rq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function lq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,Ym.useState)(null),[s,a]=(0,Ym.useState)(!1);return(0,Ym.useEffect)(()=>{let d=new AbortController;return(0,nq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,ho.jsx)(Oo.MenuItem,{disabled:!0,children:(0,Rn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,ho.jsx)(ho.Fragment,{children:r.map(d=>(0,ho.jsx)(Oo.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,ho.jsx)(Oo.MenuItem,{disabled:!0,children:(0,Rn.__)("No saved revisions yet.","spacepress-admin")}):(0,ho.jsx)(Oo.Spinner,{})}var Ym,nq,Oo,Ap,Rv,Rn,oq,ho,rq,kde,Rde,eq,Cv=u(()=>{"use strict";Ym=l(D(),1),nq=l(oo(),1),Oo=l(ot(),1),Ap=l(Ee(),1),Rv=l(Wr(),1),Rn=l(Te(),1);Ge();oq=l(fo(),1),ho=l(E(),1),rq=({versionId:e})=>e?(0,Rn.sprintf)((0,Rn.__)("Build %s","spacepress-admin"),e):(0,Rn.__)("Build unknown","spacepress-admin"),kde=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",Rde=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",eq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var ea=u(()=>{"use strict"});var Ede,OKe,wl=u(()=>{"use strict";ea();Ede=new Map([["published","publish"],["scheduled","future"]]),OKe=new Map([...Ede].map(([e,t])=>[t,e]))});var pq,Tde,vl=u(()=>{"use strict";pq=l(E(),1),Tde=l(D(),1)});var uq,Op,HKe,Bc=u(()=>{"use strict";uq=l(E(),1),Op=l(D(),1);wl();vl();HKe=(0,Op.createContext)(null)});function bn(e,t="default",n){return{...Pde[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Pde,pi=u(()=>{"use strict";Pde={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var fq,mq,UKe,aT=u(()=>{"use strict";fq=l(E(),1),mq=l(D(),1);pi();UKe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var cT,ta,QKe,dT=u(()=>{"use strict";cT=l(E(),1),ta=l(D(),1);pi();wl();ea();Bc();aT();vl();QKe=(0,ta.createContext)(null)});function pT(e,t){return t?t.kind==="text"?na(e).trim()?[na(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>pT(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>pT(e[n],o)):[]:[]}function Pv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>pT(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Ode({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},p=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ce.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ce.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,w=s===g||s?.startsWith(g+".");return(0,Ce.jsxs)("div",{className:"sp-ui-content-item","data-active":w||void 0,children:[(0,Ce.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ce.jsx)("span",{children:m+1}),(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:Dr,label:`Move ${h} up`,disabled:m===0,onClick:()=>p(m,m-1)}),(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:Ui,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>p(m,m+1)}),(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:Fs,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:gc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ce.jsx)(uT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ce.jsxs)(Qn,{...bn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Ce.jsx)(Qn.Icon,{icon:uc})," Add"]})]})}function uT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,p={label:c,hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ce.jsx)(Ode,{...i,path:e,field:t,value:n});case"object":return(0,Ce.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ce.jsx)(uT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ce.jsx)(WE,{label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=na(n)||(o?t.options?.[0]:null)||null;return(0,Ce.jsx)(_z,{...p,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ce.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:na(n),label:c,onSelect:f=>s(e,f)}),(0,Ce.jsx)(Tm,{...p,label:`${c} address`,value:na(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ce.jsx)(Tm,{...p,type:"number",value:na(n),onValueChange:f=>s(e,f===""?void 0:Number(f))});case"url":return(0,Ce.jsx)(Tm,{...p,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:na(n),onValueChange:f=>s(e,f)});default:return(0,Ce.jsx)($E,{...p,rows:1,value:na(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function Lde({keys:e,label:t,values:n,onChange:o,activePath:r}){let i=(0,bo.useId)();return(0,Ce.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ce.jsx)("span",{id:i,className:"sp-ui-content-label",children:t}),(0,Ce.jsx)(si,{role:"group","aria-labelledby":i,children:(0,Ce.jsx)("span",{className:"sp-ui-content-parts",children:e.map((s,a)=>(0,Ce.jsx)("textarea",{rows:1,value:na(n[s]),"data-active":r===s||void 0,"aria-label":`${t}, part ${a+1} of ${e.length}`,onChange:d=>o(s,d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.nativeEvent.isComposing&&d.preventDefault()}},s))})})]})}function Dde({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ce.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ce.jsx)(Lde,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ce.jsx)(uT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function Vde(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function Bde({shared:e,actions:t,children:n}){let o=(0,bo.useId)(),{where:r,pages:i}=e.all??e;return(0,Ce.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ce.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ce.jsx)(pt,{icon:uw,size:20}),(0,Ce.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ce.jsxs)("details",{children:[(0,Ce.jsx)("summary",{children:r}),(0,Ce.jsx)("ul",{children:i.map(s=>(0,Ce.jsx)("li",{children:s},s))})]}):(0,Ce.jsx)("p",{children:r})]}),n]})}function Iv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onReveal:a,createItem:d,renderMedia:c,renderShared:p}){let f=(0,bo.useMemo)(()=>{let I=(t??[]).map(N=>N.map(P=>P.filter(O=>e[O])).filter(P=>P.length)).filter(N=>N.length),A=new Set(I.flat(2)),v=Object.keys(e).filter(N=>!A.has(N)).map(N=>[N]);return v.length?[...I,v]:I},[e,t]),[m,g]=(0,bo.useState)(null),[h,w]=(0,bo.useState)(""),b=(0,bo.useRef)(null),x=(0,bo.useRef)(null),y=f.length<2,S=y?0:m;(0,bo.useEffect)(()=>{i?.path===null&&g(null);let I=i?.path;if(!I)return;let A=f.findIndex(v=>v.flat().includes(Ade(I)));A>=0&&g(A)},[i,f]),(0,bo.useEffect)(()=>{i&&b.current?.querySelector("[data-active]")?.scrollIntoView?.({block:"nearest"})},[i,S]),(0,bo.useEffect)(()=>{x.current&&(b.current?.querySelector(x.current)?.focus(),x.current=null)},[S]);let _=r?.map(I=>(0,Ce.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",I," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},I));if(!f.length)return _?.length?(0,Ce.jsx)("div",{className:"sp-ui-content",children:_}):null;let R={onChange:s,createItem:d,renderMedia:c,activePath:i?.path??void 0},k=(0,Ce.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function C(I){g(I),a?.(f[I].flat())}if(S===null||!f[S]){let I=h.trim().toLowerCase(),A=f.map((v,N)=>({index:N,shared:v.flat().every(P=>e[P]?.shared)&&v.flat().some(P=>!e[P].shared.alone),...Pv(v,e,o,N)})).filter(v=>v.search.includes(I));return(0,Ce.jsxs)("div",{ref:b,className:"sp-ui-content",children:[_,k,f.length>8&&(0,Ce.jsx)(Dw,{"aria-label":"Search page content",placeholder:"Search",value:h,onValueChange:w}),(0,Ce.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:A.map(v=>(0,Ce.jsx)("li",{children:(0,Ce.jsxs)("button",{type:"button","data-section":v.index,onClick:()=>{x.current="h2",C(v.index)},children:[(0,Ce.jsx)("span",{children:v.title}),v.shared&&(0,Ce.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ce.jsx)(pt,{icon:uw,size:20})}),v.summary&&(0,Ce.jsx)("small",{children:v.summary})]})},v.index))}),!A.length&&(0,Ce.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let T=f[S];return(0,Ce.jsxs)("div",{ref:b,className:"sp-ui-content",children:[_,k,!y&&(0,Ce.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:pc,label:"All sections",onClick:()=>{x.current=`[data-section="${S}"]`,g(null)}}),(0,Ce.jsx)("h2",{tabIndex:-1,children:Pv(T,e,o,S).title}),(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:Dr,label:"Previous section",disabled:S===0,onClick:()=>C(S-1)}),(0,Ce.jsx)(st,{...bn("ghost","compact"),icon:Ui,label:"Next section",disabled:S===f.length-1,onClick:()=>C(S+1)})]}),(0,Ce.jsx)("div",{className:"sp-ui-content-fields",children:Vde(T,e).map(I=>{let A=I.lines.map(v=>(0,Ce.jsx)(Dde,{...R,keys:v,fields:e,values:o,required:n},v[0]));return I.shared?(0,Ce.jsx)(Bde,{shared:I.shared,actions:p?.(I.shared),children:A},I.lines[0][0]):A})},S)]})}var Ce,bo,Ade,na,hq=u(()=>{"use strict";Ce=l(E(),1);Gt();Ge();bo=l(D(),1);pi();Ade=e=>e.split(".")[0],na=e=>typeof e=="string"||typeof e=="number"?String(e):""});var fT,Zm,Nv=u(()=>{"use strict";fT=l(E(),1),Zm=l(D(),1);pi();wl();ea();aT();dT();Bc();vl()});var mT=u(()=>{"use strict";ea()});var gT,Jm,IXe,yq=u(()=>{"use strict";gT=l(E(),1),Jm=l(D(),1);pi();mT();wl();ea();Bc();vl();IXe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var hT,Yde,bT=u(()=>{"use strict";hT=l(E(),1),Yde=l(D(),1);wl();ea();Nv();pi();mT();Bc();vl()});var xT,Mv,wq=u(()=>{"use strict";xT=l(E(),1),Mv=l(D(),1);pi();wl();ea();Nv();bT();Bc();vl()});var vq,_q=u(()=>{"use strict";vq=l(E(),1);pi();vl()});var Sq,kq=u(()=>{"use strict";Sq=l(E(),1);pi()});var yT=u(()=>{"use strict";ea();wl();Bc();pi();dT();hq();Nv();yq();wq();bT();_q();kq()});var sn=bt((yZe,Rq)=>{"use strict";Rq.exports=window.wp.blockEditor});var Av,Kde,wT,Vn,ss=u(()=>{"use strict";Av=l(D(),1),Kde={on:!1,available:!1,body:null,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},wT=(0,Av.createContext)(Kde),Vn=()=>(0,Av.useContext)(wT)});function Vv(e,t,n){if(!t.url)return t.alt||n.alt;if(oa(t.url)===oa(n.url))return t.alt;let o=Iq.get(oa(t.url));return t.alt&&t.alt===o?n.alt:(Ov(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Nq({at:e,url:t,alt:n,describe:o}){let r=(0,ui.useSyncExternalStore)(s=>(_T.add(s),()=>_T.delete(s)),()=>vT.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,ht.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,Qt.__)("Description of the new picture","spacepress-admin"),children:[(0,ht.jsx)("p",{role:"status",children:n?(0,Qt.sprintf)((0,Qt.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,Qt.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,ht.jsxs)("div",{children:[i&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Ov(e),o(i)},children:(0,Qt.sprintf)((0,Qt.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Ov(e),o("")},children:(0,Qt.__)("Clear it","spacepress-admin")}),(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Ov(e),children:n?(0,Qt.__)("Keep it","spacepress-admin"):(0,Qt.__)("Leave it empty","spacepress-admin")})]})]})}function Cq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Zde(e){let[t,n]=(0,ui.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Cq(r.contentDocument,window.location.origin))),[o]=(0,ui.useState)(e);return(0,ui.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Xde).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Cq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Bv({value:e,of:t,choose:n,back:o}){let r=Zde(Vn().links),[i,s]=(0,ui.useState)(!1),{createErrorNotice:a}=(0,Dv.useDispatch)(Pq.store),{library:d,upload:c}=(0,Dv.useSelect)(g=>({library:g(Eq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Tq.store).getSettings().mediaUpload}),[]);(0,ui.useEffect)(()=>{for(let g of d??[])Iq.set(oa(g.source_url),g.alt_text??"")},[d]);let p=(0,ui.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(oa(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[oa(h.url),g.get(oa(h.url))??h]),...g]).values())},[r,d]),f=e&&oa(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,Qt.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,ht.jsxs)("div",{className:"studio-pictures",children:[(0,ht.jsxs)("header",{children:[(0,ht.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,Qt.__)("Back","spacepress-admin"),onClick:o,children:(0,ht.jsx)(Lv.Icon,{icon:Wi,size:18})}),(0,ht.jsx)("h2",{children:(0,Qt.__)("Pictures","spacepress-admin")}),c&&(0,ht.jsx)(Lv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,Qt.__)("Uploading","spacepress-admin"):(0,Qt.__)("Upload","spacepress-admin")})]}),t&&(0,ht.jsx)(Nq,{...t,url:e}),(0,ht.jsx)("ul",{children:p.map(({thumb:g,...h})=>(0,ht.jsx)("li",{children:(0,ht.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":oa(h.url)===f,onClick:()=>n(h),children:(0,ht.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!p.length&&d!==null&&(0,ht.jsx)("p",{className:"studio-hint",children:(0,Qt.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function Qm({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,ht.jsxs)(ht.Fragment,{children:[t&&(0,ht.jsx)("div",{className:"studio-picture",children:(0,ht.jsx)("img",{src:t,alt:""})}),(0,ht.jsxs)("div",{className:"studio-pair",children:[(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,Qt.__)("Replace","spacepress-admin"):(0,Qt.__)("Choose picture","spacepress-admin")}),t&&r&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,Qt.__)("Remove","spacepress-admin")})]}),e&&i&&(0,ht.jsx)(Nq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,ht.jsxs)("label",{className:"studio-row",children:[(0,ht.jsx)("span",{children:(0,Qt.__)("Describe","spacepress-admin")}),(0,ht.jsx)("input",{type:"text",value:n??"",placeholder:(0,Qt.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var ui,Lv,Eq,Dv,Tq,Qt,Pq,ht,vT,_T,Ov,Iq,oa,Xde,ST=u(()=>{"use strict";ui=l(D(),1),Lv=l(ot(),1),Eq=l(yt(),1),Dv=l(Ee(),1),Tq=l(sn(),1),Qt=l(Te(),1);Ge();Pq=l(fo(),1);ss();ht=l(E(),1),vT=new Map,_T=new Set,Ov=(e,t)=>{t?vT.set(e,t):vT.delete(e);for(let n of _T)n()},Iq=new Map,oa=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Xde=12});function Lp({label:e,className:t,children:n}){return(0,Lo.jsx)("div",{role:"group","aria-label":e,className:X("studio-pill",t),children:n})}function ra({label:e,value:t,options:n,onChange:o,className:r}){return(0,Lo.jsx)("div",{role:"group","aria-label":e,className:X("studio-segments",r),children:n.map(i=>(0,Lo.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Mq,Hv,Lo,Aq,Oq,Lq,gt,as=u(()=>{"use strict";Mq=l(D(),1);Me();Hv=l(ot(),1),Lo=l(E(),1),Aq=(0,Lo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Lo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Oq=(0,Lo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Lo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),Lq=(0,Lo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Lo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,Mq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Lo.jsx)(Hv.Tooltip,{text:n,delay:500,children:(0,Lo.jsxs)("button",{ref:d,type:"button",...a,className:X("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Lo.jsx)(Hv.Icon,{icon:t,size:o}),s]})})})});function Dq({fields:e,values:t,sections:n},o){let r=window.spInline?.alt?.(e,o);if(r)return r;let i=n?.flat().find(c=>c.includes(o))?.filter(c=>e[c]?.kind==="text"&&/ alt$/i.test(e[c].label??""))??[];if(i.length===1)return i[0];let s=o.split(".").slice(0,-1).join("."),a=s?kT(e,s)?.fields:e,d=Object.entries(a??{}).filter(([c,p])=>p.kind==="text"&&/^(alt|description|describe)$/i.test(c)&&typeof Hc(t,[s,c].filter(Boolean).join("."))!="object");return d.length===1?[s,d[0][0]].filter(Boolean).join("."):null}function Vq({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,xo.__)("On","spacepress-admin"),a=(0,xo.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),p=f=>o(t.kind==="boolean"?!!f:f);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:r}),(0,qe.jsx)("div",{children:d.length<=3?(0,qe.jsx)(ra,{label:r,value:c,onChange:p,options:d.map(f=>({...f,content:f.label}))}):(0,qe.jsx)("select",{"aria-label":r,value:c,onChange:f=>p(f.target.value),children:d.map(f=>(0,qe.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,qe.jsxs)("label",{className:"studio-row is-tall",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,qe.jsxs)("label",{className:"studio-row",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?Number(s.target.value)||0:s.target.value)})]})}function Jde({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,qe.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,qe.jsxs)("header",{children:[(0,qe.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,qe.jsxs)("details",{children:[(0,qe.jsx)("summary",{children:n}),(0,qe.jsx)("ul",{children:o.map(r=>(0,qe.jsx)("li",{children:r},r))})]}):(0,qe.jsx)("p",{children:n})]})}function Qde({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(p=>/^\d+$/.test(p));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),s=Hc(t.values,r);if(!Array.isArray(s)||!(i in s))return null;let a=kT(t.fields,r)?.minItems??0,d=p=>{let f=s.slice();p(f),t.onChange(r,f)},c=p=>d(f=>f.splice(p,0,...f.splice(i,1)));return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:(0,xo.sprintf)((0,xo.__)("Item %1$d of %2$d","spacepress-admin"),i+1,s.length)}),(0,qe.jsxs)("div",{role:"group","aria-label":(0,xo.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,qe.jsx)(gt,{icon:Dr,label:(0,xo.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(i-1)}),(0,qe.jsx)(gt,{icon:Ui,label:(0,xo.__)("Move item down","spacepress-admin"),disabled:i===s.length-1,onClick:()=>c(i+1)}),(0,qe.jsx)(gt,{icon:Fs,label:(0,xo.__)("Duplicate item","spacepress-admin"),onClick:()=>d(p=>p.splice(i+1,0,structuredClone(p[i])))}),(0,qe.jsx)(gt,{icon:gc,label:(0,xo.__)("Remove item","spacepress-admin"),disabled:s.length<=a,onClick:()=>d(p=>p.splice(i,1))})]})]})}function Hq(e){let{body:t,active:n,fields:o,values:r,onChange:i,...s}=e,{setField:a,whole:d,setWhole:c}=Vn(),p=(0,Bq.useRegistry)(),f=d==="all"?null:n,[m,g]=(0,ia.useState)(null),[h,w]=(0,ia.useState)(!1),b=(0,ia.useRef)(n);(0,ia.useEffect)(()=>{b.current!==n&&(g(null),w(!1),c(null)),b.current=n},[n,c]);let x=f?.path??null,y=x?kT(o,x):void 0,S=y&&y.kind!=="list"&&y.kind!=="object"?y:void 0,_=S&&d!=="section"?S.label??null:null,R=(e.sections?.length??0)>1?e.sections.findIndex(L=>L.flat().includes(x?.split(".")[0]??"")):-1,k=R<0?void 0:Pv(e.sections[R],o,r,R).title;(0,ia.useEffect)(()=>(a(_===null?null:{label:_,section:k}),()=>a(null)),[a,_,k]),(0,ia.useEffect)(()=>{if(!x||!t)return;let L=CSS.escape(x),j=()=>{let H=t.querySelector(`[data-sp-edit-media="${L}"], [data-sp-edit="${L}"], [data-sp-edit-url="${L}"]`);H&&!H.hasAttribute("data-studio-chosen")&&H.setAttribute("data-studio-chosen","")};j();let B=new MutationObserver(j);return B.observe(t,{childList:!0,subtree:!0}),()=>{B.disconnect();for(let H of t.querySelectorAll("[data-studio-chosen]"))H.removeAttribute("data-studio-chosen")}},[x,t]);let C=L=>window.location.search+L,T=L=>String(Hc(r,L)??""),I=m&&Dq(e,m.path);if(m)return(0,qe.jsx)(Bv,{value:T(m.path)||m.value,back:()=>g(null),of:I?{at:C(m.path),alt:T(I),describe:L=>i(I,L)}:void 0,choose:({url:L,alt:j})=>{let B=I&&Vv(C(m.path),{url:T(m.path),alt:T(I)},{url:L,alt:j});if(!I||B===T(I))return m.choose(L);let H=m.path.split(".").slice(0,-1).join("."),V=W=>W.split(".").at(-1);if(H)return i(H,{...Hc(r,H),[V(m.path)]:L,[V(I)]:B});p.batch(()=>{i(m.path,L),i(I,B)})}});let A=(L,j,B)=>g({path:B,choose:j,value:L}),v=(0,qe.jsx)(Iv,{...s,active:f,fields:o,values:r,onChange:i,renderMedia:({value:L,label:j,onSelect:B})=>(0,qe.jsx)(Qm,{url:L||void 0,replace:()=>A(L,B,j)})}),N=Object.entries(o).filter(([L,j])=>(j.kind==="choice"||j.kind==="boolean")&&L!==x),P=Object.keys(o).length-(S?1:N.length);if(d==="section"&&S||!S&&(f?.path===null||(e.sections?.length??0)>1))return v;let O=x&&S?.kind==="media"?Dq(e,x):null,M=x&&S?.kind==="media"?String(Hc(r,x)??""):"";return(0,qe.jsxs)(qe.Fragment,{children:[e.held?.length?(0,qe.jsx)("p",{className:"studio-hint",children:(0,xo.sprintf)((0,xo.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,x&&S&&(S.kind==="media"?(0,qe.jsx)(Qm,{at:C(x),url:M||void 0,alt:O?String(Hc(r,O)??""):void 0,replace:()=>A(M,L=>i(x,L),x),remove:()=>i(x,""),describe:O?L=>i(O,L):void 0}):(0,qe.jsx)(Vq,{path:x,field:S,value:Hc(r,x),change:L=>i(x,L)})),x&&(0,qe.jsx)(Qde,{path:x,props:e}),S?.shared&&!S.shared.alone&&(0,qe.jsx)(Jde,{shared:S.shared,children:e.renderShared?.(S.shared)}),!S&&N.map(([L,j])=>(0,qe.jsx)(Vq,{path:L,field:j,value:r[L],change:B=>i(L,B)},L)),P>0&&(0,qe.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":h,onClick:()=>w(!h),children:h?(0,xo.__)("Hide other fields","spacepress-admin"):(0,xo.__)("All fields of this section","spacepress-admin")}),h&&v]})}var ia,Bq,xo,qe,Hc,kT,Fq=u(()=>{"use strict";ia=l(D(),1);yT();Bq=l(Ee(),1),xo=l(Te(),1);Ge();ss();ST();as();qe=l(E(),1),Hc=(e,t)=>t.split(".").reduce((n,o)=>n?.[o],e),kT=(e,t)=>t.split(".").reduce((n,o)=>n?.kind==="list"?n.item:n?.fields?.[o],{kind:"object",fields:e})});function npe(e){let{on:t,body:n}=Vn(),o={...e,renderMedia:epe,renderShared:tpe};return t?(0,sr.jsx)(Hq,{...o,body:n}):(0,sr.jsx)(Iv,{...o})}var jv,RT,Fv,jq,zq,sr,epe,tpe,Uq=u(()=>{"use strict";yT();jv=l(sn(),1),RT=l(Ra(),1),Fv=l(Te(),1),jq=l(Ee(),1),zq=l(Wr(),1);Gt();Cv();Fq();ss();sr=l(E(),1),epe=({value:e,onSelect:t})=>(0,sr.jsxs)(sr.Fragment,{children:[e&&(0,sr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,sr.jsx)(jv.MediaUploadCheck,{children:(0,sr.jsx)(jv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,sr.jsx)(Qn,{...bn("secondary","compact"),onClick:n,children:e?(0,Fv.__)("Replace image","spacepress-admin"):(0,Fv.__)("Choose image","spacepress-admin")})})})]}),tpe=({id:e,name:t})=>e?(0,sr.jsx)(aq,{id:e,name:t},e):null;(0,RT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,jq.select)(zq.store).getCurrentPostType()==="sp_tsx_page"?(0,Fv.__)("Content","spacepress-admin"):e);(0,RT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,sr.jsx)(npe,{...t}))});function Wq(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function ope(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),Wq(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),Wq(r,i),o.append(i)}return o}function zv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function Yq(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return ope(e,n);if(!qq.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=zv(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=Yq(e,a);d&&r.append(d)}return r}function Kq(e){return Array.from(e.attributes).filter(({name:t})=>rpe.test(t))}function $q(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:p}of Kq(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,p);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function CT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function Gq(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function ET(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function ipe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function spe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,p){for(let f of Array.from(c.childNodes))if(f===r[0])p.append(s);else if(a.has(f)){let m=f,g=e.createElement(qq.has(m.localName)?m.localName:"div");for(let{name:h,value:w}of Kq(m))g.setAttribute(h,w);p.append(g),d(m,g)}else if(!n){let m=Yq(e,f);m&&p.append(m)}}return d(o.content,i),{root:i,page:s}}function ape(e,t,n,o){let r=e.ownerDocument,i=spe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),p=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,p?p.replaceWith(f):a.before(f),d.push(f);let m=CT(f,s),g=CT(a,s),h=[];if(o)for(let _ of s.querySelectorAll("[data-sp-image-field]")){let R=_.dataset.spImageField;if(!R||!Object.hasOwn(o.fields,R))continue;let k=r.createElement("span");k.style.display="contents",_.replaceWith(k),h.push({target:k,field:R,kind:o.fields[R],original:{src:_.getAttribute("src"),alt:_.getAttribute("alt")??"",className:_.className}}),d.push(k)}let w=new Set([s]);for(let _ of d){w.add(_);for(let R of CT(_,s))w.add(R)}for(let _ of w)if(!d.includes(_))for(let R of Array.from(_.children))w.has(R)||R.setAttribute("inert",""),R!==a&&R.setAttribute(R.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=ipe(e,b);function y(_,R,k){return Gq(e,_,C=>{let T=r.createComment("");C.before(T),b.set(C,T),R===a?ET(C,a,null):ET(C,R.parentNode,R);let I=$q(C,k.slice(-1));return()=>{I(),b.delete(C),e.contains(C)&&ET(C,e,T),T.remove()}})}let S=[y(".is-root-container",a,g),y(".editor-visual-editor__post-title-wrapper",f,m)];return p&&S.push(Gq(e,".editor-visual-editor__post-title-wrapper > h1",_=>$q(_,[p],!1))),o&&o.mount(h),()=>{S.forEach(_=>_()),x(),s.remove()}}function cpe(e){let{documentElement:t,body:n,defaultView:o}=e,r=i=>{let s=o?.getComputedStyle(i);return!s||/^(?:transparent|rgba\(0, 0, 0, 0\))?$/.test(s.backgroundColor)&&["","none"].includes(s.backgroundImage)};return r(t)&&r(n)&&(t.style.backgroundColor="Canvas"),()=>{t.style.backgroundColor=""}}function ppe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(dpe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Uv(e,t,n,o=!1,r){let i=TT(e,n);return i?.render(t,o,r),i?.dispose}function TT(e,t){let n=e.ownerDocument;if(n===document)return;let o,r=t.length,i;function s(x,y=!1,S){i=()=>{o?.();let _=x?ape(e,x,y,S):void 0,R=cpe(n);o=()=>{R(),_?.()}},d()}let a=!1;function d(){r||a||(i?.(),i=void 0)}function c(){r--,d()}function p(x){a=x.type==="compositionstart",a||setTimeout(d)}n.addEventListener("compositionstart",p),n.addEventListener("compositionend",p);let f=n.createElement("style");f.textContent=lpe+`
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
	`,t.length>0&&(f.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(f);let m,g=t.map(x=>{let y=n.createElement("link");return y.rel="stylesheet",y.href=x,y.onload=()=>{m??=ppe(n),c()},y.onerror=c,n.head.append(y),y}),h=t.length>0&&!e.classList.contains("spacepress-app");h&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",p),n.removeEventListener("compositionend",p),i=void 0,o?.(),f.remove(),m?.(),h&&e.classList.remove("spacepress-app");for(let x of g)x.onload=x.onerror=null,x.remove()}function b(x,y){return x===e&&y.length===t.length&&y.every((S,_)=>S===t[_])}return{matches:b,render:s,dispose:w}}function Wv(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var qq,rpe,lpe,dpe,$v=u(()=>{"use strict";qq=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));rpe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;lpe=`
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
`;dpe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function IT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function eg(e){return IT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function upe(e){return IT(e)?eg({...eg(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function Zq({postType:e,postId:t,slot:n,interact:o}){let r=(0,Kv.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:p,writable:f,loaded:m}=(0,Kv.useSelect)(b=>{let x=b(Gv.store),y=x.getEntityRecord("postType",e,t),S=x.getEntityRecordEdits("postType",e,t)?.meta,_=y&&"meta"in y&&IT(y.meta)?y.meta:void 0,R=S&&Object.hasOwn(S,i)?S[i]:_?.[i],k=s==="media"&&typeof R=="number"&&R>0?x.getEntityRecord("postType","attachment",R):null;return{loaded:!!_,value:R,attachment:k,writable:!!_&&Object.hasOwn(_,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?upe(p):eg(c):eg(d),h=zv(g.src),w=h&&(0,Yv.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,PT.createPortal)(w,a):(0,Yv.jsx)(oT,{allowedTypes:["image"],render:({open:b})=>(0,PT.createPortal)((0,Yv.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,qv.__)("Replace image","spacepress-admin"):(0,qv.__)("Add image","spacepress-admin"),children:w||(0,qv.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!zv(x.url))return;let y=r.select(Xq.store),S=r.select(Gv.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||S.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let _=S.getEntityRecordEdits("postType",e,t)?.meta,{width:R,height:k}=eg(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof R=="number"&&{width:R},...typeof k=="number"&&{height:k}};r.dispatch(Gv.store).editEntityRecord("postType",e,t,{meta:{..._,[i]:C}})}})}var PT,Kv,Gv,Xq,qv,Yv,Jq=u(()=>{"use strict";PT=l(Ne(),1),Kv=l(Ee(),1),Gv=l(yt(),1),Xq=l(Wr(),1),qv=l(Te(),1);kv();$v();Yv=l(E(),1)});import{speak as eY}from"@wordpress/a11y";function NT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function tg(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!NT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function fpe({target:e,source:t,position:n,finish:o}){let r=(0,$r.useSelect)(ls.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,$r.useDispatch)(ls.store),{setIsInserterOpened:c}=(0,$r.useDispatch)(Xv.store),p=(0,$r.useSelect)(w=>tg(w(ls.store),e,t,n),[e,t,n]);if(!p)return null;function f(){let w=tg(r,e,t,n);w&&(o(),t?(a([t],r.getBlockRootClientId(t),w.root,w.index),d(t),eY((0,Cn.__)("Block moved.","spacepress-admin"))):c({rootClientId:w.root,insertionIndex:w.index}))}let m=()=>void s(p.root,p.marker),g=()=>void i(),h={before:t?(0,Cn.__)("Move before","spacepress-admin"):(0,Cn.__)("Insert before","spacepress-admin"),inside:t?(0,Cn.__)("Move inside","spacepress-admin"):(0,Cn.__)("Insert inside","spacepress-admin"),after:t?(0,Cn.__)("Move after","spacepress-admin"):(0,Cn.__)("Insert after","spacepress-admin")};return(0,Bn.jsx)(fi.MenuItem,{icon:{before:Dr,inside:fC,after:Ui}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function Qq({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,$r.useDispatch)(ls.store),i=(0,$r.useSelect)(d=>d(ls.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Dp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Bn.jsxs)(fi.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,Cn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Bn.jsx)(ls.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function tY(){let[e,t]=(0,Dp.useState)(null),[n,o]=(0,Dp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,$r.useDispatch)(ls.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,$r.useDispatch)(Xv.store),d=(0,$r.useSelect)(x=>x(Xv.store).isInserterOpened(),[]),{target:c,parent:p,children:f,canMove:m,validSource:g}=(0,$r.useSelect)(x=>{let y=x(ls.store),S=y.getSelectedBlockClientId(),_=k=>y.getBlockEditingMode(k)!=="disabled",R=S&&_(S)?S:null;return{target:R,parent:R&&y.getBlockParents(R,!0).find(_),children:R&&n&&!y.areInnerBlocksControlled(R)?y.getBlockOrder(R):null,canMove:n&&R&&NT(y,R),validSource:!e||NT(y,e)}},[e,n]);(0,Dp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function w(){t(null),h()}function b(x){h(),r(x)}return(0,Bn.jsx)(fi.DropdownMenu,{label:e?(0,Cn.__)("Place block","spacepress-admin"):(0,Cn.__)("Block placement","spacepress-admin"),text:e?(0,Cn.__)("Place","spacepress-admin"):void 0,icon:Uy,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Bn.jsxs)(Bn.Fragment,{children:[c&&c!==e&&(0,Bn.jsxs)(fi.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Bn.jsx)(fpe,{target:c,source:e,position:x,finish:w},x)),!e&&m&&(0,Bn.jsx)(fi.MenuItem,{icon:Uy,info:(0,Cn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),eY((0,Cn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Cn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Bn.jsx)(fi.MenuItem,{onClick:()=>{w(),r(e)},children:(0,Cn.__)("Cancel move","spacepress-admin")}),(0,Bn.jsxs)(fi.MenuGroup,{label:(0,Cn.__)("Select","spacepress-admin"),children:[p&&(0,Bn.jsx)(Qq,{id:p,choose:b}),f?.map((x,y)=>(0,Bn.jsx)(Qq,{id:x,index:y,choose:b},x)),(0,Bn.jsx)(fi.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,Cn.__)("Open List View","spacepress-admin")})]})]})})}var Dp,ls,fi,$r,Xv,Cn,Bn,MT=u(()=>{"use strict";Dp=l(D(),1),ls=l(sn(),1),fi=l(ot(),1),$r=l(Ee(),1),Xv=l(Wr(),1),Cn=l(Te(),1);Ge();Bn=l(E(),1)});var mi=bt((WZe,nY)=>{"use strict";nY.exports=window.wp.blocks});function mpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function oY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Vp.useState)(null),[s,a]=(0,Vp.useState)(null),d=(0,Bp.useSelect)(Zv.store),{selectBlock:c,duplicateBlocks:p,mergeBlocks:f}=(0,Bp.useDispatch)(Zv.store),{setIsListViewOpened:m}=(0,Bp.useDispatch)(AT.store),{order:g,current:h,multiple:w,canDuplicate:b,listOpen:x}=(0,Bp.useSelect)(_=>{let R=_(Zv.store),k=R.getBlockOrder(),C=R.getSelectedBlockClientId(),I=[C&&R.getBlockHierarchyRootClientId(C),s,k[n??0],k[0]].find(v=>v!=null&&k.includes(v)),A=I&&R.getBlockName(I);return{order:k,current:I,multiple:R.hasMultiSelection(),canDuplicate:A&&R.getBlockEditingMode(I)==="default"&&(0,Jv.hasBlockSupport)(A,"multiple",!0)&&R.canInsertBlockType(A,""),listOpen:_(AT.store).isListViewOpened()}},[s,n]),y=(r??t)&&!w;if((0,Vp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Vp.useLayoutEffect)(()=>{if(!y||!h)return;let _=e.ownerDocument,R=_.createElement("style"),k='[data-block="'+CSS.escape(h)+'"]';R.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${k}) > [data-block]:not(${k}) { display: none !important }
			.is-root-container > ${k} { margin-block: 0 !important }
		`,t&&(R.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${k} ),
				.is-root-container:has(> ${k}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${k} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${k}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${k} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),_.head.append(R),e.dataset.spFocus=t?"deck":"section";let C=T=>{if(T.defaultPrevented||T.isComposing||T.key!=="Backspace"&&T.key!=="Delete")return;let I=T.key==="Backspace",A=I?-1:1;if(!d.getAdjacentBlockClientId(h,A))return;let v=mpe(_,I);if(!v||v!==h&&d.getBlockRootClientId(v)!==h)return;let N=v!==h&&d.getAdjacentBlockClientId(v,A);if(N&&I)return;T.preventDefault();let P=d.getBlockName(v);N&&P&&d.canRemoveBlock(v)&&d.canRemoveBlock(N)&&(0,Jv.getBlockType)(P)?.merge&&f(v,N)};return e.addEventListener("keydown",C,!0),_.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),R.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+k)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,f]),!h||g.length<2&&!y&&!t)return null;let S=g.indexOf(h);return(0,Gr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Gr.jsx)(st,{variant:"minimal",tone:"neutral",icon:dC,label:t?(0,cs.__)("Focus slide","spacepress-admin"):(0,cs.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:w,onClick:()=>i(!y)}),y&&(0,Gr.jsxs)(Gr.Fragment,{children:[(0,Gr.jsx)(st,{variant:"minimal",tone:"neutral",icon:pc,label:t?(0,cs.__)("Previous slide","spacepress-admin"):(0,cs.__)("Previous section","spacepress-admin"),disabled:S===0,onClick:()=>void c(g[S-1],null)}),(0,Gr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,cs.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,Gr.jsxs)("span",{"aria-live":"polite",children:[S+1," / ",g.length]})}),(0,Gr.jsx)(st,{variant:"minimal",tone:"neutral",icon:Nf,label:t?(0,cs.__)("Next slide","spacepress-admin"):(0,cs.__)("Next section","spacepress-admin"),disabled:S===g.length-1,onClick:()=>void c(g[S+1],null)}),o&&b&&(0,Gr.jsx)(st,{variant:"minimal",tone:"neutral",icon:FC,label:t?(0,cs.__)("Duplicate slide","spacepress-admin"):(0,cs.__)("Duplicate section","spacepress-admin"),onClick:()=>void p([h])})]})]})}var Vp,Zv,Jv,Bp,AT,cs,Gr,rY=u(()=>{"use strict";Vp=l(D(),1),Zv=l(sn(),1),Jv=l(mi(),1),Bp=l(Ee(),1),AT=l(Wr(),1),cs=l(Te(),1);Ge();Gt();Gr=l(E(),1)});var ng=bt((YZe,iY)=>{"use strict";iY.exports=window.wp.preferences});function t1(e){return(0,e1.useSelect)(t=>!!t(OT.store).get(Fp,e),[e])}function lY(e,t,n,o){let[r,i]=(0,aa.useState)("design"),[s,a]=(0,aa.useState)(!1);(0,aa.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function p(m){m!=="interact"&&i(m),a(m==="interact")}(0,aa.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,aa.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=gpe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=t1("markFields");return(0,aa.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:p,exit:()=>a(!1)}}function cY({mode:e,choose:t}){let n={content:{icon:c5,title:(0,sa.__)("Content","spacepress-admin"),info:(0,sa.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Za,title:(0,sa.__)("Design","spacepress-admin"),info:(0,sa.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:Zd,title:(0,sa.__)("Interact","spacepress-admin"),info:(0,sa.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Hp.jsx)(_l.DropdownMenu,{label:(0,sa.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:nr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Hp.jsx)(_l.MenuGroup,{children:["content","design","interact"].map(r=>(0,Hp.jsx)(_l.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function dY({body:e,exit:t}){return(0,aa.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Hp.jsx)("div",{className:"spacepress-interact-exit",children:(0,Hp.jsx)(_l.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,sa.__)("Back to editing","spacepress-admin")})})}var aa,_l,sa,e1,OT,Hp,Fp,Fc,sY,aY,Qv,gpe,LT=u(()=>{"use strict";aa=l(D(),1),_l=l(ot(),1),sa=l(Te(),1);Ge();e1=l(Ee(),1),OT=l(ng(),1),Hp=l(E(),1),Fp="spacepress-admin";(0,e1.dispatch)(OT.store).setDefaults(Fp,{markFields:!0,pageStyles:!0});Fc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",sY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",aY="[data-sp-shared][data-sp-shared]",Qv=":not(:focus-visible, :hover, [data-sp-revealed])",gpe=`
	${Fc} [data-sp-edit] { cursor: text }
	${Fc} :is([data-sp-edit], [data-sp-edit-media], ${sY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Fc} :is([data-sp-edit], [data-sp-edit-media])${Qv},
	body[data-sp-mark-fields] ${Fc} ${sY}${Qv} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Fc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${Qv} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Fc} ${aY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Fc} ${aY}${Qv} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function DT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function mY(e,t){return t.isValid&&DT(e,t.clientId)&&(0,Do.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>mY(e,n))}function pY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>DT(e,i)))return{};let o=new Set(t.filter(i=>(0,Do.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Do.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&mY(e,s)&&e.getBlockParents(i).every(a=>DT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function uY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Do.createBlock)(e,o)}function gY(e){let[t,n]=(0,jc.useState)(!1),[o]=(0,jc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,xn.jsxs)(xn.Fragment,{children:[(0,xn.jsx)(st,{variant:"minimal",tone:"neutral",icon:Kd,label:(0,la.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,xn.jsx)(hpe,{names:o,...e,close:()=>n(!1)})]}):null}function hpe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,jc.useState)(""),[s,a]=(0,jc.useState)(),d=(0,og.useSelect)(jp.store),{insertBlocks:c}=(0,og.useDispatch)(jp.store),p=(0,og.useSelect)(b=>pY(b(jp.store),e),[e]),f=Object.entries(p).flatMap(([b,x])=>{let y=(0,Do.getBlockType)(b);if(!y)return[];let S=x&&(Do.getBlockLabel??Do.__experimentalGetBlockLabel)(y,x.attributes,"list-view"),_=y.title;return[_,S].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:_,label:S,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,jc.useMemo)(()=>m&&uY(m.name,m.block),[m?.name,m?.block]),h=(0,fY.useRefEffect)(b=>Wv(b,".block-editor-block-preview__content iframe",x=>Uv(x,t,n,!0)),[t,n]);function w(){let b=pY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:y}=d.getBlockInsertionPoint(),S=uY(m.name,b[m.name]);o(),c([(0,Do.cloneSanitizedBlock)(S)],x,y,!0,null)}return(0,xn.jsx)(zp.Modal,{title:(0,la.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,xn.jsxs)("div",{className:"spacepress-components",children:[(0,xn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,xn.jsx)(zp.SearchControl,{label:(0,la.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,xn.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:y})=>(0,xn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,y&&y!==x&&(0,xn.jsx)("span",{children:y})]},b))})]}),g?(0,xn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,xn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,xn.jsx)(jp.BlockPreview,{blocks:g},m.name)}),(0,xn.jsx)(zp.Button,{variant:"primary",onClick:w,children:(0,la.sprintf)((0,la.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,xn.jsx)("p",{role:"status",children:r?(0,la.__)("No matching components.","spacepress-admin"):(0,la.__)("No components can be inserted here.","spacepress-admin")})]})})}var jc,jp,Do,fY,zp,og,la,xn,hY=u(()=>{"use strict";jc=l(D(),1),jp=l(sn(),1),Do=l(mi(),1),fY=l(tr(),1);$v();zp=l(ot(),1),og=l(Ee(),1),la=l(Te(),1);Ge();Gt();xn=l(E(),1)});import{errorMessage as bpe}from"@spacepress-admin/admin-toolkit";function xY({postId:e,postType:t}){let[n,o]=(0,zc.useState)(!1);return t!=="page"?null:(0,En.jsxs)(En.Fragment,{children:[(0,En.jsx)(st,{variant:"minimal",tone:"neutral",icon:Fs,label:(0,qr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,En.jsx)(xpe,{postId:e,close:()=>o(!1)},e)]})}function xpe({postId:e,close:t}){let[n,o]=(0,zc.useState)(""),[r,i]=(0,zc.useState)(""),[s,a]=(0,zc.useState)(!1),[d,c]=(0,zc.useState)(""),[p,f]=(0,zc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,bY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(bpe(g,(0,qr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,En.jsx)(ds.Modal,{title:p?(0,qr.__)("Draft created","spacepress-admin"):(0,qr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:p?(0,En.jsxs)(En.Fragment,{children:[(0,En.jsx)("p",{children:(0,qr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,En.jsx)(ds.Button,{variant:"primary",href:p,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,qr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,En.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,En.jsx)("p",{children:(0,qr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,En.jsx)(ds.Notice,{status:"error",isDismissible:!1,children:d}),(0,En.jsx)(ds.TextControl,{label:(0,qr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,En.jsx)(ds.TextControl,{label:(0,qr.__)("Slug","spacepress-admin"),disabled:s,help:(0,qr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,En.jsx)(ds.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,qr.__)("Create draft","spacepress-admin")})]})})}var zc,bY,ds,qr,En,yY=u(()=>{"use strict";zc=l(D(),1),bY=l(oo(),1),ds=l(ot(),1);Ge();qr=l(Te(),1);Gt();En=l(E(),1)});import{SiteIconBackButton as ype}from"@spacepress-admin/admin-toolkit";function BT(){if(li()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(fl()??"/")}function vY({postType:e}){let t=Ep();return(0,wY.useSelect)(o=>!!o(Le).getDashboardContext().inplace,[])?(0,n1.jsx)(gt,{icon:Wi,label:(0,VT.__)("Back to page","spacepress-admin"),onClick:BT}):t?t.compact?(0,n1.jsx)(gt,{icon:Wi,label:(0,VT.__)("Go back","spacepress-admin"),onClick:()=>Mc("admin")}):null:(0,n1.jsx)(ype,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!yv()})}var wY,VT,n1,HT=u(()=>{"use strict";wY=l(Ee(),1),VT=l(Te(),1);Ge();Js();mv();Um();go();ns();as();n1=l(E(),1)});import{unlock as CY}from"@spacepress-admin/admin-toolkit";function PY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function SY(e,t){return PY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function IY(e,t,n){let o=(0,ps.useSelect)(L=>L(Le).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,Tn.useState)(null),[a,d]=(0,Tn.useState)(null),c=t1("pageStyles"),[p,f]=(0,Tn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,ps.useSelect)(L=>{let j=m&&L(EY.store).getEntityRecord("postType",e,t);return{status:j&&"status"in j?j.status:void 0,slug:j&&"slug"in j?j.slug:void 0}},[m,e,t]),w=m&&p?.postId===t&&p.postType===e?p:null,b=(0,Tn.useMemo)(()=>w?.styles.length?w.styles:r?.styles??_pe,[w,r]);(0,Tn.useEffect)(()=>{if(!m)return;let L=new AbortController;return(0,kY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:L.signal}).then(j=>{L.signal.aborted||f(j)}).catch(()=>{L.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>L.abort()},[t,e,m,g,h]);let x=(0,Tn.useRef)(null),y=(0,ps.useSelect)(L=>{if(r?.block==null||x.current===r)return null;let j=L(gi.store);return j.getCurrentPostType()!==e||String(j.getCurrentPostId())!==t?null:L(o1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:S}=(0,ps.useDispatch)(o1.store),_=(0,ps.useSelect)(L=>{let j=L(o1.store);return!n&&e==="sp_tsx_page"&&!j.hasSelectedBlock()?j.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:R}=(0,ps.useDispatch)(wpe),{on:k}=Vn(),C=(0,Tn.useRef)(null);(0,Tn.useEffect)(()=>{!_||C.current===t||(C.current=t,S(_,null),!k&&window.matchMedia("(min-width: 782px)").matches&&R("core","edit-post/block"))},[_,t,S,R,k]);let[T,I]=(0,Tn.useState)([]),A=(0,Tn.useRef)(void 0);(0,Tn.useLayoutEffect)(()=>{if(I([]),!i||!c||!w&&!r){A.current?.dispose(),A.current=void 0;return}A.current?.matches(i,b)||(A.current?.dispose(),A.current=TT(i,b)),A.current?.render(w?.layout,!1,w?.imageFields?{fields:w.imageFields,mount:I}:void 0)},[i,r,w,c,b]);let v=(0,Tn.useRef)(null),N=(0,Tn.useRef)(null),P=(0,Up.useRefEffect)(L=>()=>{A.current?.dispose(),A.current=void 0;let B=Array.from(L.querySelectorAll(".is-root-container > [data-block]")).findIndex(H=>H.matches(".is-selected, .has-child-selected"));N.current=B<0?null:B},[]),O=(0,Up.useRefEffect)(L=>{if(!(!w&&!r))return Wv(L,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',j=>{let B=c?Uv(j,w?.layout,b):void 0,H=N.current??r?.block??null;v.current=H;let V=H===null?void 0:SY(j,H);return()=>{V?.(),B?.()}})},[c,r,w,b]),M=(0,Up.useRefEffect)(L=>{let j=v.current;if(j!=null)return v.current=null,SY(L,j);if(r?.block==null||x.current===r)return;let B=()=>{x.current=r};return PY(L,()=>w&&y?L.querySelector('[data-block="'+y+'"]'):null,H=>{H.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),B(),y&&S(y,null)},B)},[r,w,y,S]);return{page:r,site:w,pageStyles:b,images:T,body:i,setBody:s,deck:a===r,styleRef:P,focusRef:M,revisionsRef:O}}function NY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=Vn(),d=(0,Up.useViewportMatch)("medium"),c=(0,ps.useSelect)(g=>CY(g(gi.store)).isRevisionsMode(),[]),p=t1("pageStyles"),{toggle:f}=(0,ps.useDispatch)(TY.store),m=!!t?.layout||n.length>0;return(0,Ut.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Sl.__)("Page editing","spacepress-admin"),children:[e?(0,Ut.jsx)(st,{variant:"minimal",tone:"neutral",icon:Wi,label:(0,Sl.__)("Back to page","spacepress-admin"),onClick:BT}):s,a.available&&!c&&(d?(0,Ut.jsx)(RY.Button,{size:"compact",onClick:a.showStudio,children:(0,Sl.__)("Close editing tools","spacepress-admin")}):(0,Ut.jsx)(st,{variant:"minimal",tone:"neutral",icon:Bs,label:(0,Sl.__)("Close editing tools","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Ut.jsx)(cY,{...i}),!d&&!c&&(0,Ut.jsxs)(Ut.Fragment,{children:[(0,Ut.jsx)(gi.EditorHistoryUndo,{size:"compact"}),(0,Ut.jsx)(gi.EditorHistoryRedo,{size:"compact"})]}),(0,Ut.jsxs)(vpe,{children:[i.mode==="content"&&(0,Ut.jsx)(_Y,{scope:Fp,name:"markFields",label:(0,Sl.__)("Mark editable text","spacepress-admin")}),m&&(0,Ut.jsx)(_Y,{scope:Fp,name:"pageStyles",label:(0,Sl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Ut.jsx)(st,{variant:"minimal",tone:"neutral",icon:op,label:(0,Sl.__)("Use page styles","spacepress-admin"),"aria-pressed":p,onClick:()=>void f(Fp,"pageStyles")}),e&&o&&!i.fixed&&(0,Ut.jsx)(oY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Ut.jsxs)(Ut.Fragment,{children:[o&&(0,Ut.jsx)(gY,{layout:t?.layout,styles:n}),(0,Ut.jsx)(tY,{})]}),t?.canCopyPage&&(0,Ut.jsx)(xY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Ut.jsx)(iq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Ut.jsx)(gi.PostLastRevision,{})]})}var Tn,kY,RY,gi,o1,ps,EY,Up,Sl,TY,Ut,wpe,_Y,vpe,_pe,MY=u(()=>{"use strict";Tn=l(D(),1),kY=l(oo(),1);$v();MT();rY();LT();hY();Cv();yY();HT();ss();RY=l(ot(),1);Gt();Ge();gi=l(Wr(),1),o1=l(sn(),1),ps=l(Ee(),1),EY=l(yt(),1),Up=l(tr(),1),Sl=l(Te(),1),TY=l(ng(),1);go();Ut=l(E(),1),{interfaceStore:wpe,MoreMenuPreferenceItem:_Y,ViewMoreMenuGroup:vpe}=CY(gi.privateApis);_pe=[]});var OY=bt((TJe,AY)=>{"use strict";AY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function Uc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ca.get(Hn(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>Uc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&r1 in t.meta&&(o.meta={...t.meta,[r1]:n.document});for(let[i,s]of Object.entries(n.params))if(VY.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Wc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function kpe(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>VY.includes(i)||i.startsWith("c_"))?ca.set(Hn(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ca.delete(Hn(e,t.id))}function l1(e,t){ca.clear();let n=e.select(Wp.store);for(let o of t){if(!o.params||o.stale)continue;let r=ar(o);ca.set(Hn(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Wp.store).receiveEntityRecords("postType",r,[Uc(r,i)])}}function ig(e){let t=rg();if(ca.clear(),!e)return;let n=e.select(Wp.store);for(let o of t){let r=ar(o);n.hasEntityRecord("postType",r,o.id)&&(0,i1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Wp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Wp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var i1,s1,Wp,$p,a1,Spe,DY,r1,VY,ca,Hn,rg,ar,Wc,LY,FT,BY,c1=u(()=>{"use strict";i1=l(oo(),1),s1=l(mi(),1),Wp=l(yt(),1),$p={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},a1=Object.fromEntries(Object.entries($p).map(([e,t])=>[t,e])),Spe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,DY=/"_rev":"(?:[^"\\]|\\.)*"/,r1="_crdt_document",VY=["title","content","excerpt"],ca=new Map,Hn=(e,t)=>e+"/"+t,rg=()=>Array.from(ca.values()),ar=e=>a1[e.rest],Wc=(e,t)=>typeof t=="string"?e.replace(DY,()=>'"_rev":'+JSON.stringify(t)):e;LY=e=>(0,s1.serialize)((0,s1.parse)(e.replace(DY,'"_rev":""'))),FT=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||LY(e)===LY(t));i1.default.use((e,t)=>{let n=ca.size&&!e.bare?Spe.exec(e.path??""):null;if(!n)return t(e);let o=a1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(p=>Uc(o,p)):Uc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(p=>Uc(o,p)):Uc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ca.get(Hn(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(FT(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(kpe(o,s,i,a),Uc(o,a)))});BY=({rest:e,id:t})=>(0,i1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function Cpe(e,t){let n=FY.get(e);if(n?.content===t)return n.text;let o=UY((0,sg.__unstableSerializeAndClean)((0,sg.parse)(t)));return FY.set(e,{content:t,text:o}),o}function $c(e,t,n,o,r){let i=e.select(d1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,sg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function p1(e,t,n){let o=e.select(d1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=jY.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;jY.set(s,d);let p=Object.entries(i).filter(([f,m])=>{let g=Rpe(r[f]);if(f!=="content")return(0,zY.default)(HY(g),HY(m));let h=$c(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&UY(h)===Cpe(s,g)});p.length&&e.dispatch(d1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(p))}var sg,d1,zY,Rpe,HY,UY,FY,jY,ag=u(()=>{"use strict";sg=l(mi(),1),d1=l(yt(),1),zY=l(OY(),1);c1();Rpe=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,HY=e=>{if(!e||typeof e!="object")return e;let{[r1]:t,...n}=e;return n},UY=e=>Wc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),FY=new Map;jY=new Map});import{useNavigate as Epe}from"@wordpress/route";import{errorMessage as Tpe}from"@spacepress-admin/admin-toolkit";function qY({close:e}){let t=(0,Gc.useRegistry)(),n=Epe(),{createSuccessNotice:o}=(0,Gc.useDispatch)(GY.store),{clearEntityRecordEdits:r}=(0,Gc.useDispatch)(m1.store),i=(0,Gc.useSelect)(w=>w(m1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:w,name:b,key:x,title:y})=>w==="postType"&&x!==void 0&&Object.hasOwn(WY,b)?[{name:b,key:x,title:y||(0,lr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,u1.useState)(""),[p,f]=(0,u1.useState)(!1),[m,g]=(0,u1.useState)("");async function h(){if(!(p||!s.length)){f(!0),g("");try{let w=t.select(m1.store),{id:b}=await(0,f1.default)({path:$Y,method:"POST",data:{title:d.trim()}});for(let{name:x,key:y}of s){let S=w.getEntityRecordNonTransientEdits("postType",x,y),_="content"in S?{...S,content:$c(t,x,y,S.content,_n(x))}:S;await(0,f1.default)({path:`/wp/v2/${WY[x]}/${y}`,method:"POST",data:{..._,sp_review:b}})}if(await(0,f1.default)({path:`${$Y}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:y}of s)_n(x)||(di.delete(x+"/"+y),r("postType",x,y))}),e(),s.some(({name:x})=>_n(x))){o((0,lr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(w){g(Tpe(w,(0,lr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,hi.jsx)(kl.Modal,{title:(0,lr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{p||e()},isDismissible:!p,children:(0,hi.jsxs)("form",{className:"spacepress-share-review",onSubmit:w=>{w.preventDefault(),h()},children:[(0,hi.jsx)("p",{children:(0,lr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,hi.jsx)("ul",{children:s.map(w=>(0,hi.jsx)("li",{children:w.title},w.name+w.key))}),a>0&&(0,hi.jsx)("p",{children:(0,lr.sprintf)((0,lr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,hi.jsx)(kl.Notice,{status:"error",isDismissible:!1,children:m}),(0,hi.jsx)(kl.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,lr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,lr.__)("June programme","spacepress-admin"),disabled:p}),(0,hi.jsx)(kl.Button,{type:"submit",variant:"primary",isBusy:p,disabled:p||!s.length,children:(0,lr.__)("Share","spacepress-admin")})]})})}var u1,f1,kl,m1,Gc,lr,GY,hi,WY,$Y,YY=u(()=>{"use strict";u1=l(D(),1),f1=l(oo(),1),kl=l(ot(),1),m1=l(yt(),1),Gc=l(Ee(),1),lr=l(Te(),1),GY=l(fo(),1);vr();ag();ns();hi=l(E(),1),WY={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},$Y="/spacepress-admin/v1/reviews"});import{unlock as Ppe}from"@spacepress-admin/admin-toolkit";function QY(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function KY(e){let t=String(e.id);return{key:ts("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,ZY.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,JY.__)("(no title)","spacepress-admin"),path:QY(e.link,e.status),saved:e.modified_gmt??""}}function eK({postType:e,postId:t},n,o){let r=n&&Rl(e),i=(0,Gp.useRegistry)(),[s,a]=(0,cr.useState)(1),[d,c]=(0,cr.useState)(""),p=ts(e,t),{records:f,more:m,loading:g}=(0,Gp.useSelect)(C=>{let T=[];if(!r)return{records:T,more:!1,loading:!1};let I=C(lg.store),A=M=>["postType","page",M],v=jT,N=!1;for(let M=1;M<=s;M++)v={...jT,page:M,...d&&{search:d}},T.push(...I.getEntityRecords(...A(v))??[]),N||=!I.hasFinishedResolution("getEntityRecords",A(v));let P=new Set(T.map(({id:M})=>M));for(let M of[p,...o]){let L=M.startsWith("page/")?Number(M.slice(5)):0,j=L&&!P.has(L)&&I.getEntityRecord("postType","page",L);j&&T.push(j)}let O=Ppe(I).getEntityRecordsPermissions("postType","page",T.map(({id:M})=>M));return{records:T.filter((M,L)=>O[L]?.update),more:(I.getEntityRecordsTotalPages(...A(v))??1)>s,loading:N}},[r,s,d,p,o]),[{react:h,unused:w},b]=(0,cr.useState)({react:[],unused:[]}),[x,y]=(0,cr.useState)(0);(0,cr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,zT.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:T,unused:I})=>b({react:T,unused:I}),()=>{}),()=>C.abort()},[r,x]);let S=(0,Gp.useSelect)(C=>{let T=Rl(e)&&C(lg.store).getEntityRecord("postType",e,t);return T&&"modified_gmt"in T?String(T.modified_gmt):""},[e,t]),_=(0,cr.useMemo)(()=>{let C=[];for(let T of f)w.includes(T.id)||C.push(KY(T));for(let{path:T,title:I,id:A,link:v}of h)C.push({key:A===null?"route:"+T:ts(g1,A),postType:g1,id:A===null?null:String(A),title:I,link:v,path:QY(v,"publish"),status:"publish",saved:""});return C.map(T=>T.key===p&&S?{...T,saved:S}:T).sort(Npe)},[f,h,w,p,S]),R=(0,cr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let T=h.find(({link:A})=>A===C.link)?.path,I=await(0,zT.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:T}});return y(A=>A+1),{postType:I.postType,postId:String(I.id)}},[h]),k=(0,cr.useCallback)(async C=>{let T=N=>N.path!==null&&cg(N.path)===cg(C),I=_.find(T),A=C.split("/").filter(Boolean).pop();return I||!A?I:(await i.resolveSelect(lg.store).getEntityRecords("postType","page",{...jT,slug:A}))?.map(KY).find(T)},[_,i]);return{pages:_,resolve:R,find:k,loading:g,more:m,loadMore:()=>a(C=>C+1),search:(0,XY.useDebounce)(C=>{c(C),a(1)},250)}}function tK(){let e=(0,Gp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(lg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?ts(g1,s):ts(r,i))}return Array.from(n).sort().join("|")},[]);return(0,cr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var cr,zT,lg,Gp,XY,ZY,JY,g1,Rl,Ipe,jT,cg,Npe,h1=u(()=>{"use strict";cr=l(D(),1),zT=l(oo(),1),lg=l(yt(),1),Gp=l(Ee(),1),XY=l(tr(),1),ZY=l(sv(),1),JY=l(Te(),1);ns();g1="sp_tsx_page",Rl=e=>e==="page"||e===g1,Ipe=50,jT={per_page:Ipe,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};cg=e=>e.replace(/\/*$/,"/"),Npe=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as Mpe}from"@wordpress/route";import{errorMessage as Ape,useRouter as Ope}from"@spacepress-admin/admin-toolkit";function Lpe(e,t,n){let o=(0,qc.useRegistry)(),r=(0,dr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,dr.useEffect)(()=>{if(!e)return;let i=o.select(dg.store),s=(c,p)=>Object.keys({...c,...p}).every(f=>c[f]===p[f]||typeof c[f]=="function"&&typeof p[f]=="string"),a=({name:c,id:p})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,p)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,p)}};for(let c of di.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:p,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||_n(p)||di.has(p+"/"+f))continue;let m={name:p,id:f},g=a(m);di.set(p+"/"+f,{record:m,...g,base:nK(g.saved)})}for(let c of di.values()){let{edits:p,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=nK(m.saved)),!(s(p,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,dg.store)},[e,o])}function sK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Rl(i),d=tK(),c=eK(e,a,d),{pages:p,resolve:f}=c,[m,g]=(0,dr.useState)(null),h=(0,qc.useRegistry)(),w=Ope(),b=Mpe(),{createErrorNotice:x,createInfoNotice:y}=(0,qc.useDispatch)(iK.store),S=ts(i,s),_=(0,dr.useCallback)(async v=>{let N=r(v.postType,v.postId);kG(w.state.location.pathname,w.buildLocation({to:N}).pathname),await b({to:N,viewTransition:!1})},[r,b,w]),R=(0,dr.useCallback)(async v=>{if(v.key!==S){g(v.key);try{await _(await f(v))}catch(N){x(Ape(N,(0,pg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[S,_,f,x]),k=(0,dr.useCallback)(()=>{let v=h.select(dg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return IG(S,v);let N=h.select(rK.store);NG(S,t,v,P=>{let O=N.getBlockAttributes(P)?.url;return typeof O=="string"?O:void 0})},[t,S,i,s,n,h]);(0,dr.useEffect)(()=>a?wv(k):void 0,[a,k]);let C=({name:v,id:N})=>{if(v!=="sp_tsx_text")return Rl(v)?{postType:v,postId:String(N)}:null;let P=window.spComponentText?.page?.(Number(N));return P?{postType:"sp_tsx_page",postId:String(P)}:null},T=(0,qc.useSelect)(v=>{let N=a&&v(dg.store).getEntityRecord("postType",i,s);return N&&typeof N=="object"&&"tsxShared"in N&&Array.isArray(N.tsxShared)?N.tsxShared:void 0},[a,i,s]),I=v=>{let N=p.find(P=>P.key===ts(v.postType,v.postId))?.title;_(v).then(()=>{N&&y((0,pg.sprintf)((0,pg.__)("Showing the change on %s","spacepress-admin"),N),{type:"snackbar",id:"sp-undo-page"})})},A=(0,dr.useRef)(I);return A.current=I,(0,dr.useEffect)(()=>a?mI(v=>{let[N,P]=v.split("/");v!==S&&Rl(N)&&A.current({postType:N,postId:P})}):void 0,[a,S]),Lpe(a,v=>{if(v.name==="sp_tsx_text"&&T?.some(({id:P})=>P===Number(v.id)))return!0;let N=C(v);return!N||ts(N.postType,N.postId)===S},v=>{let N=C(v);N&&I(N)}),{...c,enabled:a,unsaved:d,key:S,opening:m,open:R,capture:k}}var dr,oK,rK,dg,qc,pg,iK,nK,aK=u(()=>{"use strict";dr=l(D(),1),oK=l(oo(),1),rK=l(sn(),1),dg=l(yt(),1),qc=l(Ee(),1),pg=l(Te(),1),iK=l(fo(),1);vr();h1();ns();nK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;oK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!_n("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&di.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function pK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(dK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(b1)&&fg(o))?n:[]}function UT(e,t){let n=pK(e);if(n.length)return n.flatMap((r,i)=>UT(r,`${t}.${i}`));let o=Yr((fg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function uK(e){for(;e?.children.length===1&&!e.children[0].matches(b1);)e=e.children[0];let t=Array.from(e?.children??[]).filter(dK),n=t.filter(fg);return e&&pK(e).length?UT(e,"drawn"):(n.length?n:t).flatMap((o,r)=>UT(o,"drawn"+r))}function Bpe(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&WT(o))?n:[]}function $T(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>Vpe.test(f)&&typeof m=="string"&&Yr(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(Yr(i));let a=Bpe(e);if(a.length)return a.flatMap(f=>$T(f,t));let d=Yr(WT(e)?.attributes.content)||fK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),p=c&&fg(c);return s(Yr(p?.textContent)||Yr(n.alt)||us(r,!0))}var lK,ug,Dpe,us,Yr,b1,Vpe,fg,cK,dK,WT,fK,mg=u(()=>{"use strict";lK=l(mi(),1),ug=l(Te(),1),Dpe={"core/paragraph":()=>(0,ug.__)("Text","spacepress-admin"),"core/image":()=>(0,ug.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,ug.__)("Buttons","spacepress-admin")},us=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,ug.__)("Section","spacepress-admin"):Dpe[e]?.()??(0,lK.getBlockType)(e)?.title??e,Yr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},b1="h1, h2, h3, h4",Vpe=/^(title|heading|headline|name)$/i,fg=e=>e.matches(b1)?e:e.querySelector(b1),cK=e=>{let t=fg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=Yr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},dK=e=>e.getBoundingClientRect().height>0;WT=e=>e.name==="core/heading"&&Yr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??WT(n),void 0),fK=e=>Yr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||fK(n),"")});function hK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function x1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?da(qT,o):[];return i.push(...[...da(".studio-zoom",o),...da(Hpe)].filter(s=>s.left<t.right+qp&&s.right>t.left-qp)),{top:Math.max(r.top,...da(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+qp,bottom:Math.min(r.bottom,hK(),...i.map(({top:s})=>s))-qp,left:Math.max(r.left,...(n?[]:da(".studio-outline",o)).map(({right:s})=>s))+qp,right:Math.min(r.right,...(n?[]:da(qT,o)).map(({left:s})=>s))-qp}}function GT(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function bK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,gK.useSelect)(p=>p(mK.store).getSelectedBlockClientId(),[]),s=(0,bi.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,bi.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,follow:0,quiet:0,timer:0}),d=(0,bi.useCallback)(()=>{let p=a.current,{clientId:f,narrow:m}=s.current,g=n?.ownerDocument.defaultView?.frameElement,h=f&&n?.querySelector(`[data-block="${f}"]`),w=h&&(h.querySelector("[data-studio-chosen]")??h);if(!n||!t||!g||!w||p.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let b=g.getBoundingClientRect(),x=b.width/(g.offsetWidth||1),y=({left:L,right:j,top:B,bottom:H})=>({left:b.left+L*x,right:b.left+j*x,top:b.top+B*x,bottom:b.top+H*x}),S=y(w.getBoundingClientRect()),_=Fpe(n,h),{x:R,y:k}=p.point,C=_?y(_):p.mode==="pointer"?y({left:R-2,right:R+2,top:k-12,bottom:k+12}):null,T=da(".studio-block-tools",t),I={left:Math.min(S.left,...T.map(({left:L})=>L)),right:S.right,top:Math.min(S.top,...T.filter(({bottom:L})=>L<=S.top+2).map(({top:L})=>L)),bottom:S.bottom},A=x1(t,I,m);if(A.bottom-A.top<24)return;let v=p.mode==="pointer"&&C?GT(C.top,C.bottom,A.top,A.bottom,[C.top,C.bottom]):GT(I.top,I.bottom,A.top,A.bottom,C?[C.top,C.bottom]:[I.top,I.top+A.bottom-A.top]),N=I.right-I.left>A.right-A.left?S:I,P=p.mode==="pointer"&&C?C:N,O=GT(P.left,P.right,A.left,A.right,C?[C.left,C.right]:[P.left,P.left+A.right-A.left]);if(O>1&&s.current.makeRoom()&&(O=0),Math.abs(v)<1&&Math.abs(O)<1)return;let M=p.mode==="caret"||m||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:v,left:O,behavior:M?"instant":"smooth"})},[n,t]),c=(0,bi.useCallback)((p,f)=>{let m=a.current;performance.now()<m.quiet||(m.mode=p,clearTimeout(m.timer),m.timer=window.setTimeout(d,f))},[d]);return(0,bi.useEffect)(()=>{let p=a.current;p.follow=performance.now()+1500,!(!e||!i||p.down||performance.now()-p.pressed<Yp)&&c("block",Yp)},[e,i,c]),(0,bi.useEffect)(()=>{if(!e||!n||!t)return;let p=n.ownerDocument,f=a.current,m=y=>{Object.assign(f,{down:!0,pressed:performance.now(),point:{x:y.clientX,y:y.clientY},follow:0}),clearTimeout(f.timer)},g=()=>{f.down&&(f.down=!1,c("pointer",Yp))},h=()=>{f.follow=performance.now()+1500,f.pressed=-1/0},w=()=>{f.down||performance.now()>f.follow||performance.now()-f.pressed<Yp||c("caret",0)},b=()=>{h(),w()},x=()=>{f.follow=0,clearTimeout(f.timer)};p.addEventListener("pointerdown",m,!0);for(let y of[p,window])y.addEventListener("pointerup",g,!0),y.addEventListener("pointercancel",g,!0);return p.addEventListener("keydown",h,!0),p.addEventListener("input",b,!0),p.addEventListener("selectionchange",w),p.addEventListener("wheel",x,{passive:!0}),t.addEventListener("wheel",x,{passive:!0}),()=>{clearTimeout(f.timer),p.removeEventListener("pointerdown",m,!0);for(let y of[p,window])y.removeEventListener("pointerup",g,!0),y.removeEventListener("pointercancel",g,!0);p.removeEventListener("keydown",h,!0),p.removeEventListener("input",b,!0),p.removeEventListener("selectionchange",w),p.removeEventListener("wheel",x),t.removeEventListener("wheel",x)}},[e,n,t,c]),(0,bi.useEffect)(()=>{let p=t?.parentElement;if(!e||!t||!p)return;let f=document.documentElement,m=a.current,g=()=>{let{narrow:S}=s.current,_=S?da(qT,p)[0]:void 0,R=da(".studio-zoom",p)[0],k=Math.max(0,window.innerHeight-hK());if(p.toggleAttribute("data-keyboard",k>80),f.style.setProperty("--studio-keyboard",k+"px"),f.style.setProperty("--studio-below",Math.round(k+(_?.height??(S&&R?R.height+10:0)))+"px"),m.down)return;let C=performance.now()-m.pressed<2*Yp,T=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(C&&!S?"pointer":T&&!C?"caret":"block",C?Yp:30)},h=new ResizeObserver(g),w=()=>{h.disconnect();for(let S of p.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))h.observe(S)},b=new MutationObserver(w);b.observe(p,{childList:!0}),w();let x=document.querySelector(".spacepress-admin-notices__snackbar"),y=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&g()});return x&&y.observe(x,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",g),window.visualViewport?.addEventListener("scroll",g),()=>{h.disconnect(),b.disconnect(),y.disconnect(),window.visualViewport?.removeEventListener("resize",g),window.visualViewport?.removeEventListener("scroll",g),f.style.removeProperty("--studio-keyboard"),f.style.removeProperty("--studio-below")}},[e,t,n,c]),(0,bi.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[])}function Fpe(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var bi,mK,gK,qp,Yp,qT,Hpe,da,YT=u(()=>{"use strict";bi=l(D(),1),mK=l(sn(),1),gK=l(Ee(),1),qp=8,Yp=340,qT=".studio-inspector, .studio-notes",Hpe=".spacepress-admin-notices__snackbar .components-snackbar",da=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as KT}from"@wordpress/a11y";function xK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let p=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return p?.width&&p.height?p:null},a=[],d=c=>{let p=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=p.indexOf(n);if(c&&!p.length){let g=s(c),h=g&&tg(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}p.forEach((g,h)=>{let w=s(g),b=x=>{if(!w)return;let y=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),S=y?null:tg(e,g,n,x);if(!y&&!S)return;let _=x==="after";a.push({to:S,beside:g,position:x,line:f?{x:_?w.right+4:w.left-4,y:w.top,width:0,height:w.height}:{x:w.left,y:Math.max(2,_?w.bottom+6:w.top-6),width:w.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===p.length-1&&h!==m&&b("after")})};return d(""),a}function jpe(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function zpe(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function wK({body:e,index:t,clientId:n,label:o}){let r=(0,y1.useSelect)(ZT.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,y1.useDispatch)(ZT.store),[c,p]=(0,Kr.useState)(null),[f,m]=(0,Kr.useState)(null),g=(0,Kr.useRef)(null),h=(0,Kr.useRef)(null),w=(0,Kr.useRef)(null),b=(0,Kr.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,y=v=>{b.current=v,m(v)},S=v=>{let N=v?b.current?.to:null;w.current=null,s(),p(null),y(null),N&&(a([n],r.getBlockRootClientId(n)??"",N.root,N.index),d(n,null),KT((0,xi.__)("Block moved.","spacepress-admin")))},_=(0,Kr.useRef)(S);_.current=S,(0,Kr.useEffect)(()=>{if(!c)return;let v=document.querySelector(".studio");v?.setAttribute("data-dragging",c);let N=O=>{O.key==="Escape"&&(O.preventDefault(),O.stopImmediatePropagation(),_.current(!1),KT((0,xi.__)("The block stays where it was.","spacepress-admin")))},P=e.ownerDocument;return window.addEventListener("keydown",N,!0),P.addEventListener("keydown",N,!0),()=>{v?.removeAttribute("data-dragging"),window.removeEventListener("keydown",N,!0),P.removeEventListener("keydown",N,!0)}},[c,e]),(0,Kr.useEffect)(()=>{let v=document.querySelector(".studio-stage");if(c!=="pointer"||!v||!x)return;let N=!!v.closest("[data-narrow]"),P=[],O=-1/0,M=requestAnimationFrame(function L(j){let B=w.current;if(!B)return;let H=x.getBoundingClientRect(),V=H.width/(x.offsetWidth||1);j-O>300&&(P=xK(r,e,n),O=j);let W=(B.y-H.top)/V,G=zpe(jpe(r,e,n,W)?P.filter(({to:Z})=>Z):P,(B.x-H.left)/V,W);if((G?.beside!==b.current?.beside||G?.position!==b.current?.position||G?.line.y!==b.current?.line.y||G?.line.x!==b.current?.line.x)&&y(G),g.current){let{offsetWidth:Z,offsetHeight:be}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-Z-28))}px, ${Math.min(B.y,window.innerHeight-be-28)}px)`}let{top:te,bottom:z}=x1(v,{left:B.x,right:B.x},N),$=Math.min(90,(z-te)/6),ee=B.y<te+$?B.y-te-$:B.y>z-$?B.y-z+$:0;ee&&v.scrollBy(0,Math.max(-14,Math.min(14,ee/4))),M=requestAnimationFrame(L)});return()=>cancelAnimationFrame(M)},[c,e,r,n,x]);function R(v){if(v.button!==0||!v.isPrimary)return;v.currentTarget.setPointerCapture(v.pointerId);let N={x:v.clientX,y:v.clientY};w.current={id:v.pointerId,...N,from:N}}function k(v){let N=w.current;N?.id===v.pointerId&&(Object.assign(N,{x:v.clientX,y:v.clientY}),!(c||Math.hypot(N.x-N.from.x,N.y-N.from.y)<4)&&(p("pointer"),i([n])))}function C(v,N){w.current?.id===v.pointerId&&(c?S(N):w.current=null)}function T(v){if(c==="pointer")return;let N={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[v.key];if(v.key==="Enter"||v.key===" "){if(v.preventDefault(),c)return S(!0)}else if(!N||!c)return;v.preventDefault(),v.stopPropagation();let P=xK(r,e,n),O=b.current?P.findIndex(({beside:L,position:j})=>L===b.current.beside&&j===b.current.position):P.findIndex(({to:L})=>!L),M=P[Math.min(P.length-1,Math.max(0,O+(N??0)))];M&&(p("keys"),y(M),A(M),KT(M.to?I(M):(0,xi.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function I({beside:v,position:N}){let P=e.querySelector(`[data-block="${v}"]`),O=P&&cK(P)||us(r.getBlockName(v),!r.getBlockRootClientId(v));return(0,xi.sprintf)({before:(0,xi.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,xi.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,xi.__)("After \u201C%s\u201D","spacepress-admin")}[N],O)}function A({line:v}){let N=document.querySelector(".studio-stage");if(!N||!x)return;let P=x.getBoundingClientRect(),O=P.width/(x.offsetWidth||1),{top:M,bottom:L}=x1(N,{left:P.left,right:P.right},!!N.closest("[data-narrow]")),j=P.top+v.y*O;(j<M+20||j>L-20)&&N.scrollBy({top:j-(M+L)/2,behavior:"instant"})}return(0,fs.jsxs)(fs.Fragment,{children:[(0,fs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,xi.__)("Drag to move","spacepress-admin"),"aria-description":(0,xi.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:R,onPointerMove:k,onPointerUp:v=>C(v,!0),onPointerCancel:v=>C(v,!1),onKeyDown:T,onBlur:()=>{c==="keys"&&S(!1)},children:(0,fs.jsx)(yK.Icon,{icon:eC,size:16})}),c==="pointer"&&(0,XT.createPortal)((0,fs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,fs.jsx)("small",{children:I(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,XT.createPortal)((0,fs.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:JT(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Kr,XT,ZT,yK,y1,xi,fs,JT,vK=u(()=>{"use strict";Kr=l(D(),1),XT=l(wr(),1),ZT=l(sn(),1),yK=l(ot(),1),y1=l(Ee(),1),xi=l(Te(),1);Ge();MT();mg();YT();fs=l(E(),1),JT=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Wpe(e,t,n){let[o,r]=(0,w1.useState)(null),i=(0,Kp.useSelect)(s=>t?s(gg.store).getBlocks():null,[t]);return(0,w1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:p,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===p&&h.y===f&&h.width===m&&h.height===g?h:{x:p,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function $pe(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Gpe({body:e,clientId:t,close:n}){let o=(0,Kp.useSelect)(gg.store),{insertBlock:r}=(0,Kp.useDispatch)(gg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,pa.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let p=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,pa.createBlock)("core/buttons",{},[(0,pa.createBlock)("core/button")]):c==="core/group"?(0,pa.createBlock)(c,{layout:{type:"default"}},[(0,pa.createBlock)("core/heading"),(0,pa.createBlock)("core/paragraph")]):(0,pa.createBlock)(c,p&&window.spInline?.empty({...p,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),$pe(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,pr.jsxs)(Xr.NavigableMenu,{role:"menu","aria-label":(0,ms.__)("Add below","spacepress-admin"),children:[(0,pr.jsx)(Xr.MenuGroup,{children:Upe.filter(({name:c,top:p})=>s(c)&&(!p||!i)).map(({name:c,label:p,icon:f})=>(0,pr.jsx)(Xr.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:p()},c))}),a.length>0&&(0,pr.jsx)(Xr.MenuGroup,{label:(0,ms.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,pr.jsx)(Xr.MenuItem,{onClick:()=>d(c),children:us(c)},c))})]})}function v1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,Kp.useSelect)(f=>{let m=f(gg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",w=g?m.getBlockRootClientId(g):null;return{clientId:g,root:w,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(w??void 0)}},[]),c=Wpe(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let p=us(s,i==="");return(0,pr.jsxs)("div",{role:"toolbar","aria-label":p,className:"studio-block-tools",style:c?JT(t,c):void 0,children:[d&&(0,pr.jsx)(Xr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,pr.jsx)("button",{type:"button","aria-label":(0,ms.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,pr.jsx)(Xr.Icon,{icon:uc,size:16})}),renderContent:({onClose:f})=>(0,pr.jsx)(Gpe,{body:e,clientId:r,close:f})}),a&&(0,pr.jsx)(wK,{body:e,index:t,clientId:r,label:p},r)]})}var w1,gg,pa,Xr,Kp,ms,pr,Upe,QT=u(()=>{"use strict";w1=l(D(),1),gg=l(sn(),1),pa=l(mi(),1),Xr=l(ot(),1),Kp=l(Ee(),1),ms=l(Te(),1);Ge();vK();mg();as();pr=l(E(),1),Upe=[{name:"core/heading",label:()=>(0,ms.__)("Heading","spacepress-admin"),icon:Oq,top:!1},{name:"core/paragraph",label:()=>(0,ms.__)("Text","spacepress-admin"),icon:Lq,top:!1},{name:"core/button",label:()=>(0,ms.__)("Button","spacepress-admin"),icon:PR,top:!1},{name:"core/image",label:()=>(0,ms.__)("Picture","spacepress-admin"),icon:zs,top:!1},{name:"core/group",label:()=>(0,ms.__)("Section","spacepress-admin"),icon:e5,top:!0},{name:"core/icon",label:()=>(0,ms.__)("Icon","spacepress-admin"),icon:np,top:!1}]});import{unlock as qpe}from"@spacepress-admin/admin-toolkit";function kK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&hu(),i=`${t}/${n}`,s=(0,nP.useSelect)(k=>k(tP.store).getCurrentUser()?.id,[]),a=(0,nP.useSelect)(k=>r?oP(k(tP.store),t,n):void 0,[r,t,n]),[d,c]=(0,Pn.useState)([]),[p,f]=(0,Pn.useState)([]),[m,g]=(0,Pn.useState)(()=>!b0(i));(0,Pn.useEffect)(()=>{let k=()=>g(!b0(i));return k(),Rs(k)},[i]);let h=(0,Pn.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||p.length>0,(0,Pn.useEffect)(()=>(m0(r&&m?i:null),()=>m0(null)),[r,m,i]);let w=(0,Pn.useRef)(null),b=(0,Pn.useRef)(()=>{});(0,Pn.useEffect)(()=>{if(!r||!Number(n))return c([]);let k=0,C=!0,T=(N,P=!1)=>(0,eP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Qc,post:N},keepalive:P}),I=async()=>{clearTimeout(k);let N=h.current.busy?SK:Ype;try{let{allowed:P,people:O,versions:M}=await T(Number(n));if(!C)return;P||Yg(i),c(O),xI(O.map(({tab:L})=>L)),O.length&&(N=SK),w.current!==null&&w.current!==M&&h.current.onVersions(),w.current=M}catch(P){if(!C)return;let O=Kpe(P);if(O===404)return;(O===401||O===403)&&Yg(i),c([])}document.visibilityState==="visible"&&(k=window.setTimeout(()=>void I(),N))},A=()=>{document.visibilityState==="visible"&&I()},v=()=>void T(0,!0).catch(()=>{});return b.current=A,I(),document.addEventListener("visibilitychange",A),window.addEventListener("pagehide",v),()=>{C=!1,clearTimeout(k),document.removeEventListener("visibilitychange",A),window.removeEventListener("pagehide",v)}},[r,n,i]),(0,Pn.useEffect)(()=>r?()=>void(0,eP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Qc,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",y=(0,Pn.useRef)(new Map),S=(0,Pn.useCallback)(()=>{let k=x?Ea(i,s):[],C=!1;for(let{client:I,shared:A}of k)C||=y.current.has(I)&&y.current.get(I)!==A?.versions,y.current.set(I,A?.versions);C&&h.current.onVersions();let T=new Map;for(let{client:I,info:A}of k){let v=A.id??I;T.set(v,{user:v,name:A.name,avatar:A.avatar_urls?.["48"]??"",color:_1(v),page:i,here:!0})}f(I=>{let A=Array.from(T.values());return JSON.stringify(I)===JSON.stringify(A)?I:A})},[x,i,s]);(0,Pn.useEffect)(()=>(S(),Rs(S)),[S]);let _=p.length>0;(0,Pn.useEffect)(()=>{_&&b.current()},[_]);let R=[...p];if(r&&m)for(let{user:k,name:C,avatar:T,page:I}of d)k!==s&&!R.some(A=>A.user===k)&&R.push({user:k,name:C,avatar:T,color:_1(k),page:I,here:!1});return{enabled:r,access:m,connection:a,people:R,page:i}}var Pn,eP,tP,nP,_K,_1,Xp,Ype,SK,oP,Kpe,hg=u(()=>{"use strict";Pn=l(D(),1),eP=l(oo(),1),tP=l(yt(),1),nP=l(Ee(),1);vr();_K=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],_1=e=>_K[e%_K.length],Xp=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",Ype=12e3,SK=5e3,oP=(e,t,n)=>qpe(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,Kpe=e=>e?.data?.status});function CK({person:e,size:t=22}){let[n,o]=(0,RK.useState)(!1);return(0,eo.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":Xp(e.color)},children:e.avatar&&!n?(0,eo.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function S1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,eo.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,In.sprintf)((0,In.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,eo.jsx)(CK,{person:o,size:16},o.user)),n.length>3&&(0,eo.jsxs)("small",{children:["+",n.length-3]})]}):null}function EK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,In.__)("Another page","spacepress-admin");return(0,eo.jsx)(ua.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,eo.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,In.sprintf)((0,In._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,eo.jsx)(CK,{person:d},d.user)),e.length>3&&(0,eo.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,eo.jsxs)(ua.NavigableMenu,{role:"menu","aria-label":(0,In.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,eo.jsxs)(ua.MenuGroup,{label:(0,In.sprintf)((0,In.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,eo.jsx)(ua.MenuItem,{onClick:()=>{s(),o(a)},children:(0,In.sprintf)((0,In.__)("Go to %s","spacepress-admin"),a.name)}),(0,eo.jsx)(ua.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,In.sprintf)((0,In.__)("Stop following %s","spacepress-admin"),a.name):(0,In.sprintf)((0,In.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,eo.jsx)("p",{className:"studio-hint",children:(0,In.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var RK,ua,In,eo,k1=u(()=>{"use strict";RK=l(D(),1),ua=l(ot(),1),In=l(Te(),1);hg();eo=l(E(),1)});function R1(){return(0,PK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,TK.__)("Unsaved changes","spacepress-admin")})}function Xpe(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function C1({page:e,copy:t,onLoad:n,...o}){let r=t&&"html"in t;return(0,IK.createElement)("iframe",{...o,key:r?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...r?{srcDoc:t.html}:{src:Xpe(e,t)},onLoad:i=>n?.(i.currentTarget)})}var TK,PK,IK,E1=u(()=>{"use strict";TK=l(Te(),1),PK=l(E(),1),IK=l(D(),1)});function Qpe(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(Jpe,(c,p)=>Number(p)*T1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function eue(e){let t=e.contentDocument?.documentElement;if(!t)return T1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(Zpe,Math.max(120,Math.ceil(o)))}function rP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,Qpe(n,i),t(eue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,p=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(p);f.observe(n.body,{childList:!0,subtree:!0}),p();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function NK(e,t,n,o){let[r,i]=(0,bg.useState)(null),[s,a]=(0,bg.useState)(null);return(0,bg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,p=c.createElement("style");p.dataset.studio="",p.textContent=tue,c.head.append(p);let f=rP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(w),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),w=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(w),f(),p.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var bg,T1,Zpe,Jpe,gs,tue,iP=u(()=>{"use strict";bg=l(D(),1),T1=640,Zpe=2e4,Jpe=/(-?\d*\.?\d+)[sld]?vh\b/g;gs="var(--studio-line, 1.5px)",tue=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; }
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
`});function oue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,AK.useDispatch)(OK.store),r=e.path===null?"":e.link,i=(0,MK.useCopyToClipboard)(r,()=>void o((0,to.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Bt.jsxs)("div",{className:"studio-board__tools",children:[(0,Bt.jsx)(gt,{icon:Zd,size:16,label:(0,to.sprintf)((0,to.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Bt.jsx)(gt,{ref:i,icon:$f,size:16,label:(0,to.sprintf)((0,to.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Bt.jsx)(hs.DropdownMenu,{icon:MC,label:(0,to.sprintf)((0,to.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Bt.jsxs)(hs.MenuGroup,{children:[r&&(0,Bt.jsx)(hs.MenuItem,{icon:$i,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,to.__)("Open live page","spacepress-admin")}),(0,Bt.jsx)(hs.MenuItem,{icon:Zd,iconPosition:"left",onClick:()=>{s(),t()},children:(0,to.__)("Preview","spacepress-admin")}),n&&(0,Bt.jsx)(hs.MenuItem,{icon:or,iconPosition:"left",onClick:()=>{s(),n()},children:(0,to.__)("Page settings","spacepress-admin")})]})})]})}function rue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:p,open:f,preview:m,openTools:g}){let[h,w]=(0,Cl.useState)(T1),b=(0,Cl.useRef)(void 0);(0,Cl.useEffect)(()=>()=>b.current?.(),[]);let x=s??h;return(0,Cl.useEffect)(()=>p(e.key,x),[p,e.key,x]),(0,Bt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:nue(t,x),"aria-label":e.title,children:[(0,Bt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Bt.jsx)(hs.Icon,{icon:Gi,size:15}),(0,Bt.jsx)("span",{className:"studio-board__name",children:e.title}),d&&(0,Bt.jsx)(R1,{}),(0,Bt.jsx)(S1,{people:c,page:e.key}),e.path===null&&(0,Bt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,to.__)("Scheduled","spacepress-admin"):(0,to.__)("Draft","spacepress-admin")}),(0,Bt.jsx)(oue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,Bt.jsxs)("div",{className:"studio-board__sheet",children:[(0,Bt.jsx)(C1,{page:e,copy:n,inert:"true","aria-hidden":!0,style:{width:r,height:h},onLoad:y=>{b.current?.(),b.current=rP(y,w)}}),(!i||!a)&&(0,Bt.jsx)("button",{type:"button",onClick:y=>{let S=y.currentTarget.getBoundingClientRect();f(y.detail?(y.clientY-S.top)/S.height*x:0)},"aria-label":(0,to.sprintf)((0,to.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function LK({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:p,preview:f,openTools:m}){let{pages:g,key:h,unsaved:w}=e,b=(0,Cl.useRef)(new Map),x=y=>((!i||y.key!==h||!b.current.has(y.key))&&b.current.set(y.key,a(y)),b.current.get(y.key)??null);return(0,Bt.jsx)(Bt.Fragment,{children:g.map((y,S)=>(o||y.key===h)&&(0,Bt.jsx)(rue,{page:y,index:o?S:0,copy:x(y),home:y.path!==null&&y.path===t,width:r,active:y.key===h,editorHeight:y.key===h?s:void 0,editable:n.editable,unsaved:w.has(y.key),people:d,onHeight:c,open:_=>p(y,S,_),preview:()=>f(y),openTools:m},y.key))})}var Cl,hs,MK,AK,to,OK,Bt,nue,DK=u(()=>{"use strict";Cl=l(D(),1),hs=l(ot(),1),MK=l(tr(),1),AK=l(Ee(),1),to=l(Te(),1);Ge();OK=l(fo(),1);k1();E1();iP();as();Bt=l(E(),1),nue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as iue}from"@spacepress-admin/admin-toolkit";function BK({versions:e,close:t}){let[n]=(0,xg.useState)(e.draft),[o,r]=(0,xg.useState)(()=>e.versions.find(({id:p})=>p===n?.id)?.chat??[]),[i,s]=(0,xg.useState)(!1),[a,d]=(0,xg.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,VK.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(p){d(iue(p,(0,fa.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,ma.jsxs)(ga.Modal,{title:(0,fa.sprintf)((0,fa.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,ma.jsx)("p",{children:(0,fa.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,ma.jsx)(ga.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:p,title:f})=>(0,ma.jsx)(ga.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,fa.__)("(no title)","spacepress-admin"),checked:o.includes(p),disabled:i,onChange:m=>r(m?[...o,p]:o.filter(g=>g!==p))},p)),(0,ma.jsxs)("footer",{children:[(0,ma.jsx)(ga.Button,{variant:"tertiary",onClick:t,children:(0,fa.__)("Cancel","spacepress-admin")}),(0,ma.jsx)(ga.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,fa.__)("Use these pages","spacepress-admin")})]})]})}var xg,VK,ga,fa,ma,HK=u(()=>{"use strict";xg=l(D(),1),VK=l(oo(),1),ga=l(ot(),1),fa=l(Te(),1),ma=l(E(),1)});import{unlock as sue}from"@spacepress-admin/admin-toolkit";function aue(){let e=(0,UK.useSelect)(n=>n(P1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!FK)return null;let t=e.split(" ");return(0,Ct.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Ct.jsx)(FK.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function WK({notes:e}){return e.supported?(0,Ct.jsx)(gt,{icon:QR,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,Wt.sprintf)((0,Wt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,Wt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Ct.jsx)("small",{children:e.waiting})}):null}function $K({notes:e,comments:t,room:n}){let[o,r]=(0,jK.useState)("notes");return e.open?(0,Ct.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,Wt.__)("Notes and comments","spacepress-admin"),children:[(0,Ct.jsxs)("header",{children:[t?(0,Ct.jsx)(ra,{label:(0,Wt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,Wt.__)("Editor notes","spacepress-admin"),content:(0,Wt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,Wt.__)("Page comments","spacepress-admin"),content:(0,Wt.__)("Page comments","spacepress-admin")}]}):(0,Ct.jsx)("strong",{children:(0,Wt.__)("Editor notes","spacepress-admin")}),(0,Ct.jsx)(gt,{icon:Bs,label:(0,Wt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Ct.jsxs)("div",{className:"studio-notes__comments",children:[(0,Ct.jsx)("p",{children:(0,Wt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Ct.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Ct.jsx)(zK.Icon,{icon:$i,size:16}),(0,Wt.__)("Open page comments","spacepress-admin")]})]}):(0,Ct.jsxs)(Ct.Fragment,{children:[(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Ct.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Ct.jsxs)("p",{children:[(0,Wt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Ct.jsx)("div",{children:(0,Ct.jsx)("button",{type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,Wt.__)("Attach to what is selected","spacepress-admin"):(0,Wt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.sprintf)((0,Wt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("About the whole page.","spacepress-admin")}),(0,Ct.jsx)(aue,{}),!e.total&&(0,Ct.jsx)("p",{className:"studio-hint",children:(0,Wt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Ct.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var jK,P1,zK,UK,Wt,Ct,FK,sP=u(()=>{"use strict";jK=l(D(),1),P1=l(sn(),1),zK=l(ot(),1),UK=l(Ee(),1),Wt=l(Te(),1);Ge();as();Ct=l(E(),1),{NoteIconSlotFill:FK}=sue(P1.privateApis)});function Zp(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function lue(e,{doc:t,Y:n},o){let r=e.select(lP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let p=s&&c<s.length?s.get(c):void 0;if(!s||!p)return null;if(d===a.length-1)return i&&p.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=p.get("innerBlocks")}return null}function YK(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!aP(a.get(0))){let m=s.type;for(;m&&!(aP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=GK(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!aP(m))break;a=m.parent,d=GK(a,m)}let p=e.select(lP.store),f="";for(let m of c){let g=p.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&p.getBlockName(f)!==o?null:f}function GK(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function cP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&lue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(yg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:wg(d)},x:qK(o,c.left,c.width),y:qK(r,c.top,c.height)}}function N1(e,t,n,{block:o,name:r,field:i}){let s=YK(e,t,o,r),a=s&&vg(n,s);return a?i===void 0?a:Zp(a,i):null}function _g(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?YK(e,t,o):n?.startEndpoint?_g(e,t,n.startEndpoint):null}function uP(e,{field:t,words:n,length:o}){if(!t)return null;let r=Zp(e,t),i=dP(t);if(!i||!n||I1(r)===n)return r;let[,s,,a=""]=i,d=pP(e,s),c=Array.from({length:d},(p,f)=>Zp(e,`${s}.${f}${a}`)).filter(p=>I1(p)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var lP,yg,wg,vg,aP,qK,I1,dP,pP,Sg=u(()=>{"use strict";lP=l(sn(),1),yg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",wg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";vg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);aP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;qK=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;I1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),dP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),pP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>wg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function XK(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function fue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let p of o.getClientRects())if(i>=p.left&&i<=p.right&&r>=p.top&&r<=p.bottom)return!0}}return!1}function JK({page:e,body:t,stage:n,me:o}){let r=(0,M1.useRef)(null),i=(0,ZK.useRegistry)();return(0,M1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),p=0,f=0,m=(x,y)=>{let S=Jp("studio-pointer",s);S.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${cue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let _=Jp("studio-pointer__name",S),R=Jp("studio-beside",s),k=Jp("studio-face",R),C=Jp("studio-beside__name",R),T=Jp("studio-their-field",s);_.textContent=C.textContent=R.title=x,k.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let I of[S,R,T])I.style.setProperty("--person",y),I.style.setProperty("--person-ink",Xp(y));return{pointer:S,flag:_,badge:R,label:C,field:T,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let y of[x.pointer,x.badge,x.field])y.remove()};function h(x){p=0;let y=Go(e),S=y?Ea(e,o):[];for(let[M,L]of d)S.some(j=>j.client===M)||(g(L),d.delete(M));if(!y||!S.length)return;let _=Math.min(.05,f?(x-f)/1e3:.016);f=x;let R=s.getBoundingClientRect(),k=a.getBoundingClientRect(),C=k.width/(a.offsetWidth||1),T=n.getBoundingClientRect(),I=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],M=>M.getBoundingClientRect()).filter(M=>M.width&&M.top<T.top+200),A=Array.from(n.querySelectorAll(".studio-board"),M=>M.getBoundingClientRect()).filter(M=>M.left>k.right),v=Math.min(T.right,...[...I,...A].map(M=>M.left)),N=v-k.right,P=M=>{let j=(M&&N1(i,y,t,M))?.getBoundingClientRect();return j&&j.width?{left:k.left+j.left*C,top:k.top+j.top*C,width:j.width*C,height:j.height*C}:null},O=new Map;for(let{client:M,info:L,shared:j,selection:B}of S){let H=_1(L.id??M),V=d.get(M);V||d.set(M,V=m(L.name,H));let W=P(j?.pointer);if(W&&j?.pointer){let ee=W.left+W.width*j.pointer.x-R.left,Z=W.top+W.height*j.pointer.y-R.top,be=JSON.stringify(j.pointer);if(be!==V.anchor){V.anchor=be,V.moved=x;let ve=V.flag.offsetWidth;V.side=due.find(([Pe,ue,xe])=>{let re=ee+R.left+(Pe.endsWith("left")?ue-ve:ue),Se=Z+R.top+xe;if(re<T.left||re+ve>v||Se<T.top)return!1;let fe=(K,ce)=>[(K-k.left)/C,(ce-k.top)/C],[q,me]=fe(re,Se),[J,we]=fe(re+ve,Se+20);return!fue(t.ownerDocument,{left:q,top:me,right:J,bottom:we},5/C)})?.[0]??null,V.pointer.dataset.side=V.side??""}!V.shown||c.matches?Object.assign(V,{x:ee,y:Z,vx:0,vy:0,shown:!0}):([V.x,V.vx]=XK(V.x,V.vx,ee,_),[V.y,V.vy]=XK(V.y,V.vy,Z,_));let ae=V.y<T.top-R.top||V.y>T.bottom-R.top||V.x>T.right-R.left||V.x<0;V.pointer.hidden=ae,V.pointer.style.transform=`translate(${V.x}px, ${V.y}px)`,V.pointer.dataset.kind=j.touch?"touch":"mouse",V.pointer.toggleAttribute("data-named",V.side!==null&&x-V.moved<KK),V.pointer.toggleAttribute("data-resting",x-V.moved>pue)}else V.pointer.hidden=!0,V.shown=!1;let G=P(j?.focus);V.field.hidden=!G,G&&Object.assign(V.field.style,{transform:`translate(${G.left-R.left-4}px, ${G.top-R.top-4}px)`,width:G.width+8+"px",height:G.height+8+"px"});let te=_g(i,y,B),z=te?vg(t,te)?.getBoundingClientRect():void 0,$=G??(z&&{left:0,top:k.top+z.top*C,width:0,height:z.height*C});if(te!==V.block&&(V.block=te,V.since=x),V.badge.hidden=!$,$){let ee=Math.max(T.top+50,Math.min($.top,T.bottom-30)),Z=$.top+$.height<T.top+50||$.top>T.bottom-20,be=Math.round($.top),ae=O.get(be)??0;O.set(be,ae+1),V.badge.hidden=Z,V.badge.dataset.kind=N>=fP?"face":"bar",V.badge.toggleAttribute("data-named",N>=uue&&x-V.since<KK),V.badge.style.transform=N>=fP?`translate(${k.right-R.left+5}px, ${ee-R.top+ae*24}px)`:`translate(${(N>=6?k.right+2+ae*4:Math.max(T.left,k.left-5-ae*4))-R.left}px, ${$.top-R.top}px)`,V.badge.style.height=N>=fP?"":$.height+"px"}}p=requestAnimationFrame(h)}let w=()=>{p||=requestAnimationFrame(h)};w();let b=Rs(w);return()=>{b(),cancelAnimationFrame(p);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,QK.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var M1,ZK,QK,cue,due,KK,pue,fP,uue,Jp,eX=u(()=>{"use strict";M1=l(D(),1),ZK=l(Ee(),1);Sg();vr();hg();QK=l(E(),1),cue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",due=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],KK=1600,pue=5e3,fP=28,uue=92,Jp=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function nX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,A1.useRegistry)(),{createInfoNotice:d}=(0,A1.useDispatch)(tX.store),[c,p]=(0,Vo.useState)(null),{pages:f,key:m,open:g,loading:h}=n,w=c?e.find(({user:I})=>I===c.user):void 0,b=(0,Vo.useRef)({name:""});w&&(b.current.name=w.name);let x=(0,Vo.useCallback)(I=>{p(null),I&&d(I,{type:"snackbar",id:"studio-follow"})},[d]),y=(0,Vo.useCallback)((I,A)=>{let v=Go(m),N=v&&Ea(m,t).find(({client:M,info:L})=>(L.id??M)===I);if(!v||!N||!o)return;let{view:P,pointer:O}=N.shared??{};for(let M of A?[P,O]:[O,P]){let L=M&&N1(a,v,o,M)?.getBoundingClientRect();if(M&&L)return L.top+L.height*M.y;let j=_g(a,v,N.selection),B=j?vg(o,j)?.getBoundingClientRect():void 0;if(B)return B.top}},[m,t,o,a]);(0,Vo.useEffect)(()=>{c&&!w&&x((0,kg.sprintf)((0,kg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,w,x]);let S=w?.page,_=(0,Vo.useRef)(null);(0,Vo.useEffect)(()=>{if(!c||!S||S===m){_.current=null;return}if(_.current===S)return;let I=f.find(A=>A.key===S);I?(_.current=S,g(I)):h||x((0,kg.__)("That page is not in this list.","spacepress-admin"))},[c,S,m,f,g,h,x]);let{show:R}=i,k=(0,Vo.useRef)(R);k.current=R,(0,Vo.useEffect)(()=>{if(!c||S!==m||!r)return;let I,A=()=>{let P=y(c.user,c.stay);P===void 0||I!==void 0&&Math.abs(P-I)<24||(I=P,k.current(s,P),c.stay||p(null))};A();let v=c.stay?0:window.setTimeout(()=>p(null),1500),N=Rs(A);return()=>{clearTimeout(v),N()}},[c,S,m,r,s,y]);let C=c?.stay?c.user:null,T=i.stage;return(0,Vo.useEffect)(()=>{if(C===null)return;let I=N=>{N instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(N.key)||x()},A=o?.ownerDocument,v=[window,A].filter(N=>!!N);for(let N of v)N.addEventListener("keydown",I,!0);for(let N of[T,A])for(let P of["wheel","touchmove","pointerdown"])N?.addEventListener(P,I,{capture:!0,passive:!0});return()=>{for(let N of v)N.removeEventListener("keydown",I,!0);for(let N of[T,A])for(let P of["wheel","touchmove","pointerdown"])N?.removeEventListener(P,I,!0)}},[C,o,T,x]),{following:C!==null&&w?w:null,go:({user:I})=>p({user:I,stay:!1}),follow:I=>I?p({user:I.user,stay:!0}):x()}}var Vo,A1,kg,tX,oX=u(()=>{"use strict";Vo=l(D(),1),A1=l(Ee(),1),kg=l(Te(),1),tX=l(fo(),1);Sg();vr()});import{errorMessage as mue,unlock as lX}from"@spacepress-admin/admin-toolkit";function cX({on:e,postType:t,postId:n,body:o}){let r=(0,ur.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,ur.useDispatch)(aX.store),a=t===rX,d=(0,ur.useSelect)(v=>{let N=e&&v(Rg.store).getPostType(t)?.supports?.editor;return Array.isArray(N)&&N.some(P=>P.notes)},[e,t]),c=(0,ur.useSelect)(v=>v(iX).getActiveComplementaryArea("core")===L1,[])&&e&&d,p=(0,ur.useSelect)(v=>d&&Number(n)?v(Rg.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,Fn.useEffect)(()=>{if(!d||!Number(n))return;let v=`${t}/${n}`,N=new Map,P=!0,O=()=>{let M=!1;for(let{client:L,shared:j}of Ea(v,void 0))M||=!P&&j?.notes!==void 0&&N.get(L)!==j.notes,N.set(L,j?.notes);P=!1,M&&r.dispatch(Rg.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return O(),Rs(O)},[d,t,n,r]);let f=(0,Fn.useMemo)(()=>(p??[]).filter(({parent:v,status:N})=>!v&&N!=="trash"),[p]),m=f.filter(({status:v})=>v==="hold").length,g=(0,ur.useSelect)(v=>lX(v(V1.store)).getSelectedNote?.(),[]),h=(0,Fn.useCallback)(v=>{let N=r.dispatch(iX);v?N.enableComplementaryArea("core",L1):N.disableComplementaryArea("core")},[r]),w=(0,Fn.useCallback)((v,N,P=!1)=>{let O=r.dispatch(bs.store);O.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),O.updateBlockAttributes(v,N),P||O.__unstableMarkLastChangeAsPersistent()},[r]);(0,Fn.useEffect)(()=>{if(!e||!d||a||!o)return;let v=r.select(bs.store),N=()=>{let M=new Map,L=v.getClientIdsWithDescendants();for(let j of L)for(let B of Qp(v.getBlockAttributes(j)))M.set(B,[...M.get(B)??[],j]);return{ids:new Set(L),found:M}},P=N(),O=v.getBlocks();return r.subscribe(()=>{if(v.getBlocks()===O)return;O=v.getBlocks();let M=P;P=N();for(let[L,j]of P.found){let B=j.filter(W=>M.ids.has(W));if(!B.length||B.length===j.length)continue;let H=j.filter(W=>sX(v.getBlockAttributes(W),L)),V=H.some(W=>B.includes(W))||!H.length?B:H;for(let W of j){if(V.includes(W))continue;let G=v.getBlockAttributes(W),te=Object.fromEntries(Object.entries(G).flatMap(([z,$])=>z!=="metadata"&&sX({value:$},L)?[[z,String($).replace(new RegExp(`<mark[^>]*data-id="${L}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));w(W,{...te,metadata:mP(G,Qp(G).filter(z=>z!==L))})}}},bs.store)},[e,d,a,o,r,w]);let b=(0,ur.useSelect)(v=>a?v(bs.store).getBlockOrder()[0]??null:null,[a]),x=(0,ur.useSelect)(v=>b?Qp(v(bs.store).getBlockAttributes(b)).join():"",[b]);(0,Fn.useEffect)(()=>{if(!e||!b||!p||!o)return;let v=f.map(({id:P})=>P),N=r.select(bs.store).getBlockAttributes(b);N&&Qp(N).join()!==v.join()&&w(b,{metadata:mP(N,v)},!0),p1(r,rX,n)},[e,b,p,o,f,x,r,w,n]);let[y,S]=(0,Fn.useState)(null);(0,Fn.useEffect)(()=>{let v=o?.ownerDocument;if(!e||!a||!v)return S(null);let N=P=>{let O=P.target.closest?.(yg);S(O?wg(O):null)};return v.addEventListener("click",N,!0),()=>v.removeEventListener("click",N,!0)},[e,a,o]),(0,Fn.useEffect)(()=>{if(!(!e||!a||!o))return Cg=()=>{let v=y?Zp(o,y):null,N=v&&wg(v);if(!N)return null;let P=dP(N);return{field:N,words:I1(v),label:v.getAttribute("aria-label")?.slice(0,200)||void 0,...P&&{length:pP(o,P[1])}}},()=>{Cg=null}},[e,a,o,y]);let _=f.find(({id:v})=>v===g),R=_?.meta?._sp_note_target,k=(0,ur.useSelect)(v=>{let N=v(bs.store);return _&&!a?N.getClientIdsWithDescendants().some(P=>Qp(N.getBlockAttributes(P)).includes(_.id)):!0},[_,a]),C=(0,Fn.useRef)(null),T=_?a?R?.field?o&&uP(o,R)?"here":"lost":"page":k?"here":"lost":null;(0,Fn.useEffect)(()=>{if(!c||!a||!o||!R&&!y)return;let v=()=>{let P=R?uP(o,R):Zp(o,y);P!==C.current&&(C.current?.removeAttribute("data-studio-noted"),P?.setAttribute("data-studio-noted",""),C.current=P)};v();let N=new MutationObserver(v);return N.observe(o,{childList:!0,subtree:!0}),()=>{N.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,R,y]);let I=(0,ur.useSelect)(v=>v(bs.store).getSelectedBlockClientId(),[]),A=(0,Fn.useCallback)(async()=>{if(!(!_||!I))try{if(a){let v=Cg?.();if(!v?.field)throw new Error((0,O1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Rg.store).saveEntityRecord("root","comment",{id:_.id,meta:{_sp_note_target:v}},{throwOnError:!0})}else{let v=r.select(bs.store).getBlockAttributes(I);w(I,{metadata:mP(v,[...Qp(v),_.id])})}s((0,O1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(v){i(mue(v,(0,O1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[_,I,a,r,w,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:T,label:R?.label??R?.words,reattach:I&&(!a||y)?A:null}}var Fn,D1,bs,Rg,ur,V1,O1,aX,L1,rX,iX,Qp,mP,sX,gue,hue,Cg,dX=u(()=>{"use strict";Fn=l(D(),1),D1=l(oo(),1),bs=l(sn(),1),Rg=l(yt(),1),ur=l(Ee(),1),V1=l(Wr(),1),O1=l(Te(),1),aX=l(fo(),1);Sg();vr();ag();L1="edit-post/collab-history-sidebar",rX="sp_tsx_page",{interfaceStore:iX}=lX(V1.privateApis),Qp=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},mP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},sX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),gue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,hue=e=>e.replace(gue,"");D1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:hue(n.content)}}:e)});Cg=null;D1.default.use((e,t)=>{let n=e.data,o=Cg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Cg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});D1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(gI,()=>{}),n})});function fX({on:e,page:t,body:n,stage:o}){let r=(0,uX.useRegistry)();(0,pX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,c=0,p=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(A,v,N=!1)=>{let P=JSON.stringify(v);m[A]!==P&&(m[A]=P,g0({[A]:v,...A==="pointer"&&{touch:N||void 0}}))},h=(A,v)=>{let N=Go(t),P=a.getBoundingClientRect(),O=P.width/(a.offsetWidth||1),M={x:(A-P.left)/O,y:(v-P.top)/O};return N?cP(r,N,i.elementFromPoint(M.x,M.y),M.x,M.y):null},w=(A,v)=>{for(let N of[0,16,-16,40,-40,90]){let P=h(A,v+N);if(P)return P}return null},b=()=>{p=0,g("pointer",d&&w(d.x,d.y),c>0)},x=()=>{p||=window.setTimeout(b,bue)},y=A=>{let v=a.getBoundingClientRect(),N=v.width/(a.offsetWidth||1),P=A.pointerType==="touch";P&&A.type==="pointermove"||(d={x:v.left+A.clientX*N,y:v.top+A.clientY*N},clearTimeout(c),c=P?window.setTimeout(S,yue):0,x())},S=()=>{d=null,c=0,clearTimeout(p),p=0,g("pointer",null)},_=A=>{!A.relatedTarget&&A.pointerType!=="touch"&&S()},R=()=>{document.visibilityState==="hidden"&&S()},k=()=>{let A=i.activeElement?.closest(yg),v=Go(t);g("focus",A&&v?cP(r,v,A,0,0):null)},C=()=>{f=0;let A=o.getBoundingClientRect(),v=a.getBoundingClientRect();g("view",w(v.left+v.width/2,A.top+A.height/3))},T=()=>{d&&x(),f||=window.setTimeout(C,xue)};i.addEventListener("pointermove",y,{passive:!0}),i.addEventListener("pointerdown",y,{passive:!0}),i.addEventListener("pointerout",_),i.addEventListener("visibilitychange",R),i.addEventListener("focusin",k),i.addEventListener("focusout",k),o.addEventListener("scroll",T,{passive:!0}),s.addEventListener("blur",S);let I=new ResizeObserver(T);return I.observe(a),T(),k(),()=>{clearTimeout(p),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",y),i.removeEventListener("pointerdown",y),i.removeEventListener("pointerout",_),i.removeEventListener("visibilitychange",R),i.removeEventListener("focusin",k),i.removeEventListener("focusout",k),o.removeEventListener("scroll",T),s.removeEventListener("blur",S),I.disconnect(),g0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var pX,uX,bue,xue,yue,mX=u(()=>{"use strict";pX=l(D(),1),uX=l(Ee(),1);Sg();vr();bue=80,xue=250,yue=1500});import{useNavigate as wue}from"@wordpress/route";function bX({close:e}){let t=wue(),[n,o]=(0,B1.useState)([]);return(0,B1.useEffect)(()=>{let r=new AbortController;return(0,gX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,gP.jsx)(H1.MenuGroup,{label:(0,hX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,gP.jsx)(H1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var B1,gX,H1,hX,gP,xX=u(()=>{"use strict";B1=l(D(),1),gX=l(oo(),1),H1=l(ot(),1),hX=l(Te(),1),gP=l(E(),1)});import{useNavigate as vue}from"@wordpress/route";function bP({label:e,children:t}){return(0,Ie.jsx)($t.NavigableMenu,{role:"menu","aria-label":e,children:t})}function _ue({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,pe.__)("No access","spacepress-admin"),info:(0,pe.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,pe.__)("Reconnecting","spacepress-admin"),info:(0,pe.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,pe.__)("Saving paused","spacepress-admin"),info:(0,pe.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,pe.__)("Syncing\u2026","spacepress-admin"),info:(0,pe.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,pe.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,pe.sprintf)((0,pe.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,pe.sprintf)((0,pe.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(_n)?(0,pe.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,pe.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,pe.sprintf)((0,pe.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,pe.sprintf)((0,pe.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,vX(s.createdAt)),(0,pe.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,pe.__)("Published","spacepress-admin"),info:t?(0,pe.sprintf)((0,pe.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,pe.__)("This is what visitors see.","spacepress-admin")}}function Sue(e=[]){let t=e.length-2;return t>1?(0,pe.sprintf)((0,pe.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function kue({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=vue(),{draft:s,live:a,unsaved:d,versions:c}=e,p=s?.number??a,f=!!s&&c.find(({id:S})=>S===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,pe.__)("Unsaved","spacepress-admin"),saved:(0,pe.__)("Saved privately","spacepress-admin"),live:(0,pe.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,pe.sprintf)((0,pe.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,pe.__)("Only you see these changes.","spacepress-admin"),saved:(0,pe.sprintf)((0,pe.__)("Version %d is private. Visitors see the live pages.","spacepress-admin"),p??0),live:p?(0,pe.sprintf)((0,pe.__)("Version %d is what visitors see.","spacepress-admin"),p):(0,pe.__)("This is what visitors see.","spacepress-admin")}[m],{state:w,label:b,info:x}=e.shared||e.hold==="access"?_ue(e):{state:m,label:g,info:h},y=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(Lp,{label:(0,pe.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)($t.Dropdown,{popoverProps:{...hP,placement:"bottom-end"},renderToggle:({isOpen:S,onToggle:_})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:_,"aria-haspopup":"true","aria-expanded":S,"aria-label":`${b}. ${x}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":w}),(0,Ie.jsx)("span",{children:n&&w==="saved"?e.shared?yX(p??0):(0,pe.__)("Private","spacepress-admin"):b}),(0,Ie.jsx)($t.Icon,{icon:nr,size:16})]}),renderContent:({onClose:S})=>(0,Ie.jsx)(bP,{label:(0,pe.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)($t.MenuGroup,{label:x,children:[c.map(_=>(0,Ie.jsx)($t.MenuItem,{info:[_.number===a?(0,pe.__)("Live","spacepress-admin"):_.state==="published"?(0,pe.__)("Published earlier","spacepress-admin"):(0,pe.__)("Not published","spacepress-admin"),_.author,vX(_.createdAt),e.shared&&Sue(_.pages)].filter(Boolean).join(", "),onClick:()=>{S(),i({to:"/reviews/"+_.id})},children:yX(_.number)},_.id)),f&&(0,Ie.jsx)($t.MenuItem,{onClick:()=>{S(),o()},children:(0,pe.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)($t.MenuItem,{icon:$i,iconPosition:"left",onClick:()=>{S(),y()},children:(0,pe.__)("View live page","spacepress-admin")}),!c.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,pe.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(gt,{icon:YC,label:(0,pe.__)("View live page","spacepress-admin"),onClick:y})]})}function Rue({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Pg.useDispatch)(Eg.store),{hasUndo:r,hasRedo:i}=(0,Pg.useSelect)(y=>({hasUndo:y(Eg.store).hasUndo(),hasRedo:y(Eg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:p,review:f,dismiss:m}=e,g=!!e.hold,h=(0,Tg.useRef)(null),w=(0,Tg.useRef)(null);(0,Tg.useEffect)(()=>{c&&w.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,pe.__)("Saving","spacepress-admin"):a==="publish"?(0,pe.__)("Publishing","spacepress-admin"):s?(0,pe.__)("Save Version","spacepress-admin"):d?(0,pe.__)("Review & publish","spacepress-admin"):c?(0,pe.__)("Live","spacepress-admin"):(0,pe.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(Lp,{label:(0,pe.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(gt,{icon:p5,label:(0,pe.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(gt,{icon:GC,label:(0,pe.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ie.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:y=>{y.detail<2&&(s?p():d?f():x())},children:b}),(0,Ie.jsx)($t.Dropdown,{popoverProps:{...hP,placement:"bottom-end"},renderToggle:({isOpen:y,onToggle:S})=>(0,Ie.jsx)("button",{type:"button","aria-label":(0,pe.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":y,disabled:!!a,onClick:S,children:(0,Ie.jsx)($t.Icon,{icon:nr,size:16})}),renderContent:({onClose:y})=>(0,Ie.jsxs)(bP,{label:(0,pe.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)($t.MenuItem,{icon:Dr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{y(),f()},children:s?(0,pe.__)("Save and review to publish","spacepress-admin"):(0,pe.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:$i,iconPosition:"left",disabled:!t,onClick:()=>{y(),x()},children:(0,pe.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ie.jsxs)($t.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,pe.sprintf)((0,pe.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ie.jsx)("p",{children:c.hidden.length?(0,pe.sprintf)((0,pe.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,pe.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)("button",{ref:w,type:"button",className:"studio-action",onClick:x,children:(0,pe.__)("Open","spacepress-admin")})]})]})}function _X({back:e,previewing:t,setPreviewing:n,phone:o,setPhone:r,outline:i,setOutline:s,all:a,setAll:d,many:c,narrow:p,versions:f,liveUrl:m,shareable:g,share:h,openTools:w,people:b,pages:x,follow:y,notes:S,chat:_}){let R=(0,Pg.useSelect)(C=>C(Eg.store).getEntityRecord("root","__unstableBase",void 0),[]),k=(0,wX.decodeEntities)(R?.name??"")||(0,pe.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,pe.__)("Page tools","spacepress-admin"),children:[(0,Ie.jsxs)(Lp,{label:(0,pe.__)("Space","spacepress-admin"),className:"studio-space",children:[e,(0,Ie.jsx)($t.Dropdown,{popoverProps:hP,renderToggle:({isOpen:C,onToggle:T})=>(0,Ie.jsxs)("button",{type:"button",className:"studio-text",onClick:T,"aria-haspopup":"true","aria-expanded":C,children:[(0,Ie.jsx)("span",{children:k}),(0,Ie.jsx)($t.Icon,{icon:nr,size:16})]}),renderContent:({onClose:C})=>{let T=I=>()=>{C(),I()};return(0,Ie.jsxs)(bP,{label:k,children:[(0,Ie.jsxs)($t.MenuGroup,{children:[c&&(0,Ie.jsx)($t.MenuItem,{icon:Jf,iconPosition:"left",onClick:T(()=>d(!a)),children:a?(0,pe.__)("Edit one page","spacepress-admin"):(0,pe.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:ZC,iconPosition:"left",disabled:!g,onClick:T(h),children:(0,pe.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)($t.MenuItem,{icon:or,iconPosition:"left",onClick:T(w),children:(0,pe.__)("Editing tools","spacepress-admin")})]}),(0,Ie.jsx)(bX,{close:C})]})}}),(0,Ie.jsx)(gt,{icon:nC,label:(0,pe.__)("Pages and sections","spacepress-admin"),pressed:i,"data-studio-outline":!0,disabled:t,onClick:()=>s(!i)})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(Lp,{label:(0,pe.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(ra,{label:(0,pe.__)("Mode","spacepress-admin"),value:t?"preview":"edit",onChange:C=>n(C==="preview"),options:[{value:"edit",label:(0,pe.__)("Edit","spacepress-admin"),content:(0,pe.__)("Edit","spacepress-admin")},{value:"preview",label:(0,pe.__)("Preview","spacepress-admin"),content:(0,pe.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(Lp,{label:(0,pe.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(gt,{icon:Aq,label:(0,pe.__)("Desktop","spacepress-admin"),pressed:!o,onClick:()=>r(!1)}),(0,Ie.jsx)(gt,{icon:NC,label:(0,pe.__)("Phone","spacepress-admin"),pressed:o,onClick:()=>r(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),f.supported&&(0,Ie.jsxs)(kue,{versions:f,liveUrl:m,narrow:p,chat:_,children:[(0,Ie.jsx)(EK,{people:b,pages:x,following:y.following?.user??null,go:y.go,follow:y.follow}),!t&&(0,Ie.jsx)(WK,{notes:S})]}),(0,Ie.jsx)(Rue,{versions:f,homeUrl:R?.home})]})}var Tg,$t,Eg,Pg,wX,pe,Ie,hP,yX,vX,SX=u(()=>{"use strict";Tg=l(D(),1),$t=l(ot(),1),Eg=l(yt(),1),Pg=l(Ee(),1),wX=l(sv(),1),pe=l(Te(),1);Ge();xX();vr();sP();k1();as();Ie=l(E(),1),hP={placement:"bottom-start",offset:6,className:"studio-menu"};yX=e=>(0,pe.sprintf)((0,pe.__)("Version %d","spacepress-admin"),e);vX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function eu(e,t,n){let[o,...r]=t,i={...e},s=r.length?eu(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function kX(e){let n=Object.values((0,fr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,fr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,fr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,fr.hasBlockSupport)(e,"typography.textAlign"),color:(0,fr.hasBlockSupport)(e,"color")&&(0,fr.hasBlockSupport)(e,"color.text",!0),background:(0,fr.hasBlockSupport)(e,"color")&&(0,fr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,fr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,fr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:xP(e,"spacing.padding","top"),sides:xP(e,"spacing.padding","left"),gap:xP(e,"spacing.margin","bottom")}}function RX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=wP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function vP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var fr,Ig,xP,yP,ha,wP,CX=u(()=>{"use strict";fr=l(mi(),1);Ig=(e,t)=>t.reduce((n,o)=>n?.[o],e),xP=(e,t,n)=>{let o=(0,fr.hasBlockSupport)(e,t)&&Ig(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};yP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,ha={bold:"core/bold",italic:"core/italic",link:"core/link"},wP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Ng(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function TX(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Cue)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(Eue))continue;let c=t.getComputedStyle(a);o(Ng(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(p=>p.nodeType===Node.TEXT_NODE&&p.nodeValue?.trim())&&o(Ng(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Ng(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,EX);return s.includes("#ffffff")||s.splice(EX-1,1,"#ffffff"),s}function SP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,El.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,El.jsx)("button",{type:"button",className:"is-none","aria-label":(0,_P.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,El.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,El.jsx)(F1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,El.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,_P.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,El.jsx)(F1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var F1,_P,El,Cue,Eue,EX,PX=u(()=>{"use strict";F1=l(ot(),1),_P=l(Te(),1),El=l(E(),1),Cue=400,Eue='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',EX=5});function Tl({label:e,children:t}){return(0,he.jsxs)("div",{className:"studio-row",children:[(0,he.jsx)("span",{"aria-hidden":"true",children:e}),(0,he.jsx)("div",{children:t})]})}function Mg({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,yo.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,he.jsx)(Tl,{label:e,children:(0,he.jsxs)("div",{className:"studio-length",children:[(0,he.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,he.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Be.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Tue({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Yc.useSelect)(g=>{let h=g(yi.store).getSelectionStart(),w=g(yi.store).getSelectionEnd();return h.clientId===e&&w.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&w.offset!==void 0?{start:Math.min(h.offset,w.offset),end:Math.max(h.offset,w.offset)}:null},[e,r]),[s,a]=(0,yo.useState)(null),d=String(n[r]??""),c=vP(d,i);if(!c||!NX(t,r))return null;let p=t==="core/button",f=p?String(n.url??""):c.active(ha.link)?.attributes?.url??"",m=g=>{if(p)return o({url:g});let h=vP(d,s);g?o({[r]:h.toggle(ha.link,{url:g})}):h.active(ha.link)&&o({[r]:h.toggle(ha.link)})};return(0,he.jsx)(Tl,{label:(0,Be.__)("Words","spacepress-admin"),children:(0,he.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,he.jsx)("button",{type:"button","aria-label":(0,Be.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(ha.bold),onClick:()=>o({[r]:c.toggle(ha.bold)}),children:(0,he.jsx)(xs.Icon,{icon:aC,size:18})}),(0,he.jsx)("button",{type:"button","aria-label":(0,Be.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(ha.italic),onClick:()=>o({[r]:c.toggle(ha.italic)}),children:(0,he.jsx)(xs.Icon,{icon:lC,size:18})}),(0,he.jsx)(xs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,he.jsx)("button",{type:"button","aria-label":(0,Be.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,he.jsx)(xs.Icon,{icon:$f,size:17})}),renderContent:({onClose:g})=>(0,he.jsx)(yi.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Pue({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=NX(e,o)&&RX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,he.jsx)(Tl,{label:(0,Be.__)("Icon","spacepress-admin"),children:(0,he.jsxs)("div",{className:"studio-pair is-small",children:[(0,he.jsx)(xs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,he.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Be.__)("Change icon","spacepress-admin"):(0,Be.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Be.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,he.jsx)("div",{className:"studio-symbols",children:wP.map(a=>(0,he.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,he.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Be.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Be.__)("Remove","spacepress-admin")})]})})}function Iue({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Yc.useDispatch)(yi.store),a=v=>void s(e,v),d=(0,yo.useMemo)(()=>kX(t),[t]),[c,p]=(0,yo.useState)([]);(0,yo.useEffect)(()=>p(TX(o)),[o,e]);let[f,m]=(0,yo.useState)({}),{style:g}=n;(0,yo.useEffect)(()=>{let v=()=>{let P=o.querySelector(`[data-block="${e}"]`),O=o.ownerDocument.defaultView;if(!P||!O)return;let M=O.getComputedStyle(yP(P,t)),L=O.getComputedStyle(t==="core/image"||t==="core/button"?P:yP(P,t));m({size:M.fontSize,weight:M.fontWeight,align:M.textAlign,color:M.color,background:M.backgroundColor,corners:M.borderTopLeftRadius,vertical:M.paddingTop,sides:M.paddingLeft,gap:L.marginBottom})};v();let N=setTimeout(v,120);return()=>clearTimeout(N)},[o,e,t,n,r]);let h=(...v)=>a({style:v.reduce((N,[P,O])=>eu(N,P,O),g)}),w=v=>Math.max(0,Math.round(parseFloat(v??"")||0)),b=(...v)=>N=>h(...v.map(P=>[P,N+"px"])),x=(v,N)=>{let P=Ig(g,v);return typeof P=="string"&&/^#[\da-f]{6}$/i.test(P)?P.toLowerCase():Ng(N??"")},y=(v,N,P)=>a({[N]:void 0,style:eu(g,["color",v],P)}),S=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",_=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",R=Ig(g,["background","backgroundImage"]),k=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,he.jsx)(Tl,{label:(0,Be.__)("Align","spacepress-admin"),children:(0,he.jsx)(ra,{label:(0,Be.__)("Align","spacepress-admin"),value:_,onChange:v=>h([["typography","textAlign"],v]),options:[{value:"left",label:(0,Be.__)("Left","spacepress-admin"),content:(0,he.jsx)(xs.Icon,{icon:mR,size:18})},{value:"center",label:(0,Be.__)("Center","spacepress-admin"),content:(0,he.jsx)(xs.Icon,{icon:uR,size:18})},{value:"right",label:(0,Be.__)("Right","spacepress-admin"),content:(0,he.jsx)(xs.Icon,{icon:hR,size:18})}]})}),T=d.color&&(0,he.jsx)(Tl,{label:(0,Be.__)("Color","spacepress-admin"),children:(0,he.jsx)(SP,{label:(0,Be.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:c,onChange:v=>y("text","textColor",v)})}),{text:I}=d,A=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,he.jsxs)(he.Fragment,{children:[I&&(0,he.jsxs)("div",{className:"studio-group",children:[d.size&&(0,he.jsx)(Mg,{label:(0,Be.__)("Size","spacepress-admin"),min:10,max:120,value:w(f.size),onChange:v=>a({fontSize:void 0,style:eu(g,["typography","fontSize"],v+"px")})}),d.weight&&(0,he.jsx)(Tl,{label:(0,Be.__)("Weight","spacepress-admin"),children:(0,he.jsx)(ra,{label:(0,Be.__)("Weight","spacepress-admin"),value:S,onChange:v=>h([["typography","fontWeight"],v]),options:[{value:"400",label:(0,Be.__)("Regular","spacepress-admin"),content:(0,he.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Be.__)("Medium","spacepress-admin"),content:(0,he.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Be.__)("Bold weight","spacepress-admin"),content:(0,he.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,he.jsx)(Tue,{clientId:e,name:t,attributes:n,update:a}),T,(0,he.jsx)(Pue,{name:t,attributes:n,update:a})]}),A&&(0,he.jsxs)("div",{className:"studio-group",children:[d.background&&(0,he.jsx)(Tl,{label:(0,Be.__)("Background","spacepress-admin"),children:(0,he.jsx)(SP,{none:!0,label:(0,Be.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:c,onChange:v=>y("background","backgroundColor",v)})}),d.picture&&(0,he.jsx)(Tl,{label:(0,Be.__)("Picture","spacepress-admin"),children:(0,he.jsxs)("div",{className:"studio-pair is-small",children:[(0,he.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:R?.url?(0,Be.__)("Replace","spacepress-admin"):(0,Be.__)("Add","spacepress-admin")}),R?.url&&(0,he.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Be.__)("Remove","spacepress-admin")})]})}),!I&&T,!I&&C,d.corners&&(0,he.jsx)(Mg,{label:(0,Be.__)("Corners","spacepress-admin"),max:60,value:w(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,he.jsx)(Mg,{label:(0,Be.__)("Top, bottom","spacepress-admin"),max:160,value:w(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,he.jsx)(Mg,{label:(0,Be.__)("Sides","spacepress-admin"),max:160,value:w(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,he.jsx)("div",{className:"studio-group",children:(0,he.jsx)(Mg,{label:(0,Be.__)("Gap below","spacepress-admin"),max:200,value:w(f.gap),onChange:b(["spacing","margin","bottom"])})}),k&&(I||A||d.gap)&&(0,he.jsx)("div",{className:"studio-group",children:(0,he.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Be.__)("Reset Style","spacepress-admin")})})]})}function MX({body:e,index:t,height:n,locked:o,field:r,narrow:i}){let{selectBlock:s,clearSelectedBlock:a,moveBlocksUp:d,moveBlocksDown:c,duplicateBlocks:p,removeBlock:f,updateBlockAttributes:m}=(0,Yc.useDispatch)(yi.store),g=(0,Yc.useSelect)(P=>{let O=P(yi.store),M=O.getSelectedBlockClientId(),L=M&&O.getBlock(M);if(!L)return null;let j=O.getBlockRootClientId(M),B=O.getBlockOrder(j??""),H=B.indexOf(M),V=O.getBlockEditingMode(M)==="default";return{clientId:M,block:L,free:V,up:V&&H>0&&O.canMoveBlock(M),down:V&&H<B.length-1&&O.canMoveBlock(M),remove:V&&O.canRemoveBlock(M),duplicate:V&&(0,j1.hasBlockSupport)(L.name,"multiple",!0)&&O.canInsertBlockType(L.name,j??void 0)}},[]),h=g?.clientId,w=(0,Yc.useSelect)(P=>{let O=P(yi.store);return h?O.getBlockParents(h).map(M=>M+"|"+O.getBlockName(M)).join(" "):""},[h]),[b,x]=(0,yo.useState)(!1),[y,S]=(0,yo.useState)(!i),{setWhole:_}=Vn();if((0,yo.useEffect)(()=>()=>_(null),[h,_]),(0,yo.useEffect)(()=>x(!1),[h]),(0,yo.useEffect)(()=>{r&&S(!0)},[r]),!g)return null;let{block:R}=g,{name:k}=R,C=R.attributes,T=w.split(" ").filter(Boolean).map(P=>P.split("|")),I=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,k),A=({id:P,url:O,alt:M})=>{m(R.clientId,k==="core/image"?{id:P,url:O,alt:Vv(R.clientId,{url:C.url,alt:Yr(C.alt)},{url:O,alt:M})}:{style:eu(C.style,["background","backgroundImage"],{id:P,url:O,source:"file"})})},v=P=>void m(R.clientId,{alt:P}),N=k==="core/image"?C.url:Ig(C.style,["background","backgroundImage"])?.url;return(0,he.jsx)("aside",{className:"studio-panel studio-inspector","data-open":y||void 0,"aria-label":(0,Be.__)("Selected block","spacepress-admin"),children:b?(0,he.jsx)(Bv,{value:N,of:k==="core/image"?{at:R.clientId,alt:Yr(C.alt),describe:v}:void 0,choose:A,back:()=>x(!1)}):(0,he.jsxs)(he.Fragment,{children:[(0,he.jsxs)("div",{className:"studio-trail",children:[(0,he.jsx)("nav",{"aria-label":(0,Be.__)("Where the block is","spacepress-admin"),children:(0,he.jsx)("ol",{children:[(0,he.jsx)("button",{type:"button",onClick:()=>void a(),children:(0,Be.__)("Content","spacepress-admin")},"page"),...T.map(([P,O])=>(0,he.jsx)("button",{type:"button",onClick:()=>void s(P,null),children:us(O,P===T[0][0])},P)),...r?[(0,he.jsx)("button",{type:"button",onClick:()=>_("all"),children:us(k,!T.length)},"block"),...r.section?[(0,he.jsx)("button",{type:"button",title:r.section,onClick:()=>_("section"),children:r.section},"section")]:[],r.label]:[us(k,!T.length)]].slice(-3).map((P,O,M)=>(0,he.jsx)("li",{"aria-current":O===M.length-1?"true":void 0,children:P},O))})}),i&&(0,he.jsx)(gt,{icon:nr,className:"studio-sheet-toggle",label:y?(0,Be.__)("Hide settings","spacepress-admin"):(0,Be.__)("Show settings","spacepress-admin"),"aria-expanded":y,onClick:()=>S(!y)})]}),!o&&(i||g.up||g.down||g.remove||g.duplicate)&&(0,he.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,he.jsx)(v1,{body:e,index:t,docked:!0}),(0,he.jsx)(gt,{icon:Dr,label:(0,Be.__)("Move up","spacepress-admin"),disabled:!g.up,onClick:()=>void d([R.clientId],IX(T))}),(0,he.jsx)(gt,{icon:Ui,label:(0,Be.__)("Move down","spacepress-admin"),disabled:!g.down,onClick:()=>void c([R.clientId],IX(T))}),(0,he.jsx)(gt,{icon:Fs,label:(0,Be.__)("Duplicate","spacepress-admin"),disabled:!g.duplicate,onClick:()=>void p([R.clientId])}),(0,he.jsx)(gt,{icon:gc,label:(0,Be.__)("Remove","spacepress-admin"),disabled:!g.remove,onClick:()=>void f(R.clientId)})]}),(0,he.jsxs)("div",{className:"studio-settings",children:[k==="core/image"&&(0,he.jsx)("div",{className:"studio-group",children:(0,he.jsx)(Qm,{at:R.clientId,url:C.url,alt:C.alt,replace:()=>x(!0),remove:()=>void m(R.clientId,{id:void 0,url:void 0,alt:""}),describe:v})}),I&&(0,he.jsx)("div",{className:"studio-group studio-fields",children:(0,he.jsx)(yi.InspectorControls.Slot,{})}),g.free&&!o&&!r&&(0,he.jsx)(Iue,{clientId:R.clientId,name:k,attributes:C,body:e,height:n,choosePicture:()=>x(!0)},R.clientId)]})]})})}var yo,yi,j1,xs,Yc,Be,he,NX,IX,AX=u(()=>{"use strict";yo=l(D(),1),yi=l(sn(),1),j1=l(mi(),1),xs=l(ot(),1),Yc=l(Ee(),1),Be=l(Te(),1);Ge();CX();QT();PX();ss();mg();ST();as();he=l(E(),1);NX=(e,t)=>(0,j1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";IX=e=>e.at(-1)?.[0]??""});function LX({versions:e}){let t=(0,nu.useSelect)(c=>c(tu.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},p,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,nu.useDispatch)(tu.store),o=(0,nu.useRegistry)();(0,OX.useLayoutEffect)(()=>{let c=()=>{for(let{id:p}of o.select(tu.store).getNotices())p.startsWith("collab-")&&o.dispatch(tu.store).removeNotice(p)};return c(),o.subscribe(c,tu.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,wo.jsxs)("div",{className:"studio-notices",children:[d&&(0,wo.jsx)("div",{role:"status","data-status":"warning",children:(0,wo.jsx)("p",{children:i==="access"?(0,ys.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,ys.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,wo.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,wo.jsx)("p",{children:(0,ys.sprintf)((0,ys.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,wo.jsx)("a",{className:"studio-action",href:Pc().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,ys.__)("Compare","spacepress-admin")}),(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,ys.__)("Keep mine","spacepress-admin")}),(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,ys.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:p,content:f,actions:m,isDismissible:g})=>(0,wo.jsxs)("div",{role:p==="error"?"alert":"status","data-status":p,children:[(0,wo.jsx)("p",{children:f}),m?.map(({label:h,url:w,onClick:b})=>w?(0,wo.jsx)("a",{className:"studio-action",href:w,children:h},h):(0,wo.jsx)("button",{type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,wo.jsx)(gt,{icon:Bs,label:(0,ys.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var OX,nu,ys,tu,wo,DX=u(()=>{"use strict";OX=l(D(),1),nu=l(Ee(),1),ys=l(Te(),1);Ge();tu=l(fo(),1);Sp();as();wo=l(E(),1)});function Nue(e,t){let n=(0,Og.useSelect)(o=>o(z1.store).getBlocks(),[]);return(0,U1.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>VX(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > .sp-inline-block:only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ag.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?uK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>$T(s,r))).map(s=>({...s,at:()=>VX(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ag.__)("Footer","spacepress-admin"))]},[e,n,t])}function HX({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:p,unsaved:f,opening:m,more:g,loading:h,loadMore:w}=t,{selectBlock:b,clearSelectedBlock:x}=(0,Og.useDispatch)(z1.store),y=(0,Og.useSelect)(C=>{let T=C(z1.store),I=T.getSelectedBlockClientId();return I?[I,...T.getBlockParents(I)].join(" "):""},[]).split(" "),[S,_]=(0,U1.useState)(""),R=Nue(o,r),{setWhole:k}=Vn();return(0,Bo.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:C=>{C.key==="Escape"&&(C.stopPropagation(),a())},"aria-label":(0,Ag.__)("Pages and sections","spacepress-admin"),children:[(0,Bo.jsx)("ul",{children:c.map((C,T)=>(0,Bo.jsxs)("li",{children:[(0,Bo.jsxs)("button",{type:"button","aria-current":C.key===p?"page":void 0,"aria-busy":m===C.key,onClick:()=>i(C,T),children:[(0,Bo.jsx)(BX.Icon,{icon:C.path!==null&&C.path===n?Gi:Qa,size:16}),(0,Bo.jsx)("span",{children:C.title}),(0,Bo.jsx)(S1,{people:e,page:C.key}),f.has(C.key)&&(0,Bo.jsx)(R1,{})]}),C.key===p&&R.length>0&&(0,Bo.jsx)("ul",{children:R.map(I=>(0,Bo.jsx)("li",{children:(0,Bo.jsx)("button",{type:"button","aria-current":(I.clientId?y.includes(I.clientId):I.key===S)?"true":void 0,onClick:()=>{k("all"),_(I.key),I.clientId?b(I.clientId,null):x(),s(I.at())},children:I.name})},I.key))})]},C.path??C.key))}),g&&(0,Bo.jsx)("button",{type:"button",className:"studio-action",disabled:h,onClick:w,children:(0,Ag.__)("Show more pages","spacepress-admin")})]})}var U1,BX,z1,Og,Ag,Bo,VX,FX=u(()=>{"use strict";U1=l(D(),1),BX=l(ot(),1),z1=l(sn(),1),Og=l(Ee(),1),Ag=l(Te(),1);Ge();k1();ss();mg();E1();Bo=l(E(),1),VX=e=>e?.getBoundingClientRect().top??0});function jX(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Kc(e,t){let n=jX(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??kP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function ou(e,t){let n=jX(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,kP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??kP(e))-r)}var kP,W1=u(()=>{"use strict";kP=e=>e.documentElement.scrollHeight});function zX({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,Ho.useState)(t),[c,p]=(0,Ho.useState)(""),f=(0,Ho.useRef)(i);f.current=i;let m=(0,Ho.useRef)(null),g=(0,Ho.useRef)(n);(0,Ho.useEffect)(()=>{s.current=()=>{let S=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:S?.defaultView&&S.readyState==="complete"?Kc(S,S.defaultView.scrollY):null}}},[s,a]),(0,Ho.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(S,_){let R=S.getAttribute("href"),k=new URL(_.link,window.location.origin);if(!R||!URL.canParse(R,k))return;let C=new URL(R,k),T=C.origin===window.location.origin?await e.find(C.pathname):void 0;T?(p(""),g.current=null,d(T)):p((0,Lg.sprintf)((0,Lg.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function w(S){S.key==="Escape"&&!S.defaultPrevented&&f.current()}(0,Ho.useEffect)(()=>(document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)),[]);let b=(0,Ho.useRef)(a);b.current=a;let x=(0,Ho.useRef)(new WeakSet);function y(S){!S||x.current.has(S)||(x.current.add(S),S.addEventListener("click",_=>{let R=_.target.closest("a[href], area[href]");!R||R.getAttribute("href")?.startsWith("#")||(_.preventDefault(),h(R,b.current))},!0),S.addEventListener("auxclick",_=>_.preventDefault(),!0),S.addEventListener("keydown",w))}return(0,Ho.useEffect)(()=>{let S=requestAnimationFrame(function _(){let R=m.current?.querySelector("iframe")?.contentDocument;y(R),(!R||R.URL==="about:blank"||R.readyState!=="complete")&&(S=requestAnimationFrame(_))});return()=>cancelAnimationFrame(S)},[a]),(0,Dg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Lg.__)("Preview","spacepress-admin"),children:[(0,Dg.jsx)(C1,{page:a,copy:r(a),onLoad:({contentDocument:S})=>{y(S),S&&g.current&&S.defaultView?.scrollTo(0,ou(S,g.current))}},a.key),(0,Dg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var Ho,Lg,Dg,UX=u(()=>{"use strict";Ho=l(D(),1),Lg=l(Te(),1);E1();W1();Dg=l(E(),1)});import{ReviewItems as Mue,useReview as Aue}from"@spacepress-admin/admin-toolkit";function WX({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:p}=Aue(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],w=r?(0,Ht.sprintf)((0,Ht.__)("Publish %s?","spacepress-admin"),r.title):(0,Ht.__)("Review & publish","spacepress-admin");return(0,yn.jsxs)(mr.Modal,{title:w,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,yn.jsx)(mr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,Ht.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,yn.jsx)(mr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,Ht.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,Ht.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,yn.jsx)(mr.Notice,{status:"warning",isDismissible:!1,children:(0,Ht.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,yn.jsx)("p",{children:f.state==="published"?(0,Ht.__)("This version is already published.","spacepress-admin"):(0,Ht.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,yn.jsx)(mr.Spinner,{}),r&&(m||a)&&(0,yn.jsxs)(yn.Fragment,{children:[(0,yn.jsx)("p",{className:"studio-publish__lead",children:(0,Ht.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,yn.jsx)("p",{className:"studio-publish__lead",children:(0,Ht.sprintf)((0,Ht.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,yn.jsx)(mr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,Ht.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,Ht.sprintf)((0,Ht.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,Ht.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,yn.jsxs)(mr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,Ht.sprintf)((0,Ht._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,Ht.__)("Visitors never see notes.","spacepress-admin")]}),(0,yn.jsx)(Mue,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,yn.jsxs)("footer",{children:[(0,yn.jsx)(mr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,Ht.__)("Keep editing","spacepress-admin")}),m&&(0,yn.jsx)(mr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void p("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,Ht.__)("Publishing","spacepress-admin"):(0,Ht.__)("Publish","spacepress-admin")})]})]})}var mr,Ht,yn,$X=u(()=>{"use strict";mr=l(ot(),1),Ht=l(Te(),1),yn=l(E(),1)});function Vue(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function GX(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Bue(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(wi.store).getEditedEntityRecord("postType",t,n);if(i&&XX({...i,content:$c(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function qX(e,{records:t,build:n},o){let r=e.resolveSelect(wi.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),p=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(p&&XX(p,a.data))continue;if(_n(a.name)){await Bue(e,a)||s.push(a);continue}(!!p&&a.build===void 0&&n===o.build&&a.version===o.versionOf(PP(a))&&a.base===(d?p._rev:p.sp_base)&&!e.select(wi.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function Hue(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,IP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([p,f])=>p.startsWith("_")||/^(style|className|url|id)$/.test(p)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function ZX({ready:e,build:t,draft:n,collect:o}){let r=(0,ru.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,ru.useDispatch)(KX.store),c=(0,ru.useSelect)(h=>{let w=h(wi.store).getCurrentUser()?.id,b=h(wi.store).getEntityRecord("root","__unstableBase",void 0)?.home;return w&&b?[Due,w,new URL(b).pathname].join("-"):null},[]),p=(0,Pl.useRef)({build:t,draft:n,collect:o});p.current={build:t,draft:n,collect:o};let f=(0,Pl.useCallback)(h=>{let{draft:w}=p.current;return w?.items.some(b=>Hn(a1[b.rest],b.id)===h)?w.id:null},[]),m=(0,Pl.useCallback)(()=>{if(!c)return;if(EP)return GX(c,null);let h=r.select(wi.store),w=p.current.collect().flatMap(({name:S,id:_,data:R})=>{if(!Number(_))return[];let k=Hn(S,_),C=S==="sp_tsx_text"?window.spComponentText?.origin?.(Number(_)):void 0,T=h.getEditedEntityRecord("postType",S,_);return[{name:S,id:Number(_),title:String(TP(T&&T.title)||(0,Fo.__)("(no title)","spacepress-admin")),version:f(k),data:R,base:(S==="sp_tsx_text"?C?.rev:di.get(k)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(w.map(PP)),x=Vg.get(c),y=(x?.records??[]).filter(S=>!b.has(PP(S))).map(S=>x.build===p.current.build?S:{...S,build:x.build});GX(c,{at:w.length||!x?Date.now():x.at,build:p.current.build,records:[...w,...y]})},[c,r,f]),g=(0,Pl.useCallback)(async h=>{if(!c)return;let w=k=>k.length?Vg.set(c,{...h,records:k}):Vg.delete(c),{fresh:b,old:x}=await qX(r,h,{build:p.current.build,versionOf:f});if(!b.length&&!x.length){w([]),d(RP),m();return}w([...b,...x]);let y=k=>{w(k),d(RP),d(Oue),m(),k.length&&g({...h,records:k})},S=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),_=async()=>{let k=await qX(r,h,{build:p.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(wi.store),T=[...k.old],I=!0;for(let v of k.fresh){let N=I?{}:{isCached:!0};if(v.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(v.id,v.page,v.base,v.data,N)){T.push(v);continue}}else{let P=r.select(wi.store).getRawEntityRecord("postType",v.name,v.id),{content:O,...M}=v.data,L=typeof O=="string"?Wc(O,P?._rev):void 0;await C("postType",v.name,v.id,{...M,...L!==void 0&&{content:L,blocks:(0,IP.parse)(L)}},N)}I=!1}y(T);let A=k.fresh.filter(v=>!T.includes(v));A.length&&s((0,Fo.sprintf)((0,Fo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),CP(A)),{type:"snackbar",id:"studio-recovered"})},R=()=>navigator.clipboard.writeText(Hue(x)).then(()=>void s((0,Fo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Fo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Fo.sprintf)((0,Fo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),CP(b),S),x.length>0&&(0,Fo.sprintf)((0,Fo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),CP(x),S)].filter(Boolean).join(" "),{id:RP,isDismissible:!1,actions:[...b.length?[{label:(0,Fo.__)("Put them back","spacepress-admin"),onClick:()=>void _()}]:[],...x.length?[{label:(0,Fo.__)("Copy text","spacepress-admin"),onClick:()=>void R()}]:[],{label:(0,Fo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:k}of[...b,...x])window.sessionStorage.removeItem(Lue(k));y([])}}]})},[c,r,f,m,d,s,a,i]);(0,Pl.useEffect)(()=>{if(!e||!c)return;EP=!1;let h=Vg.get(c)??(r.select(wi.store).__experimentalGetDirtyEntityRecords().length?null:Vue(c));h&&(Vg.set(c,h),g(h));let w=0,b=()=>{w||=window.setTimeout(()=>{w=0,m()},400)},x=()=>{clearTimeout(w),w=0,m()},y=r.subscribe(b,wi.store);return window.addEventListener("pagehide",x),()=>{y(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Pl,IP,wi,ru,YX,Fo,KX,RP,Oue,Lue,Due,Vg,EP,TP,PP,CP,XX,JX=u(()=>{"use strict";Pl=l(D(),1),IP=l(mi(),1),wi=l(yt(),1),ru=l(Ee(),1),YX=l(Ra(),1),Fo=l(Te(),1),KX=l(fo(),1);ns();vr();ag();c1();RP="studio-recovery",Oue="wpEditorAutosaveRestore",Lue=e=>"wp-autosave-block-editor-post-"+e,Due="wp-autosave-spacepress-pages",Vg=new Map,EP=!1;(0,YX.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{EP=!0});TP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,PP=({name:e,id:t})=>Hn(e,t),CP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),XX=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?FT(TP(e.content),o):JSON.stringify(TP(e[n]))===JSON.stringify(o))});function QX({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Bg.useRef)(null);(0,Bg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let p=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!p||c.button!==0||c.target.closest("button"))return;let f=p.getBoundingClientRect(),m=f.width/(p.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let p=i.current;if(!p||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!jue.includes(c.key))||(p.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Bg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+Fue,p=a.getSelection(),f=()=>{let b=p?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&p?.collapse(y.offsetNode,y.offset)},w=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let y=(p?.anchorNode instanceof d.Element?p.anchorNode:p?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&p?.selectAllChildren(y)}else if(x==="End"||x==="Home")p?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let y=x;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}w=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(w)},[t,n,r])}var Bg,Fue,jue,eZ=u(()=>{"use strict";Bg=l(D(),1),Fue=2e3,jue=["End","Home","Backspace"]});function que({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?Uue:0,s=o?12:zue,a=e*t+(e-1)*G1;return{inset:i,edge:s,overview:Math.min(.5,$1((r.width-i-s*2)/a)),focus:$1(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:$1(Math.min(1,(r.width-i-s-(o?s:sZ))/t))}}function aZ(e){let[t,n]=(0,jn.useState)(null),[o,r]=(0,jn.useState)({width:0,height:0}),[i,s]=(0,jn.useState)(null),a=(0,oZ.useReducedMotion)(),{width:d,all:c}=e,{inset:p,edge:f,overview:m,focus:g,single:h}=que(e,o),w=i??(c?m:h),b=c?0:o.width-p-f-(e.aside&&!e.narrow?sZ:f)-d*w,x=p+f+Math.max(0,b/2),y=(0,jn.useRef)({zoom:0,start:0}),S=(0,jn.useRef)(null),_=(0,jn.useRef)(0),[R,k]=(0,jn.useState)(0);(0,jn.useEffect)(()=>{if(!t)return;let v=new ResizeObserver(()=>r({width:t.clientWidth,height:t.clientHeight}));v.observe(t);let N=()=>{S.current&&(cancelAnimationFrame(_.current),S.current=null,k(P=>P+1))};return t.addEventListener("wheel",N,{passive:!0}),()=>{v.disconnect(),t.removeEventListener("wheel",N)}},[t]);let C=(0,jn.useCallback)((v,N)=>{y.current={zoom:v,start:N},t?.style.setProperty("--z",String(v)),t?.style.setProperty("--x",N+"px")},[t]);(0,jn.useLayoutEffect)(()=>{if(!t||!o.width)return;let v={...y.current,left:t.scrollLeft,top:t.scrollTop},N=S.current;cancelAnimationFrame(_.current);let P=v.zoom===0;if(!P&&!N&&v.zoom===w&&v.start===x)return;let O=(j,B,H)=>{if(N&&"page"in N){let V=N.page*(d+G1)*w,W=N.at===void 0?0:Math.max(0,N.top?N.at*w+ba-nZ:N.at*w-(o.height-ba)/3);t.scrollTo(v.left+(V-v.left)*j,v.top+(W-v.top)*j)}else{let{x:V,y:W}=N?N.point:{x,y:ba};t.scrollTo((v.left+V-v.start)/v.zoom*B+H-V,(v.top+W-ba)/v.zoom*B+ba-W)}};if(P||a||N?.now){C(w,x),(!P||N)&&O(1,w,x),S.current=null;return}let M=performance.now(),L=j=>{let B=Math.min(1,Math.max(0,(j-M)/Gue)),H=1-(1-B)**3,V=v.zoom*(w/v.zoom)**H,W=v.start+(x-v.start)*H;C(V,W),O(H,V,W),B<1?_.current=requestAnimationFrame(L):S.current=null};return _.current=requestAnimationFrame(L),()=>cancelAnimationFrame(_.current)},[t,o.width,o.height,w,x,d,a,C,R]);let T=(0,jn.useCallback)((v,N)=>{S.current=N,s(v),k(P=>P+1)},[]),I={x:o.width/2,y:o.height/2},A=(0,jn.useCallback)((v,N)=>{if(!t||!v.ctrlKey&&!v.metaKey)return;v.preventDefault();let P=t.getBoundingClientRect(),O=N?.getBoundingClientRect(),M=O?O.left+v.clientX*y.current.zoom:v.clientX,L=O?O.top+v.clientY*y.current.zoom:v.clientY;T($1(y.current.zoom*Math.exp(-v.deltaY/240)),{point:{x:M-P.left,y:L-P.top},now:!0})},[t,T]);return{setStage:n,stage:t,room:o,zoom:w,wheel:A,narrow:e.narrow,tail:c&&w>=NP?Math.max(f,o.width-x-d*w):f,editable:w>=NP,inFit:i===null,fit:()=>T(null,c?{page:0}:{point:{x,y:ba}}),at:()=>Math.max(0,((t?.scrollTop??0)+nZ-ba)/(y.current.zoom||1)),step(v,N=I){let P=v>0?tZ.find(O=>O>w+.01):tZ.findLast(O=>O<w-.01);P&&T(P,{point:N})},show(v,N,P=!1){T(c?w>=NP?i:g:i,{page:c?v:0,at:N,top:P})},land:(v,N)=>T(i,{page:c?v:0,at:N,top:!0,now:!0}),reset:()=>T(null,{page:0,now:!0})}}var jn,oZ,rZ,iZ,G1,ba,zue,Uue,sZ,NP,Wue,$ue,tZ,Gue,nZ,$1,lZ=u(()=>{"use strict";jn=l(D(),1),oZ=l(tr(),1),rZ=994,iZ=390,G1=94,ba=87,zue=19,Uue=199,sZ=247,NP=.4,Wue=.1,$ue=2,tZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Gue=280,nZ=52,$1=e=>Math.min($ue,Math.max(Wue,e))});import{unlock as Yue}from"@spacepress-admin/admin-toolkit";function uZ(e,t){let n=Yue(e.select(AP.store)).getUndoManager();if(!dZ.has(n)){dZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:p})=>{if(typeof p=="string")return!0;let f=`${p.name}/${p.recordId}`;return p.kind!==cZ?!MP.get(f):(MP.set(f,(MP.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(AP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:cZ,name:o,recordId:r},changes:{text:{from:pZ,to:++pZ}}}])}var AP,cZ,dZ,MP,pZ,fZ=u(()=>{"use strict";AP=l(yt(),1),cZ="spacepress/theirs",dZ=new WeakSet,MP=new Map,pZ=0});import{errorMessage as Kue}from"@spacepress-admin/admin-toolkit";function bZ(e,{page:t,access:n,others:o}){let r=(0,Xc.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,Xc.useDispatch)(hZ.store),[p,f]=(0,ct.useState)(null),[m,g]=(0,ct.useState)(!0),[h,w]=(0,ct.useState)(null),[b,x]=(0,ct.useState)(null),y=(0,ct.useRef)(!1),S=(0,Xc.useSelect)(q=>q(jo.store).__experimentalGetDirtyEntityRecords(),[]),_=S.filter(({kind:q,name:me,key:J})=>q==="postType"&&J!==void 0&&Object.hasOwn($p,me)),R=S.length-_.length,k=e&&hu(),{postType:C,postId:T}=t,I=(0,ct.useCallback)(q=>{if(!e)return null;if(!n)return"access";let me=q(jo.store),we=(k?[{name:C,id:T},...me.__experimentalGetDirtyEntityRecords().flatMap(({kind:K,name:ce,key:Ae})=>K==="postType"&&Ae!==void 0?[{name:ce,id:Ae}]:[]),...rg().map(K=>({name:ar(K),id:K.id}))]:[]).filter(({name:K})=>_n(K)).map(({name:K,id:ce})=>oP(me,K,ce));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":q(gZ.store).isPostSavingLocked()?"locked":null},[e,n,k,C,T]),A=(0,Xc.useSelect)(I,[I]),[v,N]=(0,ct.useState)(!1);(0,ct.useEffect)(()=>{if(A!=="locked")return N(!1);let q=setTimeout(()=>N(!0),4e3);return()=>clearTimeout(q)},[A]);let P=A==="locked"&&k&&!v?"syncing":A,O=(0,ct.useRef)({holdOf:I,company:!1,found:p});O.current.holdOf=I,O.current.found=p,O.current.company||=o;let M=(0,ct.useCallback)(()=>{let q=O.current.holdOf(r.select);if(q==="access")throw new Error((0,xt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(q)throw new Error(q==="reconnecting"?(0,xt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,xt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),L=(0,ct.useRef)(!1),j=(0,ct.useRef)(new Set),B=(0,ct.useCallback)(async()=>{let q=await(0,Zr.default)({path:xa+"/versions"});return L.current&&(q.draft?l1(r,q.draft.items):ig(),f(q)),q},[r]);(0,ct.useEffect)(()=>{if(!e)return;let q=!0;return L.current=!0,B().then(({draft:me})=>{let J=q&&q1(me);!me||!J||d((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),J,me.number),{id:"studio-stale"})}).catch(()=>{q&&(g(!1),f(Xue))}),()=>{q=!1,L.current=!1,ig(r)}},[e,B,r,d]);let H=(0,ct.useCallback)(()=>{let q=r.select(jo.store);return q.__experimentalGetDirtyEntityRecords().flatMap(({kind:me,name:J,key:we})=>{if(me!=="postType"||we===void 0||!Object.hasOwn($p,J))return[];let K=q.getEntityRecordNonTransientEdits("postType",J,we);if(!Object.keys(K).length)return[];let ce="content"in K?{...K,content:$c(r,J,we,K.content,_n(J))}:K;return[{name:J,id:we,edits:K,data:ce}]})},[r]),V=(0,ct.useCallback)(()=>{for(let{kind:q,name:me,key:J}of r.select(jo.store).__experimentalGetDirtyEntityRecords())q==="postType"&&J!==void 0&&Object.hasOwn($p,me)&&_n(me)&&p1(r,me,J)},[r]);(0,ct.useEffect)(()=>{if(!k||!p)return;let q=0,me=()=>{q||=window.setTimeout(()=>{q=0,y.current||V()},250)};me();let J=r.subscribe(me,jo.store);return()=>{J(),clearTimeout(q)}},[k,p,r,V]);let[W,G]=(0,ct.useState)(null),te=(0,ct.useCallback)(async(q,me=null)=>{let J=r.select(jo.store),we=O.current.found?.draft??null,K=new Map(rg().map(ie=>[Hn(ar(ie),ie.id),ie])),ce=new Map((q.draft?.items??[]).map(ie=>[Hn(ar(ie),ie.id),ie])),Ae=Array.from(ce).filter(([ie,Q])=>!_n(ar(Q))&&Y1(Q)!==Y1(K.get(ie))&&J.hasEditsForEntityRecord("postType",ar(Q),Q.id));if(Ae.length&&!me){let ie=q.versions.find(({id:Q})=>Q===q.draft.id);return G({version:ie,next:q,pages:Ae.map(([,{title:Q}])=>`\u201C${Q}\u201D`).join(", ")}),!1}let ze=Array.from(K).filter(([ie,Q])=>ce.get(ie)?.base!==Q.base&&J.hasEntityRecord("postType",ar(Q),Q.id)),U=await Promise.all(ze.map(async([,ie])=>({item:ie,row:await BY(ie)})));if(!L.current)return!1;let oe=we!==null&&q.versions.find(({id:ie})=>ie===we.id)?.state==="published";return r.batch(()=>{ig();for(let{item:ie,row:Q}of U){let de=ar(ie),Ye=J.getEntityRecord("postType",de,ie.id);oe&&typeof Ye?._rev=="string"&&typeof Q._rev=="string"&&(de==="sp_tsx_page"?window.spPageCopies?.became(Ye._rev,Q._rev):window.spComponentText?.became?.(ie.id,Q._rev)),r.dispatch(jo.store).receiveEntityRecords("postType",de,[Q])}q.draft&&l1(r,q.draft.items);for(let ie of new Set([...K.keys(),...ce.keys()])){let[Q,de]=ie.split("/");_n(Q)||Y1(ce.get(ie))===Y1(K.get(ie))||!J.hasEntityRecord("postType",Q,de)||oe&&!ce.has(ie)||J.hasEditsForEntityRecord("postType",Q,de)&&!(me==="theirs"&&Ae.some(([He])=>He===ie))||(r.dispatch(jo.store).clearEntityRecordEdits("postType",Q,de),uZ(r,ie))}}),O.current.found=q,f(q),G(null),V(),!0},[r,V]),z=(0,ct.useRef)(!1),$=(0,ct.useCallback)(async()=>{if(!k||!O.current.found)return!0;if(y.current)return z.current=!0,!0;let q=await(0,Zr.default)({path:xa+"/versions"});if(!L.current||y.current)return!0;let me=O.current.found,J=({versions:Ae})=>Ae.map(({id:ze,state:U})=>ze+U).join();if(J(q)===J(me)&&q.live===me.live)return!0;let we=new Map(me.versions.map(({id:Ae,state:ze})=>[Ae,ze])),K=q.versions.find(({id:Ae,state:ze})=>we.get(Ae)!==ze),ce=await te(q);return ce&&K&&!K.mine&&!we.has(K.id)?s((0,xt.sprintf)((0,xt.__)("%1$s saved Version %2$d.","spacepress-admin"),K.author,K.number),{id:"studio-peer",type:"snackbar"}):ce&&K?.state==="published"&&s((0,xt.sprintf)((0,xt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),K.number),{id:"studio-peer",type:"snackbar"}),ce},[k,te,s]),ee=(0,ct.useCallback)(async()=>{if(!k)return;let q=await(0,Zr.default)({path:xa+"/versions"});if(q.draft?.id!==O.current.found?.draft?.id&&!await te(q))throw new Error((0,xt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[k,te]),Z=(0,ct.useCallback)(async()=>{let q=r.select(jo.store);if(M(),k&&!await hI())throw new Error((0,xt.__)("Others are typing. Try again in a moment.","spacepress-admin"));V(),r.dispatch(mZ.store).__unstableMarkLastChangeAsPersistent();let me=!!O.current.found?.documents,J=H().map(ie=>{let Q=_n(ie.name)?q.getEntityRecord("postType",ie.name,ie.id):void 0;return{...ie,extra:{...typeof Q?.sp_base=="string"&&{sp_base:Q.sp_base},...Q&&me&&{sp_document:bI(Hn(ie.name,ie.id))}}}}),we=new Set(J.map(({name:ie,id:Q})=>Hn(ie,Q))),K=rg(),{id:ce}=await(0,Zr.default)({path:xa+"/reviews",method:"POST",data:{version:!0,...k&&{together:O.current.company}}}),Ae=(ie,Q,de)=>(0,Zr.default)({path:`/wp/v2/${$p[ie]}/${Q}`,method:"POST",data:{...de,sp_review:ce}}),ze=0;for(let ie of K){let Q=ar(ie);if(we.has(Hn(Q,ie.id)))continue;let{content:de,_rev:Ye,...He}=ie.params;await Ae(Q,ie.id,{...He,...Q==="page"&&{sp_base:ie.base},...Ye!==void 0&&{_rev:Ye},...de!==void 0&&{content:Wc(String(de),Ye)},...me&&ie.document&&{sp_document:ie.document}}),ze++}for(let{name:ie,id:Q,data:de,extra:Ye}of J){let He=K.find(at=>Hn(ar(at),at.id)===Hn(ie,Q))?.params;await Ae(ie,Q,{...He,...de,...Ye}),ze++}M(),await(0,Zr.default)({path:`${xa}/reviews/${ce}/seal`,method:"POST",data:{count:ze,...k&&{after:O.current.found?.draft?.id??0}}}),k&&h0();let U=await(0,Zr.default)({path:xa+"/versions"}),{draft:oe}=U;if(oe?.id!==ce)throw new Error((0,xt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{l1(r,oe.items);for(let{name:ie,id:Q,edits:de}of J){let Ye=q.getEntityRecord("postType",ie,Q);Ye&&r.dispatch(jo.store).receiveEntityRecords("postType",ie,[Ye],void 0,!1,de)}}),O.current.company=o,k?(O.current.found=U,f(U),V()):await B(),oe},[r,H,B,M,k,V,o]),be=(0,ct.useCallback)(async()=>{await ee();try{return await Z()}catch(q){if(q.code!=="version_moved")throw q;return await ee(),Z()}},[ee,Z]),[ae,ve]=(0,ct.useState)(null),Pe=(0,ct.useCallback)(async q=>{let me=r.select(jo.store);for(let J of q){let we=ar(J),K=me.getEntityRecord("postType",we,J.id);if(!K)continue;let ce=await(0,Zr.default)({path:`/wp/v2/${J.rest}/${J.id}?context=edit`});typeof K._rev=="string"&&typeof ce._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(K._rev,ce._rev):window.spComponentText?.became?.(J.id,ce._rev)),r.dispatch(jo.store).receiveEntityRecords("postType",we,[ce])}},[r]),ue=(0,ct.useCallback)(async(q,me,J)=>{if(y.current)return!1;y.current=!0,w(q),c("studio-save");try{return await me(),!0}catch(we){return i(Kue(we,J),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{y.current=!1,w(null),z.current&&(z.current=!1,$().catch(()=>{}))}},[i,c,$]),xe=(0,ct.useCallback)(()=>ue("save",async()=>{if(M(),!H().length)return;let q=p?.draft&&q1(p.draft),{number:me}=await be();c("studio-stale"),a(q?(0,xt.sprintf)((0,xt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),me,q,p.draft.number):(0,xt.sprintf)((0,xt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),me),{id:"studio-save",type:"snackbar"})},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[ue,p,H,be,M,a,c]),re=(0,ct.useCallback)(()=>ue("save",async()=>{if(M(),k){await ee(),V();let ce=O.current.found?.draft??null,Ae=q1(ce);if(Ae&&!H().length)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,ce.number));if((H().length||ce?.outdated)&&(ce=await be()),!ce)throw new Error((0,xt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ve(ce);return}let q=p?.draft??null,me=await(0,Zr.default)({path:xa+"/versions"}),J=me.draft&&me.draft.id!==q?.id?me.versions.find(({id:ce})=>ce===me.draft.id):void 0;if(J&&!j.current.has(J.id))throw j.current.add(J.id),f(ce=>ce&&{...ce,versions:me.versions}),new Error((0,xt.sprintf)((0,xt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),J.number,J.author));if(q&&me.draft?.id===q.id&&(q=me.draft),q&&me.versions.find(({id:ce})=>ce===q.id)?.state!=="ready"&&!H().length)throw await B(),new Error((0,xt.sprintf)((0,xt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),q.number));let K=q1(q);if(K)throw new Error((0,xt.sprintf)((0,xt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),K,q.number));(!q||q.outdated||H().length)&&(q=await be()),c("studio-stale"),ve(q)},(0,xt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[ue,p,B,H,be,c,M,k,ee,V]),Se=(0,ct.useCallback)(async q=>{let me=k?ae:p?.draft;if(M(),y.current||me?.id!==q)throw new Error((0,xt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));y.current=!0,w("publish");try{let J;await(0,Zr.default)({path:`${xa}/reviews/${q}/publish`,method:"POST"}).catch(U=>{J=U});let we=await(0,Zr.default)({path:xa+"/versions"}),K=we.versions.find(U=>U.id===q)?.state==="ready",ce={...we,draft:K?me:null};if(k&&we.versions.find(U=>U.id===q)?.state==="published")h0(),await te(we);else if(we.live!==me.number)throw k||f(ce),J??new Error((0,xt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));k||(ig(),await Pe(me.items),f(ce));let Ae=r.select(jo.store),ze=me.items.flatMap(U=>(U.rest==="pages"?Ae.getEntityRecord("postType","page",U.id)?.status:"publish")==="publish"?[]:[U.title]);x({number:me.number,hidden:ze})}finally{y.current=!1,w(null)}},[p,ae,k,te,M,Pe,r]),fe=_.length>0;return(0,ct.useEffect)(()=>{fe&&x(null)},[fe]),{ready:p!==null,supported:m,busy:h,unsaved:fe,others:R,save:xe,review:re,reviewing:ae,closeReview:()=>ve(null),publish:Se,announced:b,reload:B,collect:H,sync:$,hold:P,shared:k,open:_.map(({name:q})=>q),conflict:W,settleConflict:q=>{W&&te(W.next,q)},build:p?.build??null,draft:p?.draft??null,live:p?.live??null,versions:p?.versions??[],dismiss:()=>x(null)}}var ct,Zr,mZ,jo,Xc,gZ,xt,hZ,xa,q1,Y1,Xue,xZ=u(()=>{"use strict";ct=l(D(),1),Zr=l(oo(),1),mZ=l(sn(),1),jo=l(yt(),1),Xc=l(Ee(),1),gZ=l(Wr(),1),xt=l(Te(),1),hZ=l(fo(),1);vr();ag();fZ();hg();c1();xa="/spacepress-admin/v1",q1=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",Y1=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},Xue={draft:null,live:null,versions:[]}});function wZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,yZ.useRegistry)(),{at:s}=r,a=(0,Hg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(K1.store),p=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Kc(o.ownerDocument,s())};p&&(g.block={name:c.getBlockName(p)??"",path:[...c.getBlockParents(p),p].map(h=>c.getBlockIndex(h)),...f.clientId===p&&m.clientId===p&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),xl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Hg.useEffect)(()=>e?wv(a):void 0,[e,a]);let d=(0,Hg.useCallback)(({block:c})=>{let p=i.select(K1.store);if(!c||p.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=p.getBlockOrder(f)[h]??"gone";if(p.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(K1.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var Hg,K1,yZ,vZ=u(()=>{"use strict";Hg=l(D(),1),K1=l(sn(),1),yZ=l(Ee(),1);ns();W1()});var _Z=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='82c55bb6aa']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","82c55bb6aa"),e.appendChild(document.createTextNode(`.studio-off {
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
`)),document.head.appendChild(e)}});var RZ={};jt(RZ,{Studio:()=>Jue});import{unlock as Zue}from"@spacepress-admin/admin-toolkit";function Jue({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,vi.useRegistry)(),s=(0,kZ.useViewportMatch)("medium","<"),{canvas:a}=SG(),[d,c]=(0,Ve.useState)(null),p=d?.postType===e&&d.postId===t?d:null,f=p?.body??null,m=sK({postType:e,postId:t},f,!!p?.layout,n,o),g=(0,Ve.useRef)(()=>{}),h=kK({on:m.enabled,postType:e,postId:t,onVersions:(0,Ve.useCallback)(()=>g.current(),[])}),{people:w}=h,b=bZ(m.enabled,{page:{postType:e,postId:t},access:h.access,others:w.length>0}),{sync:x}=b;g.current=()=>void x().catch(()=>{});let y=(0,vi.useSelect)(le=>{let Ue=m.enabled&&le(Z1.store).getEntityRecord("postType",e,t);return!!Ue&&Ue.status==="auto-draft"},[m.enabled,e,t]),S=m.enabled&&b.supported&&!y,[_,R]=(0,Ve.useState)(null);(0,Ve.useEffect)(()=>{y&&R(!0)},[y]);let k=S&&!(_??!!p?.deck),{pages:C,key:T,capture:I}=m,A=C.findIndex(le=>le.key===T),v=Math.max(0,A),N=A>=0,P=C.find(le=>le.key===T),[O,M]=(0,Ve.useState)(s),[L,j]=(0,Ve.useState)(!1),[B,H]=(0,Ve.useState)(null),[V,W]=(0,Ve.useState)(!1),[G,te]=(0,Ve.useState)(!1),[z,$]=(0,Ve.useState)(null),[ee,Z]=(0,Ve.useState)(null),[be,ae]=(0,Ve.useState)(null),[ve,Pe]=(0,Ve.useState)(!1),ue=O?iZ:rZ,xe=aZ({count:Math.max(1,C.length),width:ue,all:a,outline:L&&!B,narrow:s,aside:ve}),re=NK(f,T,!!p?.layout,k),[Se,fe]=(0,Ve.useState)({}),q=(0,Ve.useCallback)((le,Ue)=>fe(lt=>lt[le]===Ue?lt:{...lt,[le]:Ue}),[]),me=Math.max(...(a?C:C.filter(le=>le.key===T)).map(le=>Se[le.key]??0),0),J=(0,vi.useSelect)(le=>{let Ue=le(Z1.store).getEntityRecord("root","__unstableBase",void 0);return Ue?.home?new URL(Ue.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:we}=b,K=we&&!we.outdated&&!we.items.some(({stale:le})=>le)?we.id:null,ce=le=>{let Ue=m.unsaved.has(le.key)?PG(le.key):void 0;return Ue?{html:Ue}:K?{version:K}:null};(0,Ve.useLayoutEffect)(()=>{if(k)return(0,su.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!s),(0,su.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,su.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,su.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[k,s]);let Ae=(0,vi.useSelect)(le=>le(X1).getActiveComplementaryArea("core"),[]),ze=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{!k||!Ae||Ae===L1||(ze.current=Ae,i.dispatch(X1).disableComplementaryArea("core"))},[k,Ae,i]),(0,Ve.useEffect)(()=>{if(k)return()=>{ze.current&&i.dispatch(X1).enableComplementaryArea("core",ze.current),ze.current=null}},[k,i]);let{enableComplementaryArea:U}=(0,vi.useDispatch)(X1),oe=le=>{H(null),R(!0),s||setTimeout(()=>void U("core",le))},{reload:ie,save:Q}=b;ZX({ready:k&&b.ready,build:b.build,draft:b.draft,collect:b.collect});let de=(0,Ve.useCallback)(()=>{R(!1),ie()},[ie]);(0,Ve.useEffect)(()=>{if(!k)return;let le=f?.ownerDocument,Ue=lt=>{lt.key.toLowerCase()!=="s"||!(lt.metaKey||lt.ctrlKey)||lt.shiftKey||lt.altKey||(lt.preventDefault(),lt.stopImmediatePropagation(),Q())};return window.addEventListener("keydown",Ue,!0),le?.defaultView?.addEventListener("keydown",Ue,!0),()=>{window.removeEventListener("keydown",Ue,!0),le?.defaultView?.removeEventListener("keydown",Ue,!0)}},[k,f,Q]),(0,Ve.useEffect)(()=>k?EG(Q):void 0,[k,Q]);let{zoom:Ye,stage:He,wheel:at,show:Tt,land:wn}=xe;(0,Ve.useEffect)(()=>{f?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/Ye+"px")},[f,Ye]),(0,Ve.useEffect)(()=>{if(!k||!He)return;let le=Ro=>at(Ro),Ue=f?.ownerDocument.defaultView?.frameElement,lt=Ro=>at(Ro,Ue);return He.addEventListener("wheel",le,{passive:!1}),f?.ownerDocument.addEventListener("wheel",lt,{passive:!1}),()=>{He.removeEventListener("wheel",le),f?.ownerDocument.removeEventListener("wheel",lt)}},[k,He,f,at]);let Wo=(0,Ve.useRef)(T),zn=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{Wo.current===T||!N||(Wo.current=T,k&&Tt(v,zn.current?.key===T||a?void 0:xl.get(T)?.place.y,!0))},[T,v,N,k,Tt,a]);let Nn=(0,Ve.useRef)(null),ut=k&&re.ready&&re.height!==void 0&&(N||!a);(0,Ve.useLayoutEffect)(()=>{if(!ut||!("activeViewTransition"in document))return;let le=document.activeViewTransition;le instanceof ViewTransition&&le.skipTransition()},[ut,T]),(0,Ve.useEffect)(()=>{if(!ut||!f||Nn.current)return;Nn.current=T;let le=i.select(iu.store),Ue=le.getSelectedBlockClientId(),lt=Ue&&le.getBlockOrder().length>1?f.querySelector(`[data-block="${Ue}"]`):null;lt&&Tt(v,lt.getBoundingClientRect().top)},[ut,f,T,v,i,Tt]);let{remember:Un,reselect:vo}=wZ({on:k,live:ut,page:T,body:f,stage:xe}),[qt,_o]=(0,Ve.useState)(!1),xr=(0,Ve.useCallback)(()=>a||s||ve?!1:(Pe(!0),!0),[a,s,ve]),no=bK({on:ut&&xe.editable&&!B,stage:He,body:f,narrow:s,makeRoom:xr}),Si=(0,vi.useSelect)(le=>!!le(iu.store).getSelectedBlockClientId(),[]);(0,Ve.useEffect)(()=>{if(Si||!ve)return;let le=setTimeout(()=>Pe(!1),600);return()=>clearTimeout(le)},[Si,ve]);let Qe=(0,Ve.useRef)(null);(0,Ve.useLayoutEffect)(()=>{if(!ut||!f){Qe.current=null;return}if(Qe.current===T)return;Qe.current=T;let le=zn.current?.key===T?zn.current.place:void 0;zn.current=null;let Ue=xl.get(T);if(le){Nn.current??=T,no(),wn(v,ou(f.ownerDocument,le));return}!Ue||a||(no(),wn(v,ou(f.ownerDocument,Ue.place)),vo(Ue))},[ut,f,T,v,a,qt,wn,vo,no]),QX({on:k&&xe.editable&&!B,live:ut,page:T,stage:He,body:f});let tn=ut&&xe.editable&&!B,vn=(0,vi.useSelect)(le=>le(Z1.store).getCurrentUser()?.id,[]),nn=cX({on:k&&!B,postType:e,postId:t,body:ut?f:null}),yr=(0,vi.useSelect)(le=>!!le(Le).getDashboardContext()?.page_comments,[]),Mn=w.some(le=>le.here);fX({on:tn&&Mn,page:T,body:f,stage:He});let $o=nX({people:k&&!B?w:[],me:vn,switcher:m,body:ut?f:null,live:ut,stage:xe,index:v}),Ke=(le,Ue,lt)=>{Un(),Tt(Ue,lt),s&&j(!1),le.key!==T&&(Wo.current=le.id===null||!a?Wo.current:le.key,m.open(le))},Pt=le=>{I(),Un();let Ue=ut&&f&&xe.editable?Kc(f.ownerDocument,xe.at()):xl.get(T)?.place;xe.reset(),Q2({canvas:le}),!le&&Ue&&(zn.current={key:T,place:Ue},Qe.current=null,_o(lt=>!lt))},an=le=>{le&&(I(),Un(),So.current=le.key===T&&ut&&f?Kc(f.ownerDocument,xe.at()):xl.get(le.key)?.place??null,H(le))},So=(0,Ve.useRef)(null),ko=(0,Ve.useRef)(null),ki=()=>{let le=ko.current?.();if(H(null),!le)return;let{page:Ue,place:lt}=le;if(Ue.key===T){lt&&f&&wn(v,ou(f.ownerDocument,lt)),no();return}lt&&(zn.current={key:Ue.key,place:lt}),m.open(Ue)},_a=le=>{let Ue=new URL(le,window.location.origin).pathname;an(C.find(lt=>lt.path!==null&&cg(lt.path)===cg(Ue))??P)},Sa=le=>{let Ue=i.select(iu.store).getSelectedBlockClientId(),lt=ut&&f?.ownerDocument.defaultView?.frameElement,Ro=Ue&&f?.querySelector(`[data-block="${Ue}"]`)?.getBoundingClientRect(),Ol=He?.getBoundingClientRect();if(!lt||!Ro||!Ol)return xe.step(le);let fu=lt.getBoundingClientRect(),ka={x:fu.left-Ol.left+(Ro.left+Ro.width/2)*Ye,y:fu.top-Ol.top+(Ro.top+Math.min(Ro.height,80)/2)*Ye};xe.step(le,ka.x>0&&ka.x<Ol.width&&ka.y>0&&ka.y<Ol.height?ka:void 0)},Al=(0,Ve.useRef)(null),Wg=()=>{j(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,Ve.useEffect)(()=>{if(!L||!s)return;Al.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let le=lt=>{let Ro=lt.target;!Al.current?.contains(Ro)&&!Ro.closest?.("[data-studio-outline]")&&j(!1)},Ue=f?.ownerDocument;return document.addEventListener("pointerdown",le,!0),Ue?.addEventListener("pointerdown",le,!0),()=>{document.removeEventListener("pointerdown",le,!0),Ue?.removeEventListener("pointerdown",le,!0)}},[L,s,f]);let zJ=le=>{if(le.button!==0||le.pointerType==="touch"||!He||le.target!==le.currentTarget&&le.target!==le.currentTarget.firstElementChild)return;i.dispatch(iu.store).clearSelectedBlock();let{clientX:Ue,clientY:lt}=le,{scrollLeft:Ro,scrollTop:Ol}=He,fu=JP=>He.scrollTo(Ro-JP.clientX+Ue,Ol-JP.clientY+lt),ka=()=>{He.removeAttribute("data-panning"),window.removeEventListener("pointermove",fu),window.removeEventListener("pointerup",ka)};He.setAttribute("data-panning",""),window.addEventListener("pointermove",fu),window.addEventListener("pointerup",ka)},XP=(0,Ve.useCallback)(le=>c(le),[]),ZP=(0,Ve.useMemo)(()=>C.flatMap(le=>le.path===null?[]:[le.link]),[C]),UJ=(0,Ve.useMemo)(()=>({on:k,available:S,body:f,links:ZP,report:XP,showStudio:de,setField:Z,whole:be,setWhole:ae,notesRoom:k?z:null}),[k,S,f,ZP,XP,de,be,z]);return(0,Et.jsx)(wT.Provider,{value:UJ,children:(0,Et.jsxs)("div",{className:k?"studio":"studio-off","data-narrow":s||void 0,"data-previewing":B?"":void 0,style:{"--top":ba+"px","--w":ue,"--gap":G1,"--count":a?Math.max(1,C.length):1,"--tall":me,"--tail":xe.tail+"px"},children:[k&&(0,Et.jsx)(_X,{back:(0,Et.jsx)(vY,{postType:e}),previewing:!!B,setPreviewing:le=>{le!==!!B&&(le?an(P):ki())},phone:O,setPhone:M,outline:L,setOutline:j,all:a,setAll:Pt,many:C.length>1,narrow:s,versions:b,liveUrl:P&&P.path!==null?P.link:void 0,shareable:b.unsaved&&!b.hold,share:()=>W(!0),people:w,pages:C,follow:$o,notes:nn,chat:()=>te(!0),openTools:()=>oe(i.select(iu.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Et.jsx)("div",{ref:xe.setStage,className:k?"studio-stage":"studio-off",inert:k&&B?"true":void 0,onPointerDown:k?zJ:void 0,children:(0,Et.jsxs)("div",{className:k?"studio-row-of-pages":"studio-off",children:[k&&(0,Et.jsx)(LK,{switcher:m,homePath:J,stage:xe,all:a,width:ue,live:ut,editorHeight:ut?re.height:void 0,copyOf:ce,people:w,onHeight:q,open:Ke,preview:an,openTools:()=>oe("edit-post/document")}),(0,Et.jsx)("div",{className:k?"studio-editor":"studio-off","data-live":ut||void 0,inert:k&&!tn?"true":void 0,style:k?{"--i":a?v:0,"--h":re.height??640}:void 0,children:(!m.enabled||b.ready)&&r}),tn&&f&&!s&&(0,Et.jsx)(v1,{body:f,index:a?v:0,height:re.height})]})}),k&&L&&!B&&(0,Et.jsx)(HX,{people:w,switcher:m,homePath:J,body:ut?f:null,height:re.height,region:Al,close:Wg,open:Ke,reveal:le=>{Tt(v,le),s&&j(!1)}}),k&&!B&&ut&&f&&He&&Mn&&(0,Et.jsx)(JK,{page:T,body:f,stage:He,me:vn}),k&&!B&&(0,Et.jsx)($K,{notes:nn,room:$,comments:yr&&P&&P.path!==null?P.link+"#spacefastPanel=comments":null}),k&&$o.following&&(0,Et.jsx)("div",{className:"studio-following",role:"status",style:{"--person":$o.following.color,"--person-ink":Xp($o.following.color)},children:(0,Et.jsx)("button",{type:"button",onClick:()=>$o.follow(null),children:(0,ws.sprintf)((0,ws.__)("Following %s. Stop","spacepress-admin"),$o.following.name)})}),tn&&f&&!nn.open&&(0,Et.jsx)(MX,{index:a?v:0,body:f,height:re.height,locked:!!p?.locked,field:ee,narrow:s}),k&&B&&(0,Et.jsx)(zX,{switcher:m,start:B,from:So.current,shown:ko,phone:O,copyOf:ce,exit:()=>H(null)},B.key),k&&!B&&(0,Et.jsxs)("div",{role:"group","aria-label":(0,ws.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Et.jsx)(gt,{icon:SC,label:(0,ws.__)("Zoom out","spacepress-admin"),onClick:()=>Sa(-1)}),(0,Et.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,ws.__)("Fit to the window","spacepress-admin"),onClick:xe.fit,children:[Math.round(Ye*100),"%"]}),(0,Et.jsx)(gt,{icon:uc,label:(0,ws.__)("Zoom in","spacepress-admin"),onClick:()=>Sa(1)}),C.length>1&&(0,Et.jsx)(gt,{icon:Jf,label:a?(0,ws.__)("Edit one page","spacepress-admin"):(0,ws.__)("Show all pages","spacepress-admin"),pressed:a,onClick:()=>Pt(!a)})]}),k&&(0,Et.jsx)(LX,{versions:b}),k&&b.reviewing!==null&&(0,Et.jsx)(WX,{id:b.reviewing.id,versions:b,close:b.closeReview,look:_a},b.reviewing.id),G&&(0,Et.jsx)(BK,{versions:b,close:()=>te(!1)}),V&&(0,Et.jsx)(qY,{close:()=>W(!1)})]})})}var Ve,iu,SZ,kZ,Z1,vi,su,ws,Et,X1,CZ=u(()=>{"use strict";Ve=l(D(),1),iu=l(sn(),1),SZ=l(Wr(),1),kZ=l(tr(),1),Z1=l(yt(),1),vi=l(Ee(),1),su=l(Ra(),1),ws=l(Te(),1);Ge();YY();h1();aK();ns();HT();QT();DK();iP();HK();sP();eX();oX();dX();hg();mX();go();ss();SX();AX();DX();FX();W1();UX();$X();JX();as();YT();eZ();lZ();xZ();vZ();_Z();Et=l(E(),1),{interfaceStore:X1}=Zue(SZ.privateApis)});function TZ(e){return(0,EZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(CZ(),RZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,OP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,OP.jsx)(e,{...o})})}})}var EZ,OP,PZ=u(()=>{"use strict";EZ=l(D(),1),OP=l(E(),1)});function LZ(){let{on:e,notesRoom:t,body:n}=Vn(),[o]=(0,Il.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Il.useState)(!1);(0,Il.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,AZ.useSelect)(a=>[a(MZ.store).getSettings().isPreviewMode,a(OZ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Il.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Il.useEffect)(()=>()=>o.remove(),[o]),r?(0,IZ.createPortal)((0,DZ.jsx)(NZ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Il,IZ,NZ,MZ,AZ,OZ,DZ,VZ=u(()=>{"use strict";Il=l(D(),1),IZ=l(wr(),1),NZ=l(ot(),1),MZ=l(sn(),1),AZ=l(Ee(),1),OZ=l(ng(),1);ss();DZ=l(E(),1)});var BZ=u(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Que,privateApis as efe}from"@wordpress/route";import{unlock as tfe,useRouter as nfe}from"@spacepress-admin/admin-toolkit";function HZ(e,t,n){let o=Que(),r=nfe(),i=ofe(),s=(0,Nl.useRef)(t?null:e??null);(0,Nl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Nl.useCallback)(p=>{o({to:n(p.postType,p.postId)})},[o,n]),d=e&&!Rl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Nl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Nl,ofe,FZ=u(()=>{"use strict";Nl=l(D(),1);h1();({useCanGoBack:ofe}=tfe(efe))});function rfe(){let e=(0,zZ.useSelect)(t=>t(UZ.store).get("core","showIconLabels"),[]);(0,jZ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var jZ,zZ,UZ,WZ,$Z=u(()=>{"use strict";jZ=l(D(),1),zZ=l(Ee(),1),UZ=l(ng(),1);WZ=rfe});import{useNavigate as ife}from"@wordpress/route";function YZ(e,t,n){let o=ife(),r=(0,J1.useRef)(null),i=(0,GZ.useSelect)(s=>{let a=s(qZ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,J1.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var J1,GZ,qZ,KZ=u(()=>{"use strict";J1=l(D(),1),GZ=l(Ee(),1),qZ=l(yt(),1)});function JZ(e,t){let n=(0,Q1.useSelect)(r=>{let i=r(ZZ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!sfe.includes(i.code))return null;let s=r(LP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,Q1.useDispatch)(LP.store);(0,XZ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var XZ,Q1,ZZ,LP,sfe,QZ=u(()=>{"use strict";XZ=l(D(),1),Q1=l(Ee(),1),ZZ=l(yt(),1),LP=l(fo(),1),sfe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as afe,useLinkProps as lfe}from"@wordpress/route";import{unlock as cfe,SiteIconBackButton as dfe}from"@spacepress-admin/admin-toolkit";function eJ(){let{permalink:e,label:t}=(0,Fg.useSelect)(o=>{let r=o(ya.store),i=r.getCurrentPostType(),s=i?o(tJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ft.jsx)(ya.PluginMoreMenuItem,{icon:$i,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,au.__)("View post","spacepress-admin")}):null}function gfe({to:e}){let t=Ep(),n=(0,Ml.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,gr.useEffect)(()=>{if(t)return z2(!0),()=>z2(!1)},[t]),t?.compact?(0,Ft.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,au.__)("Dashboard","spacepress-admin"),children:[(0,Ft.jsx)(st,{variant:"minimal",tone:"neutral",icon:Wi,label:(0,au.__)("Go back","spacepress-admin"),onClick:()=>Mc("admin")}),(0,Ft.jsx)(ya.PluginMoreMenuItem,{icon:fc,onClick:()=>Mc("palette"),children:(0,au.__)("Search","spacepress-admin")}),n&&(0,Ft.jsx)(eJ,{})]}):(0,Ft.jsxs)(Ft.Fragment,{children:[!t&&(0,Ft.jsx)(dfe,{to:e,canRestore:()=>!yv()}),n&&(0,Ft.jsx)(eJ,{})]})}function hfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function bfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);WZ(),YZ(t,n,i),JZ(t,n);let a=afe(),d=(0,gr.useRef)(),c=(0,Ml.useRefEffect)(O=>{O.inert=!0;function M(){r!==null&&a({to:s})}return O.parentElement?.addEventListener("click",M),()=>{O.parentElement?.removeEventListener("click",M),O.inert=!1}},[a,s,r]),{page:p,site:f,pageStyles:m,images:g,body:h,setBody:w,deck:b,styleRef:x,focusRef:y,revisionsRef:S}=IY(t,n,o),_=lY(h,t,n,o),{report:R}=Vn();(0,gr.useEffect)(()=>R({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:_.mode==="content",deck:!!p&&b}),[R,t,n,h,f,p,_.mode,b]);let k=(0,Ml.useMergeRefs)([x,y,o?c:null,d,w]),C=(0,gr.useRef)(null),T=lfe({to:s}),I=(0,Ml.usePrevious)(o)??o;(0,gr.useEffect)(()=>{o!==I&&(o?C.current?.focus():d.current?.focus())},[o,I]);let A=HZ({postType:t,postId:n},o,i),v=(0,Fg.useSelect)(O=>O(ya.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:N}=(0,Fg.useDispatch)(ya.store);(0,gr.useLayoutEffect)(()=>{v&&N("post-only")},[v,N]);let P=(0,gr.useMemo)(()=>({...e,...A,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:_.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:_.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:_.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||_.mode==="interact"}),[e,o,A,_.mode]);return!t||!n?null:(0,Ft.jsxs)("div",{ref:S,className:"spacepress-admin-site-editor","data-fixed-page":_.fixed||void 0,"data-editor-mode":_.mode,children:[(0,Ft.jsxs)(pfe,{postType:t,postId:n,settings:P,styles:e.styles,forceDisableBlockTools:o,contentRef:k,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ft.jsx)(ffe,{children:(0,Ft.jsx)(NY,{canvas:_,page:p,site:f,pageStyles:m,body:h,deck:b,children:(0,Ft.jsx)(gfe,{to:hfe(t,n,s)})})}),f&&g.map((O,M)=>(0,Ft.jsx)(Zq,{postId:n,postType:t,slot:O,interact:_.mode==="interact"},n+":"+M)),(0,Ft.jsx)(mfe,{}),!o&&(0,Ft.jsx)(LZ,{})]}),_.fixed&&(0,Ft.jsx)(sq,{}),_.mode==="interact"&&(0,Ft.jsx)(dY,{body:h,exit:_.exit}),(0,Ft.jsx)(ufe,{isActive:!o}),o&&r!==null&&(0,Ft.jsx)("a",{...T,className:X("spacepress-admin-site-editor__hyperlink",T.className),"aria-label":(0,au.__)("Edit","spacepress-admin"),ref:C})]})}var gr,tJ,Fg,ya,au,Ml,Ft,pfe,ufe,ffe,mfe,xfe,nJ,oJ=u(()=>{"use strict";Me();Gt();Ge();mv();gr=l(D(),1),tJ=l(yt(),1),Fg=l(Ee(),1),ya=l(Wr(),1),au=l(Te(),1),Ml=l(tr(),1);kv();ZG();QG();Cv();Uq();Jq();MY();LT();ns();PZ();ss();VZ();BZ();FZ();$Z();KZ();QZ();Ft=l(E(),1),{Editor:pfe,FullscreenMode:ufe,BackButton:ffe,PreferencesModal:mfe}=cfe(ya.privateApis);xfe=(0,gr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ft.jsx)(bfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),nJ=TZ(xfe)});function jg({children:e}){return(0,rJ.jsx)(mo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var rJ,DP=u(()=>{"use strict";cl();rJ=l(E(),1)});import{unlock as yfe}from"@spacepress-admin/admin-toolkit";function vfe({settings:e,template:t,postType:n,postId:o}){let r=(0,e0.useRef)(null);return(0,wa.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,wa.jsx)(vs.BlockContextProvider,{value:{postId:o,postType:n},children:(0,wa.jsx)(wfe,{value:t,settings:e,children:(0,wa.jsx)(vs.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,wa.jsxs)(iJ.Disabled,{children:[(0,wa.jsx)(vs.__unstableEditorStyles,{styles:e.styles}),(0,wa.jsx)(vs.BlockList,{renderAppender:!1})]})})})})})}var e0,iJ,vs,wa,wfe,_fe,sJ,aJ=u(()=>{"use strict";e0=l(D(),1),iJ=l(ot(),1),vs=l(sn(),1);kv();wa=l(E(),1),{ExperimentalBlockEditorProvider:wfe}=yfe(vs.privateApis);_fe=(0,e0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(vfe))}}),sJ=_fe});function VP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,cJ.jsx)("iframe",{src:t.toString(),title:(0,lJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var lJ,cJ,dJ=u(()=>{"use strict";lJ=l(Te(),1),cJ=l(E(),1)});var uJ=bt((unt,pJ)=>{"use strict";pJ.exports=window.wp.blockSerializationDefaultParser});function Sfe(e){let t=(0,va.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,va.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,va.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,va.createBlock)("core/html",{content:e})]}function fJ(e,t,n){if(!$g(e))return;let o=(0,t0.select)(BP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,va.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Sfe(s.originalContent):[s]);(0,t0.dispatch)(BP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var va,BP,t0,mJ=u(()=>{"use strict";va=l(mi(),1),BP=l(yt(),1),t0=l(Ee(),1);c0()});import{unlock as kfe}from"@spacepress-admin/admin-toolkit";function*hJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*hJ(t.innerBlocks))}function HP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function gJ(e){return e?bJ((0,FP.parse)(e)):void 0}async function bJ(e){let t=[];for(let n of hJ(e))if(n.blockName==="core/navigation"){t.push((0,zo.resolveSelect)(Uo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,zo.resolveSelect)(Uo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,zo.resolveSelect)(Uo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,zo.resolveSelect)(Uo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>gJ(HP(r)))):t.push(kfe((0,zo.resolveSelect)(Uo.store)).getNavigationFallbackId().then(r=>(0,zo.resolveSelect)(Uo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>gJ(HP(i)))))}else n.blockName==="core/page-list"&&t.push((0,zo.resolveSelect)(Uo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Rfe(e){if(e)return Promise.allSettled([(0,zo.resolveSelect)(Uo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,zo.resolveSelect)(Uo.store).getEntityRecord("root","globalStyles",e)])}async function zg(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new lu("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,zo.resolveSelect)(Uo.store).getEntityRecord("postType",t,n).then(o=>{let r=HP(o),i=r?(0,FP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&fJ(t,n,r),bJ(i)}),(0,zo.resolveSelect)(Uo.store).canUser("update",{kind:"root",name:"site"}),(0,zo.resolveSelect)(Uo.store).__experimentalGetCurrentGlobalStylesId().then(Rfe),(0,zo.resolveSelect)(Uo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var zo,Uo,FP,lu,jP=u(()=>{"use strict";zo=l(Ee(),1),Uo=l(yt(),1),FP=l(uJ(),1);mJ();lu=class extends Error{}});var wJ={};jt(wJ,{default:()=>yJ});import{privateApis as Cfe}from"@wordpress/route";import{unlock as Efe}from"@spacepress-admin/admin-toolkit";function Pfe(e){return"url"in e?(0,Zc.jsx)(VP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Zc.jsx)(sJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Zc.jsx)(nJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function yJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=Tfe({from:e})??{},[o,r]=(0,Ug.useState)(),[i,s]=(0,Ug.useState)({isLoaded:!1,template:[]});if((0,Ug.useEffect)(()=>{let c=!1;return t&&Ife(t,n).then(p=>{c||s({isLoaded:!0,template:p.template})}).catch(p=>{if(p instanceof lu){c||r(p);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Pfe,...d}=t;return i.isLoaded?(0,Zc.jsx)(a,{...d,template:i.template??[]}):(0,Zc.jsx)(jg,{children:(0,Zc.jsx)(xJ.ProgressBar,{})})}var Ug,xJ,Zc,Tfe,Ife,vJ=u(()=>{"use strict";Ug=l(Ne(),1),xJ=l(ot(),1);oJ();DP();aJ();dJ();jP();Zc=l(E(),1),{useLoaderData:Tfe}=Efe(Cfe);Ife=async(e,t)=>{try{await(t??zg(e))}catch(o){if(!t||!(o instanceof lu))throw o;await zg(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var FJ=l(tI(),1),jJ=l(oo(),1);var sI=l(yt(),1),aI=l(Ee(),1),lI=l(l0(),1);c0();var cI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,aI.select)(sI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&$g(c));return t(a?{...e,path:(0,lI.addQueryArgs)(n,{_embed:"author"})}:e)};var i0=l(D(),1),br=l(Ee(),1),cot=l(Jc(),1);vr();import{privateApis as ime}from"@wordpress/route";import{unlock as sme}from"@spacepress-admin/admin-toolkit";var KP=l(D(),1),NJ=l(Jc(),1);Me();var MJ=l(Te(),1),GP=l(Ee(),1),qP=l(yt(),1);import{privateApis as Wfe}from"@wordpress/route";import{Page as $fe,useColorPreference as Gfe,unlock as qfe}from"@spacepress-admin/admin-toolkit";Me();var en=l(D(),1);Gt();var n0=l(Jc(),1);Ge();var _s=l(ot(),1),SJ=l(yt(),1),cu=l(Te(),1),o0=l(tr(),1),kJ=l(Fw(),1),_i=l(Ee(),1),r0=l(fo(),1),RJ=l(GE(),1);import{NavigableRegion as Nfe,useColorPreference as Mfe,Page as Afe,unlock as Ofe,EntityValidityProvider as Lfe,formatDocumentTitle as _J,useRouterState as UP,useSiteName as Dfe}from"@spacepress-admin/admin-toolkit";import{speak as Vfe}from"@wordpress/a11y";import{privateApis as Bfe}from"@wordpress/route";var Nc=l(D(),1);cl();var hl=l(Te(),1),H2=l(Ee(),1);Ge();go();Me();Gt();var m$=l(ot(),1);Ge();var r$=l(D(),1),i$=l(ot(),1),s$=l(E(),1);import{privateApis as qle}from"@wordpress/route";import{unlock as Yle}from"@spacepress-admin/admin-toolkit";var{createLink:Kle}=Yle(qle);function Xle(e,t){return(0,s$.jsx)(i$.__experimentalItem,{as:"a",ref:t,...e})}var Zle=(0,r$.forwardRef)(Xle),Jle=Kle(Zle),Qw=Jle;var p$=l(D(),1);Gt();cl();var tv=l(ot(),1),u$=l(Te(),1);Ge();Gt();var a$=l(E(),1);function h2({badge:e}){return e==null||e===""?null:(0,a$.jsx)(Z5,{children:String(e)})}var f$=l(se(),1);Ge();var ev={home:Gi,dashboard:Gi,page:Qa,pages:Qa,post:sp,verse:sp,book:Qd,docs:Qd,postContent:Qd,postList:nw,list:nw,listView:Vy,table:dm,database:dm,grid:Kd,image:zs,media:zs,brush:Za,calendar:IR,design:Za,settings:or,cog:or,gear:or,clock:mw,location:Hy,star:np,person:Qy,mail:_y,people:el,pin:VC,users:el,plugins:Jd,postAuthor:Qy,comment:Hs,comments:Hs,commentContent:Hs,envelope:_y,store:mc,commerce:mc,cart:mc,products:mc,globe:js,globals:js,shield:tp,starEmpty:np,identity:tp,lock:EC,mapMarker:Hy,key:yC,tool:tl,tools:tl,chartBar:Ja,analytics:Ja,layout:vC,box:CR,archive:kf,bell:Ef,tag:s5,time:mw,category:oy,code:by,file:Ry,wordpress:bm,styles:op,navigation:Wy,payment:Xd,paragraph:Gy,"admin-home":Gi,"admin-page":Qa,"admin-post":sp,"admin-media":zs,"admin-comments":Hs,"admin-appearance":Za,"admin-plugins":Jd,"admin-users":el,"admin-tools":tl,"admin-settings":or,"admin-generic":or,"admin-site":js,"admin-site-alt3":js,"admin-network":js,"admin-customizer":op,"admin-links":Wy,"book-alt":Qd,"chart-bar":Ja,"chart-area":Ja,"chart-line":Ja,"chart-pie":Ja,"editor-code":by,"editor-table":dm,"grid-view":Kd,"list-view":Vy,"media-document":Ry,"media-archive":kf,"shield-alt":tp,"wordpress-alt":bm,groups:el,networking:js,"products-alt":mc,money:Xd,"money-alt":Xd,art:Za,category_icon:oy};function l$(e){let t=e.trim();if(t){if(Object.hasOwn(ev,t))return ev[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(ev,n))return ev[n]}}}var Qle={dashboard:Gi,settings:or,"settings-general":or,"settings-users":el,"settings-reading":Gy,"settings-discussion":Hs,"settings-plugins":Jd,"settings-tools":tl,"settings-deployments":kf,"settings-experiments":tl,page:Qa,post:sp,plugins:Jd,attachment:zs,media:zs,comment:Hs,comments:Hs,globals:js,tools:tl,users:el,"users-identity":tp,classic:bm,finance:Xd};function c$(e){for(let[t,n]of Object.entries(Qle))e(t,{icon:n})}var Qi=l(E(),1);function d$(e){return(0,p$.isValidElement)(e)&&(e.type===f$.SVG||e.type==="svg")}function b2(e){if(d$(e))return(0,Qi.jsx)(pt,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,Qi.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=l$(e);if(d$(t))return(0,Qi.jsx)(pt,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,Qi.jsx)(tv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function nv(){return(0,Qi.jsx)(pt,{icon:(0,u$.isRTL)()?HR:zR})}function dl({icon:e,badge:t,trailing:n,children:o}){return(0,Qi.jsxs)(mo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[b2(e),(0,Qi.jsx)(tv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,Qi.jsx)(h2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var yp=l(E(),1);function Fm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,yp.jsx)(dl,{icon:t,badge:o,children:n});return s?(0,yp.jsxs)(m$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:X("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,yp.jsx)(pt,{icon:vR,size:20})]}):(0,yp.jsx)(Qw,{to:r,className:X("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var g$=l(ot(),1);var ov=l(E(),1);function x2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,ov.jsx)(g$.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,ov.jsx)(dl,{icon:n,badge:r,trailing:(0,ov.jsx)(nv,{}),children:o})})}Me();var h$=l(D(),1);Gt();var wp=l(ot(),1);Ge();var b$=l(tr(),1),x$=l(Ee(),1);go();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var Xs=l(E(),1),ece=.2;function y2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,x$.useSelect)(p=>p(Le).getMenuItems(),[]),d=(0,h$.useMemo)(()=>a.filter(p=>p.parent===t),[a,t]),c=(0,b$.useReducedMotion)();return(0,Xs.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,Xs.jsx)(wp.__experimentalItem,{className:X("spacepress-admin-sidebar-navigation-item",e),onClick:p=>{p.preventDefault(),p.stopPropagation(),s()},onMouseDown:p=>p.preventDefault(),children:(0,Xs.jsx)(dl,{icon:n,badge:r,trailing:(0,Xs.jsx)(pt,{icon:DR,className:X("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,Xs.jsx)(wp.__unstableAnimatePresence,{initial:!1,children:i&&(0,Xs.jsx)(wp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:ece,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((p,f)=>(0,Xs.jsx)(Fm,{to:p.to,badge:p.badge,icon:p.icon,children:p.label},f))})})]})}var rv=l(E(),1);function w2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,rv.jsx)(Qw,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,rv.jsx)(dl,{icon:n,badge:r,trailing:(0,rv.jsx)(nv,{}),children:o})})}Gt();cl();var vp=l(ot(),1),iv=l(Te(),1);Ge();var w$=l(tr(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var pl=l(E(),1);import{useNavigate as tce}from"@wordpress/route";var nce=.3,y$=e=>({x:e==="forward"?100:-100,opacity:0}),oce={initial:y$,animate:{x:0,opacity:1},exit:y$};function v2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,iv.isRTL)()?Nf:pc,c=(0,w$.useReducedMotion)(),p=tce(),f=async m=>{m.preventDefault(),await p({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,pl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,pl.jsx)(vp.__unstableAnimatePresence,{initial:!1,children:(0,pl.jsxs)(vp.__unstableMotion.div,{custom:o,variants:oce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:nce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,pl.jsxs)(mo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,pl.jsx)(st,{icon:d,onClick:f,label:(0,iv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,pl.jsx)(vp.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Gt();cl();var v$=l(ot(),1);Ge();var jm=l(Te(),1),_$=l(Ne(),1),S$=l(Ee(),1),k$=l(yt(),1);go();import{Link as rce}from"@wordpress/route";import{unlock as ice}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var kn=l(E(),1),{Menu:Tc}=ice(v$.privateApis);function sce(){let{currentUser:e,logoutUrl:t}=(0,S$.useSelect)(i=>{let{getCurrentUser:s}=i(k$.store),{getDashboardContext:a}=i(Le);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,_$.useState)();return(0,kn.jsx)(Ec.Provider,{delay:0,children:(0,kn.jsxs)(Ec.Root,{children:[(0,kn.jsxs)(Tc,{onOpenChange:()=>{},children:[(0,kn.jsx)(Tc.TriggerButton,{render:(0,kn.jsx)(Ec.Trigger,{"aria-label":(0,jm.__)("Account","spacepress-admin"),render:(0,kn.jsx)(Qn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,kn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,kn.jsx)(pt,{size:22,icon:XR})})}),(0,kn.jsxs)(Tc.Popover,{children:[(0,kn.jsx)(Tc.Item,{render:(0,kn.jsx)(rce,{to:"/profile"}),children:(0,kn.jsx)(Tc.ItemLabel,{children:(0,jm.__)("Profile","spacepress-admin")})}),(0,kn.jsx)(Tc.Item,{render:(0,kn.jsx)("a",{href:t}),children:(0,kn.jsx)(Tc.ItemLabel,{children:(0,jm.__)("Log out","spacepress-admin")})})]})]}),(0,kn.jsx)(Ec.Popup,{children:(0,jm.__)("Account","spacepress-admin")})]})})}var R$=sce;Me();Gt();var lv=l(Ee(),1),ml=l(Te(),1),X$=l(yt(),1),Z$=l(sv(),1);Ge();var Rp=l(T$(),1),J$=l(Fw(),1),O2=l(l0(),1);Um();import{SiteIconLink as yce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var es=l(E(),1),wce={displayShortcut:Rp.displayShortcut.primary("k"),ariaKeyShortcut:Rp.rawShortcut.primary("k"),label:Rp.shortcutAriaLabel.primary("k")};function vce(){let{homeUrl:e,siteTitle:t}=(0,lv.useSelect)(a=>{let{getEntityRecord:d}=a(X$.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,O2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,lv.useDispatch)(J$.store),o=(0,ml.__)("Open command palette","spacepress-admin"),r=fl(),i,s;return r?r==="/"?(i={href:M2(e,r),"aria-label":(0,ml.__)("Back to site","spacepress-admin")},s=(0,ml.__)("\u2190 Back to site","spacepress-admin")):(i={href:M2(e,r),"aria-label":(0,ml.sprintf)((0,ml.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,O2.filterURLForDisplay)(e):"/"),(0,es.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,es.jsx)(yce,{to:"/","aria-label":(0,ml.__)("Go to the Dashboard","spacepress-admin")}),(0,es.jsx)(wm,{...i,className:X("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,es.jsxs)("span",{children:[(0,es.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,Z$.decodeEntities)(t)}),(0,es.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,es.jsx)(Vr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,es.jsx)(st,{variant:"minimal",tone:"neutral",icon:fc,onClick:()=>n(),size:"compact",label:o,shortcut:wce})})]})}var Q$=vce;var Wm=l(D(),1),nG=l(Ee(),1);go();import{useMatches as Sce}from"@spacepress-admin/admin-toolkit";var eG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},_ce=(e,t,n)=>{if(!n||n===e)return!1;let o=eG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},cv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=eG(e),r=null,i=0;for(let s of t)s.to&&_ce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Cp=(e,t)=>e?t.find(n=>n.id===e):void 0,L2=(e,t)=>{let n=Cp(Cp(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:L2(n.id,t)},tG=(e,t)=>{let n=Cp(Cp(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},D2=(e,t)=>{let n=Cp(e,t);if(n)return n.parent_type==="submenu"?n.id:D2(Cp(n.parent,t)?.id,t)};var kce=(e,t)=>{if(e)return e.parent_type==="drilldown"?L2(e.id,t):D2(e.id,t)},V2=(e,t)=>{let n=cv(e,t);return[kce(n,t),tG(n?.id,t)]};function oG(){let e=Sce(),t=(0,nG.useSelect)(a=>a(Le).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Wm.useState)(()=>V2(n,t)[0]),[i,s]=(0,Wm.useState)(()=>V2(n,t)[1]);return(0,Wm.useEffect)(()=>{let[a,d]=V2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Gt();var iG=l(ot(),1);Ge();var gl=l(Te(),1);import{Link as Rce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var ci=l(E(),1),Cce={info:bC,warning:MR,star:o5,bell:Ef},rG={primary:"solid",secondary:"outline",link:"minimal"},Ece={info:(0,gl.__)("Information","spacepress-admin"),warning:(0,gl.__)("Warning","spacepress-admin"),urgent:(0,gl.__)("Urgent","spacepress-admin"),error:(0,gl.__)("Error","spacepress-admin")},Tce={info:"info",warning:"warning",urgent:"error",error:"error"};function sG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Cce[e.icon]:void 0,n=e.action?.style&&rG[e.action.style]?rG[e.action.style]:"outline";return(0,ci.jsx)(iG.Notice,{status:Tce[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,ci.jsxs)(Vr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,ci.jsx)(pt,{icon:t,size:24,"aria-label":(0,gl.sprintf)((0,gl.__)("%s notification","spacepress-admin"),Ece[e.severity]||e.severity)}),(0,ci.jsxs)(Vr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,ci.jsxs)(Vr,{direction:"column",children:[(0,ci.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,ci.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,ci.jsx)(Qn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,ci.jsx)(Rce,{to:e.action.url}),children:e.action.text})]})]})})}var aG=l(D(),1);cl();var dv=l(Te(),1),pv=l(ot(),1),Ic=l(E(),1);import{Page as Pce}from"@spacepress-admin/admin-toolkit";var Qs=class extends aG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Ic.jsx)(Pce,{title:(0,dv.__)("Something went wrong","spacepress-admin"),children:(0,Ic.jsxs)(mo,{direction:"column",gap:4,align:"flex-start",children:[(0,Ic.jsx)("div",{style:{width:"100%"},children:(0,Ic.jsx)(pv.Notice,{status:"error",isDismissible:!1,children:(0,dv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Ic.jsx)(pv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,dv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var uv=l(D(),1);Gt();var lG=l(Ee(),1),fv=l(Te(),1),cG=l(ot(),1);go();var dn=l(E(),1);import{Link as Ice,useNavigate as Nce}from"@wordpress/route";import{unlock as Mce}from"@spacepress-admin/admin-toolkit";var{Menu:jr}=Mce(cG.privateApis);function dG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function pG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!dG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Ace(e){if(!(e.callback||!e.to))return dG(e)?(0,dn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,dn.jsx)(Ice,{to:e.to})}function Oce(e,t){return(0,dn.jsx)(jr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:pG(e,t),children:e.label?(0,dn.jsx)(jr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function Lce(e,t){return(0,dn.jsxs)(uv.default.Fragment,{children:[(0,dn.jsx)(jr.Separator,{}),(0,dn.jsxs)(jr.Group,{children:[e.label&&(0,dn.jsx)(jr.GroupLabel,{children:e.label}),B2(e.children,t)]})]},`group-${e.id}`)}function Dce(e,t){return(0,dn.jsxs)(jr,{children:[(0,dn.jsx)(jr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,dn.jsx)(jr.ItemLabel,{children:e.label})}),(0,dn.jsx)(jr.Popover,{children:B2(e.children,t)})]},`submenu-${e.id}`)}function B2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?Lce({...n,children:o},t):Dce({...n,children:o},t):Oce(n,t)})}function Vce({icon:e,item:t}){let[n,o]=(0,uv.useState)(!1),r=pG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,dn.jsx)(st,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,fv.sprintf)((0,fv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Ace(t)})}function Bce({parent:e,icon:t,label:n}){let o=(0,lG.useSelect)(s=>s(Le).getMetaMenuItems(e),[e]),r=o.length,i=Nce();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,dn.jsx)(Vce,{icon:t,item:o[0]}):(0,dn.jsxs)(jr,{children:[(0,dn.jsx)(jr.TriggerButton,{render:(0,dn.jsx)(st,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,dn.jsx)(jr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:B2(o,i)})]})}var uG=Bce;var Jt=l(E(),1),fG=["home","content","commerce","data","site","extensions"],mG={content:(0,hl.__)("Content","spacepress-admin"),commerce:(0,hl.__)("Commerce","spacepress-admin"),data:(0,hl.__)("Data","spacepress-admin"),site:(0,hl.__)("Manage","spacepress-admin"),extensions:(0,hl.__)("Extensions","spacepress-admin"),system:(0,hl.__)("System","spacepress-admin")};function Hce(e,t){return t||(e in mG?mG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Fce(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Hce(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!fG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...fG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function jce(){let e=(0,H2.useSelect)(b=>b(Le).getCurrentNudge(),[]),[t,n]=(0,Nc.useState)(),[o,r,i,s]=oG(),a=(0,H2.useSelect)(b=>b(Le).getMenuItems(),[]),d=(0,Nc.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",p=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Nc.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Nc.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,Jt.jsx)(y2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,Jt.jsx)(x2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:p,children:b.label},b.id):b.parent_type==="submenu"?(0,Jt.jsx)(w2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:p,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,Jt.jsx)(Fm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),w=(0,Nc.useMemo)(()=>d?null:Fce(m),[d,m]);return(0,Jt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,Jt.jsx)(Q$,{}),(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,Jt.jsx)(v2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:p,content:w?(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:w.map(b=>(0,Jt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,Jt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,Jt.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,Jt.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,Jt.jsx)(Qs,{children:(0,Jt.jsx)(sG,{nudge:e})}),(0,Jt.jsx)(mo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,Jt.jsxs)(mo,{direction:"row",align:"center",justify:"space-between",children:[(0,Jt.jsx)(R$,{}),(0,Jt.jsx)(mo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,Jt.jsx)(uG,{parent:"wp-logo",icon:Wf,label:(0,hl.__)("Help","spacepress-admin")})})]})})]})}var F2=jce;var Ac=l(Fw(),1),Oc=l(Ne(),1),Tp=l(Te(),1);mv();var gv=l(Ee(),1);import{useNavigate as Uce}from"@wordpress/route";go();function Wce(){let e=Uce(),t=(0,gv.useSelect)(o=>o(Le).getMenuItems(),[]);return{commands:(0,Oc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Tp._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Tp.sprintf)((0,Tp.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:b2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,p=c?c.to:a.to;/^https?:\/\//i.test(p)||p.startsWith("//")?window.location.assign(p):e({to:p}),d()}}))},[t,e])}}function bG(){return(0,Ac.useCommandLoader)({name:"spacepress-admin/navigate",hook:Wce}),null}function xG(){let e=(0,gv.useRegistry)(),t=Ep(),n=(0,Oc.useRef)(!1);(0,Oc.useLayoutEffect)(()=>hG(()=>{n.current=!0,e.dispatch(Ac.store).open()}),[e]),(0,Oc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Ac.store).isOpen()?n.current||(e.dispatch(Ac.store).close(),Mc("palette")):n.current=!1},Ac.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var hv=l(Ee(),1),yG="core",U2=!1;async function W2(){if(!U2){U2=!0;try{await(0,hv.resolveSelect)(yG).getPostTypes({per_page:-1})}catch{U2=!1}}}function $ce(){try{let t=(0,hv.select)(yG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Gce=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function qce(e,t){let n=t.filter(o=>o.slug!=="product");return Gce.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Yce(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Kce(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Yce(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function $2(e,t){try{let n=$ce(),o=e.flatMap(i=>qce(i.path,n));return{menuItems:Kce(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}go();var G2=l(Ne(),1);Js();var wG=l(Ee(),1),vG=l(yt(),1);import{useEntityValidity as Xce}from"@spacepress-admin/admin-toolkit";function bv(){let{isEntityValid:e,documentChanges:t}=Xce(),n=(0,wG.useSelect)(i=>i(vG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function q2(){let{isDirty:e}=bv();return(0,G2.useEffect)(()=>{F$(e)},[e]),(0,G2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Pp=l(D(),1);import{unlock as Zce}from"@spacepress-admin/admin-toolkit";import{privateApis as Jce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var Y2=l(E(),1),{useRouterState:Qce}=Zce(Jce),ede=150;function K2(){let{isLoading:e,isTransitioning:t}=Qce({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Pp.useState)(0),[r,i]=(0,Pp.useState)(!1);return(0,Pp.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},ede);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Pp.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,Y2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,Y2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}Js();Gt();cl();var tT=l(yt(),1),Lc=l(Ee(),1),MG=l(Ra(),1),zr=l(Te(),1);Ge();var AG=l(fo(),1),os=l(D(),1);import{errorMessage as rde,getNoticeFromSettledResults as ide,saveDirtyEntitiesSettled as sde,useBlocker as ade,useRouter as lde}from"@spacepress-admin/admin-toolkit";ns();var Ur=l(E(),1),cde={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function nT(){let e=lde(),t=(0,Lc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=bv(),{clearEntityRecordEdits:s}=(0,Lc.useDispatch)(tT.store),{createErrorNotice:a}=(0,Lc.useDispatch)(AG.store),d=(0,Lc.useSelect)(T=>i.some(I=>T(tT.store).isSavingEntityRecord(I.kind,I.name,I.key)),[i]),[c,p]=(0,os.useState)(!1),f=(0,os.useRef)(!1),m=(0,os.useRef)(!1),g=(0,os.useRef)(i),h=(0,os.useRef)(o);h.current=o;let w=(0,os.useRef)(!1);w.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=ade({shouldBlockFn:({current:T,next:I})=>h.current&&T.pathname!==I.pathname&&!(w.current&&CG(T.pathname,I.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,os.useEffect)(()=>e.subscribe("onResolved",({toLocation:T})=>{if(RG(T.pathname)||TG(),!!m.current){for(let I of g.current)I.key!==void 0&&s(I.kind,I.name,I.key);m.current=!1,g.current=[]}}),[s,e]);let y=n?(0,zr.__)("Save changes before leaving?","spacepress-admin"):(0,zr.__)("Fix errors before leaving?","spacepress-admin"),S=n?(0,zr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,zr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),_=(0,zr.__)("Discard changes","spacepress-admin"),R=n?eT()?(0,zr.__)("Save Version","spacepress-admin"):(0,zr.__)("Save changes","spacepress-admin"):(0,zr.__)("Continue editing","spacepress-admin"),k=T=>void a(T,{...cde,icon:(0,Ur.jsx)(pt,{icon:iC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,Ur.jsx)(qs.Root,{open:!0,title:y,onOpenChange:T=>{T||C()},children:(0,Ur.jsxs)(qs.Popup,{children:[(0,Ur.jsxs)(qs.Header,{children:[(0,Ur.jsx)(qs.Heading,{}),(0,Ur.jsx)(qs.CloseIcon,{})]}),(0,Ur.jsx)("p",{children:S}),(0,Ur.jsxs)(qs.Footer,{children:[(0,Ur.jsx)(Qn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,MG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:_}),(0,Ur.jsx)(Qn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,zr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,p(!0),m.current=!1,g.current=[];try{let T=eT();if(T){await T()&&x.proceed();return}let I=await sde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&I.push(...await Promise.allSettled([r.save()])),I.every(v=>v.status==="fulfilled")){x.proceed();return}let A=ide({results:I,messages:{error:(0,zr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});A.kind==="error"&&k(A.message)}catch(T){k(rde(T,(0,zr.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,p(!1)}}},children:R})]})]})}):null}var Je=l(E(),1),Hfe=(0,en.lazy)(()=>import("@spacepress-admin/ai-agent")),Ffe=(0,en.lazy)(()=>Promise.resolve().then(()=>(vJ(),wJ))),{Outlet:zP,useLoaderData:CJ}=Ofe(Bfe),jfe=.2,du=(0,en.createContext)("");function zfe(e){let t=(0,en.useRef)(!1),n=UP({select:m=>m.location.pathname}),o=CJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=Dfe(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,_i.useSelect)(m=>({labels:!a&&i?m(SJ.store).getPostType(i)?.labels:void 0,menuItems:m(Le).getMenuItems()}),[a,i]),{fullTitle:p,leafTitle:f}=(0,en.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=cv(n,c);if(m){let w=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:_J(m,w,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(w=>w.id===g.parent)?.label:void 0;return{fullTitle:_J(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,en.useLayoutEffect)(()=>{p&&(document.title=p)},[p]),(0,en.useEffect)(()=>{f&&H$(f)},[f]),(0,en.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&Vfe(f,"assertive")},[f])}function Ufe(){let e=(0,_i.useSelect)(b=>b(Le).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=Mfe(),n=(0,o0.useViewportMatch)("medium","<"),[o,r]=(0,en.useState)(!1),i=(0,_s.__unstableUseNavigateRegions)(),s=(0,o0.useReducedMotion)(),a=UP({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=UP({select:b=>b.location.pathname});zfe(a),bG(),xG();let{createErrorNotice:c}=(0,_i.useDispatch)(r0.store);function p(b){c((0,cu.sprintf)((0,cu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=CJ({from:a})??{};(0,en.useEffect)(()=>{r(!1)},[d,n]);let m=li(),g=f?.isPreview&&n&&!m;(0,en.useEffect)(()=>{B$(d)},[d]),(0,en.useEffect)(()=>{if(!e)return;let b=!0,x;return W2(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(x=y,(0,_i.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>$2((0,_i.select)(Le).getRoutes(),(0,_i.select)(Le).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,_i.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Je.jsx)(st,{variant:"minimal",tone:"neutral",icon:PC,onClick:()=>r(!0),label:(0,cu.__)("Open sidebar","spacepress-admin"),size:"compact"}),w={type:"tween",duration:s?0:jfe,ease:"easeOut"};return(0,Je.jsx)(_s.SlotFillProvider,{children:(0,Je.jsxs)(Lfe,{children:[(0,Je.jsxs)(n0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Je.jsx)(K2,{}),(0,Je.jsxs)(n0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Je.jsx)(Afe.SidebarToggleFill,{children:h}),(0,Je.jsx)(q2,{}),(0,Je.jsx)(nT,{}),(0,Je.jsx)(kJ.CommandMenu,{}),(0,Je.jsx)(r0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Je.jsx)("div",{...i,ref:i.ref,className:X("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Je.jsx)(_s.__unstableAnimatePresence,{children:n&&o&&(0,Je.jsx)(_s.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:w,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Je.jsx)(_s.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Je.jsx)(_s.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:w,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Je.jsx)(F2,{})})}),!n&&!m&&(0,Je.jsx)(Nfe,{ariaLabel:(0,cu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Je.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Je.jsx)(F2,{})})}),(0,Je.jsx)(du.Provider,{value:"base",children:(0,Je.jsx)(zP,{})}),(0,Je.jsx)(du.Provider,{value:"stage",children:(0,Je.jsx)(zP,{})}),(0,Je.jsx)(du.Provider,{value:"inspector",children:(0,Je.jsx)(zP,{})}),f&&(0,Je.jsx)(n0.ThemeProvider,{color:t.app,children:(0,Je.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Je.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Je.jsx)("div",{className:X("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Je.jsx)(Qs,{children:(0,Je.jsx)(en.Suspense,{fallback:null,children:(0,Je.jsx)(Ffe,{currentRouteId:a})})})})]})})]})})]})]}),(0,Je.jsx)(RJ.PluginArea,{onError:p}),e&&(0,Je.jsx)(Qs,{children:(0,Je.jsx)(en.Suspense,{fallback:null,children:(0,Je.jsx)(Hfe,{})})})]})})}var WP=Ufe;DP();jP();function EJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Sp();Js();Um();var hr=l(E(),1),{createRootRoute:Yfe,createRoute:TJ,createRouter:Kfe,createLazyRoute:Xfe,createBrowserHistory:AJ,useLoaderData:Zfe,parseHref:OJ}=qfe(Wfe),pu=e=>import(e);function YP({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Gfe();return(0,hr.jsx)(NJ.ThemeProvider,{color:n.app,children:(0,hr.jsx)("div",{className:X("spacepress-admin-layout__surface",t),children:(0,hr.jsx)(Qs,{children:e})})})}function Jfe(){let e=(0,KP.useContext)(du);if(!e)return(0,hr.jsx)(WP,{});if(e==="stage")return(0,hr.jsx)(YP,{wrapperClassname:"is-stage",children:(0,hr.jsx)($fe,{children:(0,hr.jsx)(jg,{children:(0,hr.jsx)("h1",{children:(0,MJ.__)("Route not found","spacepress-admin")})})})})}var $P=Yfe({component:WP,loader:async()=>{await Promise.all([(0,GP.resolveSelect)(qP.store).getEntityRecord("root","__unstableBase"),(0,GP.resolveSelect)(qP.store).getCurrentUser()])}});function PJ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=zg(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function Qfe(e,t){return function(){let{inspector:o}=Zfe({from:e})??{};switch((0,KP.useContext)(du)){case"inspector":return t.inspector&&o?(0,hr.jsx)(YP,{wrapperClassname:"is-inspector",children:(0,hr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,hr.jsx)(YP,{wrapperClassname:"is-stage",children:(0,hr.jsx)(t.stage,{})}):null}return null}}var IJ=({search:e})=>({search:e});function eme(e,t,n){return n?e.lazy(()=>pu(n).then(o=>Xfe(t)({component:Qfe(t,o)}))):e}var tme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?TJ({getParentRoute:()=>$P,loaderDeps:IJ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await pu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await pu(o);if(s)return PJ({...n,...s})(i)}}):TJ({getParentRoute:()=>$P,loaderDeps:IJ,path:n.path,loader:PJ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return eme(r,n.path,n.content_module)});return $P.addChildren(t)};function LJ(e){let t=fl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),_p(n)}function nme(e){return AJ({parseLocation:()=>{let t=new URL(window.location.href),n=A2(E2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return OJ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of C2())o.set(r,i);return LJ(`${window.location.pathname}?${o}`)}})}function ome(){let e=li();return AJ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=A2(e?E2(t):t);return OJ(n,window.history.state)},createHref:e?V$:LJ})}function rme(e){if(!fl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,av(i),s),e.replace=(r,i,s)=>o(r,av(i),s),e}var DJ=(e=[])=>{let t=tme(e),{mountPath:n}=Pc(),o=EJ(window.location.pathname,n)==="browser"?ome():nme(n),r=rme(o);return Kfe({context:{returnPath:fl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Jfe,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Sp();Js();Um();go();var VJ=l(Ee(),1);go();var HJ=l(E(),1);function BJ(){let t=(0,VJ.useSelect)(r=>r(Le).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,HJ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var uu=l(E(),1),{RouterProvider:ame}=sme(ime);jJ.default.use(cI);function lme(){let e=(0,br.useSelect)(n=>n(Le).getRoutes(),[]),t=(0,i0.useMemo)(()=>DJ(e),[e]);return(0,uu.jsx)(ame,{router:t})}async function cme(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};W$(a),j$(a),K$(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:p}=await pu(c.route_module);return{...c,...p}}return c})),e.forEach((0,br.dispatch)(Le).registerRoute),t.forEach(c=>{(0,br.dispatch)(Le).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,br.dispatch)(Le).registerSiteHubHelpMenuItem(c.id,c)}),c$((0,br.dispatch)(Le).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let p=await pu(c);typeof p.init=="function"&&await p.init()}catch(p){console.error(`Failed to load init module ${c}:`,p)}})),r?.dashboard_widget_types&&(0,br.dispatch)(Le).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,br.dispatch)(Le).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,br.dispatch)(Le).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,FJ.createRoot)(s);return d.render((0,uu.jsxs)(i0.StrictMode,{children:[(0,uu.jsx)(lme,{}),(0,uu.jsx)(BJ,{})]})),()=>{d.unmount();for(let c of e)(0,br.dispatch)(Le).unregisterRoute(c.path);for(let c of t)(0,br.dispatch)(Le).unregisterMenuItem(c.id);for(let c of n)(0,br.dispatch)(Le).unregisterSiteHubHelpMenuItem(c.id)}}var dme=cme;var Ss=l(Ee(),1);go();function pme(e,t){(0,Ss.dispatch)(Le).updateMenuItem(e,t)}function ume(e){(0,Ss.dispatch)(Le).unregisterSiteHubHelpMenuItem(e)}function fme(e){(0,Ss.dispatch)(Le).setNudges(e)}function mme(e){(0,Ss.dispatch)(Le).registerDashboardNotice(e)}function gme(e){(0,Ss.dispatch)(Le).unregisterDashboardNotice(e)}function hme(e,t){(0,Ss.dispatch)(Le).updateDashboardNotice(e,t)}function bme(e){(0,Ss.dispatch)(Le).registerModal(e)}function xme(e){(0,Ss.dispatch)(Le).unregisterModal(e)}function yme(e){(0,Ss.dispatch)(Le).setDashboardContext(e)}go();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Sp();Js();export{$2 as buildSitemapData,dme as init,li as isEmbedded,W2 as preloadSitemapData,mme as registerDashboardNotice,bme as registerModal,yme as setDashboardContext,fme as setNudges,Pc as siteConfig,Le as store,gme as unregisterDashboardNotice,xme as unregisterModal,ume as unregisterSiteHubHelpMenuItem,hme as updateDashboardNotice,pme as updateMenuItem};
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
