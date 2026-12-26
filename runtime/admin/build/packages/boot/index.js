import '__i18n__';
var xQ=Object.create;var w0=Object.defineProperty;var yQ=Object.getOwnPropertyDescriptor;var wQ=Object.getOwnPropertyNames;var vQ=Object.getPrototypeOf,_Q=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var yt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),$t=(e,t)=>{for(var n in t)w0(e,n,{get:t[n],enumerable:!0})},SQ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of wQ(t))!_Q.call(e,r)&&r!==n&&w0(e,r,{get:()=>t[r],enumerable:!(o=yQ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?xQ(vQ(e)):{},SQ(t||!e||!e.__esModule?w0(n,"default",{value:e,enumerable:!0}):n,e));var Rr=yt((Jme,uI)=>{"use strict";uI.exports=window.ReactDOM});var mI=yt(v0=>{"use strict";var fI=Rr();v0.createRoot=fI.createRoot,v0.hydrateRoot=fI.hydrateRoot;var Qme});var lo=yt((tge,gI)=>{"use strict";gI.exports=window.wp.apiFetch});var vt=yt((nge,hI)=>{"use strict";hI.exports=window.wp.coreData});var Te=yt((oge,bI)=>{"use strict";bI.exports=window.wp.data});var _0=yt((rge,xI)=>{"use strict";xI.exports=window.wp.url});function eh(e){return e!=="attachment"&&!e.startsWith("wp_")}var S0=p(()=>{"use strict"});var H=yt((lge,SI)=>{"use strict";SI.exports=window.React});var od=yt((cge,kI)=>{"use strict";kI.exports=window.wp.theme});var Ma=yt((dge,RI)=>{"use strict";RI.exports=window.wp.hooks});function Ds(e){return k0.add(e),()=>{k0.delete(e)}}function EI(e){return R0.add(e),()=>{R0.delete(e)}}function id(e){let t=e.key===Ls?{tab:rd,...Li}:{tab:rd,away:!0,versions:Li.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Ls?e.selection:nh,spacepress:t}})}function kQ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Aa.get(a)?.doc===n)return Aa.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:nh,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(u,f)=>{if(u!=="editorState")return c(u,f);a===Ls&&(d.selection=f?.selection??nh,id(d))},o.on("change",yu),n.on("afterTransaction",({origin:u,changed:f})=>{if(f.size&&d.changes++,u instanceof i.UndoManager&&f.size)for(let m of R0)m(a)}),Aa.set(a,d),id(d),yu(),d}function T0(e){if(e===Ls)return;let t=Yo(Ls);Ls=e,Li={versions:Li.versions};for(let n of[t,Yo(e)])n&&(n.selection=nh,id(n));yu()}function P0(e){Li={...Li,...e};let t=Yo(Ls);t&&id(t)}function I0(){Li={...Li,versions:Date.now()};for(let e of Aa.values())id(e)}function TI(){Li={...Li,notes:Date.now()};let e=Yo(Ls);e&&id(e)}async function PI(){let e=()=>Array.from(Aa.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function II(e){let t=Aa.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function NI(e){let t=Array.from(Yo(Ls)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)C0.set(n,n===rd||e.includes(n)?0:(C0.get(n)??0)+1);yu()}function oh(e){wu.has(e)||(wu.add(e),MI.has(e)||Aa.get(e)?.leave(),yu())}function Oa(e,t){let n=Yo(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(C0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var CI,E0,nh,Aa,k0,R0,Ls,Li,rd,vu,En,Yo,yu,C0,wu,MI,N0,th,Cr=p(()=>{"use strict";CI=l(lo(),1),E0=l(Ma(),1),nh={type:"none"},Aa=new Map,k0=new Set,R0=new Set,Ls=null,Li={},rd=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),vu=()=>!!window.__experimentalEnableRealTimeCollaboration,En=e=>{let t=window._wpCollaborationDisabledPostTypes;return vu()&&!(Array.isArray(t)&&t.includes(e))},Yo=e=>e===null?void 0:Aa.get(e),yu=()=>{for(let e of k0)e()};(0,E0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=kQ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),wu.has(o.key)&&o.leave()}),r}),100);(0,E0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));C0=new Map;wu=new Set,MI=new Set,N0=e=>wu.has(e);th=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");CI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=th(i);s&&MI.add(s)}let o=({room:i})=>!wu.has(th(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:u})=>u)).map(th);if(a!==403||!c.some(Boolean))throw s;for(let u of c)u&&oh(u);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>th(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:u})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:u},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function AI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=AI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function RQ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=AI(e))&&(o&&(o+=" "),o+=t);return o}var Q,Me=p(()=>{"use strict";Q=RQ});var Pe=yt((fge,OI)=>{"use strict";OI.exports=window.wp.i18n});function mt(e,t){let n=DI.useRef(LI);return n.current===LI&&(n.current=e(t)),n}var DI,LI,Gn=p(()=>{"use strict";"use client";DI=l(H(),1),LI={}});function Eo(e,t,n,o){let r=mt(VI).current;return CQ(r,e,t,n,o)&&HI(r,[e,t,n,o]),r.callback}function BI(e){let t=mt(VI).current;return EQ(t,e)&&HI(t,e),t.callback}function VI(){return{callback:null,cleanup:null,refs:[]}}function CQ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function EQ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function HI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Fl=p(()=>{"use strict";Gn()});function sd(e){return TQ>=e}var FI,TQ,rh=p(()=>{"use strict";FI=l(H(),1),TQ=parseInt(FI.version,10)});function M0(e){if(!jI.isValidElement(e))return null;let t=e,n=t.props;return(sd(19)?n?.ref:t.ref)??null}var jI,zI=p(()=>{"use strict";jI=l(H(),1);rh()});function _u(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var A0=p(()=>{"use strict"});function Je(){}var Er,Qe,Gt=p(()=>{"use strict";Er=Object.freeze([]),Qe=Object.freeze({})});function UI(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var WI=p(()=>{"use strict"});function $I(e,t){return typeof e=="function"?e(t):e}var GI=p(()=>{"use strict"});function qI(e,t){return typeof e=="function"?e(t):e}var YI=p(()=>{"use strict"});function Rt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return ih(t);let i=ih(e);return t&&(i=Su(i,t)),n&&(i=Su(i,n)),o&&(i=Su(i,o)),r&&(i=Su(i,r)),i}function XI(e){if(e.length===0)return KI;if(e.length===1)return ih(e[0]);let t=ih(e[0]);for(let n=1;n<e.length;n+=1)t=Su(t,e[n]);return t}function ih(e){return JI(e)?{...e(KI)}:PQ(e)}function Su(e,t){return JI(t)?t(e):IQ(e,t)}function PQ(e){let t={...e};for(let n in t){let o=t[n];ZI(n,o)&&(t[n]=QI(o))}return t}function IQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=_u(e.style,o);break}case"className":{e[n]=O0(e.className,o);break}default:ZI(n,o)?e[n]=NQ(e[n],o):e[n]=o}}return e}function ZI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function JI(e){return typeof e=="function"}function NQ(e,t){return t?e?(...n)=>{let o=n[0];if(e4(o)){let i=o;ku(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:QI(t):e}function QI(e){return e&&((...t)=>{let n=t[0];return e4(n)&&ku(n),e(...t)})}function ku(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function O0(e,t){return t?e?t+" "+e:t:e}function e4(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var KI,t4=p(()=>{"use strict";A0();KI={}});var La=p(()=>{"use strict";t4()});function ve(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=LQ(o));let r=MQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??Qe;return DQ(e,o,r,i)}function MQ(e,t,n){let{className:o,style:r}=e,{state:i=Qe,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,u=c?$I(o,i):void 0,f=c?qI(r,i):void 0,m=c?UI(i,d):Qe,g=c&&a?AQ(a):void 0,h=c?_u(m,g)??{}:Qe;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=BI([h.ref,M0(n),...s]):h.ref=Eo(h.ref,M0(n),s):Eo(null,null)),c?(u!==void 0&&(h.className=O0(h.className,u)),f!==void 0&&(h.style=_u(h.style,f)),h):Qe}function AQ(e){return Array.isArray(e)?XI(e):Rt(void 0,e)}function LQ(e){if(e?.$$typeof!==OQ)return e;let t=Da.Children.toArray(e)[0];return Da.isValidElement(t)?t:e}function DQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=Rt(n,t.props);return r.ref=n.ref,Da.cloneElement(t,r)}return BQ(e,n)}function BQ(e,t){return e==="button"?(0,L0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,L0.createElement)("img",{alt:"",...t,key:t.key}):Da.createElement(e,t)}var Da,L0,OQ,Ye=p(()=>{"use strict";Da=l(H(),1);Fl();zI();A0();Gt();WI();GI();YI();La();L0=l(H(),1);OQ=Symbol.for("react.lazy")});function VQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var HQ,rt,bn=p(()=>{"use strict";HQ=VQ("https://base-ui.com/production-error","Base UI"),rt=HQ});var E=yt((Hge,n4)=>{"use strict";n4.exports=window.ReactJSXRuntime});var FQ,Ru,D0=p(()=>{"use strict";FQ=l(H(),1),Ru={...FQ}});function oe(e){let t=mt(zQ).current;return t.next=e,jQ(t.effect),t.trampoline}function zQ(){let e={next:void 0,callback:UQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function UQ(){}var B0,jQ,pt=p(()=>{"use strict";"use client";D0();Gn();B0=Ru.useInsertionEffect,jQ=B0&&B0!==Ru.useLayoutEffect?B0:e=>e()});var o4,WQ,K,Fe=p(()=>{"use strict";"use client";o4=l(H(),1),WQ=()=>{},K=typeof document<"u"?o4.useLayoutEffect:WQ});function ad(e){r4.useEffect(e,Er)}var r4,sh=p(()=>{"use strict";"use client";r4=l(H(),1);Gt()});function co(){let e=mt(Tr.create).current;return ad(e.disposeEffect),e}var ah,Kge,V0,lh,Tr,Di=p(()=>{"use strict";"use client";Gn();sh();ah=null,Kge=globalThis.requestAnimationFrame,V0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},lh=new V0,Tr=class e{static create(){return new e}static request(t){return lh.request(t)}static cancel(t){return lh.cancel(t)}currentId=ah;request(t){this.cancel(),this.currentId=lh.request(()=>{this.currentId=ah,t()})}cancel=()=>{this.currentId!==ah&&(lh.cancel(this.currentId),this.currentId=ah)};disposeEffect=()=>this.cancel}});function si(e){return e==null?e:"current"in e?e.current:e}var H0=p(()=>{"use strict"});function F0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var i4=p(()=>{"use strict"});var ze={};$t(ze,{endingStyle:()=>Cu,startingStyle:()=>jl});var jl,Cu,ch=p(()=>{"use strict";jl="data-starting-style",Cu="data-ending-style"});function $Q(e){if(!dh){let t=[];dh=t,queueMicrotask(()=>{dh=null,j0.flushSync(()=>{for(let n of t)n()})})}dh.push(e)}function ld(e,t=!1,n=!1){let o=co();return oe((r,i=null)=>{o.cancel();let s=si(e);if(s==null)return;let a=s,d=()=>{if(!n){j0.flushSync(r);return}$Q(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(F0(a).map(u=>u.finished.then(Je))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(F0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let u=jl;if(!a.hasAttribute(u)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(u)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var j0,dh,ph=p(()=>{"use strict";"use client";j0=l(Rr(),1);Di();pt();Gt();H0();i4();ch();dh=null});function To(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=oe(i),a=ld(o,n,r);s4.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var s4,Ba=p(()=>{"use strict";"use client";s4=l(H(),1);pt();ph()});var GQ,qQ,Po,sn=p(()=>{"use strict";ch();GQ={[jl]:""},qQ={[Cu]:""},Po={transitionStatus(e){return e==="starting"?GQ:e==="ending"?qQ:null}}});function Bi(e,t=!1,n=!1,o=!1){let[r,i]=z0.useState(e&&t?"idle":void 0),[s,a]=z0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=Tr.request(()=>{i("ending")});return()=>{Tr.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=Tr.request(()=>{i(void 0)});return()=>{Tr.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=Tr.request(()=>{i("idle")});return()=>{Tr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var z0,cd=p(()=>{"use strict";"use client";z0=l(H(),1);Fe();Di()});var dd=p(()=>{"use strict";Gt()});function Ct(){let e=mt(po.create).current;return ad(e.disposeEffect),e}var Eu,po,qn=p(()=>{"use strict";"use client";Gn();sh();Eu=0,po=class e{static create(){return new e}currentId=Eu;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Eu,n()},t)}isStarted(){return this.currentId!==Eu}clear=()=>{this.currentId!==Eu&&(clearTimeout(this.currentId),this.currentId=Eu)};disposeEffect=()=>this.clear}});var a4=p(()=>{"use strict"});var xhe,yhe,l4=p(()=>{"use strict";sn();xhe=ze.startingStyle,yhe=ze.endingStyle});var c4=p(()=>{"use strict";a4();l4()});var Ne=yt((vhe,d4)=>{"use strict";d4.exports=window.wp.element});function W0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ZQ(document)),e.__wpStyleRuntime}function XQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${U0}]`))if(n.getAttribute(U0)===t)return!0;return!1}function p4(e,t,n){if(!e.head)return;let o=W0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(XQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(U0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ZQ(e){let t=W0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)p4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function JQ(e,t){let n=W0();n.styles.set(e,t);for(let o of n.documents.keys())p4(o,e,t)}var U0,Yn,Bs=p(()=>{"use strict";U0="data-wp-hash";typeof process>"u",JQ("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Yn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function G0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eee(document)),e.__wpStyleRuntime}function QQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$0}]`))if(n.getAttribute($0)===t)return!0;return!1}function u4(e,t,n){if(!e.head)return;let o=G0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(QQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function eee(e){let t=G0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)u4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tee(e,t){let n=G0();n.styles.set(e,t);for(let o of n.documents.keys())u4(o,e,t)}var $0,xn,Vi=p(()=>{"use strict";$0="data-wp-hash";typeof process>"u",tee("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');xn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Ul({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=zl.useRef(e!==void 0),[i,s]=zl.useState(()=>t),a=r&&e!==void 0?e:i,d=zl.useCallback(c=>{r||s(c)},[]);return[a,d]}var zl,uh=p(()=>{"use strict";"use client";zl=l(H(),1)});function f4(){return fh.useContext(q0)}var fh,q0,Y0=p(()=>{"use strict";"use client";fh=l(H(),1),q0=fh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function mh(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=oe(r),[,s]=Vs.useState(0),a=mt(oee).current,d=mt(nee).current,c=Vs.useRef(0),u=Vs.useRef(!0),f=Vs.useRef(null),m=Vs.useRef(null),g=oe(()=>{u.current||(u.current=!0,s(_=>_+1))}),h=oe((_,R)=>{d.set(_,R),g()}),y=oe(_=>{d.delete(_),g()}),b=oe(_=>{let R=new Map;return n.current.length=0,o&&(o.current.length=0),_.forEach(C=>{R.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,R});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let R=new MutationObserver(I=>{if(!see(I))return;let P=null;for(let L of _)if(L.isConnected){if(P&&g4(P,L)>0){R.disconnect(),g();return}P=L}});m.current=R;let C=new Set;for(let I=1;I<_.length;I+=1){let P=iee(_[I-1],_[I]);P&&C.add(P)}C.forEach(I=>R.observe(I,{childList:!0}))}let w=oe(()=>{let[_,R]=ree(d),C=b(_),I=f.current,P=!I||I.length!==_.length||_.some((L,k)=>{let N=I[k];return L.index!==N.index||L.element!==N.element||L.registration.index!==N.registration.index||L.registration.metadata!==N.registration.metadata});x(R),f.current=_,u.current=!1,P&&(a.forEach(L=>L(C)),i(C))});K(()=>(!u.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{u.current&&w()}),K(()=>()=>{m.current?.disconnect(),u.current=!0},[]);let S=oe(_=>(a.add(_),()=>{a.delete(_)})),v=Vs.useMemo(()=>({register:h,unregister:y,subscribeMapChange:S,nextIndexRef:c}),[h,y,S,c]);return(0,m4.jsx)(q0.Provider,{value:v,children:t})}function nee(){return new Map}function oee(){return new Set}function ree(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>g4(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function iee(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function see(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function g4(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Vs,m4,K0=p(()=>{"use strict";"use client";Vs=l(H(),1);Gn();pt();Fe();Y0();m4=l(E(),1)});function hh(){let[,e]=gh.useState({});return gh.useCallback(()=>{e({})},[])}var gh,X0=p(()=>{"use strict";"use client";gh=l(H(),1)});function aee(e,t="mui"){let n=bh.useRef(void 0),o=hh(),r=e??n.current;return bh.useEffect(()=>{n.current==null&&(h4+=1,n.current=`${t}-${h4}`,e==null&&o())},[e,t,o]),r}function Va(e,t){if(b4!==void 0){let n=b4();return e??(t?`${t}-${n}`:n)}return aee(e,t)}var bh,h4,b4,Tu=p(()=>{"use strict";"use client";bh=l(H(),1);D0();X0();h4=0;b4=Ru.useId});function Mt(e){return Va(e,"base-ui")}var Io=p(()=>{"use strict";"use client";Tu()});function Re(e,t,n,o){let r=!1,i=!1,s=o??Qe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Bt=p(()=>{"use strict";Gt()});var xe={};$t(xe,{cancelOpen:()=>Dee,chipRemovePress:()=>bee,clearPress:()=>hee,closePress:()=>mee,closeWatcher:()=>Tee,decrementPress:()=>wee,disabled:()=>Vee,drag:()=>Mee,escapeKey:()=>Eee,focusOut:()=>Cee,imperativeAction:()=>jee,incrementPress:()=>yee,initial:()=>Fee,inputBlur:()=>See,inputChange:()=>vee,inputClear:()=>_ee,inputPaste:()=>kee,inputPress:()=>Ree,itemPress:()=>fee,keyboard:()=>Iee,linkPress:()=>gee,listNavigation:()=>Pee,missing:()=>Hee,none:()=>lee,outsidePress:()=>uee,pointer:()=>Nee,popupClose:()=>Lee,scrub:()=>Oee,siblingOpen:()=>Bee,swipe:()=>zee,trackPress:()=>xee,triggerFocus:()=>pee,triggerHover:()=>dee,triggerPress:()=>cee,wheel:()=>Aee,windowResize:()=>Uee});var lee,cee,dee,pee,uee,fee,mee,gee,hee,bee,xee,yee,wee,vee,_ee,See,kee,Ree,Cee,Eee,Tee,Pee,Iee,Nee,Mee,Aee,Oee,Lee,Dee,Bee,Vee,Hee,Fee,jee,zee,Uee,x4=p(()=>{"use strict";lee="none",cee="trigger-press",dee="trigger-hover",pee="trigger-focus",uee="outside-press",fee="item-press",mee="close-press",gee="link-press",hee="clear-press",bee="chip-remove-press",xee="track-press",yee="increment-press",wee="decrement-press",vee="input-change",_ee="input-clear",See="input-blur",kee="input-paste",Ree="input-press",Cee="focus-out",Eee="escape-key",Tee="close-watcher",Pee="list-navigation",Iee="keyboard",Nee="pointer",Mee="drag",Aee="wheel",Oee="scrub",Lee="popup-close",Dee="cancel-open",Bee="sibling-open",Vee="disabled",Hee="missing",Fee="initial",jee="imperative-action",zee="swipe",Uee="window-resize"});var Vt=p(()=>{"use strict";x4()});function y4(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=f4(),u=Wl.useRef(-1),[f,m]=Wl.useState(i==null&&t?()=>{if(u.current===-1){let b=c.current;c.current+=1,u.current=b}return u.current}:-1),g=i??f,h=Wl.useRef(null),y=Wl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:y,index:g}}var Wl,w4=p(()=>{"use strict";"use client";Wl=l(H(),1);Fe();Y0()});var Whe,$he,v4=p(()=>{"use strict";sn();Whe=ze.startingStyle,$he=ze.endingStyle});var _4=p(()=>{"use strict"});var S4=p(()=>{"use strict"});function xh(){return typeof window<"u"}function an(e){return yh(e)?(e.nodeName||"").toLowerCase():"#document"}function tt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Fi(e){var t;return(t=(yh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function yh(e){return xh()?e instanceof Node||e instanceof tt(e).Node:!1}function je(e){return xh()?e instanceof Element||e instanceof tt(e).Element:!1}function Ke(e){return xh()?e instanceof HTMLElement||e instanceof tt(e).HTMLElement:!1}function Ko(e){return!xh()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof tt(e).ShadowRoot}function Gl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=yn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function k4(e){return/^(table|td|th)$/.test(an(e))}function Pu(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function wh(e){let t=je(e)?yn(e):e;return $l(t.transform)||$l(t.translate)||$l(t.scale)||$l(t.rotate)||$l(t.perspective)||!vh()&&($l(t.backdropFilter)||$l(t.filter))||qee.test(t.willChange||"")||Yee.test(t.contain||"")}function R4(e){let t=Hi(e);for(;Ke(t)&&!ji(t);){if(wh(t))return t;if(Pu(t))return null;t=Hi(t)}return null}function vh(){return Z0==null&&(Z0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Z0}function ji(e){return/^(html|body|#document)$/.test(an(e))}function yn(e){return tt(e).getComputedStyle(e)}function Iu(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Hi(e){if(an(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Ko(e)&&e.host||Fi(e);return Ko(t)?t.host:t}function C4(e){let t=Hi(e);return ji(t)?(e.ownerDocument||e).body:Ke(t)&&Gl(t)?t:C4(t)}function Ha(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=C4(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=tt(r);if(i){let a=_h(s);return t.concat(s,s.visualViewport||[],Gl(r)?r:[],a&&n?Ha(a):[])}else return t.concat(r,Ha(r,[],n))}function _h(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var qee,Yee,$l,Z0,At=p(()=>{"use strict";qee=/transform|translate|scale|rotate|perspective|filter/,Yee=/paint|layout|strict|content/,$l=e=>!!e&&e!=="none"});function E4(e=!1){let t=Sh.useContext(J0);if(t===void 0&&!e)throw new Error(rt(16));return t}var Sh,J0,Q0=p(()=>{"use strict";"use client";bn();Sh=l(H(),1),J0=Sh.createContext(void 0)});function P4(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:T4.useMemo(()=>{let c={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var T4,I4=p(()=>{"use strict";"use client";T4=l(H(),1)});function Le(e){return e?.ownerDocument||document}var wn=p(()=>{"use strict";At()});function pd(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(tt(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var e_=p(()=>{"use strict";wn()});function Xo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=ud.useRef(null),a=E4(!0),d=i??a!==void 0,{props:c}=P4({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),u=ud.useCallback(()=>{let g=s.current;t_(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);K(u,[u]);let f=ud.useCallback((g={})=>{let{onClick:h,onMouseDown:y,onKeyUp:b,onKeyDown:x,onPointerDown:w,...S}=g;return Rt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||y?.(v)},onKeyDown(v){if(t||(ku(v),x?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,R=v.currentTarget,C=t_(R),I=!r&&Kee(R),P=_&&(r?C:!I),L=v.key==="Enter",k=v.key===" ",N=R.getAttribute("role"),M=N?.startsWith("menuitem")||N==="option"||N==="gridcell";if(_&&d&&k){if(v.defaultPrevented&&M)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),pd(R,v));return}if(!P||r||!k&&!L){_&&I&&k&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),L&&(v.preventBaseUIHandler(),pd(R,v)))},onKeyUp(v){if(!t){if(ku(v),b?.(v),v.target===v.currentTarget&&r&&d&&t_(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),pd(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}w?.(v)}},r?{type:"button"}:{role:"button"},c,S)},[t,c,d,r]),m=oe(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:m}}function t_(e){return Ke(e)&&e.tagName==="BUTTON"}function Kee(e){return Ke(e)&&e.tagName==="A"&&!!e.href}var ud,kh=p(()=>{"use strict";"use client";ud=l(H(),1);At();pt();Fe();La();Q0();I4();e_()});var Nu=p(()=>{"use strict";kh()});function Be(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var zi=p(()=>{"use strict"});function _t(e){let t=mt(Xee,e).current;return t.next=e,K(t.effect),t}function Xee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Fa=p(()=>{"use strict";"use client";Fe();Gn()});var N4=p(()=>{"use strict"});var M4=p(()=>{"use strict"});var A4=p(()=>{"use strict"});var O4=p(()=>{"use strict"});var L4=p(()=>{"use strict"});var gbe,hbe,D4=p(()=>{"use strict";sn();gbe=ze.startingStyle,hbe=ze.endingStyle});var B4=p(()=>{"use strict";M4();A4();S4();O4();L4();N4();D4()});function ote(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var rte,ite,V4,ql,Yl,Rh=p(()=>{"use strict";({userAgent:rte,platform:ite,maxTouchPoints:V4}=ote()),ql=rte.toLowerCase(),Yl=ite.toLowerCase()});var r_={};$t(r_,{android:()=>F4,apple:()=>o_,ios:()=>n_,linux:()=>ate,mac:()=>j4,windows:()=>ste});var n_,H4,F4,j4,ste,ate,o_,i_=p(()=>{"use strict";Rh();n_=/^i(os$|p)/.test(Yl)||Yl==="macintel"&&V4>1,H4="android",F4=Yl===H4||ql.includes(H4),j4=!n_&&Yl.startsWith("mac"),ste=Yl.startsWith("win"),ate=!F4&&/^(linux|chrome os)/.test(Yl),o_=j4||n_});var a_={};$t(a_,{blink:()=>cte,gecko:()=>lte,webkit:()=>s_});var s_,lte,cte,z4=p(()=>{"use strict";Rh();s_=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),lte=!s_&&ql.includes("firefox"),cte=!s_&&ql.includes("chrom")});var l_={};$t(l_,{voiceOver:()=>dte});var dte,U4=p(()=>{"use strict";i_();dte=o_});var c_={};$t(c_,{jsdom:()=>pte});var pte,W4=p(()=>{"use strict";Rh();pte=/jsdom|happydom/.test(ql)});var d_={};$t(d_,{iOS:()=>ute});var ute,$4=p(()=>{"use strict";ute="@supports (-webkit-touch-callout: none)"});var St={};$t(St,{engine:()=>a_,env:()=>c_,mediaQuery:()=>d_,os:()=>r_,screenReader:()=>l_});var G4=p(()=>{"use strict";i_();z4();U4();W4();$4()});var Pr=p(()=>{"use strict";G4()});function Ch(e,t){return Gl(e)?e:t}function X4(e,t,n){return/hidden|clip/.test(e.getComputedStyle(Ch(t,n)).overflowY)}function fte(e){if(typeof document>"u")return!1;let t=Le(e);return tt(t).innerWidth-t.documentElement.clientWidth>0}function mte(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Le(e),o=n.documentElement,r=n.body,i=Ch(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function gte(e){let t=Le(e),n=t.documentElement,o=t.body,r=Ch(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function hte(e){let t=Le(e),n=t.documentElement,o=t.body,r=tt(n),i=0,s=0,a=!1,d=Tr.create();if(St.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,q4={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},K4=n.style.scrollBehavior,Y4={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let w=n.scrollHeight>n.clientHeight,S=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",_=g.overflowX==="scroll"||h.overflowX==="scroll",R=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),I=parseFloat(h.marginTop)+parseFloat(h.marginBottom),P=parseFloat(h.marginLeft)+parseFloat(h.marginRight),L=Ch(n,o);if(a=mte(e),a){n.style.scrollbarGutter=x,L.style.overflowY="hidden",L.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(w||v)&&(n.style.overflowY="scroll"),(S||_)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:I||C?`calc(100dvh - ${I+C}px)`:"100dvh",width:P||R?`calc(100vw - ${P+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function u(){Object.assign(n.style,q4),Object.assign(o.style,Y4),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=K4)}function f(){u(),d.request(c)}c();let m=Be(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&m()}}function Eh(e=!0,t=null){K(()=>{if(e)return bte.acquire(t)},[e,t])}var q4,Y4,K4,p_,bte,u_=p(()=>{"use strict";"use client";At();zi();Pr();wn();Fe();qn();Di();q4={},Y4={},K4="";p_=class{lockCount=0;restore=null;timeoutLock=po.create();timeoutUnlock=po.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Le(t),o=n.documentElement,r=n.body,i=tt(o);if(X4(i,o,r)){let a=new i.MutationObserver(()=>{X4(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=St.os.ios||!fte(t);this.restore=s?gte(t):hte(t)}},bte=new p_});function No(e){e.preventDefault(),e.stopPropagation()}function Z4(e){return"nativeEvent"in e}function Ui(e){return e.pointerType===""&&e.isTrusted?!0:St.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function fd(e){return St.env.jsdom?!1:!St.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(St.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Zo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function J4(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Ir=p(()=>{"use strict";Pr()});function vn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function Se(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Ko(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function ai(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Ko(n)?n.host:null)}return null}function gt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var Q4=p(()=>{"use strict";At()});var Mu,f_,Au,Ou,m_,Th,Ph=p(()=>{"use strict";Mu="data-base-ui-focusable",f_="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Au="ArrowLeft",Ou="ArrowRight",m_="ArrowUp",Th="ArrowDown"});var j={};$t(j,{align:()=>vte,anchorHidden:()=>b_,closed:()=>h_,endingStyle:()=>yte,open:()=>g_,side:()=>wte,startingStyle:()=>xte});var g_,h_,xte,yte,b_,wte,vte,eN=p(()=>{"use strict";ch();g_="data-open",h_="data-closed",xte=jl,yte=Cu,b_="data-anchor-hidden",wte="data-side",vte="data-align"});var We={};$t(We,{popupOpen:()=>Ih,pressed:()=>x_});var Ih,x_,tN=p(()=>{"use strict";Ih="data-popup-open",x_="data-pressed"});var _te,Ste,kte,Rte,Cte,md,nN,li,gd,Ce=p(()=>{"use strict";sn();eN();tN();_te={[Ih]:""},Ste={[Ih]:"",[x_]:""},kte={[g_]:""},Rte={[h_]:""},Cte={[b_]:""},md={open(e){return e?_te:null}},nN={open(e){return e?Ste:null}},li={open(e){return e?kte:Rte},anchorHidden(e){return e?Cte:null}},gd={...li,...Po}});var Fbe,Lu,Nh=p(()=>{"use strict";Ce();Fbe=We.popupOpen,Lu="data-trigger-disabled"});function ja(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Lu);for(let[,o]of t.entries())if(Se(o,n))return!o.hasAttribute(Lu);return!1}function Mh(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function oN(e){return e.matches("html,body")}function Hs(e){return Ke(e)&&e.matches(f_)}function w_(e){return ai(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${f_}`)!=null}function Du(e){return e?e.getAttribute("role")==="combobox"&&Hs(e):!1}function rN(e){if(!e||St.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Kl(e){return e?e.hasAttribute(Mu)?e:e.querySelector(`[${Mu}]`)||e:null}var uo=p(()=>{"use strict";At();Pr();Q4();Ph();Nh()});function Ete(e,t){return t!=null&&!Zo(t)?0:typeof e=="function"?e():e}function ci(e,t,n){let o=Ete(e,n);return typeof o=="number"?o:o?.[t]}function v_(e){return typeof e=="function"?e():e}function Ah(e,t){return t||e==="click"||e==="mousedown"}function iN(e){return e?.includes("mouse")&&e!=="mousedown"}var Bu=p(()=>{"use strict";Ir();uo()});function Tte(e,t){e.current=t.current}function __(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=fo.useRef(n),i=fo.useRef(n),s=fo.useRef(null),a=fo.useRef(null),d=Ct();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ci(r.current,"open"),close:ci(n,"close")}},[n,s,r,i]),(0,sN.jsx)(aN.Provider,{value:fo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function S_(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=fo.useContext(aN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:u,timeout:f}=r,[m,g]=fo.useState(!1),h=fo.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function y(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||y()}),()=>{(h.current||i.current!==b)&&f.clear()}}y()}},[n,o,i,s,a,d,c,f,e]),K(()=>{if(!n)return;let y=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ci(d.current,"close")},b!==null&&b!==o?(g(!0),y?.setIsInstantPhase(!0),y?.onOpenChange(!1,Re(xe.none))):(g(!1),y?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),K(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,Tte(s,d),f.clear()}},[c,i,s,o,d,f]),fo.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:m}),[i,u,s,m])}var fo,sN,aN,lN=p(()=>{"use strict";"use client";fo=l(H(),1);qn();Fe();Bu();Bt();Vt();sN=l(E(),1),aN=fo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new po,currentIdRef:{current:null},currentContextRef:{current:null}})});function Kn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Xl=p(()=>{"use strict"});var cN,hd,Oh,Lh=p(()=>{"use strict";cN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},hd={...cN,position:"fixed",margin:0,top:0,left:0},Oh={...cN,position:"absolute"}});var Dh,dN,bd,k_=p(()=>{"use strict";"use client";Dh=l(H(),1);Fe();Pr();Lh();dN=l(E(),1),bd=Dh.forwardRef(function(t,n){let[o,r]=Dh.useState();return K(()=>{St.screenReader.voiceOver&&St.engine.webkit&&r("button")},[]),(0,dN.jsx)("span",{...t,ref:n,style:hd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Vh(e,t,n){return di(e,za(t,n))}function $i(e,t){return typeof e=="function"?e(t):e}function Vn(e){return e.split("-")[0]}function Jo(e){return e.split("-")[1]}function Hh(e){return e==="x"?"y":"x"}function Fu(e){return e==="y"?"height":"width"}function Mo(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function ju(e){return Hh(Mo(e))}function fN(e,t,n){n===void 0&&(n=!1);let o=Jo(e),r=ju(e),i=Fu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Vu(s)),[s,Vu(s)]}function mN(e){let t=Vu(e);return[Bh(e),t,Bh(t)]}function Bh(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function Mte(e,t,n){switch(e){case"top":case"bottom":return n?t?uN:pN:t?pN:uN;case"left":case"right":return t?Ite:Nte;default:return[]}}function gN(e,t,n,o){let r=Jo(e),i=Mte(Vn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Bh)))),i}function Vu(e){let t=Vn(e);return Pte[t]+e.slice(t.length)}function Ate(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Fh(e){return typeof e!="number"?Ate(e):{top:e,right:e,bottom:e,left:e}}function Fs(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var za,di,Ua,Hu,Wi,Pte,pN,uN,Ite,Nte,js=p(()=>{"use strict";za=Math.min,di=Math.max,Ua=Math.round,Hu=Math.floor,Wi=e=>({x:e,y:e}),Pte={left:"right",right:"left",bottom:"top",top:"bottom"};pN=["left","right"],uN=["right","left"],Ite=["top","bottom"],Nte=["bottom","top"]});function zs(e,t){return t<0||t>=e.length}function Zl(e,t){return Wa(e.current,{disabledIndices:t})}function xd(e,t){return Wa(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function hN(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Wa(e,{startingIndex:t,decrement:o,disabledIndices:s}),u,f=!1;if(!r)u=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?u=-1:(u=o?d:a,f=!0)}else u=c();return{index:zs(e,u)?-1:u,wrapped:f}}function Wa(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Us(e,i,o));return i}function Us(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Jl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function Ote(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Jl(e,t=e?yn(e):null){return!e||!e.isConnected||!t||Ote(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var yd=p(()=>{"use strict";At()});function Dte(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Ko(n)?n.host:null}function C_(e){for(let t of Array.from(e.children))if(an(t)==="summary")return t;return null}function Bte(e,t){let n=C_(t);return!!n&&(e===n||Se(n,e))}function bN(e){let t=e?an(e):"";return e!=null&&e.matches(Lte)&&(t!=="summary"||e.parentElement!=null&&an(e.parentElement)==="details"&&C_(e.parentElement)===e)&&(t!=="details"||C_(e)==null)&&(t!=="input"||e.type!=="hidden")}function xN(e){if(!bN(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=Dte(t)){let n=t!==e,o=an(t)==="slot";if(t.hasAttribute("inert")||n&&an(t)==="details"&&!t.open&&!Bte(e,t)||t.hasAttribute("hidden")||!o&&!Vte(t,n))return!1}return!0}function Vte(e,t){let n=yn(e);return t?n.display!=="none":Jl(e,n)}function yN(e){let t=e.tabIndex;if(t<0){let n=an(e);if(n==="details"||n==="audio"||n==="video"||Ke(e)&&e.isContentEditable)return 0}return t}function R_(e){if(an(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Hte(e,t){let n=R_(e);if(!n)return!0;let o=t.find(r=>{let i=R_(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=R_(r);return i?.name===n.name&&i.form===n.form})===n}function wN(e){if(Ke(e)&&an(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ke(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function vN(e,t){wN(e).forEach(n=>{bN(n)&&t.push(n),vN(n,t)})}function _N(e,t,n){wN(e).forEach(o=>{Ke(o)&&o.matches(t)&&n.push(o),_N(o,t,n)})}function jh(e){return xN(e)&&yN(e)>=0}function E_(e){let t=[];return vN(e,t),t.filter(xN)}function zu(e){let t=E_(e);return t.filter(n=>yN(n)>=0&&Hte(n,t))}function SN(e,t){let n=zu(e),o=n.length;if(o===0)return;let r=vn(Le(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function zh(e){return SN(Le(e).body,1)||e}function Uh(e){return SN(Le(e).body,-1)||e}function Ql(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!Se(n,o)}function kN(e){zu(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function T_(e){let t=[];_N(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var Lte,Wh=p(()=>{"use strict";At();wn();uo();yd();Lte='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Nr(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Nr(e,r.id,n)])}function P_(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var wd=p(()=>{"use strict"});function Gi(e){return`data-base-ui-${e}`}var Uu=p(()=>{"use strict"});function vd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame($h);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Je;let s=requestAnimationFrame(i);return $h=s,()=>{$h===s&&(cancelAnimationFrame(s),$h=0)}}var $h,I_=p(()=>{"use strict";Gt();$h=0});function PN(e){return e?Ko(e)?e.host:PN(e.parentNode):null}function Fte(e,t,n,{mark:o=!0}){let r=CN(t,e),i=o?TN(t,EN(r),new Set(r)):[],s=[],a=[];if(n){let d=CN(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);TN(t,EN(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Wu.get(f)||0)+1;Wu.set(f,h),s.push(f),h===1&&g&&Gh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=($u.get(d)||0)+1;$u.set(d,c),a.push(d),c===1&&d.setAttribute(RN,"")}),N_+=1,()=>{s.forEach(d=>{let c=(Wu.get(d)||0)-1;Wu.set(d,c),c||(Gh.has(d)||d.removeAttribute("aria-hidden"),Gh.delete(d))}),o&&a.forEach(d=>{let c=($u.get(d)||0)-1;$u.set(d,c),c||d.removeAttribute(RN)}),N_-=1,N_||(Wu=new WeakMap,Gh=new WeakSet,$u=new WeakMap)}}function M_(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Le(e[0]).body;return Fte(e,r,n,{mark:o})}var RN,Wu,Gh,$u,N_,CN,EN,TN,IN=p(()=>{"use strict";At();wn();RN="data-base-ui-inert",Wu=new WeakMap,Gh=new WeakSet,$u=new WeakMap,N_=0;CN=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=PN(n);return e.contains(o)?o:null}).filter(n=>n!=null),EN=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},TN=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{an(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var NN,qh,jte,zte,_xe,Sxe,MN,AN,ON,ec=p(()=>{"use strict";NN={style:{transition:"none"}},qh="data-base-ui-click-trigger",jte="data-base-ui-swipe-ignore",zte="data-swipe-ignore",_xe=`[${jte}]`,Sxe=`[${zte}]`,MN={fallbackAxisSide:"none"},AN={fallbackAxisSide:"end"},ON={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Yh(e={}){let{ref:t,container:n,componentProps:o=Qe,elementProps:r}=e,i=Va(),a=O_()?.portalNode,[d,c]=Ht.useState(null),[u,f]=Ht.useState(null),m=oe(b=>{b!==null&&f(b)}),g=Ht.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(yh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=ve("div",o,{ref:[t,m],props:[{id:i,[Ute]:""},r]}),y=d&&h?A_.createPortal(h,d):null;return{node:u,nodeId:Ht.isValidElement(h)?h.props.id:void 0,subtree:y}}var Ht,A_,tc,LN,O_,Ute,Gu,Kh=p(()=>{"use strict";"use client";Ht=l(H(),1),A_=l(Rr(),1);At();zi();Xl();Tu();Fe();pt();Gt();k_();Wh();Bt();Vt();Uu();Ye();ec();tc=l(E(),1),LN=Ht.createContext(null),O_=()=>Ht.useContext(LN),Ute=Gi("portal");Gu=Ht.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:u,nodeId:f,subtree:m}=Yh({container:a,ref:n,componentProps:t,elementProps:c}),g=Ht.useRef(null),h=Ht.useRef(null),y=Ht.useRef(null),b=Ht.useRef(null),[x,w]=Ht.useState(null),S=Ht.useRef(!1),v=x?.modal,_=x?.open,R=!!x&&!x.modal&&x.open&&!!u;Ht.useEffect(()=>{if(!u||v)return;function I(P){u&&P.relatedTarget&&Ql(P)&&(P.type==="focusin"?S.current&&(T_(u),S.current=!1):(kN(u),S.current=!0))}return Kn(Be(u,"focusin",I,!0),Be(u,"focusout",I,!0))},[u,v]),K(()=>{!u||_!==!0||!S.current||(T_(u),S.current=!1)},[_,u]);let C=Ht.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:y,afterInsideRef:b,portalNode:u,setFocusManagerState:w}),[u]);return(0,tc.jsxs)(Ht.Fragment,{children:[m,(0,tc.jsxs)(LN.Provider,{value:C,children:[R&&u&&(0,tc.jsx)(bd,{"data-type":"outside",ref:g,onFocus:I=>{if(Ql(I,u))y.current?.focus();else{let P=x?x.domReference:null;Uh(P)?.focus()}}}),R&&u&&(0,tc.jsx)("span",{role:d,"aria-owns":f,style:ON}),u&&A_.createPortal(s,u),R&&u&&(0,tc.jsx)(bd,{"data-type":"outside",ref:h,onFocus:I=>{if(Ql(I,u))b.current?.focus();else{let P=x?x.domReference:null;zh(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,Re(xe.focusOut,I.nativeEvent))}}})]})]})})});function DN(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var BN=p(()=>{"use strict"});var nc,Wte,$te,Gte,$a,Mr,Ws=p(()=>{"use strict";"use client";nc=l(H(),1),Wte=l(E(),1),$te=nc.createContext(null),Gte=nc.createContext(null),$a=()=>nc.useContext($te)?.id||null,Mr=e=>{let t=nc.useContext(Gte);return e??t}});function qte(e,t){let n=tt(gt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Ui(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function L_(){Ga=Ga.filter(e=>e.deref()?.isConnected)}function HN(e){L_(),e&&an(e)!=="body"&&(Ga.push(new WeakRef(e)),Ga.length>VN&&(Ga=Ga.slice(-VN)))}function FN(){return L_(),Ga[Ga.length-1]?.deref()}function Yte(e){return e?jh(e)?e:zu(e)[0]||e:null}function jN(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=E_(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return jh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Yu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:y}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),w=t.useState("floatingElement"),{events:S,dataRef:v}=t.context,_=oe(()=>v.current.floatingContext?.nodeId),R=r===!1,C=Du(x)&&R,I=_t(r),P=_t(i),L=_t(s),k=_t(u),N=_t(b),M=Mr(h),O=O_(),T=Hn.useRef(!1),A=Hn.useRef(!1),F=Hn.useRef(!1),D=Hn.useRef(null),V=Hn.useRef(""),B=Hn.useRef(""),$=Hn.useRef(null),U=Hn.useRef(null),q=Eo($,g,O?.beforeInsideRef),z=Eo(U,O?.afterInsideRef),W=Ct(),X=Ct(),ee=co(),he=O!=null,te=Kl(w),ye=oe((ie=te)=>ie?zu(ie):[]),ke=oe(()=>y?.().filter(ie=>ie!=null)??[]);Hn.useEffect(()=>{if(o||!d)return;function ie(de){de.key==="Tab"&&Se(te,vn(Le(te)))&&ye().length===0&&!C&&No(de)}let ue=Le(te);return Be(ue,"keydown",ie)},[o,te,d,C,ye]),Hn.useEffect(()=>{if(o||!b)return;let ie=Le(te);function ue(){F.current=!1}function de(fe){let Z=gt(fe),we=ke(),J=Se(w,Z)||Se(x,Z)||Se(O?.portalNode,Z)||we.some(pe=>pe===Z||Se(pe,Z));F.current=!J,B.current=fe.pointerType||"keyboard",ai(Z,`[${qh}]`)&&(A.current=!0,X.start(0,()=>{A.current=!1}))}function Y(){B.current="keyboard"}return Kn(Be(ie,"pointerdown",de,!0),Be(ie,"pointerup",ue,!0),Be(ie,"pointercancel",ue,!0),Be(ie,"keydown",Y,!0),ue)},[o,w,x,te,b,O,X,ke]),Hn.useEffect(()=>{if(o||!c)return;let ie=Le(te);function ue(){A.current=!0,X.start(0,()=>{A.current=!1})}function de(we){let J=gt(we);jh(J)&&(D.current=J)}function Y(we){let J=we.relatedTarget,pe=we.currentTarget,Ae=gt(we);d&&J==null&&Ae!=null&&Se(w,Ae)&&HN(Ae),queueMicrotask(()=>{let Ue=_(),G=t.context.triggerElements,re=ke(),se=J?.hasAttribute(Gi("focus-guard"))&&[$.current,U.current,O?.beforeInsideRef.current,O?.afterInsideRef.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,si(m),si(f)].includes(J),ne=!(Se(x,J)||Se(w,J)||Se(J,w)||Se(O?.portalNode,J)||re.some(ge=>ge===J||Se(ge,J))||G.hasMatchingElement(ge=>Se(ge,J))||se||M&&(Nr(M.nodesRef.current,Ue).find(ge=>Se(ge.context?.elements.floating,J)||Se(ge.context?.elements.domReference,J))||P_(M.nodesRef.current,Ue).find(ge=>[ge.context?.elements.floating,Kl(ge.context?.elements.floating)].includes(J)||ge.context?.elements.domReference===J)));if(pe===x&&te&&jN(te),a&&pe!==x&&!Jl(Ae)&&vn(ie)===ie.body){if(Ke(te)&&(te.focus(),a==="popup")){ee.request(()=>{te.focus()});return}let ge=ye(),Ze=D.current,ft=(Ze&&ge.includes(Ze)?Ze:null)||ge[ge.length-1]||te;Ke(ft)&&ft.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&J&&ne&&!A.current&&(C||J!==FN())&&(T.current=!0,t.setOpen(!1,Re(xe.focusOut,we)))})}function fe(){F.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let Z=Ke(x)?x:null;if(!(!w&&!Z))return Kn(Z&&Be(Z,"focusout",Y),Z&&Be(Z,"pointerdown",ue),w&&Be(w,"focusin",de),w&&Be(w,"focusout",Y),w&&O&&Be(w,"focusout",fe,!0))},[o,x,w,te,d,M,O,t,c,a,ye,C,_,v,W,X,ee,f,m,ke]),Hn.useEffect(()=>{if(o||!w||!b)return;let ie=Array.from(O?.portalNode?.querySelectorAll(`[${Gi("portal")}]`)||[]),de=(M?P_(M.nodesRef.current,_()):[]).find(pe=>Du(pe.context?.elements.domReference||null))?.context?.elements.domReference,fe=[...[w,...ie,$.current,U.current,O?.beforeOutsideRef.current,O?.afterOutsideRef.current,...ke()],de,si(m),si(f),C?x:null].filter(pe=>pe!=null),Z=M_(fe,{ariaHidden:d||C,mark:!1}),we=[w,...ie].filter(pe=>pe!=null),J=M_(we);return()=>{J(),Z()}},[b,o,x,w,d,O,C,M,_,f,m,ke]),K(()=>{if(!b||o||!Ke(te))return;V.current="",B.current="";let ie=Le(te),ue=vn(ie);queueMicrotask(()=>{let de=I.current,Y=typeof de=="function"?de(k.current||""):de;if(Y===void 0||Y===!1||Se(te,ue))return;let Z=null,we=()=>(Z==null&&(Z=ye(te)),Z[0]||te),J;Y===!0||Y===null?J=we():J=si(Y),J=J||we();let pe=Se(te,vn(ie)),Ae=v.current.openEvent,Ue=Ae?.type==="mousedown"&&Ui(Ae);vd(J,{sync:Ue,preventScroll:J===te,shouldFocus(){if(!N.current)return!1;if(pe)return!0;let G=vn(ie);return!(G!==J&&Se(te,G))}})})},[o,b,te,ye,I,k,N,v]);let le=Hn.useRef(null);K(()=>{if(o||!te){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let ie=Le(te),ue=vn(ie),de=k.current==null;HN(ue);function Y(Z){if(Z.open||(V.current=qte(Z.nativeEvent,B.current)),(Z.reason===xe.focusOut&&Z.triggerElement?.hasAttribute(Gi("focus-guard"))||Z.reason===xe.triggerHover&&Z.nativeEvent.type==="mouseleave")&&(T.current=!0),Z.reason===xe.outsidePress)if(Z.nested)T.current=!1;else if(Ui(Z.nativeEvent)||fd(Z.nativeEvent))T.current=!1;else{let we=!1;Le(te).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?T.current=!1:T.current=!0}}S.on("openchange",Y);function fe(Z){let we=P.current,J=typeof we=="function"?we(Z):we;if(J===void 0||J===!1)return null;J===null&&(J=!0);let pe=x?.isConnected?x:null,Ae=ue?.isConnected&&an(ue)!=="body"?ue:null,Ue=de?Ae||pe:pe||Ae;return Ue||(Ue=FN()||null),typeof J=="boolean"?Ue:si(J)||Ue||null}return()=>{S.off("openchange",Y);let Z=vn(ie),we=ke(),J=Se(w,Z)||we.some(re=>re===Z||Se(re,Z))||M&&Nr(M.nodesRef.current,_(),!1).some(re=>Se(re.context?.elements.floating,Z)),pe=P.current,Ae=V.current,Ue=fe(Ae),G={cancelled:!1};le.current=G,queueMicrotask(()=>{le.current===G&&(le.current=null);let re=Yte(Ue),se=L.current??typeof pe!="boolean";if(!G.cancelled&&pe&&!T.current&&Ke(re)&&(!(!se&&re!==Z&&Z!==ie.body)||J)){let ne={preventScroll:!0};Ae==="keyboard"&&(ne.focusVisible=!0),re.focus(ne)}T.current=!1})}},[o,w,te,P,L,k,S,M,x,_,ke]),K(()=>{if(!St.engine.webkit||b||!w)return;let ie=vn(Le(w));!Ke(ie)||!Hs(ie)||Se(w,ie)&&ie.blur()},[b,w]),K(()=>{if(!(o||!O))return O.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{O.setFocusManagerState(null)}},[o,O,d,b,t,c,x]),K(()=>{if(!(o||!te))return jN(te),()=>{queueMicrotask(L_)}},[o,te]);let _e=!o&&(d?!C:!0)&&(he||d);return(0,qu.jsxs)(Hn.Fragment,{children:[_e&&(0,qu.jsx)(bd,{"data-type":"inside",ref:q,onFocus:ie=>{if(d){let ue=ye();vd(ue[ue.length-1])}else O?.portalNode&&(T.current=!1,Ql(ie,O.portalNode)?zh(x)?.focus():si(m??O.beforeOutsideRef)?.focus())}}),n,_e&&(0,qu.jsx)(bd,{"data-type":"inside",ref:z,onFocus:ie=>{d?vd(ye()[0]):O?.portalNode&&(c&&(T.current=!0),Ql(ie,O.portalNode)?Uh(x)?.focus():si(f??O.afterOutsideRef)?.focus())}})]})}var Hn,qu,VN,Ga,zN=p(()=>{"use strict";"use client";Hn=l(H(),1);At();zi();Xl();Fl();Fa();pt();Fe();qn();Pr();Di();wn();k_();uo();Ir();Wh();wd();yd();Bt();Vt();Uu();I_();IN();Kh();Ws();ec();H0();qu=l(E(),1);VN=20,Ga=[]});function Xu(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=xe.triggerPress}=t,c=e.context.dataRef,u=Ku.useRef(void 0),f=co(),m=Ct(),g=Ku.useMemo(()=>{function h(b,x,w,S){let v=Re(d,x,w);b&&S==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function y(b,x,w){let S=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:S&&(typeof s=="function"?s():s)?!w(S.type):!1}return{onPointerDown(b){u.current=Zo(b.pointerType,!0)&&fd(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=u.current,w=b.nativeEvent,S=e.select("open");if(b.button!==0||o==="click"||Zo(x,!0)&&i)return;let v=y(S,b.currentTarget,I=>I==="click"||I==="mousedown"),_=gt(w),R=Hs(_);if(R||x==="virtual"){h(v,w,R?_:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(v,w,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=u.current;if(o==="mousedown"&&x){u.current=void 0;return}if(Zo(x,!0)&&i)return;let w=e.select("open"),S=y(w,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(S,b.nativeEvent,b.currentTarget,x)},onKeyDown(){u.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return Ku.useMemo(()=>n?{reference:g}:Qe,[n,g])}var Ku,UN=p(()=>{"use strict";"use client";Ku=l(H(),1);Di();qn();Gt();uo();Ir();Bt();Vt()});function Kte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:u,x:f,y:m,top:m,right:f+c,bottom:m+u,left:f}}}}function WN(e){return e!=null&&e.clientX!=null}function D_(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Ao.useRef(!1),c=Ao.useRef(null),[u,f]=Ao.useState(),[m,g]=Ao.useState([]),h=oe(S=>{e.set("positionReference",S)}),y=oe((S,v,_)=>{d.current||a.current.openEvent&&!WN(a.current.openEvent)||e.set("positionReference",Kte(_??s,{x:S,y:v,axis:o,dataRef:a,pointerType:u}))}),b=oe(S=>{r?c.current||(y(S.clientX,S.clientY,S.currentTarget),g([])):y(S.clientX,S.clientY,S.currentTarget)}),x=Zo(u)?i:r;Ao.useEffect(()=>{if(!n){h(s);return}if(!x)return;function S(){c.current?.(),c.current=null}let v=tt(i);function _(R){let C=gt(R);Se(i,C)?S():y(R.clientX,R.clientY)}return!a.current.openEvent||WN(a.current.openEvent)?c.current=Be(v,"mousemove",_):h(s),S},[x,n,i,a,s,e,y,h,m]),Ao.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Ao.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Ao.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let w=Ao.useMemo(()=>{function S(v){f(v.pointerType)}return{onPointerDown:S,onPointerEnter:S,onMouseMove:b,onMouseEnter:b}},[b]);return Ao.useMemo(()=>n?{reference:w,trigger:w}:{},[n,w])}var Ao,$N=p(()=>{"use strict";"use client";Ao=l(H(),1);zi();pt();At();uo();Ir()});function Xte(){return!1}function Zte(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function oc(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=Xte,bubbles:a,externalTree:d}=t,c=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Mr(d),h=oe(typeof r=="function"?r:()=>!1),y=typeof r=="function"?h:r,b=y!==!1,x=oe(()=>i),{escapeKey:w,outsidePress:S}=Zte(a),v=Xn.useRef(!1),_=Xn.useRef(!1),R=Xn.useRef(!1),C=Xn.useRef(!1),I=Xn.useRef(!1),P=Xn.useRef(""),L=Xn.useRef(null),k=Ct(),N=Ct(),M=Ct(),O=oe(()=>{N.clear(),f.current.insideReactTree=!1}),T=oe(z=>{let W=f.current.floatingContext?.nodeId;return(g?Nr(g.nodesRef.current,W):[]).some(ee=>ee.context?.open&&!ee.context.dataRef.current[z])}),A=oe(z=>Mh(z,e.select("floatingElement"))||Mh(z,e.select("domReferenceElement"))),F=oe(z=>{s()&&e.setOpen(!1,Re(xe.triggerPress,z.nativeEvent))}),D=oe(z=>{if(!c||!n||!o||z.key!=="Escape")return;let W=Z4(z)?z.nativeEvent:z;if(I.current||W.isComposing||!w&&T("__escapeKeyBubbles"))return;let X=Re(xe.escapeKey,W);e.setOpen(!1,X),X.isCanceled||z.preventDefault(),!w&&!X.isPropagationAllowed&&z.stopPropagation()}),V=oe(()=>{f.current.insideReactTree=!0,N.start(0,O)}),B=oe(z=>{if(!c||!n||z.button!==0)return;let W=gt(z.nativeEvent);Se(e.select("floatingElement"),W)&&(v.current||(v.current=!0,_.current=!1))}),$=oe(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});Xn.useEffect(()=>{function z(W){W.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Xn.useEffect(()=>O,[O]),Xn.useEffect(()=>{if(!c||!n)return c||(C.current=!1,I.current=!1,P.current="",L.current=null),O;f.current.__escapeKeyBubbles=w,f.current.__outsidePressBubbles=S;let z=new po,W=Le(u);function X(){M.clear(),I.current=!0}function ee(){I.current=!0,M.start(St.engine.webkit?5:0,()=>{I.current=!1})}function he(){R.current=!0,z.start(0,()=>{R.current=!1})}function te(){v.current=!1,_.current=!1}function ye(){let G=P.current,re=G==="pen"||!G?"mouse":G,se=x(),ne=typeof se=="function"?se():se;return typeof ne=="string"?ne:ne[re]}function ke(G){let re=ye();return re==="intentional"&&G.type!=="click"||re==="sloppy"&&G.type==="click"}function le(G){let re=f.current.floatingContext?.nodeId,se=g&&Nr(g.nodesRef.current,re).some(ne=>Mh(G,ne.context?.elements.floating));return A(G)||se}function _e(G){if(ke(G)){G.type!=="click"&&!A(G)&&(z.clear(),R.current=!1),O();return}if(f.current.insideReactTree){O();return}let re=gt(G),se=`[${Gi("inert")}]`,ne=je(re)?re.getRootNode():null,ge=Array.from((Ko(ne)?ne:Le(e.select("floatingElement"))).querySelectorAll(se)),Ze=e.context.triggerElements;if(re&&(Ze.hasElement(re)||Ze.hasMatchingElement(et=>Se(et,re))))return;let ft=je(re)?re:null;for(;ft&&!ji(ft);){let et=Hi(ft);if(ji(et)||!je(et))break;ft=et}if(!(ge.length&&je(re)&&!oN(re)&&!Se(re,e.select("floatingElement"))&&ge.every(et=>!Se(ft,et)))){if(Ke(re)&&!("touches"in G)){let et=ji(re),xt=yn(re),dn=/auto|scroll/,Go=et||dn.test(xt.overflowX),ko=et||dn.test(xt.overflowY),pn=Go&&re.clientWidth>0&&re.scrollWidth>re.clientWidth,so=ko&&re.clientHeight>0&&re.scrollHeight>re.clientHeight,dt=xt.direction==="rtl",ao=so&&(dt?G.offsetX<=re.offsetWidth-re.clientWidth:G.offsetX>re.clientWidth),Kt=pn&&G.offsetY>re.clientHeight;if(ao||Kt)return}if(!le(G)){if(ye()==="intentional"){if(G.detail!==0&&!Ui(G)&&!C.current)return;if(R.current){z.clear(),R.current=!1;return}}typeof y=="function"&&!y(G)||T("__outsidePressBubbles")||(e.setOpen(!1,Re(xe.outsidePress,G)),O())}}}function ie(G){ye()!=="sloppy"||G.pointerType==="touch"||!e.select("open")||!n||A(G)||_e(G)}function ue(G){if(ye()!=="sloppy"||!e.select("open")||!n||A(G))return;let re=G.touches[0];re&&(L.current={startTime:Date.now(),startX:re.clientX,startY:re.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},k.start(1e3,()=>{L.current&&(L.current.dismissOnTouchEnd=!1,L.current.dismissOnMouseDown=!1)}))}function de(G,re){let se=gt(G);if(!se)return;let ne=Be(se,G.type,()=>{re(G),ne()})}function Y(G){P.current="touch",de(G,ue)}function fe(G){k.clear(),G.type==="pointerdown"&&(G.button===0&&(C.current=!0),P.current=G.pointerType),!(G.type==="mousedown"&&L.current&&!L.current.dismissOnMouseDown)&&de(G,re=>{re.type==="pointerdown"?ie(re):_e(re)})}function Z(G){if(G.type==="pointercancel"&&(C.current=!1),!v.current)return;let re=_.current;if(te(),ye()==="intentional"){if(G.type==="pointercancel"){re&&he();return}if(!le(G)){if(re){he();return}typeof y=="function"&&!y(G)||(z.clear(),R.current=!0,O())}}}function we(G){if(ye()!=="sloppy"||!L.current||A(G))return;let re=G.touches[0];if(!re)return;let se=Math.abs(re.clientX-L.current.startX),ne=Math.abs(re.clientY-L.current.startY),ge=Math.sqrt(se*se+ne*ne);ge>5&&(L.current.dismissOnTouchEnd=!0),ge>10&&(_e(G),k.clear(),L.current=null)}function J(G){de(G,we)}function pe(G){ye()!=="sloppy"||!L.current||A(G)||(L.current.dismissOnTouchEnd&&_e(G),k.clear(),L.current=null)}function Ae(G){de(G,pe)}let Ue=Kn(o&&Kn(Be(W,"keydown",D),Be(W,"compositionstart",X),Be(W,"compositionend",ee)),b&&Kn(Be(W,"click",fe,!0),Be(W,"pointerdown",fe,!0),Be(W,"pointerup",Z,!0),Be(W,"pointercancel",Z,!0),Be(W,"mousedown",fe,!0),Be(W,"mouseup",Z,!0),Be(W,"touchstart",Y,{capture:!0,passive:!0}),Be(W,"touchmove",J,{capture:!0,passive:!0}),Be(W,"touchend",Ae,{capture:!0,passive:!0})));return()=>{Ue(),z.clear(),te(),R.current=!1}},[f,u,o,b,y,c,n,w,S,D,O,x,T,A,g,e,k,M]);let U=Xn.useMemo(()=>({onKeyDown:D,onPointerDown:F,onClick:F}),[D,F]),q=Xn.useMemo(()=>({onKeyDown:D,onPointerDown:$,onMouseDown:$,onClickCapture:V,onMouseDownCapture(z){V(),B(z)},onPointerDownCapture(z){V(),B(z)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[D,V,B,$]);return Xn.useMemo(()=>n?{reference:U,floating:q,trigger:U}:{},[n,U,q])}var Xn,GN=p(()=>{"use strict";"use client";Xn=l(H(),1);zi();Xl();wn();pt();qn();At();Pr();Ws();Bt();Vt();Uu();uo();Ir();wd()});var qN=p(()=>{"use strict"});var _d,Xh=p(()=>{"use strict";bn();Bt();Vt();_d=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(rt(99,this.componentName,t,this.componentName));n.setOpen(!0,Re(xe.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,Re(xe.imperativeAction))}}});function YN(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),K(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=u,o.context.nested=i,o}var KN=p(()=>{"use strict";"use client";Fe();At()});function Zh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=oe(r),{mounted:d,setMounted:c,transitionStatus:u}=Bi(t,!1,!1,s),f=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=B_.useRef(d),g=B_.useRef(!1),h=hh(),y=()=>{m.current=!1,c(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&y())});let b=oe(()=>{if(m.current){if(t){g.current=!0,h();return}y()}});return To({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:b}}var B_,V_=p(()=>{"use strict";"use client";B_=l(H(),1);pt();Fe();X0();cd();Ba()});function JN(e){return t=>t==="touch"?e.current:!0}function Jh(e,t=!1){let n=Va(),o=$a()!=null,r=mt(()=>e(n,o)).current;return YN({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Qh({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function XN(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function Jte(e,t){let n=H_.useRef(null);return oe(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),XN(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),XN(t))})}function F_(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function j_(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function QN(e,t,n,o={}){let r=n.reason,i=r===xe.triggerHover,s=t&&r===xe.triggerFocus,a=!t&&(r===xe.triggerPress||r===xe.escapeKey),d=j_(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let u=F_(e.state,t,n.trigger,d()),f={...o.extraState,...u};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?ZN.flushSync(c):c()}function eb(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=Jte(e,n),s=oe(d=>{let c=n.select("open"),u=n.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(u==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=oe(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function tb(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=H_.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let m=e.context.triggerElements.getById(u);if(m)o.current=u,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===u?f=u:o.current=null)}}else o.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=Re(xe.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function nb(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=Zh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return mt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function ob(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:Qe,inactiveTriggerProps:Qe,popupProps:Qe})},[e])}function eM(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var H_,ZN,Sd,z_=p(()=>{"use strict";"use client";H_=l(H(),1),ZN=l(Rr(),1);Gt();Tu();pt();Fe();Gn();Ph();Ws();KN();V_();Bt();Vt();Sd={tabIndex:-1,[Mu]:""}});var qi,tM=p(()=>{"use strict";qi=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var nM=p(()=>{"use strict"});function Zu(){return{s:tne,v:void 0,o:null,p:null}}function nne(e){return e instanceof rM?e.deref():e}function one(e,t={}){let n=Zu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,u=!1;function f(){a>=r&&(s=n,n=Zu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,w=h;x<w;x++){let S=arguments[x];if(typeof S=="function"||typeof S=="object"&&S!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let _=v.get(S);_===void 0?(g=Zu(),v.set(S,g)):g=_}else{let v=g.p;v===null&&(g.p=v=new Map);let _=v.get(S);_===void 0?(g=Zu(),v.set(S,g),a++):g=_}}if(g.s===rb)return g.v;if(s!==null){let x=s;for(let w=0,S=h;w<S;w++){let v=arguments[w],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let R=x.o;_=R!==null?R.get(v):void 0}else{let R=x.p;_=R!==null?R.get(v):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===rb){let w=g;return w.s=rb,w.v=x.v,f(),x.v}}let y=g,b=e.apply(null,arguments);if(c++,o){let x=nne(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new rM(b):b}return y.s=rb,y.v=b,i&&f(),b}return m.clearCache=()=>{n=Zu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function rne(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function ine(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function sne(e){let t=Array.isArray(e[0])?e[0]:e;return ine(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function iM(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),rne(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let u={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=one,argsMemoizeOptions:h=[]}=u,y=oM(m),b=oM(h),x=sne(r),w=f(function(){return i++,c.apply(null,arguments)},...y),S=!0,v=g(function(){s++;let{length:R}=x,C=new Array(R);for(let I=0;I<R;I++)C[I]=x[I].apply(null,arguments);return a=w.apply(null,C),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:w,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function ane(e){let t;return{get(n){return t&&e(t.key,n)?t.value:U_},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function lne(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return U_}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:u}=c;for(let f=0;f<u;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function dne(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function W_(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=cne,maxSize:r=1,resultEqualityCheck:i}=n,s=dne(o),a=0,d=r<=1?ane(s):lne(r,s);function c(){let u=d.get(arguments);if(u===U_){if(u=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,a!==0&&a--)}d.put(arguments,u)}return u}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var Qte,ene,rM,tne,rb,U_,oM,cne,$_=p(()=>{"use strict";Qte=class{constructor(e){this.value=e}deref(){return this.value}},ene=()=>typeof WeakRef>"u"?Qte:WeakRef,rM=ene(),tne=0,rb=1;U_=Symbol("NOT_FOUND");oM=e=>Array.isArray(e)?e:[e];cne=(e,t)=>e===t});var sM=p(()=>{"use strict";$_()});var aM,pne,une,Rwe,lM=p(()=>{"use strict";bn();$_();sM();aM={maxSize:1,equalityCheck:Object.is},pne=iM({memoize:W_,memoizeOptions:aM}),une=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...aM,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(rt(2));return(f,m,g,h)=>{let y=f.__cacheKey__;y||(y={id:i},f.__cacheKey__=y,i+=1);let b=r.get(y);if(!b){let x=a,w=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>w[0],s];break}case 2:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],s];break}default:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],()=>w[2],s];break}}n&&(x=[...x,n]),b=pne(...x),b.selectorArgs=w,r.set(y,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},Rwe=une()});var dM=yt(cM=>{"use strict";var kd=H();function fne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mne=typeof Object.is=="function"?Object.is:fne,gne=kd.useState,hne=kd.useEffect,bne=kd.useLayoutEffect,xne=kd.useDebugValue;function yne(e,t){var n=t(),o=gne({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return bne(function(){r.value=n,r.getSnapshot=t,G_(r)&&i({inst:r})},[e,n,t]),hne(function(){return G_(r)&&i({inst:r}),e(function(){G_(r)&&i({inst:r})})},[e]),xne(n),n}function G_(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!mne(e,n)}catch{return!0}}function wne(e,t){return t()}var vne=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?wne:yne;cM.useSyncExternalStore=kd.useSyncExternalStore!==void 0?kd.useSyncExternalStore:vne});var Ju=yt((Twe,pM)=>{"use strict";pM.exports=dM()});var fM=yt(uM=>{"use strict";var ib=H(),_ne=Ju();function Sne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var kne=typeof Object.is=="function"?Object.is:Sne,Rne=_ne.useSyncExternalStore,Cne=ib.useRef,Ene=ib.useEffect,Tne=ib.useMemo,Pne=ib.useDebugValue;uM.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Cne(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Tne(function(){function d(g){if(!c){if(c=!0,u=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,kne(u,g))return h;var y=o(g);return r!==void 0&&r(h,y)?(u=g,h):(u=g,f=y)}var c=!1,u,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=Rne(e,i[0],i[1]);return Ene(function(){s.hasValue=!0,s.value=a},[a]),Pne(a),a}});var gM=yt((Iwe,mM)=>{"use strict";mM.exports=fM()});function bM(){return Y_}function xM(e){q_.push(e)}function Qu(e){let t=(n,o)=>{let r=mt(Ine).current,i;try{Y_=r;for(let s of q_)s.before(r);i=e(n,o);for(let s of q_)s.after(r);r.didInitialize=!0}finally{Y_=void 0}return i};return t.displayName=e.displayName||e.name,t}function sb(e){return hM.forwardRef(Qu(e))}function Ine(){return{didInitialize:!1}}var hM,q_,Y_,Rd=p(()=>{"use strict";hM=l(H(),1);Gn();q_=[]});function ab(e,t,n,o,r){return Mne(e,t,n,o,r)}function Ane(e,t,n,o,r){let i=yM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,K_.useSyncExternalStore)(e.subscribe,i,i)}function One(e,t,n,o,r){let i=bM();if(!i)return Ane(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function Lne(e,t,n,o,r){return(0,wM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var yM,K_,wM,Nne,Mne,lb=p(()=>{"use strict";yM=l(H(),1),K_=l(Ju(),1),wM=l(gM(),1);rh();Rd();Nne=sd(19),Mne=Nne?One:Lne;xM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,K_.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var cb,X_=p(()=>{"use strict";lb();cb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return ab(this,t,n,o,r)}}});var rc,Ar,vM=p(()=>{"use strict";"use client";rc=l(H(),1);X_();lb();pt();Fe();Gt();Ar=class extends cb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){rc.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){rc.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return rc.useDebugValue(t),ab(this,this.selectors[t],n,o,r)}useContextCallback(t,n){rc.useDebugValue(t);let o=oe(n??Je);this.context[t]=o}useStateSetter(t){let n=rc.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var db,Dne,Bne,_M,SM=p(()=>{"use strict";"use client";db=l(H(),1),Dne=l(Rr(),1),Bne=l(Ju(),1),_M=l(E(),1)});var Cd=p(()=>{"use strict";nM();lM();lb();X_();vM();SM()});var $s=p(()=>{"use strict";uo();wd();Ir();yd();Wh()});var Vne,Ed,Z_=p(()=>{"use strict";Cd();BN();$s();Vne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Ed=class extends Ar{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:DN(),nested:o,triggerElements:i},Vne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&J4(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function ub(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Ed({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Qe,inactiveTriggerProps:Qe,popupProps:Qe}}function RM(e,t){return t!==void 0&&pb(e)&&ef(e)===t}function Hne(e,t){return RM(e,t)?!0:t!==void 0&&pb(e)&&ef(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var ef,pb,kM,fb,CM=p(()=>{"use strict";Gt();Z_();ef=e=>e.triggerIdProp??e.activeTriggerId,pb=e=>e.openProp??e.open,kM=e=>(e.popupElement?.id??e.floatingId)||void 0;fb={open:pb,mounted:e=>e.mounted,transitionStatus:e=>pb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:ef,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:kM,isTriggerActive:(e,t)=>t!==void 0&&ef(e)===t,isOpenedByTrigger:(e,t)=>RM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&ef(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Hne(e,t)?kM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function mb(e){let t=J_.useCallback(o=>e===void 0?Je:e.subscribeStore(o),[e]),n=J_.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,EM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var J_,EM,TM=p(()=>{"use strict";"use client";J_=l(H(),1),EM=l(Ju(),1);Gt()});var Or=p(()=>{"use strict";qN();Xh();z_();tM();CM();TM()});function Q_(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Va(),i=$a()!=null,s=mt(()=>new Ed({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new qi,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var PM=p(()=>{"use strict";"use client";At();Tu();Fe();Gn();Or();Ws();Z_()});function tS(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Yi.useRef(!1),a=Yi.useRef(null),d=Yi.useRef(!0),c=Ct();Yi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=tt(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ke(b)&&b===vn(Le(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function y(){d.current=!1}return Kn(Be(m,"blur",g),eS&&Be(m,"keydown",h,!0),eS&&Be(m,"pointerdown",y,!0))},[e,n]),Yi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===xe.triggerPress||m.reason===xe.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let u=Yi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=gt(m.nativeEvent);if(je(h)){if(eS&&!m.relatedTarget){if(!d.current&&!Hs(h))return}else if(!rN(h))return}let y=ja(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&y||!o){e.setOpen(!0,Re(xe.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,Re(xe.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,y=je(g)&&g.hasAttribute(Gi("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=vn(Le(b));!g&&x===b||Se(i.current.floatingContext?.refs.floating.current,x)||Se(b,x)||y||ja(g??x,e.context.triggerElements)||e.setOpen(!1,Re(xe.triggerFocus,h))})}}},[i,o,e,c]);return Yi.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Yi,eS,IM=p(()=>{"use strict";"use client";Yi=l(H(),1);zi();Pr();Xl();wn();qn();At();Uu();uo();Bt();Vt();eS=St.os.mac&&St.engine.webkit});function Td(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&gb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),gb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function hb(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=gb.get(n);i&&i!==e&&Td(i),Td(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,gb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Pd(e){let t=e.context.dataRef.current,n=mt(()=>t.hoverInteractionState??nS.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),ad(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var nS,gb,bb=p(()=>{"use strict";"use client";sh();Gn();qn();$s();nS=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new po;restTimeout=new po;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},gb=new WeakMap});function rS(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Mr(),u=$a(),f=Pd(e),m=Ct(),g=oe(()=>Ah(d.current.openEvent?.type,f.interactedInside)),h=oe(()=>iN(d.current.openEvent?.type)),y=oe(()=>{Td(f)});K(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,y())},[i,f,y]),oS.useEffect(()=>y,[y]),K(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,x=s,w=Le(s),S=c?.nodesRef.current.find(C=>C.id===u)?.context?.elements.floating;S&&(S.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,_=S!==x?S:null,R=f.handleCloseOptions?.getScope?.()??v??_??ai(b,"[data-rootownerid]")??w.body;return hb(f,{scopeElement:R,referenceElement:b,floatingElement:x}),()=>{y()}}},[n,i,a,s,f,h,c,u,y]),oS.useEffect(()=>{if(!n)return;function b(){return!!(c&&u&&Nr(c.nodesRef.current,u).length>0)}function x(C){let I=ci(o,"close",f.pointerType),P=()=>{e.setOpen(!1,Re(xe.triggerHover,C)),c?.events.emit("floating.closed",C)};I?f.openChangeTimeout.start(I,P):(f.openChangeTimeout.clear(),P())}function w(C){let I=gt(C);if(!w_(I)){f.interactedInside=!1;return}f.interactedInside=ai(I,"[aria-haspopup]")!=null}function S(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",_),y()}function v(C){if(b()&&c){c.events.on("floating.closed",_);return}if(ja(C.relatedTarget,e.context.triggerElements))return;let I=d.current.floatingContext?.nodeId??r,P=C.relatedTarget;if(!(c&&I&&je(P)&&Nr(c.nodesRef.current,I,!1).some(k=>Se(k.context?.elements.floating,P)))){if(f.handler){f.handler(C);return}y(),h()&&!g()&&x(C)}}function _(C){!c||!u||b()||m.start(0,()=>{c.events.off("floating.closed",_),e.setOpen(!1,Re(xe.triggerHover,C)),c.events.emit("floating.closed",C)})}let R=s;return Kn(R&&Be(R,"mouseenter",S),R&&Be(R,"mouseleave",v),R&&Be(R,"pointerdown",w,!0),()=>{c?.events.off("floating.closed",_)})},[n,s,e,d,o,r,h,g,y,f,c,u,m])}var oS,NM=p(()=>{"use strict";"use client";oS=l(H(),1);zi();Xl();Fe();wn();pt();qn();At();Bt();Vt();Ws();uo();wd();bb();Bu()});function iS(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=Fne,externalTree:c,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:y,events:b}=e.context,x=Mr(c),w=Pd(e),S=qa.useRef(!1),v=_t(r),_=_t(o),R=_t(s),C=_t(n),I=_t(g),P=_t(m),L=oe(()=>Ah(y.current.openEvent?.type,w.interactedInside)),k=oe(()=>I.current?.()!==!1),N=oe((T,A,F)=>{let D=e.context.triggerElements;if(D.hasElement(A))return!T||!Se(T,A);if(!je(F))return!1;let V=F;return D.hasMatchingElement(B=>Se(B,V))&&(!T||!Se(T,V))}),M=oe(()=>{if(!w.handler)return;Le(e.select("domReferenceElement")).removeEventListener("mousemove",w.handler),w.handler=void 0}),O=oe(()=>{Td(w)});return u&&(w.handleCloseOptions=r?.__options),qa.useEffect(()=>M,[M]),qa.useEffect(()=>{if(!n)return;function T(A){A.open?S.current=!1:(S.current=A.reason===xe.triggerHover,M(),w.openChangeTimeout.clear(),w.restTimeout.clear(),w.blockMouseMove=!0,w.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,w,M]),qa.useEffect(()=>{if(!n)return;function T($,U=!0){let q=ci(_.current,"close",w.pointerType);q?w.openChangeTimeout.start(q,()=>{e.setOpen(!1,Re(xe.triggerHover,$)),x?.events.emit("floating.closed",$)}):U&&(w.openChangeTimeout.clear(),e.setOpen(!1,Re(xe.triggerHover,$)),x?.events.emit("floating.closed",$))}let A=d.current??(u?e.select("domReferenceElement"):null);if(!je(A))return;function F($){if(w.openChangeTimeout.clear(),w.blockMouseMove=!1,i&&!Zo(w.pointerType))return;let U=v_(R.current),q=ci(_.current,"open",w.pointerType),z=gt($),W=$.currentTarget??null,X=e.select("domReferenceElement"),ee=W;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let de of e.context.triggerElements.elements())if(Se(de,z)){ee=de;break}}je(W)&&je(X)&&!e.context.triggerElements.hasElement(W)&&Se(W,X)&&(ee=X);let he=ee==null?!1:N(X,ee,z),te=e.select("open"),ye=P.current?.()??e.select("transitionStatus")==="ending",ke=!te&&ye&&S.current,le=!he&&je(ee)&&je(X)&&Se(X,ee)&&ke,_e=U>0&&!q,ie=he&&(te||ke)||le,ue=!te||he;if(ie){k()&&e.setOpen(!0,Re(xe.triggerHover,$,ee));return}_e||(q?w.openChangeTimeout.start(q,()=>{ue&&k()&&e.setOpen(!0,Re(xe.triggerHover,$,ee))}):ue&&k()&&e.setOpen(!0,Re(xe.triggerHover,$,ee)))}function D($){if(L()){O();return}M();let U=e.select("domReferenceElement"),q=Le(U);w.restTimeout.clear(),w.restTimeoutPending=!1;let z=y.current.floatingContext??f?.();if(ja($.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||w.openChangeTimeout.clear();let X=d.current;w.handler=v.current({...z,tree:x,x:$.clientX,y:$.clientY,onClose(){O(),M(),C.current&&!L()&&X===e.select("domReferenceElement")&&T($,!0)}}),q.addEventListener("mousemove",w.handler),w.handler($);return}(w.pointerType==="touch"?!Se(e.select("floatingElement"),$.relatedTarget):!0)&&T($)}function V($){Se(A,$.relatedTarget)||(w.openChangeTimeout.clear(),w.restTimeout.clear(),w.restTimeoutPending=!1)}let B=h?Be(A,"mouseout",V):void 0;return a?Kn(Be(A,"mousemove",F,{once:!0}),Be(A,"mouseenter",F),Be(A,"mouseleave",D),B):Kn(Be(A,"mouseenter",F),Be(A,"mouseleave",D),B)},[M,O,y,_,e,n,v,w,u,N,L,i,a,R,d,x,C,f,P,k,h]),qa.useMemo(()=>{if(!n)return;function T(A){w.pointerType=A.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(A){let{nativeEvent:F}=A,D=A.currentTarget,V=e.select("domReferenceElement"),B=e.select("open"),$=N(V,D,A.target);if(i&&!Zo(w.pointerType))return;if(B&&$&&w.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let W=w.handleCloseOptions?.getScope?.()??D.ownerDocument.body;hb(w,{scopeElement:W,referenceElement:D,floatingElement:z})}}let U=v_(R.current);if(B&&!$||U===0||!$&&w.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;w.restTimeout.clear();function q(){if(w.restTimeoutPending=!1,L())return;let z=e.select("open");!w.blockMouseMove&&(!z||$)&&k()&&e.setOpen(!0,Re(xe.triggerHover,F,D))}w.pointerType==="touch"?MM.flushSync(()=>{q()}):$&&B?q():(w.restTimeoutPending=!0,w.restTimeout.start(U,q))}}},[n,w,L,N,i,e,R,k])}var qa,MM,Fne,AM=p(()=>{"use strict";"use client";qa=l(H(),1),MM=l(Rr(),1);zi();Xl();wn();pt();Fa();At();Bt();Vt();Ws();uo();Ir();bb();Bu();Fne={current:null}});function OM(e){return St.engine.webkit&&e.movementX===0&&e.movementY===0}function yb(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function xb(e,t){return yb(t,e===m_||e===Th,e===Au||e===Ou)}function sS(e,t,n){return yb(t,e===Th,n?e===Au:e===Ou)||e==="Enter"||e===" "||e===""}function jne(e,t,n){return yb(t,n?e===Au:e===Ou,e===Th)}function zne(e,t,n,o){let r=n?e===Ou:e===Au,i=e===m_;return t==="both"||t==="horizontal"&&o?e==="Escape":yb(t,r,i)}function aS(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:y=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:w,id:S,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:R,grid:C}=t,I=C!=null,P=e.useState("open"),L=e.useState("floatingElement"),k=e.useState("domReferenceElement"),N=e.context.dataRef,M=Kl(L),O=Du(k),T=_t(M),A=$a(),F=Mr(_),D=Fn.useRef(m),V=Fn.useRef(s??-1),B=Fn.useRef(null),$=Fn.useRef(!0),U=oe(G=>{r(V.current===-1?null:V.current,G)}),q=Fn.useRef(!!L),z=Fn.useRef(P),W=Fn.useRef(!1),X=Fn.useRef(!1),ee=Fn.useRef(null),he=_t(y),te=_t(P),ye=_t(s),ke=_t(v),le=co(),_e=co(),ie=oe(()=>{le.cancel();function G(ge){f||(ee.current=vd(ge,{sync:W.current,preventScroll:!0}))}let re=n.current[V.current],se=X.current;re&&G(re),(W.current?ge=>ge():ge=>le.request(ge))(()=>{let ge=n.current[V.current]||re;if(!ge)return;re||G(ge),we&&(se||!$.current)&&ge.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{N.current.orientation=b},[N,b]),K(()=>{P||(B.current=null),(!P||m!=="auto")&&(D.current=m)},[P,m]),K(()=>{i&&(P&&L?(V.current=s??-1,D.current&&s!=null&&(X.current=!0,U())):q.current&&(V.current=-1,U()))},[i,P,L,s,U]),K(()=>{if(i){if(!P){W.current=!1;return}if(L)if(o==null){if(W.current=!1,ye.current!=null)return;if(q.current&&(V.current=-1,ie()),(!z.current||!q.current)&&D.current&&(B.current!=null||D.current===!0&&B.current==null)){let G=0,re=()=>{n.current[0]==null?(G<2&&(G?ne=>_e.request(ne):queueMicrotask)(re),G+=1):(V.current=B.current==null||sS(B.current,x,u)||c?Zl(n):xd(n),B.current=null,U())};re()}}else zs(n.current,o)||(V.current=o,ie(),X.current=!1)}},[i,P,L,o,ye,c,n,x,u,U,ie,_e]),K(()=>{if(!i||L||!F||f||!q.current)return;let G=F.nodesRef.current,re=G.find(ge=>ge.id===A)?.context?.elements.floating,se=vn(Le(k??re??null)),ne=G.some(ge=>ge.context&&Se(ge.context.elements.floating,se));re&&!ne&&$.current&&re.focus({preventScroll:!0})},[i,L,k,F,A,f]),K(()=>{z.current=P,q.current=!!L});let ue=o!=null,de=oe(G=>{if(!te.current)return;let re=n.current.indexOf(G.currentTarget);re!==-1&&(V.current!==re||o!==re)&&(V.current=re,U(G))}),Y=oe(()=>w??F?.nodesRef.current.find(G=>G.id===A)?.context?.dataRef?.current.orientation),fe=oe(()=>Zl(n,he.current)),Z=oe(G=>{if($.current=!1,W.current=!0,G.which===229||!te.current&&G.currentTarget===T.current)return;if(c&&zne(G.key,b,u,I)){xb(G.key,Y())||No(G),e.setOpen(!1,Re(xe.listNavigation,G.nativeEvent));let ge=R?.current??k;Ke(ge)&&ge.focus();return}o!=null&&o!==V.current&&!zs(n.current,o)&&(V.current=o);let re=V.current,se=Zl(n,y),ne=xd(n,y);if(O||(G.key==="Home"&&(No(G),V.current=se,U(G)),G.key==="End"&&(No(G),V.current=ne,U(G))),C!=null){let ge=C(G,V.current,n,b,d,u,y,se,ne);if(ge!=null&&ge!==V.current&&(V.current=ge,U(G)),b==="both")return}if(xb(G.key,b)){No(G);let ge=vn(G.currentTarget.ownerDocument);if(P&&!f&&Se(G.currentTarget,ge)&&!n.current.some(et=>et!=null&&Se(et,ge))){V.current=sS(G.key,b,u)?se:ne,U(G),o===V.current&&ie();return}let{index:Ze,wrapped:ft}=hN(n.current,re,{decrement:!sS(G.key,b,u),loopFocus:d,allowEscape:a,disabledIndices:y,minIndex:se,maxIndex:ne});ft&&(W.current=!1),V.current=Ze,U(G)}}),we=Fn.useMemo(()=>({onFocus(re){W.current=!0,de(re)},onClick({currentTarget:re}){f||re.focus({preventScroll:!0})},onMouseMove(re){OM(re)||(W.current=!0,X.current=!1,g&&de(re))},onPointerLeave(re){if(!te.current||!$.current||re.pointerType==="touch")return;W.current=!0;let se=re.relatedTarget;if(!(!g||n.current.includes(se))&&ke.current&&(ee.current?.(),ee.current=null,V.current=-1,U(re),!f)){let ne=T.current,ge=vn(Le(ne));ne&&Se(ne,ge)&&ne.focus({preventScroll:!0})}}}),[de,te,T,g,n,U,ke,f]),J=Fn.useMemo(()=>f&&P&&ue&&{"aria-activedescendant":`${S}-${o}`},[f,P,ue,S,o]),pe=Fn.useMemo(()=>({...O?{}:J,onKeyDown(G){if(G.key==="Tab"&&G.shiftKey&&P&&!f){let re=gt(G.nativeEvent);if(re&&!Se(T.current,re))return;No(G);let se=Re(xe.focusOut,G.nativeEvent);e.setOpen(!1,se);let ne=R?.current??k;!se.isCanceled&&Ke(ne)&&ne.focus();return}Z(G)},onPointerMove(G){OM(G)||($.current=!0)}}),[J,Z,T,O,e,P,f,k,R]),Ae=Fn.useMemo(()=>{function G(ne){e.setOpen(!0,Re(xe.listNavigation,ne.nativeEvent,ne.currentTarget))}function re(ne){m==="auto"&&Ui(ne.nativeEvent)&&(D.current=!f)}function se(ne){D.current=m,m==="auto"&&fd(ne.nativeEvent)&&(D.current=!0)}return{onKeyDown(ne){let ge=e.select("open");$.current=!1;let Ze=ne.key.startsWith("Arrow"),ft=jne(ne.key,Y(),u),et=xb(ne.key,ge?b:x),xt=(c?ft:et)||ne.key==="Enter"||ne.key.trim()==="";if(f&&ge&&(!c||Hs(ne.currentTarget)))return Z(ne);if(!(!ge&&!h&&Ze)){if(xt){let dn=xb(ne.key,Y());B.current=c&&dn?null:ne.key}if(c){ft&&(No(ne),ge?(V.current=fe(),U(ne),f&&T.current?.focus()):G(ne));return}et&&(ye.current!=null&&(V.current=ye.current),No(ne),!ge&&h?G(ne):Z(ne),ge&&U(ne))}},onFocus(ne){ne.target===ne.currentTarget&&e.select("open")&&!f&&(V.current=-1,U(ne))},onPointerDown:se,onPointerEnter:se,onMouseDown:re,onClick:re}},[Z,m,fe,c,U,e,h,b,x,Y,u,ye,f,T]),Ue=Fn.useMemo(()=>({...J,...Ae}),[J,Ae]);return Fn.useMemo(()=>i?{reference:Ue,floating:pe,item:we,trigger:Ae}:{},[i,Ue,pe,Ae,we])}var Fn,LM=p(()=>{"use strict";"use client";Fn=l(H(),1);Di();Fe();wn();pt();Fa();Pr();At();Bt();Vt();Ws();yd();Ph();uo();I_();Ir()});function lS(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:u=null}=t,f=oe(a),m=e.useState("open"),g=Ct(),h=ic.useRef(""),y=ic.useRef(u??r??-1),b=ic.useRef(null),x=oe(v=>{function _(O){return o?.current[O]}function R(O){let T=_(O);return T&&!Jl(T)||T?.matches(":disabled")?!1:s==null||!Us(Er,O,s)}function C(O,T,A=0){if(O.length===0)return-1;let F=(A%O.length+O.length)%O.length,D=T.toLowerCase();for(let V=0;V<O.length;V+=1){let B=(F+V)%O.length;if(!(!O[B]?.toLowerCase().startsWith(D)||!R(B)))return B}return-1}let I=n.current;if(h.current.length>0&&v.key===" "&&(No(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(I,h.current)===-1&&v.key!==" "&&f?.(!1),I==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(No(v),f?.(!0));let P=h.current==="";P&&(y.current=u??r??-1),I.every((O,T)=>O&&R(T)?O[0]?.toLowerCase()!==O[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",y.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",y.current=b.current,f?.(!1)});let N=((P?u??r??-1:y.current)??0)+1,M=C(I,h.current,N);M!==-1?(i?.(M,v),b.current=M):v.key!==" "&&(h.current="",f?.(!1))}),w=oe(v=>{let _=v.relatedTarget,R=e.select("domReferenceElement"),C=e.select("floatingElement");Se(R,_)||Se(C,_)||(g.clear(),h.current="",y.current=b.current,f?.(!1))});K(()=>{!m&&u!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,u,g,f]);let S=ic.useMemo(()=>({onKeyDown:x,onBlur:w}),[x,w]);return ic.useMemo(()=>d?{reference:S,floating:S}:{},[d,S])}var ic,DM=p(()=>{"use strict";"use client";ic=l(H(),1);Fe();pt();qn();Gt();yd();uo();Ir()});function wb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function vb(e,t,n,o,r,i,s,a,d,c){let u=!1;return wb(e,t,n,o,r,i)&&(u=!u),wb(e,t,r,i,s,a)&&(u=!u),wb(e,t,s,a,d,c)&&(u=!u),wb(e,t,d,c,n,o)&&(u=!u),u}function Wne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function _b(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function cS(e={}){let{blockPointerEvents:t=!1}=e,n=new po,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:u})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,y=typeof performance<"u"?performance.now():0;function b(w,S){let v=performance.now(),_=v-y;if(g===null||h===null||_===0)return g=w,h=S,y=v,!1;let R=w-g,C=S-h,I=R*R+C*C,P=_*_*Une;return g=w,h=S,y=v,I<P}function x(){n.clear(),d()}return function(S){n.clear();let v=a.domReference,_=a.floating;if(!v||!_||f==null||r==null||i==null)return;let{clientX:R,clientY:C}=S,I=gt(S),P=S.type==="mouseleave",L=Se(_,I),k=Se(v,I);if(L&&(m=!0,!P))return;if(k&&(m=!1,!P)){m=!0;return}if(P&&je(S.relatedTarget)&&Se(_,S.relatedTarget))return;function N(){return!!(u&&Nr(u.nodesRef.current,c).length>0)}function M(){N()||x()}if(N())return;let O=v.getBoundingClientRect(),T=_.getBoundingClientRect(),A=r>T.right-T.width/2,F=i>T.bottom-T.height/2,D=T.width>O.width,V=T.height>O.height,B=(D?O:T).left,$=(D?O:T).right,U=(V?O:T).top,q=(V?O:T).bottom;if(f==="top"&&i>=O.bottom-1||f==="bottom"&&i<=O.top+1||f==="left"&&r>=O.right-1||f==="right"&&r<=O.left+1){M();return}let z=!1;switch(f){case"top":z=_b(R,C,B,O.top+1,$,T.bottom-1);break;case"bottom":z=_b(R,C,B,T.top+1,$,O.bottom-1);break;case"left":z=_b(R,C,T.right-1,q,O.left+1,U);break;case"right":z=_b(R,C,O.right-1,q,T.left+1,U);break;default:}if(z)return;if(m&&!Wne(R,C,O)){M();return}if(!P&&b(R,C)){M();return}let W=!1;switch(f){case"top":{let X=D?Tt/2:Tt*4,ee=D||A?r+X:r-X,he=D?r-X:A?r+X:r-X,te=i+Tt+1,ye=A||D?T.bottom-Tt:T.top,ke=A?D?T.bottom-Tt:T.top:T.bottom-Tt;W=vb(R,C,ee,te,he,te,T.left,ye,T.right,ke);break}case"bottom":{let X=D?Tt/2:Tt*4,ee=D||A?r+X:r-X,he=D?r-X:A?r+X:r-X,te=i-Tt,ye=A||D?T.top+Tt:T.bottom,ke=A?D?T.top+Tt:T.bottom:T.top+Tt;W=vb(R,C,ee,te,he,te,T.left,ye,T.right,ke);break}case"left":{let X=V?Tt/2:Tt*4,ee=V||F?i+X:i-X,he=V?i-X:F?i+X:i-X,te=r+Tt+1,ye=F||V?T.right-Tt:T.left,ke=F?V?T.right-Tt:T.left:T.right-Tt;W=vb(R,C,ye,T.top,ke,T.bottom,te,ee,te,he);break}case"right":{let X=V?Tt/2:Tt*4,ee=V||F?i+X:i-X,he=V?i-X:F?i+X:i-X,te=r-Tt,ye=F||V?T.left+Tt:T.right,ke=F?V?T.left+Tt:T.right:T.left+Tt;W=vb(R,C,te,ee,te,he,ye,T.top,ke,T.bottom);break}default:}W?m||n.start(40,M):M()}};return o.__options={...e,blockPointerEvents:t},o}var BM,Une,Tt,VM=p(()=>{"use strict";At();qn();uo();wd();BM=.1,Une=BM*BM,Tt=.5});function HM(e,t,n){let{reference:o,floating:r}=e,i=Mo(t),s=ju(t),a=Fu(s),d=Vn(t),c=i==="y",u=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:u,y:o.y-r.height};break;case"bottom":g={x:u,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=Jo(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function FM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=$i(t,e),h=Fh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Fs(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:d})),w=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(S))&&await(i.getScale==null?void 0:i.getScale(S))||{x:1,y:1},_=Fs(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:w,offsetParent:S,strategy:d}):w);return{top:(x.top-_.top+h.top)/v.y,bottom:(_.bottom-x.bottom+h.bottom)/v.y,left:(x.left-_.left+h.left)/v.x,right:(_.right-x.right+h.right)/v.x}}async function Gne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Vn(n),a=Jo(n),d=Mo(n)==="y",c=UM.has(s)?-1:1,u=i&&d?-1:1,f=$i(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*u,y:m*c}:{x:m*c,y:g*u}}var $ne,jM,zM,UM,WM,$M,GM,qM,YM=p(()=>{"use strict";js();js();$ne=50,jM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:FM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=HM(c,o,d),m=o,g=0,h={};for(let y=0;y<i.length;y++){let b=i[y];if(!b)continue;let{name:x,fn:w}=b,{x:S,y:v,data:_,reset:R}=await w({x:u,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});u=S??u,f=v??f,h[x]={...h[x],..._},R&&g<$ne&&(g++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(c=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=HM(c,m,d)),y=-1)}return{x:u,y:f,placement:m,strategy:r,middlewareData:h}},zM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:y=!0,...b}=$i(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=Vn(r),w=Mo(a),S=Vn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),_=m||(S||!y?[Vu(a)]:mN(a)),R=h!=="none";!m&&R&&_.push(...gN(a,y,h,v));let C=[a,..._],I=await d.detectOverflow(t,b),P=[],L=((o=i.flip)==null?void 0:o.overflows)||[];if(u&&P.push(I[x]),f){let O=fN(r,s,v);P.push(I[O[0]],I[O[1]])}if(L=[...L,{placement:r,overflows:P}],!P.every(O=>O<=0)){var k,N;let O=(((k=i.flip)==null?void 0:k.index)||0)+1,T=C[O];if(T&&(!(f==="alignment"?w!==Mo(T):!1)||L.every(D=>Mo(D.placement)===w?D.overflows[0]>0:!0)))return{data:{index:O,overflows:L},reset:{placement:T}};let A=(N=L.filter(F=>F.overflows[0]<=0).sort((F,D)=>F.overflows[1]-D.overflows[1])[0])==null?void 0:N.placement;if(!A)switch(g){case"bestFit":{var M;let F=(M=L.filter(D=>{if(R){let V=Mo(D.placement);return V===w||V==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(V=>V>0).reduce((V,B)=>V+B,0)]).sort((D,V)=>D[1]-V[1])[0])==null?void 0:M[0];F&&(A=F);break}case"initialPlacement":A=a;break}if(r!==A)return{reset:{placement:A}}}return{}}}},UM=new Set(["left","top"]);WM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await Gne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},$M=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:w=>{let{x:S,y:v}=w;return{x:S,y:v}}},...c}=$i(e,t),u={x:n,y:o},f=await i.detectOverflow(t,c),m=Mo(r),g=Hh(m),h=u[g],y=u[m],b=(w,S)=>Vh(S+f[w==="y"?"top":"left"],S,S-f[w==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(y=b(m,y));let x=d.fn({...t,[g]:h,[m]:y});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},GM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:u=!0,crossAxis:f=!0}=$i(e,t),m={x:r,y:i},g=Mo(s),h=Hh(g),y=m[h],b=m[g],x=$i(c,t),w=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(u){let _=h==="y"?"height":"width",R=a.reference[h]-a.floating[_]+w.mainAxis,C=a.reference[h]+a.reference[_]-w.mainAxis;y<R?y=R:y>C&&(y=C)}if(f){var S,v;let _=h==="y"?"width":"height",R=UM.has(Vn(s)),C=a.reference[g]-a.floating[_]+(R&&((S=d.offset)==null?void 0:S[g])||0)+(R?0:w.crossAxis),I=a.reference[g]+a.reference[_]+(R?0:((v=d.offset)==null?void 0:v[g])||0)-(R?w.crossAxis:0);b<C?b=C:b>I&&(b=I)}return{[h]:y,[g]:b}}}},qM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=$i(e,t),d=await r.detectOverflow(t,a),c=Vn(n),u=Jo(n),f=Mo(n)==="y",{width:m,height:g}=o.floating,h,y;c==="top"||c==="bottom"?(h=c,y=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(y=c,h=u==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,w=za(g-d[h],b),S=za(m-d[y],x),v=t.middlewareData.shift,_=!v,R=w,C=S;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(R=b),_&&!u&&(f?C=m-2*di(d.left,d.right):R=g-2*di(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:R});let I=await r.getDimensions(i.floating);return m!==I.width||g!==I.height?{reset:{rects:!0}}:{}}}}});function ZM(e){let t=yn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Ua(n)!==i||Ua(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function pS(e){return je(e)?e:e.contextElement}function Id(e){let t=pS(e);if(!Ke(t))return Wi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=ZM(t),s=(i?Ua(n.width):n.width)/o,a=(i?Ua(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function JM(e){let t=tt(e);return!vh()||!t.visualViewport?qne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Yne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===tt(e)}function sc(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=pS(e),s=Wi(1);t&&(o?je(o)&&(s=Id(o)):s=Id(e));let a=Yne(i,n,o)?JM(i):Wi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&o){let m=tt(i),g=je(o)?tt(o):o,h=m,y=_h(h);for(;y&&g!==h;){let b=Id(y),x=y.getBoundingClientRect(),w=yn(y),S=x.left+(y.clientLeft+parseFloat(w.paddingLeft))*b.x,v=x.top+(y.clientTop+parseFloat(w.paddingTop))*b.y;d*=b.x,c*=b.y,u*=b.x,f*=b.y,d+=S,c+=v,h=tt(y),y=_h(h)}}return Fs({width:u,height:f,x:d,y:c})}function Sb(e,t){let n=Iu(e).scrollLeft;return t?t.left+n:sc(Fi(e)).left+n}function QM(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Sb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Kne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Fi(o),a=t?Pu(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Wi(1),u=Wi(0),f=Ke(o);if((f||!i)&&((an(o)!=="body"||Gl(s))&&(d=Iu(o)),f)){let g=sc(o);c=Id(o),u.x=g.x+o.clientLeft,u.y=g.y+o.clientTop}let m=s&&!f&&!i?QM(s,d):Wi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+u.x+m.x,y:n.y*c.y-d.scrollTop*c.y+u.y+m.y}}function Xne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Zne(e){let t=Iu(e),n=e.ownerDocument.body,o=di(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=di(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Sb(e),s=-t.scrollTop;return yn(n).direction==="rtl"&&(i+=di(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function Qne(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=tt(e),i=Fi(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,u=0;if(s){let m=!vh()||t==="fixed";o?m||(c=-s.offsetLeft,u=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,u=s.offsetTop))}if(Sb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),y=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-y),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=Jne&&(a-=x)}return{width:a,height:d,x:c,y:u}}function eoe(e,t){let n=sc(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Id(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function KM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Qne(e,n,t);else if(t==="document")o=Zne(Fi(e));else if(je(t))o=eoe(t,n);else{let r=JM(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Fs(o)}function toe(e,t){let n=t.get(e);if(n)return n;let o=Ha(e,[],!1).filter(a=>je(a)&&an(a)!=="body"),r=null,i=yn(e).position==="fixed",s=i?Hi(e):e;for(;je(s)&&!ji(s);){let a=yn(s),d=wh(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Hi(s)}return t.set(e,o),o}function noe(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Pu(t)?[]:toe(t,this._c):[].concat(n),o],a=KM(t,s[0],r),d=a.top,c=a.right,u=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=KM(t,s[m],r);d=di(g.top,d),c=za(g.right,c),u=za(g.bottom,u),f=di(g.left,f)}return{width:c-f,height:u-d,x:f,y:d}}function ooe(e){let{width:t,height:n}=ZM(e);return{width:t,height:n}}function roe(e,t,n){let o=Ke(t),r=Fi(t),i=n==="fixed",s=sc(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Wi(0);if((o||!i)&&((an(t)!=="body"||Gl(r))&&(a=Iu(t)),o)){let m=sc(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=Sb(r));let c=r&&!o&&!i?QM(r,a):Wi(0),u=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:u,y:f,width:s.width,height:s.height}}function dS(e){return yn(e).position==="static"}function XM(e,t){if(!Ke(e)||yn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Fi(e)===n&&(n=n.ownerDocument.body),n}function eA(e,t){let n=tt(e);if(Pu(e))return n;if(!Ke(e)){let r=Hi(e);for(;r&&!ji(r);){if(je(r)&&!dS(r))return r;r=Hi(r)}return n}let o=XM(e,t);for(;o&&k4(o)&&dS(o);)o=XM(o,t);return o&&ji(o)&&dS(o)&&!wh(o)?n:o||R4(e)||n}function soe(e){return yn(e).direction==="rtl"}function tA(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function aoe(e,t,n){let o=null,r,i=Fi(e);function s(){var u;clearTimeout(r),(u=o)==null||u.disconnect(),o=null}function a(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:y,height:b}=m;if(u||t(),!y||!b)return;let x=Hu(h),w=Hu(i.clientWidth-(g+y)),S=Hu(i.clientHeight-(h+b)),v=Hu(g),R={rootMargin:-x+"px "+-w+"px "+-S+"px "+-v+"px",threshold:di(0,za(1,f))||1},C=!0;function I(P){let L=P[0].intersectionRatio;if(!tA(m,e.getBoundingClientRect()))return a();if(L!==f){if(!C)return a();L?a(!1,L):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(I,{...R,root:i.ownerDocument})}catch{o=new IntersectionObserver(I,R)}o.observe(e)}let d=tt(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function nf(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=pS(e),u=r||i?[...c?Ha(c):[],...t?Ha(t):[]]:[];u.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=c&&a?aoe(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[w]=x;w&&w.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var S;(S=g)==null||S.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,y=d?sc(e):null;d&&b();function b(){let x=sc(e);y&&!tA(y,x)&&n(),y=x,h=requestAnimationFrame(b)}return n(),()=>{var x;u.forEach(w=>{r&&w.removeEventListener("scroll",n),i&&w.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var qne,Jne,ioe,tf,nA,oA,rA,iA,sA,kb,uS=p(()=>{"use strict";YM();js();At();qne=Wi(0);Jne=25;ioe=async function(e){let t=this.getOffsetParent||eA,n=this.getDimensions,o=await n(e.floating);return{reference:roe(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};tf={convertOffsetParentRelativeRectToViewportRelativeRect:Kne,getDocumentElement:Fi,getClippingRect:noe,getOffsetParent:eA,getElementRects:ioe,getClientRects:Xne,getDimensions:ooe,getScale:Id,isElement:je,isRTL:soe};nA=WM,oA=$M,rA=zM,iA=qM,sA=GM,kb=(e,t,n)=>{let o=new Map,r=n??{},i={...tf,...r.platform,_c:o};return jM(e,t,{...r,platform:i})}});function Cb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!Cb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!Cb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function dA(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function aA(e,t){let n=dA(e);return Math.round(t*n)/n}function fS(e){let t=fn.useRef(e);return Rb(()=>{t.current=e}),t}function pA(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[u,f]=fn.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=fn.useState(o);Cb(m,o)||g(o);let[h,y]=fn.useState(null),[b,x]=fn.useState(null),w=fn.useCallback(D=>{D!==R.current&&(R.current=D,y(D))},[]),S=fn.useCallback(D=>{D!==C.current&&(C.current=D,x(D))},[]),v=i||h,_=s||b,R=fn.useRef(null),C=fn.useRef(null),I=fn.useRef(u),P=d!=null,L=fS(d),k=fS(r),N=fS(c),M=fn.useCallback(()=>{if(!R.current||!C.current)return;let D={placement:t,strategy:n,middleware:m};k.current&&(D.platform=k.current),kb(R.current,C.current,D).then(V=>{let B={...V,isPositioned:N.current!==!1};O.current&&!Cb(I.current,B)&&(I.current=B,cA.flushSync(()=>{f(B)}))})},[m,t,n,k,N]);Rb(()=>{c===!1&&I.current.isPositioned&&(I.current.isPositioned=!1,f(D=>({...D,isPositioned:!1})))},[c]);let O=fn.useRef(!1);Rb(()=>(O.current=!0,()=>{O.current=!1}),[]),Rb(()=>{if(v&&(R.current=v),_&&(C.current=_),v&&_){if(L.current)return L.current(v,_,M);M()}},[v,_,M,L,P]);let T=fn.useMemo(()=>({reference:R,floating:C,setReference:w,setFloating:S}),[w,S]),A=fn.useMemo(()=>({reference:v,floating:_}),[v,_]),F=fn.useMemo(()=>{let D={position:n,left:0,top:0};if(!A.floating)return D;let V=aA(A.floating,u.x),B=aA(A.floating,u.y);return a?{...D,transform:"translate("+V+"px, "+B+"px)",...dA(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:V,top:B}},[n,a,A.floating,u.x,u.y]);return fn.useMemo(()=>({...u,update:M,refs:T,elements:A,floatingStyles:F}),[u,M,T,A,F])}var fn,lA,cA,coe,doe,Rb,mS,gS,hS,bS,xS,yS=p(()=>{"use strict";uS();uS();fn=l(H(),1),lA=l(H(),1),cA=l(Rr(),1),coe=typeof document<"u",doe=function(){},Rb=coe?lA.useLayoutEffect:doe;mS=(e,t)=>{let n=nA(e);return{name:n.name,fn:n.fn,options:[e,t]}},gS=(e,t)=>{let n=oA(e);return{name:n.name,fn:n.fn,options:[e,t]}},hS=(e,t)=>({fn:sA(e).fn,options:[e,t]}),bS=(e,t)=>{let n=rA(e);return{name:n.name,fn:n.fn,options:[e,t]}},xS=(e,t)=>{let n=iA(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Qo=p(()=>{"use strict";lN();zN();Kh();UN();$N();GN();PM();IM();NM();AM();LM();DM();VM();yS()});function uA({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,u]=wS.useState(0),[f,m]=wS.useState(0),g=c===0,h=oc(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(y){if(!e.context.outsidePressEnabledRef.current||"button"in y&&y.button!==0)return!1;if("touches"in y){if(y.type==="touchend"){if(y.changedTouches.length!==1||y.touches.length!==0)return!1}else if(y.touches.length!==1)return!1}let b=gt(y);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,w=e.context.backdropRef.current;return x||w?x===b||w===b||Se(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Eh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(y,b)=>{!e.select("open")&&!e.select("mounted")||(u(y),m(b))}),K(()=>{!o&&!r&&(u(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),ob(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var wS,fA=p(()=>{"use strict";"use client";wS=l(H(),1);Fe();u_();Qo();$s();Or()});function Tn(e){let t=Eb.useContext(vS);if(!e&&t===void 0)throw new Error(rt(27));return t}var Eb,vS,Ki=p(()=>{"use strict";"use client";bn();Eb=l(H(),1),vS=Eb.createContext(void 0)});var Nd,_S=p(()=>{"use strict";Cd();Nd=class extends Ar{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function gA(){let e=new qi;return new Nd(Object.freeze(hA(void 0,e)),Object.freeze(bA(e)),mA)}function hA(e,t,n,o=!1){return{...ub(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function bA(e){return{popupRef:Tb.createRef(),backdropRef:Tb.createRef(),internalBackdropRef:Tb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Tb,mA,Pb,SS=p(()=>{"use strict";Tb=l(H(),1);Cd();_S();Or();mA={...fb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Pb=class extends Ar{constructor(t,n,o){let r=new qi,i=hA(t,r,n,o);super(i,bA(r),mA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(F_(this.state,t,n.trigger)))}}});function yA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:u,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",y=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",w=Tn(!0),S=w!=null,v={modal:y,disablePointerDismissal:b,nested:S,role:x},_=Jh((k,N)=>new Pb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},k,N),!0);_.useControlledProp("openProp",o),_.useControlledProp("triggerIdProp",f),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let R=_.useState("open"),C=_.useState("mounted"),I=_.useState("payload");eM(_,R),tb(_);let{forceUnmount:P}=nb(R,_);xA.useImperativeHandle(c,()=>({unmount:P,close:()=>_.setOpen(!1,Re(xe.imperativeAction))}),[P,_]);let L=R||C||u!=null;return(0,of.jsxs)(vS.Provider,{value:_,children:[u&&(0,of.jsx)(Qh,{handle:u,store:_}),L&&(0,of.jsx)(uA,{store:_,parentContext:w?.context,isDrawer:g}),typeof n=="function"?n({payload:I}):n]})}var xA,of,wA=p(()=>{"use strict";"use client";xA=l(H(),1);fA();Ki();SS();Bt();Vt();Or();of=l(E(),1)});var vA,_A,SA=p(()=>{"use strict";"use client";vA=l(H(),1);Ki();Ye();Ce();_A=vA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=Tn(),c=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return ve("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:gd,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!u})})});var kA,RA,CA=p(()=>{"use strict";"use client";kA=l(H(),1);Ki();Ye();Nu();Bt();Vt();RA=kA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=Tn(),u=c.useState("open"),{getButtonProps:f,buttonRef:m}=Xo({disabled:s,native:a}),g={disabled:s};function h(y){u&&c.setOpen(!1,Re(xe.closePress,y.nativeEvent))}return ve("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var EA,TA,PA=p(()=>{"use strict";"use client";EA=l(H(),1);Ki();Ye();Io();TA=EA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Tn(),c=Mt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),ve("p",t,{ref:n,props:[{id:c},a]})})});function Nb(){let e=Ib.useContext(kS);if(e===void 0)throw new Error(rt(26));return e}var Ib,kS,Mb=p(()=>{"use strict";"use client";bn();Ib=l(H(),1),kS=Ib.createContext(void 0)});function poe(e){return Ke(e)&&e.tagName==="INPUT"}function CS(e){return!!(poe(e)&&e.selectionStart!=null||Ke(e)&&e.tagName==="TEXTAREA")}function ES(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=IA(e,t,"left"),c=Ab(e),u=Ab(t);n==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-u.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=IA(e,t,"top"),c=Ab(e),u=Ab(t);d-u.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-u.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function IA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Ab(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Ob,Lb,Db,Bb,Vb,Hb,Md,RS,NA,rf=p(()=>{"use strict";At();$s();Ob="ArrowUp",Lb="ArrowDown",Db="ArrowLeft",Bb="ArrowRight",Vb="Home",Hb="End",Md=new Set([Ob,Lb,Db,Bb,Vb,Hb]),RS="Shift",NA=[RS,"Control","Alt","Meta"]});var MA,Fb=p(()=>{"use strict";MA="--nested-dialogs"});var w_e,v_e,__e,S_e,AA,jb=p(()=>{"use strict";Ce();w_e=j.open,v_e=j.closed,__e=j.startingStyle,S_e=j.endingStyle,AA="data-nested-dialog-open"});var zb,IS=p(()=>{"use strict";sn();Ce();jb();zb={...li,...Po,nestedDialogOpen(e){return e?{[AA]:""}:null}}});var OA,LA,DA,BA=p(()=>{"use strict";"use client";OA=l(H(),1);Qo();Ki();Ye();Mb();Ba();rf();Or();Fb();IS();LA=l(E(),1),DA=OA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=Tn(),u=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),y=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),w=c.useState("open"),S=c.useState("openMethod"),v=c.useState("titleElementId"),_=c.useState("transitionStatus"),R=c.useState("role"),C=m.useState("floatingId");Nb(),To({open:w,ref:c.context.popupRef,onComplete(){w&&c.context.onOpenChangeComplete?.(!0)}});let I=a===void 0?JN(c.context.popupRef):a,P=x>0,L=c.useStateSetter("popupElement"),N=ve("div",t,{state:{open:w,nested:b,transitionStatus:_,nestedDialogOpen:P},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":u,role:R,...Sd,hidden:!y,onKeyDown(M){Md.has(M.key)&&M.stopPropagation()},style:{[MA]:x}},d],ref:[n,c.context.popupRef,L],stateAttributesMapping:zb});return(0,LA.jsx)(Yu,{context:m,openInteractionType:S,disabled:!y,closeOnFocusOut:!f,initialFocus:I,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:N})})});function Ad(e){return sd(19)?e:e?"true":void 0}var Ub=p(()=>{"use strict";rh()});var VA,HA,Wb,NS=p(()=>{"use strict";VA=l(H(),1),HA=l(E(),1),Wb=VA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,HA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var FA,sf,jA,zA=p(()=>{"use strict";"use client";FA=l(H(),1);Ub();Qo();Ki();Mb();NS();sf=l(E(),1),jA=FA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Tn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,sf.jsx)(kS.Provider,{value:o,children:(0,sf.jsxs)(Gu,{ref:n,...r,children:[s&&a===!0&&(0,sf.jsx)(Wb,{ref:i.context.internalBackdropRef,inert:Ad(!d)}),t.children]})}):null})});var UA,WA,$A=p(()=>{"use strict";"use client";UA=l(H(),1);Ki();Ye();Io();WA=UA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Tn(),c=Mt(s);return d.useSyncedValueWithCleanup("titleElementId",c),ve("h2",t,{ref:n,props:[{id:c},a]})})});function GA(e){let t=af.useRef(""),n=af.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:af.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var af,qA=p(()=>{"use strict";"use client";af=l(H(),1)});function Xi(e,t){let n=YA.useRef(e),o=oe(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var YA,Od=p(()=>{"use strict";"use client";YA=l(H(),1);Fe();pt()});function MS(e,t){let n=oe((i,s)=>{(typeof e=="function"?e():e)||t(s||(St.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=GA(n);return lf.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function KA(e){let[t,n]=lf.useState(null),o=MS(e,n);return Xi(e,r=>{r&&!e&&n(null)}),lf.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var lf,AS=p(()=>{"use strict";"use client";lf=l(H(),1);pt();qA();Pr();Od()});var XA,ZA,JA=p(()=>{"use strict";"use client";bn();XA=l(H(),1);Rd();Ki();kh();Ye();Ce();ec();Or();Io();Qo();AS();ZA=sb(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:u,...f}=t,m=Tn(!0),h=mb(u)??m;if(!h)throw new Error(rt(79));let y=Mt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",y),w=h.useState("triggerPopupId",y),S=XA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=eb(y,S,h,{payload:c}),{getButtonProps:R,buttonRef:C}=Xo({disabled:s,native:a}),I=Xu(b),P=MS(()=>h.select("open"),N=>{h.set("openMethod",N)}),L={disabled:s,open:x},k=h.useState("triggerProps",_);return ve("button",t,{state:L,ref:[C,n,v,S],props:[I.reference,k,P,{[qh]:"",id:y,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":w},f,R],stateAttributesMapping:md})})});var QA,e6,t6=p(()=>{"use strict";"use client";QA=l(H(),1);Ye();Ki();Mb();IS();e6=QA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Nb(),c=Tn(),u=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),y=c.useStateSetter("viewportElement"),b=g>0;return ve("div",t,{enabled:d||h,state:{open:u,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,y],stateAttributesMapping:zb,props:[{role:"presentation",hidden:!h,style:{pointerEvents:u?void 0:"none"},children:s},a]})})});function n6(){return new cf}var cf,o6=p(()=>{"use strict";SS();Bt();Vt();Xh();cf=class extends _d{constructor(){super(gA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,Re(xe.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var r6=p(()=>{"use strict"});var ESe,TSe,PSe,ISe,OS=p(()=>{"use strict";Ce();ESe=j.open,TSe=j.closed,PSe=j.startingStyle,ISe=j.endingStyle});var $b=p(()=>{"use strict"});var MSe,s6=p(()=>{"use strict";Ce();MSe=We.popupOpen});var OSe,LSe,DSe,BSe,DS=p(()=>{"use strict";Ce();OSe=j.open,LSe=j.closed,DSe=j.startingStyle,BSe=j.endingStyle});var l6=p(()=>{"use strict";r6();OS();$b();Fb();jb();s6();DS()});function d6(e){let t=c6.useRef(!0);t.current&&(t.current=!1,e())}var c6,p6=p(()=>{"use strict";"use client";c6=l(H(),1)});function u6(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var f6=p(()=>{"use strict"});function Gs(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function m6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!u6(e,t,(o,r)=>Gs(o,r,n)):e!==t}function BS(e,t,n){return e?e.some(o=>o===void 0?!1:Gs(t,o,n)):!1}function df(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Gs(o,t,n)):-1}function moe(e,t){if(t!==VS)return o=>BS(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function HS(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(moe(t,n)):df(e,t,n);return r===-1?null:r}function g6(e,t,n,o,r,i){return BS(o,t,r)?i!=null&&e>i&&BS(o,n[i],r)?i:e:e===i?HS(n,o,r,!0):i}function h6(e,t,n){return e.filter(o=>!Gs(t,o,n))}var VS,pf=p(()=>{"use strict";f6();VS=(e,t)=>Object.is(e,t)});function Gb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var b6=p(()=>{"use strict"});function goe(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function w6(e){return goe(e?.[0])}function hoe(e){return w6(e)?e.flatMap(t=>t.items):e}function v6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(w6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function FS(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Gb(e)}function Ya(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Gb(e.value):Gb(e)}function jS(e,t,n){function o(){return FS(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=hoe(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function _6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,y6.jsx)(x6.Fragment,{children:jS(r,t,n)},i)),o),[])}var x6,y6,qb=p(()=>{"use strict";"use client";x6=l(H(),1);b6();y6=l(E(),1)});var S6,k6,zS=p(()=>{"use strict";S6="data-valid",k6="data-invalid"});var ac,boe,C6,mn,er=p(()=>{"use strict";zS();ac={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},boe={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},C6={disabled:!1,...boe},mn={valid(e){return e===null?null:e?{[S6]:""}:{[k6]:""}}}});function Ot(e=!0){let t=Yb.useContext(US);if(t.setValidityData===Je&&!e)throw new Error(rt(28));return t}var Yb,xoe,US,mo=p(()=>{"use strict";"use client";bn();Yb=l(H(),1);Gt();dd();er();xoe={invalid:void 0,name:void 0,validityData:{state:ac,errors:[],error:"",value:"",initialValue:null},setValidityData:Je,disabled:void 0,setTouched:Je,setDirty:Je,setFilled:Je,setFocused:Je,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:C6,registerFieldControl:Je,validation:{getValidationProps:(e,t=Qe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Je,getInputControl:()=>null,commit:async()=>{},change:Je}},US=Yb.createContext(xoe)});function Ka(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Ot(),a=mt(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var uf=p(()=>{"use strict";"use client";Fe();Gn();mo()});function Zn(){return Kb.useContext(yoe)}var Kb,yoe,qs=p(()=>{"use strict";"use client";Kb=l(H(),1);dd();yoe=Kb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Je,validationMode:"onSubmit",submitCountRef:{current:0}})});function Xt(){return Xb.useContext(WS)}var Xb,WS,Lr=p(()=>{"use strict";"use client";Xb=l(H(),1);dd();WS=Xb.createContext({controlId:void 0,registerControlId:Je,resetControlId:Je,labelId:void 0,setLabelId:Je,messageIds:[],setMessageIds:Je,getDescriptionProps:e=>e})});function Xa(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Xt(),s=Mt(),a=mt(()=>Symbol()),d=$S.useRef(!1),c=$S.useRef(!1),u=oe(()=>{!d.current||r===Je||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===Je){u();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,u]),K(()=>u,[u]),(n?o:void 0)??t??s}var $S,ff=p(()=>{"use strict";"use client";$S=l(H(),1);Fe();pt();Gn();dd();Io();Lr()});function Zi(){return Zb.useContext(GS)?.direction??"ltr"}var Zb,GS,Ld=p(()=>{"use strict";"use client";Zb=l(H(),1),GS=Zb.createContext(void 0)});var gke,hke,qS=p(()=>{"use strict";Ce();gke=We.popupOpen,hke=We.pressed});function Dd(e,t,n){let{setFocused:o,focusOwnerRef:r}=Ot(),i=oe(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Jb=p(()=>{"use strict";"use client";Fe();pt();mo()});function T6(e,t){let n=woe(t);return e.clientX>=n.left-Qb&&e.clientX<=n.right+Qb&&e.clientY>=n.top-Qb&&e.clientY<=n.bottom+Qb}function woe(e){let t=e.getBoundingClientRect(),n=tt(e);if(St.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=u-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Qb,P6=p(()=>{"use strict";wn();Pr();Qb=5});function I6(e){return e==null?void 0:`${e}-label`}function N6(e,t){return e??t}var YS=p(()=>{"use strict";"use client"});function M6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,u]=Dr.useState(null),f=Dr.useRef(null),m=Mr(n),g=Dr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=pA({...e,elements:{...g,...c&&{reference:c}}}),y=Dr.useCallback(S=>{let v=je(S)?{getBoundingClientRect:()=>S.getBoundingClientRect(),getClientRects:()=>S.getClientRects(),contextElement:S}:S;u(v),h.refs.setReference(v)},[h.refs]),b=Dr.useMemo(()=>({...h.refs,setPositionReference:y,domReference:f}),[h.refs,y]),x=Dr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),w=Dr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return K(()=>{s&&(f.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=w;let S=m?.nodesRef.current.find(v=>v.id===t);S&&(S.context=w)}),Dr.useMemo(()=>({...h,context:w,refs:b,elements:x,rootStore:o}),[h,b,x,w,o])}var Dr,A6=p(()=>{"use strict";"use client";Dr=l(H(),1);Fe();yS();At();Ws()});var voe,O6,L6=p(()=>{"use strict";js();voe=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:u=0}=$i(e,t)||{};if(c==null)return{};let f=Fh(u),m={x:n,y:o},g=ju(r),h=Fu(g),y=await s.getDimensions(c),b=g==="y",x=b?"top":"left",w=b?"bottom":"right",S=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],_=m[g]-i.reference[g],R=a.floating[S]||i.floating[h],C=v/2-_/2,I=R/2-y[h]/2-1,P=Math.min(f[x],I),L=Math.min(f[w],I),k=P,N=R-y[h]-L,M=R/2-y[h]/2+C,O=Vh(k,M,N),T=!d.arrow&&Jo(r)!=null&&M!==O&&i.reference[h]/2-(M<k?P:L)-y[h]/2<0,A=T?M<k?M-k:M-N:0;return{[g]:m[g]+A,data:{[g]:O,centerOffset:M-O-A,...T&&{alignmentOffset:A}},reset:T}}}),O6=(e,t)=>{let{name:n,fn:o}=voe(e);return{name:n,fn:o,options:[e,t]}}});var D6,B6=p(()=>{"use strict";D6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Bd,KS=p(()=>{"use strict";Bd={sideX:"left",sideY:"top"}});var ex,tx,V6,H6,F6,j6,z6,XS=p(()=>{"use strict";ex="--available-width",tx="--available-height",V6="--anchor-width",H6="--anchor-height",F6="--transform-origin",j6="--positioner-width",z6="--positioner-height"});function Y6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function G6(e,t,n){let{rects:o,placement:r}=e;return{side:Y6(t,Vn(r),n),align:Jo(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function nx(e){return _oe(e,M6)}function _oe(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:y,mounted:b,collisionAvoidance:x,shift:w,nodeId:S,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:R}=e,C=x.side||"flip",I=x.align||"flip",P=x.fallbackAxisSide||"end",L=w?.crossAxis??!1,k=w?.rootBoundary,N=typeof n=="function"?n:void 0,M=oe(N),O=N?M:n,T=_t(n),A=_t(b),D=Zi()==="rtl",[V,B]=tr.useState(null);!b&&V!==null&&B(null);let $=_==="placement",U=V?Vn(V):null,q=V&&$?Jo(V)||"center":null,z=U||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],W=q||s,X=W==="center"?z:`${z}-${W}`,ee=c;typeof ee=="number"?ee={top:ee,right:ee,bottom:ee,left:ee}:ee&&(ee={top:ee.top||0,right:ee.right||0,bottom:ee.bottom||0,left:ee.left||0});let he=1,te=r==="bottom"?he:0,ye=r==="top"?he:0,ke=r==="right"?he:0,le=r==="left"?he:0,_e={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:ee},ie=tr.useRef(null),ue=_t(i),de=_t(a),Y=typeof i!="function"?i:0,fe=typeof a!="function"?a:0,Z=[];g&&Z.push(g),Z.push(mS(st=>{let rn=G6(st,r,D),un=typeof ue.current=="function"?ue.current(rn):ue.current,Wt=typeof de.current=="function"?de.current(rn):de.current;return{mainAxis:un,crossAxis:Wt,alignmentAxis:Wt}},[Y,fe,D,r]));let we=I==="none"&&C!=="shift",J=!we&&(u||L||C==="shift"),pe=C==="none"?null:bS({..._e,padding:{top:ee.top+he+te,right:ee.right+he+le,bottom:ee.bottom+he+ye,left:ee.left+he+ke},mainAxis:!L&&C==="flip",crossAxis:I==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),Ae=we?null:gS({..._e,rootBoundary:k,mainAxis:I!=="none",crossAxis:J,limiter:u||L?void 0:hS(st=>{if(!ie.current)return{};let{width:rn,height:un}=ie.current.getBoundingClientRect(),Wt=Mo(Vn(st.placement)),$n=Wt==="y"?rn:un,Bn=Wt==="y"?ee.left+ee.right:ee.top+ee.bottom;return{offset:$n/2+Bn/2}})},[_e,u,L,k,ee,I]);C==="shift"||I==="shift"||W==="center"?Z.push(Ae,pe):Z.push(pe,Ae),Z.push(xS({..._e,apply({elements:{floating:st},availableWidth:rn,availableHeight:un,rects:Wt}){if(!A.current)return;let $n=st.style;$n.setProperty(W6,`${rn}px`),$n.setProperty($6,`${un}px`);let Bn=tt(st).devicePixelRatio||1,{x:Mi,y:qe,width:kt,height:It}=Wt.reference,Co=(Math.round((Mi+kt)*Bn)-Math.round(Mi*Bn))/Bn,qo=(Math.round((qe+It)*Bn)-Math.round(qe*Bn))/Bn;$n.setProperty(V6,`${Co}px`),$n.setProperty(H6,`${qo}px`)}}),O6(st=>({element:ie.current||Le(st.elements.floating).createElement("div"),padding:ie.current?f:0}),[f]),{name:"transformOrigin",fn(st){let{elements:{floating:rn},middlewareData:un,placement:Wt,platform:$n,rects:Bn,y:Mi}=st,qe=Vn(Wt),kt=Jo(Wt),It=Mo(qe)==="y",Co=ie.current,qo=typeof i=="function"?i(G6(st,r,D)):i,Ai;if(!Co&&kt&&Math.abs(It?un.shift?.x||0:un.shift?.y||0)<=1)Ai=kt==="start"===(It&&$n.isRTL?.(rn)===!0)?"100%":"0%";else{let Sr=It?un.arrow?.x||0:un.arrow?.y||0,nd=It?Co?.clientWidth||0:Co?.clientHeight||0;Ai=`${Sr+nd/2}px`}let Os=qe==="top"||qe==="left"?`calc(100% + ${qo}px)`:`${-qo}px`;return J&&It&&Math.abs(un.shift?.y||0)>qo&&(Os=`${Bn.reference.y+Bn.reference.height/2-Mi}px`),rn.style.setProperty(F6,It?`${Ai} ${Os}`:`${Os} ${Ai}`),{}}},D6,v),K(()=>{!b&&y&&y.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,y]);let Ue=tr.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:G,elements:re,x:se,y:ne,middlewareData:ge,update:Ze,placement:ft,context:et,isPositioned:xt,floatingStyles:dn}=t({rootContext:y,open:h?b:void 0,placement:X,middleware:Z,strategy:o,whileElementsMounted:h?void 0:(...st)=>nf(...st,Ue),nodeId:S,externalTree:R}),{sideX:Go,sideY:ko}=ge.adaptiveOrigin||Bd,pn=xt?o:"fixed",so=tr.useMemo(()=>{let st;return xt?v?st={position:pn,[Go]:se,[ko]:ne}:st={...dn,position:pn}:st={position:pn,top:0,left:0},st[W6]="100vw",st[$6]="100vh",xt||(st.opacity=0),st},[v,pn,Go,se,ko,ne,dn,xt]),dt=tr.useRef(null);K(()=>{if(!b)return;let st=T.current,rn=typeof st=="function"?st():st,Wt=(q6(rn)?rn.current:rn)||null||null;Wt!==dt.current&&(G.setPositionReference(Wt),dt.current=Wt)},[b,G,O,T]),tr.useEffect(()=>{if(!b)return;let st=T.current;typeof st!="function"&&q6(st)&&st.current!==dt.current&&(G.setPositionReference(st.current),dt.current=st.current)},[b,G,O,T]),tr.useEffect(()=>{if(h&&b&&re.reference&&re.floating)return nf(re.reference,re.floating,Ze,Ue)},[h,b,re,Ze,Ue]);let ao=Vn(ft),Kt=Y6(r,ao,D),Ro=Jo(ft)||"center",wr=!!ge.hide?.referenceHidden;K(()=>{_&&b&&xt&&(ao!==z||$&&Ro!==W)&&B(ft)},[_,$,b,xt,ft,ao,Ro,z,W]);let vr=tr.useMemo(()=>({position:"absolute",top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),_r=ge.arrow?.centerOffset!==0;return tr.useMemo(()=>({positionerStyles:so,arrowStyles:vr,arrowRef:ie,arrowUncentered:_r,side:Kt,align:Ro,physicalSide:ao,anchorHidden:wr,refs:G,context:et,isPositioned:xt,update:Ze}),[so,vr,ie,_r,Kt,Ro,ao,wr,G,et,xt,Ze])}function q6(e){return e!=null&&"current"in e}var tr,W6,$6,ZS=p(()=>{"use strict";"use client";tr=l(H(),1);js();wn();Fe();Fa();pt();Qo();A6();Ld();L6();B6();KS();XS();W6=ex,$6=tx});function Vd(e){return e==="starting"?NN:Qe}var ox=p(()=>{"use strict";Gt();ec()});function rx(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ve("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Vd(o),r],stateAttributesMapping:li})}var JS=p(()=>{"use strict";"use client";Ce();Ye();ox()});function X6(e,t,n,o){let[r,i]=K6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Le(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-Soe)},[e,t,n]),Eh(e&&(!t||r),o)}var K6,Soe,Z6=p(()=>{"use strict";"use client";K6=l(H(),1);wn();u_();Fe();Soe=20});var J6,Q6,e8=p(()=>{"use strict";"use client";J6=l(H(),1);Ye();Q6=J6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ve("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var t8=p(()=>{"use strict"});var sRe,aRe,n8=p(()=>{"use strict";Ce();sRe=We.popupOpen,aRe=We.pressed});var o8=p(()=>{"use strict"});var cRe,dRe,pRe,QS=p(()=>{"use strict";Ce();cRe=We.popupOpen,dRe=j.startingStyle,pRe=j.endingStyle});var r8=p(()=>{"use strict";QS()});var mRe,gRe,hRe,bRe,ek=p(()=>{"use strict";Ce();mRe=j.open,gRe=j.closed,hRe=j.startingStyle,bRe=j.endingStyle});var tk=p(()=>{"use strict"});var yRe,wRe,vRe,_Re,SRe,nk=p(()=>{"use strict";Ce();yRe=j.open,wRe=j.closed,vRe=j.anchorHidden,_Re=j.side,SRe=j.align});var RRe,CRe,ERe,TRe,PRe,IRe,NRe,ok=p(()=>{"use strict";Ce();RRe=j.open,CRe=j.closed,ERe=j.startingStyle,TRe=j.endingStyle,PRe=j.side,IRe=j.align,NRe=j.anchorHidden});var ARe,ORe,LRe,DRe,rk=p(()=>{"use strict";Ce();ARe=j.open,ORe=j.closed,LRe=j.side,DRe=j.align});var d8=p(()=>{"use strict"});var p8=p(()=>{"use strict"});var Za=p(()=>{"use strict"});var u8=p(()=>{"use strict";t8();n8();qS();o8();r8();ek();tk();nk();ok();rk();p8();Za()});var f8,mf,m8=p(()=>{"use strict";"use client";f8=l(H(),1);kh();Ye();mf=f8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:u,buttonRef:f}=Xo({disabled:i,focusableWhenDisabled:s,native:a});return ve("button",t,{state:{disabled:i},ref:[n,f],props:[c,u]})})});var g8=p(()=>{"use strict"});var ix=p(()=>{"use strict";m8();g8()});var h8=p(()=>{"use strict"});function ax(){return sx.useContext(ik)}var sx,ik,lx=p(()=>{"use strict";"use client";sx=l(H(),1),ik=sx.createContext({disabled:!1})});function x8(e,t,n,o=!0,r,i){let[s,a]=b8.useState(),d=Mt(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return K(()=>{let m=e||t||c||!o?void 0:Aoe(n.current,d);s!==m&&a(m)}),f}function Aoe(e,t){let n=Ooe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function Ooe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var b8,y8=p(()=>{"use strict";"use client";b8=l(H(),1);Fe();Io()});var w8=p(()=>{"use strict"});var YRe,KRe,v8=p(()=>{"use strict";sn();YRe=ze.startingStyle,KRe=ze.endingStyle});var _8=p(()=>{"use strict";w8();h8();v8()});function cc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var cx=p(()=>{"use strict"});function lk(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function S8(e,t){let n=null;for(let o of e.keys())if(lk(o,t)){if(!o.validity.valid)return o;n??=o}return n}function k8(e){return{...ac,valid:!e,customError:e}}function ak(e){return e&&e.validationMessage?[e.validationMessage]:[]}function R8(e){let{elementRef:t,formRef:n}=Zn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Xt(),y=Ct(),b=Ys.useRef(null),x=mt(()=>new Map).current,w=Ys.useRef(0),S=Ys.useRef(null),v=Ys.useCallback((P,L)=>(x.set(P,L),()=>{x.delete(P)}),[x]),_=oe(()=>{let P=S8(x,t.current);return P&&x.get(P)?.controlRef.current||null}),R=oe(async(P,L=!1)=>{w.current+=1;let k=w.current;function N(z,W=a){let X=m.current??g;if(X==null)return;let ee=n.current.fields.get(X);if(!ee)return;let he=cc(z,W);n.current.fields.set(X,{...ee,validityData:he})}function M(z,W){let X=z.valid===!1?W:[];return{value:P,state:z,error:X[0]??"",errors:X,initialValue:i.initialValue}}function O(z,W){let X=z.validity.customError?z.validationMessage:"",ee=W.replace(/\r\n?/g,`
`);z.setCustomValidity(ee),S.current=[z,ee,X]}function T(){let z=S.current;S.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function A(z,W,X){let ee=M(z,W);N(ee,X),o(ee)}function F(z){let W=sk.reduce((ee,he)=>(ee[he]=z.validity[he],ee),{}),X=!1;for(let ee of sk)if(ee!=="valid"){if(ee==="valueMissing"&&W[ee])X=!0;else if(W[ee])return W}return X&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function D(){return x.size>0?S8(x,t.current):b.current}let V=D();function B(){return V=D(),V?.willValidate?F(V):k8(!1)}if(L){if(c.valid!==!1||!V)return;if(!V.validity.valueMissing){T();let z=D(),W=z?.validity.customError?ak(z):[];A(k8(W.length>0),W,!1);return}for(let z of sk)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&V.validity[z])return}y.clear(),T();let $=B(),U=ak(V),q=u();if(U.length===0||q){let z=Array.from(n.current.fields.values()).reduce((ee,he)=>(he.name&&(ee[he.name]=he.getValue()),ee),{}),W=r(P,z),X;if(typeof W=="object"&&W!==null&&"then"in W){if($.valid===!1?A($,U):(f==="onSubmit"||!i.state.customError)&&($.valid=null,A($,U)),X=await W,k!==w.current)return;$=B()}else X=W;U=X?[].concat(X).filter(Boolean):[],U.length>0?($.valid=!1,$.customError=!0,V?.willValidate&&O(V,U.join(`
`))):U=ak(V)}A($,U)}),C=oe((P,L=!1)=>{if(y.clear(),w.current+=1,L)return;let k=u();k&&P!==""&&s?y.start(s,()=>{R(P)}):R(P,!k)}),I=Ys.useCallback((P,L={})=>Rt(h(L),c.valid===!1&&!c.disabled&&!P?{"aria-invalid":!0}:Qe),[h,c.disabled,c.valid]);return Ys.useMemo(()=>({getValidationProps:I,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:_,commit:R,change:C}),[I,x,v,_,R,C])}var Ys,sk,ck=p(()=>{"use strict";"use client";Ys=l(H(),1);Gt();qn();pt();Gn();Lr();La();er();qs();cx();sk=Object.keys(ac)});var C8=p(()=>{"use strict"});var E8=p(()=>{"use strict";C8()});var T8=p(()=>{"use strict"});var P8=p(()=>{"use strict"});var dCe,pCe,I8=p(()=>{"use strict";sn();dCe=ze.startingStyle,pCe=ze.endingStyle});var N8=p(()=>{"use strict";P8();I8();_4();T8();v4()});function M8(e,t){let n=Mt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var A8=p(()=>{"use strict";"use client";Fe();Io()});function dx(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Xt(),d=oe(g=>{a(g),r?.(g)}),c=M8(t,d),u=s??n;function f(g){if(i){i(g,u);return}if(!u)return;let h=joe(g.currentTarget,u);Ke(h)&&zoe(h)}function m(g){let h=gt(g.nativeEvent);ai(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:u,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function joe(e,t){let n=e.getRootNode();for(;Ko(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Le(e).getElementById(t)}function zoe(e){e.focus({focusVisible:!0})}var dk=p(()=>{"use strict";"use client";At();wn();pt();$s();A8();Lr()});var Hd,O8,L8=p(()=>{"use strict";"use client";Hd=l(H(),1);cd();Ba();Ye();sn();O8=Hd.memo(Hd.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Hd.useRef(null),{transitionStatus:u,setMounted:f}=Bi(a),g=ve("span",t,{ref:[n,c],state:{selected:a,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Po});return To({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var D8=p(()=>{"use strict"});var B8=p(()=>{"use strict"});var PCe,ICe,V8=p(()=>{"use strict";Ce();PCe=We.popupOpen,ICe=We.pressed});var MCe,ACe,H8=p(()=>{"use strict";sn();MCe=ze.startingStyle,ACe=ze.endingStyle});var F8=p(()=>{"use strict";D8();qS();B8();V8();ek();tk();nk();ok();rk();d8();H8();QS();Za()});var pk=p(()=>{"use strict"});function z8(e){let t=px.useContext(qoe);if(t===void 0&&!e)throw new Error(rt(69));return t}var px,qoe,U8=p(()=>{"use strict";"use client";bn();px=l(H(),1),qoe=px.createContext(void 0)});function ux(e){let[t,n]=W8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var W8,uk=p(()=>{"use strict";"use client";W8=l(H(),1)});function fk(e){let t=yn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Ua(n)!==i||Ua(o)!==s)&&(n=i,o=s),{width:n,height:o}}var $8=p(()=>{"use strict";js();At()});var gf,hf,mk=p(()=>{"use strict";gf="--popup-width",hf="--popup-height"});function Y8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=ld(t,!0),u=co(),f=gx.useRef(null),m=oe(i),g=oe(s),h=gx.useMemo(()=>Yoe(a,d),[a,d]);K(()=>{if(!r){f.current=null;return}if(!t||!n)return;let y=q8(t,h);gk(t,"auto");let b=mx(t,"position","static"),x=mx(t,"transform","none"),w=mx(t,"scale","1"),S=q8(n,{[ex]:"max-content",[tx]:"max-content"});function v(){b(),x(),S(),w()}if(m?.(),f.current===null){fx(n,"max-content");let I=fk(t);return f.current=I,fx(n,I),v(),g?.(null,I),y}fx(n,"max-content");let _=f.current,R=fk(t);f.current=R,gk(t,_),v(),g?.(_,R),fx(n,R);let C=new AbortController;return u.request(()=>{gk(t,R),c(()=>{t.style.setProperty(gf,"auto"),t.style.setProperty(hf,"auto")},C.signal)}),()=>{C.abort(),u.cancel(),y()}},[o,t,n,c,u,r,m,g,h])}function Yoe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Qe:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function mx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function q8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(mx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Je}function gk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(gf,n),e.style.setProperty(hf,o)}function fx(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(j6,n),e.style.setProperty(z6,o)}var gx,K8=p(()=>{"use strict";"use client";gx=l(H(),1);Di();Fe();pt();Gt();ph();$8();mk();XS()});var X8,Z8,hx,J8=p(()=>{"use strict";"use client";X8=l(H(),1);Ld();Z8=l(E(),1),hx=function(t){let{direction:n="ltr"}=t,o=X8.useMemo(()=>({direction:n}),[n]);return(0,Z8.jsx)(GS.Provider,{value:o,children:t.children})}});var Q8=p(()=>{"use strict";J8();Ld()});var bx=p(()=>{"use strict";Q8()});var e7,t7=p(()=>{"use strict";wn();js();KS();e7={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=tt(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Bd};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let w=Le(r);m={width:w.documentElement.clientWidth,height:w.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=Vn(a),h=t,y=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(y=m.height-(n+o.height));let b=g==="left"?"right":Bd.sideX,x=g==="top"?"bottom":Bd.sideY;return{x:h,y,data:{sideX:b,sideY:x}}}}});var n7,o7=p(()=>{"use strict";n7="data-activation-direction"});function a7(e){let{store:t,side:n,children:o}=e,r=Zi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),m=ux(a?i:null),g=Joe(s,d),h=jn.useRef(null),[y,b]=jn.useState(null),[x,w]=jn.useState(null),S=jn.useRef(null),v=jn.useRef(null),_=ld(S,!0),R=co(),C=jn.useRef(null),[I,P]=jn.useState(null),[L,k]=jn.useState(!1);K(()=>(t.set("adaptiveOrigin",e7),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let N=oe(()=>{S.current?.style.setProperty("animation","none"),S.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),M=oe(V=>{S.current?.style.removeProperty("animation"),S.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),V&&P(V)}),O=oe(()=>{C.current?.abort();let V=new AbortController;C.current=V,_(()=>{b(null),P(null),h.current=null},V.signal)}),T=jn.useRef(null);K(()=>{(!a||!c)&&(T.current=null)},[a,c]),K(()=>{if(a&&i&&m&&i!==m&&T.current!==i&&h.current){b(h.current),k(!0);let V=Zoe(m,i);w(V),T.current=i}},[a,i,m]),K(()=>{y!=null&&(C.current?.abort(),k(!0),R.request(()=>{i7.flushSync(()=>{k(!1)}),O()}))},[g,y,O,R]),K(()=>{let V=S.current;if(!V)return;let B=Le(V).createElement("div");for(let $ of Array.from(V.childNodes))B.appendChild($.cloneNode(!0));h.current=B});let A=y!=null,F;A?F=(0,Fd.jsxs)(jn.Fragment,{children:[(0,Fd.jsx)("div",{"data-previous":!0,inert:Ad(!0),ref:v,style:{...I?{[gf]:`${I.width}px`,[hf]:`${I.height}px`}:null,position:"absolute"},"data-ending-style":L?void 0:""},"previous"),(0,Fd.jsx)("div",{"data-current":!0,ref:S,"data-starting-style":L?"":void 0,children:o},g)]}):F=(0,Fd.jsx)("div",{"data-current":!0,ref:S,children:o},g),K(()=>{let V=v.current;!V||!y||V.replaceChildren(...Array.from(y.childNodes))},[y]),Y8({popupElement:u,positionerElement:f,mounted:c,content:d,onMeasureLayout:N,onMeasureLayoutComplete:M,side:n,direction:r});let D={activationDirection:Xoe(x),transitioning:A};return{children:F,state:D}}function Xoe(e){if(e)return`${r7(e.horizontal,5,"right","left")} ${r7(e.vertical,5,"down","up")}`}function r7(e,t,n,o){return e>t?n:e<-t?o:""}function Zoe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Joe(e,t){let[n,o]=jn.useState(0),r=jn.useRef(e),i=jn.useRef(t),s=jn.useRef(!1);return K(()=>{let a=r.current,d=i.current,c=e!==a,u=t!==d;c?(o(f=>f+1),s.current=!u):s.current&&u&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var jn,i7,Fd,s7,l7=p(()=>{"use strict";"use client";jn=l(H(),1),i7=l(Rr(),1);Ub();Di();uk();Fe();pt();wn();ph();K8();bx();t7();mk();o7();Fd=l(E(),1),s7={activationDirection:e=>e?{[n7]:e}:null}});function xx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var hk=p(()=>{"use strict"});var c7=p(()=>{"use strict"});var x5e,y5e,w5e,v5e,bk=p(()=>{"use strict";Ce();x5e=j.open,y5e=j.closed,w5e=j.side,v5e=j.align});var S5e,k5e,R5e,C5e,xk=p(()=>{"use strict";Ce();S5e=j.open,k5e=j.closed,R5e=j.startingStyle,C5e=j.endingStyle});var T5e,P5e,yk=p(()=>{"use strict";sn();T5e=ze.startingStyle,P5e=ze.endingStyle});var wk=p(()=>{"use strict"});var vk=p(()=>{"use strict"});var N5e,M5e,A5e,O5e,L5e,D5e,_k=p(()=>{"use strict";Ce();N5e=j.open,M5e=j.closed,A5e=j.startingStyle,O5e=j.endingStyle,L5e=j.side,D5e=j.align});var Sk=p(()=>{"use strict"});var V5e,H5e,F5e,j5e,z5e,kk=p(()=>{"use strict";Ce();V5e=j.open,H5e=j.closed,F5e=j.anchorHidden,j5e=j.side,z5e=j.align});var Rk=p(()=>{"use strict"});var W5e,$5e,Ck=p(()=>{"use strict";sn();W5e=ze.startingStyle,$5e=ze.endingStyle});var q5e,Y5e,w7=p(()=>{"use strict";Ce();q5e=We.popupOpen,Y5e=We.pressed});var v7=p(()=>{"use strict"});var _7=p(()=>{"use strict"});var X5e,Ek=p(()=>{"use strict";Ce();X5e=We.popupOpen});var k7=p(()=>{"use strict"});var R7=p(()=>{"use strict"});var C7=p(()=>{"use strict";c7();bk();xk();pk();yk();wk();vk();_k();Sk();kk();Rk();Ck();w7();v7();_7();Za();Ek();k7();R7()});var E7=p(()=>{"use strict"});var Q5e,eEe,T7=p(()=>{"use strict";Ce();Q5e=We.popupOpen,eEe=We.pressed});var P7=p(()=>{"use strict";E7();T7();xk();Sk();kk();_k();bk();wk();pk();yk();vk();Rk();Ck();Ek();Za()});function I7(){return yx.useContext(are)??lre}var yx,are,lre,N7=p(()=>{"use strict";"use client";yx=l(H(),1),are=yx.createContext(void 0),lre={disableStyleElements:!1}});var M7=p(()=>{"use strict"});var A7,O7=p(()=>{"use strict";"use client";Rd();wA();A7=Qu(function(t){return yA("dialog",t)})});var Jn={};$t(Jn,{Backdrop:()=>_A,Close:()=>RA,Description:()=>TA,Handle:()=>cf,Popup:()=>DA,Portal:()=>jA,Root:()=>A7,Title:()=>WA,Trigger:()=>ZA,Viewport:()=>e6,createHandle:()=>n6});var L7=p(()=>{"use strict";SA();CA();PA();BA();zA();O7();t6();$A();JA();o6()});var xEe,Tk=p(()=>{"use strict";Ce();xEe=We.popupOpen});var Ja=p(()=>{"use strict";L7();OS();$b();Fb();jb();DS();Tk()});var B7=p(()=>{"use strict"});var V7=p(()=>{"use strict"});var vEe,_Ee,SEe,kEe,H7=p(()=>{"use strict";Ce();vEe=j.open,_Ee=j.closed,SEe=j.startingStyle,kEe=j.endingStyle});function dc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var Pk=p(()=>{"use strict"});var EEe,TEe,F7=p(()=>{"use strict";Ce();EEe=j.open,TEe=j.closed});var j7=p(()=>{"use strict"});var z7=p(()=>{"use strict"});var IEe,NEe,MEe,AEe,U7=p(()=>{"use strict";Ce();IEe=j.open,NEe=j.closed,MEe=j.startingStyle,AEe=j.endingStyle});var LEe,DEe,BEe,VEe,W7=p(()=>{"use strict";Ce();LEe=j.open,DEe=j.closed,BEe=j.startingStyle,VEe=j.endingStyle});var $7=p(()=>{"use strict";z7();V7();U7();B7();H7();F7();j7();W7();Tk();$b()});function vx(e=!1){let t=wx.useContext(bre);if(!t&&!e)throw new Error(rt(86));return t}var wx,bre,Ik=p(()=>{"use strict";"use client";bn();wx=l(H(),1),bre=wx.createContext(void 0)});var Qa,G7,_x,q7=p(()=>{"use strict";"use client";Qa=l(H(),1);pt();Gn();Io();Lr();G7=l(E(),1),_x=function(t){let n=Mt(),[o,r]=Qa.useState(n),[i,s]=Qa.useState(),[a,d]=Qa.useState([]),c=o===void 0?n:o,u=mt(()=>new Map),{messageIds:f}=Xt(),m=oe((b,x)=>{let w=u.current;x===void 0?w.delete(b):w.set(b,x),r(S=>{if(w.size===0)return S;let v;for(let _ of w.values()){if(_===S)return S;v===void 0&&(v=_)}return v})}),g=oe(()=>{u.current.size===0&&r(n)}),h=Qa.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),y=Qa.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,G7.jsx)(WS.Provider,{value:y,children:t.children})}});var Nk=p(()=>{"use strict";q7()});function Y7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:u}=Zn(),f=Sx.useRef(null),m=Sx.useRef(null),g=Sx.useRef(!1),h=oe(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function y(_){return _.value===void 0?h():_.value}let b=oe(()=>{let _=m.current;if(r.current=!0,!_){n(c.value);return}n(y(_))});function x(){let _=m.current;!_||!_.id||u.current.fields.set(_.id,{getValue:h,name:i??_.name,controlRef:_.controlRef,validityData:cc(c,o),validate:b})}function w(_=m.current?.id){_&&u.current.fields.delete(_)}function S(_){if(g.current)return;g.current=!0;let R=y(_);d(C=>C.initialValue===R?C:{...C,initialValue:R})}K(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),u.current.fields.set(_.id,{getValue:h,name:i??_.name,controlRef:_.controlRef,validityData:cc(c,o),validate:b}))},[u,h,o,i,s,b,c]),K(()=>{let _=u.current.fields;return()=>{let R=m.current?.id;R&&_.delete(R)}},[u]);let v=oe((_,R)=>{if(!R){f.current===_&&(f.current=null,t(void 0,!0),w(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,I=f.current;I&&I!==_&&t(void 0,!0),f.current=_,m.current=R,i||s(R.name),a.current=R.id,C&&C!==R.id&&w(C),S(R),x()});return[b,v]}var Sx,K7=p(()=>{"use strict";"use client";Sx=l(H(),1);Fe();pt();cx();qs()});var _n,kx,xre,X7,Z7=p(()=>{"use strict";"use client";_n=l(H(),1);Fe();pt();mo();er();Ik();qs();Nk();Ye();ck();K7();kx=l(E(),1),xre=_n.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Zn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:u=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:y,actionsRef:b,style:x,...w}=t,S=vx(!0)?.disabled,v=oe(d||(()=>null)),_=S||m,[R,C]=_n.useState(!1),[I,P]=_n.useState(!1),[L,k]=_n.useState(!1),[N,M]=_n.useState(!1),O=_n.useRef(void 0),T=h??I,A=y??R,F=_n.useRef(T),D=_n.useRef(void 0),[V,B]=_n.useState(),$=f??V;K(()=>{h!==void 0&&(F.current=h)},[h]);let U=oe(Y=>{h===void 0&&(Y&&(F.current=!0),P(Y))}),q=oe(Y=>{y===void 0&&C(Y)}),z=oe(()=>u==="onChange"||u==="onSubmit"&&i.current>0),W=$&&Object.hasOwn(o,$)?o[$]:null,X=!!(Array.isArray(W)?W.length:W),ee=g===!0||X,[he,te]=_n.useState({state:ac,error:"",errors:[],value:null,initialValue:null}),ye=!ee&&(_?null:he.state.valid),ke=_n.useMemo(()=>({disabled:_,touched:A,dirty:T,valid:ye,filled:L,focused:N}),[_,A,T,ye,L,N]),le=R8({setValidityData:te,validate:v,validityData:he,validationDebounceTime:c,invalid:ee,markedDirtyRef:F,state:ke,shouldValidateOnChange:z,validationMode:u,registeredFieldIdRef:D}),[_e,ie]=Y7({change:le.change,commit:le.commit,invalid:ee,markedDirtyRef:F,name:f,setRegisteredFieldName:B,registeredFieldIdRef:D,setValidityData:te,validityData:he});_n.useImperativeHandle(b,()=>({validate:_e}),[_e]);let ue=_n.useMemo(()=>({invalid:ee,name:$,validityData:he,setValidityData:te,disabled:_,setTouched:q,setDirty:U,setFilled:k,setFocused:M,focusOwnerRef:O,validationMode:u,shouldValidateOnChange:z,state:ke,registerFieldControl:ie,validation:le}),[ee,$,he,_,q,U,k,M,u,z,ke,ie,le]),de=ve("div",t,{ref:n,state:ke,props:w,stateAttributesMapping:mn});return(0,kx.jsx)(US.Provider,{value:ue,children:de})}),X7=_n.forwardRef(function(t,n){return(0,kx.jsx)(_x,{children:(0,kx.jsx)(xre,{...t,ref:n})})})});var bf,J7,Q7=p(()=>{"use strict";"use client";bf=l(H(),1);mo();er();Ye();Lr();dk();lx();J7=bf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Ot(!1),u=ax(),{labelId:f}=Xt(),m={...c.state,disabled:c.disabled||u.disabled},g=bf.useRef(null),h=dx({id:f??s,native:a});return ve("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:mn})})});var pc,Mk,yre,eO,tO=p(()=>{"use strict";"use client";pc=l(H(),1);Fe();mo();Lr();er();qs();Ye();Io();Ba();sn();cd();Mk=l(E(),1),yre={...mn,...Po},eO=pc.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Mt(r),{validityData:u,state:f,name:m}=Ot(!1),{setMessageIds:g}=Xt(),{errors:h}=Zn(),y=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(y)?y.length:y),x=typeof s=="string",w=!1;s===!0?w=!0:f.disabled?w=!1:x?w=!!u.state[s]:w=b||u.state.valid===!1;let{mounted:S,transitionStatus:v,setMounted:_}=Bi(w);K(()=>{if(!(!w||!c))return g(A=>A.concat(c)),()=>{g(A=>A.filter(F=>F!==c))}},[w,c,g]);let R=pc.useRef(null),[C,I]=pc.useState(null),[P,L]=pc.useState(null),k=u.error;!x&&b?k=y:u.errors.length>1&&(k=u.errors);let N=k;Array.isArray(k)&&(N=k.length>1?(0,Mk.jsx)("ul",{children:k.map(A=>(0,Mk.jsx)("li",{children:A},A))}):k[0]);let M=Array.isArray(k)?JSON.stringify(k):k;w&&M!==P&&(L(M),I(N)),To({open:w,ref:R,onComplete(){w||_(!1)}});let O={...f,transitionStatus:v},T=ve("div",t,{ref:[n,R],state:O,props:[{id:c,children:w?N:C},d],stateAttributesMapping:yre,enabled:S});return S?T:null})});var nO,oO,rO=p(()=>{"use strict";"use client";nO=l(H(),1);Fe();mo();Lr();er();Io();Ye();lx();oO=nO.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Mt(r),c=Ot(!1),u=ax(),{setMessageIds:f}=Xt(),m={...c.state,disabled:c.disabled||u.disabled};return K(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(y=>y!==d))}},[d,f]),ve("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:mn})})});var Rx,iO,sO=p(()=>{"use strict";"use client";Rx=l(H(),1);Fe();pt();qn();mo();Jb();uf();qs();Lr();ff();er();Ye();Od();Bt();Vt();iO=Rx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:u,autoFocus:f=!1,style:m,...g}=t,{state:h,name:y,disabled:b,setTouched:x,setDirty:w,validityData:S,setFilled:v,validationMode:_,validation:R}=Ot(),{clearErrors:C,elementRef:I,submitCountRef:P}=Zn(),L=b||d,k=y??s,N={...h,disabled:L},{labelId:M}=Xt(),O=Xa({id:i}),T=a!==void 0,A=a==null?void 0:String(a),F=oe(()=>R.inputRef.current?.value);Ka(R.inputRef,O,A,F,!L,s),K(()=>{let U=A??R.inputRef.current?.value;U!==void 0&&v(U!=="")},[A,u,R.inputRef,v]),Xi(A,()=>{A!==void 0&&(C(k),w(A!==(S.initialValue??"")),R.change(A))});let D=Rx.useRef(null),V=Dd(L,D),B=Ct();return ve("input",t,{ref:[n,D],state:N,props:[{id:O,disabled:L,name:k,ref:R.inputRef,"aria-labelledby":M,autoFocus:f,...T?{value:a}:{defaultValue:u},onChange(U){let q=U.currentTarget.value,z=Re(xe.none,U.nativeEvent);c?.(q,z),!T&&(w(q!==(S.initialValue??"")),v(q!==""),!U.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(k),R.change(q)))},onFocus(){V(!0)},onBlur(U){if(x(!0),V(!1),_==="onBlur"){let q=U.currentTarget.value;R.commit(q),T&&queueMicrotask(()=>{let z=R.inputRef.current?.value;z!==void 0&&z!==q&&z!==(S.initialValue??"")&&R.commit(z)})}},onKeyDown(U){if(U.currentTarget.tagName==="INPUT"&&U.key==="Enter"){x(!0);let q=U.currentTarget.value,z=U.currentTarget.form;if(z&&z===I.current&&!U.defaultPrevented){let W=U.currentTarget,X=P.current;B.start(0,()=>{P.current===X&&R.commit(W.value)})}else R.commit(q)}}},g,U=>R.getValidationProps(L,U)],stateAttributesMapping:mn})})});var xf,aO,lO,cO=p(()=>{"use strict";"use client";xf=l(H(),1);mo();cx();cd();aO=l(E(),1),lO=function(t){let{children:n}=t,{validityData:o,invalid:r}=Ot(!1),i=xf.useMemo(()=>cc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Bi(s),d=xf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,aO.jsx)(xf.Fragment,{children:n(d)})}});var Cx,Ak,dO,pO=p(()=>{"use strict";"use client";Cx=l(H(),1);mo();er();Ye();lx();Nk();Ak=l(E(),1),dO=Cx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Ot(!1),u=c||s,f={...d,disabled:u},m=Cx.useMemo(()=>({disabled:u}),[u]),g=ve("div",t,{ref:n,state:f,props:a,stateAttributesMapping:mn});return(0,Ak.jsx)(_x,{children:(0,Ak.jsx)(ik.Provider,{value:m,children:g})})})});var Zt={};$t(Zt,{Control:()=>iO,Description:()=>oO,Error:()=>eO,Item:()=>dO,Label:()=>J7,Root:()=>X7,Validity:()=>lO});var uO=p(()=>{"use strict";Z7();Q7();tO();rO();sO();cO();pO()});var fO=p(()=>{"use strict"});var mO=p(()=>{"use strict"});var hTe,bTe,gO=p(()=>{"use strict";sn();hTe=ze.startingStyle,bTe=ze.endingStyle});var hO=p(()=>{"use strict"});var bO=p(()=>{"use strict"});var Br=p(()=>{"use strict";uO();fO();mO();gO();hO();zS();bO()});var xO=p(()=>{"use strict"});var yO=p(()=>{"use strict"});var wO=p(()=>{"use strict";xO();yO()});var vO=p(()=>{"use strict"});var _O,SO,yf,kO=p(()=>{"use strict";"use client";_O=l(H(),1);Br();SO=l(E(),1),yf=_O.forwardRef(function(t,n){return(0,SO.jsx)(Zt.Control,{ref:n,...t})})});var RO=p(()=>{"use strict"});var Ex=p(()=>{"use strict";kO();RO()});var Ok,CO=p(()=>{"use strict";Ok="data-composite-item-active"});function EO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:m=Er}=e,[g,h]=uc.useState(0),y=o!=null,b=uc.useRef(null),x=Eo(b,d),w=uc.useRef([]),S=uc.useRef(!1),v=uc.useRef(null),_=s??g,R=oe((k,N=!1)=>{if(v.current=w.current[k]??null,(a??h)(k),N){let M=w.current[k];ES(b.current,M,i,n)}}),C=oe(k=>{if(k.size===0)return;if(S.current){let T=w.current,A=T.indexOf(v.current);if(A===-1){let F=T[_];!F||Us(T,_,f)?R(Tre(T,f)):v.current=F}else A!==_&&R(A);return}S.current=!0;let N=Array.from(k.keys()),M=N.find(T=>T?.hasAttribute(Ok))??null,O=M?k.get(M)?.index??-1:-1;if(O!==-1)R(O);else if(Us(N,_,f)){let T=Wa(N,{disabledIndices:f});zs(N,T)||R(T)}ES(b.current,M,i,n)});K(()=>{if(f==null||s!=null||!S.current)return;let k=w.current;if(Us(k,_,f)){let N=Wa(k,{disabledIndices:f});zs(k,N)||R(N)}},[f,s,_,w,R]);let I=oe((k,N,M)=>r?r(k,N,M,w):M),P=oe(k=>{let N=k.key===Vb||k.key===Hb;if(!Md.has(k.key)||!c&&N||Pre(k,m)||!b.current)return;let O=i==="rtl",T=O?Db:Bb,A=O?Bb:Db,F=n==="vertical"?Lb:T,D=n==="vertical"?Ob:A,V=gt(k.nativeEvent);if(V!=null&&CS(V)&&!xx(V)){let W=V.selectionStart,X=V.selectionEnd,ee=V.value;if(W==null||k.shiftKey||W!==X||k.key!==D&&W<ee.length||k.key!==F&&W>0)return}let B=_,$=Zl(w,f),U=xd(w,f);o!=null&&(B=o({disabledIndices:f,elementsRef:w,event:k,highlightedIndex:_,loopFocus:t,maxIndex:U,minIndex:$,onLoop:I,orientation:n,rtl:O}));let q=n!=="vertical"&&k.key===T||n!=="horizontal"&&k.key===Lb,z=n!=="vertical"&&k.key===A||n!=="horizontal"&&k.key===Ob;c&&(k.key===Vb?B=$:k.key===Hb&&(B=U)),B===_&&(q||z)&&(t&&B===U&&q?(B=$,r&&(B=r(k,_,B,w))):t&&B===$&&z?(B=U,r&&(B=r(k,_,B,w))):B=Wa(w.current,{startingIndex:B,decrement:z,disabledIndices:f})),B!==_&&!zs(w.current,B)&&(u&&k.stopPropagation(),(y||N||q||z)&&k.preventDefault(),R(B,!0),queueMicrotask(()=>{w.current[B]?.focus()}))});return{props:{ref:x,onFocus(k){let N=b.current,M=gt(k.nativeEvent);!N||M==null||!CS(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:P},highlightedIndex:_,onHighlightedIndexChange:R,elementsRef:w,onMapChange:C,relayKeyboardEvent:P}}function Tre(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Us(e,o,t))){if(r.hasAttribute(Ok))return o;n===-1&&(n=o)}}return Math.max(n,0)}function Pre(e,t){for(let n of NA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var uc,TO=p(()=>{"use strict";"use client";uc=l(H(),1);hk();pt();Fl();Fe();Gt();rf();CO();$s()});function IO(e){let{render:t,className:n,style:o,refs:r=Er,props:i=Er,state:s=Qe,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:u,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:y,stopEventPropagation:b=!0,rootRef:x,disabledIndices:w,modifierKeys:S,highlightItemOnHover:v=!1,tag:_="div",...R}=e,C=Zi(),{props:I,highlightedIndex:P,onHighlightedIndexChange:L,elementsRef:k,onMapChange:N,relayKeyboardEvent:M}=EO({grid:f,loopFocus:m,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:w,modifierKeys:S}),O=ve(_,e,{state:s,ref:r,props:[I,...i,R],stateAttributesMapping:a}),T=PO.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:L,highlightItemOnHover:v,relayKeyboardEvent:M}),[P,L,v,M]);return(0,Lk.jsx)(J0.Provider,{value:T,children:(0,Lk.jsx)(mh,{elementsRef:k,onMapChange:A=>{y?.(A),N(A)},children:O})})}var PO,Lk,NO=p(()=>{"use strict";"use client";PO=l(H(),1);Gt();K0();TO();Q0();Ye();Ld();Lk=l(E(),1)});var MO=p(()=>{"use strict"});var AO=p(()=>{"use strict";MO()});var OO=p(()=>{"use strict"});var LO=p(()=>{"use strict";OO()});var DO=p(()=>{"use strict"});var BO=p(()=>{"use strict"});var $Te,GTe,qTe,YTe,VO=p(()=>{"use strict";Ce();$Te=j.open,GTe=j.closed,qTe=j.startingStyle,YTe=j.endingStyle});var HO=p(()=>{"use strict"});var XTe,ZTe,FO=p(()=>{"use strict";Ce();XTe=We.popupOpen,ZTe=We.pressed});var QTe,ePe,tPe,nPe,oPe,jO=p(()=>{"use strict";Ce();QTe=j.open,ePe=j.closed,tPe=j.anchorHidden,nPe=j.side,oPe=j.align});var iPe,sPe,aPe,lPe,zO=p(()=>{"use strict";Ce();iPe=j.open,sPe=j.closed,aPe=j.startingStyle,lPe=j.endingStyle});var dPe,pPe,uPe,fPe,mPe,gPe,hPe,UO=p(()=>{"use strict";Ce();dPe=j.open,pPe=j.closed,uPe=j.startingStyle,fPe=j.endingStyle,mPe=j.anchorHidden,gPe=j.side,hPe=j.align});var xPe,yPe,wPe,vPe,WO=p(()=>{"use strict";Ce();xPe=j.open,yPe=j.closed,wPe=j.side,vPe=j.align});var $O=p(()=>{"use strict"});var SPe,GO=p(()=>{"use strict";Ce();SPe=We.popupOpen});var qO=p(()=>{"use strict";HO();VO();FO();DO();jO();zO();BO();UO();WO();$O();GO()});var YO=p(()=>{"use strict"});var KO=p(()=>{"use strict"});var XO=p(()=>{"use strict"});var ZO=p(()=>{"use strict"});var JO=p(()=>{"use strict"});var QO=p(()=>{"use strict"});var eL=p(()=>{"use strict"});var tL=p(()=>{"use strict"});var nL=p(()=>{"use strict";YO();KO();XO();ZO();JO();QO();eL();tL()});var oL=p(()=>{"use strict"});var rL=p(()=>{"use strict"});var iL=p(()=>{"use strict"});var sL=p(()=>{"use strict";oL();rL();iL();Za()});var aL=p(()=>{"use strict"});var TPe,PPe,lL=p(()=>{"use strict";Ce();TPe=We.popupOpen,PPe=We.pressed});var cL=p(()=>{"use strict"});var NPe,MPe,APe,OPe,LPe,dL=p(()=>{"use strict";Ce();NPe=j.open,MPe=j.closed,APe=j.anchorHidden,OPe=j.side,LPe=j.align});var pL=p(()=>{"use strict"});var BPe,VPe,HPe,FPe,jPe,zPe,uL=p(()=>{"use strict";Ce();BPe=j.open,VPe=j.closed,HPe=j.startingStyle,FPe=j.endingStyle,jPe=j.side,zPe=j.align});var WPe,$Pe,GPe,qPe,fL=p(()=>{"use strict";Ce();WPe=j.open,$Pe=j.closed,GPe=j.side,qPe=j.align});var KPe,XPe,ZPe,JPe,mL=p(()=>{"use strict";Ce();KPe=j.open,XPe=j.closed,ZPe=j.startingStyle,JPe=j.endingStyle});var gL=p(()=>{"use strict"});var hL=p(()=>{"use strict"});var bL=p(()=>{"use strict";aL();lL();cL();dL();pL();uL();fL();mL();gL();hL()});var Tx,xL,yL,wL,vL=p(()=>{"use strict";"use client";Tx=l(H(),1),xL=l(Rr(),1);Kh();yL=l(E(),1),wL=Tx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:u}=Yh({container:r,ref:n,componentProps:t,elementProps:d});return!u&&!c?null:(0,yL.jsxs)(Tx.Fragment,{children:[u,c&&xL.createPortal(o,c)]})})});var _L=p(()=>{"use strict"});var oIe,SL=p(()=>{"use strict";Ce();oIe=We.popupOpen});var kL=p(()=>{"use strict"});var iIe,sIe,aIe,lIe,cIe,RL=p(()=>{"use strict";Ce();iIe=j.open,sIe=j.closed,aIe=j.anchorHidden,lIe=j.side,cIe=j.align});var pIe,uIe,fIe,mIe,gIe,hIe,CL=p(()=>{"use strict";Ce();pIe=j.open,uIe=j.closed,fIe=j.startingStyle,mIe=j.endingStyle,gIe=j.side,hIe=j.align});var xIe,yIe,wIe,vIe,EL=p(()=>{"use strict";Ce();xIe=j.open,yIe=j.closed,wIe=j.side,vIe=j.align});var SIe,kIe,RIe,CIe,TL=p(()=>{"use strict";Ce();SIe=j.open,kIe=j.closed,RIe=j.startingStyle,CIe=j.endingStyle});var PL=p(()=>{"use strict"});var IL=p(()=>{"use strict"});var NL=p(()=>{"use strict";_L();SL();kL();RL();CL();EL();TL();PL();IL()});var ML=p(()=>{"use strict"});var AL=p(()=>{"use strict"});var OL=p(()=>{"use strict"});var LL=p(()=>{"use strict"});var DL=p(()=>{"use strict"});var BL=p(()=>{"use strict"});var VL=p(()=>{"use strict";AL();ML();OL();LL();DL();BL()});var HL=p(()=>{"use strict"});var Dk,FL,jL=p(()=>{"use strict";"use client";Dk=l(H(),1),FL=Dk.createContext(void 0)});var zL=p(()=>{"use strict"});var NIe,MIe,UL=p(()=>{"use strict";sn();NIe=ze.startingStyle,MIe=ze.endingStyle});var WL=p(()=>{"use strict";zL();HL();UL()});var pi,Bk,Tie,Vk,$L=p(()=>{"use strict";"use client";pi=l(H(),1);uh();Fe();Fl();pt();Io();$s();rf();NO();mo();uf();er();ck();Ik();qs();Lr();Od();jL();Bk=l(E(),1),Tie=[RS],Vk=pi.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:u,form:f,name:m,inputRef:g,id:h,style:y,...b}=t,{setTouched:x,setFocused:w,validationMode:S,name:v,disabled:_,state:R,validation:C,setDirty:I,setFilled:P,validityData:L}=Ot(),{labelId:k}=Xt(),{clearErrors:N,elementRef:M}=Zn(),O=vx(!0),T=_||i,A=v??m,F=Mt(h),[D,V]=Ul({controlled:c,default:u,name:"RadioGroup",state:"value"}),[B,$]=pi.useState(!1),U=oe((de,Y)=>{d?.(de,Y),!Y.isCanceled&&V(de)}),q=C.getInputControl,z=pi.useMemo(()=>({get current(){return q()}}),[q]),W=pi.useRef(null),X=pi.useRef(null),ee=Eo(W,g),he=pi.useRef(ee),te=oe(de=>{W.current===de&&he.current===ee||(he.current=ee,ee?.(de))});K(()=>{te(W.current)},[ee,te]);let ye=oe(de=>{if(de){if(!de.disabled){X.current||(X.current=de);let Y=W.current;(de.checked||Y==null||Y.disabled)&&te(de)}return()=>{X.current===de&&(X.current=null),W.current===de&&te(null)}}}),ke=oe(()=>{let de=M.current;if(!de)return D??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&lk(Y,de))return D??null;return null});Ka(z,F,D??null,ke,!T,m),Xi(D,()=>{N(A),I(D!==L.initialValue),P(D!=null),C.change(D);let de=X.current;D==null&&de&&!de.disabled&&te(de)});let le=k??O?.legendId,_e={...R,disabled:T??!1,required:a??!1,readOnly:s??!1},ie=pi.useMemo(()=>({checkedValue:D,disabled:T,form:f,validation:C,name:A,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:U,setTouched:$,touched:B}),[D,T,f,C,A,s,ye,a,U,$,B]),ue={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":T||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(de){Se(de.currentTarget,de.relatedTarget)||($(!1),x(!0),w(!1),S==="onBlur"&&C.commit(D))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&$(!0)}};return(0,Bk.jsx)(FL.Provider,{value:ie,children:(0,Bk.jsx)(IO,{render:o,className:r,style:y,state:_e,props:[ue,b,de=>C.getValidationProps(T??!1,de)],refs:[n],stateAttributesMapping:mn,enableHomeAndEndKeys:!1,modifierKeys:Tie})})})});var GL=p(()=>{"use strict"});var Hk=p(()=>{"use strict";$L();GL()});var qL,Px,wf,Fk=p(()=>{"use strict";qL=l(E(),1),Px="base-ui-disable-scrollbar",wf={className:Px,getElement(e){return(0,qL.jsx)("style",{nonce:e,href:Px,precedence:"base-ui:low",children:`.${Px}{scrollbar-width:none}.${Px}::-webkit-scrollbar{display:none}`})}}});var YL=p(()=>{"use strict"});var KL=p(()=>{"use strict"});var XL=p(()=>{"use strict"});function jd(e,t){return Math.max(0,e-t)}function zd(e,t){if(t<=0)return 0;let n=dc(e,0,t),o=n,r=t-n,i=o<=nr,s=r<=nr;return i&&s?o<=r?0:t:i?0:s?t:n}var nr,Ix=p(()=>{"use strict";Pk();nr=1});var ZL=p(()=>{"use strict"});var JL=p(()=>{"use strict"});var QL=p(()=>{"use strict"});var e9=p(()=>{"use strict"});var t9=p(()=>{"use strict"});var n9=p(()=>{"use strict"});var o9=p(()=>{"use strict";QL();KL();YL();ZL();e9();JL();XL();t9();n9()});function Lt(){let e=Ud.useContext(jk);if(e===void 0)throw new Error(rt(60));return e}function Nx(){let e=Ud.useContext(zk);if(e===void 0)throw new Error(rt(61));return e}var Ud,jk,zk,go=p(()=>{"use strict";"use client";bn();Ud=l(H(),1),jk=Ud.createContext(void 0),zk=Ud.createContext(void 0)});var r9,i9=p(()=>{"use strict";pf();qb();r9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:Ya(t,o)!==""},hasNullItemLabel:(e,t)=>t?v6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Gs(t,r,n)):Gs(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function s9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:u,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:y,inputRef:b,onOpenChangeComplete:x,items:w,multiple:S=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R=VS,highlightItemOnHover:C=!0,children:I}=e,{clearErrors:P}=Zn(),{setDirty:L,setTouched:k,setFocused:N,validityData:M,setFilled:O,name:T,disabled:A,validation:F,validationMode:D}=Ot(),V=Xa({id:t}),B=A||f,$=T??d,[U,q]=Ul({controlled:n,default:S?o??Er:o,name:"Select",state:"value"}),[z,W]=Ul({controlled:i,default:s,name:"Select",state:"open"}),X=Ft.useRef([]),ee=Ft.useRef([]),he=Ft.useRef(null),te=Ft.useRef(null),ye=Ft.useRef(0),ke=Ft.useRef(null),le=Ft.useRef([]),_e=Ft.useRef(!1),ie=Ft.useRef(null),ue=Ft.useRef(null),de=Ft.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Ft.useRef(!1),fe=Ft.useRef(U),{openMethod:Z,triggerProps:we}=KA(z),J=mt(()=>new Ar({id:V,labelId:void 0,modal:h,multiple:S,disabled:B,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R,value:U,open:z,mounted:z,transitionStatus:void 0,items:w,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Qe,triggerProps:Qe,itemRoot:{props:Qe,multiple:S,disabled:B,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Je,setOpen:Je,handleScrollArrowVisibility:Je,onOpenChangeComplete:Je,listRef:X,popupRef:he,scrollHandlerRef:te,scrollArrowsMountedCountRef:ye,valueRef:ke,valuesRef:le,labelsRef:ee,typingRef:_e,selectionRef:de,firstItemTextRef:ie,selectedItemTextRef:ue,alignItemWithTriggerActiveRef:Y,initialValueRef:fe},r9)).current,[pe,Ae]=Ft.useState(!1),{mounted:Ue,transitionStatus:G,forceUnmount:re}=Zh({open:z,ref:he,preventUnmountOnClose:pe,setPreventUnmountOnClose:Ae,onUnmount(){J.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=J.useState("activeIndex"),ne=J.useState("selectedIndex"),ge=J.useState("triggerElement"),Ze=J.useState("positionerElement"),ft=ux(Z),et=Z??ft,xt=Ft.useMemo(()=>S?"":Ya(U,_),[S,U,_]),dn=Ft.useMemo(()=>S&&Array.isArray(U)?U.map(qe=>Ya(qe,_)):Ya(U,_),[S,U,_]),Go=_t(ge),ko=oe(()=>dn);Ka(Go,V,U,ko,!B,d);let pn=S?Array.isArray(U)&&U.length>0:U!=null&&xt!=="";K(()=>{O(pn)},[pn,O]),K(function(){let kt=HS(le.current,U,R,S);kt===null&&(ue.current=null),!z&&J.set("selectedIndex",kt)},[S,z,U,R,J]),Xi(U,()=>{P($),L(m6(U,M.initialValue,R)),F.change(U)});let so=oe((qe,kt)=>{let It=kt,Co=j_(It);a?.(qe,It),!kt.isCanceled&&(qe||Ae(Co()),W(qe),!qe&&(kt.reason===xe.focusOut||kt.reason===xe.outsidePress)&&(k(!0),N(!1),D==="onBlur"&&F.commit(U)))});Ft.useImperativeHandle(y,()=>({unmount:re,close:()=>{J.state.open&&so(!1,Re(xe.imperativeAction))}}),[re,so,J]);let dt=oe((qe,kt)=>{r?.(qe,kt),!kt.isCanceled&&q(qe)}),ao=oe(qe=>{let kt=jd(qe.scrollHeight,qe.clientHeight),It=zd(qe.scrollTop,kt),Co=It>0,qo=It<kt;J.set("scrollUpArrowVisible",Co),J.set("scrollDownArrowVisible",qo)}),Kt=Q_({open:z,onOpenChange:so,elements:{reference:ge,floating:Ze}}),Ro=Xu(Kt,{enabled:!B,event:"mousedown"}),wr=oc(Kt),vr=aS(Kt,{enabled:!B,listRef:X,activeIndex:se,selectedIndex:ne,disabledIndices:Er,onNavigate(qe){qe===null&&!z||J.set("activeIndex",qe)},focusItemOnHover:C}),_r=lS(Kt,{enabled:!B&&(z||!m&&!S),listRef:ee,activeIndex:se,selectedIndex:ne,disabledIndices:qe=>xx(X.current[qe]),onMatch(qe){z?J.set("activeIndex",qe):dt(le.current[qe],Re(xe.none))},onTyping(qe){_e.current=qe}}),st=Ft.useMemo(()=>Rt(_r.reference,vr.reference,wr.reference,Ro.reference,we),[Ro.reference,_r.reference,vr.reference,wr.reference,we]),rn=Ft.useMemo(()=>Rt(Sd,_r.floating,vr.floating,wr.floating),[_r.floating,vr.floating,wr.floating]),un=vr.item??Qe,Wt=Ft.useMemo(()=>({props:un,multiple:S,disabled:B,readOnly:m,isItemEqualToValue:R}),[un,S,B,m,R]);J.useContextCallback("setValue",dt),J.useContextCallback("setOpen",so),J.useContextCallback("handleScrollArrowVisibility",ao),J.useContextCallback("onOpenChangeComplete",x),d6(()=>{J.update({popupProps:rn,triggerProps:st,itemRoot:Wt})}),J.useSyncedValues({id:V,modal:h,multiple:S,disabled:B,readOnly:m,required:g,highlightItemOnHover:C,value:U,open:z,mounted:Ue,transitionStatus:G,popupProps:rn,triggerProps:st,itemRoot:Wt,items:w,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R,openMethod:et});let $n=Eo(b,F.inputRef),Bn=S?void 0:$,Mi=Ft.useMemo(()=>!S||!Array.isArray(U)||!$?null:U.map(qe=>{let kt=Ya(qe,_);return(0,Wd.jsx)("input",{type:"hidden",form:c,name:$,value:kt,disabled:B},kt)}),[S,U,c,$,_,B]);return(0,Wd.jsxs)(jk.Provider,{value:J,children:[(0,Wd.jsx)(zk.Provider,{value:Kt,children:I}),(0,Wd.jsx)("input",{...F.getValidationProps(B,{onFocus(){J.state.triggerElement?.focus({focusVisible:!0})},onChange(qe){if(qe.nativeEvent.defaultPrevented||B||m)return;let kt=qe.currentTarget.value,It=Re(xe.none,qe.nativeEvent);function Co(){if(S)return;let qo=kt.toLowerCase(),Ai=le.current.findIndex(Sr=>Ya(Sr,_).toLowerCase()===qo||FS(Sr,v).toLowerCase()===qo);Ai===-1&&(Ai=le.current.findIndex((Sr,nd)=>{let bu=ee.current[nd];return bu!=null&&bu.toLowerCase()===qo}));let Os=le.current[Ai];Os!=null&&dt(Os,It)}J.set("forceMount",!0),queueMicrotask(Co)}}),id:V&&Bn==null?`${V}-hidden-input`:void 0,form:c,name:Bn,autoComplete:u,value:xt,disabled:B,required:g&&!(S&&pn),readOnly:m,ref:$n,style:$?Oh:hd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Mi]})}var Ft,Wd,a9=p(()=>{"use strict";"use client";Ft=l(H(),1);Lh();Fl();Gn();p6();uk();hk();uh();Fe();pt();Fa();Cd();Gt();Qo();go();mo();uf();ff();V_();i9();Bt();Vt();z_();qs();qb();pf();Od();AS();Ix();Or();La();dd();Wd=l(E(),1)});var l9,c9,d9=p(()=>{"use strict";"use client";l9=l(H(),1);Ye();mo();er();dk();YS();go();c9=l9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Ot(),c=Lt(),u=c.useState("triggerElement"),f=c.useState("id"),m=I6(f),g=dx({id:m,fallbackControlId:u?.id??f,setLabelId(h){let y=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",y)}});return ve("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:mn})})});var K4e,X4e,p9,Uk=p(()=>{"use strict";Ce();K4e=We.popupOpen,X4e=We.pressed,p9="data-popup-side"});var $d,Hie,Fie,f9,m9=p(()=>{"use strict";"use client";$d=l(H(),1);wn();qn();Fa();go();mo();Jb();Lr();Ce();er();Ye();P6();$s();La();Nu();Bt();Vt();ff();YS();Uk();Hie=400,Fie={...nN,...mn,popupSide:e=>e?{[p9]:e}:null,value:()=>null},f9=$d.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:u,validationMode:f,validation:m,state:g,disabled:h}=Ot(),{labelId:y}=Xt(),b=Lt(),x=b.useState("readOnly"),w=b.useState("required"),S=b.useState("disabled"),v=h||S||s,_=b.useState("open"),R=b.useState("mounted"),C=b.useState("value"),I=b.useState("triggerProps"),P=b.useState("positionerElement"),L=b.useState("listElement"),k=b.useState("popupSide"),N=b.useState("id"),M=b.useState("labelId"),O=b.useState("hasSelectedValue"),T=R&&P?k:null,A=i??N,F=N6(y,M);Xa({id:i});let D=_t(P),V=$d.useRef(null),B=Dd(v,V),{getButtonProps:$,buttonRef:U}=Xo({disabled:v,native:a}),q=b.useStateSetter("triggerElement"),z=Ct(),W=Ct(),X=Ct();$d.useEffect(()=>{if(_)return X.start(Hie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{X.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,b,W,X]);let ee=Rt(I,{id:A,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?L?.id??Kl(P)?.id:void 0,"aria-labelledby":F,"aria-readonly":x||void 0,"aria-required":w||void 0,tabIndex:v?-1:0,onFocus(ye){B(!0),_&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,Re(xe.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){Se(P,ye.relatedTarget)||(u(!0),B(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ye){if(_)return;let ke=Le(ye.currentTarget);function le(_e){if(!V.current)return;let ie=_e.target;Se(V.current,ie)||Se(D.current,ie)||T6(_e,V.current)||b.context.setOpen(!1,Re(xe.cancelOpen,_e))}W.start(0,()=>{ke.addEventListener("mouseup",le,{once:!0})})}},c,$),he=m.getValidationProps(v,ee);he.role="combobox";let te={...g,open:_,disabled:v,value:C,readOnly:x,popupSide:T,placeholder:!O};return ve("button",t,{ref:[n,V,U,q],state:te,stateAttributesMapping:Fie,props:he})})});var g9,jie,h9,b9=p(()=>{"use strict";"use client";g9=l(H(),1);Ye();go();qb();jie={value:()=>null},h9=g9.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Lt(),u=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,y=c.useState("hasNullItemLabel",h),b={value:u,placeholder:!g},x=null;return typeof i=="function"?x=i(u):i!=null?x=i:h&&!y?x=s:Array.isArray(u)?x=_6(u,f,m):x=jS(u,f,m),ve("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:jie})})});var x9,y9,w9=p(()=>{"use strict";"use client";x9=l(H(),1);Ye();go();Ce();y9=x9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Lt().useState("open")};return ve("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:md})})});var v9,_9,S9,k9=p(()=>{"use strict";"use client";v9=l(H(),1);Qo();go();_9=l(E(),1),S9=v9.forwardRef(function(t,n){let o=Lt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,_9.jsx)(Gu,{ref:n,...t}):null})});var R9,zie,C9,E9=p(()=>{"use strict";"use client";R9=l(H(),1);go();Ce();sn();Ye();zie={...li,...Po},C9=R9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("open"),c=a.useState("mounted"),u=a.useState("transitionStatus");return ve("div",t,{state:{open:d,transitionStatus:u},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:zie})})});function el(){let e=Mx.useContext(Wk);if(!e)throw new Error(rt(59));return e}var Mx,Wk,Gd=p(()=>{"use strict";"use client";bn();Mx=l(H(),1),Wk=Mx.createContext(void 0)});function qd(e,t){e&&Object.assign(e.style,t)}var Ax,Ox=p(()=>{"use strict";Ax={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Vr,vf,Uie,T9,P9=p(()=>{"use strict";"use client";Vr=l(H(),1);Ub();Fe();pt();go();K0();ZS();Gd();NS();ec();Ox();Bt();Vt();pf();JS();Z6();vf=l(E(),1),Uie={position:"fixed"},T9=Vr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:y,alignItemWithTrigger:b=!0,collisionAvoidance:x=MN,style:w,...S}=t,v=Lt(),_=Nx(),R=v.useState("open"),C=v.useState("mounted"),I=v.useState("modal"),P=v.useState("value"),L=v.useState("openMethod"),k=v.useState("positionerElement"),N=v.useState("triggerElement"),M=v.useState("isItemEqualToValue"),O=v.useState("transitionStatus"),T=Vr.useRef(null),A=Vr.useRef(null),[F,D]=Vr.useState(b),V=C&&F&&L!=="touch";!C&&F!==b&&D(b),Vr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>V),X6((V||I)&&R,L==="touch",k,N);let B=nx({anchor:o,floatingRootContext:_,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:y??V,collisionAvoidance:x,keepMounted:!0}),$=V?"none":B.side,U=V?Uie:B.positionerStyles,q={open:R,side:$,align:B.align,anchorHidden:B.anchorHidden};K(()=>{v.set("popupSide",B.side)},[v,B.side]);let z=v.useStateSetter("positionerElement"),W=rx(t,q,{styles:U,transitionStatus:O,props:S,refs:[n,z],hidden:!C,inert:!R}),X=Vr.useRef(0),ee=oe(te=>{if(v.context.valuesRef.current.length===0)return;let ye=X.current;X.current=te.size;let ke=Re(xe.none);if(ye!==0&&!v.state.multiple&&P!==null&&df(v.context.valuesRef.current,P,M)===-1){let _e=v.context.initialValueRef.current,ue=_e!=null&&df(v.context.valuesRef.current,_e,M)!==-1?_e:null;v.context.setValue(ue,ke),ue===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(P)){let le=P.filter(_e=>df(v.context.valuesRef.current,_e,M)!==-1);le.length!==P.length&&(v.context.setValue(le,ke),le.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(R&&V){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};qd(k,le),qd(v.context.popupRef.current,le)}}),he=Vr.useMemo(()=>({...B,side:$,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:D,scrollUpArrowRef:T,scrollDownArrowRef:A}),[B,$,V,D]);return(0,vf.jsx)(mh,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:ee,children:(0,vf.jsxs)(Wk.Provider,{value:he,children:[C&&I&&(0,vf.jsx)(Wb,{inert:Ad(!R),cutout:N}),W]})})})});var $k,Gk=p(()=>{"use strict";$k="--transform-origin"});function N9(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Lx(e){return jd(e.scrollHeight,e.clientHeight)}function M9(e){return tf.getScale(e)}function _f(e,t,n){return e/n[t]}function Dx(e,t){return Fs({x:_f(e.x,"x",t),y:_f(e.y,"y",t),width:_f(e.width,"x",t),height:_f(e.height,"y",t)})}function $ie(e){let{style:t}=e,n={};for(let[o,r]of A9)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of A9){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Hr,Bx,Wie,O9,A9,L9=p(()=>{"use strict";"use client";Hr=l(H(),1);js();zi();Pr();pt();wn();Fe();Di();Pk();Qo();go();Ce();Gd();Fk();sn();Ba();Ye();Ox();Bt();Vt();U8();rf();ox();Ix();N7();Ld();Gk();Bx=l(E(),1),Wie={...li,...Po},O9=Hr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Lt(),c=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=Nx(),{side:g,align:h,alignItemWithTriggerActive:y,isPositioned:b,setControlledAlignItemWithTrigger:x}=el(),w=z8(!0)!=null,S=Zi(),{nonce:v,disableStyleElements:_}=I7(),R=d.useState("id"),C=d.useState("open"),I=d.useState("openMethod"),P=d.useState("mounted"),L=d.useState("popupProps"),k=d.useState("transitionStatus"),N=d.useState("triggerElement"),M=d.useState("positionerElement"),O=d.useState("listElement"),T=Hr.useRef(!1),A=Hr.useRef(!1),F=Hr.useRef({}),D=co(),V=oe(q=>{if(!M||!d.context.popupRef.current||!A.current)return;let z=M.style.top==="0px",W=M.style.bottom==="0px";if(T.current||!y||!z&&!W){d.context.handleScrollArrowVisibility(q);return}let X=M9(M),ee=_f(M.getBoundingClientRect().height,"y",X),he=Le(M),te=tt(M),ye=te.getComputedStyle(M),ke=parseFloat(ye.marginTop),le=parseFloat(ye.marginBottom),_e=N9(te.getComputedStyle(d.context.popupRef.current)),ie=Math.min(he.documentElement.clientHeight-ke-le,_e),ue=q.scrollTop,de=Lx(q),Y=null,fe=pe=>{M.style.height=`${pe}px`},Z=z?de-ue:ue,we=Math.min(ee+Z,ie);if(Z<=nr){let pe=dc(Z,0,ie-ee);pe>0&&fe(ee+pe),q.scrollTop=z?de:0,ie-(ee+pe)<=nr&&(T.current=!0),d.context.handleScrollArrowVisibility(q);return}if(ie-we>nr)Y=z?1/0:0;else if(W&&ue<de){let pe=ee+Z-ie;Y=ue-(Z-pe)}let J=Math.ceil(we);if(J!==0&&fe(J),Y!=null){let pe=dc(Y,0,Lx(q));Math.abs(q.scrollTop-pe)>nr&&(q.scrollTop=pe)}J>=ie-nr&&(T.current=!0),d.context.handleScrollArrowVisibility(q)});Hr.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),To({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let B={open:C,transitionStatus:k,side:g,align:h};K(()=>{!M||!d.context.popupRef.current||Object.keys(F.current).length||(F.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),K(()=>{C||y||(A.current=!1,T.current=!1,qd(M,F.current))},[C,y,M]),K(()=>{let q=d.context.popupRef.current;if(!C||!N||!M||!q||y&&!b||d.state.transitionStatus==="ending")return;if(A.current=!0,q.style.removeProperty($k),!y){D.request(()=>d.context.handleScrollArrowVisibility(O||q));return}let z=$ie(q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let X=d.context.valueRef.current,ee=tt(M),he=ee.getComputedStyle(M),te=ee.getComputedStyle(q),ye=Le(N),ke=M9(N),le=Dx(N.getBoundingClientRect(),ke),_e=Dx(M.getBoundingClientRect(),ke),ie=le.height,ue=O||q,de=ue.scrollHeight,Y=parseFloat(te.borderBottomWidth),fe=parseFloat(he.marginTop)||10,Z=parseFloat(he.marginBottom)||10,we=parseFloat(he.minHeight)||100,J=N9(te),pe=5,Ae=5,Ue=20,G=ye.documentElement.clientHeight-fe-Z,re=ye.documentElement.clientWidth,se=G-le.bottom+ie,ne,ge=S==="rtl"?le.right-_e.width:le.left,Ze=0;if(W&&X){let Kt=Dx(X.getBoundingClientRect(),ke);ne=Dx(W.getBoundingClientRect(),ke),ge=_e.left+(S==="rtl"?Kt.right-ne.right:Kt.left-ne.left);let Ro=Kt.top-le.top+Kt.height/2;Ze=ne.top-_e.top+ne.height/2-Ro}let ft=se+Ze+Z+Y,et=Math.min(G,ft),xt=G-fe-Z,dn=ft-et,Go=re-Ae;M.style.left=`${dc(ge,pe,Go-_e.width)}px`,M.style.height=`${et}px`,M.style.maxHeight="none",M.style.marginTop=`${fe}px`,M.style.marginBottom=`${Z}px`,q.style.height="100%";let ko=Lx(ue),pn=dn>=ko-nr;pn&&(et=Math.min(G,_e.height)-(dn-ko));let so=le.top<Ue||le.bottom>G-Ue||Math.ceil(et)+nr<Math.min(de,we),dt=(ee.visualViewport?.scale??1)!==1&&St.engine.webkit;if(so||dt){qd(M,F.current),x(!1);return}let ao=Math.max(we,et);if(pn){let Kt=Math.max(0,G-ft);M.style.top=_e.height>=xt?"0":`${Kt}px`,M.style.height=`${et}px`,ue.scrollTop=Lx(ue)}else M.style.bottom="0",ue.scrollTop=dn;if(ne){let Kt=_e.top,Ro=_e.height,wr=ne.top+ne.height/2,vr=dc(Ro>0?(wr-Kt)/Ro*100:50,0,100);q.style.setProperty($k,`50% ${vr}%`)}(ao===G||et>=J)&&(T.current=!0),d.context.handleScrollArrowVisibility(ue),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,M,N,y,x,D,O,f,S,b]),Hr.useEffect(()=>{if(!y||!M||!C)return;let q=tt(M);function z(W){d.context.setOpen(!1,Re(xe.windowResize,W))}return Be(q,"resize",z)},[d,y,M,C]);let $={...O?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(q){w&&Md.has(q.key)&&q.stopPropagation()},onScroll(q){O||V(q.currentTarget)},...y&&{style:O?{height:"100%"}:Ax},className:!O&&y?wf.className:void 0},U=ve("div",t,{ref:[n,d.context.popupRef],state:B,stateAttributesMapping:Wie,props:[L,$,Vd(k),a]});return(0,Bx.jsxs)(Hr.Fragment,{children:[!_&&wf.getElement(v),(0,Bx.jsx)(Yu,{context:m,modal:!1,disabled:!P,openInteractionType:I,returnFocus:s,restoreFocus:!0,children:U})]})});A9=[["transform","none"],["scale","1"],["translate","0 0"]]});var D9,B9,V9=p(()=>{"use strict";"use client";D9=l(H(),1);go();Gd();Ye();Fk();Ox();B9=D9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:u}=el(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...u&&{style:Ax},className:f&&m!=="touch"?wf.className:void 0},y=a.useStateSetter("listElement");return ve("div",t,{ref:[n,y],props:[h,s]})})});function Hx(){let e=Vx.useContext(qk);if(!e)throw new Error(rt(57));return e}var Vx,qk,Fx=p(()=>{"use strict";"use client";bn();Vx=l(H(),1),qk=Vx.createContext(void 0)});var ui,H9,F9,j9=p(()=>{"use strict";"use client";ui=l(H(),1);Fe();go();w4();Ye();Fx();Nu();Bt();Vt();pf();Ir();H9=l(E(),1),F9=ui.memo(ui.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...u}=t,f=ui.useRef(null),m=y4({guess:!0,label:a,textRef:f}),g=Lt(),{props:h,multiple:y,disabled:b,readOnly:x,isItemEqualToValue:w}=g.useState("itemRoot"),S=b||d,v=g.useState("isActive",m.index),_=g.useState("open"),R=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),I=m.index,P=ui.useRef(null);K(()=>{let B=g.context.valuesRef.current;return B[I]=s,()=>{delete B[I]}},[I,s,g]),K(()=>{let B=g.state.value,$=g.state.selectedIndex,U=$,q;y&&Array.isArray(B)?(U=g6(I,s,g.context.valuesRef.current,B,w,$),q=U===I,I===$&&!q&&(g.context.selectedItemTextRef.current=null)):(q=B!==void 0&&Gs(s,B,w),q&&(U=I)),g.set("selectedIndex",U),q&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[I,y,w,g,s]);let L=ui.useRef("mouse"),k=ui.useRef(!1),{getButtonProps:N,buttonRef:M}=Xo({disabled:S,focusableWhenDisabled:!0,native:c,composite:!0}),O={disabled:S,selected:R,highlighted:v};function T(B){if(b||x)return;let $=g.state.value;if(y){let U=Array.isArray($)?$:[],q=R?h6(U,s,w):[...U,s];g.context.setValue(q,Re(xe.itemPress,B))}else g.context.setValue(s,Re(xe.itemPress,B)),g.context.setOpen(!1,Re(xe.itemPress,B))}function A(){g.context.selectionRef.current.dragY=0}let F={role:"option","aria-selected":R,tabIndex:_&&v?0:-1,onKeyDown(B){g.set("activeIndex",I),B.key===" "&&g.context.typingRef.current&&B.preventDefault()},onClick(B){let $=L.current!=="touch",U=B.nativeEvent.pointerType,q=$&&Ui(B.nativeEvent)&&(U!==void 0||v),z=$&&!q&&!k.current;k.current=!1,!(S||z)&&T(B.nativeEvent)},onPointerEnter(B){L.current=B.pointerType},onPointerMove(B){if(B.pointerType==="mouse"&&B.buttons===1){let $=g.context.selectionRef.current;$.dragY+=B.movementY,$.dragY**2>=64&&($.allowUnselectedMouseUp=!0)}},onPointerDown(B){L.current=B.pointerType,k.current=!0,A()},onMouseUp(){if(A(),S||L.current==="touch"||k.current)return;let B=!g.context.selectionRef.current.allowSelectedMouseUp&&R,$=!g.context.selectionRef.current.allowUnselectedMouseUp&&!R;B||$||(k.current=!0,P.current?.click(),k.current=!1)}},D=ve("div",t,{ref:[M,n,m.ref,P],state:O,props:[h,F,u,N]}),V=ui.useMemo(()=>({selected:R,index:I,textRef:f,selectedByFocus:C}),[R,I,f,C]);return(0,H9.jsx)(qk.Provider,{value:V,children:D})}))});var z9,U9,W9,$9=p(()=>{"use strict";"use client";z9=l(H(),1);Fx();L8();U9=l(E(),1),W9=z9.forwardRef(function(t,n){let{selected:o}=Hx();return t.keepMounted||o?(0,U9.jsx)(O8,{...t,selected:o,ref:n}):null})});var Yd,G9,q9=p(()=>{"use strict";"use client";Yd=l(H(),1);go();Fx();Ye();G9=Yd.memo(Yd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Hx(),s=Lt(),{render:a,className:d,style:c,...u}=t,f=Yd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ve("div",t,{ref:[f,n,r],props:u})}))});var Y9,K9,X9=p(()=>{"use strict";"use client";Y9=l(H(),1);Gd();go();Ce();Ye();K9=Y9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),{side:d,align:c,arrowRef:u,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=el(),y={open:a.useState("open"),side:d,align:c,uncentered:m},b=ve("div",t,{state:y,ref:[u,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:gd});return g?null:b})});function Gie(e,t,n,o,r,i){if(t){let u=0,f=n+r-nr;for(let h=0;h<e.length;h+=1){let y=e[h];if(y&&y.offsetTop>=f){u=h;break}}let m=Math.max(0,u-1),g=e[m];return m<u&&g?zd(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+nr;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?zd(c.offsetTop+c.offsetHeight-o+r,i):i}var Z9,jx,Yk=p(()=>{"use strict";"use client";Z9=l(H(),1);qn();Fe();go();Gd();cd();Ba();Ye();sn();Ix();jx=Z9.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",u=Lt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=el(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",y=u.useState(h),b=u.useState("openMethod"),x=y&&b!=="touch",w=Ct(),S=c?g:m,{mounted:v,transitionStatus:_,setMounted:R}=Bi(x);K(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),To({open:x,ref:S,onComplete(){x||R(!1)}});let P=ve("div",t,{ref:[n,S],state:{direction:s,visible:x,side:f,transitionStatus:_},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(k){if(k.movementX===0&&k.movementY===0||w.isStarted())return;u.set("activeIndex",null);function N(){let M=u.state.listElement??u.context.popupRef.current;if(!M)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(M);let O=jd(M.scrollHeight,M.clientHeight),T=zd(M.scrollTop,O),A=T===(c?0:O),F=u.context.listRef.current;if(T!==M.scrollTop&&(M.scrollTop=T),A){w.clear();return}if(F.length>0){let D=S.current?.offsetHeight||0;M.scrollTop=Gie(F,c,T,M.clientHeight,D,O)}w.start(40,N)}w.start(40,N)},onMouseLeave(){w.clear()}},d],stateAttributesMapping:Po});return v||a?P:null})});var J9,Q9,eD,tD=p(()=>{"use strict";"use client";J9=l(H(),1);Yk();Q9=l(E(),1),eD=J9.forwardRef(function(t,n){return(0,Q9.jsx)(jx,{...t,ref:n,direction:"down"})})});var nD,oD,rD,iD=p(()=>{"use strict";"use client";nD=l(H(),1);Yk();oD=l(E(),1),rD=nD.forwardRef(function(t,n){return(0,oD.jsx)(jx,{...t,ref:n,direction:"up"})})});function sD(){let e=zx.useContext(Kk);if(e===void 0)throw new Error(rt(56));return e}var zx,Kk,Xk=p(()=>{"use strict";"use client";bn();zx=l(H(),1),Kk=zx.createContext(void 0)});var Kd,aD,lD,cD=p(()=>{"use strict";"use client";Kd=l(H(),1);Xk();Ye();aD=l(E(),1),lD=Kd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Kd.useState(),c=Kd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),u=ve("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,aD.jsx)(Kk.Provider,{value:c,children:u})})});var dD,pD,uD=p(()=>{"use strict";"use client";dD=l(H(),1);Fe();Io();Xk();Ye();pD=dD.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=sD(),c=Mt(s);return K(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),ve("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var fD,mD=p(()=>{"use strict";"use client";e8();fD=Q6});var it={};$t(it,{Arrow:()=>K9,Backdrop:()=>C9,Group:()=>lD,GroupLabel:()=>pD,Icon:()=>y9,Item:()=>F9,ItemIndicator:()=>W9,ItemText:()=>G9,Label:()=>c9,List:()=>B9,Popup:()=>O9,Portal:()=>S9,Positioner:()=>T9,Root:()=>s9,ScrollDownArrow:()=>eD,ScrollUpArrow:()=>rD,Separator:()=>fD,Trigger:()=>f9,Value:()=>h9});var gD=p(()=>{"use strict";a9();d9();m9();b9();w9();k9();E9();P9();L9();V9();j9();$9();q9();X9();tD();iD();cD();uD();mD()});var hD=p(()=>{"use strict"});var GAe,bD=p(()=>{"use strict";Ce();GAe=We.popupOpen});var YAe,KAe,XAe,ZAe,xD=p(()=>{"use strict";Ce();YAe=j.open,KAe=j.closed,XAe=j.startingStyle,ZAe=j.endingStyle});var QAe,e6e,t6e,n6e,o6e,yD=p(()=>{"use strict";Ce();QAe=j.open,e6e=j.closed,t6e=j.anchorHidden,n6e=j.side,o6e=j.align});var i6e,s6e,a6e,l6e,c6e,d6e,wD=p(()=>{"use strict";Ce();i6e=j.open,s6e=j.closed,a6e=j.startingStyle,l6e=j.endingStyle,c6e=j.side,d6e=j.align});var vD=p(()=>{"use strict"});var u6e,f6e,_D=p(()=>{"use strict";sn();u6e=ze.startingStyle,f6e=ze.endingStyle});var g6e,h6e,b6e,x6e,SD=p(()=>{"use strict";Ce();g6e=j.open,h6e=j.closed,b6e=j.side,x6e=j.align});var w6e,v6e,_6e,kD=p(()=>{"use strict";Ce();w6e=j.startingStyle,v6e=j.endingStyle,_6e=j.side});var k6e,R6e,C6e,RD=p(()=>{"use strict";Ce();k6e=j.startingStyle,R6e=j.endingStyle,C6e=j.side});var Qn=p(()=>{"use strict";gD();Uk();hD();bD();xD();Gk();yD();wD();vD();_D();SD();kD();RD();Za()});var CD=p(()=>{"use strict";Za()});var ED=p(()=>{"use strict"});var TD=p(()=>{"use strict"});var PD=p(()=>{"use strict"});var ID=p(()=>{"use strict"});var ND=p(()=>{"use strict"});var MD=p(()=>{"use strict"});var AD=p(()=>{"use strict"});var OD=p(()=>{"use strict";TD();PD();ID();ND();MD();ED();AD()});function LD(){let e=Ux.useContext(Zk);if(e===void 0)throw new Error(rt(63));return e}var Ux,Zk,Jk=p(()=>{"use strict";"use client";bn();Ux=l(H(),1),Zk=Ux.createContext(void 0)});var DD,BD,Qk=p(()=>{"use strict";DD="data-checked",BD="data-unchecked"});var Wx,eR=p(()=>{"use strict";er();Qk();Wx={...mn,checked(e){return e?{[DD]:""}:{[BD]:""}}}});var fc,Sf,HD,FD=p(()=>{"use strict";"use client";fc=l(H(),1);uh();Fl();Fe();Lh();Gt();Ye();Io();Nu();Jk();eR();e_();mo();Jb();uf();qs();Lr();y8();ff();Bt();Vt();Od();Sf=l(E(),1),HD=fc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:u,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:y=!1,render:b,uncheckedValue:x,value:w,style:S,...v}=t,{clearErrors:_}=Zn(),{state:R,setTouched:C,setDirty:I,validityData:P,setFilled:L,validationMode:k,disabled:N,name:M,validation:O}=Ot(),{labelId:T}=Xt(),A=N||y,F=M??u,D=fc.useRef(null),V=Eo(D,c,O.inputRef),B=fc.useRef(null),$=Dd(A,B),U=Mt(),q=Xa({id:d}),z=f?void 0:q,[W,X]=Ul({controlled:o,default:!!i,name:"Switch",state:"checked"});Ka(B,U,W,void 0,!A,u),K(()=>{L(W)},[W,L]),Xi(W,()=>{_(F),I(W!==P.initialValue),O.change(W)});let{getButtonProps:ee,buttonRef:he}=Xo({disabled:A,native:f}),te=x8(s,T,D,!f,z,v["aria-label"]),ye={id:f?q:U,role:"switch","aria-checked":W,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":te,onFocus(){$(!0)},onBlur(){let ie=D.current;!ie||A||(C(!0),$(!1),k==="onBlur"&&O.commit(ie.checked))},onClick(ie){if(g||A)return;ie.preventDefault();let ue=D.current;ue&&pd(ue,ie)}},ke={...O.getValidationProps(A),checked:W,disabled:A,form:a,id:z,name:F,required:h,style:F?Oh:hd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ie){if(ie.nativeEvent.defaultPrevented)return;if(g){ie.preventDefault();return}let ue=ie.currentTarget.checked,de=Re(xe.none,ie.nativeEvent);m?.(ue,de),!de.isCanceled&&X(ue)},onClick(ie){ie.stopPropagation()},onFocus(){B.current?.focus()},...w!==void 0?{value:w}:Qe},le=fc.useMemo(()=>({...R,checked:W,disabled:A,readOnly:g,required:h}),[R,W,A,g,h]),_e=ve("span",t,{state:le,ref:[n,B,he],props:[ye,v,ee,ie=>O.getValidationProps(A,ie)],stateAttributesMapping:Wx});return(0,Sf.jsxs)(Zk.Provider,{value:le,children:[_e,!W&&F&&x!==void 0&&(0,Sf.jsx)("input",{type:"hidden",form:a,name:F,value:x,disabled:A}),(0,Sf.jsx)("input",{...ke,suppressHydrationWarning:!0})]})})});var jD,zD,UD=p(()=>{"use strict";"use client";jD=l(H(),1);Jk();Ye();eR();zD=jD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=LD();return ve("span",t,{state:a,ref:n,stateAttributesMapping:Wx,props:s})})});var kf={};$t(kf,{Root:()=>HD,Thumb:()=>zD});var WD=p(()=>{"use strict";FD();UD()});var $D=p(()=>{"use strict"});var tR=p(()=>{"use strict";WD();Qk();$D()});var GD=p(()=>{"use strict"});var qD=p(()=>{"use strict"});var d8e,p8e,YD=p(()=>{"use strict";sn();d8e=ze.startingStyle,p8e=ze.endingStyle});var KD=p(()=>{"use strict"});var XD=p(()=>{"use strict"});var ZD=p(()=>{"use strict"});var JD=p(()=>{"use strict"});var QD=p(()=>{"use strict";KD();GD();XD();qD();ZD();YD();JD()});var e3=p(()=>{"use strict"});var t3=p(()=>{"use strict"});var m8e,g8e,n3=p(()=>{"use strict";sn();m8e=ze.startingStyle,g8e=ze.endingStyle});var o3=p(()=>{"use strict"});var r3=p(()=>{"use strict"});var i3=p(()=>{"use strict"});var s3=p(()=>{"use strict"});var a3=p(()=>{"use strict"});var l3=p(()=>{"use strict"});var c3=p(()=>{"use strict"});var d3=p(()=>{"use strict"});var b8e,x8e,y8e,p3=p(()=>{"use strict";Ce();b8e=j.anchorHidden,x8e=j.side,y8e=j.align});var v8e,_8e,u3=p(()=>{"use strict";Ce();v8e=j.side,_8e=j.align});var f3=p(()=>{"use strict";o3();e3();r3();t3();n3();i3();s3();a3();l3();c3();d3();p3();u3()});var m3=p(()=>{"use strict"});var g3=p(()=>{"use strict";m3()});var h3=p(()=>{"use strict"});var b3=p(()=>{"use strict";h3()});var x3=p(()=>{"use strict"});var y3=p(()=>{"use strict"});var w3=p(()=>{"use strict"});var v3=p(()=>{"use strict"});var _3=p(()=>{"use strict"});var S3=p(()=>{"use strict"});var k3=p(()=>{"use strict"});var R3=p(()=>{"use strict";x3();y3();w3();v3();_3();S3();k3()});function Fr(e){let t=$x.useContext(nR);if(t===void 0&&!e)throw new Error(rt(72));return t}var $x,nR,tl=p(()=>{"use strict";"use client";bn();$x=l(H(),1),nR=$x.createContext(void 0)});function T3(){let e=new qi,t=new Nd(Object.freeze(P3(void 0,e)),Object.freeze(I3(e)),E3);return Object.assign(t,{setOpen:Je,cancelPendingOpen:Je})}function P3(e,t,n,o=!1){return{...ub(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function I3(e){return{popupRef:C3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var C3,E3,Gx,oR=p(()=>{"use strict";C3=l(H(),1);Cd();Gt();Bt();Vt();_S();Or();E3={...fb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Gx=class extends Ar{constructor(t,n,o){let r=new qi;super(P3(t,r,n,o),I3(r),E3)}setOpen=(t,n)=>{QN(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,Re(xe.triggerPress,t))}}});function Fse({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=oc(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=D_(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Xd.useMemo(()=>Rt(i.reference,r.reference),[i.reference,r.reference]);return ob(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Qe}),null}var Xd,Rf,N3,M3=p(()=>{"use strict";"use client";Xd=l(H(),1);Rd();Gt();Fe();tl();Qo();Bt();Or();La();oR();Vt();Rf=l(E(),1),N3=Qu(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:u,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=Jh((k,N)=>new Gx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},k,N));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let y=h.useState("open"),b=!n&&y,x=h.useState("activeTriggerId"),w=h.useState("mounted"),S=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),tb(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=nb(b,h),R=h.useState("isInstantPhase"),C=h.useState("instantType"),I=h.useState("lastOpenChangeReason"),P=Xd.useRef(null);K(()=>{y&&n&&h.setOpen(!1,Re(xe.disabled))},[y,n,h]),K(()=>{_==="ending"&&I===xe.none||_!=="ending"&&R?(C!=="delay"&&(P.current=C),h.set("instantType","delay")):P.current!==null&&(h.set("instantType",P.current),P.current=null)},[_,R,I,C,h]),K(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),Xd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,Re(xe.imperativeAction))}),[v,h]);let L=b||w||!n&&s!=="none";return(0,Rf.jsxs)(nR.Provider,{value:h,children:[u&&(0,Rf.jsx)(Qh,{handle:u,store:h}),L&&(0,Rf.jsx)(Fse,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:S}):g]})})});function A3(){return qx.useContext(rR)}var qx,rR,iR=p(()=>{"use strict";"use client";qx=l(H(),1),rR=qx.createContext(void 0)});function L3(e){let t=gt(e);return je(t)?t:null}var Yx,O3,D3,B3=p(()=>{"use strict";"use client";bn();Yx=l(H(),1);At();Rd();qn();Fa();tl();Ce();Ye();Or();Io();iR();Qo();uo();Ir();Bt();Vt();bb();Bu();Nh();O3="data-base-ui-tooltip-trigger";D3=sb(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:u=!0,closeDelay:f,id:m,...g}=t,h=Fr(!0),b=mb(s)??h;if(!b)throw new Error(rt(82));let x=Mt(m),w=b.useState("isTriggerActive",x),S=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),_=Yx.useRef(null),R=f??0,{registerTrigger:C,isMountedByThisTrigger:I}=eb(x,_,b,{payload:a,closeOnClick:u,closeDelay:R}),P=A3(),{activeIdRef:L,delayRef:k,isInstantPhase:N,hasProvider:M}=S_(v,{open:S}),O=Pd(v);b.useSyncedValue("isInstantPhase",N);let T=b.useState("disabled"),A=d??T,F=_t(A),D=b.useState("trackCursorAxis"),V=b.useState("disableHoverablePopup"),B=Yx.useRef(!1),$=Ct(),U=Yx.useRef(void 0);function q(){return M&&L.current!=null?0:c??P??600}function z(le){let _e=_.current;if(!_e||!le)return!1;let ie=ai(le,`[${O3}]`);return ie!==null&&ie!==_e&&Se(_e,ie)}function W(le){let _e=z(le);return B.current=_e,_e&&(O.openChangeTimeout.clear(),O.restTimeout.clear(),O.restTimeoutPending=!1,$.clear()),_e}let X=iS(v,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!V&&D!=="both"?cS():null,restMs:q,delay(){return f==null&&M?{close:ci(k.current,"close")}:{close:R}},triggerElementRef:_,isActiveTrigger:w,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!B.current}}),ee=tS(v,{enabled:!A}).reference,he=le=>{let _e=B.current,ie=L3(le),ue=W(ie),de=_.current,Y=de&&ie&&Se(de,ie);if(ue&&b.select("open")&&b.select("lastOpenChangeReason")===xe.triggerHover){b.setOpen(!1,Re(xe.triggerHover,le));return}if(_e&&!ue&&Y&&!F.current&&!b.select("open")&&de&&Zo(U.current)){let fe=()=>{!B.current&&!F.current&&!b.select("open")&&b.setOpen(!0,Re(xe.triggerHover,le,de))},Z=q();Z===0?($.clear(),fe()):$.start(Z,fe)}},te=b.useState("appliedTriggerProps",I||D!=="none");return ve("button",t,{state:{open:S},ref:[n,C,_],props:[X,ee,te,{onMouseOver(le){he(le.nativeEvent)},onFocus(le){z(L3(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){B.current=!1,$.clear(),U.current=void 0},onPointerEnter(le){U.current=le.pointerType},onPointerDown(le){U.current=le.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:x,[Lu]:A?"":void 0,[O3]:A?void 0:""},g],stateAttributesMapping:md})})});function V3(){let e=Kx.useContext(sR);if(e===void 0)throw new Error(rt(70));return e}var Kx,sR,aR=p(()=>{"use strict";"use client";bn();Kx=l(H(),1),sR=Kx.createContext(void 0)});var H3,lR,F3,j3=p(()=>{"use strict";"use client";H3=l(H(),1);tl();aR();vL();lR=l(E(),1),F3=H3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Fr().useState("mounted")||o?(0,lR.jsx)(sR.Provider,{value:o,children:(0,lR.jsx)(wL,{ref:n,...r})}):null})});function Zd(){let e=Xx.useContext(cR);if(e===void 0)throw new Error(rt(71));return e}var Xx,cR,Cf=p(()=>{"use strict";"use client";bn();Xx=l(H(),1),cR=Xx.createContext(void 0)});var Zx,z3,U3,W3=p(()=>{"use strict";"use client";Zx=l(H(),1);tl();Cf();ZS();aR();ec();JS();z3=l(E(),1),U3=Zx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:y=!1,collisionAvoidance:b=AN,style:x,...w}=t,S=Fr(),v=V3(),_=S.useState("open"),R=S.useState("mounted"),C=S.useState("trackCursorAxis"),I=S.useState("disableHoverablePopup"),P=S.useState("floatingRootContext"),L=S.useState("instantType"),k=S.useState("transitionStatus"),N=S.useState("adaptiveOrigin"),M=nx({anchor:i,positionMethod:s,floatingRootContext:P,mounted:R,side:a,sideOffset:c,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:y,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:N}),O=Zx.useMemo(()=>({open:_,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:C!=="none"?"tracking-cursor":L}),[_,M.side,M.align,M.anchorHidden,C,L]),T=rx(t,O,{styles:M.positionerStyles,transitionStatus:k,props:w,refs:[n,S.useStateSetter("positionerElement")],hidden:!R,inert:!_||C==="both"||I});return(0,z3.jsx)(cR.Provider,{value:M,children:T})})});var $3,G3,q3=p(()=>{"use strict";"use client";$3=l(H(),1);tl();Cf();Ce();Ba();Ye();ox();Qo();Or();G3=$3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Fr(),{side:d,align:c}=Zd(),u=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),y=a.useState("disabled"),b=a.useState("closeDelay");To({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),rS(h,{enabled:!y,closeDelay:b});let x=a.useStateSetter("popupElement");return ve("div",t,{state:{open:u,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[Sd,g,Vd(m),s],stateAttributesMapping:gd})})});var Y3,K3,X3=p(()=>{"use strict";"use client";Y3=l(H(),1);Cf();Ce();Ye();tl();K3=Y3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Fr(),{arrowRef:d,side:c,align:u,arrowUncentered:f,arrowStyles:m}=Zd(),g=a.useState("open"),h=a.useState("instantType");return ve("div",t,{state:{open:g,side:c,align:u,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:li})})});var Z3,dR,J3,Q3=p(()=>{"use strict";"use client";Z3=l(H(),1);Qo();iR();dR=l(E(),1),J3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=Z3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,dR.jsx)(rR.Provider,{value:n,children:(0,dR.jsx)(__,{delay:i,timeoutMs:r,children:t.children})})}});var eB,tB,nB=p(()=>{"use strict";"use client";eB=l(H(),1);tl();Cf();Ye();l7();tB=eB.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Fr(),c=Zd(),u=d.useState("instantType"),{children:f,state:m}=a7({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:u};return ve("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:s7})})});function oB(){return new Ef}var Ef,rB=p(()=>{"use strict";oR();Xh();Ef=class extends _d{constructor(){super(T3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Jt={};$t(Jt,{Arrow:()=>K3,Handle:()=>Ef,Popup:()=>G3,Portal:()=>F3,Positioner:()=>U3,Provider:()=>J3,Root:()=>N3,Trigger:()=>D3,Viewport:()=>tB,createHandle:()=>oB});var iB=p(()=>{"use strict";M3();B3();j3();W3();q3();X3();Q3();nB();rB()});var sB=p(()=>{"use strict"});var dOe,pOe,uOe,fOe,mOe,aB=p(()=>{"use strict";Ce();dOe=j.open,pOe=j.closed,uOe=j.anchorHidden,fOe=j.side,mOe=j.align});var hOe,bOe,xOe,yOe,wOe,vOe,lB=p(()=>{"use strict";Ce();hOe=j.open,bOe=j.closed,xOe=j.startingStyle,yOe=j.endingStyle,wOe=j.side,vOe=j.align});var SOe,kOe,ROe,COe,cB=p(()=>{"use strict";Ce();SOe=j.open,kOe=j.closed,ROe=j.side,COe=j.align});var dB=p(()=>{"use strict"});var pB=p(()=>{"use strict"});var fi=p(()=>{"use strict";iB();Nh();sB();aB();lB();cB();dB();pB()});function eo(e){return ve(e.defaultTagName??"div",e,e)}var uB=p(()=>{"use strict";Ye()});var fB=p(()=>{"use strict";uB()});var Ji=p(()=>{"use strict";B4();l6();u8();c4();ix();_8();E8();N8();F8();P7();M7();Ja();bx();$7();Br();wO();vO();Ex();C7();AO();La();LO();qO();nL();sL();bL();NL();VL();WL();Hk();o9();Qn();CD();OD();tR();QD();f3();g3();b3();R3();fi();fB();});var or=yt((vLe,mB)=>{"use strict";mB.exports=window.wp.compose});function uR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yse(document)),e.__wpStyleRuntime}function qse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pR}]`))if(n.getAttribute(pR)===t)return!0;return!1}function gB(e,t,n){if(!e.head)return;let o=uR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(qse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(pR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Yse(e){let t=uR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)gB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Kse(e,t){let n=uR();n.styles.set(e,t);for(let o of n.documents.keys())gB(o,e,t)}var pR,fR,hB=p(()=>{"use strict";pR="data-wp-hash";typeof process>"u",Kse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");fR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var bB,mR,gR,xB=p(()=>{"use strict";Me();bB=l(Ne(),1);hB();mR=l(E(),1),gR=(0,bB.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,mR.jsx)("svg",{className:Q(fR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,mR.jsx)("path",{className:fR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var hR=p(()=>{"use strict";xB()});function xR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zse(document)),e.__wpStyleRuntime}function Xse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${bR}]`))if(n.getAttribute(bR)===t)return!0;return!1}function yB(e,t,n){if(!e.head)return;let o=xR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Xse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(bR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Zse(e){let t=xR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jse(e,t){let n=xR();n.styles.set(e,t);for(let o of n.documents.keys())yB(o,e,t)}var bR,Oo,Jx=p(()=>{"use strict";bR="data-wp-hash";typeof process>"u",Jse("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Oo={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function wR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eae(document)),e.__wpStyleRuntime}function Qse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${yR}]`))if(n.getAttribute(yR)===t)return!0;return!1}function wB(e,t,n){if(!e.head)return;let o=wR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Qse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function eae(e){let t=wR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)wB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tae(e,t){let n=wR();n.styles.set(e,t);for(let o of n.documents.keys())wB(o,e,t)}var yR,nl,Tf=p(()=>{"use strict";yR="data-wp-hash";typeof process>"u",tae("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");nl={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as nae}from"@wordpress/a11y";var Qx,vB,ey,_B,SB=p(()=>{"use strict";ix();Me();Qx=l(Ne(),1),vB=l(Pe(),1);hR();Jx();Bs();Tf();Vi();ey=l(E(),1),_B=(0,Qx.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,vB.__)("Loading"),children:c,...u},f){let m=Q(xn.button,Yn["box-sizing"],nl["outset-ring--focus-except-active"],n!=="unstyled"&&Oo.button,Oo[`is-${t}`],Oo[`is-${n}`],Oo[`is-${o}`],a&&Oo["is-loading"],r);return(0,Qx.useEffect)(()=>{a&&d&&nae(d)},[a,d]),(0,ey.jsxs)(mf,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...u,children:[c,a&&n!=="unstyled"&&(0,ey.jsx)(gR,{className:Oo.spinner})]})})});var ae=yt((HLe,kB)=>{"use strict";kB.exports=window.wp.primitives});var RB,CB,EB,ut,TB=p(()=>{"use strict";RB=l(Ne(),1),CB=l(ae(),1),EB=l(E(),1),ut=(0,RB.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,EB.jsx)(CB.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var ol=p(()=>{"use strict";TB()});var PB,IB,Pf,vR=p(()=>{"use strict";Me();PB=l(Ne(),1);ol();Jx();IB=l(E(),1),Pf=(0,PB.forwardRef)(function({className:t,icon:n,...o},r){return(0,IB.jsx)(ut,{ref:r,icon:n,className:Q(Oo.icon,t),size:24,...o})})});var Lo,_R=p(()=>{"use strict";SB();vR();Pf.displayName="Button.Icon";Lo=Object.assign(_B,{Icon:Pf})});var ty,SR,NB=p(()=>{"use strict";ty=l(Ne(),1),SR=(0,ty.forwardRef)(({icon:e,size:t=24,style:n,...o},r)=>{let i=e.props.style,s=i||n?{...i,...n}:void 0;return(0,ty.cloneElement)(e,{width:t,height:t,...o,...s?{style:s}:{},ref:r})})});var ny,kR,RR,MB=p(()=>{"use strict";ny=l(ae(),1),kR=l(E(),1),RR=(0,kR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kR.jsx)(ny.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var oy,CR,ER,AB=p(()=>{"use strict";oy=l(ae(),1),CR=l(E(),1),ER=(0,CR.jsx)(oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(oy.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var ry,TR,PR,OB=p(()=>{"use strict";ry=l(ae(),1),TR=l(E(),1),PR=(0,TR.jsx)(ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ry.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var iy,IR,If,LB=p(()=>{"use strict";iy=l(ae(),1),IR=l(E(),1),If=(0,IR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IR.jsx)(iy.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var sy,NR,Qi,DB=p(()=>{"use strict";sy=l(ae(),1),NR=l(E(),1),Qi=(0,NR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NR.jsx)(sy.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var ay,MR,es,BB=p(()=>{"use strict";ay=l(ae(),1),MR=l(E(),1),es=(0,MR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(ay.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var ly,AR,OR,VB=p(()=>{"use strict";ly=l(ae(),1),AR=l(E(),1),OR=(0,AR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(ly.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var cy,LR,jr,HB=p(()=>{"use strict";cy=l(ae(),1),LR=l(E(),1),jr=(0,LR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(cy.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var dy,DR,BR,FB=p(()=>{"use strict";dy=l(ae(),1),DR=l(E(),1),BR=(0,DR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(dy.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Nf,Mf,Af,jB=p(()=>{"use strict";Nf=l(ae(),1),Mf=l(E(),1),Af=(0,Mf.jsxs)(Nf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Mf.jsx)(Nf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Mf.jsx)(Nf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var py,VR,HR,zB=p(()=>{"use strict";py=l(ae(),1),VR=l(E(),1),HR=(0,VR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(py.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var uy,FR,rl,UB=p(()=>{"use strict";uy=l(ae(),1),FR=l(E(),1),rl=(0,FR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FR.jsx)(uy.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var fy,jR,zR,WB=p(()=>{"use strict";fy=l(ae(),1),jR=l(E(),1),zR=(0,jR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(fy.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Of,Lf,UR,$B=p(()=>{"use strict";Of=l(ae(),1),Lf=l(E(),1),UR=(0,Lf.jsxs)(Of.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Lf.jsx)(Of.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Lf.jsx)(Of.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var mc,gc,my,GB=p(()=>{"use strict";mc=l(ae(),1),gc=l(E(),1),my=(0,gc.jsxs)(mc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gc.jsx)(mc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,gc.jsx)(mc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,gc.jsx)(mc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,gc.jsx)(mc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var gy,WR,$R,qB=p(()=>{"use strict";gy=l(ae(),1),WR=l(E(),1),$R=(0,WR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(gy.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var hy,GR,il,YB=p(()=>{"use strict";hy=l(ae(),1),GR=l(E(),1),il=(0,GR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(hy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var by,qR,Df,KB=p(()=>{"use strict";by=l(ae(),1),qR=l(E(),1),Df=(0,qR.jsx)(by.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qR.jsx)(by.Path,{d:"M7 12L10 15L17 8"})})});var xy,YR,KR,XB=p(()=>{"use strict";xy=l(ae(),1),YR=l(E(),1),KR=(0,YR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(xy.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var yy,XR,rr,ZB=p(()=>{"use strict";yy=l(ae(),1),XR=l(E(),1),rr=(0,XR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(yy.Path,{d:"M7 11L12 15L17 11"})})});var wy,ZR,JR,JB=p(()=>{"use strict";wy=l(ae(),1),ZR=l(E(),1),JR=(0,ZR.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(wy.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var vy,QR,hc,QB=p(()=>{"use strict";vy=l(ae(),1),QR=l(E(),1),hc=(0,QR.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(vy.Path,{d:"M14 6.5L9 12L14 17.5"})})});var _y,eC,tC,eV=p(()=>{"use strict";_y=l(ae(),1),eC=l(E(),1),tC=(0,eC.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eC.jsx)(_y.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Sy,nC,Bf,tV=p(()=>{"use strict";Sy=l(ae(),1),nC=l(E(),1),Bf=(0,nC.jsx)(Sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nC.jsx)(Sy.Path,{d:"M10 6.5L15 12L10 17.5"})})});var ky,oC,Ks,nV=p(()=>{"use strict";ky=l(ae(),1),oC=l(E(),1),Ks=(0,oC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oC.jsx)(ky.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Ry,rC,iC,oV=p(()=>{"use strict";Ry=l(ae(),1),rC=l(E(),1),iC=(0,rC.jsx)(Ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rC.jsx)(Ry.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Cy,sC,aC,rV=p(()=>{"use strict";Cy=l(ae(),1),sC=l(E(),1),aC=(0,sC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(Cy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Ey,lC,Ty,iV=p(()=>{"use strict";Ey=l(ae(),1),lC=l(E(),1),Ty=(0,lC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lC.jsx)(Ey.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Jd,Qd,cC,sV=p(()=>{"use strict";Jd=l(ae(),1),Qd=l(E(),1),cC=(0,Qd.jsxs)(Jd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qd.jsx)(Jd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Qd.jsx)(Jd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Qd.jsx)(Jd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Py,dC,Xs,aV=p(()=>{"use strict";Py=l(ae(),1),dC=l(E(),1),Xs=(0,dC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dC.jsx)(Py.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Iy,pC,uC,lV=p(()=>{"use strict";Iy=l(ae(),1),pC=l(E(),1),uC=(0,pC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pC.jsx)(Iy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Vf,Hf,Zs,cV=p(()=>{"use strict";Vf=l(ae(),1),Hf=l(E(),1),Zs=(0,Hf.jsxs)(Vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Vf.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Hf.jsx)(Vf.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var ho,bo,fC,dV=p(()=>{"use strict";ho=l(ae(),1),bo=l(E(),1),fC=(0,bo.jsxs)(ho.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bo.jsx)(ho.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,bo.jsx)(ho.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,bo.jsx)(ho.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var Ny,mC,gC,pV=p(()=>{"use strict";Ny=l(ae(),1),mC=l(E(),1),gC=(0,mC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mC.jsx)(Ny.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var My,hC,Ay,uV=p(()=>{"use strict";My=l(ae(),1),hC=l(E(),1),Ay=(0,hC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(My.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Oy,bC,xC,fV=p(()=>{"use strict";Oy=l(ae(),1),bC=l(E(),1),xC=(0,bC.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bC.jsx)(Oy.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Ly,yC,ts,mV=p(()=>{"use strict";Ly=l(ae(),1),yC=l(E(),1),ts=(0,yC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(Ly.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Ff,jf,Dy,gV=p(()=>{"use strict";Ff=l(ae(),1),jf=l(E(),1),Dy=(0,jf.jsxs)(Ff.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jf.jsx)(Ff.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,jf.jsx)(Ff.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var zf,Uf,wC,hV=p(()=>{"use strict";zf=l(ae(),1),Uf=l(E(),1),wC=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,Uf.jsx)(zf.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Wf,$f,vC,bV=p(()=>{"use strict";Wf=l(ae(),1),$f=l(E(),1),vC=(0,$f.jsxs)(Wf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$f.jsx)(Wf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,$f.jsx)(Wf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var By,_C,SC,xV=p(()=>{"use strict";By=l(ae(),1),_C=l(E(),1),SC=(0,_C.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_C.jsx)(By.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Vy,kC,Js,yV=p(()=>{"use strict";Vy=l(ae(),1),kC=l(E(),1),Js=(0,kC.jsx)(Vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kC.jsx)(Vy.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Hy,RC,ep,wV=p(()=>{"use strict";Hy=l(ae(),1),RC=l(E(),1),ep=(0,RC.jsx)(Hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(Hy.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Gf,qf,CC,vV=p(()=>{"use strict";Gf=l(ae(),1),qf=l(E(),1),CC=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,qf.jsx)(Gf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Yf,Kf,Xf,_V=p(()=>{"use strict";Yf=l(ae(),1),Kf=l(E(),1),Xf=(0,Kf.jsxs)(Yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kf.jsx)(Yf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Kf.jsx)(Yf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Fy,EC,ns,SV=p(()=>{"use strict";Fy=l(ae(),1),EC=l(E(),1),ns=(0,EC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,EC.jsx)(Fy.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var jy,TC,Qs,kV=p(()=>{"use strict";jy=l(ae(),1),TC=l(E(),1),Qs=(0,TC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TC.jsx)(jy.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var zy,PC,IC,RV=p(()=>{"use strict";zy=l(ae(),1),PC=l(E(),1),IC=(0,PC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PC.jsx)(zy.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Uy,NC,MC,CV=p(()=>{"use strict";Uy=l(ae(),1),NC=l(E(),1),MC=(0,NC.jsx)(Uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)(Uy.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Wy,AC,OC,EV=p(()=>{"use strict";Wy=l(ae(),1),AC=l(E(),1),OC=(0,AC.jsx)(Wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AC.jsx)(Wy.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var $y,LC,DC,TV=p(()=>{"use strict";$y=l(ae(),1),LC=l(E(),1),DC=(0,LC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)($y.Path,{d:"M5 12H19"})})});var Gy,BC,Zf,PV=p(()=>{"use strict";Gy=l(ae(),1),BC=l(E(),1),Zf=(0,BC.jsx)(Gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BC.jsx)(Gy.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var qy,VC,Yy,IV=p(()=>{"use strict";qy=l(ae(),1),VC=l(E(),1),Yy=(0,VC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VC.jsx)(qy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ky,HC,FC,NV=p(()=>{"use strict";Ky=l(ae(),1),HC=l(E(),1),FC=(0,HC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Ky.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Jf,Qf,Xy,MV=p(()=>{"use strict";Jf=l(ae(),1),Qf=l(E(),1),Xy=(0,Qf.jsxs)(Jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qf.jsx)(Jf.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Qf.jsx)(Jf.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Zy,jC,zC,AV=p(()=>{"use strict";Zy=l(ae(),1),jC=l(E(),1),zC=(0,jC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(Zy.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Jy,UC,WC,OV=p(()=>{"use strict";Jy=l(ae(),1),UC=l(E(),1),WC=(0,UC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(Jy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var ea,ta,$C,LV=p(()=>{"use strict";ea=l(ae(),1),ta=l(E(),1),$C=(0,ta.jsxs)(ea.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ta.jsx)(ea.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,ta.jsx)(ea.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,ta.jsx)(ea.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,ta.jsx)(ea.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,ta.jsx)(ea.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,ta.jsx)(ea.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var Qy,GC,ew,DV=p(()=>{"use strict";Qy=l(ae(),1),GC=l(E(),1),ew=(0,GC.jsx)(Qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GC.jsx)(Qy.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var em,tm,tw,BV=p(()=>{"use strict";em=l(ae(),1),tm=l(E(),1),tw=(0,tm.jsxs)(em.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tm.jsx)(em.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,tm.jsx)(em.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var nw,qC,sl,VV=p(()=>{"use strict";nw=l(ae(),1),qC=l(E(),1),sl=(0,qC.jsx)(nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qC.jsx)(nw.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var nm,om,rm,HV=p(()=>{"use strict";nm=l(ae(),1),om=l(E(),1),rm=(0,om.jsxs)(nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,om.jsx)(nm.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,om.jsx)(nm.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var im,sm,ow,FV=p(()=>{"use strict";im=l(ae(),1),sm=l(E(),1),ow=(0,sm.jsxs)(im.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sm.jsx)(im.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,sm.jsx)(im.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var am,lm,tp,jV=p(()=>{"use strict";am=l(ae(),1),lm=l(E(),1),tp=(0,lm.jsxs)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lm.jsx)(am.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,lm.jsx)(am.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var rw,YC,al,zV=p(()=>{"use strict";rw=l(ae(),1),YC=l(E(),1),al=(0,YC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YC.jsx)(rw.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var iw,KC,XC,UV=p(()=>{"use strict";iw=l(ae(),1),KC=l(E(),1),XC=(0,KC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(iw.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var sw,ZC,np,WV=p(()=>{"use strict";sw=l(ae(),1),ZC=l(E(),1),np=(0,ZC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZC.jsx)(sw.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var aw,JC,op,$V=p(()=>{"use strict";aw=l(ae(),1),JC=l(E(),1),op=(0,JC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(aw.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var cm,dm,QC,GV=p(()=>{"use strict";cm=l(ae(),1),dm=l(E(),1),QC=(0,dm.jsxs)(cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dm.jsx)(cm.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,dm.jsx)(cm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var lw,e5,bc,qV=p(()=>{"use strict";lw=l(ae(),1),e5=l(E(),1),bc=(0,e5.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e5.jsx)(lw.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var cw,t5,dw,YV=p(()=>{"use strict";cw=l(ae(),1),t5=l(E(),1),dw=(0,t5.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t5.jsx)(cw.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var pw,n5,rp,KV=p(()=>{"use strict";pw=l(ae(),1),n5=l(E(),1),rp=(0,n5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n5.jsx)(pw.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var uw,o5,fw,XV=p(()=>{"use strict";uw=l(ae(),1),o5=l(E(),1),fw=(0,o5.jsx)(uw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(uw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var mw,r5,i5,ZV=p(()=>{"use strict";mw=l(ae(),1),r5=l(E(),1),i5=(0,r5.jsx)(mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(mw.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var gw,s5,xc,JV=p(()=>{"use strict";gw=l(ae(),1),s5=l(E(),1),xc=(0,s5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(gw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var ip,pm,a5,QV=p(()=>{"use strict";ip=l(ae(),1),pm=l(E(),1),a5=(0,pm.jsxs)(ip.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pm.jsx)(ip.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,pm.jsx)(ip.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var hw,l5,ir,eH=p(()=>{"use strict";hw=l(ae(),1),l5=l(E(),1),ir=(0,l5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l5.jsx)(hw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var bw,c5,d5,tH=p(()=>{"use strict";bw=l(ae(),1),c5=l(E(),1),d5=(0,c5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c5.jsx)(bw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var xw,p5,sp,nH=p(()=>{"use strict";xw=l(ae(),1),p5=l(E(),1),sp=(0,p5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p5.jsx)(xw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var yw,u5,f5,oH=p(()=>{"use strict";yw=l(ae(),1),u5=l(E(),1),f5=(0,u5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u5.jsx)(yw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var ww,m5,ap,rH=p(()=>{"use strict";ww=l(ae(),1),m5=l(E(),1),ap=(0,m5.jsx)(ww.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m5.jsx)(ww.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var vw,g5,h5,iH=p(()=>{"use strict";vw=l(ae(),1),g5=l(E(),1),h5=(0,g5.jsx)(vw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g5.jsx)(vw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var _w,b5,yc,sH=p(()=>{"use strict";_w=l(ae(),1),b5=l(E(),1),yc=(0,b5.jsx)(_w.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b5.jsx)(_w.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var um,fm,lp,aH=p(()=>{"use strict";um=l(ae(),1),fm=l(E(),1),lp=(0,fm.jsxs)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fm.jsx)(um.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,fm.jsx)(um.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var mm,gm,Sw,lH=p(()=>{"use strict";mm=l(ae(),1),gm=l(E(),1),Sw=(0,gm.jsxs)(mm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gm.jsx)(mm.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,gm.jsx)(mm.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var kw,x5,hm,cH=p(()=>{"use strict";kw=l(ae(),1),x5=l(E(),1),hm=(0,x5.jsx)(kw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x5.jsx)(kw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var bm,xm,y5,dH=p(()=>{"use strict";bm=l(ae(),1),xm=l(E(),1),y5=(0,xm.jsxs)(bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xm.jsx)(bm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,xm.jsx)(bm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var ym,wm,Rw,pH=p(()=>{"use strict";ym=l(ae(),1),wm=l(E(),1),Rw=(0,wm.jsxs)(ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wm.jsx)(ym.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,wm.jsx)(ym.Path,{d:"M15 15L11.75 12.25V8"})]})});var Cw,w5,ll,uH=p(()=>{"use strict";Cw=l(ae(),1),w5=l(E(),1),ll=(0,w5.jsx)(Cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w5.jsx)(Cw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var Ew,v5,wc,fH=p(()=>{"use strict";Ew=l(ae(),1),v5=l(E(),1),wc=(0,v5.jsx)(Ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v5.jsx)(Ew.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var vm,_m,_5,mH=p(()=>{"use strict";vm=l(ae(),1),_m=l(E(),1),_5=(0,_m.jsxs)(vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,_m.jsx)(vm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,_m.jsx)(vm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var Tw,S5,k5,gH=p(()=>{"use strict";Tw=l(ae(),1),S5=l(E(),1),k5=(0,S5.jsx)(Tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S5.jsx)(Tw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var Pw,R5,C5,hH=p(()=>{"use strict";Pw=l(ae(),1),R5=l(E(),1),C5=(0,R5.jsx)(Pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R5.jsx)(Pw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var cp,dp,pp,bH=p(()=>{"use strict";cp=l(ae(),1),dp=l(E(),1),pp=(0,dp.jsxs)(cp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dp.jsx)(cp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,dp.jsx)(cp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,dp.jsx)(cp.Path,{d:"M5 19.25H12"})]})});var Iw,E5,Sm,xH=p(()=>{"use strict";Iw=l(ae(),1),E5=l(E(),1),Sm=(0,E5.jsx)(Iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,E5.jsx)(Iw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var yH=p(()=>{"use strict";MB();AB();OB();LB();DB();BB();VB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eV();tV();nV();oV();rV();iV();sV();aV();lV();cV();dV();pV();uV();fV();mV();gV();hV();bV();xV();yV();wV();vV();_V();SV();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();BV();VV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eH();tH();nH();oH();rH();iH();sH();aH();lH();cH();dH();pH();uH();fH();mH();gH();hH();bH();xH()});var $e=p(()=>{"use strict";NB();yH()});function P5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rae(document)),e.__wpStyleRuntime}function oae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${T5}]`))if(n.getAttribute(T5)===t)return!0;return!1}function wH(e,t,n){if(!e.head)return;let o=P5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(oae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(T5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function rae(e){let t=P5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)wH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function iae(e,t){let n=P5();n.styles.set(e,t);for(let o of n.documents.keys())wH(o,e,t)}var T5,vH,_H=p(()=>{"use strict";T5="data-wp-hash";typeof process>"u",iae("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");vH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var SH,vc,kH=p(()=>{"use strict";Ji();SH=l(Ne(),1);_H();vc=(0,SH.forwardRef)(function({render:t,...n},o){return eo({render:t,ref:o,props:Rt({className:vH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var km=p(()=>{"use strict";kH()});function RH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Rm.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Rm,Mw,Nw,CH,EH,TH=p(()=>{"use strict";Rm=l(Ne(),1),Mw=l(Pe(),1);km();Nw=l(E(),1);CH=(0,Rm.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Nw.jsx)(vc,{id:t,"aria-hidden":"true",render:(0,Nw.jsx)("span",{ref:o}),children:(0,Mw.sprintf)((0,Mw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),EH=(0,Rm.forwardRef)(function({className:t,shortcut:n},o){return(0,Nw.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function PH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=sr.Children.toArray(e),s=(0,sr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,sr.isValidElement)(d)&&d.type===n);if(sae&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function I5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,sr.useId)(),s=(0,sr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=PH(e,t),u=d?c??i:void 0,f=a.map((x,w)=>x??`${s}-${w}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:y,descriptionValidationToken:b}=t;return{contentChildren:sr.Children.map(e,x=>{if(!(0,sr.isValidElement)(x))return x;if(x.type===h)return x.props.id===u?x:(0,sr.cloneElement)(x,{id:u});if(x.type!==y)return x;let w=f[g++];return!b&&x.props.id===w?x:(0,sr.cloneElement)(x,{id:w,...b&&{validationToken:b}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:u)}}}var sr,sae,IH=p(()=>{"use strict";sr=l(Ne(),1),sae=!1});var NH=p(()=>{"use strict";IH()});function M5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lae(document)),e.__wpStyleRuntime}function aae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N5}]`))if(n.getAttribute(N5)===t)return!0;return!1}function MH(e,t,n){if(!e.head)return;let o=M5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(aae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function lae(e){let t=M5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)MH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cae(e,t){let n=M5();n.styles.set(e,t);for(let o of n.documents.keys())MH(o,e,t)}var N5,A5,AH=p(()=>{"use strict";N5="data-wp-hash";typeof process>"u",cae("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');A5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var OH,na,LH=p(()=>{"use strict";Ji();Me();OH=l(Ne(),1);AH();Vi();na=(0,OH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return eo({render:n,defaultTagName:"span",ref:i,props:Rt(r,{className:Q(A5.text,xn.heading,xn.p,A5[t],o)})})})});var up=p(()=>{"use strict";LH()});function fp(e,t,n){return(0,DH.cloneElement)(e??t,{children:n})}var DH,O5=p(()=>{"use strict";DH=l(Ne(),1)});function D5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&pae(document)),e.__wpStyleRuntime}function dae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${L5}]`))if(n.getAttribute(L5)===t)return!0;return!1}function BH(e,t,n){if(!e.head)return;let o=D5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(dae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(L5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function pae(e){let t=D5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)BH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function uae(e,t){let n=D5();n.styles.set(e,t);for(let o of n.documents.keys())BH(o,e,t)}var L5,Et,os=p(()=>{"use strict";L5="data-wp-hash";typeof process>"u",uae("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Et={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function VH(e="anchor"){switch(e){case"available":return Et["is-width-available"];case"content":return Et["is-width-content"];case"lg":return Et["is-width-lg"];case"md":return Et["is-width-md"];case"sm":return Et["is-width-sm"];case"anchor":return Et["is-width-anchor"];default:return!1}}var HH=p(()=>{"use strict";os()});function V5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mae(document)),e.__wpStyleRuntime}function fae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${B5}]`))if(n.getAttribute(B5)===t)return!0;return!1}function FH(e,t,n){if(!e.head)return;let o=V5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mae(e){let t=V5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)FH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gae(e,t){let n=V5();n.styles.set(e,t);for(let o of n.documents.keys())FH(o,e,t)}var B5,H5,jH=p(()=>{"use strict";B5="data-wp-hash";typeof process>"u",gae("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");H5={slot:"_9e7887c25dedb459__slot"}});function hae(){return typeof document>"u"?null:document}function bae(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function F5(e){return e.setAttribute("aria-hidden","false"),e}function xae(e){let t=e.createElement("div");return t.setAttribute(zH,""),H5.slot&&t.classList.add(H5.slot),e.body.appendChild(t),t}function Aw(){if(typeof window>"u"||!bae()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=hae();if(!e||!e.body)return;if(rs&&rs.ownerDocument===e&&rs.isConnected)return F5(rs);let t=e.querySelector(`[${zH}]`);return t instanceof HTMLDivElement?(rs=F5(t),rs):(rs?.isConnected&&rs.remove(),rs=F5(xae(e)),rs)}var zH,rs,j5=p(()=>{"use strict";jH();zH="data-wp-compat-overlay-slot";rs=null});var UH,WH=p(()=>{"use strict";UH={align:"start",sideOffset:8,collisionPadding:12}});function Ow({children:e}){return(0,GH.jsx)(hx,{direction:(0,$H.isRTL)()?"rtl":"ltr",children:e})}var $H,GH,z5=p(()=>{"use strict";bx();$H=l(Pe(),1),GH=l(E(),1)});function qH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,mp.useRef)(null),i=e??r,[s,a]=(0,mp.useState)(t??!1),d=o??s;return(0,mp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,u){n?.(c,u),u.isCanceled||a(c)}}}var mp,YH=p(()=>{"use strict";mp=l(Ne(),1)});var KH,XH,ZH,JH=p(()=>{"use strict";fi();KH=l(Ne(),1);j5();XH=l(E(),1),ZH=(0,KH.forwardRef)(function({container:t,...n},o){return(0,XH.jsx)(Jt.Portal,{container:t===void 0?Aw():t,...n,ref:o})})});function W5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wae(document)),e.__wpStyleRuntime}function yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${U5}]`))if(n.getAttribute(U5)===t)return!0;return!1}function QH(e,t,n){if(!e.head)return;let o=W5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(U5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wae(e){let t=W5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vae(e,t){let n=W5();n.styles.set(e,t);for(let o of n.documents.keys())QH(o,e,t)}var U5,Lw,$5=p(()=>{"use strict";U5="data-wp-hash";typeof process>"u",vae("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Lw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var eF,tF,nF,oF=p(()=>{"use strict";Me();fi();eF=l(Ne(),1);Bs();$5();tF=l(E(),1),nF=(0,eF.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,tF.jsx)(Jt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:Q(Yn["box-sizing"],Lw.positioner,n)})})});var rF,Dw,G5,iF=p(()=>{"use strict";Me();fi();rF=l(Ne(),1);JH();oF();O5();$5();Dw=l(E(),1),G5=(0,rF.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Dw.jsx)(Jt.Popup,{ref:s,className:Q(Lw.popup,r),...i,children:o}),d=fp(n,(0,Dw.jsx)(nF,{}),a);return fp(t,(0,Dw.jsx)(ZH,{}),d)})});var sF,aF,q5,lF=p(()=>{"use strict";fi();sF=l(Ne(),1),aF=l(E(),1),q5=(0,sF.forwardRef)(function(t,n){return(0,aF.jsx)(Jt.Trigger,{ref:n,...t})})});function K5(e){return(0,Y5.jsx)(Ow,{children:(0,Y5.jsx)(Jt.Root,{...e})})}var Y5,cF=p(()=>{"use strict";fi();z5();Y5=l(E(),1)});var dF=p(()=>{"use strict";iF();lF();cF()});function Z5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kae(document)),e.__wpStyleRuntime}function Sae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${X5}]`))if(n.getAttribute(X5)===t)return!0;return!1}function pF(e,t,n){if(!e.head)return;let o=Z5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Sae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(X5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kae(e){let t=Z5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)pF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rae(e,t){let n=Z5();n.styles.set(e,t);for(let o of n.documents.keys())pF(o,e,t)}var X5,_c,uF=p(()=>{"use strict";X5="data-wp-hash";typeof process>"u",Rae("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');_c={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var fF,mF,Sc,Cm,gF=p(()=>{"use strict";Ji();Me();fF=l(Ne(),1),mF=l(Pe(),1);Bs();Tf();uF();Vi();Sc=l(E(),1),Cm=(0,fF.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let u=r||/^_blank$/i.test(i??"");return eo({render:s,defaultTagName:"a",ref:c,props:Rt(d,{className:Q(xn.a,Yn["box-sizing"],nl["outset-ring--focus-except-active"],n!=="unstyled"&&_c.link,n!=="unstyled"&&u&&_c["link-with-icon"],n!=="unstyled"&&_c[`is-${o}`],n==="unstyled"&&_c["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Sc.jsxs)(Sc.Fragment,{children:[u&&n!=="unstyled"?(0,Sc.jsx)("span",{className:_c["link-contents"],children:t}):t,u&&(0,Sc.jsx)("span",{className:_c["link-icon"],role:"img","aria-label":(0,mF.__)("(opens in a new tab)")})]})})})})});var J5=p(()=>{"use strict";gF()});function eE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Eae(document)),e.__wpStyleRuntime}function Cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Q5}]`))if(n.getAttribute(Q5)===t)return!0;return!1}function hF(e,t,n){if(!e.head)return;let o=eE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Eae(e){let t=eE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)hF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Tae(e,t){let n=eE();n.styles.set(e,t);for(let o of n.documents.keys())hF(o,e,t)}var Q5,bF,xF=p(()=>{"use strict";Q5="data-wp-hash";typeof process>"u",Tae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");bF={stack:"_8e8e79c1a2eec43b__stack"}});var yF,Pae,zr,wF=p(()=>{"use strict";Ji();yF=l(Ne(),1);xF();Pae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},zr=(0,yF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&Pae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return eo({render:s,ref:d,props:Rt(a,{style:c,className:bF.stack})})})});var Bw=p(()=>{"use strict";wF()});function nE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Nae(document)),e.__wpStyleRuntime}function Iae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tE}]`))if(n.getAttribute(tE)===t)return!0;return!1}function vF(e,t,n){if(!e.head)return;let o=nE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Iae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Nae(e){let t=nE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Mae(e,t){let n=nE();n.styles.set(e,t);for(let o of n.documents.keys())vF(o,e,t)}var tE,oE,_F=p(()=>{"use strict";tE="data-wp-hash";typeof process>"u",Mae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");oE={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var SF,Ur,lt,kF=p(()=>{"use strict";Me();SF=l(Ne(),1);_R();ol();dF();TH();_F();Ur=l(E(),1),lt=(0,SF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":u,"aria-keyshortcuts":f,...m},g){let h=Q(oE["icon-button"],n),{descriptionId:y,targetProps:b}=RH({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,Ur.jsxs)(K5,{children:[(0,Ur.jsxs)(q5,{ref:g,...b,disabled:r&&!i,render:(0,Ur.jsx)(Lo,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Ur.jsx)(ut,{icon:s,size:24,className:oE.icon}),d&&y&&(0,Ur.jsx)(CH,{descriptionId:y,shortcut:d})]}),(0,Ur.jsxs)(G5,{positioner:c,children:[t,d&&(0,Ur.jsxs)(Ur.Fragment,{children:[" ",(0,Ur.jsx)(EH,{shortcut:d})]})]})]})})});var rE=p(()=>{"use strict";kF()});function sE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Oae(document)),e.__wpStyleRuntime}function Aae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${iE}]`))if(n.getAttribute(iE)===t)return!0;return!1}function RF(e,t,n){if(!e.head)return;let o=sE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Aae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(iE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Oae(e){let t=sE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)RF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Lae(e,t){let n=sE();n.styles.set(e,t);for(let o of n.documents.keys())RF(o,e,t)}var iE,CF,EF=p(()=>{"use strict";iE="data-wp-hash";typeof process>"u",Lae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");CF={"button-link":"_536f317cc24e88ad__button-link"}});var TF,PF,IF,NF=p(()=>{"use strict";Me();TF=l(Ne(),1);J5();Jx();EF();PF=l(E(),1),IF=(0,TF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,PF.jsx)(Cm,{ref:a,variant:"unstyled",className:Q(CF["button-link"],n!=="unstyled"&&Oo.button,Oo[`is-${t}`],Oo[`is-${n}`],Oo[`is-${o}`],r),...s,children:i})})});var MF,AF,aE,OF=p(()=>{"use strict";MF=l(Ne(),1);vR();AF=l(E(),1),aE=(0,MF.forwardRef)(function(t,n){return(0,AF.jsx)(Pf,{ref:n,...t})})});var dHe,LF=p(()=>{"use strict";NF();OF();aE.displayName="ButtonLink.Icon";dHe=Object.assign(IF,{Icon:aE})});function cE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bae(document)),e.__wpStyleRuntime}function Dae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${lE}]`))if(n.getAttribute(lE)===t)return!0;return!1}function DF(e,t,n){if(!e.head)return;let o=cE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Dae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(lE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Bae(e){let t=cE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)DF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vae(e,t){let n=cE();n.styles.set(e,t);for(let o of n.documents.keys())DF(o,e,t)}var lE,gp,BF=p(()=>{"use strict";lE="data-wp-hash";typeof process>"u",Vae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');gp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var VF,kc,dE,HF=p(()=>{"use strict";Me();VF=l(Ne(),1);$e();BF();up();ol();Vi();kc=l(E(),1),dE=(0,VF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,kc.jsxs)(na,{ref:a,className:Q(gp.badge,gp[`is-${t}-intent`],n),...s,render:r?(0,kc.jsx)(r.popover.Trigger,{className:Q(gp["infotip-trigger"],xn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,kc.jsx)("span",{className:gp.label,children:o}),r&&(0,kc.jsx)(ut,{icon:Xf,size:16,"aria-hidden":"true",className:gp["infotip-icon"]})]});return r?(0,kc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var FF=p(()=>{"use strict";HF()});var jF=p(()=>{"use strict"});function uE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fae(document)),e.__wpStyleRuntime}function Hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pE}]`))if(n.getAttribute(pE)===t)return!0;return!1}function zF(e,t,n){if(!e.head)return;let o=uE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(pE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fae(e){let t=uE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)zF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jae(e,t){let n=uE();n.styles.set(e,t);for(let o of n.documents.keys())zF(o,e,t)}var pE,fE,UF=p(()=>{"use strict";pE="data-wp-hash";typeof process>"u",jae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");fE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function gE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uae(document)),e.__wpStyleRuntime}function zae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mE}]`))if(n.getAttribute(mE)===t)return!0;return!1}function WF(e,t,n){if(!e.head)return;let o=gE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(zae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Uae(e){let t=gE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)WF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Wae(e,t){let n=gE();n.styles.set(e,t);for(let o of n.documents.keys())WF(o,e,t)}var mE,is,hE=p(()=>{"use strict";mE="data-wp-hash";typeof process>"u",Wae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');is={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Em,Tm,$F,GF=p(()=>{"use strict";Me();Em=l(Ne(),1);Vi();Bs();hE();Tm=l(E(),1),$F=(0,Em.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Tm.jsxs)("div",{ref:c,className:Q(xn.div,Yn["box-sizing"],is["input-layout"],is[`is-size-${r}`],o&&is["is-disabled"],i&&is["is-borderless"],t),...d,children:[Em.Children.count(s)>0&&(0,Tm.jsx)("div",{className:is["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Em.Children.count(a)>0&&(0,Tm.jsx)("div",{className:is["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var qF,YF,bE,KF=p(()=>{"use strict";Me();qF=l(Ne(),1);hE();YF=l(E(),1),bE=(0,qF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,YF.jsx)("div",{ref:r,className:Q(is["input-layout-slot"],is[`is-padding-${t}`],n),...o})});bE.displayName="InputLayout.Slot"});var mi,hp=p(()=>{"use strict";GF();KF();mi=Object.assign($F,{Slot:bE})});function XF(e){return e==null?"":String(e)}function ZF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,bp.useRef)(null),[c,u]=(0,bp.useState)(()=>XF(o));(0,bp.useEffect)(()=>{let g=d.current;if(!a||!g)return;u(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>u(g.value))},{ownerDocument:y}=g;return y.addEventListener("reset",h),()=>y.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&u(g),i?.(g,h)},m=a?c:XF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var bp,JF=p(()=>{"use strict";bp=l(Ne(),1)});var QF,ej,xE,cl,tj=p(()=>{"use strict";Ex();Me();QF=l(or(),1),ej=l(Ne(),1);Vi();Tf();UF();hp();JF();xE=l(E(),1),cl=(0,ej.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:u,...f}=ZF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,QF.useMergeRefs)([c,u]);return(0,xE.jsx)(mi,{className:Q(fE.layout,nl["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,xE.jsx)(yf,{ref:m,className:Q(xn.input,fE.input),...f,...d})})})});var Vw=p(()=>{"use strict";tj()});function wE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gae(document)),e.__wpStyleRuntime}function $ae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${yE}]`))if(n.getAttribute(yE)===t)return!0;return!1}function nj(e,t,n){if(!e.head)return;let o=wE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($ae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Gae(e){let t=wE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qae(e,t){let n=wE();n.styles.set(e,t);for(let o of n.documents.keys())nj(o,e,t)}var yE,oj,rj=p(()=>{"use strict";yE="data-wp-hash";typeof process>"u",qae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");oj={"search-icon":"c77daded24059704__search-icon"}});function _E(){return(0,vE.jsx)(mi.Slot,{padding:"minimal",children:(0,vE.jsx)(ut,{icon:xc,className:oj["search-icon"]})})}var vE,ij=p(()=>{"use strict";$e();ol();hp();rj();vE=l(E(),1)});var sj=p(()=>{"use strict";ij()});function kE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kae(document)),e.__wpStyleRuntime}function Yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${SE}]`))if(n.getAttribute(SE)===t)return!0;return!1}function aj(e,t,n){if(!e.head)return;let o=kE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(SE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kae(e){let t=kE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)aj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xae(e,t){let n=kE();n.styles.set(e,t);for(let o of n.documents.keys())aj(o,e,t)}var SE,Rc,lj=p(()=>{"use strict";SE="data-wp-hash";typeof process>"u",Xae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Rc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var cj,RE,Zae,dj,pj=p(()=>{"use strict";Me();Br();cj=l(Ne(),1);Bs();Bw();RE=l(E(),1),Zae=e=>(0,RE.jsx)(zr,{...e,direction:"column",gap:"sm"}),dj=(0,cj.forwardRef)(function({className:t,render:n=Zae,...o},r){return(0,RE.jsx)(Zt.Root,{ref:r,className:Q(Yn["box-sizing"],t),render:n,...o})})});var uj,fj,mj,gj=p(()=>{"use strict";Br();uj=l(Ne(),1),fj=l(E(),1),mj=(0,uj.forwardRef)(function(t,n){return(0,fj.jsx)(Zt.Item,{ref:n,...t})})});function EE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qae(document)),e.__wpStyleRuntime}function Jae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${CE}]`))if(n.getAttribute(CE)===t)return!0;return!1}function hj(e,t,n){if(!e.head)return;let o=EE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Jae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(CE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qae(e){let t=EE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)hj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ele(e,t){let n=EE();n.styles.set(e,t);for(let o of n.documents.keys())hj(o,e,t)}var CE,ss,Pm=p(()=>{"use strict";CE="data-wp-hash";typeof process>"u",ele("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');ss={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var bj,TE,xj,yj=p(()=>{"use strict";Me();Br();bj=l(Ne(),1);Pm();km();TE=l(E(),1),xj=(0,bj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,TE.jsx)(Zt.Label,{ref:i,className:Q(ss.label,o&&ss[`is-${o}`],t),...r});return n?(0,TE.jsx)(vc,{render:s}):s})});var wj,vj,_j,Sj=p(()=>{"use strict";Me();Br();wj=l(Ne(),1);Vi();Pm();vj=l(E(),1),_j=(0,wj.forwardRef)(function({className:t,...n},o){return(0,vj.jsx)(Zt.Description,{ref:o,className:Q(xn.p,ss.description,t),...n})})});var kj,Rj,dl,Cj,Ej=p(()=>{"use strict";Me();Br();kj=l(Ne(),1),Rj=l(Pe(),1);Pm();km();dl=l(E(),1),Cj=(0,kj.forwardRef)(function({className:t,...n},o){return(0,dl.jsxs)(dl.Fragment,{children:[(0,dl.jsx)(vc,{render:(0,dl.jsx)(Zt.Description,{}),children:(0,Rj.__)("More details follow the field.")}),(0,dl.jsx)("div",{ref:o,className:Q(ss.description,t),...n})]})})});var Tj,Pj,Ij,Nj=p(()=>{"use strict";Br();Tj=l(Ne(),1),Pj=l(E(),1),Ij=(0,Tj.forwardRef)(function(t,n){return(0,Pj.jsx)(Zt.Control,{ref:n,...t})})});var Mj,PE,Aj=p(()=>{"use strict";Ji();Me();Mj=l(Ne(),1);Pm();PE=(0,Mj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return eo({defaultTagName:"span",render:n,ref:i,props:Rt(r,{className:Q(ss.label,o&&ss[`is-${o}`],t)})})});PE.displayName="Field.VisualLabel"});var Qt={};$t(Qt,{Control:()=>Ij,Description:()=>_j,Details:()=>Cj,Item:()=>mj,Label:()=>xj,Root:()=>dj,VisualLabel:()=>PE});var Oj=p(()=>{"use strict";pj();gj();yj();Sj();Ej();Nj();Aj()});var Lj,Dj,Im,IE=p(()=>{"use strict";Qn();Me();Lj=l(Ne(),1);os();Dj=l(E(),1),Im=(0,Lj.forwardRef)(function({className:t,children:n,...o},r){return(0,Dj.jsx)(it.Group,{className:Q(Et.group,t),ref:r,...o,children:n})})});var Bj,NE,Nm,ME=p(()=>{"use strict";Qn();Me();Bj=l(Ne(),1);up();os();NE=l(E(),1),Nm=(0,Bj.forwardRef)(function({className:t,children:n,...o},r){return(0,NE.jsx)(na,{variant:"heading-sm",className:Q(Et["group-label"],t),render:(0,NE.jsx)(it.GroupLabel,{ref:r,...o}),children:n})})});var Vj,Hj,Fj,Cc,Hw=p(()=>{"use strict";Me();Vj=l(Ne(),1);up();os();Hj=l(E(),1),Fj=Symbol(),Cc=(0,Vj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,Hj.jsx)(na,{ref:n,variant:"body-sm",className:Q(Et["item-description"],o),...i})})});var jj,AE,Ec,Fw=p(()=>{"use strict";Qn();Me();jj=l(Ne(),1);up();os();AE=l(E(),1),Ec=(0,jj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,AE.jsx)(na,{ref:i,variant:"body-md",render:(0,AE.jsx)(it.ItemText,{render:o}),className:Q(Et["item-label"],n),...r,children:t})})});var zj,xp,tle,Uj,Wj=p(()=>{"use strict";Qn();Me();zj=l(Ne(),1);$e();NH();Vi();os();Bs();ol();Hw();Fw();xp=l(E(),1),tle={Label:Ec,Description:Cc,descriptionValidationToken:Fj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Uj=(0,zj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:u,itemAriaProps:f}=I5(r,tle,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,xp.jsxs)(it.Item,{className:Q(xn.div,Yn["box-sizing"],Et.item,o==="small"&&Et["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,xp.jsx)("span",{className:Et["item-icon"],children:(0,xp.jsx)(ut,{icon:Df,className:Et["item-indicator-icon"],size:20})}),(0,xp.jsx)("div",{className:Et["item-text"],children:u})]})})});var $j,Gj,jw,OE=p(()=>{"use strict";Qn();$j=l(Ne(),1);j5();Gj=l(E(),1),jw=(0,$j.forwardRef)(function({container:t,...n},o){return(0,Gj.jsx)(it.Portal,{container:t===void 0?Aw():t,...n,ref:o})})});function DE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ole(document)),e.__wpStyleRuntime}function nle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${LE}]`))if(n.getAttribute(LE)===t)return!0;return!1}function qj(e,t,n){if(!e.head)return;let o=DE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(nle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(LE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ole(e){let t=DE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)qj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function rle(e,t){let n=DE();n.styles.set(e,t);for(let o of n.documents.keys())qj(o,e,t)}var LE,zw,BE=p(()=>{"use strict";LE="data-wp-hash";typeof process>"u",rle("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");zw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Yj,Kj,Uw,VE=p(()=>{"use strict";Me();Qn();Yj=l(Ne(),1);Bs();os();BE();WH();Kj=l(E(),1),Uw=(0,Yj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Kj.jsx)(it.Positioner,{...UH,...o,alignItemWithTrigger:n,ref:r,className:Q(Yn["box-sizing"],zw.positioner,n&&Et["is-align-item-with-trigger"],t)})})});var Xj,Mm,Zj,Jj=p(()=>{"use strict";Qn();Me();Xj=l(Ne(),1);OE();VE();O5();os();HH();BE();Mm=l(E(),1),Zj=(0,Xj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Mm.jsx)(it.Popup,{ref:a,className:Q(Et.popup,VH(r),t),...s,children:(0,Mm.jsx)(it.List,{className:Q(Et["list-chrome"],Et["list-scroller"],zw.list),children:i})}),c=fp(o,(0,Mm.jsx)(Uw,{}),d);return fp(n,(0,Mm.jsx)(jw,{}),c)})});function Qj(e){let t=qH(e);return(0,HE.jsx)(Ow,{children:(0,HE.jsx)(it.Root,{...e,...t})})}var HE,ez=p(()=>{"use strict";Qn();z5();YH();HE=l(E(),1)});var tz,nz,Ww,FE=p(()=>{"use strict";Qn();Me();tz=l(Ne(),1);os();nz=l(E(),1),Ww=(0,tz.forwardRef)(function({className:t,orientation:n,...o},r){return(0,nz.jsx)(it.Separator,{ref:r,className:Q(Et.separator,t),...o})})});var oz,rz,yp,iz,sz=p(()=>{"use strict";Qn();Me();oz=l(Ne(),1);$e();rz=l(Pe(),1);Tf();lj();hp();ol();yp=l(E(),1),iz=(0,oz.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,rz.__)("Select"),...s},a){return(0,yp.jsx)(mi,{className:Q(nl["outset-ring--focus-within-except-active"],Rc["trigger-wrapper"],o==="minimal"&&Rc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,yp.jsxs)(it.Trigger,{...s,className:Q(Rc.trigger,o==="minimal"&&Rc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,yp.jsx)(it.Value,{placeholder:i,className:Rc["trigger-value"],children:r}),(0,yp.jsx)(ut,{className:Rc["trigger-caret"],icon:rr,size:18})]})})})});var gi={};$t(gi,{Group:()=>Im,GroupLabel:()=>Nm,Item:()=>Uj,ItemDescription:()=>Cc,ItemLabel:()=>Ec,Popup:()=>Zj,Portal:()=>jw,Positioner:()=>Uw,Root:()=>Qj,Separator:()=>Ww,Trigger:()=>iz});var az=p(()=>{"use strict";IE();ME();Wj();Hw();Fw();Jj();OE();VE();ez();FE();sz()});function zE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sle(document)),e.__wpStyleRuntime}function ile(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${jE}]`))if(n.getAttribute(jE)===t)return!0;return!1}function lz(e,t,n){if(!e.head)return;let o=zE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ile(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(jE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function sle(e){let t=zE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ale(e,t){let n=zE();n.styles.set(e,t);for(let o of n.documents.keys())lz(o,e,t)}var jE,UE,cz=p(()=>{"use strict";jE="data-wp-hash";typeof process>"u",ale("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");UE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function lle(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Gw,wp,$w,Am,Om,dz=p(()=>{"use strict";Me();Gw=l(or(),1),wp=l(Ne(),1),$w=l(Pe(),1);$e();rE();Vw();hp();sj();cz();Am=l(E(),1);Om=(0,wp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,$w.__)("Search"),autoComplete:r="off",...i},s){let a=(0,wp.useRef)(null),d=(0,Gw.useMergeRefs)([a,s]),[c,u]=(0,wp.useState)(!1);(0,Gw.useIsomorphicLayoutEffect)(()=>{u(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),lle(m))};return(0,Am.jsx)(cl,{ref:d,type:"search",className:Q(UE["search-input"],t),"aria-label":n??(c?void 0:(0,$w.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Am.jsx)(_E,{}),suffix:(0,Am.jsx)(mi.Slot,{padding:"minimal",className:UE["clear-slot"],children:(0,Am.jsx)(lt,{icon:Ks,label:(0,$w.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var pz=p(()=>{"use strict";dz()});function $E(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dle(document)),e.__wpStyleRuntime}function cle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${WE}]`))if(n.getAttribute(WE)===t)return!0;return!1}function uz(e,t,n){if(!e.head)return;let o=$E(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(WE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dle(e){let t=$E();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ple(e,t){let n=$E();n.styles.set(e,t);for(let o of n.documents.keys())uz(o,e,t)}var WE,pl,fz=p(()=>{"use strict";WE="data-wp-hash";typeof process>"u",ple("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');pl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var mz,Tc,oa,ule,fle,qw,gz=p(()=>{"use strict";tR();Me();mz=l(Ne(),1),Tc=l(ae(),1);Bs();fz();oa=l(E(),1),ule=(0,oa.jsx)(Tc.SVG,{className:Q(pl.label,pl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,oa.jsx)(Tc.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),fle=(0,oa.jsx)(Tc.SVG,{className:Q(pl.label,pl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,oa.jsx)(Tc.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),qw=(0,mz.forwardRef)(function({className:t,...n},o){return(0,oa.jsxs)(kf.Root,{ref:o,className:Q(Yn["box-sizing"],pl.root,t),...n,children:[(0,oa.jsxs)("span",{className:pl.labels,children:[ule,fle]}),(0,oa.jsx)(kf.Thumb,{className:pl.thumb})]})})});var hz=p(()=>{"use strict";gz()});function qE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gle(document)),e.__wpStyleRuntime}function mle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${GE}]`))if(n.getAttribute(GE)===t)return!0;return!1}function bz(e,t,n){if(!e.head)return;let o=qE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(mle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(GE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function gle(e){let t=qE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function hle(e,t){let n=qE();n.styles.set(e,t);for(let o of n.documents.keys())bz(o,e,t)}var GE,YE,xz=p(()=>{"use strict";GE="data-wp-hash";typeof process>"u",hle("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");YE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var XE,KE,ble,Yw,yz=p(()=>{"use strict";Ji();Me();XE=l(Ne(),1);xz();Vw();Vi();KE=l(E(),1),ble=(0,XE.forwardRef)(function({render:t,...n},o){return eo({render:t,defaultTagName:"textarea",ref:o,props:n})}),Yw=(0,XE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,KE.jsx)(cl,{ref:u,className:Q(YE.wrapper,t),style:a,render:(0,KE.jsx)(ble,{className:Q(xn.textarea,YE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var wz=p(()=>{"use strict";yz()});var ul=p(()=>{"use strict";Oj();Vw();hp();az();pz();hz();wz()});var vz=p(()=>{"use strict"});function JE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yle(document)),e.__wpStyleRuntime}function xle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${ZE}]`))if(n.getAttribute(ZE)===t)return!0;return!1}function _z(e,t,n){if(!e.head)return;let o=JE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(ZE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yle(e){let t=JE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_z(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wle(e,t){let n=JE();n.styles.set(e,t);for(let o of n.documents.keys())_z(o,e,t)}var ZE,Sz,kz=p(()=>{"use strict";ZE="data-wp-hash";typeof process>"u",wle("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");Sz={root:"df5861c8fb684609__root"}});var Rz,Pc,Lm,Cz=p(()=>{"use strict";Me();Rz=l(Ne(),1);ul();kz();Pc=l(E(),1),Lm=(0,Rz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Pc.jsxs)(Qt.Root,{className:Q(Sz.root,t),children:[(0,Pc.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Pc.jsx)(cl,{ref:a,...s}),o&&(0,Pc.jsx)(Qt.Description,{children:o}),r&&(0,Pc.jsx)(Qt.Details,{children:r})]})})});var Ez=p(()=>{"use strict";Cz()});var Tz=p(()=>{"use strict"});var Pz,Iz,Dm,QE=p(()=>{"use strict";Pz=l(Ne(),1);ul();Iz=l(E(),1),Dm=(0,Pz.forwardRef)(function(t,n){return(0,Iz.jsx)(gi.Item,{ref:n,...t})})});var Nz,Mz,Bm,e2=p(()=>{"use strict";Nz=l(Ne(),1);ul();Mz=l(E(),1),Bm=(0,Nz.forwardRef)(function(t,n){return(0,Mz.jsx)(gi.Trigger,{ref:n,...t})})});var Az,Wr,vle,Oz,Lz=p(()=>{"use strict";Ji();Az=l(Ne(),1);ul();QE();e2();Wr=l(E(),1),vle=(0,Wr.jsx)(Bm,{}),Oz=(0,Az.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:u="default",trigger:f,...m},g){let h=eo({render:f??vle,ref:g,props:{placeholder:d,size:u}});return(0,Wr.jsxs)(Qt.Root,{className:t,children:[(0,Wr.jsx)(Qt.Label,{hideFromVision:a,children:r}),(0,Wr.jsxs)(gi.Root,{items:o,...m,children:[h,(0,Wr.jsx)(gi.Popup,{width:c,children:n!==void 0?n:o?.map(y=>(0,Wr.jsxs)(Dm,{value:y,label:y.label,disabled:y.disabled,children:[(0,Wr.jsx)(gi.ItemLabel,{children:y.label}),y.description?(0,Wr.jsx)(gi.ItemDescription,{children:y.description}):null]},y.value??"null"))})]}),i&&(0,Wr.jsx)(Qt.Description,{children:i}),s&&(0,Wr.jsx)(Qt.Details,{children:s})]})})});var Dz,Bz=p(()=>{"use strict";Lz();IE();ME();Hw();Fw();FE();QE();e2();Bm.displayName="SelectControl.Trigger";Im.displayName="SelectControl.Group";Nm.displayName="SelectControl.GroupLabel";Dm.displayName="SelectControl.Item";Ec.displayName="SelectControl.ItemLabel";Cc.displayName="SelectControl.ItemDescription";Dz=Object.assign(Oz,{Trigger:Bm,Group:Im,GroupLabel:Nm,Item:Dm,ItemLabel:Ec,ItemDescription:Cc,Separator:Ww})});function n2(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sle(document)),e.__wpStyleRuntime}function _le(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${t2}]`))if(n.getAttribute(t2)===t)return!0;return!1}function Vz(e,t,n){if(!e.head)return;let o=n2(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_le(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(t2,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sle(e){let t=n2();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Vz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function kle(e,t){let n=n2();n.styles.set(e,t);for(let o of n.documents.keys())Vz(o,e,t)}var t2,Vm,Hz=p(()=>{"use strict";t2="data-wp-hash";typeof process>"u",kle("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Vm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Kw,$r,Rle,Cle,o2,Fz=p(()=>{"use strict";Me();Kw=l(Ne(),1);ul();Bw();Hz();$r=l(E(),1),Rle=(0,$r.jsx)(zr,{gap:"sm",align:"start"}),Cle=({isStack:e,...t})=>e?(0,$r.jsx)(zr,{direction:"column",gap:"xs",...t}):(0,$r.jsx)(Kw.Fragment,{...t}),o2=(0,Kw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,$r.jsxs)(Qt.Root,{name:s,className:Q(Vm.root,i),render:Rle,children:[(0,$r.jsx)("div",{className:Vm["switch-wrapper"],children:(0,$r.jsx)(qw,{ref:d,className:Vm.switch,...a})}),(0,$r.jsxs)(Cle,{isStack:c,children:[(0,$r.jsx)(Qt.Label,{variant:"plain",hideFromVision:r,className:Vm.label,children:t}),n&&(0,$r.jsx)(Qt.Description,{children:n}),o&&(0,$r.jsx)(Qt.Details,{children:o})]})]})})});var jz=p(()=>{"use strict";Fz()});var zz,Ic,r2,Uz=p(()=>{"use strict";zz=l(Ne(),1);ul();Ic=l(E(),1),r2=(0,zz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Ic.jsxs)(Qt.Root,{className:t,children:[(0,Ic.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Ic.jsx)(Yw,{ref:a,...s}),o&&(0,Ic.jsx)(Qt.Description,{children:o}),r&&(0,Ic.jsx)(Qt.Details,{children:r})]})})});var Wz=p(()=>{"use strict";Uz()});var $z=p(()=>{"use strict"});var Gz=p(()=>{"use strict"});var qz=p(()=>{"use strict";$z();Gz()});var Yz=p(()=>{"use strict";ul();vz();Ez();Tz();Bz();jz();Wz();qz()});var Kz=p(()=>{"use strict"});var ln=p(()=>{"use strict";FF();_R();LF();jF();Yz();ol();rE();J5();Kz();hR();Bw();up();km()});var nt=yt((eWe,Xz)=>{"use strict";Xz.exports=window.wp.components});var Xw=yt((tWe,Zz)=>{"use strict";Zz.exports=window.wp.commands});var xo=yt((nWe,Jz)=>{"use strict";Jz.exports=window.wp.notices});var i2=yt((oWe,Qz)=>{"use strict";Qz.exports=window.wp.plugins});var eU,tU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3e28689c5a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3e28689c5a"),e.appendChild(document.createTextNode(`@layer wp-ui-components {
  .co_nkW-action {
    box-sizing: border-box;
    height: var(--sp-button-height, 36px);
    border-radius: var(--sp-button-radius, 999px);
    background: var(--sp-primary, #1efe57);
    color: var(--sp-primary-fg, #141414);
    font: 500 14px/1.35 var(--sp-font-sans, system-ui);
    white-space: nowrap;
    cursor: pointer;
    border: 0;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 0 12px;
    text-decoration: none;
    display: inline-flex;

    &[data-size="sm"] {
      height: var(--sp-button-compact-height, 32px);
    }

    &[data-size="icon"] {
      width: var(--sp-button-height, 36px);
      padding: 0;
    }

    &[data-variant="ghost"], &[data-variant="tint"] {
      color: var(--sp-fg, #141414);
      background: none;
    }

    &[data-variant="tint"], &[data-variant="ghost"]:is(:hover, [aria-expanded="true"], [aria-pressed="true"]) {
      background: var(--sp-muted, #1414140f);
    }

    &[data-variant="destructive"] {
      color: var(--sp-destructive-text, #c21712);
      background: var(--sp-destructive-soft, #ffe7e5);
    }

    &[data-variant="tint"]:hover {
      background: var(--sp-muted-hover, #1414141a);
    }

    &[data-variant="default"]:hover {
      background: var(--sp-primary-hover, #1dea50);
    }

    &:focus-visible {
      outline: 2px solid var(--sp-ring, #14141480);
      outline-offset: 2px;
    }

    &:disabled {
      opacity: .5;
      cursor: default;
    }

    @media (pointer: coarse) {
      min-width: 44px;
      min-height: 44px;
    }
  }
}

a.co_nkW-action[data-variant] {
  border-radius: var(--sp-button-radius, 999px);
  color: var(--sp-fg, #141414);
  text-decoration: none;
}
`)),document.head.appendChild(e)}eU={action:"co_nkW-action"}});var nU,rU,oU,ot,Zw=p(()=>{"use strict";ix();Me();nU=l(H(),1);tU();rU=l(E(),1),oU=eU.action,ot=(0,nU.forwardRef)(function({variant:t="default",size:n="default",className:o,type:r="button",...i},s){return(0,rU.jsx)(mf,{...i,ref:s,type:r,className:Q(oU,o),"data-variant":t,"data-size":n})})});var iU,vp,Jw=p(()=>{"use strict";iU=l(H(),1),vp=(0,iU.createContext)({})});function aU({title:e,...t}){let n=(0,sU.useMemo)(()=>({title:e}),[e]);return(0,s2.jsx)(Jn.Root,{...t,children:(0,s2.jsx)(vp.Provider,{value:n,children:t.children})})}var sU,s2,lU=p(()=>{"use strict";Ja();sU=l(H(),1);Jw();s2=l(E(),1)});var cU,pU,dU,uU=p(()=>{"use strict";cU=l(H(),1);Ja();pU=l(E(),1),dU=(0,cU.forwardRef)(function(t,n){return(0,pU.jsx)(Jn.Trigger,{ref:n,...t})})});var as,Hm=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d8fff8529e']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d8fff8529e"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._17dHRq-backdrop {
    z-index: var(--wp-ui-dialog-z-index, 100000);
    background-color: #0000003d;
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

  ._17dHRq-popup {
    z-index: var(--wp-ui-dialog-z-index, 100000);
    box-sizing: border-box;
    background: var(--sp-popover, #fff);
    border-radius: calc(var(--sp-radius, 10px) + 6px);
    min-width: 0;
    max-width: calc(100vw - 24px);
    max-height: calc(100dvh - 32px);
    box-shadow: var(--shadow-lg, 0 8px 32px #0002);
    overscroll-behavior: contain;
    font: 400 14px/1.5 var(--sp-font-sans, system-ui);
    color: var(--sp-fg, #141414);
    padding: clamp(16px, 4vw, 24px);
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

    &._17dHRq-is-small {
      width: 384px;
    }

    &._17dHRq-is-medium {
      width: 512px;
    }

    &._17dHRq-is-large {
      width: 840px;
    }
  }

  ._17dHRq-header {
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 16px;
    display: flex;
  }

  ._17dHRq-heading {
    font: 600 18px/1.3 var(--sp-font-sans, system-ui);
    letter-spacing: -.02em;
    color: inherit;
    overflow-wrap: anywhere;
    margin: 0;
  }

  ._17dHRq-footer {
    flex-wrap: wrap;
    justify-content: flex-end;
    align-items: center;
    gap: 8px;
    margin-block-start: 24px;
    display: flex;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}as={backdrop:"_17dHRq-backdrop",footer:"_17dHRq-footer",header:"_17dHRq-header",heading:"_17dHRq-heading","is-large":"_17dHRq-is-large","is-medium":"_17dHRq-is-medium","is-small":"_17dHRq-is-small",popup:"_17dHRq-popup"}});var Qw,Fm,fU,mU=p(()=>{"use strict";Qw=l(H(),1);Me();Ja();Hm();Jw();Fm=l(E(),1),fU=(0,Qw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,Qw.useContext)(vp);return(0,Fm.jsxs)(Jn.Portal,{children:[(0,Fm.jsx)(Jn.Backdrop,{className:as.backdrop}),(0,Fm.jsx)(Jn.Popup,{ref:i,className:Q(as.popup,t,n&&as[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var gU,bU,hU,xU=p(()=>{"use strict";gU=l(H(),1);Me();Hm();bU=l(E(),1),hU=(0,gU.forwardRef)(function({className:t,...n},o){return(0,bU.jsx)("div",{ref:o,className:Q(as.header,t),...n})})});var ev,wU,yU,vU=p(()=>{"use strict";ev=l(H(),1);Ja();Hm();Jw();wU=l(E(),1),yU=(0,ev.forwardRef)(function(t,n){let{title:o}=(0,ev.useContext)(vp);return(0,wU.jsx)(Jn.Title,{ref:n,className:as.heading,...t,children:o})})});var _U,SU,tv,kU,RU=p(()=>{"use strict";_U=l(H(),1);Ja();$e();SU=l(Pe(),1);Zw();tv=l(E(),1),kU=(0,_U.forwardRef)(function({label:t,icon:n,...o},r){return(0,tv.jsx)(Jn.Close,{ref:r,render:(0,tv.jsx)(ot,{variant:"ghost",size:"icon","aria-label":t??(0,SU.__)("Close","spacepress-admin"),...o,children:(0,tv.jsx)(SR,{icon:n??iC,size:20})})})})});var CU,a2,EU,TU=p(()=>{"use strict";CU=l(H(),1);Ja();Zw();a2=l(E(),1),EU=(0,CU.forwardRef)(function(t,n){return(0,a2.jsx)(Jn.Close,{ref:n,render:(0,a2.jsx)(ot,{...t})})})});var PU,NU,IU,MU=p(()=>{"use strict";PU=l(H(),1);Me();Hm();NU=l(E(),1),IU=(0,PU.forwardRef)(function({className:t,children:n,...o},r){return(0,NU.jsx)("div",{ref:r,className:Q(as.footer,t),...o,children:n})})});var yo={};$t(yo,{Action:()=>EU,CloseIcon:()=>kU,Footer:()=>IU,Header:()=>hU,Heading:()=>yU,Popup:()=>fU,Root:()=>aU,Trigger:()=>dU});var AU=p(()=>{"use strict";lU();uU();mU();xU();vU();RU();TU();MU()});var OU=p(()=>{"use strict"});var ls,_p=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}ls={"box-sizing":"kgxacW-box-sizing"}});var nv,l2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}nv={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var LU=p(()=>{"use strict"});var ra,c2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ra={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var DU,BU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}DU={input:"d-Zr1W-input"}});var ia,d2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ia={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function HU(){return(0,ov.useContext)(VU)}function p2({type:e,children:t}){return t==null?null:(0,FU.jsx)(VU.Provider,{value:e,children:t})}var ov,FU,VU,u2=p(()=>{"use strict";ov=l(H(),1),FU=l(E(),1),VU=(0,ov.createContext)(null)});var jU,jm,zU,UU=p(()=>{"use strict";Me();jU=l(H(),1);_p();d2();u2();jm=l(E(),1),zU=(0,jU.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,jm.jsxs)("div",{ref:c,className:Q(ls["box-sizing"],ia["input-layout"],ia[`is-size-${r}`],o&&ia["is-disabled"],i&&ia["is-borderless"],t),...d,children:[(0,jm.jsx)(p2,{type:"prefix",children:s}),n,(0,jm.jsx)(p2,{type:"suffix",children:a})]})})});var WU,$U,f2,GU=p(()=>{"use strict";Me();WU=l(H(),1);d2();u2();$U=l(E(),1),f2=(0,WU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=HU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,$U.jsx)("div",{ref:i,className:Q(ia["input-layout-slot"],ia[`is-${a}`],n!=="default"&&ia[`is-padding-${n}`],o),...r})});f2.displayName="InputLayout.Slot"});var rv,iv=p(()=>{"use strict";UU();GU();rv=Object.assign(zU,{Slot:f2})});var qU,m2,g2,YU=p(()=>{"use strict";Ex();Me();qU=l(H(),1);l2();BU();iv();m2=l(E(),1),g2=(0,qU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,m2.jsx)(rv,{className:Q(nv["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,m2.jsx)(yf,{ref:a,className:DU.input,...s})})})});var h2=p(()=>{"use strict";YU()});var KU,XU=p(()=>{"use strict";KU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var fl,ZU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}fl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var JU=p(()=>{"use strict"});var sv,QU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}sv={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var eW,Ple,wo,tW=p(()=>{"use strict";eW=l(H(),1);Ji();Me();QU();Ple=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,wo=(0,eW.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=Q(sv.stack,sv[`is-direction-${t}`],sv[`is-${i}`]),u={"--wp-ui-stack-gap":Ple(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return eo({render:s,ref:d,props:Rt({style:u,className:c},a)})})});var b2=p(()=>{"use strict";tW()});var nW,x2,Ile,oW,rW=p(()=>{"use strict";Me();Br();nW=l(H(),1);_p();b2();x2=l(E(),1),Ile=e=>(0,x2.jsx)(wo,{...e,direction:"column",gap:2}),oW=(0,nW.forwardRef)(function({className:t,render:n=Ile,...o},r){return(0,x2.jsx)(Zt.Root,{ref:r,className:Q(ls["box-sizing"],t),render:n,...o})})});var zm,y2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}zm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var iW,aW,sW,lW=p(()=>{"use strict";Me();Br();iW=l(H(),1);y2();aW=l(E(),1),sW=(0,iW.forwardRef)(function({className:t,variant:n,...o},r){return(0,aW.jsx)(Zt.Label,{ref:r,className:Q(zm.label,n&&zm[`is-${n}`],t),...o})})});var cW,pW,dW,uW=p(()=>{"use strict";Me();Br();cW=l(H(),1);y2();pW=l(E(),1),dW=(0,cW.forwardRef)(function({className:t,...n},o){return(0,pW.jsx)(Zt.Description,{ref:o,className:Q(zm.description,t),...n})})});var fW=p(()=>{"use strict"});var mW=p(()=>{"use strict"});var gW=p(()=>{"use strict"});var hW,bW,W$e,xW=p(()=>{"use strict";Hk();hW=l(H(),1),bW=l(E(),1),W$e=(0,hW.forwardRef)(function(t,n){return(0,bW.jsx)(Vk,{ref:n,...t})})});var yW,Um,wW,vW=p(()=>{"use strict";Qn();Me();yW=l(H(),1);$e();ln();c2();_p();Um=l(E(),1),wW=(0,yW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,Um.jsxs)(it.Item,{className:Q(ls["box-sizing"],ra.item,ra["is-default"],ra[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,Um.jsx)(ut,{icon:Df,className:Q(ra["item-indicator-icon"]),size:o==="small"?20:24}),(0,Um.jsx)(it.ItemText,{children:r})]})})});var _W,SW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}_W={positioner:"wLaC4W-positioner"}});var kW,RW,Nc,CW,EW=p(()=>{"use strict";Qn();Me();kW=l(H(),1),RW=l(od(),1);c2();_p();SW();XU();Nc=l(E(),1),CW=(0,kW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Nc.jsx)(it.Portal,{children:(0,Nc.jsx)(it.Positioner,{...KU,alignItemWithTrigger:!1,style:o,className:Q(ls["box-sizing"],_W.positioner,t),children:(0,Nc.jsx)(RW.ThemeProvider,{children:(0,Nc.jsx)(it.Popup,{ref:i,className:ra.popup,...r,children:(0,Nc.jsx)(it.List,{className:ra.list,children:(0,Nc.jsx)("div",{className:ra["list-scrollable-container"],children:n})})})})})})})});function TW(e){return(0,PW.jsx)(it.Root,{...e})}var PW,IW=p(()=>{"use strict";Qn();PW=l(E(),1)});var NW,Sp,MW,AW=p(()=>{"use strict";Qn();Me();NW=l(H(),1);$e();ln();l2();ZU();iv();Sp=l(E(),1),MW=(0,NW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,Sp.jsx)(rv,{className:Q(nv["outset-ring--focus-within-except-active"],fl["trigger-wrapper"],o==="minimal"&&fl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Sp.jsxs)(it.Trigger,{...i,className:Q(fl.trigger,o==="minimal"&&fl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Sp.jsx)(it.Value,{className:a=>Q(fl["trigger-value"],a.value===""&&fl["is-placeholder"]),children:r}),(0,Sp.jsx)(ut,{className:fl["trigger-caret"],icon:rr,size:18})]})})})});var ml={};$t(ml,{Item:()=>wW,Popup:()=>CW,Root:()=>TW,Trigger:()=>MW});var OW=p(()=>{"use strict";vW();EW();IW();AW()});var w2,LW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}w2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var av,v2,Ale,CGe,DW=p(()=>{"use strict";Me();av=l(H(),1);Ji();LW();h2();v2=l(E(),1),Ale=(e,t)=>function(o){return typeof e=="function"?e(Rt(o,t)):(0,av.cloneElement)(e,Rt(o,t))},CGe=(0,av.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,v2.jsx)(g2,{className:Q(w2.wrapper,t),style:a,render:Ale(i||(f=>(0,v2.jsx)("textarea",{...f})),{className:w2.textarea,ref:u,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var lv=p(()=>{"use strict";LU();JU();fW();mW();h2();iv();gW();xW();OW();DW()});var BW=p(()=>{"use strict"});function VW({className:e,label:t,description:n,children:o}){return(0,Wm.jsxs)(oW,{className:e,children:[(0,Wm.jsx)(sW,{children:t}),o,n&&(0,Wm.jsx)(dW,{children:n})]})}var Wm,HW=p(()=>{"use strict";rW();lW();uW();Wm=l(E(),1)});var FW=p(()=>{"use strict"});var jW=p(()=>{"use strict"});var cv,_2,zW,S2=p(()=>{"use strict";cv=l(H(),1),_2=(0,cv.createContext)(void 0),zW=()=>(0,cv.useContext)(_2)});var UW,WW,$m,k2=p(()=>{"use strict";UW=l(H(),1);lv();S2();WW=l(E(),1),$m=(0,UW.forwardRef)(function({size:t,...n},o){let r=zW(),i=t??r;return(0,WW.jsx)(ml.Item,{size:i,ref:o,...n})})});var $W,gl,GW,qW=p(()=>{"use strict";$W=l(H(),1);lv();HW();S2();k2();gl=l(E(),1),GW=(0,$W.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,gl.jsx)(VW,{className:t,label:r,description:i,children:(0,gl.jsxs)(ml.Root,{items:o,inputRef:c,...d,children:[(0,gl.jsx)(ml.Trigger,{size:s,children:a}),(0,gl.jsx)(ml.Popup,{children:(0,gl.jsx)(_2.Provider,{value:s,children:n||o?.map(u=>(0,gl.jsx)($m,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var QGe,YW=p(()=>{"use strict";qW();k2();$m.displayName="SelectControl.Item";QGe=Object.assign(GW,{Item:$m})});var KW=p(()=>{"use strict"});var XW=p(()=>{"use strict";lv();BW();FW();jW();YW();KW()});var ZW=p(()=>{"use strict"});var R2,JW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}R2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var QW,e$,Gm,t$,n$=p(()=>{"use strict";QW=l(H(),1);Me();fi();e$=l(od(),1);_p();JW();Gm=l(E(),1),t$=(0,QW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Gm.jsx)(Jt.Portal,{children:(0,Gm.jsx)(Jt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:Q(ls["box-sizing"],i,R2.positioner),children:(0,Gm.jsx)(e$.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Gm.jsx)(Jt.Popup,{ref:d,className:R2.popup,...a,children:r})})})})})});var o$,i$,r$,s$=p(()=>{"use strict";o$=l(H(),1);fi();i$=l(E(),1),r$=(0,o$.forwardRef)(function({children:t,...n},o){return(0,i$.jsx)(Jt.Trigger,{ref:o,...n,children:t})})});function a$(e){return(0,l$.jsx)(Jt.Root,{...e})}var l$,c$=p(()=>{"use strict";fi();l$=l(E(),1)});function d$({children:e,...t}){return(0,p$.jsx)(Jt.Provider,{...t,children:e})}var p$,u$=p(()=>{"use strict";fi();p$=l(E(),1)});var Mc={};$t(Mc,{Popup:()=>t$,Provider:()=>d$,Root:()=>a$,Trigger:()=>r$});var f$=p(()=>{"use strict";n$();s$();c$();u$()});var to=p(()=>{"use strict";Zw();AU();OU();XW();b2();ZW();f$()});function Lle(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function Dle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Ble(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Vle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Hle(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Fle(e=m$,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...m$,...t.context}}return e}function jle(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function zle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Ule(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var g$,m$,h$,b$=p(()=>{"use strict";g$=l(Te(),1);m$={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};h$=(0,g$.combineReducers)({routes:Lle,menuItems:Dle,metaMenuItems:Ble,dashboardWidgetTypes:Vle,dashboardDefaultLayout:Hle,dashboardContext:Fle,nudges:jle,dashboardNotices:zle,modals:Ule})});var C2={};$t(C2,{registerDashboardNotice:()=>ece,registerMenuItem:()=>Gle,registerModal:()=>rce,registerRoute:()=>Wle,registerSiteHubHelpMenuItem:()=>qle,setDashboardContext:()=>Jle,setDashboardDefaultLayout:()=>oce,setDashboardWidgetTypes:()=>Zle,setNudges:()=>Qle,unregisterDashboardNotice:()=>tce,unregisterMenuItem:()=>Kle,unregisterModal:()=>ice,unregisterRoute:()=>$le,unregisterSiteHubHelpMenuItem:()=>Yle,updateDashboardNotice:()=>nce,updateMenuItem:()=>Xle});function Wle(e){return{type:"REGISTER_ROUTE",route:e}}function $le(e){return{type:"UNREGISTER_ROUTE",path:e}}function Gle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function qle(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function Yle(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Kle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function Xle(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Zle(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Jle(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Qle(e){return{type:"SET_NUDGES",nudges:e}}function ece(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function tce(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function nce(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function oce(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function rce(e){return{type:"REGISTER_MODAL",modal:e}}function ice(e){return{type:"UNREGISTER_MODAL",id:e}}var x$=p(()=>{"use strict"});function y$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var w$=p(()=>{"use strict"});var E2={};$t(E2,{getCurrentNudge:()=>uce,getDashboardContext:()=>cce,getDashboardDefaultLayout:()=>dce,getDashboardNotices:()=>bce,getDashboardWidgetTypes:()=>lce,getMenuItems:()=>ace,getMetaMenuItems:()=>gce,getModals:()=>xce,getNudgeByType:()=>fce,getNudges:()=>pce,getRoutes:()=>sce,getSettingsRoute:()=>hce});function sce(e){return e.routes}function ace(e){return e.menuItems}function lce(e){return e.dashboardWidgetTypes}function cce(e){return e.dashboardContext}function dce(e){return e.dashboardDefaultLayout}function pce(e){return e.nudges}function uce(e){return e.nudges[0]??null}function fce(e,t){return e.nudges?.find(o=>o.type===t)??null}function hce(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function bce(e){return e.dashboardNotices}function xce(e){return e.modals}var v$,mce,gce,_$=p(()=>{"use strict";v$=l(Te(),1);w$();mce=[],gce=(0,v$.createSelector)((e,t)=>y$(e.metaMenuItems).find(({id:r})=>r===t)?.children??mce,e=>[e.metaMenuItems])});var dv,yce,wce,Oe,no=p(()=>{"use strict";dv=l(Te(),1);b$();x$();_$();yce="spacepress-admin",wce={reducer:h$,actions:C2,selectors:E2},Oe=(0,dv.createReduxStore)(yce,wce);(0,dv.register)(Oe)});var xv=yt((TYe,$$)=>{"use strict";$$.exports=window.wp.htmlEntities});var q$=yt((PYe,G$)=>{"use strict";G$.exports=window.wp.keycodes});function O2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(Y$);for(let o of Object.values(Y$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function L2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function K$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function aa(e,t,n=4.5){let o=K$(L2(e,t)),r=K$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function X$(e){let t=O2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!aa(m,g)||!aa(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?O2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=L2(f[m],g);return!aa(f.fg,h)||!aa(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>aa(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&aa(o.fg,f)&&aa(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=O2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return aa(g,m)&&aa(g,L2(o[f+"-soft"],m))}),u=!c("destructive");u&&e("destructive-text","destructive-soft"),(!d||!c("warning")||u&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var Y$,Z$=p(()=>{"use strict";Y$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as Lce,setHostThemeColorSettings as Dce}from"@spacepress-admin/admin-toolkit";function hi(){return xl}function Ep(e){return`${e.pathname}${e.search}${e.hash}`}function Q$(e){return e==="light"||e==="dark"?e:void 0}function Vce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function eG(e,t){B2=e,Dce(e?Lce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;D2.delete(i)&&n.style.removeProperty(i)};for(let r of J$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Vce(s)?(n.style.setProperty(i,s),D2.add(i)):o(r)}D2.size&&X$((...r)=>{for(let i of r.length?r:J$)o(i)})}function V2(){let e=new URLSearchParams;return xl&&(e.set("embed","1"),B2&&e.set("theme",B2)),e}function nG(e){if(!xl)return e;let t=new URL(e,window.location.origin);for(let[n,o]of V2())t.searchParams.set(n,o);return Ep(t)}function H2(e){let t=new URL(e,window.location.origin);for(let n of Bce)t.searchParams.delete(n);return Ep(t)}function F2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function oG(e){xl&&(F2({type:tG?"spacepress:route":"spacepress:ready",route:e}),tG=!0)}function rG(e){xl&&F2({type:"spacepress:title",title:e})}function iG(e){xl&&F2({type:"spacepress:dirty",dirty:e})}function sG(e){xl=e.embed===!0,xl&&(document.documentElement.classList.add("is-embedded"),eG(Q$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=Q$(o);i&&eG(i,r)}))}var Bce,J$,xl,B2,D2,tG,la=p(()=>{"use strict";Z$();Bce=["embed","theme"],J$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],xl=!1,D2=new Set;tG=!1});function lG(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Hce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function cG(e){let t=lG();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Hce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}aG=t}function Oc(){return aG??lG()}var aG,Tp=p(()=>{"use strict"});function z2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function uG(e){try{return decodeURIComponent(e)}catch{return e}}function zce(e,t){let n=z2(uG(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function Uce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Oc();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function fG(e){return Uce().some(t=>zce(e,t))}function U2(e){return e&&typeof e=="object"?e:{}}function Km(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Fce||!t.startsWith("/")||t.startsWith("//")||dG.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(jce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return pG.test(n)||pG.test(o)||dG.test(o)||fG(z2(o))?null:t}function Wce(e){let t=new URLSearchParams(e),n=Km(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Km(r.searchParams.get("return"))}catch{return null}return null}function $ce(){return Km(U2(window.history.state)[j2])}function yv(e,t=Pp){return t?{...U2(e),[j2]:t}:e}function Gce(e=Pp){if(e)try{let t=window.history.state;if(U2(t)[j2]===e)return;window.history.replaceState(yv(t,e),"")}catch{}}function mG(e={}){if(hi()){Pp=null;return}let t=Km(e.return_path)??Wce(window.location.search);if(t){Pp=t,Gce(t);return}Pp=$ce()}function yl(){return Pp}function W2(e,t){let n=e??"/",o=Km(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=z2(uG(i.pathname));return fG(s)?n:i.href}catch{return n}}function $2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Ep(t)):e}var j2,Fce,dG,jce,pG,Pp,Xm=p(()=>{"use strict";la();Tp();j2="spAdminReturnPath",Fce=1024,dG=/[\\\x00-\x20\x7f]/,jce=/%(?![0-9a-fA-F]{2})/,pG=/(?:^|\/)\.\.(?:\/|$)/,Pp=null});function hde(e){return Q2.add(e),()=>Q2.delete(e)}function Mp(){return(0,OG.useSyncExternalStore)(hde,()=>Sl)}function Bc(e){Sl&&window.parent.postMessage({type:"spacepress:navigate",action:e},Sl.origin)}function eT(e){Sl&&window.parent.postMessage({type:"spacepress:editor",active:e},Sl.origin)}function LG(e){if(!hi()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){Sl={origin:n.origin,compact:o.compact};for(let r of Q2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&Sl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),Sl=void 0}}var OG,Sl,Q2,Cv=p(()=>{"use strict";OG=l(H(),1);la();Q2=new Set});function Pde(e){return cT.add(e),()=>cT.delete(e)}function zG(){return(0,jG.useSyncExternalStore)(Pde,()=>lT)}function pT(e){lT={...lT,...e};for(let t of cT)t()}function UG(...e){for(let t of e)Lp.add(t)}function $G(e,t){if(!Lp.has(e)||!Lp.has(t))return!1;for(let n of dT)n();return!0}function Mv(e){return dT.add(e),()=>{dT.delete(e)}}function GG(e){return Iv=e,()=>{Iv===e&&(Iv=void 0)}}function qG(){kl.clear(),Lp.clear(),xi.clear(),Jm.clear(),pT({canvas:!1})}function KG(e,t){Jm.get(e)?.edits!==t&&Jm.delete(e)}function fT(e,t,n,o){let r=window.spReactBlocks?.[t]?.renderHtml;if(!r||!n||typeof n!="object"||Array.isArray(n))return;let i=e.createElement("template");try{i.innerHTML=r({...n},o)}catch{return}for(let s of i.content.querySelectorAll("script"))s.remove();if(i.content.childElementCount||i.content.textContent?.trim())return i.content}function XG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},u)=>{c?.disabled&&a[u].remove()});for(let c of i.querySelectorAll(Ide))c.remove();for(let c of Nde)for(let u of i.querySelectorAll("."+c))u.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let u=o(c.getAttribute("data-block")??""),f=c.querySelector(":scope > .sp-react-island-canvas"),m=c.getAttribute("data-type");if(f&&m&&!f.querySelector("sp-slot, [data-block]")){let b=fT(r,m,u,!1);b&&f.replaceChildren(b)}let g=typeof u?.url=="string"?u.url:void 0,h=g&&c.querySelector(".wp-block-button__link");if(!h)continue;let y=r.createElement("a");for(let{name:b,value:x}of Array.from(h.attributes))y.setAttribute(b,x);y.setAttribute("href",g),y.append(...Array.from(h.childNodes)),h.replaceWith(y)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let u of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(u);for(let c of i.querySelectorAll("*")){c.hasAttribute("data-sp-edit-record-title")&&c.removeAttribute("title");for(let{name:u}of Array.from(c.attributes))(u==="contenteditable"||u==="inert"||u==="data-studio-chosen"||u==="data-studio-noted"||u==="draggable"||u==="tabindex"||u==="role"&&c.getAttribute(u)==="textbox"||u==="data-sp-collection"||u==="data-sp-record"||u.startsWith("data-sp-edit")||u.startsWith("on"))&&c.removeAttribute(u)}i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),Jm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var jG,ps,lT,cT,Lp,dT,Nv,WG,Iv,uT,xi,kl,Jm,YG,Ide,Nde,yi=p(()=>{"use strict";jG=l(H(),1),ps=(e,t)=>`${e}/${t}`,lT={canvas:!1},cT=new Set;Lp=new Set,dT=new Set;Nv=()=>Lp.size>1,WG=e=>Lp.has(e);uT=()=>Iv;xi=new Map,kl=new Map;Jm=new Map,YG=e=>Jm.get(e)?.html;Ide="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",Nde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var Kr=yt((XKe,QG)=>{"use strict";QG.exports=window.wp.editor});var tq=yt((ZKe,eq)=>{"use strict";eq.exports=window.wp.mediaUtils});var nq=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Vde,viewToQuery as Hde}from"@spacepress-admin/admin-toolkit";function Fde(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Wde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,Av.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,ar.useState)(e),u=(0,Ov.useRegistry)(),{record:f,hasResolved:m}=(0,jc.useEntityRecord)("root","postType",t),g=(0,Ov.useSelect)(L=>L(jc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,y]=(0,ar.useState)();(0,ar.useEffect)(()=>{if(m&&!h){let L=f?.default_view??oq;y({...L,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,ar.useMemo)(()=>h?Hde(h,t):{},[t,h]),x=(0,ar.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:w,fields:S}=s({postType:t}),{records:v,totalItems:_,totalPages:R,hasResolved:C}=zde("postType",t,x,{enabled:m&&!!h}),I=(0,ar.useMemo)(()=>[{id:"select",label:(0,Av.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let L={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},N=await u.resolveSelect(jc.store).getEntityRecords("postType",t,L),M=r?N:N?.[0];M&&o(M)},supportsBulk:!!r}],[r,o,u,d,t,n]),P=(0,ar.useCallback)(L=>{m&&y(L)},[y,m]);return(0,Rl.jsxs)(Rl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,Rl.jsx)(rq.DropZone,{onFilesDrop:L=>{let k=L,N=n?.media_type;if(N){let M=Array.isArray(N)?N:N.split(",");k=L.filter(O=>M.some(T=>O.type===T||O.type.startsWith(T.replace("*",""))))}k.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(M=>{Fde(M)&&M.default(u,k)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,Av.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Rl.jsx)(a,{data:v??[],fields:S,view:h??oq,actions:I,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!C||w,paginationInfo:{totalItems:_??0,totalPages:R??0},selection:d,onChangeSelection:c,getItemId:Ude,itemListLabel:i})]})}var ar,jc,Av,rq,Ov,Rl,jde,zde,Ude,oq,$de,iq,sq=p(()=>{"use strict";ar=l(H(),1),jc=l(vt(),1),Av=l(Pe(),1),rq=l(nt(),1),Ov=l(Te(),1);nq();Rl=l(E(),1);jde=Vde(jc.privateApis),zde=jde.useEntityRecordsWithPermissions,Ude=e=>e.id.toString(),oq={type:"pickerGrid",page:1,search:""};$de=(0,ar.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,Rl.jsx)(Wde,{...o,usePostFields:e,DataViewsPicker:t})}}}),iq=$de});var aq=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function hT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Lv.useState)(!1),a=(0,uq.useRegistry)(),d=(0,Lv.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,fs.jsxs)(fs.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,fs.jsx)(Dp.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Qm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,fs.jsx)(Dp.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let u=c.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,Qm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(fq.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,fs.jsx)(Dp.Button,{icon:C5,onClick:c,children:(0,Qm.__)("Upload","spacepress-admin")})}),children:(0,fs.jsx)(cq.Suspense,{fallback:null,children:(0,fs.jsx)(iq,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(lq):lq(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,Qm.__)("Media list","spacepress-admin")})})})]})}var cq,dq,Dp,Lv,pq,Qm,uq,fq,fs,Gde,lq,Dv=p(()=>{"use strict";cq=l(H(),1),dq=l(Ma(),1),Dp=l(nt(),1),Lv=l(Ne(),1),pq=l(tq(),1),Qm=l(Pe(),1);$e();uq=l(Te(),1),fq=l(xo(),1);sq();aq();fs=l(E(),1),Gde=e=>({...(0,pq.transformAttachment)(e),type:e.media_type}),lq=e=>Gde(e);(0,dq.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>hT,10)});import{useEntityValidity as qde}from"@spacepress-admin/admin-toolkit";import{useParams as mq}from"@wordpress/route";function Yde(){let e=mq({from:"/collections/$collection/$slug",shouldThrow:!1}),t=mq({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Bp.useSelect)(i=>{let s=i(eg.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,zc.jsx)(ms.Suspense,{fallback:null,children:(0,zc.jsx)(Xde,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function Kde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:u,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:y,object:b,map:x}=r,[w]=(0,ms.useState)(()=>new i),{setIsEntityValid:S}=qde(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:R,unlockPostAutosaving:C}=(0,Bp.useDispatch)(eg.store),I=y(()=>f(e),[e]),{base:P,edited:L,pending:k}=(0,Bp.useSelect)(D=>{let V=D(bT.store);return{base:V.getEntityRecord("postType",t,n),edited:V.getEditedEntityRecord("postType",t,n),pending:V.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:N}=(0,Bp.useDispatch)(bT.store),{record:M,values:O,omit:T}=(0,ms.useMemo)(()=>{let D=P&&L&&{...L,meta:{...x(b(P).meta??{}),...x(b(L).meta??{})}},V=I.kind==="ready"&&D?g(I.value,D):void 0;if(!o&&I.kind==="ready"&&V){let{role:$}=u(),U=m(I.value.columns,z=>c(z.create,$)),q=g(I.value,k??{});for(let[z,W]of Object.entries(U))V[z]==null&&!(z in q)&&(V[z]=W)}let B=I.kind==="ready"?[I.value.primaryKey,I.value.title??"",I.value.content??"",I.value.slug??"","status","publishedAt"]:[];return{record:D,values:V,omit:B}},[I,P,L,k,o,c,u,m,g,x,b]),A=a(I.kind==="ready"&&O?{fields:I.value.columns,values:O,objects:w,omit:T,editing:o}:void 0),F=A.valid;return(0,ms.useEffect)(()=>{let D=`spacepress-fields:${e}/${n}`;return S(F),F||(v(D),R(D)),()=>{_(D),C(D),S(!0)}},[F,e,n,S,v,_,R,C]),M?(0,zc.jsx)(eg.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:I.kind!=="ready"?(0,zc.jsx)(d,{state:I}):(0,zc.jsx)(s,{fields:I.value.columns,editing:o,values:O??{},objects:w,jsonDrafts:A,omit:T,onChange:(D,V)=>{let B=h(I.value,{[D]:V});N("postType",t,n,{...B,...B.meta?{meta:{...x(b(k??{}).meta??{}),...b(B.meta??{})}}:{}})}})}):null}var ms,gq,eg,Bp,bT,zc,Xde,hq=p(()=>{"use strict";ms=l(H(),1),gq=l(i2(),1),eg=l(Kr(),1),Bp=l(Te(),1),bT=l(vt(),1),zc=l(E(),1);Xde=(0,ms.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,zc.jsx)(Kde,{...n,collection:o,schemaMod:e})}}});(0,gq.registerPlugin)("spacepress-admin-content-fields",{render:Yde})});import{unlock as Zde}from"@spacepress-admin/admin-toolkit";var bq,xq=p(()=>{"use strict";bq=l(Ma(),1);(0,bq.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=Zde(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as wq}from"@spacepress-admin/admin-toolkit";function kq({postId:e,current:t}){let n=(0,Vp.useSelect)(r=>{let i=r(Bv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=wq((0,Vp.useDispatch)(Bv.store));return(0,vo.jsx)(Do.DropdownMenu,{icon:aC,label:(0,In.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,vo.jsx)(Do.MenuGroup,{label:(0,In.sprintf)((0,In.__)("Current build %s","spacepress-admin"),t),children:(0,vo.jsx)(Eq,{path:Jde(e),infoOf:Sq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function Rq(){return(0,Vp.useSelect)(t=>{let{getCurrentRevision:n}=wq(t(Bv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,vo.jsx)(Do.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,In.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function Cq({id:e,name:t}){let{createInfoNotice:n}=(0,Vp.useDispatch)(_q.store),o=i=>!yq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(yq(i))),n((0,In.sprintf)((0,In.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,vo.jsx)(Do.DropdownMenu,{icon:BR,label:(0,In.sprintf)((0,In.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,vo.jsx)(Do.MenuGroup,{label:(0,In.__)("Bring back text from","spacepress-admin"),children:(0,vo.jsx)(Eq,{path:Qde(e),isDisabled:o,infoOf:s=>s.textGone?(0,In.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,In.__)("Made for earlier code","spacepress-admin"):s.versionId?Sq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function Eq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,tg.useState)(null),[s,a]=(0,tg.useState)(!1);return(0,tg.useEffect)(()=>{let d=new AbortController;return(0,vq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,vo.jsx)(Do.MenuItem,{disabled:!0,children:(0,In.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,vo.jsx)(vo.Fragment,{children:r.map(d=>(0,vo.jsx)(Do.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,vo.jsx)(Do.MenuItem,{disabled:!0,children:(0,In.__)("No saved revisions yet.","spacepress-admin")}):(0,vo.jsx)(Do.Spinner,{})}var tg,vq,Do,Vp,Bv,In,_q,vo,Sq,Jde,Qde,yq,Vv=p(()=>{"use strict";tg=l(H(),1),vq=l(lo(),1),Do=l(nt(),1),Vp=l(Te(),1),Bv=l(Kr(),1),In=l(Pe(),1);$e();_q=l(xo(),1),vo=l(E(),1),Sq=({versionId:e})=>e?(0,In.sprintf)((0,In.__)("Build %s","spacepress-admin"),e):(0,In.__)("Build unknown","spacepress-admin"),Jde=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",Qde=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",yq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var da=p(()=>{"use strict"});var tpe,yXe,Cl=p(()=>{"use strict";da();tpe=new Map([["published","publish"],["scheduled","future"]]),yXe=new Map([...tpe].map(([e,t])=>[t,e]))});var Iq,npe,El=p(()=>{"use strict";Iq=l(E(),1),npe=l(H(),1)});var Nq,Hp,kXe,Uc=p(()=>{"use strict";Nq=l(E(),1),Hp=l(H(),1);Cl();El();kXe=(0,Hp.createContext)(null)});function Sn(e,t="default",n){return{...ope[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var ope,wi=p(()=>{"use strict";ope={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var Mq,Aq,TXe,wT=p(()=>{"use strict";Mq=l(E(),1),Aq=l(H(),1);wi();TXe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var _T,pa,VXe,ST=p(()=>{"use strict";_T=l(E(),1),pa=l(H(),1);wi();Cl();da();Uc();wT();El();VXe=(0,pa.createContext)(null)});function jv(e,t){return t?t.kind==="text"?gs(e).trim()?[gs(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>jv(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>jv(e[n],o)):[]:[]}function zv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>jv(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function lpe({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},u=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,y=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":y||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:jr,label:`Move ${h} up`,disabled:m===0,onClick:()=>u(m,m-1)}),(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:Qi,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>u(m,m+1)}),(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:Zs,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:wc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ee.jsx)(RT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(Lo,{...Sn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Ee.jsx)(Lo.Icon,{icon:bc})," Add"]})]})}function kT(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function RT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,u={label:c,onFocus:()=>i.onFocusField?.(e),hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(lpe,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ee.jsx)(RT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ee.jsx)(o2,{onFocus:u.onFocus,label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=gs(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(Dz,{...u,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:gs(n),label:c,onSelect:f=>s(e,f)}),(0,Ee.jsx)(Lm,{...u,label:`${c} address`,value:gs(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ee.jsx)(Lm,{...u,type:"number",value:gs(n),onValueChange:f=>s(e,kT(f))});case"url":return(0,Ee.jsx)(Lm,{...u,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:gs(n),onValueChange:f=>s(e,f)});default:return(0,Ee.jsx)(r2,{...u,rows:1,value:gs(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function cpe({keys:e,label:t,values:n,onChange:o,activePath:r,onFocusField:i}){let s=(0,oo.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:s,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(mi,{role:"group","aria-labelledby":s,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((a,d)=>(0,Ee.jsx)("textarea",{rows:1,onFocus:()=>i?.(a),value:gs(n[a]),"data-active":r===a||void 0,"aria-label":`${t}, part ${d+1} of ${e.length}`,onChange:c=>o(a,c.target.value),onKeyDown:c=>{c.key==="Enter"&&!c.nativeEvent.isComposing&&c.preventDefault()}},a))})})]})}function dpe({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)(cpe,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(RT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function ppe(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function upe({shared:e,actions:t,children:n}){let o=(0,oo.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(ut,{icon:Sw,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function Uv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onFocusField:a,onReveal:d,createItem:c,renderMedia:u,renderShared:f}){let m=(0,oo.useMemo)(()=>{let T=(t??[]).map(D=>D.map(V=>V.filter(B=>e[B])).filter(V=>V.length)).filter(D=>D.length),A=new Set(T.flat(2)),F=Object.keys(e).filter(D=>!A.has(D)).map(D=>[D]);return F.length?[...T,F]:T},[e,t]),[g,h]=(0,oo.useState)(null),[y,b]=(0,oo.useState)(""),[x,w]=(0,oo.useState)(null),S=(0,oo.useRef)(null),v=(0,oo.useRef)(null),_=m.length<2,R=_?0:g;(0,oo.useEffect)(()=>{i?.path===null&&h(null);let T=i?.path;if(!T)return;let A=m.findIndex(F=>F.flat().includes(ape(T)));A>=0&&h(A)},[i,m]),(0,oo.useEffect)(()=>{let T=i&&S.current?.querySelector("[data-active]");T&&!T.contains(T.ownerDocument.activeElement)&&T.scrollIntoView?.({block:a?"center":"nearest"})},[i,R]),(0,oo.useEffect)(()=>{v.current&&(S.current?.querySelector(v.current)?.focus(),v.current=null)},[R]);let C=r?.map(T=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",T," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},T));if(!m.length)return C?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:C}):null;let I={onChange:s,onFocusField:a,createItem:c,renderMedia:u,activePath:i?.path??void 0},P=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function L(T){h(T),d?.(m[T].flat())}if(R===null||!m[R]){let T=y.trim().toLowerCase(),A=m.map((F,D)=>({index:D,shared:F.flat().every(V=>e[V]?.shared)&&F.flat().some(V=>!e[V].shared.alone),...zv(F,e,o,D)})).filter(F=>F.search.includes(T));return(0,Ee.jsxs)("div",{ref:S,className:"sp-ui-content",children:[C,P,m.length>8&&(0,Ee.jsx)(Om,{"aria-label":"Search page content",placeholder:"Search",value:y,onValueChange:b}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:A.map(F=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":F.index,onClick:()=>{v.current="h2",L(F.index)},children:[(0,Ee.jsx)("span",{children:F.title}),F.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(ut,{icon:Sw,size:20})}),F.summary&&(0,Ee.jsx)("small",{children:F.summary})]})},F.index))}),!A.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let k=m[R],N=_&&a&&k.length>8,M=N&&x?k.filter(([T])=>x.keys.has(T)):k;function O(T){let A=T.trim().toLowerCase(),F=k.filter(D=>D.some(V=>[e[V]?.label??V,...jv(o[V],e[V]),gs(o[V])].some(B=>B.toLowerCase().includes(A))));w(T?{term:T,keys:new Set(F.map(([D])=>D))}:null),S.current?.scrollIntoView?.({block:"start"})}return(0,Ee.jsxs)("div",{ref:S,className:"sp-ui-content",children:[C,P,N&&(0,Ee.jsx)("div",{className:"sp-ui-content-search",children:(0,Ee.jsx)(Om,{"aria-label":"Find a field",placeholder:"Find a field or text",value:x?.term??"",onValueChange:O})}),!M.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching fields."}),!_&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:hc,label:"All sections",onClick:()=>{v.current=`[data-section="${R}"]`,h(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:zv(M,e,o,R).title}),(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:jr,label:"Previous section",disabled:R===0,onClick:()=>L(R-1)}),(0,Ee.jsx)(lt,{...Sn("ghost","compact"),icon:Qi,label:"Next section",disabled:R===m.length-1,onClick:()=>L(R+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:ppe(M,e).map(T=>{let A=T.lines.map(F=>(0,Ee.jsx)(dpe,{...I,keys:F,fields:e,values:o,required:n},F[0]));return T.shared?(0,Ee.jsx)(upe,{shared:T.shared,actions:f?.(T.shared),children:A},T.lines[0][0]):A})},R)]})}var Ee,oo,ape,gs,Lq=p(()=>{"use strict";Ee=l(E(),1);ln();$e();oo=l(H(),1);wi();ape=e=>e.split(".")[0],gs=e=>typeof e=="string"||typeof e=="number"?String(e):""});var CT,rg,Wv=p(()=>{"use strict";CT=l(E(),1),rg=l(H(),1);wi();Cl();da();wT();ST();Uc();El()});var ET=p(()=>{"use strict";da()});var TT,ig,gZe,Vq=p(()=>{"use strict";TT=l(E(),1),ig=l(H(),1);wi();ET();Cl();da();Uc();El();gZe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var PT,_pe,IT=p(()=>{"use strict";PT=l(E(),1),_pe=l(H(),1);Cl();da();Wv();wi();ET();Uc();El()});var NT,$v,Hq=p(()=>{"use strict";NT=l(E(),1),$v=l(H(),1);wi();Cl();da();Wv();IT();Uc();El()});var Fq,jq=p(()=>{"use strict";Fq=l(E(),1);wi();El()});var zq,Uq=p(()=>{"use strict";zq=l(E(),1);wi()});var MT=p(()=>{"use strict";da();Cl();Uc();wi();ST();Lq();Wv();Vq();Hq();IT();jq();Uq()});var tn=yt((rJe,Wq)=>{"use strict";Wq.exports=window.wp.blockEditor});var Gv,Spe,AT,cn,Xr=p(()=>{"use strict";Gv=l(H(),1),Spe={on:!1,available:!1,body:null,data:!1,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},AT=(0,Gv.createContext)(Spe),cn=()=>(0,Gv.useContext)(AT)});function Xv(e,t,n){if(!t.url)return t.alt||n.alt;if(ua(t.url)===ua(n.url))return t.alt;let o=Kq.get(ua(t.url));return t.alt&&t.alt===o?n.alt:(qv(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Xq({at:e,url:t,alt:n,describe:o}){let r=(0,vi.useSyncExternalStore)(s=>(LT.add(s),()=>LT.delete(s)),()=>OT.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,bt.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,nn.__)("Description of the new picture","spacepress-admin"),children:[(0,bt.jsx)("p",{role:"status",children:n?(0,nn.sprintf)((0,nn.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,nn.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,bt.jsxs)("div",{children:[i&&(0,bt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>{qv(e),o(i)},children:(0,nn.sprintf)((0,nn.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,bt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>{qv(e),o("")},children:(0,nn.__)("Clear it","spacepress-admin")}),(0,bt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>qv(e),children:n?(0,nn.__)("Keep it","spacepress-admin"):(0,nn.__)("Leave it empty","spacepress-admin")})]})]})}function $q(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Rpe(e){let[t,n]=(0,vi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>$q(r.contentDocument,window.location.origin))),[o]=(0,vi.useState)(e);return(0,vi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,kpe).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?$q(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Zv({value:e,of:t,choose:n,back:o}){let r=Rpe(cn().links),[i,s]=(0,vi.useState)(!1),{createErrorNotice:a}=(0,Kv.useDispatch)(Yq.store),{library:d,upload:c}=(0,Kv.useSelect)(g=>({library:g(Gq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(qq.store).getSettings().mediaUpload}),[]);(0,vi.useEffect)(()=>{for(let g of d??[])Kq.set(ua(g.source_url),g.alt_text??"")},[d]);let u=(0,vi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(ua(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[ua(h.url),g.get(ua(h.url))??h]),...g]).values())},[r,d]),f=e&&ua(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,nn.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,bt.jsxs)("div",{className:"studio-pictures",children:[(0,bt.jsxs)("header",{children:[(0,bt.jsx)(ot,{variant:"ghost",type:"button",className:"studio-tool","aria-label":(0,nn.__)("Back","spacepress-admin"),onClick:o,children:(0,bt.jsx)(Yv.Icon,{icon:es,size:18})}),(0,bt.jsx)("h2",{children:(0,nn.__)("Pictures","spacepress-admin")}),c&&(0,bt.jsx)(Yv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,nn.__)("Uploading","spacepress-admin"):(0,nn.__)("Upload","spacepress-admin")})]}),t&&(0,bt.jsx)(Xq,{...t,url:e}),(0,bt.jsx)("ul",{children:u.map(({thumb:g,...h})=>(0,bt.jsx)("li",{children:(0,bt.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":ua(h.url)===f,onClick:()=>n(h),children:(0,bt.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!u.length&&d!==null&&(0,bt.jsx)("p",{className:"studio-hint",children:(0,nn.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function sg({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,bt.jsxs)(bt.Fragment,{children:[t&&(0,bt.jsx)("div",{className:"studio-picture",children:(0,bt.jsx)("img",{src:t,alt:""})}),(0,bt.jsxs)("div",{className:"studio-pair",children:[(0,bt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:o,children:t?(0,nn.__)("Replace","spacepress-admin"):(0,nn.__)("Choose picture","spacepress-admin")}),t&&r&&(0,bt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:r,children:(0,nn.__)("Remove","spacepress-admin")})]}),e&&i&&(0,bt.jsx)(Xq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,bt.jsxs)("label",{className:"studio-row",children:[(0,bt.jsx)("span",{children:(0,nn.__)("Describe","spacepress-admin")}),(0,bt.jsx)("input",{type:"text",value:n??"",placeholder:(0,nn.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var vi,Yv,Gq,Kv,qq,nn,Yq,bt,OT,LT,qv,Kq,ua,kpe,DT=p(()=>{"use strict";to();vi=l(H(),1),Yv=l(nt(),1),Gq=l(vt(),1),Kv=l(Te(),1),qq=l(tn(),1),nn=l(Pe(),1);$e();Yq=l(xo(),1);Xr();bt=l(E(),1),OT=new Map,LT=new Set,qv=(e,t)=>{t?OT.set(e,t):OT.delete(e);for(let n of LT)n()},Kq=new Map,ua=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;kpe=12});function Fp({label:e,className:t,children:n}){return(0,Bo.jsx)("div",{role:"group","aria-label":e,className:Q("studio-pill",t),children:n})}function fa({label:e,value:t,options:n,onChange:o,className:r}){return(0,Bo.jsx)("div",{role:"group","aria-label":e,className:Q("studio-segments",r),children:n.map(i=>(0,Bo.jsx)(ot,{variant:"ghost",type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Zq,Jv,Bo,Jq,Qq,eY,ht,hs=p(()=>{"use strict";to();Zq=l(H(),1);Me();Jv=l(nt(),1),Bo=l(E(),1),Jq=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Qq=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),eY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),ht=(0,Zq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Bo.jsx)(Jv.Tooltip,{text:n,delay:500,children:(0,Bo.jsxs)(ot,{variant:"ghost",size:"icon",ref:d,type:"button",...a,className:Q("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Bo.jsx)(Jv.Icon,{icon:t,size:o}),s]})})})});function tY({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(u=>u.includes(r))?.filter(u=>e[u]?.kind==="text"&&/ alt$/i.test(e[u].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,c=Object.entries(d??{}).filter(([u,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(u)&&typeof o.get(t,[a,u].filter(Boolean).join("."))!="object");return c.length===1?[a,c[0][0]].filter(Boolean).join("."):null}function nY({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,_o.__)("On","spacepress-admin"),a=(0,_o.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),u=f=>o(t.kind==="boolean"?!!f:f);return(0,Ge.jsxs)("div",{className:"studio-row",children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:r}),(0,Ge.jsx)("div",{children:d.length<=3?(0,Ge.jsx)(fa,{label:r,value:c,onChange:u,options:d.map(f=>({...f,content:f.label}))}):(0,Ge.jsx)("select",{"aria-label":r,value:c,onChange:f=>u(f.target.value),children:d.map(f=>(0,Ge.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Ge.jsxs)("label",{className:"studio-row is-tall",children:[(0,Ge.jsx)("span",{children:r}),(0,Ge.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Ge.jsxs)("label",{className:"studio-row",children:[(0,Ge.jsx)("span",{children:r}),(0,Ge.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?kT(s.target.value):s.target.value)})]})}function Cpe({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Ge.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Ge.jsxs)("header",{children:[(0,Ge.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Ge.jsxs)("details",{children:[(0,Ge.jsx)("summary",{children:n}),(0,Ge.jsx)("ul",{children:o.map(r=>(0,Ge.jsx)("li",{children:r},r))})]}):(0,Ge.jsx)("p",{children:n})]})}function Epe({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(u=>/^\d+$/.test(u));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,c=u=>t.onChange(r,u);return(0,Ge.jsxs)("div",{className:"studio-row",children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:(0,_o.sprintf)((0,_o.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,Ge.jsxs)("div",{role:"group","aria-label":(0,_o.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Ge.jsx)(ht,{icon:jr,label:(0,_o.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(s.move(a,i,-1))}),(0,Ge.jsx)(ht,{icon:Qi,label:(0,_o.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>c(s.move(a,i,1))}),(0,Ge.jsx)(ht,{icon:Zs,label:(0,_o.__)("Duplicate item","spacepress-admin"),onClick:()=>c(s.add(a,structuredClone(a[i]),i))}),(0,Ge.jsx)(ht,{icon:wc,label:(0,_o.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>c(s.remove(a,i))})]})]})}function iY(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{data:d,setField:c,whole:u,setWhole:f}=cn(),m=(0,rY.useRegistry)(),g=u==="all"?null:o,[h,y]=(0,ma.useState)(null),[b,x]=(0,ma.useState)(!1),w=(0,ma.useRef)(o);(0,ma.useEffect)(()=>{w.current!==o&&(y(null),x(!1),f(null)),w.current=o},[o,f]);let S=g?.path??null,v=S?n.field(r,S):void 0,_=v&&v.kind!=="list"&&v.kind!=="object"?v:void 0,R=_&&u!=="section"?_.label??null:null,C=(e.sections?.length??0)>1?e.sections.findIndex(D=>D.flat().includes(S?.split(".")[0]??"")):-1,I=C<0?void 0:zv(e.sections[C],r,i,C).title;(0,ma.useEffect)(()=>(c(R===null?null:{label:R,section:I}),()=>c(null)),[c,R,I]),(0,ma.useEffect)(()=>{if(!S||!t)return;let D=CSS.escape(S),V=m.select(oY.store).getSelectedBlockClientId();if(!V)return;let B=`[data-block="${CSS.escape(V)}"]`,$=()=>{let q=t.querySelectorAll(`${B} :is([data-sp-edit-media="${D}"], [data-sp-edit="${D}"], [data-sp-edit-url="${D}"])`),z=q.length===1?q[0]:null;z&&!z.hasAttribute("data-studio-chosen")&&z.setAttribute("data-studio-chosen","")};$();let U=new MutationObserver($);return U.observe(t,{childList:!0,subtree:!0}),()=>{U.disconnect();for(let q of t.querySelectorAll("[data-studio-chosen]"))q.removeAttribute("data-studio-chosen")}},[S,t,m]);let P=D=>window.location.search+D,L=D=>String(n.get(i,D)??""),k=h&&tY(e,h.path);if(h)return(0,Ge.jsx)(Zv,{value:L(h.path)||h.value,back:()=>y(null),of:k?{at:P(h.path),alt:L(k),describe:D=>s(k,D)}:void 0,choose:({url:D,alt:V})=>{let B=k&&Xv(P(h.path),{url:L(h.path),alt:L(k)},{url:D,alt:V});if(!k||B===L(k))return h.choose(D);let $=h.path.split(".").slice(0,-1).join("."),U=q=>q.split(".").at(-1);if($)return s($,{...n.get(i,$),[U(h.path)]:D,[U(k)]:B});m.batch(()=>{s(h.path,D),s(k,B)})}});let N=(D,V,B)=>y({path:B,choose:V,value:D}),M=(0,Ge.jsx)(Uv,{...a,onFocusField:d?a.onFocusField:void 0,onReveal:d?void 0:a.onReveal,active:g,fields:r,values:i,onChange:s,renderMedia:({value:D,label:V,onSelect:B})=>(0,Ge.jsx)(sg,{url:D||void 0,replace:()=>N(D,B,V)})}),O=Object.entries(r).filter(([D,V])=>(V.kind==="choice"||V.kind==="boolean")&&D!==S),T=Object.keys(r).length-(_?1:O.length);if(d||u==="section"&&_||!_&&(g?.path===null||(e.sections?.length??0)>1))return M;let A=S&&_?.kind==="media"?tY(e,S):null,F=S&&_?.kind==="media"?String(n.get(i,S)??""):"";return(0,Ge.jsxs)(Ge.Fragment,{children:[e.held?.length?(0,Ge.jsx)("p",{className:"studio-hint",children:(0,_o.sprintf)((0,_o.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,S&&_&&(_.kind==="media"?(0,Ge.jsx)(sg,{at:P(S),url:F||void 0,alt:A?String(n.get(i,A)??""):void 0,replace:()=>N(F,D=>s(S,D),S),remove:()=>s(S,""),describe:A?D=>s(A,D):void 0}):(0,Ge.jsx)(nY,{path:S,field:_,value:n.get(i,S),change:D=>s(S,D)})),S&&(0,Ge.jsx)(Epe,{path:S,props:e}),_?.shared&&!_.shared.alone&&(0,Ge.jsx)(Cpe,{shared:_.shared,children:e.renderShared?.(_.shared)}),!_&&O.map(([D,V])=>(0,Ge.jsx)(nY,{path:D,field:V,value:i[D],change:B=>s(D,B)},D)),T>0&&(0,Ge.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":b,onClick:()=>x(!b),children:b?(0,_o.__)("Hide other fields","spacepress-admin"):(0,_o.__)("All fields of this section","spacepress-admin")}),b&&M]})}var ma,oY,rY,_o,Ge,sY=p(()=>{"use strict";ma=l(H(),1);MT();oY=l(tn(),1),rY=l(Te(),1),_o=l(Pe(),1);$e();Xr();DT();hs();Ge=l(E(),1)});function Ipe(e){let{on:t,body:n}=cn(),o={...e,renderMedia:Tpe,renderShared:Ppe};return t&&window.spInline?(0,lr.jsx)(iY,{...o,inline:window.spInline,body:n}):(0,lr.jsx)(Uv,{...o})}var e1,BT,Qv,aY,lY,lr,Tpe,Ppe,cY=p(()=>{"use strict";MT();e1=l(tn(),1),BT=l(Ma(),1),Qv=l(Pe(),1),aY=l(Te(),1),lY=l(Kr(),1);ln();Vv();sY();Xr();lr=l(E(),1),Tpe=({value:e,onSelect:t})=>(0,lr.jsxs)(lr.Fragment,{children:[e&&(0,lr.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,lr.jsx)(e1.MediaUploadCheck,{children:(0,lr.jsx)(e1.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,lr.jsx)(Lo,{...Sn("secondary","compact"),onClick:n,children:e?(0,Qv.__)("Replace image","spacepress-admin"):(0,Qv.__)("Choose image","spacepress-admin")})})})]}),Ppe=({id:e,name:t})=>e?(0,lr.jsx)(Cq,{id:e,name:t},e):null;(0,BT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,aY.select)(lY.store).getCurrentPostType()==="sp_tsx_page"?(0,Qv.__)("Content","spacepress-admin"):e);(0,BT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,lr.jsx)(Ipe,{...t}))});function dY(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function Npe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),dY(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),dY(r,i),o.append(i)}return o}function t1(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function mY(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return Npe(e,n);if(!fY.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=t1(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=mY(e,a);d&&r.append(d)}return r}function gY(e){return Array.from(e.attributes).filter(({name:t})=>Mpe.test(t))}function pY(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:u}of gY(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,u);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function VT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function uY(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function HT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function Ape(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function Ope(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,u){for(let f of Array.from(c.childNodes))if(f===r[0])u.append(s);else if(a.has(f)){let m=f,g=e.createElement(fY.has(m.localName)?m.localName:"div");for(let{name:h,value:y}of gY(m))g.setAttribute(h,y);u.append(g),d(m,g)}else if(!n){let m=mY(e,f);m&&u.append(m)}}return d(o.content,i),{root:i,page:s}}function Lpe(e,t,n,o){let r=e.ownerDocument,i=Ope(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),u=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,u?u.replaceWith(f):a.before(f),d.push(f);let m=VT(f,s),g=VT(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let _=v.dataset.spImageField;if(!_||!Object.hasOwn(o.fields,_))continue;let R=r.createElement("span");R.style.display="contents",v.replaceWith(R),h.push({target:R,field:_,kind:o.fields[_],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(R)}let y=new Set([s]);for(let v of d){y.add(v);for(let _ of VT(v,s))y.add(_)}for(let v of y)if(!d.includes(v))for(let _ of Array.from(v.children))y.has(_)||_.setAttribute("inert",""),_!==a&&_.setAttribute(_.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=Ape(e,b);function w(v,_,R){return uY(e,v,C=>{let I=r.createComment("");C.before(I),b.set(C,I),_===a?HT(C,a,null):HT(C,_.parentNode,_);let P=pY(C,R.slice(-1));return()=>{P(),b.delete(C),e.contains(C)&&HT(C,e,I),I.remove()}})}let S=[w(".is-root-container",a,g),w(".editor-visual-editor__post-title-wrapper",f,m)];return u&&S.push(uY(e,".editor-visual-editor__post-title-wrapper > h1",v=>pY(v,[u],!1))),o&&o.mount(h),()=>{S.forEach(v=>v()),x(),s.remove()}}function Vpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(Bpe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function n1(e,t,n,o=!1,r){let i=FT(e,n);return i?.render(t,o,r),i?.dispose}function FT(e,t){let n=e.ownerDocument;if(n===document)return;let o=n.defaultView?.frameElement,r=o instanceof HTMLIFrameElement?o.style:void 0,i=r?.backgroundColor;r&&!i&&(r.backgroundColor="Canvas");let s,a=t.length,d;function c(v,_=!1,R){d=()=>{s?.(),s=v?Lpe(e,v,_,R):void 0},f()}let u=!1;function f(){a||u||(d?.(),d=void 0)}function m(){a--,f()}function g(v){u=v.type==="compositionstart",u||setTimeout(f)}n.addEventListener("compositionstart",g),n.addEventListener("compositionend",g);let h=n.createElement("style");h.textContent=Dpe+`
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
	`,t.length>0&&(h.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(h);let y,b=t.map(v=>{let _=n.createElement("link");return _.rel="stylesheet",_.href=v,_.onload=()=>{y??=Vpe(n),m()},_.onerror=m,n.head.append(_),_}),x=t.length>0&&!e.classList.contains("spacepress-app");x&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",g),n.removeEventListener("compositionend",g),d=void 0,s?.(),h.remove(),r&&!i&&(r.backgroundColor=""),y?.(),x&&e.classList.remove("spacepress-app");for(let v of b)v.onload=v.onerror=null,v.remove()}function S(v,_){return v===e&&_.length===t.length&&_.every((R,C)=>R===t[C])}return{matches:S,render:c,dispose:w}}function o1(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var fY,Mpe,Dpe,Bpe,r1=p(()=>{"use strict";fY=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));Mpe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;Dpe=`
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
`,Bpe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function zT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ag(e){return zT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Hpe(e){return zT(e)?ag({...ag(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function bY({postType:e,postId:t,slot:n,interact:o}){let r=(0,l1.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:u,writable:f,loaded:m}=(0,l1.useSelect)(b=>{let x=b(i1.store),w=x.getEntityRecord("postType",e,t),S=x.getEntityRecordEdits("postType",e,t)?.meta,v=w&&"meta"in w&&zT(w.meta)?w.meta:void 0,_=S&&Object.hasOwn(S,i)?S[i]:v?.[i],R=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:R,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?Hpe(u):ag(c):ag(d),h=t1(g.src),y=h&&(0,a1.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,jT.createPortal)(y,a):(0,a1.jsx)(hT,{allowedTypes:["image"],render:({open:b})=>(0,jT.createPortal)((0,a1.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,s1.__)("Replace image","spacepress-admin"):(0,s1.__)("Add image","spacepress-admin"),children:y||(0,s1.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!t1(x.url))return;let w=r.select(hY.store),S=r.select(i1.store);if(!a.isConnected||w.getCurrentPostType()!==e||String(w.getCurrentPostId())!==t||S.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=S.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:R}=ag(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof R=="number"&&{height:R}};r.dispatch(i1.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var jT,l1,i1,hY,s1,a1,xY=p(()=>{"use strict";jT=l(Ne(),1),l1=l(Te(),1),i1=l(vt(),1),hY=l(Kr(),1),s1=l(Pe(),1);Dv();r1();a1=l(E(),1)});import{speak as wY}from"@wordpress/a11y";function UT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function lg(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!UT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function Fpe({target:e,source:t,position:n,finish:o}){let r=(0,Zr.useSelect)(bs.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Zr.useDispatch)(bs.store),{setIsInserterOpened:c}=(0,Zr.useDispatch)(c1.store),u=(0,Zr.useSelect)(y=>lg(y(bs.store),e,t,n),[e,t,n]);if(!u)return null;function f(){let y=lg(r,e,t,n);y&&(o(),t?(a([t],r.getBlockRootClientId(t),y.root,y.index),d(t),wY((0,Nn.__)("Block moved.","spacepress-admin"))):c({rootClientId:y.root,insertionIndex:y.index}))}let m=()=>void s(u.root,u.marker),g=()=>void i(),h={before:t?(0,Nn.__)("Move before","spacepress-admin"):(0,Nn.__)("Insert before","spacepress-admin"),inside:t?(0,Nn.__)("Move inside","spacepress-admin"):(0,Nn.__)("Insert inside","spacepress-admin"),after:t?(0,Nn.__)("Move after","spacepress-admin"):(0,Nn.__)("Insert after","spacepress-admin")};return(0,zn.jsx)(_i.MenuItem,{icon:{before:jr,inside:CC,after:Qi}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function yY({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Zr.useDispatch)(bs.store),i=(0,Zr.useSelect)(d=>d(bs.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,jp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,zn.jsxs)(_i.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,Nn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,zn.jsx)(bs.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function vY(){let[e,t]=(0,jp.useState)(null),[n,o]=(0,jp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Zr.useDispatch)(bs.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Zr.useDispatch)(c1.store),d=(0,Zr.useSelect)(x=>x(c1.store).isInserterOpened(),[]),{target:c,parent:u,children:f,canMove:m,validSource:g}=(0,Zr.useSelect)(x=>{let w=x(bs.store),S=w.getSelectedBlockClientId(),v=R=>w.getBlockEditingMode(R)!=="disabled",_=S&&v(S)?S:null;return{target:_,parent:_&&w.getBlockParents(_,!0).find(v),children:_&&n&&!w.areInnerBlocksControlled(_)?w.getBlockOrder(_):null,canMove:n&&_&&UT(w,_),validSource:!e||UT(w,e)}},[e,n]);(0,jp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function y(){t(null),h()}function b(x){h(),r(x)}return(0,zn.jsx)(_i.DropdownMenu,{label:e?(0,Nn.__)("Place block","spacepress-admin"):(0,Nn.__)("Block placement","spacepress-admin"),text:e?(0,Nn.__)("Place","spacepress-admin"):void 0,icon:ew,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,zn.jsxs)(zn.Fragment,{children:[c&&c!==e&&(0,zn.jsxs)(_i.MenuGroup,{children:[["before","inside","after"].map(x=>(0,zn.jsx)(Fpe,{target:c,source:e,position:x,finish:y},x)),!e&&m&&(0,zn.jsx)(_i.MenuItem,{icon:ew,info:(0,Nn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),wY((0,Nn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Nn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,zn.jsx)(_i.MenuItem,{onClick:()=>{y(),r(e)},children:(0,Nn.__)("Cancel move","spacepress-admin")}),(0,zn.jsxs)(_i.MenuGroup,{label:(0,Nn.__)("Select","spacepress-admin"),children:[u&&(0,zn.jsx)(yY,{id:u,choose:b}),f?.map((x,w)=>(0,zn.jsx)(yY,{id:x,index:w,choose:b},x)),(0,zn.jsx)(_i.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,Nn.__)("Open List View","spacepress-admin")})]})]})})}var jp,bs,_i,Zr,c1,Nn,zn,WT=p(()=>{"use strict";jp=l(H(),1),bs=l(tn(),1),_i=l(nt(),1),Zr=l(Te(),1),c1=l(Kr(),1),Nn=l(Pe(),1);$e();zn=l(E(),1)});var Si=yt((NJe,_Y)=>{"use strict";_Y.exports=window.wp.blocks});function jpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function SY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,zp.useState)(null),[s,a]=(0,zp.useState)(null),d=(0,Up.useSelect)(d1.store),{selectBlock:c,duplicateBlocks:u,mergeBlocks:f}=(0,Up.useDispatch)(d1.store),{setIsListViewOpened:m}=(0,Up.useDispatch)($T.store),{order:g,current:h,multiple:y,canDuplicate:b,listOpen:x}=(0,Up.useSelect)(v=>{let _=v(d1.store),R=_.getBlockOrder(),C=_.getSelectedBlockClientId(),P=[C&&_.getBlockHierarchyRootClientId(C),s,R[n??0],R[0]].find(k=>k!=null&&R.includes(k)),L=P&&_.getBlockName(P);return{order:R,current:P,multiple:_.hasMultiSelection(),canDuplicate:L&&_.getBlockEditingMode(P)==="default"&&(0,p1.hasBlockSupport)(L,"multiple",!0)&&_.canInsertBlockType(L,""),listOpen:v($T.store).isListViewOpened()}},[s,n]),w=(r??t)&&!y;if((0,zp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,zp.useLayoutEffect)(()=>{if(!w||!h)return;let v=e.ownerDocument,_=v.createElement("style"),R='[data-block="'+CSS.escape(h)+'"]';_.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${R}) > [data-block]:not(${R}) { display: none !important }
			.is-root-container > ${R} { margin-block: 0 !important }
		`,t&&(_.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${R} ),
				.is-root-container:has(> ${R}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${R} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${R}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${R} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(_),e.dataset.spFocus=t?"deck":"section";let C=I=>{if(I.defaultPrevented||I.isComposing||I.key!=="Backspace"&&I.key!=="Delete")return;let P=I.key==="Backspace",L=P?-1:1;if(!d.getAdjacentBlockClientId(h,L))return;let k=jpe(v,P);if(!k||k!==h&&d.getBlockRootClientId(k)!==h)return;let N=k!==h&&d.getAdjacentBlockClientId(k,L);if(N&&P)return;I.preventDefault();let M=d.getBlockName(k);N&&M&&d.canRemoveBlock(k)&&d.canRemoveBlock(N)&&(0,p1.getBlockType)(M)?.merge&&f(k,N)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,h,w,t,d,f]),!h||g.length<2&&!w&&!t)return null;let S=g.indexOf(h);return(0,Jr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Jr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:SC,label:t?(0,xs.__)("Focus slide","spacepress-admin"):(0,xs.__)("Focus section","spacepress-admin"),"aria-pressed":w,disabled:y,onClick:()=>i(!w)}),w&&(0,Jr.jsxs)(Jr.Fragment,{children:[(0,Jr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:hc,label:t?(0,xs.__)("Previous slide","spacepress-admin"):(0,xs.__)("Previous section","spacepress-admin"),disabled:S===0,onClick:()=>void c(g[S-1],null)}),(0,Jr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,xs.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,Jr.jsxs)("span",{"aria-live":"polite",children:[S+1," / ",g.length]})}),(0,Jr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Bf,label:t?(0,xs.__)("Next slide","spacepress-admin"):(0,xs.__)("Next section","spacepress-admin"),disabled:S===g.length-1,onClick:()=>void c(g[S+1],null)}),o&&b&&(0,Jr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:QC,label:t?(0,xs.__)("Duplicate slide","spacepress-admin"):(0,xs.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([h])})]})]})}var zp,d1,p1,Up,$T,xs,Jr,kY=p(()=>{"use strict";zp=l(H(),1),d1=l(tn(),1),p1=l(Si(),1),Up=l(Te(),1),$T=l(Kr(),1),xs=l(Pe(),1);$e();ln();Jr=l(E(),1)});var cg=yt((LJe,RY)=>{"use strict";RY.exports=window.wp.preferences});function m1(e){return(0,f1.useSelect)(t=>!!t(GT.store).get($p,e),[e])}function TY(e,t,n,o){let[r,i]=(0,ha.useState)("design"),[s,a]=(0,ha.useState)(!1);(0,ha.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function u(m){m!=="interact"&&i(m),a(m==="interact")}(0,ha.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,ha.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=zpe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=m1("markFields");return(0,ha.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:u,exit:()=>a(!1)}}function PY({mode:e,choose:t}){let n={content:{icon:_5,title:(0,ga.__)("Content","spacepress-admin"),info:(0,ga.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:rl,title:(0,ga.__)("Design","spacepress-admin"),info:(0,ga.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:np,title:(0,ga.__)("Interact","spacepress-admin"),info:(0,ga.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Wp.jsx)(Tl.DropdownMenu,{label:(0,ga.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:rr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Wp.jsx)(Tl.MenuGroup,{children:["content","design","interact"].map(r=>(0,Wp.jsx)(Tl.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function IY({body:e,exit:t}){return(0,ha.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Wp.jsx)("div",{className:"spacepress-interact-exit",children:(0,Wp.jsx)(Tl.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ga.__)("Back to editing","spacepress-admin")})})}var ha,Tl,ga,f1,GT,Wp,$p,Wc,CY,EY,u1,zpe,qT=p(()=>{"use strict";ha=l(H(),1),Tl=l(nt(),1),ga=l(Pe(),1);$e();f1=l(Te(),1),GT=l(cg(),1),Wp=l(E(),1),$p="spacepress-admin";(0,f1.dispatch)(GT.store).setDefaults($p,{markFields:!0,pageStyles:!0});Wc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",CY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",EY="[data-sp-shared][data-sp-shared]",u1=":not(:focus-visible, :hover, [data-sp-revealed])",zpe=`
	${Wc} [data-sp-edit] { cursor: text }
	${Wc} :is([data-sp-edit], [data-sp-edit-media], ${CY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Wc} :is([data-sp-edit], [data-sp-edit-media])${u1},
	body[data-sp-mark-fields] ${Wc} ${CY}${u1} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Wc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${u1} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Wc} ${EY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Wc} ${EY}${u1} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function YT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function OY(e,t){return t.isValid&&YT(e,t.clientId)&&(0,Vo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>OY(e,n))}function NY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>YT(e,i)))return{};let o=new Set(t.filter(i=>(0,Vo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Vo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&OY(e,s)&&e.getBlockParents(i).every(a=>YT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function MY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Vo.createBlock)(e,o)}function LY(e){let[t,n]=(0,$c.useState)(!1),[o]=(0,$c.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,kn.jsxs)(kn.Fragment,{children:[(0,kn.jsx)(lt,{variant:"minimal",tone:"neutral",icon:ep,label:(0,ba.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,kn.jsx)(Upe,{names:o,...e,close:()=>n(!1)})]}):null}function Upe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,$c.useState)(""),[s,a]=(0,$c.useState)(),d=(0,dg.useSelect)(Gp.store),{insertBlocks:c}=(0,dg.useDispatch)(Gp.store),u=(0,dg.useSelect)(b=>NY(b(Gp.store),e),[e]),f=Object.entries(u).flatMap(([b,x])=>{let w=(0,Vo.getBlockType)(b);if(!w)return[];let S=x&&(Vo.getBlockLabel??Vo.__experimentalGetBlockLabel)(w,x.attributes,"list-view"),v=w.title;return[v,S].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:S,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,$c.useMemo)(()=>m&&MY(m.name,m.block),[m?.name,m?.block]),h=(0,AY.useRefEffect)(b=>o1(b,".block-editor-block-preview__content iframe",x=>n1(x,t,n,!0)),[t,n]);function y(){let b=NY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:w}=d.getBlockInsertionPoint(),S=MY(m.name,b[m.name]);o(),c([(0,Vo.cloneSanitizedBlock)(S)],x,w,!0,null)}return(0,kn.jsx)(qp.Modal,{title:(0,ba.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,kn.jsxs)("div",{className:"spacepress-components",children:[(0,kn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,kn.jsx)(qp.SearchControl,{label:(0,ba.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,kn.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:w})=>(0,kn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,w&&w!==x&&(0,kn.jsx)("span",{children:w})]},b))})]}),g?(0,kn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,kn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,kn.jsx)(Gp.BlockPreview,{blocks:g},m.name)}),(0,kn.jsx)(qp.Button,{variant:"primary",onClick:y,children:(0,ba.sprintf)((0,ba.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,kn.jsx)("p",{role:"status",children:r?(0,ba.__)("No matching components.","spacepress-admin"):(0,ba.__)("No components can be inserted here.","spacepress-admin")})]})})}var $c,Gp,Vo,AY,qp,dg,ba,kn,DY=p(()=>{"use strict";$c=l(H(),1),Gp=l(tn(),1),Vo=l(Si(),1),AY=l(or(),1);r1();qp=l(nt(),1),dg=l(Te(),1),ba=l(Pe(),1);$e();ln();kn=l(E(),1)});import{errorMessage as Wpe}from"@spacepress-admin/admin-toolkit";function VY({postId:e,postType:t}){let[n,o]=(0,Gc.useState)(!1);return t!=="page"?null:(0,Mn.jsxs)(Mn.Fragment,{children:[(0,Mn.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Zs,label:(0,Qr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,Mn.jsx)($pe,{postId:e,close:()=>o(!1)},e)]})}function $pe({postId:e,close:t}){let[n,o]=(0,Gc.useState)(""),[r,i]=(0,Gc.useState)(""),[s,a]=(0,Gc.useState)(!1),[d,c]=(0,Gc.useState)(""),[u,f]=(0,Gc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,BY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(Wpe(g,(0,Qr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,Mn.jsx)(ys.Modal,{title:u?(0,Qr.__)("Draft created","spacepress-admin"):(0,Qr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,Mn.jsxs)(Mn.Fragment,{children:[(0,Mn.jsx)("p",{children:(0,Qr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Mn.jsx)(ys.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Qr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Mn.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,Mn.jsx)("p",{children:(0,Qr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Mn.jsx)(ys.Notice,{status:"error",isDismissible:!1,children:d}),(0,Mn.jsx)(ys.TextControl,{label:(0,Qr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,Mn.jsx)(ys.TextControl,{label:(0,Qr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Qr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Mn.jsx)(ys.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Qr.__)("Create draft","spacepress-admin")})]})})}var Gc,BY,ys,Qr,Mn,HY=p(()=>{"use strict";Gc=l(H(),1),BY=l(lo(),1),ys=l(nt(),1);$e();Qr=l(Pe(),1);ln();Mn=l(E(),1)});import{SiteIconBackButton as Gpe}from"@spacepress-admin/admin-toolkit";function XT(){if(hi()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(yl()??"/")}function jY({postType:e}){let t=Mp();return(0,FY.useSelect)(o=>!!o(Oe).getDashboardContext().inplace,[])?(0,g1.jsx)(ht,{icon:es,label:(0,KT.__)("Back to page","spacepress-admin"),onClick:XT}):t?t.compact?(0,g1.jsx)(ht,{icon:es,label:(0,KT.__)("Go back","spacepress-admin"),onClick:()=>Bc("admin")}):null:(0,g1.jsx)(Gpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!Nv()})}var FY,KT,g1,ZT=p(()=>{"use strict";FY=l(Te(),1),KT=l(Pe(),1);$e();la();Cv();Xm();no();yi();hs();g1=l(E(),1)});import{unlock as GY}from"@spacepress-admin/admin-toolkit";function KY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function UY(e,t){return KY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function XY(e,t,n){let o=(0,ws.useSelect)(A=>A(Oe).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,An.useState)(null),[a,d]=(0,An.useState)(null),c=m1("pageStyles"),[u,f]=(0,An.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,ws.useSelect)(A=>{let F=m&&A(qY.store).getEntityRecord("postType",e,t);return{status:F&&"status"in F?F.status:void 0,slug:F&&"slug"in F?F.slug:void 0}},[m,e,t]),y=m&&u?.postId===t&&u.postType===e?u:null,b=(0,An.useMemo)(()=>y?.styles.length?y.styles:r?.styles??Kpe,[y,r]);(0,An.useEffect)(()=>{if(!m)return;let A=new AbortController;return(0,WY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:A.signal}).then(F=>{A.signal.aborted||f(F)}).catch(()=>{A.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>A.abort()},[t,e,m,g,h]);let x=(0,An.useRef)(null),w=(0,ws.useSelect)(A=>{if(r?.block==null||x.current===r)return null;let F=A(ki.store);return F.getCurrentPostType()!==e||String(F.getCurrentPostId())!==t?null:A(h1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:S}=(0,ws.useDispatch)(h1.store),v=(0,ws.useSelect)(A=>{let F=A(h1.store);return!n&&e==="sp_tsx_page"&&!F.hasSelectedBlock()?F.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:_}=(0,ws.useDispatch)(qpe),{on:R}=cn(),C=(0,An.useRef)(null);(0,An.useEffect)(()=>{!v||C.current===t||(C.current=t,S(v,null),!R&&window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[v,t,S,_,R]);let[I,P]=(0,An.useState)([]),L=(0,An.useRef)(void 0);(0,An.useLayoutEffect)(()=>{if(P([]),!i||!c||!y&&!r){L.current?.dispose(),L.current=void 0;return}L.current?.matches(i,b)||(L.current?.dispose(),L.current=FT(i,b)),L.current?.render(y?.layout,!1,y?.imageFields?{fields:y.imageFields,mount:P}:void 0)},[i,r,y,c,b]);let k=(0,An.useRef)(null),N=(0,An.useRef)(null),M=(0,Yp.useRefEffect)(A=>()=>{L.current?.dispose(),L.current=void 0;let D=Array.from(A.querySelectorAll(".is-root-container > [data-block]")).findIndex(V=>V.matches(".is-selected, .has-child-selected"));N.current=D<0?null:D},[]),O=(0,Yp.useRefEffect)(A=>{if(!(!y&&!r))return o1(A,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',F=>{let D=c?n1(F,y?.layout,b):void 0,V=N.current??r?.block??null;k.current=V;let B=V===null?void 0:UY(F,V);return()=>{B?.(),D?.()}})},[c,r,y,b]),T=(0,Yp.useRefEffect)(A=>{let F=k.current;if(F!=null)return k.current=null,UY(A,F);if(r?.block==null||x.current===r)return;let D=()=>{x.current=r};return KY(A,()=>y&&w?A.querySelector('[data-block="'+w+'"]'):null,V=>{V.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),D(),w&&S(w,null)},D)},[r,y,w,S]);return{page:r,site:y,pageStyles:b,images:I,body:i,setBody:s,deck:a===r,styleRef:M,focusRef:T,revisionsRef:O}}function ZY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=cn(),d=(0,Yp.useViewportMatch)("medium"),c=(0,ws.useSelect)(g=>GY(g(ki.store)).isRevisionsMode(),[]),u=m1("pageStyles"),{toggle:f}=(0,ws.useDispatch)(YY.store),m=!!t?.layout||n.length>0;return(0,qt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Pl.__)("Page editing","spacepress-admin"),children:[e?(0,qt.jsx)(lt,{variant:"minimal",tone:"neutral",icon:es,label:(0,Pl.__)("Back to page","spacepress-admin"),onClick:XT}):s,a.available&&!c&&(d?(0,qt.jsx)($Y.Button,{size:"compact",onClick:a.showStudio,children:(0,Pl.__)("Back to Space Canvas","spacepress-admin")}):(0,qt.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Ks,label:(0,Pl.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,qt.jsx)(PY,{...i}),!d&&!c&&(0,qt.jsxs)(qt.Fragment,{children:[(0,qt.jsx)(ki.EditorHistoryUndo,{size:"compact"}),(0,qt.jsx)(ki.EditorHistoryRedo,{size:"compact"})]}),(0,qt.jsxs)(Ype,{children:[i.mode==="content"&&(0,qt.jsx)(zY,{scope:$p,name:"markFields",label:(0,Pl.__)("Mark editable text","spacepress-admin")}),m&&(0,qt.jsx)(zY,{scope:$p,name:"pageStyles",label:(0,Pl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,qt.jsx)(lt,{variant:"minimal",tone:"neutral",icon:lp,label:(0,Pl.__)("Use page styles","spacepress-admin"),"aria-pressed":u,onClick:()=>void f($p,"pageStyles")}),e&&o&&!i.fixed&&(0,qt.jsx)(SY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,qt.jsxs)(qt.Fragment,{children:[o&&(0,qt.jsx)(LY,{layout:t?.layout,styles:n}),(0,qt.jsx)(vY,{})]}),t?.canCopyPage&&(0,qt.jsx)(VY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,qt.jsx)(kq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,qt.jsx)(ki.PostLastRevision,{})]})}var An,WY,$Y,ki,h1,ws,qY,Yp,Pl,YY,qt,qpe,zY,Ype,Kpe,JY=p(()=>{"use strict";An=l(H(),1),WY=l(lo(),1);r1();WT();kY();qT();DY();Vv();HY();ZT();Xr();$Y=l(nt(),1);ln();$e();ki=l(Kr(),1),h1=l(tn(),1),ws=l(Te(),1),qY=l(vt(),1),Yp=l(or(),1),Pl=l(Pe(),1),YY=l(cg(),1);no();qt=l(E(),1),{interfaceStore:qpe,MoreMenuPreferenceItem:zY,ViewMoreMenuGroup:Ype}=GY(ki.privateApis);Kpe=[]});var eK=yt((gQe,QY)=>{"use strict";QY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function qc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?xa.get(Un(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>qc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&b1 in t.meta&&(o.meta={...t.meta,[b1]:n.document});for(let[i,s]of Object.entries(n.params))if(oK.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Yc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Zpe(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>oK.includes(i)||i.startsWith("c_"))?xa.set(Un(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):xa.delete(Un(e,t.id))}function v1(e,t){xa.clear();let n=e.select(Kp.store);for(let o of t){if(!o.params||o.stale)continue;let r=cr(o);xa.set(Un(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Kp.store).receiveEntityRecords("postType",r,[qc(r,i)])}}function ug(e){let t=pg();if(xa.clear(),!e)return;let n=e.select(Kp.store);for(let o of t){let r=cr(o);n.hasEntityRecord("postType",r,o.id)&&(0,x1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Kp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Kp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var x1,y1,Kp,Xp,w1,Xpe,nK,b1,oK,xa,Un,pg,cr,Yc,tK,JT,rK,_1=p(()=>{"use strict";x1=l(lo(),1),y1=l(Si(),1),Kp=l(vt(),1),Xp={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},w1=Object.fromEntries(Object.entries(Xp).map(([e,t])=>[t,e])),Xpe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,nK=/"_rev":"(?:[^"\\]|\\.)*"/,b1="_crdt_document",oK=["title","content","excerpt"],xa=new Map,Un=(e,t)=>e+"/"+t,pg=()=>Array.from(xa.values()),cr=e=>w1[e.rest],Yc=(e,t)=>typeof t=="string"?e.replace(nK,()=>'"_rev":'+JSON.stringify(t)):e;tK=e=>(0,y1.serialize)((0,y1.parse)(e.replace(nK,'"_rev":""'))),JT=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||tK(e)===tK(t));x1.default.use((e,t)=>{let n=xa.size&&!e.bare?Xpe.exec(e.path??""):null;if(!n)return t(e);let o=w1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(u=>qc(o,u)):qc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(u=>qc(o,u)):qc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?xa.get(Un(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(JT(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(Zpe(o,s,i,a),qc(o,a)))});rK=({rest:e,id:t})=>(0,x1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function Qpe(e,t){let n=sK.get(e);if(n?.content===t)return n.text;let o=cK((0,fg.__unstableSerializeAndClean)((0,fg.parse)(t)));return sK.set(e,{content:t,text:o}),o}function Kc(e,t,n,o,r){let i=e.select(S1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,fg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function k1(e,t,n){let o=e.select(S1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=aK.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;aK.set(s,d);let u=Object.entries(i).filter(([f,m])=>{let g=Jpe(r[f]);if(f!=="content")return(0,lK.default)(iK(g),iK(m));let h=Kc(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&cK(h)===Qpe(s,g)});u.length&&e.dispatch(S1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(u))}var fg,S1,lK,Jpe,iK,cK,sK,aK,mg=p(()=>{"use strict";fg=l(Si(),1),S1=l(vt(),1),lK=l(eK(),1);_1();Jpe=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,iK=e=>{if(!e||typeof e!="object")return e;let{[b1]:t,...n}=e;return n},cK=e=>Yc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),sK=new Map;aK=new Map});import{useNavigate as eue}from"@wordpress/route";import{errorMessage as tue}from"@spacepress-admin/admin-toolkit";function fK({close:e}){let t=(0,Xc.useRegistry)(),n=eue(),{createSuccessNotice:o}=(0,Xc.useDispatch)(uK.store),{clearEntityRecordEdits:r}=(0,Xc.useDispatch)(E1.store),i=(0,Xc.useSelect)(y=>y(E1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:y,name:b,key:x,title:w})=>y==="postType"&&x!==void 0&&Object.hasOwn(dK,b)?[{name:b,key:x,title:w||(0,dr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,R1.useState)(""),[u,f]=(0,R1.useState)(!1),[m,g]=(0,R1.useState)("");async function h(){if(!(u||!s.length)){f(!0),g("");try{let y=t.select(E1.store),{id:b}=await(0,C1.default)({path:pK,method:"POST",data:{title:d.trim()}});for(let{name:x,key:w}of s){let S=y.getEntityRecordNonTransientEdits("postType",x,w),v="content"in S?{...S,content:Kc(t,x,w,S.content,En(x))}:S;await(0,C1.default)({path:`/wp/v2/${dK[x]}/${w}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,C1.default)({path:`${pK}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:w}of s)En(x)||(xi.delete(x+"/"+w),r("postType",x,w))}),e(),s.some(({name:x})=>En(x))){o((0,dr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(y){g(tue(y,(0,dr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,Ri.jsx)(Il.Modal,{title:(0,dr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{u||e()},isDismissible:!u,children:(0,Ri.jsxs)("form",{className:"spacepress-share-review",onSubmit:y=>{y.preventDefault(),h()},children:[(0,Ri.jsx)("p",{children:(0,dr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,Ri.jsx)("ul",{children:s.map(y=>(0,Ri.jsx)("li",{children:y.title},y.name+y.key))}),a>0&&(0,Ri.jsx)("p",{children:(0,dr.sprintf)((0,dr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,Ri.jsx)(Il.Notice,{status:"error",isDismissible:!1,children:m}),(0,Ri.jsx)(Il.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,dr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,dr.__)("June programme","spacepress-admin"),disabled:u}),(0,Ri.jsx)(Il.Button,{type:"submit",variant:"primary",isBusy:u,disabled:u||!s.length,children:(0,dr.__)("Share","spacepress-admin")})]})})}var R1,C1,Il,E1,Xc,dr,uK,Ri,dK,pK,mK=p(()=>{"use strict";R1=l(H(),1),C1=l(lo(),1),Il=l(nt(),1),E1=l(vt(),1),Xc=l(Te(),1),dr=l(Pe(),1),uK=l(xo(),1);Cr();mg();yi();Ri=l(E(),1),dK={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},pK="/spacepress-admin/v1/reviews"});import{unlock as nue}from"@spacepress-admin/admin-toolkit";function yK(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function gK(e){let t=String(e.id);return{key:ps("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,bK.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,xK.__)("(no title)","spacepress-admin"),path:yK(e.link,e.status),saved:e.modified_gmt??""}}function wK({postType:e,postId:t},n,o){let r=n&&Nl(e),i=(0,Zp.useRegistry)(),[s,a]=(0,pr.useState)(1),[d,c]=(0,pr.useState)(""),u=ps(e,t),[{react:f,unused:m},g]=(0,pr.useState)({react:[],unused:[]}),{records:h,more:y,loading:b}=(0,Zp.useSelect)(C=>{let I=[];if(!r)return{records:I,more:!1,loading:!1};let P=C(gg.store),L=T=>["postType","page",T],k=QT,N=!1;for(let T=1;T<=s;T++)k={...QT,page:T,...m.length&&{exclude:m},...d&&{search:d}},I.push(...P.getEntityRecords(...L(k))??[]),N||=!P.hasFinishedResolution("getEntityRecords",L(k));let M=new Set(I.map(({id:T})=>T));for(let T of[u,...o]){let A=T.startsWith("page/")?Number(T.slice(5)):0,F=A&&!M.has(A)&&P.getEntityRecord("postType","page",A);F&&I.push(F)}let O=nue(P).getEntityRecordsPermissions("postType","page",I.map(({id:T})=>T));return{records:I.filter((T,A)=>O[A]?.update),more:(P.getEntityRecordsTotalPages(...L(k))??1)>s,loading:N}},[r,s,d,u,o,m]),[x,w]=(0,pr.useState)(0);(0,pr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,eP.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:I,unused:P})=>g({react:I,unused:P}),()=>{}),()=>C.abort()},[r,x]);let S=(0,Zp.useSelect)(C=>{let I=Nl(e)&&C(gg.store).getEntityRecord("postType",e,t);return I&&"modified_gmt"in I?String(I.modified_gmt):""},[e,t]),v=(0,pr.useMemo)(()=>{let C=[];for(let I of h)m.includes(I.id)||C.push(gK(I));for(let{path:I,title:P,id:L,link:k}of f)C.push({key:L===null?"route:"+I:ps(T1,L),postType:T1,id:L===null?null:String(L),title:P,link:k,path:yK(k,"publish"),status:"publish",saved:""});return C.map(I=>I.key===u&&S?{...I,saved:S}:I).sort(rue)},[h,f,m,u,S]),_=(0,pr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let I=f.find(({link:L})=>L===C.link)?.path,P=await(0,eP.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:I}});return w(L=>L+1),{postType:P.postType,postId:String(P.id)}},[f]),R=(0,pr.useCallback)(async C=>{let I=N=>N.path!==null&&hg(N.path)===hg(C),P=v.find(I),L=C.split("/").filter(Boolean).pop();return P||!L?P:(await i.resolveSelect(gg.store).getEntityRecords("postType","page",{...QT,slug:L}))?.map(gK).find(I)},[v,i]);return{pages:v,resolve:_,find:R,loading:b,more:y,loadMore:()=>a(C=>C+1),search:(0,hK.useDebounce)(C=>{c(C),a(1)},250)}}function vK(){let e=(0,Zp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(gg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?ps(T1,s):ps(r,i))}return Array.from(n).sort().join("|")},[]);return(0,pr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var pr,eP,gg,Zp,hK,bK,xK,T1,Nl,oue,QT,hg,rue,P1=p(()=>{"use strict";pr=l(H(),1),eP=l(lo(),1),gg=l(vt(),1),Zp=l(Te(),1),hK=l(or(),1),bK=l(xv(),1),xK=l(Pe(),1);yi();T1="sp_tsx_page",Nl=e=>e==="page"||e===T1,oue=50,QT={per_page:oue,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};hg=e=>e.replace(/\/*$/,"/"),rue=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as iue}from"@wordpress/route";import{errorMessage as sue,useRouter as aue}from"@spacepress-admin/admin-toolkit";function lue(e,t,n){let o=(0,Zc.useRegistry)(),r=(0,ur.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,ur.useEffect)(()=>{if(!e)return;let i=o.select(bg.store),s=(c,u)=>Object.keys({...c,...u}).every(f=>c[f]===u[f]||typeof c[f]=="function"&&typeof u[f]=="string"),a=({name:c,id:u})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,u)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,u)}};for(let c of xi.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:u,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||En(u)||xi.has(u+"/"+f))continue;let m={name:u,id:f},g=a(m);xi.set(u+"/"+f,{record:m,...g,base:_K(g.saved)})}for(let c of xi.values()){let{edits:u,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=_K(m.saved)),!(s(u,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,bg.store)},[e,o])}function CK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Nl(i),d=vK(),c=wK(e,a,d),{pages:u,resolve:f}=c,[m,g]=(0,ur.useState)(null),h=(0,Zc.useRegistry)(),y=aue(),b=iue(),{createErrorNotice:x,createInfoNotice:w}=(0,Zc.useDispatch)(RK.store),S=ps(i,s),v=(0,ur.useCallback)(async k=>{let N=r(k.postType,k.postId);UG(y.state.location.pathname,y.buildLocation({to:N}).pathname),await b({to:N,viewTransition:!1})},[r,b,y]),_=(0,ur.useCallback)(async k=>{if(k.key!==S){g(k.key);try{await v(await f(k))}catch(N){x(sue(N,(0,xg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[S,v,f,x]),R=(0,ur.useCallback)(()=>{let k=h.select(bg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return KG(S,k);let N=h.select(kK.store);XG(S,t,k,M=>N.getBlockAttributes(M))},[t,S,i,s,n,h]);(0,ur.useEffect)(()=>a?Mv(R):void 0,[a,R]);let C=({name:k,id:N})=>{if(k!=="sp_tsx_text")return Nl(k)?{postType:k,postId:String(N)}:null;let M=window.spComponentText?.page?.(Number(N));return M?{postType:"sp_tsx_page",postId:String(M)}:null},I=(0,Zc.useSelect)(k=>{let N=a&&k(bg.store).getEntityRecord("postType",i,s);return N&&typeof N=="object"&&"tsxShared"in N&&Array.isArray(N.tsxShared)?N.tsxShared:void 0},[a,i,s]),P=k=>{let N=u.find(M=>M.key===ps(k.postType,k.postId))?.title;v(k).then(()=>{N&&w((0,xg.sprintf)((0,xg.__)("Showing the change on %s","spacepress-admin"),N),{type:"snackbar",id:"sp-undo-page"})})},L=(0,ur.useRef)(P);return L.current=P,(0,ur.useEffect)(()=>a?EI(k=>{let[N,M]=k.split("/");k!==S&&Nl(N)&&L.current({postType:N,postId:M})}):void 0,[a,S]),lue(a,k=>{if(k.name==="sp_tsx_text"&&I?.some(({id:M})=>M===Number(k.id)))return!0;let N=C(k);return!N||ps(N.postType,N.postId)===S},k=>{let N=C(k);N&&P(N)}),{...c,enabled:a,unsaved:d,key:S,opening:m,open:_,capture:R}}var ur,SK,kK,bg,Zc,xg,RK,_K,EK=p(()=>{"use strict";ur=l(H(),1),SK=l(lo(),1),kK=l(tn(),1),bg=l(vt(),1),Zc=l(Te(),1),xg=l(Pe(),1),RK=l(xo(),1);Cr();P1();yi();_K=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;SK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!En("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&xi.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function NK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(IK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(wg)&&vg(o))?n:[]}function tP(e,t){let n=NK(e);if(n.length)return n.flatMap((r,i)=>tP(r,`${t}.${i}`));let o=ei((vg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function MK(e){if(e?.matches(".sp-react-island-canvas")){let o=Array.from(e.querySelectorAll(wg)).filter(r=>{let i=r.getBoundingClientRect();return i.height>0&&i.bottom>0&&i.right>0});if(o.length)return o.map((r,i)=>({key:"heading"+i,element:r,name:r.innerText.replace(/\s+/g," ").trim()})).filter(r=>r.name)}for(;e?.children.length===1&&!e.children[0].matches(wg);)e=e.children[0];let t=Array.from(e?.children??[]).filter(IK),n=t.filter(vg);return e&&NK(e).length?tP(e,"drawn"):(n.length?n:t).flatMap((o,r)=>tP(o,"drawn"+r))}function pue(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&nP(o))?n:[]}function oP(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>due.test(f)&&typeof m=="string"&&ei(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(ei(i));let a=pue(e);if(a.length)return a.flatMap(f=>oP(f,t));let d=ei(nP(e)?.attributes.content)||AK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),u=c&&vg(c);return s(ei(u?.textContent)||ei(n.alt)||vs(r,!0))}var TK,yg,cue,vs,ei,wg,due,vg,PK,IK,nP,AK,_g=p(()=>{"use strict";TK=l(Si(),1),yg=l(Pe(),1),cue={"core/paragraph":()=>(0,yg.__)("Text","spacepress-admin"),"core/image":()=>(0,yg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,yg.__)("Buttons","spacepress-admin")},vs=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,yg.__)("Section","spacepress-admin"):cue[e]?.()??(0,TK.getBlockType)(e)?.title??e,ei=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},wg="h1, h2, h3, h4",due=/^(title|heading|headline|name)$/i,vg=e=>e.matches(wg)?e:e.querySelector(wg),PK=e=>{let t=vg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=ei(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},IK=e=>e.getBoundingClientRect().height>0;nP=e=>e.name==="core/heading"&&ei(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??nP(n),void 0),AK=e=>ei(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||AK(n),"")});function DK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function I1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?ya(iP,o):[];return i.push(...[...ya(".studio-zoom",o),...ya(uue)].filter(s=>s.left<t.right+Jp&&s.right>t.left-Jp)),{top:Math.max(r.top,...ya(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+Jp,bottom:Math.min(r.bottom,DK(),...i.map(({top:s})=>s))-Jp,left:Math.max(r.left,...(n?[]:ya(".studio-outline",o)).map(({right:s})=>s))+Jp,right:Math.min(r.right,...(n?[]:ya(iP,o)).map(({left:s})=>s))-Jp}}function rP(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function BK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,LK.useSelect)(m=>m(OK.store).getSelectedBlockClientId(),[]),s=(0,Ci.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,Ci.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,Ci.useCallback)(()=>{let m=a.current,{clientId:g,narrow:h}=s.current,y=n?.ownerDocument.defaultView?.frameElement,b=g&&n?.querySelector(`[data-block="${g}"]`),x=b&&(b.querySelector("[data-studio-chosen]")??b);if(!n||!t||!y||!x||m.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let w=y.getBoundingClientRect(),S=w.width/(y.offsetWidth||1),v=({left:D,right:V,top:B,bottom:$})=>({left:w.left+D*S,right:w.left+V*S,top:w.top+B*S,bottom:w.top+$*S}),_=v(x.getBoundingClientRect()),R=fue(n,b),{x:C,y:I}=m.point,P=R?v(R):m.mode==="pointer"?v({left:C-2,right:C+2,top:I-12,bottom:I+12}):null,L=ya(".studio-block-tools",t),k={left:Math.min(_.left,...L.map(({left:D})=>D)),right:_.right,top:Math.min(_.top,...L.filter(({bottom:D})=>D<=_.top+2).map(({top:D})=>D)),bottom:_.bottom},N=I1(t,k,h);if(N.bottom-N.top<24)return;let M=m.mode==="field"&&(_.top<N.top||_.bottom>N.bottom)?_.top-N.top-Math.max(0,(N.bottom-N.top-(_.bottom-_.top))/2):m.mode==="pointer"&&P?rP(P.top,P.bottom,N.top,N.bottom,[P.top,P.bottom]):rP(k.top,k.bottom,N.top,N.bottom,P?[P.top,P.bottom]:[k.top,k.top+N.bottom-N.top]),O=k.right-k.left>N.right-N.left?_:k,T=m.mode==="pointer"&&P?P:O,A=rP(T.left,T.right,N.left,N.right,P?[P.left,P.right]:[T.left,T.left+N.right-N.left]);if(A>1&&s.current.makeRoom()&&(A=0),Math.abs(M)<1&&Math.abs(A)<1)return;let F=m.mode==="caret"||h||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:M,left:A,behavior:F?"instant":"smooth"})},[n,t]),c=(0,Ci.useCallback)((m,g)=>{let h=a.current;performance.now()<h.quiet||(h.mode=m,clearTimeout(h.timer),h.timer=window.setTimeout(d,g))},[d]);return(0,Ci.useEffect)(()=>{let m=a.current;m.browsing=!1,m.follow=performance.now()+1500,!(!e||!i||m.down||performance.now()-m.pressed<Qp)&&c("block",Qp)},[e,i,c]),(0,Ci.useEffect)(()=>{if(!e||!n||!t)return;let m=n.ownerDocument,g=a.current,h=()=>{g.down=!1,g.browsing=!0,g.follow=0,clearTimeout(g.timer)},y=_=>{_.target instanceof Element&&_.target.closest(".studio-drag")&&h()},b=_=>{Object.assign(g,{down:!0,browsing:!1,pressed:performance.now(),point:{x:_.clientX,y:_.clientY},follow:0}),clearTimeout(g.timer)},x=()=>{g.down&&(g.down=!1,c("pointer",Qp))},w=()=>{g.browsing=!1,g.follow=performance.now()+1500,g.pressed=-1/0},S=()=>{g.down||performance.now()>g.follow||performance.now()-g.pressed<Qp||c("caret",0)},v=()=>{w(),S()};window.addEventListener("pointerdown",y,!0),m.addEventListener("pointerdown",b,!0);for(let _ of[m,window])_.addEventListener("pointerup",x,!0),_.addEventListener("pointercancel",h,!0);return m.addEventListener("keydown",w,!0),m.addEventListener("input",v,!0),m.addEventListener("selectionchange",S),m.addEventListener("touchmove",h,{passive:!0}),t.addEventListener("touchmove",h,{passive:!0}),m.addEventListener("wheel",h,{passive:!0}),t.addEventListener("wheel",h,{passive:!0}),()=>{clearTimeout(g.timer),window.removeEventListener("pointerdown",y,!0),m.removeEventListener("pointerdown",b,!0);for(let _ of[m,window])_.removeEventListener("pointerup",x,!0),_.removeEventListener("pointercancel",h,!0);m.removeEventListener("keydown",w,!0),m.removeEventListener("input",v,!0),m.removeEventListener("selectionchange",S),m.removeEventListener("touchmove",h),t.removeEventListener("touchmove",h),m.removeEventListener("wheel",h),t.removeEventListener("wheel",h)}},[e,n,t,c]),(0,Ci.useEffect)(()=>{let m=t?.parentElement;if(!e||!t||!m)return;let g=document.documentElement,h=a.current,y=()=>{let{narrow:_}=s.current,R=_?ya(iP,m)[0]:void 0,C=ya(".studio-zoom",m)[0],I=Math.max(0,window.innerHeight-DK());if(m.toggleAttribute("data-keyboard",I>80),g.style.setProperty("--studio-keyboard",I+"px"),g.style.setProperty("--studio-below",Math.round(I+(R?.height??(_&&C?C.height+10:0)))+"px"),h.down||h.browsing)return;let P=performance.now()-h.pressed<2*Qp,L=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(P&&!_?"pointer":L&&!P?"caret":"block",P?Qp:30)},b=new ResizeObserver(y),x=()=>{b.disconnect();for(let _ of m.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))b.observe(_)},w=new MutationObserver(x);w.observe(m,{childList:!0}),x();let S=document.querySelector(".spacepress-admin-notices__snackbar"),v=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&y()});return S&&v.observe(S,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",y),window.visualViewport?.addEventListener("scroll",y),()=>{b.disconnect(),w.disconnect(),v.disconnect(),window.visualViewport?.removeEventListener("resize",y),window.visualViewport?.removeEventListener("scroll",y),g.style.removeProperty("--studio-keyboard"),g.style.removeProperty("--studio-below")}},[e,t,n,c]),{hush:(0,Ci.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[]),revealField:()=>{n?.querySelector("[data-studio-chosen]")&&(Object.assign(a.current,{quiet:0,browsing:!1,pressed:-1/0}),c("field",0))}}}function fue(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var Ci,OK,LK,Jp,Qp,iP,uue,ya,sP=p(()=>{"use strict";Ci=l(H(),1),OK=l(tn(),1),LK=l(Te(),1),Jp=8,Qp=340,iP=".studio-inspector, .studio-notes",uue=".spacepress-admin-notices__snackbar .components-snackbar",ya=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as aP}from"@wordpress/a11y";function VK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let u=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return u?.width&&u.height?u:null},a=[],d=c=>{let u=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=u.indexOf(n);if(c&&!u.length){let g=s(c),h=g&&lg(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}u.forEach((g,h)=>{let y=s(g),b=x=>{if(!y)return;let w=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),S=w?null:lg(e,g,n,x);if(!w&&!S)return;let v=x==="after";a.push({to:S,beside:g,position:x,line:f?{x:v?y.right+4:y.left-4,y:y.top,width:0,height:y.height}:{x:y.left,y:Math.max(2,v?y.bottom+6:y.top-6),width:y.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===u.length-1&&h!==m&&b("after")})};return d(""),a}function mue(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function gue(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function FK({body:e,index:t,clientId:n,label:o}){let r=(0,N1.useSelect)(cP.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,N1.useDispatch)(cP.store),[c,u]=(0,ti.useState)(null),[f,m]=(0,ti.useState)(null),g=(0,ti.useRef)(null),h=(0,ti.useRef)(null),y=(0,ti.useRef)(null),b=(0,ti.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,w=k=>{b.current=k,m(k)},S=k=>{let N=k?b.current?.to:null;y.current=null,s(),u(null),w(null),N&&(a([n],r.getBlockRootClientId(n)??"",N.root,N.index),d(n,null),aP((0,Ei.__)("Block moved.","spacepress-admin")))},v=(0,ti.useRef)(S);v.current=S,(0,ti.useEffect)(()=>{if(!c)return;let k=document.querySelector(".studio");k?.setAttribute("data-dragging",c);let N=O=>{O.key==="Escape"&&(O.preventDefault(),O.stopImmediatePropagation(),v.current(!1),aP((0,Ei.__)("The block stays where it was.","spacepress-admin")))},M=e.ownerDocument;return window.addEventListener("keydown",N,!0),M.addEventListener("keydown",N,!0),()=>{k?.removeAttribute("data-dragging"),window.removeEventListener("keydown",N,!0),M.removeEventListener("keydown",N,!0)}},[c,e]),(0,ti.useEffect)(()=>{let k=document.querySelector(".studio-stage");if(c!=="pointer"||!k||!x)return;let N=!!k.closest("[data-narrow]"),M=[],O=-1/0,T=!N,A=requestAnimationFrame(function F(D){let V=y.current;if(!V)return;let B=x.getBoundingClientRect(),$=B.width/(x.offsetWidth||1);D-O>300&&(M=VK(r,e,n),O=D);let U=(V.y-B.top)/$,q=gue(mue(r,e,n,U)?M.filter(({to:he})=>he):M,(V.x-B.left)/$,U);if((q?.beside!==b.current?.beside||q?.position!==b.current?.position||q?.line.y!==b.current?.line.y||q?.line.x!==b.current?.line.x)&&w(q),g.current){let{offsetWidth:he,offsetHeight:te}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(V.x,window.innerWidth-he-28))}px, ${Math.min(V.y,window.innerHeight-te-28)}px)`}let{top:z,bottom:W}=I1(k,{left:V.x,right:V.x},N),X=Math.min(90,(W-z)/6);(V.from.y<W-X||V.y<W-X)&&(T=!0);let ee=V.y<z+X?V.y-z-X:T&&V.y>W-X?V.y-W+X:0;ee&&k.scrollBy(0,Math.max(-14,Math.min(14,ee/4))),A=requestAnimationFrame(F)});return()=>cancelAnimationFrame(A)},[c,e,r,n,x]);function _(k){if(k.button!==0||!k.isPrimary)return;k.currentTarget.setPointerCapture(k.pointerId);let N={x:k.clientX,y:k.clientY};y.current={id:k.pointerId,...N,from:N}}function R(k){let N=y.current;N?.id===k.pointerId&&(Object.assign(N,{x:k.clientX,y:k.clientY}),!(c||Math.hypot(N.x-N.from.x,N.y-N.from.y)<4)&&(u("pointer"),i([n])))}function C(k,N){y.current?.id===k.pointerId&&(c?S(N):y.current=null)}function I(k){if(c==="pointer")return;let N={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[k.key];if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),c)return S(!0)}else if(!N||!c)return;k.preventDefault(),k.stopPropagation();let M=VK(r,e,n),O=b.current?M.findIndex(({beside:A,position:F})=>A===b.current.beside&&F===b.current.position):M.findIndex(({to:A})=>!A),T=M[Math.min(M.length-1,Math.max(0,O+(N??0)))];T&&(u("keys"),w(T),L(T),aP(T.to?P(T):(0,Ei.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function P({beside:k,position:N}){let M=e.querySelector(`[data-block="${k}"]`),O=M&&PK(M)||vs(r.getBlockName(k),!r.getBlockRootClientId(k));return(0,Ei.sprintf)({before:(0,Ei.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,Ei.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,Ei.__)("After \u201C%s\u201D","spacepress-admin")}[N],O)}function L({line:k}){let N=document.querySelector(".studio-stage");if(!N||!x)return;let M=x.getBoundingClientRect(),O=M.width/(x.offsetWidth||1),{top:T,bottom:A}=I1(N,{left:M.left,right:M.right},!!N.closest("[data-narrow]")),F=M.top+k.y*O;(F<T+20||F>A-20)&&N.scrollBy({top:F-(T+A)/2,behavior:"instant"})}return(0,_s.jsxs)(_s.Fragment,{children:[(0,_s.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,Ei.__)("Drag to move","spacepress-admin"),"aria-description":(0,Ei.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:_,onPointerMove:R,onPointerUp:k=>C(k,!0),onPointerCancel:k=>C(k,!1),onKeyDown:I,onBlur:()=>{c==="keys"&&S(!1)},children:(0,_s.jsx)(HK.Icon,{icon:fC,size:16})}),c==="pointer"&&(0,lP.createPortal)((0,_s.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,_s.jsx)("small",{children:P(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,lP.createPortal)((0,_s.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:dP(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var ti,lP,cP,HK,N1,Ei,_s,dP,jK=p(()=>{"use strict";ti=l(H(),1),lP=l(Rr(),1),cP=l(tn(),1),HK=l(nt(),1),N1=l(Te(),1),Ei=l(Pe(),1);$e();WT();_g();sP();_s=l(E(),1),dP=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function bue(e,t,n){let[o,r]=(0,M1.useState)(null),i=(0,eu.useSelect)(s=>t?s(Sg.store).getBlocks():null,[t]);return(0,M1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:u,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===u&&h.y===f&&h.width===m&&h.height===g?h:{x:u,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function xue(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function yue({body:e,clientId:t,close:n}){let o=(0,eu.useSelect)(Sg.store),{insertBlock:r}=(0,eu.useDispatch)(Sg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,wa.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let u=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,wa.createBlock)("core/buttons",{},[(0,wa.createBlock)("core/button")]):c==="core/group"?(0,wa.createBlock)(c,{layout:{type:"default"}},[(0,wa.createBlock)("core/heading"),(0,wa.createBlock)("core/paragraph")]):(0,wa.createBlock)(c,u&&window.spInline?.empty({...u,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),xue(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,fr.jsxs)(ni.NavigableMenu,{role:"menu","aria-label":(0,Ss.__)("Add below","spacepress-admin"),children:[(0,fr.jsx)(ni.MenuGroup,{children:hue.filter(({name:c,top:u})=>s(c)&&(!u||!i)).map(({name:c,label:u,icon:f})=>(0,fr.jsx)(ni.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:u()},c))}),a.length>0&&(0,fr.jsx)(ni.MenuGroup,{label:(0,Ss.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,fr.jsx)(ni.MenuItem,{onClick:()=>d(c),children:vs(c)},c))})]})}function A1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,eu.useSelect)(f=>{let m=f(Sg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",y=g?m.getBlockRootClientId(g):null;return{clientId:g,root:y,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(y??void 0)}},[]),c=bue(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let u=vs(s,i==="");return(0,fr.jsxs)("div",{role:"toolbar","aria-label":u,className:"studio-block-tools",style:c?dP(t,c):void 0,children:[d&&(0,fr.jsx)(ni.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,fr.jsx)("button",{type:"button","aria-label":(0,Ss.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,fr.jsx)(ni.Icon,{icon:bc,size:16})}),renderContent:({onClose:f})=>(0,fr.jsx)(yue,{body:e,clientId:r,close:f})}),a&&(0,fr.jsx)(FK,{body:e,index:t,clientId:r,label:u},r)]})}var M1,Sg,wa,ni,eu,Ss,fr,hue,pP=p(()=>{"use strict";M1=l(H(),1),Sg=l(tn(),1),wa=l(Si(),1),ni=l(nt(),1),eu=l(Te(),1),Ss=l(Pe(),1);$e();jK();_g();hs();fr=l(E(),1),hue=[{name:"core/heading",label:()=>(0,Ss.__)("Heading","spacepress-admin"),icon:Qq,top:!1},{name:"core/paragraph",label:()=>(0,Ss.__)("Text","spacepress-admin"),icon:eY,top:!1},{name:"core/button",label:()=>(0,Ss.__)("Button","spacepress-admin"),icon:zR,top:!1},{name:"core/image",label:()=>(0,Ss.__)("Picture","spacepress-admin"),icon:Qs,top:!1},{name:"core/group",label:()=>(0,Ss.__)("Section","spacepress-admin"),icon:f5,top:!0},{name:"core/icon",label:()=>(0,Ss.__)("Icon","spacepress-admin"),icon:ap,top:!1}]});import{unlock as wue}from"@spacepress-admin/admin-toolkit";function WK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&vu(),i=`${t}/${n}`,s=(0,mP.useSelect)(R=>R(fP.store).getCurrentUser()?.id,[]),a=(0,mP.useSelect)(R=>r?gP(R(fP.store),t,n):void 0,[r,t,n]),[d,c]=(0,On.useState)([]),[u,f]=(0,On.useState)([]),[m,g]=(0,On.useState)(()=>!N0(i));(0,On.useEffect)(()=>{let R=()=>g(!N0(i));return R(),Ds(R)},[i]);let h=(0,On.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||u.length>0,(0,On.useEffect)(()=>(T0(r&&m?i:null),()=>T0(null)),[r,m,i]);let y=(0,On.useRef)(null),b=(0,On.useRef)(()=>{});(0,On.useEffect)(()=>{if(!r||!Number(n))return c([]);let R=0,C=!0,I=(N,M=!1)=>(0,uP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:rd,post:N},keepalive:M}),P=async()=>{clearTimeout(R);let N=h.current.busy?UK:vue;try{let{allowed:M,people:O,versions:T}=await I(Number(n));if(!C)return;M||oh(i),c(O),NI(O.map(({tab:A})=>A)),O.length&&(N=UK),y.current!==null&&y.current!==T&&h.current.onVersions(),y.current=T}catch(M){if(!C)return;let O=_ue(M);if(O===404)return;(O===401||O===403)&&oh(i),c([])}document.visibilityState==="visible"&&(R=window.setTimeout(()=>void P(),N))},L=()=>{document.visibilityState==="visible"&&P()},k=()=>void I(0,!0).catch(()=>{});return b.current=L,P(),document.addEventListener("visibilitychange",L),window.addEventListener("pagehide",k),()=>{C=!1,clearTimeout(R),document.removeEventListener("visibilitychange",L),window.removeEventListener("pagehide",k)}},[r,n,i]),(0,On.useEffect)(()=>r?()=>void(0,uP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:rd,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",w=(0,On.useRef)(new Map),S=(0,On.useCallback)(()=>{let R=x?Oa(i,s):[],C=!1;for(let{client:P,shared:L}of R)C||=w.current.has(P)&&w.current.get(P)!==L?.versions,w.current.set(P,L?.versions);C&&h.current.onVersions();let I=new Map;for(let{client:P,info:L}of R){let k=L.id??P;I.set(k,{user:k,name:L.name,avatar:L.avatar_urls?.["48"]??"",color:O1(k),page:i,here:!0})}f(P=>{let L=Array.from(I.values());return JSON.stringify(P)===JSON.stringify(L)?P:L})},[x,i,s]);(0,On.useEffect)(()=>(S(),Ds(S)),[S]);let v=u.length>0;(0,On.useEffect)(()=>{v&&b.current()},[v]);let _=[...u];if(r&&m)for(let{user:R,name:C,avatar:I,page:P}of d)R!==s&&!_.some(L=>L.user===R)&&_.push({user:R,name:C,avatar:I,color:O1(R),page:P,here:!1});return{enabled:r,access:m,connection:a,people:_,page:i}}var On,uP,fP,mP,zK,O1,tu,vue,UK,gP,_ue,kg=p(()=>{"use strict";On=l(H(),1),uP=l(lo(),1),fP=l(vt(),1),mP=l(Te(),1);Cr();zK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],O1=e=>zK[e%zK.length],tu=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",vue=12e3,UK=5e3,gP=(e,t,n)=>wue(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,_ue=e=>e?.data?.status});function GK({person:e,size:t=22}){let[n,o]=(0,$K.useState)(!1);return(0,ro.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":tu(e.color)},children:e.avatar&&!n?(0,ro.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function L1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,ro.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,Ln.sprintf)((0,Ln.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,ro.jsx)(GK,{person:o,size:16},o.user)),n.length>3&&(0,ro.jsxs)("small",{children:["+",n.length-3]})]}):null}function qK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,Ln.__)("Another page","spacepress-admin");return(0,ro.jsx)(va.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,ro.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,Ln.sprintf)((0,Ln._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,ro.jsx)(GK,{person:d},d.user)),e.length>3&&(0,ro.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,ro.jsxs)(va.NavigableMenu,{role:"menu","aria-label":(0,Ln.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,ro.jsxs)(va.MenuGroup,{label:(0,Ln.sprintf)((0,Ln.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,ro.jsx)(va.MenuItem,{onClick:()=>{s(),o(a)},children:(0,Ln.sprintf)((0,Ln.__)("Go to %s","spacepress-admin"),a.name)}),(0,ro.jsx)(va.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,Ln.sprintf)((0,Ln.__)("Stop following %s","spacepress-admin"),a.name):(0,Ln.sprintf)((0,Ln.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,ro.jsx)("p",{className:"studio-hint",children:(0,Ln.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var $K,va,Ln,ro,D1=p(()=>{"use strict";$K=l(H(),1),va=l(nt(),1),Ln=l(Pe(),1);kg();ro=l(E(),1)});function B1(){return(0,XK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,KK.__)("Unsaved changes","spacepress-admin")})}function Sue(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function YK(e){let t=new Map(Object.entries(window.spContentBlocks??{}).map(([n,o])=>[o.reactIsland,n]));for(let n of e.querySelectorAll("[data-sp-react-island][data-sp-props]:not([data-sp-ssr])")){let o=t.get(n.dataset.spReactIsland);if(!o||!n.isConnected)continue;let r=n.querySelector(":scope > sp-slot");if(Array.from(n.childNodes).some(a=>a!==r&&(a.nodeType===Node.ELEMENT_NODE||a.textContent?.trim())))continue;let i;try{i=JSON.parse(n.dataset.spProps??"")}catch{continue}let s=fT(e,o,i,!!r);if(s){if(r){let a=s.querySelector("sp-slot[data-sp-children]");if(!a&&(r.childElementCount||r.textContent?.trim()))continue;a?.replaceWith(r)}n.replaceChildren(s),n.setAttribute("data-sp-ssr","1")}}}function V1({page:e,copy:t,editorBody:n,onLoad:o,...r}){let i=t&&"html"in t,s=(0,Rg.useRef)(null);return(0,Rg.useEffect)(()=>{let a=s.current;if(!a||!n)return;let d=n.ownerDocument.documentElement,c=[],u=()=>{let f=a.contentDocument;f?.body?.classList.contains("spacepress-app")&&(d.classList.remove(...c),c=Array.from(f.documentElement.classList).filter(m=>!d.classList.contains(m)),d.classList.add(...c))};return u(),a.addEventListener("load",u),()=>{a.removeEventListener("load",u),d.classList.remove(...c)}},[n,e.saved,i,t&&"version"in t?t.version:null]),(0,Rg.useEffect)(()=>{if(i)return;let a=()=>{let d=s.current?.contentDocument;d?.readyState==="complete"&&YK(d)};return window.addEventListener("sp:react-block-ready",a),()=>window.removeEventListener("sp:react-block-ready",a)},[i]),(0,ZK.createElement)("iframe",{...r,ref:s,key:i?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...i?{srcDoc:t.html}:{src:Sue(e,t)},onLoad:a=>{let d=a.currentTarget;!i&&d.contentDocument&&YK(d.contentDocument),o?.(d)}})}var Rg,KK,XK,ZK,H1=p(()=>{"use strict";Rg=l(H(),1),KK=l(Pe(),1);yi();XK=l(E(),1),ZK=l(H(),1)});function Cue(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(Rue,(c,u)=>Number(u)*F1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function Eue(e){let t=e.contentDocument?.documentElement;if(!t)return F1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(kue,Math.max(120,Math.ceil(o)))}function hP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,Cue(n,i),t(Eue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,u=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(u);f.observe(n.body,{childList:!0,subtree:!0}),u();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function JK(e,t,n,o){let[r,i]=(0,Cg.useState)(null),[s,a]=(0,Cg.useState)(null);return(0,Cg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,u=c.createElement("style");u.dataset.studio="",u.textContent=Tue,c.head.append(u);let f=hP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(y),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),y=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(y),f(),u.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var Cg,F1,kue,Rue,ks,Tue,bP=p(()=>{"use strict";Cg=l(H(),1),F1=640,kue=2e4,Rue=/(-?\d*\.?\d+)[sld]?vh\b/g;ks="var(--studio-line, 1.5px)",Tue=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; touch-action: pan-x pan-y; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${ks} solid var(--studio-blue) !important; outline-offset: calc(${ks} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${ks} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${ks} * 2);
	}
	.is-root-container [data-sp-record] { cursor: pointer; }
	.is-root-container [data-sp-record]:is(:hover, :focus-visible) { outline: 2px solid var(--wp-admin-theme-color, #3858e9); outline-offset: 3px; }
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${ks} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${ks} * 2) !important;
	}
	/* The page looks as visitors see it. What can be changed shows under the pointer. */
	.is-root-container :is([data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]):not(:hover, :focus-visible, [data-sp-revealed], [data-studio-chosen]) { outline-color: transparent !important; }
	/* Imported copy can overlap the transparent edge of an earlier positioned
	   illustration. Keep the text above it for taps, without moving the artwork. */
	.is-root-container .sp-react-island-canvas span[data-sp-edit] { position: relative; }
	/* A React page is one block, so its frame says nothing. */
	body[data-sp-editor-mode="content"] .is-root-container > .block-editor-block-list__block:only-child:is(.is-selected, :hover) { outline: 0 !important; }
	.components-resizable-box__handle { display: none !important; }
	/* Its own button to add a block, except where a page or a section has none yet. */
	.block-list-appender:not(:only-child) { display: none !important; }
	.is-root-container [data-studio-chosen] { outline: ${ks} solid var(--studio-blue) !important; outline-offset: calc(${ks} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	/* Notes have a panel of their own. The page keeps its width while they are open. */
	:root:root { padding-inline-end: 0 !important; min-height: 0 !important; }
	/* A name over a caret covers the line above it. The studio puts a face in the margin. */
	.collaborators-overlay-user-label, .collaborators-overlay-block-label-anchor { display: none !important; }
	.is-root-container [data-studio-noted] { outline: calc(${ks} * 1.3) dashed var(--studio-blue) !important; outline-offset: calc(${ks} * 2) !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function Iue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,eX.useDispatch)(tX.store),r=e.path===null?"":e.link,i=(0,QK.useCopyToClipboard)(r,()=>void o((0,io.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,jt.jsxs)("div",{className:"studio-board__tools",children:[(0,jt.jsx)(ht,{icon:np,size:16,label:(0,io.sprintf)((0,io.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,jt.jsx)(ht,{ref:i,icon:Zf,size:16,label:(0,io.sprintf)((0,io.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,jt.jsx)(Rs.DropdownMenu,{icon:$C,label:(0,io.sprintf)((0,io.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,jt.jsxs)(Rs.MenuGroup,{children:[r&&(0,jt.jsx)(Rs.MenuItem,{icon:ts,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,io.__)("Open live page","spacepress-admin")}),(0,jt.jsx)(Rs.MenuItem,{icon:np,iconPosition:"left",onClick:()=>{s(),t()},children:(0,io.__)("Preview","spacepress-admin")}),n&&(0,jt.jsx)(Rs.MenuItem,{icon:ir,iconPosition:"left",onClick:()=>{s(),n()},children:(0,io.__)("Page settings","spacepress-admin")})]})})]})}function Nue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:u,open:f,preview:m,openTools:g}){let{body:h}=cn(),[y,b]=(0,Ml.useState)(F1),x=(0,Ml.useRef)(void 0);(0,Ml.useEffect)(()=>()=>x.current?.(),[]);let w=s??y;return(0,Ml.useEffect)(()=>u(e.key,w),[u,e.key,w]),(0,jt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:Pue(t,w),"aria-label":e.title,children:[(0,jt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,jt.jsx)(Rs.Icon,{icon:ns,size:15}),(0,jt.jsx)("span",{className:"studio-board__name",title:e.title,children:!a&&e.path&&!o?e.path:e.title}),d&&(0,jt.jsx)(B1,{}),(0,jt.jsx)(L1,{people:c,page:e.key}),e.path===null&&(0,jt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,io.__)("Scheduled","spacepress-admin"):(0,io.__)("Draft","spacepress-admin")}),a&&(0,jt.jsx)(Iue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,jt.jsxs)("div",{className:"studio-board__sheet",children:[(0,jt.jsx)(V1,{page:e,copy:n,editorBody:i?h:null,inert:"true","aria-hidden":!0,style:{width:r,height:y},onLoad:S=>{x.current?.(),x.current=hP(S,b)}}),(!i||!a)&&(0,jt.jsx)("button",{type:"button",onClick:S=>{let v=S.currentTarget.getBoundingClientRect();f(S.detail?(S.clientY-v.top)/v.height*w:0)},"aria-label":(0,io.sprintf)((0,io.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function nX({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:u,preview:f,openTools:m}){let{pages:g,key:h,unsaved:y}=e,b=(0,Ml.useRef)(new Map),x=w=>((!i||w.key!==h||!b.current.has(w.key))&&b.current.set(w.key,a(w)),b.current.get(w.key)??null);return(0,jt.jsx)(jt.Fragment,{children:g.map((w,S)=>(o||w.key===h)&&(0,jt.jsx)(Nue,{page:w,index:o?S:0,copy:x(w),home:w.path!==null&&w.path===t,width:r,active:w.key===h,editorHeight:w.key===h?s:void 0,editable:n.editable,unsaved:y.has(w.key),people:d,onHeight:c,open:v=>u(w,S,v),preview:()=>f(w),openTools:m},w.key))})}var Ml,Rs,QK,eX,io,tX,jt,Pue,oX=p(()=>{"use strict";Ml=l(H(),1),Rs=l(nt(),1),QK=l(or(),1),eX=l(Te(),1),io=l(Pe(),1);$e();tX=l(xo(),1);D1();Xr();H1();bP();hs();jt=l(E(),1),Pue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as Mue}from"@spacepress-admin/admin-toolkit";function iX({versions:e,close:t}){let[n]=(0,Eg.useState)(e.draft),[o,r]=(0,Eg.useState)(()=>e.versions.find(({id:u})=>u===n?.id)?.chat??[]),[i,s]=(0,Eg.useState)(!1),[a,d]=(0,Eg.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,rX.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(u){d(Mue(u,(0,_a.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,Sa.jsxs)(ka.Modal,{title:(0,_a.sprintf)((0,_a.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,Sa.jsx)("p",{children:(0,_a.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,Sa.jsx)(ka.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:u,title:f})=>(0,Sa.jsx)(ka.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,_a.__)("(no title)","spacepress-admin"),checked:o.includes(u),disabled:i,onChange:m=>r(m?[...o,u]:o.filter(g=>g!==u))},u)),(0,Sa.jsxs)("footer",{children:[(0,Sa.jsx)(ka.Button,{variant:"tertiary",onClick:t,children:(0,_a.__)("Cancel","spacepress-admin")}),(0,Sa.jsx)(ka.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,_a.__)("Use these pages","spacepress-admin")})]})]})}var Eg,rX,ka,_a,Sa,sX=p(()=>{"use strict";Eg=l(H(),1),rX=l(lo(),1),ka=l(nt(),1),_a=l(Pe(),1),Sa=l(E(),1)});import{unlock as Aue}from"@spacepress-admin/admin-toolkit";function Oue(){let e=(0,dX.useSelect)(n=>n(j1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!aX)return null;let t=e.split(" ");return(0,Pt.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Pt.jsx)(aX.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function pX({notes:e}){return e.supported?(0,Pt.jsx)(ht,{icon:uC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,Yt.sprintf)((0,Yt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,Yt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Pt.jsx)("small",{children:e.waiting})}):null}function uX({notes:e,comments:t,room:n}){let[o,r]=(0,lX.useState)("notes");return e.open?(0,Pt.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,Yt.__)("Notes and comments","spacepress-admin"),children:[(0,Pt.jsxs)("header",{children:[t?(0,Pt.jsx)(fa,{label:(0,Yt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,Yt.__)("Editor notes","spacepress-admin"),content:(0,Yt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,Yt.__)("Page comments","spacepress-admin"),content:(0,Yt.__)("Page comments","spacepress-admin")}]}):(0,Pt.jsx)("strong",{children:(0,Yt.__)("Editor notes","spacepress-admin")}),(0,Pt.jsx)(ht,{icon:Ks,label:(0,Yt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Pt.jsxs)("div",{className:"studio-notes__comments",children:[(0,Pt.jsx)("p",{children:(0,Yt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Pt.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Pt.jsx)(cX.Icon,{icon:ts,size:16}),(0,Yt.__)("Open page comments","spacepress-admin")]})]}):(0,Pt.jsxs)(Pt.Fragment,{children:[(0,Pt.jsx)("p",{className:"studio-hint",children:(0,Yt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Pt.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Pt.jsxs)("p",{children:[(0,Yt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Pt.jsx)("div",{children:(0,Pt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,Yt.__)("Attach to what is selected","spacepress-admin"):(0,Yt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Pt.jsx)("p",{className:"studio-hint",children:(0,Yt.sprintf)((0,Yt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Pt.jsx)("p",{className:"studio-hint",children:(0,Yt.__)("About the whole page.","spacepress-admin")}),(0,Pt.jsx)(Oue,{}),!e.total&&(0,Pt.jsx)("p",{className:"studio-hint",children:(0,Yt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Pt.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var lX,j1,cX,dX,Yt,Pt,aX,xP=p(()=>{"use strict";to();lX=l(H(),1),j1=l(tn(),1),cX=l(nt(),1),dX=l(Te(),1),Yt=l(Pe(),1);$e();hs();Pt=l(E(),1),{NoteIconSlotFill:aX}=Aue(j1.privateApis)});function nu(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function Lue(e,{doc:t,Y:n},o){let r=e.select(wP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let u=s&&c<s.length?s.get(c):void 0;if(!s||!u)return null;if(d===a.length-1)return i&&u.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=u.get("innerBlocks")}return null}function gX(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!yP(a.get(0))){let m=s.type;for(;m&&!(yP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=fX(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!yP(m))break;a=m.parent,d=fX(a,m)}let u=e.select(wP.store),f="";for(let m of c){let g=u.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&u.getBlockName(f)!==o?null:f}function fX(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function vP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&Lue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(Tg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:Pg(d)},x:mX(o,c.left,c.width),y:mX(r,c.top,c.height)}}function U1(e,t,n,{block:o,name:r,field:i}){let s=gX(e,t,o,r),a=s&&Ig(n,s);return a?i===void 0?a:nu(a,i):null}function Ng(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?gX(e,t,o):n?.startEndpoint?Ng(e,t,n.startEndpoint):null}function kP(e,{field:t,words:n,length:o}){if(!t)return null;let r=nu(e,t),i=_P(t);if(!i||!n||z1(r)===n)return r;let[,s,,a=""]=i,d=SP(e,s),c=Array.from({length:d},(u,f)=>nu(e,`${s}.${f}${a}`)).filter(u=>z1(u)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var wP,Tg,Pg,Ig,yP,mX,z1,_P,SP,Mg=p(()=>{"use strict";wP=l(tn(),1),Tg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",Pg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";Ig=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);yP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;mX=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;z1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),_P=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),SP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>Pg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function bX(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function Fue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let u of o.getClientRects())if(i>=u.left&&i<=u.right&&r>=u.top&&r<=u.bottom)return!0}}return!1}function yX({page:e,body:t,stage:n,me:o}){let r=(0,W1.useRef)(null),i=(0,xX.useRegistry)();return(0,W1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),u=0,f=0,m=(x,w)=>{let S=ou("studio-pointer",s);S.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${Due}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=ou("studio-pointer__name",S),_=ou("studio-beside",s),R=ou("studio-face",_),C=ou("studio-beside__name",_),I=ou("studio-their-field",s);v.textContent=C.textContent=_.title=x,R.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let P of[S,_,I])P.style.setProperty("--person",w),P.style.setProperty("--person-ink",tu(w));return{pointer:S,flag:v,badge:_,label:C,field:I,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let w of[x.pointer,x.badge,x.field])w.remove()};function h(x){u=0;let w=Yo(e),S=w?Oa(e,o):[];for(let[T,A]of d)S.some(F=>F.client===T)||(g(A),d.delete(T));if(!w||!S.length)return;let v=Math.min(.05,f?(x-f)/1e3:.016);f=x;let _=s.getBoundingClientRect(),R=a.getBoundingClientRect(),C=R.width/(a.offsetWidth||1),I=n.getBoundingClientRect(),P=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],T=>T.getBoundingClientRect()).filter(T=>T.width&&T.top<I.top+200),L=Array.from(n.querySelectorAll(".studio-board"),T=>T.getBoundingClientRect()).filter(T=>T.left>R.right),k=Math.min(I.right,...[...P,...L].map(T=>T.left)),N=k-R.right,M=T=>{let F=(T&&U1(i,w,t,T))?.getBoundingClientRect();return F&&F.width?{left:R.left+F.left*C,top:R.top+F.top*C,width:F.width*C,height:F.height*C}:null},O=new Map;for(let{client:T,info:A,shared:F,selection:D}of S){let V=O1(A.id??T),B=d.get(T);B||d.set(T,B=m(A.name,V));let $=M(F?.pointer);if($&&F?.pointer){let X=$.left+$.width*F.pointer.x-_.left,ee=$.top+$.height*F.pointer.y-_.top,he=JSON.stringify(F.pointer);if(he!==B.anchor){B.anchor=he,B.moved=x;let ye=B.flag.offsetWidth;B.side=Bue.find(([ke,le,_e])=>{let ie=X+_.left+(ke.endsWith("left")?le-ye:le),ue=ee+_.top+_e;if(ie<I.left||ie+ye>k||ue<I.top)return!1;let de=(J,pe)=>[(J-R.left)/C,(pe-R.top)/C],[Y,fe]=de(ie,ue),[Z,we]=de(ie+ye,ue+20);return!Fue(t.ownerDocument,{left:Y,top:fe,right:Z,bottom:we},5/C)})?.[0]??null,B.pointer.dataset.side=B.side??""}!B.shown||c.matches?Object.assign(B,{x:X,y:ee,vx:0,vy:0,shown:!0}):([B.x,B.vx]=bX(B.x,B.vx,X,v),[B.y,B.vy]=bX(B.y,B.vy,ee,v));let te=B.y<I.top-_.top||B.y>I.bottom-_.top||B.x>I.right-_.left||B.x<0;B.pointer.hidden=te,B.pointer.style.transform=`translate(${B.x}px, ${B.y}px)`,B.pointer.dataset.kind=F.touch?"touch":"mouse",B.pointer.toggleAttribute("data-named",B.side!==null&&x-B.moved<hX),B.pointer.toggleAttribute("data-resting",x-B.moved>Vue)}else B.pointer.hidden=!0,B.shown=!1;let U=M(F?.focus);B.field.hidden=!U,U&&Object.assign(B.field.style,{transform:`translate(${U.left-_.left-4}px, ${U.top-_.top-4}px)`,width:U.width+8+"px",height:U.height+8+"px"});let q=Ng(i,w,D),z=q?Ig(t,q)?.getBoundingClientRect():void 0,W=U??(z&&{left:0,top:R.top+z.top*C,width:0,height:z.height*C});if(q!==B.block&&(B.block=q,B.since=x),B.badge.hidden=!W,W){let X=Math.max(I.top+50,Math.min(W.top,I.bottom-30)),ee=W.top+W.height<I.top+50||W.top>I.bottom-20,he=Math.round(W.top),te=O.get(he)??0;O.set(he,te+1),B.badge.hidden=ee,B.badge.dataset.kind=N>=RP?"face":"bar",B.badge.toggleAttribute("data-named",N>=Hue&&x-B.since<hX),B.badge.style.transform=N>=RP?`translate(${R.right-_.left+5}px, ${X-_.top+te*24}px)`:`translate(${(N>=6?R.right+2+te*4:Math.max(I.left,R.left-5-te*4))-_.left}px, ${W.top-_.top}px)`,B.badge.style.height=N>=RP?"":W.height+"px"}}u=requestAnimationFrame(h)}let y=()=>{u||=requestAnimationFrame(h)};y();let b=Ds(y);return()=>{b(),cancelAnimationFrame(u);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,wX.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var W1,xX,wX,Due,Bue,hX,Vue,RP,Hue,ou,vX=p(()=>{"use strict";W1=l(H(),1),xX=l(Te(),1);Mg();Cr();kg();wX=l(E(),1),Due="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",Bue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],hX=1600,Vue=5e3,RP=28,Hue=92,ou=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function SX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,$1.useRegistry)(),{createInfoNotice:d}=(0,$1.useDispatch)(_X.store),[c,u]=(0,Ho.useState)(null),{pages:f,key:m,open:g,loading:h}=n,y=c?e.find(({user:P})=>P===c.user):void 0,b=(0,Ho.useRef)({name:""});y&&(b.current.name=y.name);let x=(0,Ho.useCallback)(P=>{u(null),P&&d(P,{type:"snackbar",id:"studio-follow"})},[d]),w=(0,Ho.useCallback)((P,L)=>{let k=Yo(m),N=k&&Oa(m,t).find(({client:T,info:A})=>(A.id??T)===P);if(!k||!N||!o)return;let{view:M,pointer:O}=N.shared??{};for(let T of L?[M,O]:[O,M]){let A=T&&U1(a,k,o,T)?.getBoundingClientRect();if(T&&A)return A.top+A.height*T.y;let F=Ng(a,k,N.selection),D=F?Ig(o,F)?.getBoundingClientRect():void 0;if(D)return D.top}},[m,t,o,a]);(0,Ho.useEffect)(()=>{c&&!y&&x((0,Ag.sprintf)((0,Ag.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,y,x]);let S=y?.page,v=(0,Ho.useRef)(null);(0,Ho.useEffect)(()=>{if(!c||!S||S===m){v.current=null;return}if(v.current===S)return;let P=f.find(L=>L.key===S);P?(v.current=S,g(P)):h||x((0,Ag.__)("That page is not in this list.","spacepress-admin"))},[c,S,m,f,g,h,x]);let{show:_}=i,R=(0,Ho.useRef)(_);R.current=_,(0,Ho.useEffect)(()=>{if(!c||S!==m||!r)return;let P,L=()=>{let M=w(c.user,c.stay);M===void 0||P!==void 0&&Math.abs(M-P)<24||(P=M,R.current(s,M),c.stay||u(null))};L();let k=c.stay?0:window.setTimeout(()=>u(null),1500),N=Ds(L);return()=>{clearTimeout(k),N()}},[c,S,m,r,s,w]);let C=c?.stay?c.user:null,I=i.stage;return(0,Ho.useEffect)(()=>{if(C===null)return;let P=N=>{N instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(N.key)||x()},L=o?.ownerDocument,k=[window,L].filter(N=>!!N);for(let N of k)N.addEventListener("keydown",P,!0);for(let N of[I,L])for(let M of["wheel","touchmove","pointerdown"])N?.addEventListener(M,P,{capture:!0,passive:!0});return()=>{for(let N of k)N.removeEventListener("keydown",P,!0);for(let N of[I,L])for(let M of["wheel","touchmove","pointerdown"])N?.removeEventListener(M,P,!0)}},[C,o,I,x]),{following:C!==null&&y?y:null,go:({user:P})=>u({user:P,stay:!1}),follow:P=>P?u({user:P.user,stay:!0}):x()}}var Ho,$1,Ag,_X,kX=p(()=>{"use strict";Ho=l(H(),1),$1=l(Te(),1),Ag=l(Pe(),1),_X=l(xo(),1);Mg();Cr()});import{errorMessage as jue,unlock as PX}from"@spacepress-admin/admin-toolkit";function IX({on:e,postType:t,postId:n,body:o}){let r=(0,mr.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,mr.useDispatch)(TX.store),a=t===RX,d=(0,mr.useSelect)(k=>{let N=e&&k(Og.store).getPostType(t)?.supports?.editor;return Array.isArray(N)&&N.some(M=>M.notes)},[e,t]),c=(0,mr.useSelect)(k=>k(CX).getActiveComplementaryArea("core")===q1,[])&&e&&d,u=(0,mr.useSelect)(k=>d&&Number(n)?k(Og.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,Wn.useEffect)(()=>{if(!d||!Number(n))return;let k=`${t}/${n}`,N=new Map,M=!0,O=()=>{let T=!1;for(let{client:A,shared:F}of Oa(k,void 0))T||=!M&&F?.notes!==void 0&&N.get(A)!==F.notes,N.set(A,F?.notes);M=!1,T&&r.dispatch(Og.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return O(),Ds(O)},[d,t,n,r]);let f=(0,Wn.useMemo)(()=>(u??[]).filter(({parent:k,status:N})=>!k&&N!=="trash"),[u]),m=f.filter(({status:k})=>k==="hold").length,g=(0,mr.useSelect)(k=>PX(k(K1.store)).getSelectedNote?.(),[]),h=(0,Wn.useCallback)(k=>{let N=r.dispatch(CX);k?N.enableComplementaryArea("core",q1):N.disableComplementaryArea("core")},[r]),y=(0,Wn.useCallback)((k,N,M=!1)=>{let O=r.dispatch(Cs.store);O.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),O.updateBlockAttributes(k,N),M||O.__unstableMarkLastChangeAsPersistent()},[r]);(0,Wn.useEffect)(()=>{if(!e||!d||a||!o)return;let k=r.select(Cs.store),N=()=>{let T=new Map,A=k.getClientIdsWithDescendants();for(let F of A)for(let D of ru(k.getBlockAttributes(F)))T.set(D,[...T.get(D)??[],F]);return{ids:new Set(A),found:T}},M=N(),O=k.getBlocks();return r.subscribe(()=>{if(k.getBlocks()===O)return;O=k.getBlocks();let T=M;M=N();for(let[A,F]of M.found){let D=F.filter($=>T.ids.has($));if(!D.length||D.length===F.length)continue;let V=F.filter($=>EX(k.getBlockAttributes($),A)),B=V.some($=>D.includes($))||!V.length?D:V;for(let $ of F){if(B.includes($))continue;let U=k.getBlockAttributes($),q=Object.fromEntries(Object.entries(U).flatMap(([z,W])=>z!=="metadata"&&EX({value:W},A)?[[z,String(W).replace(new RegExp(`<mark[^>]*data-id="${A}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));y($,{...q,metadata:CP(U,ru(U).filter(z=>z!==A))})}}},Cs.store)},[e,d,a,o,r,y]);let b=(0,mr.useSelect)(k=>a?k(Cs.store).getBlockOrder()[0]??null:null,[a]),x=(0,mr.useSelect)(k=>b?ru(k(Cs.store).getBlockAttributes(b)).join():"",[b]);(0,Wn.useEffect)(()=>{if(!e||!b||!u||!o)return;let k=f.map(({id:M})=>M),N=r.select(Cs.store).getBlockAttributes(b);N&&ru(N).join()!==k.join()&&y(b,{metadata:CP(N,k)},!0),k1(r,RX,n)},[e,b,u,o,f,x,r,y,n]);let[w,S]=(0,Wn.useState)(null);(0,Wn.useEffect)(()=>{let k=o?.ownerDocument;if(!e||!a||!k)return S(null);let N=M=>{let O=M.target.closest?.(Tg);S(O?Pg(O):null)};return k.addEventListener("click",N,!0),()=>k.removeEventListener("click",N,!0)},[e,a,o]),(0,Wn.useEffect)(()=>{if(!(!e||!a||!o))return Lg=()=>{let k=w?nu(o,w):null,N=k&&Pg(k);if(!N)return null;let M=_P(N);return{field:N,words:z1(k),label:k.getAttribute("aria-label")?.slice(0,200)||void 0,...M&&{length:SP(o,M[1])}}},()=>{Lg=null}},[e,a,o,w]);let v=f.find(({id:k})=>k===g),_=v?.meta?._sp_note_target,R=(0,mr.useSelect)(k=>{let N=k(Cs.store);return v&&!a?N.getClientIdsWithDescendants().some(M=>ru(N.getBlockAttributes(M)).includes(v.id)):!0},[v,a]),C=(0,Wn.useRef)(null),I=v?a?_?.field?o&&kP(o,_)?"here":"lost":"page":R?"here":"lost":null;(0,Wn.useEffect)(()=>{if(!c||!a||!o||!_&&!w)return;let k=()=>{let M=_?kP(o,_):nu(o,w);M!==C.current&&(C.current?.removeAttribute("data-studio-noted"),M?.setAttribute("data-studio-noted",""),C.current=M)};k();let N=new MutationObserver(k);return N.observe(o,{childList:!0,subtree:!0}),()=>{N.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,_,w]);let P=(0,mr.useSelect)(k=>k(Cs.store).getSelectedBlockClientId(),[]),L=(0,Wn.useCallback)(async()=>{if(!(!v||!P))try{if(a){let k=Lg?.();if(!k?.field)throw new Error((0,G1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Og.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:k}},{throwOnError:!0})}else{let k=r.select(Cs.store).getBlockAttributes(P);y(P,{metadata:CP(k,[...ru(k),v.id])})}s((0,G1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(k){i(jue(k,(0,G1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,P,a,r,y,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:I,label:_?.label??_?.words,reattach:P&&(!a||w)?L:null}}var Wn,Y1,Cs,Og,mr,K1,G1,TX,q1,RX,CX,ru,CP,EX,zue,Uue,Lg,NX=p(()=>{"use strict";Wn=l(H(),1),Y1=l(lo(),1),Cs=l(tn(),1),Og=l(vt(),1),mr=l(Te(),1),K1=l(Kr(),1),G1=l(Pe(),1),TX=l(xo(),1);Mg();Cr();mg();q1="edit-post/collab-history-sidebar",RX="sp_tsx_page",{interfaceStore:CX}=PX(K1.privateApis),ru=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},CP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},EX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),zue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,Uue=e=>e.replace(zue,"");Y1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:Uue(n.content)}}:e)});Lg=null;Y1.default.use((e,t)=>{let n=e.data,o=Lg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Lg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});Y1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(TI,()=>{}),n})});function OX({on:e,page:t,body:n,stage:o}){let r=(0,AX.useRegistry)();(0,MX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,c=0,u=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(L,k,N=!1)=>{let M=JSON.stringify(k);m[L]!==M&&(m[L]=M,P0({[L]:k,...L==="pointer"&&{touch:N||void 0}}))},h=(L,k)=>{let N=Yo(t),M=a.getBoundingClientRect(),O=M.width/(a.offsetWidth||1),T={x:(L-M.left)/O,y:(k-M.top)/O};return N?vP(r,N,i.elementFromPoint(T.x,T.y),T.x,T.y):null},y=(L,k)=>{for(let N of[0,16,-16,40,-40,90]){let M=h(L,k+N);if(M)return M}return null},b=()=>{u=0,g("pointer",d&&y(d.x,d.y),c>0)},x=()=>{u||=window.setTimeout(b,Wue)},w=L=>{let k=a.getBoundingClientRect(),N=k.width/(a.offsetWidth||1),M=L.pointerType==="touch";M&&L.type==="pointermove"||(d={x:k.left+L.clientX*N,y:k.top+L.clientY*N},clearTimeout(c),c=M?window.setTimeout(S,Gue):0,x())},S=()=>{d=null,c=0,clearTimeout(u),u=0,g("pointer",null)},v=L=>{!L.relatedTarget&&L.pointerType!=="touch"&&S()},_=()=>{document.visibilityState==="hidden"&&S()},R=()=>{let L=i.activeElement?.closest(Tg),k=Yo(t);g("focus",L&&k?vP(r,k,L,0,0):null)},C=()=>{f=0;let L=o.getBoundingClientRect(),k=a.getBoundingClientRect();g("view",y(k.left+k.width/2,L.top+L.height/3))},I=()=>{d&&x(),f||=window.setTimeout(C,$ue)};i.addEventListener("pointermove",w,{passive:!0}),i.addEventListener("pointerdown",w,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",_),i.addEventListener("focusin",R),i.addEventListener("focusout",R),o.addEventListener("scroll",I,{passive:!0}),s.addEventListener("blur",S);let P=new ResizeObserver(I);return P.observe(a),I(),R(),()=>{clearTimeout(u),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",w),i.removeEventListener("pointerdown",w),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",_),i.removeEventListener("focusin",R),i.removeEventListener("focusout",R),o.removeEventListener("scroll",I),s.removeEventListener("blur",S),P.disconnect(),P0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var MX,AX,Wue,$ue,Gue,LX=p(()=>{"use strict";MX=l(H(),1),AX=l(Te(),1);Mg();Cr();Wue=80,$ue=250,Gue=1500});import{ScreenBody as que}from"@spacepress-admin/screens";import{useRouteHref as Yue}from"@spacepress-admin/schema";function Kue({id:e,to:t}){return/^\/screens\/[a-z0-9][a-z0-9-]*$/.test(t)?e==="screen-"+t.slice(9):/^\/collections\/[a-zA-Z0-9_-]+$/.test(t)?e==="collection-"+t.slice(13):t==="/media"||/^\/types\/(post|product|shop_order)(\/list)?$/.test(t)}function VX({title:e,close:t,children:n}){return(0,Fo.jsx)(yo.Root,{title:e,open:!0,onOpenChange:o=>{o||t()},children:(0,Fo.jsxs)(yo.Popup,{size:"large",className:"studio-workspace",children:[(0,Fo.jsxs)(yo.Header,{children:[(0,Fo.jsx)(yo.Heading,{}),(0,Fo.jsx)(yo.CloseIcon,{})]}),n]})})}function Xue({title:e,path:t,close:n}){let o=Yue(),r=new URL(o(t),window.location.href);r.searchParams.set("embed","1");let i=(0,Es.useRef)(null),s=(0,Es.useRef)(!1);function a(){(!s.current||window.confirm((0,BX.__)("Discard unsaved changes to this record?","spacepress-admin")))&&n()}return(0,Es.useEffect)(()=>{function d(c){c.origin!==window.location.origin||c.source!==i.current?.contentWindow||(c.data?.type==="spacepress:dirty"&&typeof c.data.dirty=="boolean"&&(s.current=c.data.dirty),c.data?.type==="spacepress:close-editor"&&a())}return window.addEventListener("message",d),()=>window.removeEventListener("message",d)}),(0,Fo.jsx)(VX,{title:e,close:a,children:r.origin===window.location.origin&&(0,Fo.jsx)("iframe",{ref:i,title:e,src:r.href,style:{display:"block",width:"100%",height:"68dvh",border:0}})})}function HX(e){let{body:t}=cn(),n=(0,DX.useSelect)(c=>c(Oe).getMenuItems(),[]),o=(0,Es.useMemo)(()=>n.filter(Kue),[n]),[r,i]=(0,Es.useState)(null),s=o.find(c=>c.id===r?.id);(0,Es.useEffect)(()=>{if(!t||!e||r)return;function c(u){if("key"in u&&(u.isComposing||!["Enter"," "].includes(u.key)))return;let f=u.target;if(!f||!("closest"in f)||typeof f.closest!="function")return;let m=f.closest("[data-sp-collection][data-sp-record]");if(!m||f.closest("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable=true]"))return;let{spCollection:g,spRecord:h}=m.dataset;if(!/^[1-9][0-9]*$/.test(h))return;let y=o.find(b=>b.to==="/collections/"+g);y&&(u.preventDefault(),u.stopPropagation(),i({id:y.id,record:h}))}return t.addEventListener("click",c,!0),t.addEventListener("keydown",c,!0),()=>{t.removeEventListener("click",c,!0),t.removeEventListener("keydown",c,!0)}},[t,e,o,r]);function a(){i(null),window.dispatchEvent(new Event("sp:records-changed"))}let d=s&&(s.to.startsWith("/screens/")?(0,Fo.jsx)(VX,{title:s.label,close:a,children:(0,Fo.jsx)(que,{id:s.to.slice(9),host:"spacepress-admin",placement:"canvas",frame:(c,u)=>(0,Fo.jsxs)("div",{className:"spacepress-admin-screen-page",children:[c?.description&&(0,Fo.jsx)("p",{children:c.description}),u]})},s.id)}):(0,Fo.jsx)(Xue,{title:s.label,path:s.to+(r?.record?"/"+r.record:""),close:a}));return{items:o,open:c=>i({id:c.id}),dialog:d}}var Es,DX,BX,Fo,FX=p(()=>{"use strict";Es=l(H(),1);to();DX=l(Te(),1),BX=l(Pe(),1);no();Xr();Fo=l(E(),1)});import{useNavigate as Zue}from"@wordpress/route";function UX({close:e}){let t=Zue(),[n,o]=(0,X1.useState)([]);return(0,X1.useEffect)(()=>{let r=new AbortController;return(0,jX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,EP.jsx)(Z1.MenuGroup,{label:(0,zX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,EP.jsx)(Z1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var X1,jX,Z1,zX,EP,WX=p(()=>{"use strict";X1=l(H(),1),jX=l(lo(),1),Z1=l(nt(),1),zX=l(Pe(),1),EP=l(E(),1)});import{useNavigate as Jue}from"@wordpress/route";function PP({label:e,children:t}){return(0,Ie.jsx)(Dt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function Que({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,me.__)("No access","spacepress-admin"),info:(0,me.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,me.__)("Reconnecting","spacepress-admin"),info:(0,me.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,me.__)("Saving paused","spacepress-admin"),info:(0,me.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,me.__)("Syncing\u2026","spacepress-admin"),info:(0,me.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,me.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,me.sprintf)((0,me.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,me.sprintf)((0,me.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(En)?(0,me.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,me.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,me.sprintf)((0,me.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,me.sprintf)((0,me.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,qX(s.createdAt)),(0,me.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,me.__)("Published","spacepress-admin"),info:t?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,me.__)("This is what visitors see.","spacepress-admin")}}function efe(e=[]){let t=e.length-2;return t>1?(0,me.sprintf)((0,me.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function tfe({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=Jue(),{draft:s,live:a,unsaved:d,versions:c}=e,u=s?.number??a,f=!!s&&c.find(({id:S})=>S===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,me.__)("Unsaved","spacepress-admin"),saved:(0,me.__)("Unpublished","spacepress-admin"),live:(0,me.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,me.sprintf)((0,me.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,me.__)("Only you see these changes.","spacepress-admin"),saved:(0,me.sprintf)((0,me.__)("Version %d has been saved. Visitors see the live pages.","spacepress-admin"),u??0),live:u?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),u):(0,me.__)("This is what visitors see.","spacepress-admin")}[m],{state:y,label:b,info:x}=e.shared||e.hold==="access"?Que(e):{state:m,label:g,info:h},w=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(Fp,{label:(0,me.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)(Dt.Dropdown,{popoverProps:{...TP,placement:"bottom-end"},renderToggle:({isOpen:S,onToggle:v})=>(0,Ie.jsxs)(ot,{variant:"ghost",type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":S,"aria-label":`${b}. ${x}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":y}),(0,Ie.jsx)("span",{children:n&&y==="saved"?$X(u??0):b}),(0,Ie.jsx)(Dt.Icon,{icon:rr,size:16})]}),renderContent:({onClose:S})=>(0,Ie.jsx)(PP,{label:(0,me.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)(Dt.MenuGroup,{label:x,children:[c.map(v=>(0,Ie.jsx)(Dt.MenuItem,{info:[v.number===a?(0,me.__)("Live","spacepress-admin"):v.state==="published"?(0,me.__)("Published earlier","spacepress-admin"):(0,me.__)("Not published","spacepress-admin"),v.author,qX(v.createdAt),e.shared&&efe(v.pages)].filter(Boolean).join(", "),onClick:()=>{S(),i({to:"/reviews/"+v.id})},children:$X(v.number)},v.id)),f&&(0,Ie.jsx)(Dt.MenuItem,{onClick:()=>{S(),o()},children:(0,me.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)(Dt.MenuItem,{icon:ts,iconPosition:"left",onClick:()=>{S(),w()},children:(0,me.__)("View live page","spacepress-admin")}),!c.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,me.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(ht,{icon:a5,label:(0,me.__)("View live page","spacepress-admin"),onClick:w})]})}function nfe({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Vg.useDispatch)(Dg.store),{hasUndo:r,hasRedo:i}=(0,Vg.useSelect)(w=>({hasUndo:w(Dg.store).hasUndo(),hasRedo:w(Dg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:u,review:f,dismiss:m}=e,g=!!e.hold,h=(0,Bg.useRef)(null),y=(0,Bg.useRef)(null);(0,Bg.useEffect)(()=>{c&&y.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,me.__)("Saving","spacepress-admin"):a==="publish"?(0,me.__)("Publishing","spacepress-admin"):s?(0,me.__)("Save Version","spacepress-admin"):d?(0,me.__)("Review & publish","spacepress-admin"):c?(0,me.__)("Live","spacepress-admin"):(0,me.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(Fp,{label:(0,me.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(ht,{icon:k5,label:(0,me.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(ht,{icon:i5,label:(0,me.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ie.jsx)(ot,{variant:s||d?"default":"tint",type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:w=>{w.detail<2&&(s?u():d?f():x())},children:b}),(0,Ie.jsx)(Dt.Dropdown,{popoverProps:{...TP,placement:"bottom-end"},renderToggle:({isOpen:w,onToggle:S})=>(0,Ie.jsx)(ot,{variant:"ghost",type:"button","aria-label":(0,me.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":w,disabled:!!a,onClick:S,children:(0,Ie.jsx)(Dt.Icon,{icon:rr,size:16})}),renderContent:({onClose:w})=>(0,Ie.jsxs)(PP,{label:(0,me.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)(Dt.MenuItem,{icon:jr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{w(),f()},children:s?(0,me.__)("Save and review to publish","spacepress-admin"):(0,me.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:ts,iconPosition:"left",disabled:!t,onClick:()=>{w(),x()},children:(0,me.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ie.jsxs)(Dt.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,me.sprintf)((0,me.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ie.jsx)("p",{children:c.hidden.length?(0,me.sprintf)((0,me.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,me.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)(ot,{variant:"ghost",ref:y,type:"button",className:"studio-action",onClick:x,children:(0,me.__)("Open","spacepress-admin")})]})]})}function YX({data:e,setData:t,back:n,previewing:o,setPreviewing:r,phone:i,setPhone:s,outline:a,setOutline:d,all:c,setAll:u,many:f,narrow:m,versions:g,liveUrl:h,shareable:y,share:b,openTools:x,people:w,pages:S,follow:v,notes:_,chat:R}){let C=(0,Vg.useSelect)(N=>N(Dg.store).getEntityRecord("root","__unstableBase",void 0),[]),{items:I,open:P,dialog:L}=HX(!o&&!e&&!c),k=(0,GX.decodeEntities)(C?.name??"")||(0,me.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,me.__)("Space Canvas","spacepress-admin"),children:[(0,Ie.jsxs)(Fp,{label:(0,me.__)("Space","spacepress-admin"),className:"studio-space",children:[n,(0,Ie.jsx)(Dt.Dropdown,{popoverProps:TP,renderToggle:({isOpen:N,onToggle:M})=>(0,Ie.jsxs)(ot,{variant:"ghost",type:"button",className:"studio-text",onClick:M,"aria-haspopup":"true","aria-expanded":N,"aria-label":k,children:[(0,Ie.jsx)("span",{children:k}),(0,Ie.jsx)(Dt.Icon,{icon:rr,size:16})]}),renderContent:({onClose:N})=>{let M=O=>()=>{N(),O()};return(0,Ie.jsxs)(PP,{label:k,children:[(0,Ie.jsxs)(Dt.MenuGroup,{label:(0,me.__)("Space Canvas","spacepress-admin"),children:[f&&(0,Ie.jsx)(Dt.MenuItem,{icon:rm,iconPosition:"left",onClick:M(()=>u(!c)),children:c?(0,me.__)("Edit one page","spacepress-admin"):(0,me.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:d5,iconPosition:"left",disabled:!y,onClick:M(b),children:(0,me.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:ir,iconPosition:"left",onClick:M(x),children:(0,me.__)("Editing tools","spacepress-admin")})]}),I.length>0&&(0,Ie.jsx)(Dt.MenuGroup,{label:(0,me.__)("Data","spacepress-admin"),children:I.map(O=>(0,Ie.jsx)(Dt.MenuItem,{onClick:M(()=>P(O)),children:O.label},O.id))}),(0,Ie.jsx)(UX,{close:N})]})}}),(0,Ie.jsx)(ht,{icon:gC,label:(0,me.__)("Pages and sections","spacepress-admin"),pressed:a,"data-studio-outline":!0,disabled:o||e,onClick:()=>d(!a)}),t&&(0,Ie.jsx)(ot,{variant:"ghost",type:"button",className:"studio-text","data-studio-fields":!0,"aria-expanded":e,onClick:()=>t(!e),children:(0,me.__)("Fields","spacepress-admin")})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(Fp,{label:(0,me.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(fa,{label:(0,me.__)("Mode","spacepress-admin"),value:o?"preview":"edit",onChange:N=>{t?.(!1),r(N==="preview")},options:[{value:"edit",label:(0,me.__)("Edit","spacepress-admin"),content:(0,me.__)("Edit","spacepress-admin")},{value:"preview",label:(0,me.__)("Preview","spacepress-admin"),content:(0,me.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(Fp,{label:(0,me.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(ht,{icon:Jq,label:(0,me.__)("Desktop","spacepress-admin"),pressed:!i,onClick:()=>s(!1)}),(0,Ie.jsx)(ht,{icon:WC,label:(0,me.__)("Phone","spacepress-admin"),pressed:i,onClick:()=>s(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),g.supported&&(0,Ie.jsxs)(tfe,{versions:g,liveUrl:h,narrow:m,chat:R,children:[(0,Ie.jsx)(qK,{people:w,pages:S,following:v.following?.user??null,go:v.go,follow:v.follow}),!o&&!e&&(0,Ie.jsx)(pX,{notes:_})]}),L,(0,Ie.jsx)(nfe,{versions:g,homeUrl:C?.home})]})}var Bg,Dt,Dg,Vg,GX,me,Ie,TP,$X,qX,KX=p(()=>{"use strict";to();Bg=l(H(),1),Dt=l(nt(),1),Dg=l(vt(),1),Vg=l(Te(),1),GX=l(xv(),1),me=l(Pe(),1);$e();FX();WX();Cr();xP();D1();hs();Ie=l(E(),1),TP={placement:"bottom-start",offset:6,className:"studio-menu"};$X=e=>(0,me.sprintf)((0,me.__)("Version %d","spacepress-admin"),e);qX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function iu(e,t,n){let[o,...r]=t,i={...e},s=r.length?iu(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function XX(e){let n=Object.values((0,gr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,gr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,gr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,gr.hasBlockSupport)(e,"typography.textAlign"),color:(0,gr.hasBlockSupport)(e,"color")&&(0,gr.hasBlockSupport)(e,"color.text",!0),background:(0,gr.hasBlockSupport)(e,"color")&&(0,gr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,gr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,gr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:IP(e,"spacing.padding","top"),sides:IP(e,"spacing.padding","left"),gap:IP(e,"spacing.margin","bottom")}}function ZX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=MP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function AP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var gr,Hg,IP,NP,Ra,MP,JX=p(()=>{"use strict";gr=l(Si(),1);Hg=(e,t)=>t.reduce((n,o)=>n?.[o],e),IP=(e,t,n)=>{let o=(0,gr.hasBlockSupport)(e,t)&&Hg(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};NP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,Ra={bold:"core/bold",italic:"core/italic",link:"core/link"},MP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Fg(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function eZ(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,ofe)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(rfe))continue;let c=t.getComputedStyle(a);o(Fg(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(u=>u.nodeType===Node.TEXT_NODE&&u.nodeValue?.trim())&&o(Fg(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Fg(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,QX);return s.includes("#ffffff")||s.splice(QX-1,1,"#ffffff"),s}function LP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Al.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Al.jsx)("button",{type:"button",className:"is-none","aria-label":(0,OP.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Al.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Al.jsx)(J1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Al.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,OP.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Al.jsx)(J1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var J1,OP,Al,ofe,rfe,QX,tZ=p(()=>{"use strict";J1=l(nt(),1),OP=l(Pe(),1),Al=l(E(),1),ofe=400,rfe='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',QX=5});function Ol({label:e,children:t}){return(0,be.jsxs)("div",{className:"studio-row",children:[(0,be.jsx)("span",{"aria-hidden":"true",children:e}),(0,be.jsx)("div",{children:t})]})}function jg({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,Rn.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,be.jsx)(Ol,{label:e,children:(0,be.jsxs)("div",{className:"studio-length",children:[(0,be.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,be.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Ve.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function ife({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Jc.useSelect)(g=>{let h=g(Ti.store).getSelectionStart(),y=g(Ti.store).getSelectionEnd();return h.clientId===e&&y.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&y.offset!==void 0?{start:Math.min(h.offset,y.offset),end:Math.max(h.offset,y.offset)}:null},[e,r]),[s,a]=(0,Rn.useState)(null),d=String(n[r]??""),c=AP(d,i);if(!c||!oZ(t,r))return null;let u=t==="core/button",f=u?String(n.url??""):c.active(Ra.link)?.attributes?.url??"",m=g=>{if(u)return o({url:g});let h=AP(d,s);g?o({[r]:h.toggle(Ra.link,{url:g})}):h.active(Ra.link)&&o({[r]:h.toggle(Ra.link)})};return(0,be.jsx)(Ol,{label:(0,Ve.__)("Words","spacepress-admin"),children:(0,be.jsxs)("div",{role:"group","aria-label":(0,Ve.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,be.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(Ra.bold),onClick:()=>o({[r]:c.toggle(Ra.bold)}),children:(0,be.jsx)(Ts.Icon,{icon:wC,size:18})}),(0,be.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(Ra.italic),onClick:()=>o({[r]:c.toggle(Ra.italic)}),children:(0,be.jsx)(Ts.Icon,{icon:vC,size:18})}),(0,be.jsx)(Ts.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,be.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,be.jsx)(Ts.Icon,{icon:Zf,size:17})}),renderContent:({onClose:g})=>(0,be.jsx)(Ti.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function sfe({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=oZ(e,o)&&ZX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,be.jsx)(Ol,{label:(0,Ve.__)("Icon","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)(Ts.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-label":r.current?(0,Ve.__)("Change icon","spacepress-admin"):(0,Ve.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Ve.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,be.jsx)("div",{className:"studio-symbols",children:MP.map(a=>(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-label":(0,Ve.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Ve.__)("Remove","spacepress-admin")})]})})}function afe({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Jc.useDispatch)(Ti.store),a=k=>void s(e,k),d=(0,Rn.useMemo)(()=>XX(t),[t]),[c,u]=(0,Rn.useState)([]);(0,Rn.useEffect)(()=>u(eZ(o)),[o,e]);let[f,m]=(0,Rn.useState)({}),{style:g}=n;(0,Rn.useEffect)(()=>{let k=()=>{let M=o.querySelector(`[data-block="${e}"]`),O=o.ownerDocument.defaultView;if(!M||!O)return;let T=O.getComputedStyle(NP(M,t)),A=O.getComputedStyle(t==="core/image"||t==="core/button"?M:NP(M,t));m({size:T.fontSize,weight:T.fontWeight,align:T.textAlign,color:T.color,background:T.backgroundColor,corners:T.borderTopLeftRadius,vertical:T.paddingTop,sides:T.paddingLeft,gap:A.marginBottom})};k();let N=setTimeout(k,120);return()=>clearTimeout(N)},[o,e,t,n,r]);let h=(...k)=>a({style:k.reduce((N,[M,O])=>iu(N,M,O),g)}),y=k=>Math.max(0,Math.round(parseFloat(k??"")||0)),b=(...k)=>N=>h(...k.map(M=>[M,N+"px"])),x=(k,N)=>{let M=Hg(g,k);return typeof M=="string"&&/^#[\da-f]{6}$/i.test(M)?M.toLowerCase():Fg(N??"")},w=(k,N,M)=>a({[N]:void 0,style:iu(g,["color",k],M)}),S=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",_=Hg(g,["background","backgroundImage"]),R=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,be.jsx)(Ol,{label:(0,Ve.__)("Align","spacepress-admin"),children:(0,be.jsx)(fa,{label:(0,Ve.__)("Align","spacepress-admin"),value:v,onChange:k=>h([["typography","textAlign"],k]),options:[{value:"left",label:(0,Ve.__)("Left","spacepress-admin"),content:(0,be.jsx)(Ts.Icon,{icon:ER,size:18})},{value:"center",label:(0,Ve.__)("Center","spacepress-admin"),content:(0,be.jsx)(Ts.Icon,{icon:RR,size:18})},{value:"right",label:(0,Ve.__)("Right","spacepress-admin"),content:(0,be.jsx)(Ts.Icon,{icon:PR,size:18})}]})}),I=d.color&&(0,be.jsx)(Ol,{label:(0,Ve.__)("Color","spacepress-admin"),children:(0,be.jsx)(LP,{label:(0,Ve.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:c,onChange:k=>w("text","textColor",k)})}),{text:P}=d,L=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,be.jsxs)(be.Fragment,{children:[P&&(0,be.jsxs)("div",{className:"studio-group",children:[d.size&&(0,be.jsx)(jg,{label:(0,Ve.__)("Size","spacepress-admin"),min:10,max:120,value:y(f.size),onChange:k=>a({fontSize:void 0,style:iu(g,["typography","fontSize"],k+"px")})}),d.weight&&(0,be.jsx)(Ol,{label:(0,Ve.__)("Weight","spacepress-admin"),children:(0,be.jsx)(fa,{label:(0,Ve.__)("Weight","spacepress-admin"),value:S,onChange:k=>h([["typography","fontWeight"],k]),options:[{value:"400",label:(0,Ve.__)("Regular","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Ve.__)("Medium","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Ve.__)("Bold weight","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,be.jsx)(ife,{clientId:e,name:t,attributes:n,update:a}),I,(0,be.jsx)(sfe,{name:t,attributes:n,update:a})]}),L&&(0,be.jsxs)("div",{className:"studio-group",children:[d.background&&(0,be.jsx)(Ol,{label:(0,Ve.__)("Background","spacepress-admin"),children:(0,be.jsx)(LP,{none:!0,label:(0,Ve.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:c,onChange:k=>w("background","backgroundColor",k)})}),d.picture&&(0,be.jsx)(Ol,{label:(0,Ve.__)("Picture","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:i,children:_?.url?(0,Ve.__)("Replace","spacepress-admin"):(0,Ve.__)("Add","spacepress-admin")}),_?.url&&(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Ve.__)("Remove","spacepress-admin")})]})}),!P&&I,!P&&C,d.corners&&(0,be.jsx)(jg,{label:(0,Ve.__)("Corners","spacepress-admin"),max:60,value:y(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,be.jsx)(jg,{label:(0,Ve.__)("Top, bottom","spacepress-admin"),max:160,value:y(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,be.jsx)(jg,{label:(0,Ve.__)("Sides","spacepress-admin"),max:160,value:y(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(jg,{label:(0,Ve.__)("Gap below","spacepress-admin"),max:200,value:y(f.gap),onChange:b(["spacing","margin","bottom"])})}),R&&(P||L||d.gap)&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(ot,{variant:"ghost",type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Ve.__)("Reset Style","spacepress-admin")})})]})}function rZ({body:e,index:t,height:n,locked:o,field:r,narrow:i,closeFields:s}){let{selectBlock:a,clearSelectedBlock:d,moveBlocksUp:c,moveBlocksDown:u,duplicateBlocks:f,removeBlock:m,updateBlockAttributes:g}=(0,Jc.useDispatch)(Ti.store),h=(0,Jc.useSelect)(A=>{let F=A(Ti.store),D=F.getSelectedBlockClientId(),V=D&&F.getBlock(D);if(!V)return null;let B=F.getBlockRootClientId(D),$=F.getBlockOrder(B??""),U=$.indexOf(D),q=F.getBlockEditingMode(D)==="default";return{clientId:D,block:V,free:q,up:q&&U>0&&F.canMoveBlock(D),down:q&&U<$.length-1&&F.canMoveBlock(D),remove:q&&F.canRemoveBlock(D),duplicate:q&&(0,Q1.hasBlockSupport)(V.name,"multiple",!0)&&F.canInsertBlockType(V.name,B??void 0)}},[]),y=h?.clientId,b=(0,Jc.useSelect)(A=>{let F=A(Ti.store);return y?F.getBlockParents(y).map(D=>D+"|"+F.getBlockName(D)).join(" "):""},[y]),[x,w]=(0,Rn.useState)(!1),[S,v]=(0,Rn.useState)(!i),{data:_,setWhole:R}=cn(),C=(0,Rn.useRef)(null);if((0,Rn.useEffect)(()=>{_&&C.current?.focus({preventScroll:!0})},[_]),(0,Rn.useEffect)(()=>{let A=C.current;if(!A||!_||x)return;let F=D=>{D.key!=="Escape"||D.defaultPrevented||D.isComposing||D.target instanceof HTMLInputElement&&D.target.type==="search"&&D.target.value||(D.stopPropagation(),s())};return A.addEventListener("keydown",F),()=>A.removeEventListener("keydown",F)},[_,x,s]),(0,Rn.useEffect)(()=>()=>R(null),[y,R]),(0,Rn.useEffect)(()=>w(!1),[y]),(0,Rn.useEffect)(()=>{r&&v(!0)},[r]),!h)return null;let{block:I}=h,{name:P}=I,L=I.attributes,k=b.split(" ").filter(Boolean).map(A=>A.split("|")),N=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,P),M=({id:A,url:F,alt:D})=>{g(I.clientId,P==="core/image"?{id:A,url:F,alt:Xv(I.clientId,{url:L.url,alt:ei(L.alt)},{url:F,alt:D})}:{style:iu(L.style,["background","backgroundImage"],{id:A,url:F,source:"file"})})},O=A=>void g(I.clientId,{alt:A}),T=P==="core/image"?L.url:Hg(L.style,["background","backgroundImage"])?.url;return(0,be.jsx)("aside",{ref:C,className:"studio-panel studio-inspector","data-field":!!r||void 0,"data-open":_||S||void 0,"aria-label":_?(0,Ve.__)("Page fields","spacepress-admin"):(0,Ve.__)("Selected block","spacepress-admin"),tabIndex:_?-1:void 0,children:x?(0,be.jsx)(Zv,{value:T,of:P==="core/image"?{at:I.clientId,alt:ei(L.alt),describe:O}:void 0,choose:M,back:()=>w(!1)}):(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"studio-trail",children:[(0,be.jsx)("nav",{"aria-label":(0,Ve.__)("Where the block is","spacepress-admin"),children:(0,be.jsx)("ol",{children:[..._?[]:[(0,be.jsx)("button",{type:"button",onClick:()=>void d(),children:(0,Ve.__)("Content","spacepress-admin")},"page")],...(_?[]:k).map(([A,F])=>(0,be.jsx)("button",{type:"button",onClick:()=>void a(A,null),children:vs(F,A===k[0][0])},A)),...r?[(0,be.jsx)("button",{type:"button",onClick:()=>R("all"),children:vs(P,!k.length)},"block"),...r.section?[(0,be.jsx)("button",{type:"button",title:r.section,onClick:()=>R("section"),children:r.section},"section")]:[],r.label]:[vs(P,!k.length)]].slice(-3).map((A,F,D)=>(0,be.jsx)("li",{"aria-current":F===D.length-1?"true":void 0,children:A},F))})}),(_||r)&&(0,be.jsx)(ot,{variant:"ghost",type:"button",className:"studio-text studio-done",onClick:_?s:()=>void d(),children:(0,Ve.__)("Done","spacepress-admin")}),i&&!_&&!r&&(0,be.jsx)(ht,{icon:rr,className:"studio-sheet-toggle",label:S?(0,Ve.__)("Hide settings","spacepress-admin"):(0,Ve.__)("Show settings","spacepress-admin"),"aria-expanded":S,onClick:()=>v(!S)})]}),!_&&!r&&!o&&(i||h.up||h.down||h.remove||h.duplicate)&&(0,be.jsxs)("div",{role:"group","aria-label":(0,Ve.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,be.jsx)(A1,{body:e,index:t,docked:!0}),(0,be.jsx)(ht,{icon:jr,label:(0,Ve.__)("Move up","spacepress-admin"),disabled:!h.up,onClick:()=>void c([I.clientId],nZ(k))}),(0,be.jsx)(ht,{icon:Qi,label:(0,Ve.__)("Move down","spacepress-admin"),disabled:!h.down,onClick:()=>void u([I.clientId],nZ(k))}),(0,be.jsx)(ht,{icon:Zs,label:(0,Ve.__)("Duplicate","spacepress-admin"),disabled:!h.duplicate,onClick:()=>void f([I.clientId])}),(0,be.jsx)(ht,{icon:wc,label:(0,Ve.__)("Remove","spacepress-admin"),disabled:!h.remove,onClick:()=>void m(I.clientId)})]}),(0,be.jsxs)("div",{className:"studio-settings",children:[P==="core/image"&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(sg,{at:I.clientId,url:L.url,alt:L.alt,replace:()=>w(!0),remove:()=>void g(I.clientId,{id:void 0,url:void 0,alt:""}),describe:O})}),N&&(0,be.jsx)("div",{className:"studio-group studio-fields",children:(0,be.jsx)(Ti.InspectorControls.Slot,{})}),!_&&h.free&&!o&&!r&&(0,be.jsx)(afe,{clientId:I.clientId,name:P,attributes:L,body:e,height:n,choosePicture:()=>w(!0)},I.clientId)]})]})})}var Rn,Ti,Q1,Ts,Jc,Ve,be,oZ,nZ,iZ=p(()=>{"use strict";to();Rn=l(H(),1),Ti=l(tn(),1),Q1=l(Si(),1),Ts=l(nt(),1),Jc=l(Te(),1),Ve=l(Pe(),1);$e();JX();pP();tZ();Xr();_g();DT();hs();be=l(E(),1);oZ=(e,t)=>(0,Q1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";nZ=e=>e.at(-1)?.[0]??""});function aZ({versions:e}){let t=(0,au.useSelect)(c=>c(su.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},u,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,au.useDispatch)(su.store),o=(0,au.useRegistry)();(0,sZ.useLayoutEffect)(()=>{let c=()=>{for(let{id:u}of o.select(su.store).getNotices())u.startsWith("collab-")&&o.dispatch(su.store).removeNotice(u)};return c(),o.subscribe(c,su.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,So.jsxs)("div",{className:"studio-notices",children:[d&&(0,So.jsx)("div",{role:"status","data-status":"warning",children:(0,So.jsx)("p",{children:i==="access"?(0,Ps.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,Ps.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,So.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,So.jsx)("p",{children:(0,Ps.sprintf)((0,Ps.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,So.jsx)("a",{className:"studio-action",href:Oc().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,Ps.__)("Compare","spacepress-admin")}),(0,So.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,Ps.__)("Keep mine","spacepress-admin")}),(0,So.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,Ps.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:u,content:f,actions:m,isDismissible:g})=>(0,So.jsxs)("div",{role:u==="error"?"alert":"status","data-status":u,children:[(0,So.jsx)("p",{children:f}),m?.map(({label:h,url:y,onClick:b})=>y?(0,So.jsx)("a",{className:"studio-action",href:y,children:h},h):(0,So.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,So.jsx)(ht,{icon:Ks,label:(0,Ps.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var sZ,au,Ps,su,So,lZ=p(()=>{"use strict";to();sZ=l(H(),1),au=l(Te(),1),Ps=l(Pe(),1);$e();su=l(xo(),1);Tp();hs();So=l(E(),1)});function lfe(e,t){let n=(0,Ug.useSelect)(o=>o(e0.store).getBlocks(),[]);return(0,zg.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>cZ(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > :is(.sp-inline-block, .sp-react-island-block):only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ll.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?MK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>oP(s,r))).map(s=>({...s,at:()=>cZ(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ll.__)("Footer","spacepress-admin"))]},[e,n,t])}function pZ({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:u,unsaved:f,opening:m,more:g,loading:h,loadMore:y}=t,{selectBlock:b,clearSelectedBlock:x}=(0,Ug.useDispatch)(e0.store),w=(0,Ug.useSelect)(O=>{let T=O(e0.store),A=T.getSelectedBlockClientId();return A?[A,...T.getBlockParents(A)].join(" "):""},[]).split(" "),[S,v]=(0,zg.useState)(""),_=lfe(o,r),{setWhole:R}=cn(),[C,I]=(0,zg.useState)(""),P=C.trim().toLocaleLowerCase(),L=O=>O.toLocaleLowerCase().includes(P),k=O=>L(O.title)||L(O.path??""),N=_.filter(O=>L(O.name)),M=c.map((O,T)=>({page:O,index:T})).filter(({page:O})=>k(O)||O.key===u&&N.length>0);return(0,Dn.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:O=>{O.key==="Escape"&&(O.stopPropagation(),a())},"aria-label":(0,Ll.__)("Pages and sections","spacepress-admin"),children:[(c.length+_.length>6||C||g)&&(0,Dn.jsx)("div",{className:"studio-find",children:(0,Dn.jsx)("input",{type:"search","aria-label":(0,Ll.__)("Find pages and sections","spacepress-admin"),placeholder:(0,Ll.__)("Find a page or section","spacepress-admin"),value:C,onChange:O=>I(O.target.value)})}),!M.length&&!h&&P&&(0,Dn.jsx)("p",{role:"status",children:(0,Ll.__)("No matches in these pages.","spacepress-admin")}),(0,Dn.jsx)("ul",{children:M.map(({page:O,index:T})=>(0,Dn.jsxs)("li",{children:[(0,Dn.jsxs)("button",{type:"button","aria-current":O.key===u?"page":void 0,"aria-busy":m===O.key,onClick:()=>i(O,T),children:[(0,Dn.jsx)(dZ.Icon,{icon:O.path!==null&&O.path===n?ns:sl,size:16}),(0,Dn.jsxs)("span",{children:[O.title,O.path&&O.path!=="/"&&(0,Dn.jsx)("small",{"aria-hidden":"true",children:O.path})]}),(0,Dn.jsx)(L1,{people:e,page:O.key}),f.has(O.key)&&(0,Dn.jsx)(B1,{})]}),O.key===u&&_.length>0&&(0,Dn.jsx)("ul",{children:(k(O)?_:N).map(A=>(0,Dn.jsx)("li",{children:(0,Dn.jsx)("button",{type:"button","aria-current":(A.clientId?w.includes(A.clientId):A.key===S)?"true":void 0,onClick:()=>{R("all"),v(A.key),A.clientId?b(A.clientId,null):x(),s(A.at())},children:A.name})},A.key))})]},O.path??O.key))}),g&&(0,Dn.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",disabled:h,onClick:y,children:(0,Ll.__)("Show more pages","spacepress-admin")})]})}var zg,dZ,e0,Ug,Ll,Dn,cZ,uZ=p(()=>{"use strict";to();zg=l(H(),1),dZ=l(nt(),1),e0=l(tn(),1),Ug=l(Te(),1),Ll=l(Pe(),1);$e();D1();Xr();_g();H1();Dn=l(E(),1),cZ=e=>e?.getBoundingClientRect().top??0});function fZ(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Qc(e,t){let n=fZ(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??DP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function lu(e,t){let n=fZ(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,DP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??DP(e))-r)}var DP,t0=p(()=>{"use strict";DP=e=>e.documentElement.scrollHeight});function mZ({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,jo.useState)(t),[c,u]=(0,jo.useState)(""),f=(0,jo.useRef)(i);f.current=i;let m=(0,jo.useRef)(null),g=(0,jo.useRef)(n);(0,jo.useEffect)(()=>{s.current=()=>{let S=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:S?.defaultView&&S.readyState==="complete"?Qc(S,S.defaultView.scrollY):null}}},[s,a]),(0,jo.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(S,v){let _=S.getAttribute("href"),R=new URL(v.link,window.location.origin);if(!_||!URL.canParse(_,R))return;let C=new URL(_,R),I=C.origin===window.location.origin?await e.find(C.pathname):void 0;I?(u(""),g.current=null,d(I)):u((0,Wg.sprintf)((0,Wg.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function y(S){S.key==="Escape"&&!S.defaultPrevented&&f.current()}(0,jo.useEffect)(()=>(document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)),[]);let b=(0,jo.useRef)(a);b.current=a;let x=(0,jo.useRef)(new WeakSet);function w(S){!S||x.current.has(S)||(x.current.add(S),S.addEventListener("click",v=>{let _=v.target.closest("a[href], area[href]");!_||_.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(_,b.current))},!0),S.addEventListener("auxclick",v=>v.preventDefault(),!0),S.addEventListener("keydown",y))}return(0,jo.useEffect)(()=>{let S=requestAnimationFrame(function v(){let _=m.current?.querySelector("iframe")?.contentDocument;w(_),(!_||_.URL==="about:blank"||_.readyState!=="complete")&&(S=requestAnimationFrame(v))});return()=>cancelAnimationFrame(S)},[a]),(0,$g.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Wg.__)("Preview","spacepress-admin"),children:[(0,$g.jsx)(V1,{page:a,copy:r(a),onLoad:({contentDocument:S})=>{w(S),S&&g.current&&S.defaultView?.scrollTo(0,lu(S,g.current))}},a.key),(0,$g.jsx)("p",{role:"status",hidden:!c,children:c})]})}var jo,Wg,$g,gZ=p(()=>{"use strict";jo=l(H(),1),Wg=l(Pe(),1);H1();t0();$g=l(E(),1)});import{ReviewItems as cfe,useReview as dfe}from"@spacepress-admin/admin-toolkit";function hZ({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:u}=dfe(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],y=r?(0,zt.sprintf)((0,zt.__)("Publish %s?","spacepress-admin"),r.title):(0,zt.__)("Review & publish","spacepress-admin");return(0,Cn.jsxs)(hr.Modal,{title:y,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,Cn.jsx)(hr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,zt.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,Cn.jsx)(hr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,zt.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,zt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,Cn.jsx)(hr.Notice,{status:"warning",isDismissible:!1,children:(0,zt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,Cn.jsx)("p",{children:f.state==="published"?(0,zt.__)("This version is already published.","spacepress-admin"):(0,zt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,Cn.jsx)(hr.Spinner,{}),r&&(m||a)&&(0,Cn.jsxs)(Cn.Fragment,{children:[(0,Cn.jsx)("p",{className:"studio-publish__lead",children:(0,zt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,Cn.jsx)("p",{className:"studio-publish__lead",children:(0,zt.sprintf)((0,zt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,Cn.jsx)(hr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,zt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,zt.sprintf)((0,zt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,zt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,Cn.jsxs)(hr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,zt.sprintf)((0,zt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,zt.__)("Visitors never see notes.","spacepress-admin")]}),(0,Cn.jsx)(cfe,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,Cn.jsxs)("footer",{children:[(0,Cn.jsx)(hr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,zt.__)("Keep editing","spacepress-admin")}),m&&(0,Cn.jsx)(hr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void u("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,zt.__)("Publishing","spacepress-admin"):(0,zt.__)("Publish","spacepress-admin")})]})]})}var hr,zt,Cn,bZ=p(()=>{"use strict";hr=l(nt(),1),zt=l(Pe(),1),Cn=l(E(),1)});function mfe(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function xZ(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function gfe(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(Pi.store).getEditedEntityRecord("postType",t,n);if(i&&_Z({...i,content:Kc(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function yZ(e,{records:t,build:n},o){let r=e.resolveSelect(Pi.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),u=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(u&&_Z(u,a.data))continue;if(En(a.name)){await gfe(e,a)||s.push(a);continue}(!!u&&a.build===void 0&&n===o.build&&a.version===o.versionOf(jP(a))&&a.base===(d?u._rev:u.sp_base)&&!e.select(Pi.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function hfe(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,zP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([u,f])=>u.startsWith("_")||/^(style|className|url|id)$/.test(u)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function SZ({ready:e,build:t,draft:n,collect:o}){let r=(0,cu.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,cu.useDispatch)(vZ.store),c=(0,cu.useSelect)(h=>{let y=h(Pi.store).getCurrentUser()?.id,b=h(Pi.store).getEntityRecord("root","__unstableBase",void 0)?.home;return y&&b?[ffe,y,new URL(b).pathname].join("-"):null},[]),u=(0,Dl.useRef)({build:t,draft:n,collect:o});u.current={build:t,draft:n,collect:o};let f=(0,Dl.useCallback)(h=>{let{draft:y}=u.current;return y?.items.some(b=>Un(w1[b.rest],b.id)===h)?y.id:null},[]),m=(0,Dl.useCallback)(()=>{if(!c)return;if(HP)return xZ(c,null);let h=r.select(Pi.store),y=u.current.collect().flatMap(({name:S,id:v,data:_})=>{if(!Number(v))return[];let R=Un(S,v),C=S==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,I=h.getEditedEntityRecord("postType",S,v);return[{name:S,id:Number(v),title:String(FP(I&&I.title)||(0,zo.__)("(no title)","spacepress-admin")),version:f(R),data:_,base:(S==="sp_tsx_text"?C?.rev:xi.get(R)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(y.map(jP)),x=Gg.get(c),w=(x?.records??[]).filter(S=>!b.has(jP(S))).map(S=>x.build===u.current.build?S:{...S,build:x.build});xZ(c,{at:y.length||!x?Date.now():x.at,build:u.current.build,records:[...y,...w]})},[c,r,f]),g=(0,Dl.useCallback)(async h=>{if(!c)return;let y=R=>R.length?Gg.set(c,{...h,records:R}):Gg.delete(c),{fresh:b,old:x}=await yZ(r,h,{build:u.current.build,versionOf:f});if(!b.length&&!x.length){y([]),d(BP),m();return}y([...b,...x]);let w=R=>{y(R),d(BP),d(pfe),m(),R.length&&g({...h,records:R})},S=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let R=await yZ(r,h,{build:u.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(Pi.store),I=[...R.old],P=!0;for(let k of R.fresh){let N=P?{}:{isCached:!0};if(k.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(k.id,k.page,k.base,k.data,N)){I.push(k);continue}}else{let M=r.select(Pi.store).getRawEntityRecord("postType",k.name,k.id),{content:O,...T}=k.data,A=typeof O=="string"?Yc(O,M?._rev):void 0;await C("postType",k.name,k.id,{...T,...A!==void 0&&{content:A,blocks:(0,zP.parse)(A)}},N)}P=!1}w(I);let L=R.fresh.filter(k=>!I.includes(k));L.length&&s((0,zo.sprintf)((0,zo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),VP(L)),{type:"snackbar",id:"studio-recovered"})},_=()=>navigator.clipboard.writeText(hfe(x)).then(()=>void s((0,zo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,zo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,zo.sprintf)((0,zo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),VP(b),S),x.length>0&&(0,zo.sprintf)((0,zo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),VP(x),S)].filter(Boolean).join(" "),{id:BP,isDismissible:!1,actions:[...b.length?[{label:(0,zo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,zo.__)("Copy text","spacepress-admin"),onClick:()=>void _()}]:[],{label:(0,zo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:R}of[...b,...x])window.sessionStorage.removeItem(ufe(R));w([])}}]})},[c,r,f,m,d,s,a,i]);(0,Dl.useEffect)(()=>{if(!e||!c)return;HP=!1;let h=Gg.get(c)??(r.select(Pi.store).__experimentalGetDirtyEntityRecords().length?null:mfe(c));h&&(Gg.set(c,h),g(h));let y=0,b=()=>{y||=window.setTimeout(()=>{y=0,m()},400)},x=()=>{clearTimeout(y),y=0,m()},w=r.subscribe(b,Pi.store);return window.addEventListener("pagehide",x),()=>{w(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Dl,zP,Pi,cu,wZ,zo,vZ,BP,pfe,ufe,ffe,Gg,HP,FP,jP,VP,_Z,kZ=p(()=>{"use strict";Dl=l(H(),1),zP=l(Si(),1),Pi=l(vt(),1),cu=l(Te(),1),wZ=l(Ma(),1),zo=l(Pe(),1),vZ=l(xo(),1);yi();Cr();mg();_1();BP="studio-recovery",pfe="wpEditorAutosaveRestore",ufe=e=>"wp-autosave-block-editor-post-"+e,ffe="wp-autosave-spacepress-pages",Gg=new Map,HP=!1;(0,wZ.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{HP=!0});FP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,jP=({name:e,id:t})=>Un(e,t),VP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),_Z=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?JT(FP(e.content),o):JSON.stringify(FP(e[n]))===JSON.stringify(o))});function RZ({on:e,live:t,page:n,stage:o,body:r}){let i=(0,qg.useRef)(null);(0,qg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let u=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!u||c.button!==0||c.target.closest("button"))return;let f=u.getBoundingClientRect(),m=f.width/(u.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let u=i.current;if(!u||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!xfe.includes(c.key))||(u.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,qg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+bfe,u=a.getSelection(),f=()=>{let b=u?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let w=a.caretPositionFromPoint?.(s.x,s.y);w&&u?.collapse(w.offsetNode,w.offset)},y=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let w=(u?.anchorNode instanceof d.Element?u.anchorNode:u?.anchorNode?.parentElement)?.closest("[contenteditable]");w&&u?.selectAllChildren(w)}else if(x==="End"||x==="Home")u?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let w=x;for(;s.keys[0]?.length===1;)w+=s.keys.shift();a.execCommand("insertText",!1,w)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}y=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(y)},[t,n,r])}var qg,bfe,xfe,CZ=p(()=>{"use strict";qg=l(H(),1),bfe=2e3,xfe=["End","Home","Backspace"]});function kfe({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?wfe:0,s=o?12:yfe,a=e*t+(e-1)*o0;return{inset:i,edge:s,overview:Math.min(.5,Math.max(o?136/t:0,n0((r.width-i-s*2)/a))),focus:n0(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Yg,Math.min(1,(r.width-i-s-(o?s:MZ))/t))}}function AZ(e,t,n){let[o,r]=(0,hn.useState)(null),[i,s]=(0,hn.useState)({width:0,height:0}),[a,d]=(0,hn.useState)(null),c=(0,PZ.useReducedMotion)(),{width:u,all:f}=e,{inset:m,edge:g,overview:h,focus:y,single:b}=kfe(e,i),x=(0,hn.useRef)(u),w=x.current!==u,S=(w?null:a)??(f?h:b);(0,hn.useLayoutEffect)(()=>{w&&(x.current=u,d(null))},[w,u]);let v=f?0:i.width-m-g-(e.aside&&!e.narrow?MZ:g),_=(0,hn.useCallback)(T=>m+g+Math.max(0,(v-u*T)/2),[m,g,v,u]),R=_(S),C=(0,hn.useRef)({zoom:0,start:0}),I=(0,hn.useRef)(null),P=(0,hn.useRef)(0),[L,k]=(0,hn.useState)(0);(0,hn.useEffect)(()=>{if(!o)return;let T=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return T.observe(o),()=>T.disconnect()},[o]);let N=(0,hn.useCallback)((T,A)=>{C.current={zoom:T,start:A},o?.style.setProperty("--z",String(T)),o?.style.setProperty("--x",A+"px")},[o]);(0,hn.useLayoutEffect)(()=>{if(!o||!i.width)return;let T={...C.current,left:o.scrollLeft,top:o.scrollTop},A=I.current;cancelAnimationFrame(P.current);let F=T.zoom===0;if(!F&&!A&&T.zoom===S&&T.start===R)return;let D=($,U,q)=>{if(A&&"page"in A){let z=A.page*(u+o0)*S,W=A.at===void 0?0:Math.max(0,A.top?A.at*S+Ii-TZ:A.at*S-(i.height-Ii)/3);o.scrollTo(T.left+(z-T.left)*$,T.top+(W-T.top)*$)}else{let{x:z,y:W}=A?A.point:{x:R,y:Ii};o.scrollTo((T.left+z-T.start)/T.zoom*U+q-z,(T.top+W-Ii)/T.zoom*U+Ii-W)}};if(F||c||w||A?.now){N(S,R),(!F||A)&&D(1,S,R),w&&!f&&(o.scrollLeft=0),I.current=null;return}let V=performance.now(),B=$=>{let U=Math.min(1,Math.max(0,($-V)/Sfe)),q=1-(1-U)**3,z=T.zoom*(S/T.zoom)**q,W=T.start+(R-T.start)*q;N(z,W),D(q,z,W),U<1?P.current=requestAnimationFrame(B):I.current=null};return P.current=requestAnimationFrame(B),()=>cancelAnimationFrame(P.current)},[o,i.width,i.height,S,R,u,c,N,L,w,f]);let M=(0,hn.useCallback)((T,A)=>{I.current=A,d(T),k(F=>F+1)},[]),O={x:i.width/2,y:i.height/2};return(0,hn.useEffect)(()=>{if(!t||!o)return;let T=n?.ownerDocument.documentElement,A=n?.ownerDocument.defaultView?.frameElement,F=new AbortController,{signal:D}=F,V=()=>{I.current&&(cancelAnimationFrame(P.current),I.current=null,d(C.current.zoom))},B=(te,ye,ke)=>{let le=o.getBoundingClientRect(),_e=te===T?A?.getBoundingClientRect():null,ie=_e?C.current.zoom:1;return{x:(_e?.left??0)+ye*ie-le.left,y:(_e?.top??0)+ke*ie-le.top}},$=te=>{if(!te.ctrlKey&&!te.metaKey)return V();te.preventDefault(),M(n0(C.current.zoom*Math.exp(-te.deltaY/240)),{point:B(te.currentTarget,te.clientX,te.clientY),now:!0})},U,q=0,z,W=()=>{q=0,z?.(),z=void 0},X=te=>{if(V(),te.touches.length!==2||!C.current.zoom)return;let[ye,ke]=te.touches,le=Math.hypot(ye.screenX-ke.screenX,ye.screenY-ke.screenY);if(!le)return;te.preventDefault();let{zoom:_e,start:ie}=C.current,ue=B(te.currentTarget,(ye.clientX+ke.clientX)/2,(ye.clientY+ke.clientY)/2),de=(o.scrollLeft+ue.x-ie)/_e,Y=(o.scrollTop+ue.y-Ii)/_e;U=(fe,Z)=>{let we=n0(_e*Math.hypot(fe.screenX-Z.screenX,fe.screenY-Z.screenY)/le),J=(fe.screenX+Z.screenX-ye.screenX-ke.screenX)/2,pe=(fe.screenY+Z.screenY-ye.screenY-ke.screenY)/2,Ae=_(we);N(we,Ae),o.scrollTo(de*we+Ae-ue.x-J,Y*we+Ii-ue.y-pe)}},ee=te=>{if(!U||te.touches.length!==2)return;let[ye,ke]=te.touches;z=()=>U?.(ye,ke),q||=requestAnimationFrame(W)},he=()=>{U&&(cancelAnimationFrame(q),W(),U=void 0,d(C.current.zoom))};for(let te of[o,T])te?.addEventListener("wheel",$,{passive:!1,signal:D}),te?.addEventListener("touchstart",X,{passive:!1,signal:D}),te?.addEventListener("touchmove",ee,{passive:!0,signal:D}),te?.addEventListener("touchend",he,{signal:D}),te?.addEventListener("touchcancel",he,{signal:D});return()=>{F.abort(),cancelAnimationFrame(q)}},[o,t,n,M,N,_]),{setStage:r,stage:o,room:i,zoom:S,narrow:e.narrow,tail:f&&S>=Yg?Math.max(g,i.width-R-u*S):g,editable:S>=Yg,inFit:a===null,fit:()=>M(null,f?{page:0}:{point:{x:R,y:Ii}}),at:()=>Math.max(0,((o?.scrollTop??0)+TZ-Ii)/(C.current.zoom||1)),step(T,A=O){let F=T>0?EZ.find(D=>D>S+.01):EZ.findLast(D=>D<S-.01);F&&M(F,{point:A})},show(T,A,F=!1){M(S>=Yg?a:f?Math.max(Yg,y):null,{page:f?T:0,at:A,top:F})},land:(T,A)=>M(a,{page:f?T:0,at:A,top:!0,now:!0}),reset:()=>M(null,{page:0,now:!0})}}var hn,PZ,IZ,NZ,o0,Ii,yfe,wfe,MZ,Yg,vfe,_fe,EZ,Sfe,TZ,n0,OZ=p(()=>{"use strict";hn=l(H(),1),PZ=l(or(),1),IZ=994,NZ=390,o0=94,Ii=87,yfe=19,wfe=199,MZ=247,Yg=.4,vfe=.1,_fe=2,EZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Sfe=280,TZ=52,n0=e=>Math.min(_fe,Math.max(vfe,e))});import{unlock as Rfe}from"@spacepress-admin/admin-toolkit";function VZ(e,t){let n=Rfe(e.select(WP.store)).getUndoManager();if(!DZ.has(n)){DZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:u})=>{if(typeof u=="string")return!0;let f=`${u.name}/${u.recordId}`;return u.kind!==LZ?!UP.get(f):(UP.set(f,(UP.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(WP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:LZ,name:o,recordId:r},changes:{text:{from:BZ,to:++BZ}}}])}var WP,LZ,DZ,UP,BZ,HZ=p(()=>{"use strict";WP=l(vt(),1),LZ="spacepress/theirs",DZ=new WeakSet,UP=new Map,BZ=0});import{errorMessage as Cfe}from"@spacepress-admin/admin-toolkit";function UZ(e,{page:t,access:n,others:o}){let r=(0,ed.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,ed.useDispatch)(zZ.store),[u,f]=(0,ct.useState)(null),[m,g]=(0,ct.useState)(!0),[h,y]=(0,ct.useState)(null),[b,x]=(0,ct.useState)(null),w=(0,ct.useRef)(!1),S=(0,ed.useSelect)(Y=>Y(Uo.store).__experimentalGetDirtyEntityRecords(),[]),v=S.filter(({kind:Y,name:fe,key:Z})=>Y==="postType"&&Z!==void 0&&Object.hasOwn(Xp,fe)),_=S.length-v.length,R=e&&vu(),{postType:C,postId:I}=t,P=(0,ct.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let fe=Y(Uo.store),we=(R?[{name:C,id:I},...fe.__experimentalGetDirtyEntityRecords().flatMap(({kind:J,name:pe,key:Ae})=>J==="postType"&&Ae!==void 0?[{name:pe,id:Ae}]:[]),...pg().map(J=>({name:cr(J),id:J.id}))]:[]).filter(({name:J})=>En(J)).map(({name:J,id:pe})=>gP(fe,J,pe));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":Y(jZ.store).isPostSavingLocked()?"locked":null},[e,n,R,C,I]),L=(0,ed.useSelect)(P,[P]),[k,N]=(0,ct.useState)(!1);(0,ct.useEffect)(()=>{if(L!=="locked")return N(!1);let Y=setTimeout(()=>N(!0),4e3);return()=>clearTimeout(Y)},[L]);let M=L==="locked"&&R&&!k?"syncing":L,O=(0,ct.useRef)({holdOf:P,company:!1,found:u});O.current.holdOf=P,O.current.found=u,O.current.company||=o;let T=(0,ct.useCallback)(()=>{let Y=O.current.holdOf(r.select);if(Y==="access")throw new Error((0,wt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,wt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,wt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),A=(0,ct.useRef)(!1),F=(0,ct.useRef)(new Set),D=(0,ct.useCallback)(async()=>{let Y=await(0,oi.default)({path:Ca+"/versions"});return A.current&&(Y.draft?v1(r,Y.draft.items):ug(),f(Y)),Y},[r]);(0,ct.useEffect)(()=>{if(!e)return;let Y=!0;return A.current=!0,D().then(({draft:fe})=>{let Z=Y&&r0(fe);!fe||!Z||d((0,wt.sprintf)((0,wt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Z,fe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(Efe))}),()=>{Y=!1,A.current=!1,ug(r)}},[e,D,r,d]);let V=(0,ct.useCallback)(()=>{let Y=r.select(Uo.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:fe,name:Z,key:we})=>{if(fe!=="postType"||we===void 0||!Object.hasOwn(Xp,Z))return[];let J=Y.getEntityRecordNonTransientEdits("postType",Z,we);if(!Object.keys(J).length)return[];let pe="content"in J?{...J,content:Kc(r,Z,we,J.content,En(Z))}:J;return[{name:Z,id:we,edits:J,data:pe}]})},[r]),B=(0,ct.useCallback)(()=>{for(let{kind:Y,name:fe,key:Z}of r.select(Uo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Z!==void 0&&Object.hasOwn(Xp,fe)&&En(fe)&&k1(r,fe,Z)},[r]);(0,ct.useEffect)(()=>{if(!R||!u)return;let Y=0,fe=()=>{Y||=window.setTimeout(()=>{Y=0,w.current||B()},250)};fe();let Z=r.subscribe(fe,Uo.store);return()=>{Z(),clearTimeout(Y)}},[R,u,r,B]);let[$,U]=(0,ct.useState)(null),q=(0,ct.useCallback)(async(Y,fe=null)=>{let Z=r.select(Uo.store),we=O.current.found?.draft??null,J=new Map(pg().map(se=>[Un(cr(se),se.id),se])),pe=new Map((Y.draft?.items??[]).map(se=>[Un(cr(se),se.id),se])),Ae=Array.from(pe).filter(([se,ne])=>!En(cr(ne))&&i0(ne)!==i0(J.get(se))&&Z.hasEditsForEntityRecord("postType",cr(ne),ne.id));if(Ae.length&&!fe){let se=Y.versions.find(({id:ne})=>ne===Y.draft.id);return U({version:se,next:Y,pages:Ae.map(([,{title:ne}])=>`\u201C${ne}\u201D`).join(", ")}),!1}let Ue=Array.from(J).filter(([se,ne])=>pe.get(se)?.base!==ne.base&&Z.hasEntityRecord("postType",cr(ne),ne.id)),G=await Promise.all(Ue.map(async([,se])=>({item:se,row:await rK(se)})));if(!A.current)return!1;let re=we!==null&&Y.versions.find(({id:se})=>se===we.id)?.state==="published";return r.batch(()=>{ug();for(let{item:se,row:ne}of G){let ge=cr(se),Ze=Z.getEntityRecord("postType",ge,se.id);re&&typeof Ze?._rev=="string"&&typeof ne._rev=="string"&&(ge==="sp_tsx_page"?window.spPageCopies?.became(Ze._rev,ne._rev):window.spComponentText?.became?.(se.id,ne._rev)),r.dispatch(Uo.store).receiveEntityRecords("postType",ge,[ne])}Y.draft&&v1(r,Y.draft.items);for(let se of new Set([...J.keys(),...pe.keys()])){let[ne,ge]=se.split("/");En(ne)||i0(pe.get(se))===i0(J.get(se))||!Z.hasEntityRecord("postType",ne,ge)||re&&!pe.has(se)||Z.hasEditsForEntityRecord("postType",ne,ge)&&!(fe==="theirs"&&Ae.some(([ft])=>ft===se))||(r.dispatch(Uo.store).clearEntityRecordEdits("postType",ne,ge),VZ(r,se))}}),O.current.found=Y,f(Y),U(null),B(),!0},[r,B]),z=(0,ct.useRef)(!1),W=(0,ct.useCallback)(async()=>{if(!R||!O.current.found)return!0;if(w.current)return z.current=!0,!0;let Y=await(0,oi.default)({path:Ca+"/versions"});if(!A.current||w.current)return!0;let fe=O.current.found,Z=({versions:Ae})=>Ae.map(({id:Ue,state:G})=>Ue+G).join();if(Z(Y)===Z(fe)&&Y.live===fe.live)return!0;let we=new Map(fe.versions.map(({id:Ae,state:Ue})=>[Ae,Ue])),J=Y.versions.find(({id:Ae,state:Ue})=>we.get(Ae)!==Ue),pe=await q(Y);return pe&&J&&!J.mine&&!we.has(J.id)?s((0,wt.sprintf)((0,wt.__)("%1$s saved Version %2$d.","spacepress-admin"),J.author,J.number),{id:"studio-peer",type:"snackbar"}):pe&&J?.state==="published"&&s((0,wt.sprintf)((0,wt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),J.number),{id:"studio-peer",type:"snackbar"}),pe},[R,q,s]),X=(0,ct.useCallback)(async()=>{if(!R)return;let Y=await(0,oi.default)({path:Ca+"/versions"});if(Y.draft?.id!==O.current.found?.draft?.id&&!await q(Y))throw new Error((0,wt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[R,q]),ee=(0,ct.useCallback)(async()=>{let Y=r.select(Uo.store);if(T(),R&&!await PI())throw new Error((0,wt.__)("Others are typing. Try again in a moment.","spacepress-admin"));B(),r.dispatch(FZ.store).__unstableMarkLastChangeAsPersistent();let fe=!!O.current.found?.documents,Z=V().map(se=>{let ne=En(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof ne?.sp_base=="string"&&{sp_base:ne.sp_base},...ne&&fe&&{sp_document:II(Un(se.name,se.id))}}}}),we=new Set(Z.map(({name:se,id:ne})=>Un(se,ne))),J=pg(),{id:pe}=await(0,oi.default)({path:Ca+"/reviews",method:"POST",data:{version:!0,...R&&{together:O.current.company}}}),Ae=(se,ne,ge)=>(0,oi.default)({path:`/wp/v2/${Xp[se]}/${ne}`,method:"POST",data:{...ge,sp_review:pe}}),Ue=0;for(let se of J){let ne=cr(se);if(we.has(Un(ne,se.id)))continue;let{content:ge,_rev:Ze,...ft}=se.params;await Ae(ne,se.id,{...ft,...ne==="page"&&{sp_base:se.base},...Ze!==void 0&&{_rev:Ze},...ge!==void 0&&{content:Yc(String(ge),Ze)},...fe&&se.document&&{sp_document:se.document}}),Ue++}for(let{name:se,id:ne,data:ge,extra:Ze}of Z){let ft=J.find(et=>Un(cr(et),et.id)===Un(se,ne))?.params;await Ae(se,ne,{...ft,...ge,...Ze}),Ue++}T(),await(0,oi.default)({path:`${Ca}/reviews/${pe}/seal`,method:"POST",data:{count:Ue,...R&&{after:O.current.found?.draft?.id??0}}}),R&&I0();let G=await(0,oi.default)({path:Ca+"/versions"}),{draft:re}=G;if(re?.id!==pe)throw new Error((0,wt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{v1(r,re.items);for(let{name:se,id:ne,edits:ge}of Z){let Ze=Y.getEntityRecord("postType",se,ne);Ze&&r.dispatch(Uo.store).receiveEntityRecords("postType",se,[Ze],void 0,!1,ge)}}),O.current.company=o,R?(O.current.found=G,f(G),B()):await D(),re},[r,V,D,T,R,B,o]),he=(0,ct.useCallback)(async()=>{await X();try{return await ee()}catch(Y){if(Y.code!=="version_moved")throw Y;return await X(),ee()}},[X,ee]),[te,ye]=(0,ct.useState)(null),ke=(0,ct.useCallback)(async Y=>{let fe=r.select(Uo.store);for(let Z of Y){let we=cr(Z),J=fe.getEntityRecord("postType",we,Z.id);if(!J)continue;let pe=await(0,oi.default)({path:`/wp/v2/${Z.rest}/${Z.id}?context=edit`});typeof J._rev=="string"&&typeof pe._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(J._rev,pe._rev):window.spComponentText?.became?.(Z.id,pe._rev)),r.dispatch(Uo.store).receiveEntityRecords("postType",we,[pe])}},[r]),le=(0,ct.useCallback)(async(Y,fe,Z)=>{if(w.current)return!1;w.current=!0,y(Y),c("studio-save");try{return await fe(),!0}catch(we){return i(Cfe(we,Z),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{w.current=!1,y(null),z.current&&(z.current=!1,W().catch(()=>{}))}},[i,c,W]),_e=(0,ct.useCallback)(()=>le("save",async()=>{if(T(),!V().length)return;let Y=u?.draft&&r0(u.draft),{number:fe}=await he();c("studio-stale"),a(Y?(0,wt.sprintf)((0,wt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),fe,Y,u.draft.number):(0,wt.sprintf)((0,wt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),fe),{id:"studio-save",type:"snackbar"})},(0,wt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,V,he,T,a,c]),ie=(0,ct.useCallback)(()=>le("save",async()=>{if(T(),R){await X(),B();let pe=O.current.found?.draft??null,Ae=r0(pe);if(Ae&&!V().length)throw new Error((0,wt.sprintf)((0,wt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,pe.number));if((V().length||pe?.outdated)&&(pe=await he()),!pe)throw new Error((0,wt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ye(pe);return}let Y=u?.draft??null,fe=await(0,oi.default)({path:Ca+"/versions"}),Z=fe.draft&&fe.draft.id!==Y?.id?fe.versions.find(({id:pe})=>pe===fe.draft.id):void 0;if(Z&&!F.current.has(Z.id))throw F.current.add(Z.id),f(pe=>pe&&{...pe,versions:fe.versions}),new Error((0,wt.sprintf)((0,wt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Z.number,Z.author));if(Y&&fe.draft?.id===Y.id&&(Y=fe.draft),Y&&fe.versions.find(({id:pe})=>pe===Y.id)?.state!=="ready"&&!V().length)throw await D(),new Error((0,wt.sprintf)((0,wt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let J=r0(Y);if(J)throw new Error((0,wt.sprintf)((0,wt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),J,Y.number));(!Y||Y.outdated||V().length)&&(Y=await he()),c("studio-stale"),ye(Y)},(0,wt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,D,V,he,c,T,R,X,B]),ue=(0,ct.useCallback)(async Y=>{let fe=R?te:u?.draft;if(T(),w.current||fe?.id!==Y)throw new Error((0,wt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));w.current=!0,y("publish");try{let Z;await(0,oi.default)({path:`${Ca}/reviews/${Y}/publish`,method:"POST"}).catch(G=>{Z=G});let we=await(0,oi.default)({path:Ca+"/versions"}),J=we.versions.find(G=>G.id===Y)?.state==="ready",pe={...we,draft:J?fe:null};if(R&&we.versions.find(G=>G.id===Y)?.state==="published")I0(),await q(we);else if(we.live!==fe.number)throw R||f(pe),Z??new Error((0,wt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));R||(ug(),await ke(fe.items),f(pe));let Ae=r.select(Uo.store),Ue=fe.items.flatMap(G=>(G.rest==="pages"?Ae.getEntityRecord("postType","page",G.id)?.status:"publish")==="publish"?[]:[G.title]);x({number:fe.number,hidden:Ue})}finally{w.current=!1,y(null)}},[u,te,R,q,T,ke,r]),de=v.length>0;return(0,ct.useEffect)(()=>{de&&x(null)},[de]),{ready:u!==null,supported:m,busy:h,unsaved:de,others:_,save:_e,review:ie,reviewing:te,closeReview:()=>ye(null),publish:ue,announced:b,reload:D,collect:V,sync:W,hold:M,shared:R,open:v.map(({name:Y})=>Y),conflict:$,settleConflict:Y=>{$&&q($.next,Y)},build:u?.build??null,draft:u?.draft??null,live:u?.live??null,versions:u?.versions??[],dismiss:()=>x(null)}}var ct,oi,FZ,Uo,ed,jZ,wt,zZ,Ca,r0,i0,Efe,WZ=p(()=>{"use strict";ct=l(H(),1),oi=l(lo(),1),FZ=l(tn(),1),Uo=l(vt(),1),ed=l(Te(),1),jZ=l(Kr(),1),wt=l(Pe(),1),zZ=l(xo(),1);Cr();mg();HZ();kg();_1();Ca="/spacepress-admin/v1",r0=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",i0=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},Efe={draft:null,live:null,versions:[]}});function GZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,$Z.useRegistry)(),{at:s}=r,a=(0,Kg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(s0.store),u=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Qc(o.ownerDocument,s())};u&&(g.block={name:c.getBlockName(u)??"",path:[...c.getBlockParents(u),u].map(h=>c.getBlockIndex(h)),...f.clientId===u&&m.clientId===u&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),kl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Kg.useEffect)(()=>e?Mv(a):void 0,[e,a]);let d=(0,Kg.useCallback)(({block:c})=>{let u=i.select(s0.store);if(!c||u.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=u.getBlockOrder(f)[h]??"gone";if(u.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(s0.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var Kg,s0,$Z,qZ=p(()=>{"use strict";Kg=l(H(),1),s0=l(tn(),1),$Z=l(Te(),1);yi();t0()});var YZ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='51fcd9437d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","51fcd9437d"),e.appendChild(document.createTextNode(`.studio-off {
  display: contents;
}

.studio, .studio-menu, .studio-live {
  --studio-blue: var(--sp-info-text);
  --studio-paper: var(--sp-popover);
  --studio-quiet: var(--sp-muted);
  --studio-pressed: var(--sp-muted-hover);
  --studio-soft: var(--sp-muted-fg);
  --studio-shadow: 0 0 0 1px var(--sp-border), var(--shadow-md, 0 2px 6px #0000000a, 0 6px 18px #0000000a);
}

.studio {
  background: color-mix(in srgb, var(--sp-fg) 5%, var(--sp-bg));
  color: var(--sp-fg);
  font: 400 13px/1.35 var(--sp-font-sans);
  -webkit-font-smoothing: antialiased;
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
  min-width: 0;
  min-height: 0;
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
  min-width: 0;
  min-height: 0;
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
  border-radius: var(--sp-button-radius);
  background: var(--studio-paper);
  height: 32px;
  box-shadow: var(--studio-shadow);
  pointer-events: auto;
  align-items: center;
  padding-inline: 2px;
  display: flex;
}

.studio-rule {
  background: var(--sp-border);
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

.studio-space [data-studio-fields] {
  flex: none;
  min-width: 44px;
}

.studio-space [data-studio-fields][aria-expanded="true"] {
  background: var(--studio-pressed);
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
  min-width: 0;
  min-height: 0;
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
  background: var(--sp-success-text);
  border-radius: 50%;
  width: 6px;
  height: 6px;
  margin-inline-end: 2px;
}

.studio-status:is([data-state="unsaved"], [data-state="saved"]) {
  background: var(--sp-warning-text);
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
  min-width: 0;
  min-height: 0;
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
  height: 25px;
  color: var(--sp-fg);
  white-space: nowrap;
  padding-inline: 11px;
  font-weight: 500;
}

.studio-split button:hover:not(:disabled) {
  filter: brightness(.94);
}

.studio-split button svg {
  fill: currentColor;
}

.studio-split button:first-child {
  border-radius: 13px 3px 3px 13px;
}

.studio-split button:first-child:disabled {
  opacity: 1;
  color: var(--sp-muted-fg);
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
  background: var(--sp-success-soft);
  color: var(--sp-fg);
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
  container-type: inline-size;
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
  min-width: 0;
  min-height: 0;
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

@container (width < 220px) {
  .studio-board__tools {
    display: none;
  }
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
  min-width: 0;
  min-height: 0;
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
  min-width: 0;
  min-height: 0;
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
  min-width: 0;
  min-height: 0;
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
  min-width: 0;
  min-height: 0;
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
  white-space: normal;
  background: var(--studio-quiet);
  border-radius: 14px;
  height: auto;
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
  min-width: 0;
  min-height: 0;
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
  border-inline-start: 1px solid var(--sp-border);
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
  min-width: 0;
  min-height: 0;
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
  border-block-start: 1px solid var(--sp-border);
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
  min-width: 0;
  min-height: 0;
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
  min-width: 0;
  min-height: 0;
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
  min-width: 0;
  min-height: 0;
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
  border-color: var(--sp-border);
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

.studio-find {
  z-index: 1;
  background: var(--studio-paper);
  padding: 4px 2px 8px;
  position: sticky;
  top: -5px;
}

.studio-find input[type="search"]::placeholder {
  color: var(--studio-soft);
  opacity: 1;
}

.studio-find input[type="search"] {
  background: var(--studio-quiet);
  width: 100%;
  min-width: 0;
  color: inherit;
  font: inherit;
  border: 0;
  border-radius: 8px;
  padding: 8px;
}

.studio-find input[type="search"]:focus {
  outline: 2px solid var(--studio-blue);
  outline-offset: -2px;
}

.studio-outline {
  scroll-padding-block-start: 54px;
}

.studio-outline p {
  color: var(--studio-soft);
  margin: 8px;
}

.studio-outline button small {
  text-overflow: ellipsis;
  color: var(--studio-soft);
  font-size: 12px;
  display: block;
  overflow: hidden;
}

.studio-outline li > button:has(small) {
  padding-block: 6px;
}

.studio-inspector[data-field] .studio-trail {
  align-items: center;
  gap: 6px;
}

.studio-inspector .studio-done {
  color: var(--sp-fg);
  font-weight: 600;
}

.studio:not([data-fields]) .studio-inspector[data-field] .studio-fields {
  border: 0;
  margin-block-start: 6px;
  padding-block-start: 0;
}

.studio:not([data-fields]) .studio-inspector[data-field] .studio-fields > div > .studio-row.is-tall {
  display: block;
}

.studio:not([data-fields]) .studio-inspector[data-field] .studio-fields > div > .studio-row.is-tall > span {
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
  position: absolute;
  overflow: hidden;
}

@media (width <= 1000px) {
  .studio-header {
    justify-content: space-between;
    align-items: center;
    gap: 6px;
    inset: 8px 10px auto;
  }

  .studio-header .studio-pill {
    height: 44px;
    padding-inline: 3px;
  }

  .studio-header .studio-tool, .studio-header .spacepress-admin-site-icon-link {
    width: 40px;
    height: 40px;
  }

  .studio-header .studio-text {
    border-radius: var(--sp-button-radius);
    height: 38px;
    padding-inline: 7px;
  }

  .studio-header .studio-segments button {
    border-radius: var(--sp-button-radius);
    height: 38px;
    padding-inline: 10px;
  }

  .studio-space .studio-text > span {
    max-width: 70px;
  }

  .studio-modes {
    gap: 6px;
  }

  .studio-space-between {
    flex: 1 1 0;
  }
}

@media (width <= 1000px) and (width >= 782px) {
  .studio-header .studio-version {
    flex: 0 auto;
    min-width: 102px;
  }

  .studio-space {
    min-width: 0;
  }

  .studio-space .components-dropdown, .studio-space .studio-text {
    min-width: 0;
    max-width: 100%;
  }
}

@media (width <= 1000px) {
  .studio-version {
    flex: 1 1 0;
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

  .studio-rule {
    margin-inline: 2px;
  }

  .studio-split button {
    height: 38px;
    padding-inline: 10px;
  }

  .studio-split button:first-child {
    border-radius: 20px 3px 3px 20px;
  }

  .studio-split .components-dropdown button {
    border-radius: 3px 20px 20px 3px;
    width: 38px;
  }

  .studio-zoom {
    height: 44px;
    border-radius: 22px;
    inset-block-end: max(10px, env(safe-area-inset-bottom));
  }

  .studio-zoom .studio-tool, .studio-zoom .studio-text {
    min-width: 44px;
    height: 44px;
  }

  .studio-board > header {
    height: 36px;
  }

  .studio-board__tools :is(.studio-tool, .components-button.studio-tool) {
    min-width: 36px;
    height: 36px;
  }

  .studio-stage {
    padding-block-end: var(--studio-below, 0px);
    inset-block-start: 12px;
  }

  .studio-preview {
    inset: 56px 8px 8px;
  }

  .studio-panel, .studio-notices {
    inset-block-start: 58px;
  }

  .studio-outline {
    width: min(304px, 100% - 20px);
    max-height: calc(100% - 70px - var(--studio-keyboard, 0px));
    z-index: 7;
    font-size: 14px;
  }

  .studio-outline button, .studio-outline ul ul button {
    min-height: 44px;
    font-size: inherit;
  }

  .studio-outline input[type="search"] {
    min-height: 44px;
    font-size: 16px;
  }

  .studio .studio-row :is(textarea, select, input[type="text"]) {
    height: auto;
    min-height: 44px;
    padding: 10px 12px;
    font-size: 16px;
  }

  .studio-inspector {
    font-size: 14px;
  }

  .studio-inspector .studio-trail, .studio-inspector .studio-trail ol {
    align-items: center;
  }

  .studio-inspector .studio-trail li:before {
    align-self: center;
  }

  .studio-inspector .studio-trail button {
    min-height: 44px;
  }

  .studio-inspector .studio-sheet-toggle, .studio-inspector .studio-done {
    min-width: 44px;
    min-height: 44px;
  }

  .studio-inspector .studio-reset {
    min-height: 40px;
  }

  .studio-inspector {
    inset: auto 0 var(--studio-keyboard, 0px);
    width: auto;
    max-height: 52%;
    padding: 4px 14px calc(8px + env(safe-area-inset-bottom));
    z-index: 6;
    border-radius: 18px 18px 0 0;
  }

  .studio-inspector:not([data-open]) .studio-settings, [data-keyboard] .studio-inspector:not(:focus-within) .studio-settings {
    display: none;
  }

  [data-keyboard] .studio-inspector {
    max-height: 30dvh;
  }

  .studio-inspector .studio-arrange {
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

@media (width >= 782px) and (width <= 860px) {
  .studio-header .studio-text {
    padding-inline: 5px;
  }

  .studio-header .studio-segments button {
    padding-inline: 8px;
  }

  .studio-space .studio-text > span {
    max-width: 44px;
  }
}

@media (width <= 781px) {
  .studio-header {
    flex-wrap: wrap;
    row-gap: 3px;
  }

  .studio-modes {
    order: 1;
  }

  .studio-space-between {
    flex: 0 0 100%;
    order: 2;
  }

  .studio-version {
    order: 3;
  }

  .studio-save {
    order: 4;
  }

  .studio-sizes {
    display: none;
  }

  .studio-stage {
    inset-block-start: 62px;
  }

  .studio-preview, .studio-outline, .studio-notices {
    inset-block-start: 112px;
  }

  .studio-outline {
    max-height: calc(100% - 122px - var(--studio-keyboard, 0px));
  }

  .studio-space .studio-text > span {
    max-width: 46px;
  }
}

@media (width <= 781px) and (width <= 375px) {
  .studio-space .studio-text > span, .studio-rule {
    display: none;
  }

  .studio-header .studio-tool, .studio-header .spacepress-admin-site-icon-link {
    width: 34px;
  }

  .studio-header .studio-segments button, .studio-split button {
    padding-inline: 6px;
  }

  .studio-version .studio-text {
    gap: 2px;
    padding-inline: 3px;
  }

  .studio-version .studio-text svg {
    display: none;
  }

  .studio-header {
    inset-inline: 6px;
  }

  .studio-inspector[data-field] .studio-trail li:first-child:has( + li + li), .studio-inspector[data-field] .studio-trail li:nth-last-child(2):before {
    display: none;
  }
}

.studio-workspace .spacepress-admin-screen-page {
  padding: 0;
}

.studio-workspace .spacepress-admin-screen-page > p {
  color: var(--sp-muted-fg);
  margin: 0 0 20px;
}

.studio[data-fields] .studio-stage {
  visibility: hidden;
}

.studio[data-fields] .studio-sizes {
  display: none;
}

.studio[data-fields] .studio-inspector {
  inset: 58px 12px calc(12px + var(--studio-keyboard, 0px));
  width: min(720px, 100% - 24px);
  max-height: none;
  box-shadow: var(--studio-shadow);
  overscroll-behavior: contain;
  border-radius: 16px;
  margin-inline: auto;
  padding: clamp(16px, 4vw, 36px);
  scroll-padding: 20px;
  font-size: 15px;
}

.studio[data-fields] .studio-inspector .sp-ui-content-search {
  z-index: 1;
  background: var(--studio-paper);
  padding-block: 6px;
  position: sticky;
  top: calc(58px - clamp(16px, 4vw, 36px));
}

.studio[data-fields] .studio-inspector .studio-settings {
  display: block;
}

.studio[data-fields] .studio-inspector .studio-trail {
  isolation: isolate;
  z-index: 1;
  background: var(--studio-paper);
  border-block-end: 1px solid var(--studio-pressed);
  align-items: center;
  height: 58px;
  margin-block-start: calc(-1 * clamp(16px, 4vw, 36px));
  padding-block: 0;
  font-size: 16px;
  position: sticky;
  top: calc(-1 * clamp(16px, 4vw, 36px));
}

.studio[data-fields] .studio-inspector .studio-fields {
  border: 0;
  margin: 0;
  padding-block-start: 0;
}

.studio[data-fields] .studio-inspector .sp-ui-content [data-active] {
  outline: 2px solid var(--sp-ring);
  outline-offset: 3px;
  border-radius: 9px;
  scroll-margin-block: 118px;
}

.studio[data-fields] .studio-inspector .sp-ui-content {
  gap: 18px;
  font-size: 15px;
}

.studio[data-fields] .studio-inspector .sp-ui-content :is(label, legend, .sp-ui-content-label) {
  color: var(--sp-fg);
  font-size: 14px;
}

.studio[data-fields] .studio-inspector .sp-ui-content :is(input, textarea) {
  min-height: 44px;
  padding: 10px 12px;
  font-size: 16px;
}

.studio[data-fields] .studio-inspector .sp-ui-content-outline button, .studio[data-fields] .studio-inspector .sp-ui-content-head button {
  min-height: 44px;
}

@media (width <= 781px) {
  .studio[data-fields] .studio-inspector {
    inset: 110px 8px var(--studio-keyboard, 0px);
    width: auto;
    border-radius: 16px 16px 0 0;
    padding-block-end: calc(20px + env(safe-area-inset-bottom));
  }
}
`)),document.head.appendChild(e)}});var XZ={};$t(XZ,{Studio:()=>Pfe});import{unlock as Tfe}from"@spacepress-admin/admin-toolkit";function Pfe({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,ri.useRegistry)(),s=(0,c0.useViewportMatch)("medium","<"),a=(0,c0.useMediaQuery)("(max-width: 1000px)"),{canvas:d}=zG(),[c,u]=(0,De.useState)(null),f=c?.postType===e&&c.postId===t?c:null,m=f?.body??null,g=CK({postType:e,postId:t},m,!!f?.layout,n,o),h=(0,De.useRef)(()=>{}),y=WK({on:g.enabled,postType:e,postId:t,onVersions:(0,De.useCallback)(()=>h.current(),[])}),{people:b}=y,x=UZ(g.enabled,{page:{postType:e,postId:t},access:y.access,others:b.length>0}),{sync:w}=x;h.current=()=>void w().catch(()=>{});let S=(0,ri.useSelect)(ce=>{let He=g.enabled&&ce(l0.store).getEntityRecord("postType",e,t);return!!He&&He.status==="auto-draft"},[g.enabled,e,t]),v=g.enabled&&x.supported&&!S,[_,R]=(0,De.useState)(null);(0,De.useEffect)(()=>{S&&R(!0)},[S]);let C=v&&!(_??!!f?.deck),{pages:I,key:P,capture:L}=g,k=I.findIndex(ce=>ce.key===P),N=Math.max(0,k),M=k>=0,O=I.find(ce=>ce.key===P),[T,A]=(0,De.useState)(!1),F=s||T,[D,V]=(0,De.useState)(!1),[B,$]=(0,De.useState)(null),[U,q]=(0,De.useState)(!1),[z,W]=(0,De.useState)(!1),[X,ee]=(0,De.useState)(null),[he,te]=(0,De.useState)(null),[ye,ke]=(0,De.useState)(null),[le,_e]=(0,De.useState)(!1),ie=F?NZ:IZ,ue=AZ({count:Math.max(1,I.length),width:ie,all:d,outline:D&&!B,narrow:a,aside:le},C&&!B,m),de=JK(m,P,!!f?.layout,C),[Y,fe]=(0,De.useState)({}),Z=(0,De.useCallback)((ce,He)=>fe(at=>at[ce]===He?at:{...at,[ce]:He}),[]),we=Math.max(...(d?I:I.filter(ce=>ce.key===P)).map(ce=>Y[ce.key]??0),0),J=(0,ri.useSelect)(ce=>{let He=ce(l0.store).getEntityRecord("root","__unstableBase",void 0);return He?.home?new URL(He.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:pe}=x,Ae=pe&&!pe.outdated&&!pe.items.some(({stale:ce})=>ce)?pe.id:null,Ue=ce=>{let He=g.unsaved.has(ce.key)?YG(ce.key):void 0;return He?{html:He}:Ae?{version:Ae}:null};(0,De.useLayoutEffect)(()=>{if(C)return(0,du.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!a),(0,du.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,du.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,du.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[C,a]);let G=(0,ri.useSelect)(ce=>ce(a0).getActiveComplementaryArea("core"),[]),re=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{!C||!G||G===q1||(re.current=G,i.dispatch(a0).disableComplementaryArea("core"))},[C,G,i]),(0,De.useEffect)(()=>{if(C)return()=>{re.current&&i.dispatch(a0).enableComplementaryArea("core",re.current),re.current=null}},[C,i]);let{enableComplementaryArea:se}=(0,ri.useDispatch)(a0),ne=ce=>{$(null),R(!0),s||setTimeout(()=>void se("core",ce))},{reload:ge,save:Ze}=x;SZ({ready:C&&x.ready,build:x.build,draft:x.draft,collect:x.collect});let ft=(0,De.useCallback)(()=>{R(!1),ge()},[ge]);(0,De.useEffect)(()=>{if(!C)return;let ce=m?.ownerDocument,He=at=>{at.key.toLowerCase()!=="s"||!(at.metaKey||at.ctrlKey)||at.shiftKey||at.altKey||(at.preventDefault(),at.stopImmediatePropagation(),Ze())};return window.addEventListener("keydown",He,!0),ce?.defaultView?.addEventListener("keydown",He,!0),()=>{window.removeEventListener("keydown",He,!0),ce?.defaultView?.removeEventListener("keydown",He,!0)}},[C,m,Ze]),(0,De.useEffect)(()=>C?GG(Ze):void 0,[C,Ze]);let{zoom:et,stage:xt,show:dn,land:Go}=ue;(0,De.useEffect)(()=>{m?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/et+"px")},[m,et]);let ko=(0,De.useRef)(P),pn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{ko.current===P||!M||(ko.current=P,C&&dn(N,pn.current?.key===P||d?void 0:kl.get(P)?.place.y,!0))},[P,N,M,C,dn,d]);let so=(0,De.useRef)(null),dt=C&&de.ready&&de.height!==void 0&&(M||!d);(0,De.useLayoutEffect)(()=>{if(!dt||!("activeViewTransition"in document))return;let ce=document.activeViewTransition;ce instanceof ViewTransition&&ce.skipTransition()},[dt,P]),(0,De.useEffect)(()=>{if(!dt||!m||so.current)return;so.current=P;let ce=i.select(Ea.store),He=ce.getSelectedBlockClientId(),at=He&&ce.getBlockOrder().length>1?m.querySelector(`[data-block="${He}"]`):null;at&&dn(N,at.getBoundingClientRect().top)},[dt,m,P,N,i,dn]);let{remember:ao,reselect:Kt}=GZ({on:C,live:dt,page:P,body:m,stage:ue}),[Ro,wr]=(0,De.useState)(!1),vr=(0,De.useCallback)(()=>d||a||le?!1:(_e(!0),!0),[d,a,le]),{hush:_r,revealField:st}=BK({on:dt&&ue.editable&&!B,stage:xt,body:m,narrow:a,makeRoom:vr}),rn=(0,ri.useSelect)(ce=>!!ce(Ea.store).getSelectedBlockClientId(),[]);(0,De.useEffect)(()=>{if(rn||!le)return;let ce=setTimeout(()=>_e(!1),600);return()=>clearTimeout(ce)},[rn,le]);let un=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{if(!dt||!m){un.current=null;return}if(un.current===P)return;un.current=P;let ce=pn.current?.key===P?pn.current.place:void 0;pn.current=null;let He=kl.get(P);if(ce){so.current??=P,_r(),Go(N,lu(m.ownerDocument,ce));return}!He||d||(_r(),Go(N,lu(m.ownerDocument,He.place)),Kt(He))},[dt,m,P,N,d,Ro,Go,Kt,_r]),RZ({on:C&&ue.editable&&!B,live:dt,page:P,stage:xt,body:m});let Wt=dt&&ue.editable&&!B,$n=(0,ri.useSelect)(ce=>{let He=ce(Ea.store),at=He.getBlockOrder(),kr=He.getSelectedBlockClientId()??(at.length===1?at[0]:null),Oi=kr&&He.getBlockName(kr),ii=Oi&&window.spContentBlocks?.[Oi];return ii&&Object.keys(ii.fields).length?kr:null},[]),[Bn,Mi]=(0,De.useState)(null),qe=(0,ri.useSelect)(ce=>ce(l0.store).getCurrentUser()?.id,[]),kt=IX({on:C&&!B,postType:e,postId:t,body:dt?m:null}),It=!!Bn&&Bn===$n&&rn&&Wt&&!kt.open;(0,De.useEffect)(()=>{It||Mi(null)},[It]);let Co=ce=>{ce!==It&&(i.dispatch(Ea.store).__unstableMarkLastChangeAsPersistent(),ce&&$n?(V(!1),ke(null),rn||i.dispatch(Ea.store).selectBlock($n,null),Mi($n)):(Mi(null),st()))},qo=()=>{Co(!1),document.querySelector("[data-studio-fields]")?.focus({preventScroll:!0})},Ai=(0,ri.useSelect)(ce=>!!ce(Oe).getDashboardContext()?.page_comments,[]),Os=b.some(ce=>ce.here);OX({on:Wt&&Os,page:P,body:m,stage:xt});let Sr=SX({people:C&&!B?b:[],me:qe,switcher:g,body:dt?m:null,live:dt,stage:ue,index:N}),nd=(ce,He,at)=>{ao(),dn(He,at),a&&V(!1),ce.key!==P&&(ko.current=ce.id===null||!d?ko.current:ce.key,g.open(ce))},bu=ce=>{L(),ao();let He=dt&&m&&ue.editable?Qc(m.ownerDocument,ue.at()):kl.get(P)?.place;ue.reset(),pT({canvas:ce}),!ce&&He&&(pn.current={key:P,place:He},un.current=null,wr(at=>!at))},x0=ce=>{ce&&(L(),ao(),aI.current=ce.key===P&&dt&&m?Qc(m.ownerDocument,ue.at()):kl.get(ce.key)?.place??null,$(ce))},aI=(0,De.useRef)(null),lI=(0,De.useRef)(null),fQ=()=>{let ce=lI.current?.();if($(null),!ce)return;let{page:He,place:at}=ce;if(He.key===P){at&&m&&Go(N,lu(m.ownerDocument,at)),_r();return}at&&(pn.current={key:He.key,place:at}),g.open(He)},mQ=ce=>{let He=new URL(ce,window.location.origin).pathname;x0(I.find(at=>at.path!==null&&hg(at.path)===hg(He))??O)},cI=ce=>{let He=i.select(Ea.store).getSelectedBlockClientId(),at=dt&&m?.ownerDocument.defaultView?.frameElement,kr=He&&m?.querySelector(`[data-block="${He}"]`),Oi=kr&&(kr.querySelector("[data-studio-chosen]")??kr).getBoundingClientRect(),ii=xt?.getBoundingClientRect();if(!at||!Oi||!ii)return ue.step(ce);let xu=at.getBoundingClientRect(),Na={x:xu.left-ii.left+(Oi.left+Oi.width/2)*et,y:xu.top-ii.top+(Oi.top+Math.min(Oi.height,80)/2)*et};ue.step(ce,Na.x>0&&Na.x<ii.width&&Na.y>0&&Na.y<ii.height?Na:void 0)},y0=(0,De.useRef)(null),gQ=()=>{V(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,De.useEffect)(()=>{if(!D||!a)return;y0.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ce=at=>{let kr=at.target;!y0.current?.contains(kr)&&!kr.closest?.("[data-studio-outline]")&&V(!1)},He=m?.ownerDocument;return document.addEventListener("pointerdown",ce,!0),He?.addEventListener("pointerdown",ce,!0),()=>{document.removeEventListener("pointerdown",ce,!0),He?.removeEventListener("pointerdown",ce,!0)}},[D,a,m]);let hQ=ce=>{if(ce.button!==0||ce.pointerType==="touch"||!xt||ce.target!==ce.currentTarget&&ce.target!==ce.currentTarget.firstElementChild)return;i.dispatch(Ea.store).clearSelectedBlock();let{clientX:He,clientY:at}=ce,{scrollLeft:kr,scrollTop:Oi}=xt,ii=Na=>xt.scrollTo(kr-Na.clientX+He,Oi-Na.clientY+at),xu=()=>{xt.removeAttribute("data-panning"),window.removeEventListener("pointermove",ii),window.removeEventListener("pointerup",xu)};xt.setAttribute("data-panning",""),window.addEventListener("pointermove",ii),window.addEventListener("pointerup",xu)},dI=(0,De.useCallback)(ce=>u(ce),[]),pI=(0,De.useMemo)(()=>I.flatMap(ce=>ce.path===null?[]:[ce.link]),[I]),bQ=(0,De.useMemo)(()=>({on:C,available:v,body:m,data:It,links:pI,report:dI,showStudio:ft,setField:te,whole:ye,setWhole:ke,notesRoom:C?X:null}),[C,v,m,It,pI,dI,ft,ye,X]);return(0,Nt.jsx)(AT.Provider,{value:bQ,children:(0,Nt.jsxs)("div",{className:C?"studio":"studio-off","data-narrow":a||void 0,"data-fields":It||void 0,"data-previewing":B?"":void 0,style:{"--top":Ii+"px","--w":ie,"--gap":o0,"--count":d?Math.max(1,I.length):1,"--tall":we,"--tail":ue.tail+"px"},children:[C&&(0,Nt.jsx)(YX,{data:It,setData:Wt&&$n&&!kt.open?Co:void 0,back:(0,Nt.jsx)(jY,{postType:e}),previewing:!!B,setPreviewing:ce=>{ce!==!!B&&(ce?x0(O):fQ())},phone:F,setPhone:A,outline:D,setOutline:V,all:d,setAll:bu,many:I.length>1,narrow:a,versions:x,liveUrl:O&&O.path!==null?O.link:void 0,shareable:x.unsaved&&!x.hold,share:()=>q(!0),people:b,pages:I,follow:Sr,notes:kt,chat:()=>W(!0),openTools:()=>ne(i.select(Ea.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Nt.jsx)("div",{ref:ue.setStage,className:C?"studio-stage":"studio-off",inert:C&&(B||It)?"true":void 0,onPointerDown:C?hQ:void 0,children:(0,Nt.jsxs)("div",{className:C?"studio-row-of-pages":"studio-off",children:[C&&(0,Nt.jsx)(nX,{switcher:g,homePath:J,stage:ue,all:d,width:ie,live:dt,editorHeight:dt?de.height:void 0,copyOf:Ue,people:b,onHeight:Z,open:nd,preview:x0,openTools:()=>ne("edit-post/document")}),(0,Nt.jsx)("div",{className:C?"studio-editor":"studio-off","data-live":dt||void 0,inert:C&&!Wt?"true":void 0,style:C?{"--i":d?N:0,"--h":de.height??640}:void 0,children:(!g.enabled||x.ready)&&r}),Wt&&m&&!a&&!he&&(0,Nt.jsx)(A1,{body:m,index:d?N:0,height:de.height})]})}),C&&D&&!B&&!It&&(0,Nt.jsx)(pZ,{people:b,switcher:g,homePath:J,body:dt?m:null,height:de.height,region:y0,close:gQ,open:nd,reveal:ce=>{dn(N,ce),a&&V(!1)}}),C&&!B&&dt&&m&&xt&&Os&&(0,Nt.jsx)(yX,{page:P,body:m,stage:xt,me:qe}),C&&!B&&(0,Nt.jsx)(uX,{notes:kt,room:ee,comments:Ai&&O&&O.path!==null?O.link+"#spacefastPanel=comments":null}),C&&Sr.following&&(0,Nt.jsx)("div",{className:"studio-following",role:"status",style:{"--person":Sr.following.color,"--person-ink":tu(Sr.following.color)},children:(0,Nt.jsx)("button",{type:"button",onClick:()=>Sr.follow(null),children:(0,Is.sprintf)((0,Is.__)("Following %s. Stop","spacepress-admin"),Sr.following.name)})}),Wt&&m&&!kt.open&&(0,Nt.jsx)(rZ,{closeFields:qo,index:d?N:0,body:m,height:de.height,locked:!!f?.locked,field:he,narrow:a}),C&&B&&(0,Nt.jsx)(mZ,{switcher:g,start:B,from:aI.current,shown:lI,phone:F,copyOf:Ue,exit:()=>$(null)},B.key),C&&!B&&!It&&(0,Nt.jsxs)("div",{role:"group","aria-label":(0,Is.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Nt.jsx)(ht,{icon:DC,label:(0,Is.__)("Zoom out","spacepress-admin"),onClick:()=>cI(-1)}),(0,Nt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,Is.__)("Fit to the window","spacepress-admin"),onClick:ue.fit,children:[Math.round(et*100),"%"]}),(0,Nt.jsx)(ht,{icon:bc,label:(0,Is.__)("Zoom in","spacepress-admin"),onClick:()=>cI(1)}),(!s||d)&&I.length>1&&(0,Nt.jsx)(ht,{icon:rm,label:d?(0,Is.__)("Edit one page","spacepress-admin"):(0,Is.__)("Show all pages","spacepress-admin"),pressed:d,onClick:()=>bu(!d)})]}),C&&(0,Nt.jsx)(aZ,{versions:x}),C&&x.reviewing!==null&&(0,Nt.jsx)(hZ,{id:x.reviewing.id,versions:x,close:x.closeReview,look:mQ},x.reviewing.id),z&&(0,Nt.jsx)(iX,{versions:x,close:()=>W(!1)}),U&&(0,Nt.jsx)(fK,{close:()=>q(!1)})]})})}var De,Ea,KZ,c0,l0,ri,du,Is,Nt,a0,ZZ=p(()=>{"use strict";De=l(H(),1),Ea=l(tn(),1),KZ=l(Kr(),1),c0=l(or(),1),l0=l(vt(),1),ri=l(Te(),1),du=l(Ma(),1),Is=l(Pe(),1);$e();mK();P1();EK();yi();ZT();pP();oX();bP();sX();xP();vX();kX();NX();kg();LX();no();Xr();KX();iZ();lZ();uZ();t0();gZ();bZ();kZ();hs();sP();CZ();OZ();WZ();qZ();YZ();Nt=l(E(),1),{interfaceStore:a0}=Tfe(KZ.privateApis)});function QZ(e){return(0,JZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(ZZ(),XZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,$P.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,$P.jsx)(e,{...o})})}})}var JZ,$P,eJ=p(()=>{"use strict";JZ=l(H(),1),$P=l(E(),1)});function sJ(){let{on:e,notesRoom:t,body:n}=cn(),[o]=(0,Bl.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Bl.useState)(!1);(0,Bl.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,rJ.useSelect)(a=>[a(oJ.store).getSettings().isPreviewMode,a(iJ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Bl.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Bl.useEffect)(()=>()=>o.remove(),[o]),r?(0,tJ.createPortal)((0,aJ.jsx)(nJ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Bl,tJ,nJ,oJ,rJ,iJ,aJ,lJ=p(()=>{"use strict";Bl=l(H(),1),tJ=l(Rr(),1),nJ=l(nt(),1),oJ=l(tn(),1),rJ=l(Te(),1),iJ=l(cg(),1);Xr();aJ=l(E(),1)});var cJ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Ife,privateApis as Nfe}from"@wordpress/route";import{unlock as Mfe,useRouter as Afe}from"@spacepress-admin/admin-toolkit";function dJ(e,t,n){let o=Ife(),r=Afe(),i=Ofe(),s=(0,Vl.useRef)(t?null:e??null);(0,Vl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Vl.useCallback)(u=>{o({to:n(u.postType,u.postId)})},[o,n]),d=e&&!Nl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Vl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Vl,Ofe,pJ=p(()=>{"use strict";Vl=l(H(),1);P1();({useCanGoBack:Ofe}=Mfe(Nfe))});function Lfe(){let e=(0,fJ.useSelect)(t=>t(mJ.store).get("core","showIconLabels"),[]);(0,uJ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var uJ,fJ,mJ,gJ,hJ=p(()=>{"use strict";uJ=l(H(),1),fJ=l(Te(),1),mJ=l(cg(),1);gJ=Lfe});import{useNavigate as Dfe}from"@wordpress/route";function yJ(e,t,n){let o=Dfe(),r=(0,d0.useRef)(null),i=(0,bJ.useSelect)(s=>{let a=s(xJ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,d0.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var d0,bJ,xJ,wJ=p(()=>{"use strict";d0=l(H(),1),bJ=l(Te(),1),xJ=l(vt(),1)});function SJ(e,t){let n=(0,p0.useSelect)(r=>{let i=r(_J.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Bfe.includes(i.code))return null;let s=r(GP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,p0.useDispatch)(GP.store);(0,vJ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var vJ,p0,_J,GP,Bfe,kJ=p(()=>{"use strict";vJ=l(H(),1),p0=l(Te(),1),_J=l(vt(),1),GP=l(xo(),1),Bfe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Vfe,useLinkProps as Hfe}from"@wordpress/route";import{unlock as Ffe,SiteIconBackButton as jfe}from"@spacepress-admin/admin-toolkit";function RJ(){let{permalink:e,label:t}=(0,Xg.useSelect)(o=>{let r=o(Ta.store),i=r.getCurrentPostType(),s=i?o(CJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ut.jsx)(Ta.PluginMoreMenuItem,{icon:ts,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,pu.__)("View post","spacepress-admin")}):null}function Gfe({to:e}){let t=Mp(),n=(0,Hl.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,br.useEffect)(()=>{if(t)return eT(!0),()=>eT(!1)},[t]),t?.compact?(0,Ut.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,pu.__)("Dashboard","spacepress-admin"),children:[(0,Ut.jsx)(lt,{variant:"minimal",tone:"neutral",icon:es,label:(0,pu.__)("Go back","spacepress-admin"),onClick:()=>Bc("admin")}),(0,Ut.jsx)(Ta.PluginMoreMenuItem,{icon:xc,onClick:()=>Bc("palette"),children:(0,pu.__)("Search","spacepress-admin")}),n&&(0,Ut.jsx)(RJ,{})]}):(0,Ut.jsxs)(Ut.Fragment,{children:[!t&&(0,Ut.jsx)(jfe,{to:e,canRestore:()=>!Nv()}),n&&(0,Ut.jsx)(RJ,{})]})}function qfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Yfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);gJ(),yJ(t,n,i),SJ(t,n);let a=Vfe(),d=(0,br.useRef)(),c=(0,Hl.useRefEffect)(O=>{O.inert=!0;function T(){r!==null&&a({to:s})}return O.parentElement?.addEventListener("click",T),()=>{O.parentElement?.removeEventListener("click",T),O.inert=!1}},[a,s,r]),{page:u,site:f,pageStyles:m,images:g,body:h,setBody:y,deck:b,styleRef:x,focusRef:w,revisionsRef:S}=XY(t,n,o),v=TY(h,t,n,o),{report:_}=cn();(0,br.useEffect)(()=>_({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!u&&b}),[_,t,n,h,f,u,v.mode,b]);let R=(0,Hl.useMergeRefs)([x,w,o?c:null,d,y]),C=(0,br.useRef)(null),I=Hfe({to:s}),P=(0,Hl.usePrevious)(o)??o;(0,br.useEffect)(()=>{o!==P&&(o?C.current?.focus():d.current?.focus())},[o,P]);let L=dJ({postType:t,postId:n},o,i),k=(0,Xg.useSelect)(O=>O(Ta.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:N}=(0,Xg.useDispatch)(Ta.store);(0,br.useLayoutEffect)(()=>{k&&N("post-only")},[k,N]);let M=(0,br.useMemo)(()=>({...e,...L,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,L,v.mode]);return!t||!n?null:(0,Ut.jsxs)("div",{ref:S,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Ut.jsxs)(zfe,{postType:t,postId:n,settings:M,styles:e.styles,forceDisableBlockTools:o,contentRef:R,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ut.jsx)(Wfe,{children:(0,Ut.jsx)(ZY,{canvas:v,page:u,site:f,pageStyles:m,body:h,deck:b,children:(0,Ut.jsx)(Gfe,{to:qfe(t,n,s)})})}),f&&g.map((O,T)=>(0,Ut.jsx)(bY,{postId:n,postType:t,slot:O,interact:v.mode==="interact"},n+":"+T)),(0,Ut.jsx)($fe,{}),!o&&(0,Ut.jsx)(sJ,{})]}),v.fixed&&(0,Ut.jsx)(Rq,{}),v.mode==="interact"&&(0,Ut.jsx)(IY,{body:h,exit:v.exit}),(0,Ut.jsx)(Ufe,{isActive:!o}),o&&r!==null&&(0,Ut.jsx)("a",{...I,className:Q("spacepress-admin-site-editor__hyperlink",I.className),"aria-label":(0,pu.__)("Edit","spacepress-admin"),ref:C})]})}var br,CJ,Xg,Ta,pu,Hl,Ut,zfe,Ufe,Wfe,$fe,Kfe,EJ,TJ=p(()=>{"use strict";Me();ln();$e();Cv();br=l(H(),1),CJ=l(vt(),1),Xg=l(Te(),1),Ta=l(Kr(),1),pu=l(Pe(),1),Hl=l(or(),1);Dv();hq();xq();Vv();cY();xY();JY();qT();yi();eJ();Xr();lJ();cJ();pJ();hJ();wJ();kJ();Ut=l(E(),1),{Editor:zfe,FullscreenMode:Ufe,BackButton:Wfe,PreferencesModal:$fe}=Ffe(Ta.privateApis);Kfe=(0,br.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ut.jsx)(Yfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),EJ=QZ(Kfe)});function Zg({children:e}){return(0,PJ.jsx)(wo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var PJ,qP=p(()=>{"use strict";to();PJ=l(E(),1)});import{unlock as Xfe}from"@spacepress-admin/admin-toolkit";function Jfe({settings:e,template:t,postType:n,postId:o}){let r=(0,u0.useRef)(null);return(0,Pa.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Pa.jsx)(Ns.BlockContextProvider,{value:{postId:o,postType:n},children:(0,Pa.jsx)(Zfe,{value:t,settings:e,children:(0,Pa.jsx)(Ns.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Pa.jsxs)(IJ.Disabled,{children:[(0,Pa.jsx)(Ns.__unstableEditorStyles,{styles:e.styles}),(0,Pa.jsx)(Ns.BlockList,{renderAppender:!1})]})})})})})}var u0,IJ,Ns,Pa,Zfe,Qfe,NJ,MJ=p(()=>{"use strict";u0=l(H(),1),IJ=l(nt(),1),Ns=l(tn(),1);Dv();Pa=l(E(),1),{ExperimentalBlockEditorProvider:Zfe}=Xfe(Ns.privateApis);Qfe=(0,u0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Jfe))}}),NJ=Qfe});function YP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,OJ.jsx)("iframe",{src:t.toString(),title:(0,AJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var AJ,OJ,LJ=p(()=>{"use strict";AJ=l(Pe(),1),OJ=l(E(),1)});var BJ=yt((fot,DJ)=>{"use strict";DJ.exports=window.wp.blockSerializationDefaultParser});function eme(e){let t=(0,Ia.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Ia.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Ia.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Ia.createBlock)("core/html",{content:e})]}function VJ(e,t,n){if(!eh(e))return;let o=(0,f0.select)(KP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Ia.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?eme(s.originalContent):[s]);(0,f0.dispatch)(KP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Ia,KP,f0,HJ=p(()=>{"use strict";Ia=l(Si(),1),KP=l(vt(),1),f0=l(Te(),1);S0()});import{unlock as tme}from"@spacepress-admin/admin-toolkit";function*jJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*jJ(t.innerBlocks))}function XP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function FJ(e){return e?zJ((0,ZP.parse)(e)):void 0}async function zJ(e){let t=[];for(let n of jJ(e))if(n.blockName==="core/navigation"){t.push((0,Wo.resolveSelect)($o.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Wo.resolveSelect)($o.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Wo.resolveSelect)($o.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Wo.resolveSelect)($o.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>FJ(XP(r)))):t.push(tme((0,Wo.resolveSelect)($o.store)).getNavigationFallbackId().then(r=>(0,Wo.resolveSelect)($o.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>FJ(XP(i)))))}else n.blockName==="core/page-list"&&t.push((0,Wo.resolveSelect)($o.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function nme(e){if(e)return Promise.allSettled([(0,Wo.resolveSelect)($o.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Wo.resolveSelect)($o.store).getEntityRecord("root","globalStyles",e)])}async function Jg(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new uu("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Wo.resolveSelect)($o.store).getEntityRecord("postType",t,n).then(o=>{let r=XP(o),i=r?(0,ZP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&VJ(t,n,r),zJ(i)}),(0,Wo.resolveSelect)($o.store).canUser("update",{kind:"root",name:"site"}),(0,Wo.resolveSelect)($o.store).__experimentalGetCurrentGlobalStylesId().then(nme),(0,Wo.resolveSelect)($o.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Wo,$o,ZP,uu,JP=p(()=>{"use strict";Wo=l(Te(),1),$o=l(vt(),1),ZP=l(BJ(),1);HJ();uu=class extends Error{}});var $J={};$t($J,{default:()=>WJ});import{privateApis as ome}from"@wordpress/route";import{unlock as rme}from"@spacepress-admin/admin-toolkit";function sme(e){return"url"in e?(0,td.jsx)(YP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,td.jsx)(NJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,td.jsx)(EJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function WJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=ime({from:e})??{},[o,r]=(0,Qg.useState)(),[i,s]=(0,Qg.useState)({isLoaded:!1,template:[]});if((0,Qg.useEffect)(()=>{let c=!1;return t&&ame(t,n).then(u=>{c||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof uu){c||r(u);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=sme,...d}=t;return i.isLoaded?(0,td.jsx)(a,{...d,template:i.template??[]}):(0,td.jsx)(Zg,{children:(0,td.jsx)(UJ.ProgressBar,{})})}var Qg,UJ,td,ime,ame,GJ=p(()=>{"use strict";Qg=l(Ne(),1),UJ=l(nt(),1);TJ();qP();MJ();LJ();JP();td=l(E(),1),{useLoaderData:ime}=rme(ome);ame=async(e,t)=>{try{await(t??Jg(e))}catch(o){if(!t||!(o instanceof uu))throw o;await Jg(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var pQ=l(mI(),1),uQ=l(lo(),1);var yI=l(vt(),1),wI=l(Te(),1),vI=l(_0(),1);S0();var _I=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,wI.select)(yI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&eh(c));return t(a?{...e,path:(0,vI.addQueryArgs)(n,{_embed:"author"})}:e)};var b0=l(H(),1),yr=l(Te(),1),drt=l(od(),1);Cr();import{privateApis as Dme}from"@wordpress/route";import{unlock as Bme}from"@spacepress-admin/admin-toolkit";var sI=l(H(),1),nQ=l(od(),1);Me();var oQ=l(Pe(),1),oI=l(Te(),1),rI=l(vt(),1);import{privateApis as vme}from"@wordpress/route";import{Page as _me,useColorPreference as Sme,unlock as kme}from"@spacepress-admin/admin-toolkit";Me();var on=l(H(),1);ln();var m0=l(od(),1);$e();var Ms=l(nt(),1),YJ=l(vt(),1),fu=l(Pe(),1),g0=l(or(),1),KJ=l(Xw(),1),Ni=l(Te(),1),h0=l(xo(),1),XJ=l(i2(),1);import{NavigableRegion as lme,useColorPreference as cme,Page as dme,unlock as pme,EntityValidityProvider as ume,formatDocumentTitle as qJ,useRouterState as eI,useSiteName as fme}from"@spacepress-admin/admin-toolkit";import{speak as mme}from"@wordpress/a11y";import{privateApis as gme}from"@wordpress/route";var Dc=l(H(),1);to();var _l=l(Pe(),1),Z2=l(Te(),1);$e();no();Me();ln();var A$=l(nt(),1);$e();var S$=l(H(),1),k$=l(nt(),1),R$=l(E(),1);import{privateApis as vce}from"@wordpress/route";import{unlock as _ce}from"@spacepress-admin/admin-toolkit";var{createLink:Sce}=_ce(vce);function kce(e,t){return(0,R$.jsx)(k$.__experimentalItem,{as:"a",ref:t,...e})}var Rce=(0,S$.forwardRef)(kce),Cce=Sce(Rce),pv=Cce;var I$=l(H(),1);ln();to();var fv=l(nt(),1),N$=l(Pe(),1);$e();ln();var C$=l(E(),1);function T2({badge:e}){return e==null||e===""?null:(0,C$.jsx)(dE,{children:String(e)})}var M$=l(ae(),1);$e();var uv={home:ns,dashboard:ns,page:sl,pages:sl,post:pp,verse:pp,book:rp,docs:rp,postContent:rp,postList:fw,list:fw,listView:Yy,table:hm,database:hm,grid:ep,image:Qs,media:Qs,brush:rl,calendar:UR,design:rl,settings:ir,cog:ir,gear:ir,clock:Rw,location:Xy,star:ap,person:dw,mail:Ay,people:al,pin:XC,users:al,plugins:op,postAuthor:dw,comment:Xs,comments:Xs,commentContent:Xs,envelope:Ay,store:yc,commerce:yc,cart:yc,products:yc,globe:Js,globals:Js,shield:sp,starEmpty:ap,identity:sp,lock:FC,mapMarker:Xy,key:MC,tool:ll,tools:ll,chartBar:il,analytics:il,layout:OC,box:HR,archive:If,bell:Af,tag:y5,time:Rw,category:my,code:Ty,file:Dy,wordpress:Sm,styles:lp,navigation:tw,payment:tp,paragraph:ow,"admin-home":ns,"admin-page":sl,"admin-post":pp,"admin-media":Qs,"admin-comments":Xs,"admin-appearance":rl,"admin-plugins":op,"admin-users":al,"admin-tools":ll,"admin-settings":ir,"admin-generic":ir,"admin-site":Js,"admin-site-alt3":Js,"admin-network":Js,"admin-customizer":lp,"admin-links":tw,"book-alt":rp,"chart-bar":il,"chart-area":il,"chart-line":il,"chart-pie":il,"editor-code":Ty,"editor-table":hm,"grid-view":ep,"list-view":Yy,"media-document":Dy,"media-archive":If,"shield-alt":sp,"wordpress-alt":Sm,groups:al,networking:Js,"products-alt":yc,money:tp,"money-alt":tp,art:rl,category_icon:my};function E$(e){let t=e.trim();if(t){if(Object.hasOwn(uv,t))return uv[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(uv,n))return uv[n]}}}var Ece={dashboard:ns,settings:ir,"settings-general":ir,"settings-users":al,"settings-reading":ow,"settings-discussion":Xs,"settings-plugins":op,"settings-tools":ll,"settings-deployments":If,"settings-experiments":ll,page:sl,post:pp,plugins:op,attachment:Qs,media:Qs,comment:Xs,comments:Xs,globals:Js,tools:ll,users:al,"users-identity":sp,classic:Sm,finance:tp};function T$(e){for(let[t,n]of Object.entries(Ece))e(t,{icon:n})}var cs=l(E(),1);function P$(e){return(0,I$.isValidElement)(e)&&(e.type===M$.SVG||e.type==="svg")}function P2(e){if(P$(e))return(0,cs.jsx)(ut,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,cs.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=E$(e);if(P$(t))return(0,cs.jsx)(ut,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,cs.jsx)(fv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function mv(){return(0,cs.jsx)(ut,{icon:(0,N$.isRTL)()?JR:tC})}function hl({icon:e,badge:t,trailing:n,children:o}){return(0,cs.jsxs)(wo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[P2(e),(0,cs.jsx)(fv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,cs.jsx)(T2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var kp=l(E(),1);function qm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,kp.jsx)(hl,{icon:t,badge:o,children:n});return s?(0,kp.jsxs)(A$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:Q("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,kp.jsx)(ut,{icon:OR,size:20})]}):(0,kp.jsx)(pv,{to:r,className:Q("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var O$=l(nt(),1);var gv=l(E(),1);function I2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,gv.jsx)(O$.__experimentalItem,{className:Q("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,gv.jsx)(hl,{icon:n,badge:r,trailing:(0,gv.jsx)(mv,{}),children:o})})}Me();var L$=l(H(),1);ln();var Rp=l(nt(),1);$e();var D$=l(or(),1),B$=l(Te(),1);no();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var sa=l(E(),1),Tce=.2;function N2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,B$.useSelect)(u=>u(Oe).getMenuItems(),[]),d=(0,L$.useMemo)(()=>a.filter(u=>u.parent===t),[a,t]),c=(0,D$.useReducedMotion)();return(0,sa.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,sa.jsx)(Rp.__experimentalItem,{className:Q("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,sa.jsx)(hl,{icon:n,badge:r,trailing:(0,sa.jsx)(ut,{icon:KR,className:Q("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,sa.jsx)(Rp.__unstableAnimatePresence,{initial:!1,children:i&&(0,sa.jsx)(Rp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:Tce,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,sa.jsx)(qm,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var hv=l(E(),1);function M2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,hv.jsx)(pv,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,hv.jsx)(hl,{icon:n,badge:r,trailing:(0,hv.jsx)(mv,{}),children:o})})}ln();to();var Cp=l(nt(),1),bv=l(Pe(),1);$e();var H$=l(or(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var bl=l(E(),1);import{useNavigate as Pce}from"@wordpress/route";var Ice=.3,V$=e=>({x:e==="forward"?100:-100,opacity:0}),Nce={initial:V$,animate:{x:0,opacity:1},exit:V$};function A2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,bv.isRTL)()?Bf:hc,c=(0,H$.useReducedMotion)(),u=Pce(),f=async m=>{m.preventDefault(),await u({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,bl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,bl.jsx)(Cp.__unstableAnimatePresence,{initial:!1,children:(0,bl.jsxs)(Cp.__unstableMotion.div,{custom:o,variants:Nce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:Ice,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,bl.jsxs)(wo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,bl.jsx)(lt,{icon:d,onClick:f,label:(0,bv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,bl.jsx)(Cp.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}ln();to();var F$=l(nt(),1);$e();var Ym=l(Pe(),1),j$=l(Ne(),1),z$=l(Te(),1),U$=l(vt(),1);no();import{Link as Mce}from"@wordpress/route";import{unlock as Ace}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Pn=l(E(),1),{Menu:Ac}=Ace(F$.privateApis);function Oce(){let{currentUser:e,logoutUrl:t}=(0,z$.useSelect)(i=>{let{getCurrentUser:s}=i(U$.store),{getDashboardContext:a}=i(Oe);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,j$.useState)();return(0,Pn.jsx)(Mc.Provider,{delay:0,children:(0,Pn.jsxs)(Mc.Root,{children:[(0,Pn.jsxs)(Ac,{onOpenChange:()=>{},children:[(0,Pn.jsx)(Ac.TriggerButton,{render:(0,Pn.jsx)(Mc.Trigger,{"aria-label":(0,Ym.__)("Account","spacepress-admin"),render:(0,Pn.jsx)(Lo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,Pn.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Pn.jsx)(ut,{size:22,icon:cC})})}),(0,Pn.jsxs)(Ac.Popover,{children:[(0,Pn.jsx)(Ac.Item,{render:(0,Pn.jsx)(Mce,{to:"/profile"}),children:(0,Pn.jsx)(Ac.ItemLabel,{children:(0,Ym.__)("Profile","spacepress-admin")})}),(0,Pn.jsx)(Ac.Item,{render:(0,Pn.jsx)("a",{href:t}),children:(0,Pn.jsx)(Ac.ItemLabel,{children:(0,Ym.__)("Log out","spacepress-admin")})})]})]}),(0,Pn.jsx)(Mc.Popup,{children:(0,Ym.__)("Account","spacepress-admin")})]})})}var W$=Oce;Me();ln();var wv=l(Te(),1),wl=l(Pe(),1),gG=l(vt(),1),hG=l(xv(),1);$e();var Ip=l(q$(),1),bG=l(Xw(),1),G2=l(_0(),1);Xm();import{SiteIconLink as qce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var ds=l(E(),1),Yce={displayShortcut:Ip.displayShortcut.primary("k"),ariaKeyShortcut:Ip.rawShortcut.primary("k"),label:Ip.shortcutAriaLabel.primary("k")};function Kce(){let{homeUrl:e,siteTitle:t}=(0,wv.useSelect)(a=>{let{getEntityRecord:d}=a(gG.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,G2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,wv.useDispatch)(bG.store),o=(0,wl.__)("Open command palette","spacepress-admin"),r=yl(),i,s;return r?r==="/"?(i={href:W2(e,r),"aria-label":(0,wl.__)("Back to site","spacepress-admin")},s=(0,wl.__)("\u2190 Back to site","spacepress-admin")):(i={href:W2(e,r),"aria-label":(0,wl.sprintf)((0,wl.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,G2.filterURLForDisplay)(e):"/"),(0,ds.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,ds.jsx)(qce,{to:"/","aria-label":(0,wl.__)("Go to the Dashboard","spacepress-admin")}),(0,ds.jsx)(Cm,{...i,className:Q("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,ds.jsxs)("span",{children:[(0,ds.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,hG.decodeEntities)(t)}),(0,ds.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,ds.jsx)(zr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,ds.jsx)(lt,{variant:"minimal",tone:"neutral",icon:xc,onClick:()=>n(),size:"compact",label:o,shortcut:Yce})})]})}var xG=Kce;var Zm=l(H(),1),vG=l(Te(),1);no();import{useMatches as Zce}from"@spacepress-admin/admin-toolkit";var yG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},Xce=(e,t,n)=>{if(!n||n===e)return!1;let o=yG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},vv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=yG(e),r=null,i=0;for(let s of t)s.to&&Xce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Np=(e,t)=>e?t.find(n=>n.id===e):void 0,q2=(e,t)=>{let n=Np(Np(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:q2(n.id,t)},wG=(e,t)=>{let n=Np(Np(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},Y2=(e,t)=>{let n=Np(e,t);if(n)return n.parent_type==="submenu"?n.id:Y2(Np(n.parent,t)?.id,t)};var Jce=(e,t)=>{if(e)return e.parent_type==="drilldown"?q2(e.id,t):Y2(e.id,t)},K2=(e,t)=>{let n=vv(e,t);return[Jce(n,t),wG(n?.id,t)]};function _G(){let e=Zce(),t=(0,vG.useSelect)(a=>a(Oe).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Zm.useState)(()=>K2(n,t)[0]),[i,s]=(0,Zm.useState)(()=>K2(n,t)[1]);return(0,Zm.useEffect)(()=>{let[a,d]=K2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}ln();var kG=l(nt(),1);$e();var vl=l(Pe(),1);import{Link as Qce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var bi=l(E(),1),ede={info:IC,warning:$R,star:h5,bell:Af},SG={primary:"solid",secondary:"outline",link:"minimal"},tde={info:(0,vl.__)("Information","spacepress-admin"),warning:(0,vl.__)("Warning","spacepress-admin"),urgent:(0,vl.__)("Urgent","spacepress-admin"),error:(0,vl.__)("Error","spacepress-admin")},nde={info:"info",warning:"warning",urgent:"error",error:"error"};function RG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?ede[e.icon]:void 0,n=e.action?.style&&SG[e.action.style]?SG[e.action.style]:"outline";return(0,bi.jsx)(kG.Notice,{status:nde[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,bi.jsxs)(zr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,bi.jsx)(ut,{icon:t,size:24,"aria-label":(0,vl.sprintf)((0,vl.__)("%s notification","spacepress-admin"),tde[e.severity]||e.severity)}),(0,bi.jsxs)(zr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,bi.jsxs)(zr,{direction:"column",children:[(0,bi.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,bi.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,bi.jsx)(Lo,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,bi.jsx)(Qce,{to:e.action.url}),children:e.action.text})]})]})})}var CG=l(H(),1);to();var _v=l(Pe(),1),Sv=l(nt(),1),Lc=l(E(),1);import{Page as ode}from"@spacepress-admin/admin-toolkit";var ca=class extends CG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Lc.jsx)(ode,{title:(0,_v.__)("Something went wrong","spacepress-admin"),children:(0,Lc.jsxs)(wo,{direction:"column",gap:4,align:"flex-start",children:[(0,Lc.jsx)("div",{style:{width:"100%"},children:(0,Lc.jsx)(Sv.Notice,{status:"error",isDismissible:!1,children:(0,_v.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Lc.jsx)(Sv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,_v.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var kv=l(H(),1);ln();var EG=l(Te(),1),Rv=l(Pe(),1),TG=l(nt(),1);no();var gn=l(E(),1);import{Link as rde,useNavigate as ide}from"@wordpress/route";import{unlock as sde}from"@spacepress-admin/admin-toolkit";var{Menu:Gr}=sde(TG.privateApis);function PG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function IG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!PG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function ade(e){if(!(e.callback||!e.to))return PG(e)?(0,gn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,gn.jsx)(rde,{to:e.to})}function lde(e,t){return(0,gn.jsx)(Gr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:IG(e,t),children:e.label?(0,gn.jsx)(Gr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function cde(e,t){return(0,gn.jsxs)(kv.default.Fragment,{children:[(0,gn.jsx)(Gr.Separator,{}),(0,gn.jsxs)(Gr.Group,{children:[e.label&&(0,gn.jsx)(Gr.GroupLabel,{children:e.label}),X2(e.children,t)]})]},`group-${e.id}`)}function dde(e,t){return(0,gn.jsxs)(Gr,{children:[(0,gn.jsx)(Gr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,gn.jsx)(Gr.ItemLabel,{children:e.label})}),(0,gn.jsx)(Gr.Popover,{children:X2(e.children,t)})]},`submenu-${e.id}`)}function X2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?cde({...n,children:o},t):dde({...n,children:o},t):lde(n,t)})}function pde({icon:e,item:t}){let[n,o]=(0,kv.useState)(!1),r=IG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,gn.jsx)(lt,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,Rv.sprintf)((0,Rv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:ade(t)})}function ude({parent:e,icon:t,label:n}){let o=(0,EG.useSelect)(s=>s(Oe).getMetaMenuItems(e),[e]),r=o.length,i=ide();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,gn.jsx)(pde,{icon:t,item:o[0]}):(0,gn.jsxs)(Gr,{children:[(0,gn.jsx)(Gr.TriggerButton,{render:(0,gn.jsx)(lt,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,gn.jsx)(Gr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:X2(o,i)})]})}var NG=ude;var en=l(E(),1),MG=["home","content","commerce","data","site","extensions"],AG={content:(0,_l.__)("Content","spacepress-admin"),commerce:(0,_l.__)("Commerce","spacepress-admin"),data:(0,_l.__)("Data","spacepress-admin"),site:(0,_l.__)("Manage","spacepress-admin"),extensions:(0,_l.__)("Extensions","spacepress-admin"),system:(0,_l.__)("System","spacepress-admin")};function fde(e,t){return t||(e in AG?AG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function mde(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:fde(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!MG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...MG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function gde(){let e=(0,Z2.useSelect)(b=>b(Oe).getCurrentNudge(),[]),[t,n]=(0,Dc.useState)(),[o,r,i,s]=_G(),a=(0,Z2.useSelect)(b=>b(Oe).getMenuItems(),[]),d=(0,Dc.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",u=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Dc.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Dc.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,en.jsx)(N2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,en.jsx)(I2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:u,children:b.label},b.id):b.parent_type==="submenu"?(0,en.jsx)(M2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,en.jsx)(qm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),y=(0,Dc.useMemo)(()=>d?null:mde(m),[d,m]);return(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,en.jsx)(xG,{}),(0,en.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,en.jsx)(A2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:u,content:y?(0,en.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:y.map(b=>(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,en.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,en.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,en.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,en.jsx)(ca,{children:(0,en.jsx)(RG,{nudge:e})}),(0,en.jsx)(wo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,en.jsxs)(wo,{direction:"row",align:"center",justify:"space-between",children:[(0,en.jsx)(W$,{}),(0,en.jsx)(wo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,en.jsx)(NG,{parent:"wp-logo",icon:Xf,label:(0,_l.__)("Help","spacepress-admin")})})]})})]})}var J2=gde;var Vc=l(Xw(),1),Hc=l(Ne(),1),Ap=l(Pe(),1);Cv();var Ev=l(Te(),1);import{useNavigate as bde}from"@wordpress/route";no();function xde(){let e=bde(),t=(0,Ev.useSelect)(o=>o(Oe).getMenuItems(),[]);return{commands:(0,Hc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Ap._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Ap.sprintf)((0,Ap.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:P2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,u=c?c.to:a.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function DG(){return(0,Vc.useCommandLoader)({name:"spacepress-admin/navigate",hook:xde}),null}function BG(){let e=(0,Ev.useRegistry)(),t=Mp(),n=(0,Hc.useRef)(!1);(0,Hc.useLayoutEffect)(()=>LG(()=>{n.current=!0,e.dispatch(Vc.store).open()}),[e]),(0,Hc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Vc.store).isOpen()?n.current||(e.dispatch(Vc.store).close(),Bc("palette")):n.current=!1},Vc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var Tv=l(Te(),1),VG="core",tT=!1;async function nT(){if(!tT){tT=!0;try{await(0,Tv.resolveSelect)(VG).getPostTypes({per_page:-1})}catch{tT=!1}}}function yde(){try{let t=(0,Tv.select)(VG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var wde=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function vde(e,t){let n=t.filter(o=>o.slug!=="product");return wde.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function _de(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Sde(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=_de(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function oT(e,t){try{let n=yde(),o=e.flatMap(i=>vde(i.path,n));return{menuItems:Sde(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}no();var rT=l(Ne(),1);la();var HG=l(Te(),1),FG=l(vt(),1);import{useEntityValidity as kde}from"@spacepress-admin/admin-toolkit";function Pv(){let{isEntityValid:e,documentChanges:t}=kde(),n=(0,HG.useSelect)(i=>i(FG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function iT(){let{isDirty:e}=Pv();return(0,rT.useEffect)(()=>{iG(e)},[e]),(0,rT.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Op=l(H(),1);import{unlock as Rde}from"@spacepress-admin/admin-toolkit";import{privateApis as Cde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var sT=l(E(),1),{useRouterState:Ede}=Rde(Cde),Tde=150;function aT(){let{isLoading:e,isTransitioning:t}=Ede({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Op.useState)(0),[r,i]=(0,Op.useState)(!1);return(0,Op.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},Tde);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Op.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,sT.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,sT.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}la();ln();to();var mT=l(vt(),1),Fc=l(Te(),1),ZG=l(Ma(),1),qr=l(Pe(),1);$e();var JG=l(xo(),1),us=l(H(),1);import{errorMessage as Mde,getNoticeFromSettledResults as Ade,saveDirtyEntitiesSettled as Ode,useBlocker as Lde,useRouter as Dde}from"@spacepress-admin/admin-toolkit";yi();var Yr=l(E(),1),Bde={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function gT(){let e=Dde(),t=(0,Fc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=Pv(),{clearEntityRecordEdits:s}=(0,Fc.useDispatch)(mT.store),{createErrorNotice:a}=(0,Fc.useDispatch)(JG.store),d=(0,Fc.useSelect)(I=>i.some(P=>I(mT.store).isSavingEntityRecord(P.kind,P.name,P.key)),[i]),[c,u]=(0,us.useState)(!1),f=(0,us.useRef)(!1),m=(0,us.useRef)(!1),g=(0,us.useRef)(i),h=(0,us.useRef)(o);h.current=o;let y=(0,us.useRef)(!1);y.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=Lde({shouldBlockFn:({current:I,next:P})=>h.current&&I.pathname!==P.pathname&&!(y.current&&$G(I.pathname,P.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,us.useEffect)(()=>e.subscribe("onResolved",({toLocation:I})=>{if(WG(I.pathname)||qG(),!!m.current){for(let P of g.current)P.key!==void 0&&s(P.kind,P.name,P.key);m.current=!1,g.current=[]}}),[s,e]);let w=n?(0,qr.__)("Save changes before leaving?","spacepress-admin"):(0,qr.__)("Fix errors before leaving?","spacepress-admin"),S=n?(0,qr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,qr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,qr.__)("Discard changes","spacepress-admin"),_=n?uT()?(0,qr.__)("Save Version","spacepress-admin"):(0,qr.__)("Save changes","spacepress-admin"):(0,qr.__)("Continue editing","spacepress-admin"),R=I=>void a(I,{...Bde,icon:(0,Yr.jsx)(ut,{icon:xC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,Yr.jsx)(yo.Root,{open:!0,title:w,onOpenChange:I=>{I||C()},children:(0,Yr.jsxs)(yo.Popup,{children:[(0,Yr.jsxs)(yo.Header,{children:[(0,Yr.jsx)(yo.Heading,{}),(0,Yr.jsx)(yo.CloseIcon,{})]}),(0,Yr.jsx)("p",{children:S}),(0,Yr.jsxs)(yo.Footer,{children:[(0,Yr.jsx)(Lo,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,ZG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,Yr.jsx)(Lo,{loading:n&&b,disabled:b,loadingAnnouncement:(0,qr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,u(!0),m.current=!1,g.current=[];try{let I=uT();if(I){await I()&&x.proceed();return}let P=await Ode({registry:t,dirtyEntityRecords:i});if(r?.dirty&&P.push(...await Promise.allSettled([r.save()])),P.every(k=>k.status==="fulfilled")){x.proceed();return}let L=Ade({results:P,messages:{error:(0,qr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});L.kind==="error"&&R(L.message)}catch(I){R(Mde(I,(0,qr.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:_})]})]})}):null}var Xe=l(E(),1),hme=(0,on.lazy)(()=>import("@spacepress-admin/ai-agent")),bme=(0,on.lazy)(()=>Promise.resolve().then(()=>(GJ(),$J))),{Outlet:QP,useLoaderData:ZJ}=pme(gme),xme=.2,mu=(0,on.createContext)("");function yme(e){let t=(0,on.useRef)(!1),n=eI({select:m=>m.location.pathname}),o=ZJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=fme(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,Ni.useSelect)(m=>({labels:!a&&i?m(YJ.store).getPostType(i)?.labels:void 0,menuItems:m(Oe).getMenuItems()}),[a,i]),{fullTitle:u,leafTitle:f}=(0,on.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=vv(n,c);if(m){let y=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:qJ(m,y,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(y=>y.id===g.parent)?.label:void 0;return{fullTitle:qJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,on.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,on.useEffect)(()=>{f&&rG(f)},[f]),(0,on.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&mme(f,"assertive")},[f])}function wme(){let e=(0,Ni.useSelect)(b=>b(Oe).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=cme(),n=(0,g0.useViewportMatch)("medium","<"),[o,r]=(0,on.useState)(!1),i=(0,Ms.__unstableUseNavigateRegions)(),s=(0,g0.useReducedMotion)(),a=eI({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=eI({select:b=>b.location.pathname});yme(a),DG(),BG();let{createErrorNotice:c}=(0,Ni.useDispatch)(h0.store);function u(b){c((0,fu.sprintf)((0,fu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=ZJ({from:a})??{};(0,on.useEffect)(()=>{r(!1)},[d,n]);let m=hi(),g=f?.isPreview&&n&&!m;(0,on.useEffect)(()=>{oG(d)},[d]),(0,on.useEffect)(()=>{if(!e)return;let b=!0,x;return nT(),import("@spacepress-admin/ai-agent").then(({store:w})=>{b&&(x=w,(0,Ni.dispatch)(w).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>oT((0,Ni.select)(Oe).getRoutes(),(0,Ni.select)(Oe).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,Ni.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Xe.jsx)(lt,{variant:"minimal",tone:"neutral",icon:zC,onClick:()=>r(!0),label:(0,fu.__)("Open sidebar","spacepress-admin"),size:"compact"}),y={type:"tween",duration:s?0:xme,ease:"easeOut"};return(0,Xe.jsx)(Ms.SlotFillProvider,{children:(0,Xe.jsxs)(ume,{children:[(0,Xe.jsxs)(m0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Xe.jsx)(aT,{}),(0,Xe.jsxs)(m0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Xe.jsx)(dme.SidebarToggleFill,{children:h}),(0,Xe.jsx)(iT,{}),(0,Xe.jsx)(gT,{}),(0,Xe.jsx)(KJ.CommandMenu,{}),(0,Xe.jsx)(h0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Xe.jsx)("div",{...i,ref:i.ref,className:Q("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Xe.jsx)(Ms.__unstableAnimatePresence,{children:n&&o&&(0,Xe.jsx)(Ms.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:y,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Xe.jsx)(Ms.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Xe.jsx)(Ms.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:y,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Xe.jsx)(J2,{})})}),!n&&!m&&(0,Xe.jsx)(lme,{ariaLabel:(0,fu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Xe.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Xe.jsx)(J2,{})})}),(0,Xe.jsx)(mu.Provider,{value:"base",children:(0,Xe.jsx)(QP,{})}),(0,Xe.jsx)(mu.Provider,{value:"stage",children:(0,Xe.jsx)(QP,{})}),(0,Xe.jsx)(mu.Provider,{value:"inspector",children:(0,Xe.jsx)(QP,{})}),f&&(0,Xe.jsx)(m0.ThemeProvider,{color:t.app,children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Xe.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Xe.jsx)("div",{className:Q("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Xe.jsx)(ca,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(bme,{currentRouteId:a})})})})]})})]})})]})]}),(0,Xe.jsx)(XJ.PluginArea,{onError:u}),e&&(0,Xe.jsx)(ca,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(hme,{})})})]})})}var tI=wme;qP();JP();function JJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Tp();la();Xm();var xr=l(E(),1),{createRootRoute:Rme,createRoute:QJ,createRouter:Cme,createLazyRoute:Eme,createBrowserHistory:rQ,useLoaderData:Tme,parseHref:iQ}=kme(vme),gu=e=>import(e);function iI({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Sme();return(0,xr.jsx)(nQ.ThemeProvider,{color:n.app,children:(0,xr.jsx)("div",{className:Q("spacepress-admin-layout__surface",t),children:(0,xr.jsx)(ca,{children:e})})})}function Pme(){let e=(0,sI.useContext)(mu);if(!e)return(0,xr.jsx)(tI,{});if(e==="stage")return(0,xr.jsx)(iI,{wrapperClassname:"is-stage",children:(0,xr.jsx)(_me,{children:(0,xr.jsx)(Zg,{children:(0,xr.jsx)("h1",{children:(0,oQ.__)("Route not found","spacepress-admin")})})})})}var nI=Rme({component:tI,loader:async()=>{await Promise.all([(0,oI.resolveSelect)(rI.store).getEntityRecord("root","__unstableBase"),(0,oI.resolveSelect)(rI.store).getCurrentUser()])}});function eQ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=Jg(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function Ime(e,t){return function(){let{inspector:o}=Tme({from:e})??{};switch((0,sI.useContext)(mu)){case"inspector":return t.inspector&&o?(0,xr.jsx)(iI,{wrapperClassname:"is-inspector",children:(0,xr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,xr.jsx)(iI,{wrapperClassname:"is-stage",children:(0,xr.jsx)(t.stage,{})}):null}return null}}var tQ=({search:e})=>({search:e});function Nme(e,t,n){return n?e.lazy(()=>gu(n).then(o=>Eme(t)({component:Ime(t,o)}))):e}var Mme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?QJ({getParentRoute:()=>nI,loaderDeps:tQ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await gu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await gu(o);if(s)return eQ({...n,...s})(i)}}):QJ({getParentRoute:()=>nI,loaderDeps:tQ,path:n.path,loader:eQ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return Nme(r,n.path,n.content_module)});return nI.addChildren(t)};function sQ(e){let t=yl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Ep(n)}function Ame(e){return rQ({parseLocation:()=>{let t=new URL(window.location.href),n=$2(H2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return iQ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of V2())o.set(r,i);return sQ(`${window.location.pathname}?${o}`)}})}function Ome(){let e=hi();return rQ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=$2(e?H2(t):t);return iQ(n,window.history.state)},createHref:e?nG:sQ})}function Lme(e){if(!yl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,yv(i),s),e.replace=(r,i,s)=>o(r,yv(i),s),e}var aQ=(e=[])=>{let t=Mme(e),{mountPath:n}=Oc(),o=JJ(window.location.pathname,n)==="browser"?Ome():Ame(n),r=Lme(o);return Cme({context:{returnPath:yl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Pme,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Tp();la();Xm();no();var lQ=l(Te(),1);no();var dQ=l(E(),1);function cQ(){let t=(0,lQ.useSelect)(r=>r(Oe).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,dQ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var hu=l(E(),1),{RouterProvider:Vme}=Bme(Dme);uQ.default.use(_I);function Hme(){let e=(0,yr.useSelect)(n=>n(Oe).getRoutes(),[]),t=(0,b0.useMemo)(()=>aQ(e),[e]);return(0,hu.jsx)(Vme,{router:t})}async function Fme(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};cG(a),sG(a),mG(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:u}=await gu(c.route_module);return{...c,...u}}return c})),e.forEach((0,yr.dispatch)(Oe).registerRoute),t.forEach(c=>{(0,yr.dispatch)(Oe).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,yr.dispatch)(Oe).registerSiteHubHelpMenuItem(c.id,c)}),T$((0,yr.dispatch)(Oe).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let u=await gu(c);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${c}:`,u)}})),r?.dashboard_widget_types&&(0,yr.dispatch)(Oe).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,yr.dispatch)(Oe).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,yr.dispatch)(Oe).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,pQ.createRoot)(s);return d.render((0,hu.jsxs)(b0.StrictMode,{children:[(0,hu.jsx)(Hme,{}),(0,hu.jsx)(cQ,{})]})),()=>{d.unmount();for(let c of e)(0,yr.dispatch)(Oe).unregisterRoute(c.path);for(let c of t)(0,yr.dispatch)(Oe).unregisterMenuItem(c.id);for(let c of n)(0,yr.dispatch)(Oe).unregisterSiteHubHelpMenuItem(c.id)}}var jme=Fme;var As=l(Te(),1);no();function zme(e,t){(0,As.dispatch)(Oe).updateMenuItem(e,t)}function Ume(e){(0,As.dispatch)(Oe).unregisterSiteHubHelpMenuItem(e)}function Wme(e){(0,As.dispatch)(Oe).setNudges(e)}function $me(e){(0,As.dispatch)(Oe).registerDashboardNotice(e)}function Gme(e){(0,As.dispatch)(Oe).unregisterDashboardNotice(e)}function qme(e,t){(0,As.dispatch)(Oe).updateDashboardNotice(e,t)}function Yme(e){(0,As.dispatch)(Oe).registerModal(e)}function Kme(e){(0,As.dispatch)(Oe).unregisterModal(e)}function Xme(e){(0,As.dispatch)(Oe).setDashboardContext(e)}no();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Tp();la();export{oT as buildSitemapData,jme as init,hi as isEmbedded,nT as preloadSitemapData,$me as registerDashboardNotice,Yme as registerModal,Xme as setDashboardContext,Wme as setNudges,Oc as siteConfig,Oe as store,Gme as unregisterDashboardNotice,Kme as unregisterModal,Ume as unregisterSiteHubHelpMenuItem,qme as updateDashboardNotice,zme as updateMenuItem};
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
