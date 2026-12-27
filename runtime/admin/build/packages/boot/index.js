import '__i18n__';
var kQ=Object.create;var S0=Object.defineProperty;var RQ=Object.getOwnPropertyDescriptor;var CQ=Object.getOwnPropertyNames;var EQ=Object.getPrototypeOf,TQ=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var wt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),$t=(e,t)=>{for(var n in t)S0(e,n,{get:t[n],enumerable:!0})},PQ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of CQ(t))!TQ.call(e,r)&&r!==n&&S0(e,r,{get:()=>t[r],enumerable:!(o=RQ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?kQ(EQ(e)):{},PQ(t||!e||!e.__esModule?S0(n,"default",{value:e,enumerable:!0}):n,e));var Er=wt((rge,gI)=>{"use strict";gI.exports=window.ReactDOM});var bI=wt(_0=>{"use strict";var hI=Er();_0.createRoot=hI.createRoot,_0.hydrateRoot=hI.hydrateRoot;var ige});var lo=wt((age,xI)=>{"use strict";xI.exports=window.wp.apiFetch});var vt=wt((lge,yI)=>{"use strict";yI.exports=window.wp.coreData});var Te=wt((cge,wI)=>{"use strict";wI.exports=window.wp.data});var k0=wt((dge,vI)=>{"use strict";vI.exports=window.wp.url});function ih(e){return e!=="attachment"&&!e.startsWith("wp_")}var R0=p(()=>{"use strict"});var H=wt((mge,CI)=>{"use strict";CI.exports=window.React});var id=wt((gge,EI)=>{"use strict";EI.exports=window.wp.theme});var Na=wt((hge,TI)=>{"use strict";TI.exports=window.wp.hooks});function As(e){return C0.add(e),()=>{C0.delete(e)}}function II(e){return E0.add(e),()=>{E0.delete(e)}}function sd(e){let t=e.key===Ms?{tab:Su,...Ai}:{tab:Su,away:!0,versions:Ai.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Ms?e.selection:ah,spacepress:t}})}function IQ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Ma.get(a)?.doc===n)return Ma.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:ah,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(u,f)=>{if(u!=="editorState")return c(u,f);a===Ms&&(d.selection=f?.selection??ah,sd(d))},o.on("change",_u),n.on("afterTransaction",({origin:u,changed:f})=>{if(f.size&&d.changes++,u instanceof i.UndoManager&&f.size)for(let m of E0)m(a)}),Ma.set(a,d),sd(d),_u(),d}function I0(e){if(e===Ms)return;let t=Zo(Ms);Ms=e,Ai={versions:Ai.versions};for(let n of[t,Zo(e)])n&&(n.selection=ah,sd(n));_u()}function N0(e){Ai={...Ai,...e};let t=Zo(Ms);t&&sd(t)}function M0(){Ai={...Ai,versions:Date.now()};for(let e of Ma.values())sd(e)}function NI(){Ai={...Ai,notes:Date.now()};let e=Zo(Ms);e&&sd(e)}async function MI(){let e=()=>Array.from(Ma.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function AI(e){let t=Ma.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function OI(e){let t=Array.from(Zo(Ms)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)T0.set(n,n===Su||e.includes(n)?0:(T0.get(n)??0)+1);_u()}function lh(e){ku.has(e)||(ku.add(e),LI.has(e)||Ma.get(e)?.leave(),_u())}function Aa(e,t){let n=Zo(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(T0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var PI,P0,ah,Ma,C0,E0,Ms,Ai,Su,Ru,Tn,Zo,_u,T0,ku,LI,A0,sh,Jo=p(()=>{"use strict";PI=l(lo(),1),P0=l(Na(),1),ah={type:"none"},Ma=new Map,C0=new Set,E0=new Set,Ms=null,Ai={},Su=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),Ru=()=>!!window.__experimentalEnableRealTimeCollaboration,Tn=e=>{let t=window._wpCollaborationDisabledPostTypes;return Ru()&&!(Array.isArray(t)&&t.includes(e))},Zo=e=>e===null?void 0:Ma.get(e),_u=()=>{for(let e of C0)e()};(0,P0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=IQ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),ku.has(o.key)&&o.leave()}),r}),100);(0,P0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));T0=new Map;ku=new Set,LI=new Set,A0=e=>ku.has(e);sh=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");PI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=sh(i);s&&LI.add(s)}let o=({room:i})=>!ku.has(sh(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:u})=>u)).map(sh);if(a!==403||!c.some(Boolean))throw s;for(let u of c)u&&lh(u);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>sh(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:u})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:u},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function DI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=DI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function NQ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=DI(e))&&(o&&(o+=" "),o+=t);return o}var Z,Ae=p(()=>{"use strict";Z=NQ});var Pe=wt((yge,BI)=>{"use strict";BI.exports=window.wp.i18n});function gt(e,t){let n=HI.useRef(VI);return n.current===VI&&(n.current=e(t)),n}var HI,VI,Gn=p(()=>{"use strict";"use client";HI=l(H(),1),VI={}});function Co(e,t,n,o){let r=gt(jI).current;return MQ(r,e,t,n,o)&&zI(r,[e,t,n,o]),r.callback}function FI(e){let t=gt(jI).current;return AQ(t,e)&&zI(t,e),t.callback}function jI(){return{callback:null,cleanup:null,refs:[]}}function MQ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function AQ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function zI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Fl=p(()=>{"use strict";Gn()});function ad(e){return OQ>=e}var UI,OQ,ch=p(()=>{"use strict";UI=l(H(),1),OQ=parseInt(UI.version,10)});function O0(e){if(!WI.isValidElement(e))return null;let t=e,n=t.props;return(ad(19)?n?.ref:t.ref)??null}var WI,$I=p(()=>{"use strict";WI=l(H(),1);ch()});function Cu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var L0=p(()=>{"use strict"});function Ze(){}var Tr,Je,Gt=p(()=>{"use strict";Tr=Object.freeze([]),Je=Object.freeze({})});function GI(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var qI=p(()=>{"use strict"});function YI(e,t){return typeof e=="function"?e(t):e}var KI=p(()=>{"use strict"});function XI(e,t){return typeof e=="function"?e(t):e}var ZI=p(()=>{"use strict"});function Rt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return dh(t);let i=dh(e);return t&&(i=Eu(i,t)),n&&(i=Eu(i,n)),o&&(i=Eu(i,o)),r&&(i=Eu(i,r)),i}function QI(e){if(e.length===0)return JI;if(e.length===1)return dh(e[0]);let t=dh(e[0]);for(let n=1;n<e.length;n+=1)t=Eu(t,e[n]);return t}function dh(e){return t4(e)?{...e(JI)}:LQ(e)}function Eu(e,t){return t4(t)?t(e):DQ(e,t)}function LQ(e){let t={...e};for(let n in t){let o=t[n];e4(n,o)&&(t[n]=n4(o))}return t}function DQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=Cu(e.style,o);break}case"className":{e[n]=D0(e.className,o);break}default:e4(n,o)?e[n]=BQ(e[n],o):e[n]=o}}return e}function e4(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function t4(e){return typeof e=="function"}function BQ(e,t){return t?e?(...n)=>{let o=n[0];if(o4(o)){let i=o;Tu(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:n4(t):e}function n4(e){return e&&((...t)=>{let n=t[0];return o4(n)&&Tu(n),e(...t)})}function Tu(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function D0(e,t){return t?e?t+" "+e:t:e}function o4(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var JI,r4=p(()=>{"use strict";L0();JI={}});var Oa=p(()=>{"use strict";r4()});function we(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=jQ(o));let r=VQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??Je;return zQ(e,o,r,i)}function VQ(e,t,n){let{className:o,style:r}=e,{state:i=Je,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,u=c?YI(o,i):void 0,f=c?XI(r,i):void 0,m=c?GI(i,d):Je,g=c&&a?HQ(a):void 0,h=c?Cu(m,g)??{}:Je;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=FI([h.ref,O0(n),...s]):h.ref=Co(h.ref,O0(n),s):Co(null,null)),c?(u!==void 0&&(h.className=D0(h.className,u)),f!==void 0&&(h.style=Cu(h.style,f)),h):Je}function HQ(e){return Array.isArray(e)?QI(e):Rt(void 0,e)}function jQ(e){if(e?.$$typeof!==FQ)return e;let t=La.Children.toArray(e)[0];return La.isValidElement(t)?t:e}function zQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=Rt(n,t.props);return r.ref=n.ref,La.cloneElement(t,r)}return UQ(e,n)}function UQ(e,t){return e==="button"?(0,B0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,B0.createElement)("img",{alt:"",...t,key:t.key}):La.createElement(e,t)}var La,B0,FQ,Ye=p(()=>{"use strict";La=l(H(),1);Fl();$I();L0();Gt();qI();KI();ZI();Oa();B0=l(H(),1);FQ=Symbol.for("react.lazy")});function WQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var $Q,rt,xn=p(()=>{"use strict";$Q=WQ("https://base-ui.com/production-error","Base UI"),rt=$Q});var E=wt(($ge,i4)=>{"use strict";i4.exports=window.ReactJSXRuntime});var GQ,Pu,V0=p(()=>{"use strict";GQ=l(H(),1),Pu={...GQ}});function te(e){let t=gt(YQ).current;return t.next=e,qQ(t.effect),t.trampoline}function YQ(){let e={next:void 0,callback:KQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function KQ(){}var H0,qQ,ut=p(()=>{"use strict";"use client";V0();Gn();H0=Pu.useInsertionEffect,qQ=H0&&H0!==Pu.useLayoutEffect?H0:e=>e()});var s4,XQ,K,Fe=p(()=>{"use strict";"use client";s4=l(H(),1),XQ=()=>{},K=typeof document<"u"?s4.useLayoutEffect:XQ});function ld(e){a4.useEffect(e,Tr)}var a4,ph=p(()=>{"use strict";"use client";a4=l(H(),1);Gt()});function co(){let e=gt(Pr.create).current;return ld(e.disposeEffect),e}var uh,the,F0,fh,Pr,Oi=p(()=>{"use strict";"use client";Gn();ph();uh=null,the=globalThis.requestAnimationFrame,F0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},fh=new F0,Pr=class e{static create(){return new e}static request(t){return fh.request(t)}static cancel(t){return fh.cancel(t)}currentId=uh;request(t){this.cancel(),this.currentId=fh.request(()=>{this.currentId=uh,t()})}cancel=()=>{this.currentId!==uh&&(fh.cancel(this.currentId),this.currentId=uh)};disposeEffect=()=>this.cancel}});function si(e){return e==null?e:"current"in e?e.current:e}var j0=p(()=>{"use strict"});function z0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var l4=p(()=>{"use strict"});var Ue={};$t(Ue,{endingStyle:()=>Iu,startingStyle:()=>jl});var jl,Iu,mh=p(()=>{"use strict";jl="data-starting-style",Iu="data-ending-style"});function ZQ(e){if(!gh){let t=[];gh=t,queueMicrotask(()=>{gh=null,U0.flushSync(()=>{for(let n of t)n()})})}gh.push(e)}function cd(e,t=!1,n=!1){let o=co();return te((r,i=null)=>{o.cancel();let s=si(e);if(s==null)return;let a=s,d=()=>{if(!n){U0.flushSync(r);return}ZQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(z0(a).map(u=>u.finished.then(Ze))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(z0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let u=jl;if(!a.hasAttribute(u)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(u)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var U0,gh,hh=p(()=>{"use strict";"use client";U0=l(Er(),1);Oi();ut();Gt();j0();l4();mh();gh=null});function Eo(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=te(i),a=cd(o,n,r);c4.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var c4,Da=p(()=>{"use strict";"use client";c4=l(H(),1);ut();hh()});var JQ,QQ,To,sn=p(()=>{"use strict";mh();JQ={[jl]:""},QQ={[Iu]:""},To={transitionStatus(e){return e==="starting"?JQ:e==="ending"?QQ:null}}});function Li(e,t=!1,n=!1,o=!1){let[r,i]=W0.useState(e&&t?"idle":void 0),[s,a]=W0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=Pr.request(()=>{i("ending")});return()=>{Pr.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=Pr.request(()=>{i(void 0)});return()=>{Pr.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=Pr.request(()=>{i("idle")});return()=>{Pr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var W0,dd=p(()=>{"use strict";"use client";W0=l(H(),1);Fe();Oi()});var pd=p(()=>{"use strict";Gt()});function Ct(){let e=gt(po.create).current;return ld(e.disposeEffect),e}var Nu,po,qn=p(()=>{"use strict";"use client";Gn();ph();Nu=0,po=class e{static create(){return new e}currentId=Nu;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Nu,n()},t)}isStarted(){return this.currentId!==Nu}clear=()=>{this.currentId!==Nu&&(clearTimeout(this.currentId),this.currentId=Nu)};disposeEffect=()=>this.clear}});var d4=p(()=>{"use strict"});var khe,Rhe,p4=p(()=>{"use strict";sn();khe=Ue.startingStyle,Rhe=Ue.endingStyle});var u4=p(()=>{"use strict";d4();p4()});var Ne=wt((Ehe,f4)=>{"use strict";f4.exports=window.wp.element});function G0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oee(document)),e.__wpStyleRuntime}function nee(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$0}]`))if(n.getAttribute($0)===t)return!0;return!1}function m4(e,t,n){if(!e.head)return;let o=G0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(nee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function oee(e){let t=G0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)m4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ree(e,t){let n=G0();n.styles.set(e,t);for(let o of n.documents.keys())m4(o,e,t)}var $0,Yn,Os=p(()=>{"use strict";$0="data-wp-hash";typeof process>"u",ree("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Yn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function Y0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&see(document)),e.__wpStyleRuntime}function iee(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${q0}]`))if(n.getAttribute(q0)===t)return!0;return!1}function g4(e,t,n){if(!e.head)return;let o=Y0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(iee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function see(e){let t=Y0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)g4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function aee(e,t){let n=Y0();n.styles.set(e,t);for(let o of n.documents.keys())g4(o,e,t)}var q0,yn,Di=p(()=>{"use strict";q0="data-wp-hash";typeof process>"u",aee("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');yn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Ul({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=zl.useRef(e!==void 0),[i,s]=zl.useState(()=>t),a=r&&e!==void 0?e:i,d=zl.useCallback(c=>{r||s(c)},[]);return[a,d]}var zl,bh=p(()=>{"use strict";"use client";zl=l(H(),1)});function h4(){return xh.useContext(K0)}var xh,K0,X0=p(()=>{"use strict";"use client";xh=l(H(),1),K0=xh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function yh(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=te(r),[,s]=Ls.useState(0),a=gt(cee).current,d=gt(lee).current,c=Ls.useRef(0),u=Ls.useRef(!0),f=Ls.useRef(null),m=Ls.useRef(null),g=te(()=>{u.current||(u.current=!0,s(S=>S+1))}),h=te((S,R)=>{d.set(S,R),g()}),x=te(S=>{d.delete(S),g()}),b=te(S=>{let R=new Map;return n.current.length=0,o&&(o.current.length=0),S.forEach(P=>{R.set(P.element,{...P.registration.metadata??{},index:P.index}),n.current[P.index]=P.element,o&&(o.current[P.index]=P.registration.label!==void 0?P.registration.label:P.registration.textRef?.current?.textContent??P.element.textContent)}),c.current=n.current.length,R});function w(S){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||S.length<2)return;let R=new MutationObserver(C=>{if(!uee(C))return;let I=null;for(let A of S)if(A.isConnected){if(I&&x4(I,A)>0){R.disconnect(),g();return}I=A}});m.current=R;let P=new Set;for(let C=1;C<S.length;C+=1){let I=pee(S[C-1],S[C]);I&&P.add(I)}P.forEach(C=>R.observe(C,{childList:!0}))}let y=te(()=>{let[S,R]=dee(d),P=b(S),C=f.current,I=!C||C.length!==S.length||S.some((A,k)=>{let M=C[k];return A.index!==M.index||A.element!==M.element||A.registration.index!==M.registration.index||A.registration.metadata!==M.registration.metadata});w(R),f.current=S,u.current=!1,I&&(a.forEach(A=>A(P)),i(P))});K(()=>(!u.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{u.current&&y()}),K(()=>()=>{m.current?.disconnect(),u.current=!0},[]);let _=te(S=>(a.add(S),()=>{a.delete(S)})),v=Ls.useMemo(()=>({register:h,unregister:x,subscribeMapChange:_,nextIndexRef:c}),[h,x,_,c]);return(0,b4.jsx)(K0.Provider,{value:v,children:t})}function lee(){return new Map}function cee(){return new Set}function dee(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>x4(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function pee(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function uee(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function x4(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Ls,b4,Z0=p(()=>{"use strict";"use client";Ls=l(H(),1);Gn();ut();Fe();X0();b4=l(E(),1)});function vh(){let[,e]=wh.useState({});return wh.useCallback(()=>{e({})},[])}var wh,J0=p(()=>{"use strict";"use client";wh=l(H(),1)});function fee(e,t="mui"){let n=Sh.useRef(void 0),o=vh(),r=e??n.current;return Sh.useEffect(()=>{n.current==null&&(y4+=1,n.current=`${t}-${y4}`,e==null&&o())},[e,t,o]),r}function Ba(e,t){if(w4!==void 0){let n=w4();return e??(t?`${t}-${n}`:n)}return fee(e,t)}var Sh,y4,w4,Mu=p(()=>{"use strict";"use client";Sh=l(H(),1);V0();J0();y4=0;w4=Pu.useId});function Mt(e){return Ba(e,"base-ui")}var Po=p(()=>{"use strict";"use client";Mu()});function Re(e,t,n,o){let r=!1,i=!1,s=o??Je;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Bt=p(()=>{"use strict";Gt()});var be={};$t(be,{cancelOpen:()=>zee,chipRemovePress:()=>_ee,clearPress:()=>See,closePress:()=>wee,closeWatcher:()=>Oee,decrementPress:()=>Cee,disabled:()=>Wee,drag:()=>Vee,escapeKey:()=>Aee,focusOut:()=>Mee,imperativeAction:()=>qee,incrementPress:()=>Ree,initial:()=>Gee,inputBlur:()=>Pee,inputChange:()=>Eee,inputClear:()=>Tee,inputPaste:()=>Iee,inputPress:()=>Nee,itemPress:()=>yee,keyboard:()=>Dee,linkPress:()=>vee,listNavigation:()=>Lee,missing:()=>$ee,none:()=>mee,outsidePress:()=>xee,pointer:()=>Bee,popupClose:()=>jee,scrub:()=>Fee,siblingOpen:()=>Uee,swipe:()=>Yee,trackPress:()=>kee,triggerFocus:()=>bee,triggerHover:()=>hee,triggerPress:()=>gee,wheel:()=>Hee,windowResize:()=>Kee});var mee,gee,hee,bee,xee,yee,wee,vee,See,_ee,kee,Ree,Cee,Eee,Tee,Pee,Iee,Nee,Mee,Aee,Oee,Lee,Dee,Bee,Vee,Hee,Fee,jee,zee,Uee,Wee,$ee,Gee,qee,Yee,Kee,v4=p(()=>{"use strict";mee="none",gee="trigger-press",hee="trigger-hover",bee="trigger-focus",xee="outside-press",yee="item-press",wee="close-press",vee="link-press",See="clear-press",_ee="chip-remove-press",kee="track-press",Ree="increment-press",Cee="decrement-press",Eee="input-change",Tee="input-clear",Pee="input-blur",Iee="input-paste",Nee="input-press",Mee="focus-out",Aee="escape-key",Oee="close-watcher",Lee="list-navigation",Dee="keyboard",Bee="pointer",Vee="drag",Hee="wheel",Fee="scrub",jee="popup-close",zee="cancel-open",Uee="sibling-open",Wee="disabled",$ee="missing",Gee="initial",qee="imperative-action",Yee="swipe",Kee="window-resize"});var Vt=p(()=>{"use strict";v4()});function S4(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=h4(),u=Wl.useRef(-1),[f,m]=Wl.useState(i==null&&t?()=>{if(u.current===-1){let b=c.current;c.current+=1,u.current=b}return u.current}:-1),g=i??f,h=Wl.useRef(null),x=Wl.useCallback(b=>{let w=h.current;w&&a(w),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let w=h.current?b.get(h.current)?.index:null;w!=null&&m(w)})},[i,d]),{ref:x,index:g}}var Wl,_4=p(()=>{"use strict";"use client";Wl=l(H(),1);Fe();X0()});var Xhe,Zhe,k4=p(()=>{"use strict";sn();Xhe=Ue.startingStyle,Zhe=Ue.endingStyle});var R4=p(()=>{"use strict"});var C4=p(()=>{"use strict"});function _h(){return typeof window<"u"}function an(e){return kh(e)?(e.nodeName||"").toLowerCase():"#document"}function tt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Vi(e){var t;return(t=(kh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function kh(e){return _h()?e instanceof Node||e instanceof tt(e).Node:!1}function je(e){return _h()?e instanceof Element||e instanceof tt(e).Element:!1}function Ke(e){return _h()?e instanceof HTMLElement||e instanceof tt(e).HTMLElement:!1}function Qo(e){return!_h()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof tt(e).ShadowRoot}function Gl(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=wn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function E4(e){return/^(table|td|th)$/.test(an(e))}function Au(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function Rh(e){let t=je(e)?wn(e):e;return $l(t.transform)||$l(t.translate)||$l(t.scale)||$l(t.rotate)||$l(t.perspective)||!Ch()&&($l(t.backdropFilter)||$l(t.filter))||Qee.test(t.willChange||"")||ete.test(t.contain||"")}function T4(e){let t=Bi(e);for(;Ke(t)&&!Hi(t);){if(Rh(t))return t;if(Au(t))return null;t=Bi(t)}return null}function Ch(){return Q0==null&&(Q0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Q0}function Hi(e){return/^(html|body|#document)$/.test(an(e))}function wn(e){return tt(e).getComputedStyle(e)}function Ou(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Bi(e){if(an(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Qo(e)&&e.host||Vi(e);return Qo(t)?t.host:t}function P4(e){let t=Bi(e);return Hi(t)?(e.ownerDocument||e).body:Ke(t)&&Gl(t)?t:P4(t)}function Va(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=P4(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=tt(r);if(i){let a=Eh(s);return t.concat(s,s.visualViewport||[],Gl(r)?r:[],a&&n?Va(a):[])}else return t.concat(r,Va(r,[],n))}function Eh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Qee,ete,$l,Q0,At=p(()=>{"use strict";Qee=/transform|translate|scale|rotate|perspective|filter/,ete=/paint|layout|strict|content/,$l=e=>!!e&&e!=="none"});function I4(e=!1){let t=Th.useContext(eS);if(t===void 0&&!e)throw new Error(rt(16));return t}var Th,eS,tS=p(()=>{"use strict";"use client";xn();Th=l(H(),1),eS=Th.createContext(void 0)});function M4(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:N4.useMemo(()=>{let c={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var N4,A4=p(()=>{"use strict";"use client";N4=l(H(),1)});function Le(e){return e?.ownerDocument||document}var vn=p(()=>{"use strict";At()});function ud(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(tt(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var nS=p(()=>{"use strict";vn()});function er(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=fd.useRef(null),a=I4(!0),d=i??a!==void 0,{props:c}=M4({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),u=fd.useCallback(()=>{let g=s.current;oS(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);K(u,[u]);let f=fd.useCallback((g={})=>{let{onClick:h,onMouseDown:x,onKeyUp:b,onKeyDown:w,onPointerDown:y,..._}=g;return Rt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||x?.(v)},onKeyDown(v){if(t||(Tu(v),w?.(v),v.baseUIHandlerPrevented))return;let S=v.target===v.currentTarget,R=v.currentTarget,P=oS(R),C=!r&&tte(R),I=S&&(r?P:!C),A=v.key==="Enter",k=v.key===" ",M=R.getAttribute("role"),N=M?.startsWith("menuitem")||M==="option"||M==="gridcell";if(S&&d&&k){if(v.defaultPrevented&&N)return;v.preventDefault(),(!r||P)&&(v.preventBaseUIHandler(),ud(R,v));return}if(!I||r||!k&&!A){S&&C&&k&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),A&&(v.preventBaseUIHandler(),ud(R,v)))},onKeyUp(v){if(!t){if(Tu(v),b?.(v),v.target===v.currentTarget&&r&&d&&oS(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),ud(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}y?.(v)}},r?{type:"button"}:{role:"button"},c,_)},[t,c,d,r]),m=te(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:m}}function oS(e){return Ke(e)&&e.tagName==="BUTTON"}function tte(e){return Ke(e)&&e.tagName==="A"&&!!e.href}var fd,Ph=p(()=>{"use strict";"use client";fd=l(H(),1);At();ut();Fe();Oa();tS();A4();nS()});var Lu=p(()=>{"use strict";Ph()});function Be(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Fi=p(()=>{"use strict"});function St(e){let t=gt(nte,e).current;return t.next=e,K(t.effect),t}function nte(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Ha=p(()=>{"use strict";"use client";Fe();Gn()});var O4=p(()=>{"use strict"});var L4=p(()=>{"use strict"});var D4=p(()=>{"use strict"});var B4=p(()=>{"use strict"});var V4=p(()=>{"use strict"});var vbe,Sbe,H4=p(()=>{"use strict";sn();vbe=Ue.startingStyle,Sbe=Ue.endingStyle});var F4=p(()=>{"use strict";L4();D4();C4();B4();V4();O4();H4()});function cte(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var dte,pte,j4,ql,Yl,Ih=p(()=>{"use strict";({userAgent:dte,platform:pte,maxTouchPoints:j4}=cte()),ql=dte.toLowerCase(),Yl=pte.toLowerCase()});var sS={};$t(sS,{android:()=>U4,apple:()=>iS,ios:()=>rS,linux:()=>fte,mac:()=>W4,windows:()=>ute});var rS,z4,U4,W4,ute,fte,iS,aS=p(()=>{"use strict";Ih();rS=/^i(os$|p)/.test(Yl)||Yl==="macintel"&&j4>1,z4="android",U4=Yl===z4||ql.includes(z4),W4=!rS&&Yl.startsWith("mac"),ute=Yl.startsWith("win"),fte=!U4&&/^(linux|chrome os)/.test(Yl),iS=W4||rS});var cS={};$t(cS,{blink:()=>gte,gecko:()=>mte,webkit:()=>lS});var lS,mte,gte,$4=p(()=>{"use strict";Ih();lS=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),mte=!lS&&ql.includes("firefox"),gte=!lS&&ql.includes("chrom")});var dS={};$t(dS,{voiceOver:()=>hte});var hte,G4=p(()=>{"use strict";aS();hte=iS});var pS={};$t(pS,{jsdom:()=>bte});var bte,q4=p(()=>{"use strict";Ih();bte=/jsdom|happydom/.test(ql)});var uS={};$t(uS,{iOS:()=>xte});var xte,Y4=p(()=>{"use strict";xte="@supports (-webkit-touch-callout: none)"});var _t={};$t(_t,{engine:()=>cS,env:()=>pS,mediaQuery:()=>uS,os:()=>sS,screenReader:()=>dS});var K4=p(()=>{"use strict";aS();$4();G4();q4();Y4()});var Ir=p(()=>{"use strict";K4()});function Nh(e,t){return Gl(e)?e:t}function Q4(e,t,n){return/hidden|clip/.test(e.getComputedStyle(Nh(t,n)).overflowY)}function yte(e){if(typeof document>"u")return!1;let t=Le(e);return tt(t).innerWidth-t.documentElement.clientWidth>0}function wte(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Le(e),o=n.documentElement,r=n.body,i=Nh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function vte(e){let t=Le(e),n=t.documentElement,o=t.body,r=Nh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Ste(e){let t=Le(e),n=t.documentElement,o=t.body,r=tt(n),i=0,s=0,a=!1,d=Pr.create();if(_t.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),w=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,X4={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},J4=n.style.scrollBehavior,Z4={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let y=n.scrollHeight>n.clientHeight,_=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",S=g.overflowX==="scroll"||h.overflowX==="scroll",R=Math.max(0,r.innerWidth-o.clientWidth),P=Math.max(0,r.innerHeight-o.clientHeight),C=parseFloat(h.marginTop)+parseFloat(h.marginBottom),I=parseFloat(h.marginLeft)+parseFloat(h.marginRight),A=Nh(n,o);if(a=wte(e),a){n.style.scrollbarGutter=w,A.style.overflowY="hidden",A.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:w,overflowY:"hidden",overflowX:"hidden"}),(y||v)&&(n.style.overflowY="scroll"),(_||S)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:C||P?`calc(100dvh - ${C+P}px)`:"100dvh",width:I||R?`calc(100vw - ${I+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function u(){Object.assign(n.style,X4),Object.assign(o.style,Z4),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=J4)}function f(){u(),d.request(c)}c();let m=Be(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&m()}}function Mh(e=!0,t=null){K(()=>{if(e)return _te.acquire(t)},[e,t])}var X4,Z4,J4,fS,_te,mS=p(()=>{"use strict";"use client";At();Fi();Ir();vn();Fe();qn();Oi();X4={},Z4={},J4="";fS=class{lockCount=0;restore=null;timeoutLock=po.create();timeoutUnlock=po.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Le(t),o=n.documentElement,r=n.body,i=tt(o);if(Q4(i,o,r)){let a=new i.MutationObserver(()=>{Q4(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=_t.os.ios||!yte(t);this.restore=s?vte(t):Ste(t)}},_te=new fS});function Io(e){e.preventDefault(),e.stopPropagation()}function eN(e){return"nativeEvent"in e}function ji(e){return e.pointerType===""&&e.isTrusted?!0:_t.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function md(e){return _t.env.jsdom?!1:!_t.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(_t.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function tr(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function tN(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Nr=p(()=>{"use strict";Ir()});function Sn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function _e(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Qo(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function ai(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Qo(n)?n.host:null)}return null}function ht(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var nN=p(()=>{"use strict";At()});var Du,gS,Bu,Vu,hS,Ah,Oh=p(()=>{"use strict";Du="data-base-ui-focusable",gS="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Bu="ArrowLeft",Vu="ArrowRight",hS="ArrowUp",Ah="ArrowDown"});var j={};$t(j,{align:()=>Ete,anchorHidden:()=>yS,closed:()=>xS,endingStyle:()=>Rte,open:()=>bS,side:()=>Cte,startingStyle:()=>kte});var bS,xS,kte,Rte,yS,Cte,Ete,oN=p(()=>{"use strict";mh();bS="data-open",xS="data-closed",kte=jl,Rte=Iu,yS="data-anchor-hidden",Cte="data-side",Ete="data-align"});var $e={};$t($e,{popupOpen:()=>Lh,pressed:()=>wS});var Lh,wS,rN=p(()=>{"use strict";Lh="data-popup-open",wS="data-pressed"});var Tte,Pte,Ite,Nte,Mte,gd,iN,li,hd,Ce=p(()=>{"use strict";sn();oN();rN();Tte={[Lh]:""},Pte={[Lh]:"",[wS]:""},Ite={[bS]:""},Nte={[xS]:""},Mte={[yS]:""},gd={open(e){return e?Tte:null}},iN={open(e){return e?Pte:null}},li={open(e){return e?Ite:Nte},anchorHidden(e){return e?Mte:null}},hd={...li,...To}});var Gbe,Hu,Dh=p(()=>{"use strict";Ce();Gbe=$e.popupOpen,Hu="data-trigger-disabled"});function Fa(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Hu);for(let[,o]of t.entries())if(_e(o,n))return!o.hasAttribute(Hu);return!1}function Bh(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function sN(e){return e.matches("html,body")}function Ds(e){return Ke(e)&&e.matches(gS)}function SS(e){return ai(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${gS}`)!=null}function Fu(e){return e?e.getAttribute("role")==="combobox"&&Ds(e):!1}function aN(e){if(!e||_t.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Kl(e){return e?e.hasAttribute(Du)?e:e.querySelector(`[${Du}]`)||e:null}var uo=p(()=>{"use strict";At();Ir();nN();Oh();Dh()});function Ate(e,t){return t!=null&&!tr(t)?0:typeof e=="function"?e():e}function ci(e,t,n){let o=Ate(e,n);return typeof o=="number"?o:o?.[t]}function _S(e){return typeof e=="function"?e():e}function Vh(e,t){return t||e==="click"||e==="mousedown"}function lN(e){return e?.includes("mouse")&&e!=="mousedown"}var ju=p(()=>{"use strict";Nr();uo()});function Ote(e,t){e.current=t.current}function kS(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=fo.useRef(n),i=fo.useRef(n),s=fo.useRef(null),a=fo.useRef(null),d=Ct();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ci(r.current,"open"),close:ci(n,"close")}},[n,s,r,i]),(0,cN.jsx)(dN.Provider,{value:fo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function RS(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=fo.useContext(dN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:u,timeout:f}=r,[m,g]=fo.useState(!1),h=fo.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function x(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||x()}),()=>{(h.current||i.current!==b)&&f.clear()}}x()}},[n,o,i,s,a,d,c,f,e]),K(()=>{if(!n)return;let x=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ci(d.current,"close")},b!==null&&b!==o?(g(!0),x?.setIsInstantPhase(!0),x?.onOpenChange(!1,Re(be.none))):(g(!1),x?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),K(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,Ote(s,d),f.clear()}},[c,i,s,o,d,f]),fo.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:m}),[i,u,s,m])}var fo,cN,dN,pN=p(()=>{"use strict";"use client";fo=l(H(),1);qn();Fe();ju();Bt();Vt();cN=l(E(),1),dN=fo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new po,currentIdRef:{current:null},currentContextRef:{current:null}})});function Kn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Xl=p(()=>{"use strict"});var uN,bd,Hh,Fh=p(()=>{"use strict";uN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},bd={...uN,position:"fixed",margin:0,top:0,left:0},Hh={...uN,position:"absolute"}});var jh,fN,xd,CS=p(()=>{"use strict";"use client";jh=l(H(),1);Fe();Ir();Fh();fN=l(E(),1),xd=jh.forwardRef(function(t,n){let[o,r]=jh.useState();return K(()=>{_t.screenReader.voiceOver&&_t.engine.webkit&&r("button")},[]),(0,fN.jsx)("span",{...t,ref:n,style:bd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Uh(e,t,n){return di(e,ja(t,n))}function Ui(e,t){return typeof e=="function"?e(t):e}function Hn(e){return e.split("-")[0]}function nr(e){return e.split("-")[1]}function Wh(e){return e==="x"?"y":"x"}function Wu(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function $u(e){return Wh(No(e))}function hN(e,t,n){n===void 0&&(n=!1);let o=nr(e),r=$u(e),i=Wu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=zu(s)),[s,zu(s)]}function bN(e){let t=zu(e);return[zh(e),t,zh(t)]}function zh(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function Vte(e,t,n){switch(e){case"top":case"bottom":return n?t?gN:mN:t?mN:gN;case"left":case"right":return t?Dte:Bte;default:return[]}}function xN(e,t,n,o){let r=nr(e),i=Vte(Hn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(zh)))),i}function zu(e){let t=Hn(e);return Lte[t]+e.slice(t.length)}function Hte(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function $h(e){return typeof e!="number"?Hte(e):{top:e,right:e,bottom:e,left:e}}function Bs(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var ja,di,za,Uu,zi,Lte,mN,gN,Dte,Bte,Vs=p(()=>{"use strict";ja=Math.min,di=Math.max,za=Math.round,Uu=Math.floor,zi=e=>({x:e,y:e}),Lte={left:"right",right:"left",bottom:"top",top:"bottom"};mN=["left","right"],gN=["right","left"],Dte=["top","bottom"],Bte=["bottom","top"]});function Hs(e,t){return t<0||t>=e.length}function Zl(e,t){return Ua(e.current,{disabledIndices:t})}function yd(e,t){return Ua(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function yN(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Ua(e,{startingIndex:t,decrement:o,disabledIndices:s}),u,f=!1;if(!r)u=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?u=-1:(u=o?d:a,f=!0)}else u=c();return{index:Hs(e,u)?-1:u,wrapped:f}}function Ua(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Fs(e,i,o));return i}function Fs(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Jl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function Fte(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Jl(e,t=e?wn(e):null){return!e||!e.isConnected||!t||Fte(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var wd=p(()=>{"use strict";At()});function zte(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Qo(n)?n.host:null}function TS(e){for(let t of Array.from(e.children))if(an(t)==="summary")return t;return null}function Ute(e,t){let n=TS(t);return!!n&&(e===n||_e(n,e))}function wN(e){let t=e?an(e):"";return e!=null&&e.matches(jte)&&(t!=="summary"||e.parentElement!=null&&an(e.parentElement)==="details"&&TS(e.parentElement)===e)&&(t!=="details"||TS(e)==null)&&(t!=="input"||e.type!=="hidden")}function vN(e){if(!wN(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=zte(t)){let n=t!==e,o=an(t)==="slot";if(t.hasAttribute("inert")||n&&an(t)==="details"&&!t.open&&!Ute(e,t)||t.hasAttribute("hidden")||!o&&!Wte(t,n))return!1}return!0}function Wte(e,t){let n=wn(e);return t?n.display!=="none":Jl(e,n)}function SN(e){let t=e.tabIndex;if(t<0){let n=an(e);if(n==="details"||n==="audio"||n==="video"||Ke(e)&&e.isContentEditable)return 0}return t}function ES(e){if(an(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function $te(e,t){let n=ES(e);if(!n)return!0;let o=t.find(r=>{let i=ES(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=ES(r);return i?.name===n.name&&i.form===n.form})===n}function _N(e){if(Ke(e)&&an(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ke(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function kN(e,t){_N(e).forEach(n=>{wN(n)&&t.push(n),kN(n,t)})}function RN(e,t,n){_N(e).forEach(o=>{Ke(o)&&o.matches(t)&&n.push(o),RN(o,t,n)})}function Gh(e){return vN(e)&&SN(e)>=0}function PS(e){let t=[];return kN(e,t),t.filter(vN)}function Gu(e){let t=PS(e);return t.filter(n=>SN(n)>=0&&$te(n,t))}function CN(e,t){let n=Gu(e),o=n.length;if(o===0)return;let r=Sn(Le(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function qh(e){return CN(Le(e).body,1)||e}function Yh(e){return CN(Le(e).body,-1)||e}function Ql(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!_e(n,o)}function EN(e){Gu(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function IS(e){let t=[];RN(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var jte,Kh=p(()=>{"use strict";At();vn();uo();wd();jte='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Mr(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Mr(e,r.id,n)])}function NS(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var vd=p(()=>{"use strict"});function Wi(e){return`data-base-ui-${e}`}var qu=p(()=>{"use strict"});function Sd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Xh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Ze;let s=requestAnimationFrame(i);return Xh=s,()=>{Xh===s&&(cancelAnimationFrame(s),Xh=0)}}var Xh,MS=p(()=>{"use strict";Gt();Xh=0});function MN(e){return e?Qo(e)?e.host:MN(e.parentNode):null}function Gte(e,t,n,{mark:o=!0}){let r=PN(t,e),i=o?NN(t,IN(r),new Set(r)):[],s=[],a=[];if(n){let d=PN(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);NN(t,IN(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Yu.get(f)||0)+1;Yu.set(f,h),s.push(f),h===1&&g&&Zh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Ku.get(d)||0)+1;Ku.set(d,c),a.push(d),c===1&&d.setAttribute(TN,"")}),AS+=1,()=>{s.forEach(d=>{let c=(Yu.get(d)||0)-1;Yu.set(d,c),c||(Zh.has(d)||d.removeAttribute("aria-hidden"),Zh.delete(d))}),o&&a.forEach(d=>{let c=(Ku.get(d)||0)-1;Ku.set(d,c),c||d.removeAttribute(TN)}),AS-=1,AS||(Yu=new WeakMap,Zh=new WeakSet,Ku=new WeakMap)}}function OS(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Le(e[0]).body;return Gte(e,r,n,{mark:o})}var TN,Yu,Zh,Ku,AS,PN,IN,NN,AN=p(()=>{"use strict";At();vn();TN="data-base-ui-inert",Yu=new WeakMap,Zh=new WeakSet,Ku=new WeakMap,AS=0;PN=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=MN(n);return e.contains(o)?o:null}).filter(n=>n!=null),IN=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},NN=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{an(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var ON,Jh,qte,Yte,Txe,Pxe,LN,DN,BN,ec=p(()=>{"use strict";ON={style:{transition:"none"}},Jh="data-base-ui-click-trigger",qte="data-base-ui-swipe-ignore",Yte="data-swipe-ignore",Txe=`[${qte}]`,Pxe=`[${Yte}]`,LN={fallbackAxisSide:"none"},DN={fallbackAxisSide:"end"},BN={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Qh(e={}){let{ref:t,container:n,componentProps:o=Je,elementProps:r}=e,i=Ba(),a=DS()?.portalNode,[d,c]=Ht.useState(null),[u,f]=Ht.useState(null),m=te(b=>{b!==null&&f(b)}),g=Ht.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(kh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=we("div",o,{ref:[t,m],props:[{id:i,[Kte]:""},r]}),x=d&&h?LS.createPortal(h,d):null;return{node:u,nodeId:Ht.isValidElement(h)?h.props.id:void 0,subtree:x}}var Ht,LS,tc,VN,DS,Kte,Xu,eb=p(()=>{"use strict";"use client";Ht=l(H(),1),LS=l(Er(),1);At();Fi();Xl();Mu();Fe();ut();Gt();CS();Kh();Bt();Vt();qu();Ye();ec();tc=l(E(),1),VN=Ht.createContext(null),DS=()=>Ht.useContext(VN),Kte=Wi("portal");Xu=Ht.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:u,nodeId:f,subtree:m}=Qh({container:a,ref:n,componentProps:t,elementProps:c}),g=Ht.useRef(null),h=Ht.useRef(null),x=Ht.useRef(null),b=Ht.useRef(null),[w,y]=Ht.useState(null),_=Ht.useRef(!1),v=w?.modal,S=w?.open,R=!!w&&!w.modal&&w.open&&!!u;Ht.useEffect(()=>{if(!u||v)return;function C(I){u&&I.relatedTarget&&Ql(I)&&(I.type==="focusin"?_.current&&(IS(u),_.current=!1):(EN(u),_.current=!0))}return Kn(Be(u,"focusin",C,!0),Be(u,"focusout",C,!0))},[u,v]),K(()=>{!u||S!==!0||!_.current||(IS(u),_.current=!1)},[S,u]);let P=Ht.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:x,afterInsideRef:b,portalNode:u,setFocusManagerState:y}),[u]);return(0,tc.jsxs)(Ht.Fragment,{children:[m,(0,tc.jsxs)(VN.Provider,{value:P,children:[R&&u&&(0,tc.jsx)(xd,{"data-type":"outside",ref:g,onFocus:C=>{if(Ql(C,u))x.current?.focus();else{let I=w?w.domReference:null;Yh(I)?.focus()}}}),R&&u&&(0,tc.jsx)("span",{role:d,"aria-owns":f,style:BN}),u&&LS.createPortal(s,u),R&&u&&(0,tc.jsx)(xd,{"data-type":"outside",ref:h,onFocus:C=>{if(Ql(C,u))b.current?.focus();else{let I=w?w.domReference:null;qh(I)?.focus(),w?.closeOnFocusOut&&w?.onOpenChange(!1,Re(be.focusOut,C.nativeEvent))}}})]})]})})});function HN(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var FN=p(()=>{"use strict"});var nc,Xte,Zte,Jte,Wa,Ar,js=p(()=>{"use strict";"use client";nc=l(H(),1),Xte=l(E(),1),Zte=nc.createContext(null),Jte=nc.createContext(null),Wa=()=>nc.useContext(Zte)?.id||null,Ar=e=>{let t=nc.useContext(Jte);return e??t}});function Qte(e,t){let n=tt(ht(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(ji(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function BS(){$a=$a.filter(e=>e.deref()?.isConnected)}function zN(e){BS(),e&&an(e)!=="body"&&($a.push(new WeakRef(e)),$a.length>jN&&($a=$a.slice(-jN)))}function UN(){return BS(),$a[$a.length-1]?.deref()}function ene(e){return e?Gh(e)?e:Gu(e)[0]||e:null}function WN(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=PS(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Gh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Ju(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:x}=e,b=t.useState("open"),w=t.useState("domReferenceElement"),y=t.useState("floatingElement"),{events:_,dataRef:v}=t.context,S=te(()=>v.current.floatingContext?.nodeId),R=r===!1,P=Fu(w)&&R,C=St(r),I=St(i),A=St(s),k=St(u),M=St(b),N=Ar(h),L=DS(),T=Fn.useRef(!1),O=Fn.useRef(!1),F=Fn.useRef(!1),D=Fn.useRef(null),V=Fn.useRef(""),B=Fn.useRef(""),U=Fn.useRef(null),W=Fn.useRef(null),q=Co(U,g,L?.beforeInsideRef),z=Co(W,L?.afterInsideRef),$=Ct(),X=Ct(),J=co(),he=L!=null,ee=Kl(y),xe=te((ie=ee)=>ie?Gu(ie):[]),ke=te(()=>x?.().filter(ie=>ie!=null)??[]);Fn.useEffect(()=>{if(o||!d)return;function ie(ae){ae.key==="Tab"&&_e(ee,Sn(Le(ee)))&&xe().length===0&&!P&&Io(ae)}let ye=Le(ee);return Be(ye,"keydown",ie)},[o,ee,d,P,xe]),Fn.useEffect(()=>{if(o||!b)return;let ie=Le(ee);function ye(){F.current=!1}function ae(pe){let Q=ht(pe),Se=ke(),re=_e(y,Q)||_e(w,Q)||_e(L?.portalNode,Q)||Se.some(fe=>fe===Q||_e(fe,Q));F.current=!re,B.current=pe.pointerType||"keyboard",ai(Q,`[${Jh}]`)&&(O.current=!0,X.start(0,()=>{O.current=!1}))}function Y(){B.current="keyboard"}return Kn(Be(ie,"pointerdown",ae,!0),Be(ie,"pointerup",ye,!0),Be(ie,"pointercancel",ye,!0),Be(ie,"keydown",Y,!0),ye)},[o,y,w,ee,b,L,X,ke]),Fn.useEffect(()=>{if(o||!c)return;let ie=Le(ee);function ye(){O.current=!0,X.start(0,()=>{O.current=!1})}function ae(Se){let re=ht(Se);Gh(re)&&(D.current=re)}function Y(Se){let re=Se.relatedTarget,fe=Se.currentTarget,Me=ht(Se);d&&re==null&&Me!=null&&_e(y,Me)&&zN(Me),queueMicrotask(()=>{let We=S(),G=t.context.triggerElements,oe=ke(),se=re?.hasAttribute(Wi("focus-guard"))&&[U.current,W.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,si(m),si(f)].includes(re),ne=!(_e(w,re)||_e(y,re)||_e(re,y)||_e(L?.portalNode,re)||oe.some(me=>me===re||_e(me,re))||G.hasMatchingElement(me=>_e(me,re))||se||N&&(Mr(N.nodesRef.current,We).find(me=>_e(me.context?.elements.floating,re)||_e(me.context?.elements.domReference,re))||NS(N.nodesRef.current,We).find(me=>[me.context?.elements.floating,Kl(me.context?.elements.floating)].includes(re)||me.context?.elements.domReference===re)));if(fe===w&&ee&&WN(ee),a&&fe!==w&&!Jl(Me)&&Sn(ie)===ie.body){if(Ke(ee)&&(ee.focus(),a==="popup")){J.request(()=>{ee.focus()});return}let me=xe(),Qe=D.current,mt=(Qe&&me.includes(Qe)?Qe:null)||me[me.length-1]||ee;Ke(mt)&&mt.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(P||!d)&&re&&ne&&!O.current&&(P||re!==UN())&&(T.current=!0,t.setOpen(!1,Re(be.focusOut,Se)))})}function pe(){F.current||(v.current.insideReactTree=!0,$.start(0,()=>{v.current.insideReactTree=!1}))}let Q=Ke(w)?w:null;if(!(!y&&!Q))return Kn(Q&&Be(Q,"focusout",Y),Q&&Be(Q,"pointerdown",ye),y&&Be(y,"focusin",ae),y&&Be(y,"focusout",Y),y&&L&&Be(y,"focusout",pe,!0))},[o,w,y,ee,d,N,L,t,c,a,xe,P,S,v,$,X,J,f,m,ke]),Fn.useEffect(()=>{if(o||!y||!b)return;let ie=Array.from(L?.portalNode?.querySelectorAll(`[${Wi("portal")}]`)||[]),ae=(N?NS(N.nodesRef.current,S()):[]).find(fe=>Fu(fe.context?.elements.domReference||null))?.context?.elements.domReference,pe=[...[y,...ie,U.current,W.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...ke()],ae,si(m),si(f),P?w:null].filter(fe=>fe!=null),Q=OS(pe,{ariaHidden:d||P,mark:!1}),Se=[y,...ie].filter(fe=>fe!=null),re=OS(Se);return()=>{re(),Q()}},[b,o,w,y,d,L,P,N,S,f,m,ke]),K(()=>{if(!b||o||!Ke(ee))return;V.current="",B.current="";let ie=Le(ee),ye=Sn(ie);queueMicrotask(()=>{let ae=C.current,Y=typeof ae=="function"?ae(k.current||""):ae;if(Y===void 0||Y===!1||_e(ee,ye))return;let Q=null,Se=()=>(Q==null&&(Q=xe(ee)),Q[0]||ee),re;Y===!0||Y===null?re=Se():re=si(Y),re=re||Se();let fe=_e(ee,Sn(ie)),Me=v.current.openEvent,We=Me?.type==="mousedown"&&ji(Me);Sd(re,{sync:We,preventScroll:re===ee,shouldFocus(){if(!M.current)return!1;if(fe)return!0;let G=Sn(ie);return!(G!==re&&_e(ee,G))}})})},[o,b,ee,xe,C,k,M,v]);let de=Fn.useRef(null);K(()=>{if(o||!ee){de.current=null;return}de.current&&(de.current.cancelled=!0,de.current=null);let ie=Le(ee),ye=Sn(ie),ae=k.current==null;zN(ye);function Y(Q){if(Q.open||(V.current=Qte(Q.nativeEvent,B.current)),(Q.reason===be.focusOut&&Q.triggerElement?.hasAttribute(Wi("focus-guard"))||Q.reason===be.triggerHover&&Q.nativeEvent.type==="mouseleave")&&(T.current=!0),Q.reason===be.outsidePress)if(Q.nested)T.current=!1;else if(ji(Q.nativeEvent)||md(Q.nativeEvent))T.current=!1;else{let Se=!1;Le(ee).createElement("div").focus({get preventScroll(){return Se=!0,!1}}),Se?T.current=!1:T.current=!0}}_.on("openchange",Y);function pe(Q){let Se=I.current,re=typeof Se=="function"?Se(Q):Se;if(re===void 0||re===!1)return null;re===null&&(re=!0);let fe=w?.isConnected?w:null,Me=ye?.isConnected&&an(ye)!=="body"?ye:null,We=ae?Me||fe:fe||Me;return We||(We=UN()||null),typeof re=="boolean"?We:si(re)||We||null}return()=>{_.off("openchange",Y);let Q=Sn(ie),Se=ke(),re=_e(y,Q)||Se.some(oe=>oe===Q||_e(oe,Q))||N&&Mr(N.nodesRef.current,S(),!1).some(oe=>_e(oe.context?.elements.floating,Q)),fe=I.current,Me=V.current,We=pe(Me),G={cancelled:!1};de.current=G,queueMicrotask(()=>{de.current===G&&(de.current=null);let oe=ene(We),se=A.current??typeof fe!="boolean";if(!G.cancelled&&fe&&!T.current&&Ke(oe)&&(!(!se&&oe!==Q&&Q!==ie.body)||re)){let ne={preventScroll:!0};Me==="keyboard"&&(ne.focusVisible=!0),oe.focus(ne)}T.current=!1})}},[o,y,ee,I,A,k,_,N,w,S,ke]),K(()=>{if(!_t.engine.webkit||b||!y)return;let ie=Sn(Le(y));!Ke(ie)||!Ds(ie)||_e(y,ie)&&ie.blur()},[b,y]),K(()=>{if(!(o||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:w}),()=>{L.setFocusManagerState(null)}},[o,L,d,b,t,c,w]),K(()=>{if(!(o||!ee))return WN(ee),()=>{queueMicrotask(BS)}},[o,ee]);let ve=!o&&(d?!P:!0)&&(he||d);return(0,Zu.jsxs)(Fn.Fragment,{children:[ve&&(0,Zu.jsx)(xd,{"data-type":"inside",ref:q,onFocus:ie=>{if(d){let ye=xe();Sd(ye[ye.length-1])}else L?.portalNode&&(T.current=!1,Ql(ie,L.portalNode)?qh(w)?.focus():si(m??L.beforeOutsideRef)?.focus())}}),n,ve&&(0,Zu.jsx)(xd,{"data-type":"inside",ref:z,onFocus:ie=>{d?Sd(xe()[0]):L?.portalNode&&(c&&(T.current=!0),Ql(ie,L.portalNode)?Yh(w)?.focus():si(f??L.afterOutsideRef)?.focus())}})]})}var Fn,Zu,jN,$a,$N=p(()=>{"use strict";"use client";Fn=l(H(),1);At();Fi();Xl();Fl();Ha();ut();Fe();qn();Ir();Oi();vn();CS();uo();Nr();Kh();vd();wd();Bt();Vt();qu();MS();AN();eb();js();ec();j0();Zu=l(E(),1);jN=20,$a=[]});function ef(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=be.triggerPress}=t,c=e.context.dataRef,u=Qu.useRef(void 0),f=co(),m=Ct(),g=Qu.useMemo(()=>{function h(b,w,y,_){let v=Re(d,w,y);b&&_==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function x(b,w,y){let _=c.current.openEvent,v=e.select("domReferenceElement")!==w;return b&&v||!b||!r?!0:_&&(typeof s=="function"?s():s)?!y(_.type):!1}return{onPointerDown(b){u.current=tr(b.pointerType,!0)&&md(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let w=u.current,y=b.nativeEvent,_=e.select("open");if(b.button!==0||o==="click"||tr(w,!0)&&i)return;let v=x(_,b.currentTarget,C=>C==="click"||C==="mousedown"),S=ht(y),R=Ds(S);if(R||w==="virtual"){h(v,y,R?S:b.currentTarget,w);return}let P=b.currentTarget;f.request(()=>{h(v,y,P,w)})},onClick(b){if(o==="mousedown-only")return;let w=u.current;if(o==="mousedown"&&w){u.current=void 0;return}if(tr(w,!0)&&i)return;let y=e.select("open"),_=x(y,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(_,b.nativeEvent,b.currentTarget,w)},onKeyDown(){u.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return Qu.useMemo(()=>n?{reference:g}:Je,[n,g])}var Qu,GN=p(()=>{"use strict";"use client";Qu=l(H(),1);Oi();qn();Gt();uo();Nr();Bt();Vt()});function tne(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:u,x:f,y:m,top:m,right:f+c,bottom:m+u,left:f}}}}function qN(e){return e!=null&&e.clientX!=null}function VS(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Mo.useRef(!1),c=Mo.useRef(null),[u,f]=Mo.useState(),[m,g]=Mo.useState([]),h=te(_=>{e.set("positionReference",_)}),x=te((_,v,S)=>{d.current||a.current.openEvent&&!qN(a.current.openEvent)||e.set("positionReference",tne(S??s,{x:_,y:v,axis:o,dataRef:a,pointerType:u}))}),b=te(_=>{r?c.current||(x(_.clientX,_.clientY,_.currentTarget),g([])):x(_.clientX,_.clientY,_.currentTarget)}),w=tr(u)?i:r;Mo.useEffect(()=>{if(!n){h(s);return}if(!w)return;function _(){c.current?.(),c.current=null}let v=tt(i);function S(R){let P=ht(R);_e(i,P)?_():x(R.clientX,R.clientY)}return!a.current.openEvent||qN(a.current.openEvent)?c.current=Be(v,"mousemove",S):h(s),_},[w,n,i,a,s,e,x,h,m]),Mo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Mo.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Mo.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let y=Mo.useMemo(()=>{function _(v){f(v.pointerType)}return{onPointerDown:_,onPointerEnter:_,onMouseMove:b,onMouseEnter:b}},[b]);return Mo.useMemo(()=>n?{reference:y,trigger:y}:{},[n,y])}var Mo,YN=p(()=>{"use strict";"use client";Mo=l(H(),1);Fi();ut();At();uo();Nr()});function nne(){return!1}function one(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function oc(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=nne,bubbles:a,externalTree:d}=t,c=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Ar(d),h=te(typeof r=="function"?r:()=>!1),x=typeof r=="function"?h:r,b=x!==!1,w=te(()=>i),{escapeKey:y,outsidePress:_}=one(a),v=Xn.useRef(!1),S=Xn.useRef(!1),R=Xn.useRef(!1),P=Xn.useRef(!1),C=Xn.useRef(!1),I=Xn.useRef(""),A=Xn.useRef(null),k=Ct(),M=Ct(),N=Ct(),L=te(()=>{M.clear(),f.current.insideReactTree=!1}),T=te(z=>{let $=f.current.floatingContext?.nodeId;return(g?Mr(g.nodesRef.current,$):[]).some(J=>J.context?.open&&!J.context.dataRef.current[z])}),O=te(z=>Bh(z,e.select("floatingElement"))||Bh(z,e.select("domReferenceElement"))),F=te(z=>{s()&&e.setOpen(!1,Re(be.triggerPress,z.nativeEvent))}),D=te(z=>{if(!c||!n||!o||z.key!=="Escape")return;let $=eN(z)?z.nativeEvent:z;if(C.current||$.isComposing||!y&&T("__escapeKeyBubbles"))return;let X=Re(be.escapeKey,$);e.setOpen(!1,X),X.isCanceled||z.preventDefault(),!y&&!X.isPropagationAllowed&&z.stopPropagation()}),V=te(()=>{f.current.insideReactTree=!0,M.start(0,L)}),B=te(z=>{if(!c||!n||z.button!==0)return;let $=ht(z.nativeEvent);_e(e.select("floatingElement"),$)&&(v.current||(v.current=!0,S.current=!1))}),U=te(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(S.current=!0)});Xn.useEffect(()=>{function z($){$.open||(P.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Xn.useEffect(()=>L,[L]),Xn.useEffect(()=>{if(!c||!n)return c||(P.current=!1,C.current=!1,I.current="",A.current=null),L;f.current.__escapeKeyBubbles=y,f.current.__outsidePressBubbles=_;let z=new po,$=Le(u);function X(){N.clear(),C.current=!0}function J(){C.current=!0,N.start(_t.engine.webkit?5:0,()=>{C.current=!1})}function he(){R.current=!0,z.start(0,()=>{R.current=!1})}function ee(){v.current=!1,S.current=!1}function xe(){let G=I.current,oe=G==="pen"||!G?"mouse":G,se=w(),ne=typeof se=="function"?se():se;return typeof ne=="string"?ne:ne[oe]}function ke(G){let oe=xe();return oe==="intentional"&&G.type!=="click"||oe==="sloppy"&&G.type==="click"}function de(G){let oe=f.current.floatingContext?.nodeId,se=g&&Mr(g.nodesRef.current,oe).some(ne=>Bh(G,ne.context?.elements.floating));return O(G)||se}function ve(G){if(ke(G)){G.type!=="click"&&!O(G)&&(z.clear(),R.current=!1),L();return}if(f.current.insideReactTree){L();return}let oe=ht(G),se=`[${Wi("inert")}]`,ne=je(oe)?oe.getRootNode():null,me=Array.from((Qo(ne)?ne:Le(e.select("floatingElement"))).querySelectorAll(se)),Qe=e.context.triggerElements;if(oe&&(Qe.hasElement(oe)||Qe.hasMatchingElement(et=>_e(et,oe))))return;let mt=je(oe)?oe:null;for(;mt&&!Hi(mt);){let et=Bi(mt);if(Hi(et)||!je(et))break;mt=et}if(!(me.length&&je(oe)&&!sN(oe)&&!_e(oe,e.select("floatingElement"))&&me.every(et=>!_e(mt,et)))){if(Ke(oe)&&!("touches"in G)){let et=Hi(oe),yt=wn(oe),dn=/auto|scroll/,qo=et||dn.test(yt.overflowX),ko=et||dn.test(yt.overflowY),pn=qo&&oe.clientWidth>0&&oe.scrollWidth>oe.clientWidth,so=ko&&oe.clientHeight>0&&oe.scrollHeight>oe.clientHeight,dt=yt.direction==="rtl",ao=so&&(dt?G.offsetX<=oe.offsetWidth-oe.clientWidth:G.offsetX>oe.clientWidth),Kt=pn&&G.offsetY>oe.clientHeight;if(ao||Kt)return}if(!de(G)){if(xe()==="intentional"){if(G.detail!==0&&!ji(G)&&!P.current)return;if(R.current){z.clear(),R.current=!1;return}}typeof x=="function"&&!x(G)||T("__outsidePressBubbles")||(e.setOpen(!1,Re(be.outsidePress,G)),L())}}}function ie(G){xe()!=="sloppy"||G.pointerType==="touch"||!e.select("open")||!n||O(G)||ve(G)}function ye(G){if(xe()!=="sloppy"||!e.select("open")||!n||O(G))return;let oe=G.touches[0];oe&&(A.current={startTime:Date.now(),startX:oe.clientX,startY:oe.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},k.start(1e3,()=>{A.current&&(A.current.dismissOnTouchEnd=!1,A.current.dismissOnMouseDown=!1)}))}function ae(G,oe){let se=ht(G);if(!se)return;let ne=Be(se,G.type,()=>{oe(G),ne()})}function Y(G){I.current="touch",ae(G,ye)}function pe(G){k.clear(),G.type==="pointerdown"&&(G.button===0&&(P.current=!0),I.current=G.pointerType),!(G.type==="mousedown"&&A.current&&!A.current.dismissOnMouseDown)&&ae(G,oe=>{oe.type==="pointerdown"?ie(oe):ve(oe)})}function Q(G){if(G.type==="pointercancel"&&(P.current=!1),!v.current)return;let oe=S.current;if(ee(),xe()==="intentional"){if(G.type==="pointercancel"){oe&&he();return}if(!de(G)){if(oe){he();return}typeof x=="function"&&!x(G)||(z.clear(),R.current=!0,L())}}}function Se(G){if(xe()!=="sloppy"||!A.current||O(G))return;let oe=G.touches[0];if(!oe)return;let se=Math.abs(oe.clientX-A.current.startX),ne=Math.abs(oe.clientY-A.current.startY),me=Math.sqrt(se*se+ne*ne);me>5&&(A.current.dismissOnTouchEnd=!0),me>10&&(ve(G),k.clear(),A.current=null)}function re(G){ae(G,Se)}function fe(G){xe()!=="sloppy"||!A.current||O(G)||(A.current.dismissOnTouchEnd&&ve(G),k.clear(),A.current=null)}function Me(G){ae(G,fe)}let We=Kn(o&&Kn(Be($,"keydown",D),Be($,"compositionstart",X),Be($,"compositionend",J)),b&&Kn(Be($,"click",pe,!0),Be($,"pointerdown",pe,!0),Be($,"pointerup",Q,!0),Be($,"pointercancel",Q,!0),Be($,"mousedown",pe,!0),Be($,"mouseup",Q,!0),Be($,"touchstart",Y,{capture:!0,passive:!0}),Be($,"touchmove",re,{capture:!0,passive:!0}),Be($,"touchend",Me,{capture:!0,passive:!0})));return()=>{We(),z.clear(),ee(),R.current=!1}},[f,u,o,b,x,c,n,y,_,D,L,w,T,O,g,e,k,N]);let W=Xn.useMemo(()=>({onKeyDown:D,onPointerDown:F,onClick:F}),[D,F]),q=Xn.useMemo(()=>({onKeyDown:D,onPointerDown:U,onMouseDown:U,onClickCapture:V,onMouseDownCapture(z){V(),B(z)},onPointerDownCapture(z){V(),B(z)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[D,V,B,U]);return Xn.useMemo(()=>n?{reference:W,floating:q,trigger:W}:{},[n,W,q])}var Xn,KN=p(()=>{"use strict";"use client";Xn=l(H(),1);Fi();Xl();vn();ut();qn();At();Ir();js();Bt();Vt();qu();uo();Nr();vd()});var XN=p(()=>{"use strict"});var _d,tb=p(()=>{"use strict";xn();Bt();Vt();_d=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(rt(99,this.componentName,t,this.componentName));n.setOpen(!0,Re(be.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,Re(be.imperativeAction))}}});function ZN(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),K(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=u,o.context.nested=i,o}var JN=p(()=>{"use strict";"use client";Fe();At()});function nb(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=te(r),{mounted:d,setMounted:c,transitionStatus:u}=Li(t,!1,!1,s),f=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=HS.useRef(d),g=HS.useRef(!1),h=vh(),x=()=>{m.current=!1,c(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&x())});let b=te(()=>{if(m.current){if(t){g.current=!0,h();return}x()}});return Eo({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:b}}var HS,FS=p(()=>{"use strict";"use client";HS=l(H(),1);ut();Fe();J0();dd();Da()});function tM(e){return t=>t==="touch"?e.current:!0}function ob(e,t=!1){let n=Ba(),o=Wa()!=null,r=gt(()=>e(n,o)).current;return ZN({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function rb({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function QN(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function rne(e,t){let n=jS.useRef(null);return te(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),QN(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),QN(t))})}function zS(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function US(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function nM(e,t,n,o={}){let r=n.reason,i=r===be.triggerHover,s=t&&r===be.triggerFocus,a=!t&&(r===be.triggerPress||r===be.escapeKey),d=US(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let u=zS(e.state,t,n.trigger,d()),f={...o.extraState,...u};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?eM.flushSync(c):c()}function ib(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=rne(e,n),s=te(d=>{let c=n.select("open"),u=n.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(u==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=te(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function sb(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=jS.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let m=e.context.triggerElements.getById(u);if(m)o.current=u,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===u?f=u:o.current=null)}}else o.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=Re(be.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function ab(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=nb({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return gt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function lb(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:Je,inactiveTriggerProps:Je,popupProps:Je})},[e])}function oM(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var jS,eM,kd,WS=p(()=>{"use strict";"use client";jS=l(H(),1),eM=l(Er(),1);Gt();Mu();ut();Fe();Gn();Oh();js();JN();FS();Bt();Vt();kd={tabIndex:-1,[Du]:""}});var $i,rM=p(()=>{"use strict";$i=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var iM=p(()=>{"use strict"});function tf(){return{s:ane,v:void 0,o:null,p:null}}function lne(e){return e instanceof aM?e.deref():e}function cne(e,t={}){let n=tf(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,u=!1;function f(){a>=r&&(s=n,n=tf(),a=0)}function m(){let g=n,{length:h}=arguments;for(let w=0,y=h;w<y;w++){let _=arguments[w];if(typeof _=="function"||typeof _=="object"&&_!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let S=v.get(_);S===void 0?(g=tf(),v.set(_,g)):g=S}else{let v=g.p;v===null&&(g.p=v=new Map);let S=v.get(_);S===void 0?(g=tf(),v.set(_,g),a++):g=S}}if(g.s===cb)return g.v;if(s!==null){let w=s;for(let y=0,_=h;y<_;y++){let v=arguments[y],S;if(typeof v=="function"||typeof v=="object"&&v!==null){let R=w.o;S=R!==null?R.get(v):void 0}else{let R=w.p;S=R!==null?R.get(v):void 0}if(S===void 0){w=null;break}w=S}if(w!==null&&w.s===cb){let y=g;return y.s=cb,y.v=w.v,f(),w.v}}let x=g,b=e.apply(null,arguments);if(c++,o){let w=lne(d);w!=null&&o(w,b)&&(b=w,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new aM(b):b}return x.s=cb,x.v=b,i&&f(),b}return m.clearCache=()=>{n=tf(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function dne(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function pne(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function une(e){let t=Array.isArray(e[0])?e[0]:e;return pne(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function lM(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),dne(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let u={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=cne,argsMemoizeOptions:h=[]}=u,x=sM(m),b=sM(h),w=une(r),y=f(function(){return i++,c.apply(null,arguments)},...x),_=!0,v=g(function(){s++;let{length:R}=w,P=new Array(R);for(let C=0;C<R;C++)P[C]=w[C].apply(null,arguments);return a=y.apply(null,P),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:y,dependencies:w,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function fne(e){let t;return{get(n){return t&&e(t.key,n)?t.value:$S},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function mne(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return $S}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:u}=c;for(let f=0;f<u;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function hne(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function GS(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=gne,maxSize:r=1,resultEqualityCheck:i}=n,s=hne(o),a=0,d=r<=1?fne(s):mne(r,s);function c(){let u=d.get(arguments);if(u===$S){if(u=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,a!==0&&a--)}d.put(arguments,u)}return u}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var ine,sne,aM,ane,cb,$S,sM,gne,qS=p(()=>{"use strict";ine=class{constructor(e){this.value=e}deref(){return this.value}},sne=()=>typeof WeakRef>"u"?ine:WeakRef,aM=sne(),ane=0,cb=1;$S=Symbol("NOT_FOUND");sM=e=>Array.isArray(e)?e:[e];gne=(e,t)=>e===t});var cM=p(()=>{"use strict";qS()});var dM,bne,xne,Nwe,pM=p(()=>{"use strict";xn();qS();cM();dM={maxSize:1,equalityCheck:Object.is},bne=lM({memoize:GS,memoizeOptions:dM}),xne=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...dM,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(rt(2));return(f,m,g,h)=>{let x=f.__cacheKey__;x||(x={id:i},f.__cacheKey__=x,i+=1);let b=r.get(x);if(!b){let w=a,y=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{w=[...a.slice(0,-1),()=>y[0],s];break}case 2:{w=[...a.slice(0,-1),()=>y[0],()=>y[1],s];break}default:{w=[...a.slice(0,-1),()=>y[0],()=>y[1],()=>y[2],s];break}}n&&(w=[...w,n]),b=bne(...w),b.selectorArgs=y,r.set(x,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},Nwe=xne()});var fM=wt(uM=>{"use strict";var Rd=H();function yne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var wne=typeof Object.is=="function"?Object.is:yne,vne=Rd.useState,Sne=Rd.useEffect,_ne=Rd.useLayoutEffect,kne=Rd.useDebugValue;function Rne(e,t){var n=t(),o=vne({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return _ne(function(){r.value=n,r.getSnapshot=t,YS(r)&&i({inst:r})},[e,n,t]),Sne(function(){return YS(r)&&i({inst:r}),e(function(){YS(r)&&i({inst:r})})},[e]),kne(n),n}function YS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!wne(e,n)}catch{return!0}}function Cne(e,t){return t()}var Ene=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Cne:Rne;uM.useSyncExternalStore=Rd.useSyncExternalStore!==void 0?Rd.useSyncExternalStore:Ene});var nf=wt((Owe,mM)=>{"use strict";mM.exports=fM()});var hM=wt(gM=>{"use strict";var db=H(),Tne=nf();function Pne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ine=typeof Object.is=="function"?Object.is:Pne,Nne=Tne.useSyncExternalStore,Mne=db.useRef,Ane=db.useEffect,One=db.useMemo,Lne=db.useDebugValue;gM.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Mne(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=One(function(){function d(g){if(!c){if(c=!0,u=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,Ine(u,g))return h;var x=o(g);return r!==void 0&&r(h,x)?(u=g,h):(u=g,f=x)}var c=!1,u,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=Nne(e,i[0],i[1]);return Ane(function(){s.hasValue=!0,s.value=a},[a]),Lne(a),a}});var xM=wt((Dwe,bM)=>{"use strict";bM.exports=hM()});function wM(){return XS}function vM(e){KS.push(e)}function of(e){let t=(n,o)=>{let r=gt(Dne).current,i;try{XS=r;for(let s of KS)s.before(r);i=e(n,o);for(let s of KS)s.after(r);r.didInitialize=!0}finally{XS=void 0}return i};return t.displayName=e.displayName||e.name,t}function pb(e){return yM.forwardRef(of(e))}function Dne(){return{didInitialize:!1}}var yM,KS,XS,Cd=p(()=>{"use strict";yM=l(H(),1);Gn();KS=[]});function ub(e,t,n,o,r){return Vne(e,t,n,o,r)}function Hne(e,t,n,o,r){let i=SM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,ZS.useSyncExternalStore)(e.subscribe,i,i)}function Fne(e,t,n,o,r){let i=wM();if(!i)return Hne(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function jne(e,t,n,o,r){return(0,_M.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var SM,ZS,_M,Bne,Vne,fb=p(()=>{"use strict";SM=l(H(),1),ZS=l(nf(),1),_M=l(xM(),1);ch();Cd();Bne=ad(19),Vne=Bne?Fne:jne;vM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,ZS.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var mb,JS=p(()=>{"use strict";fb();mb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return ub(this,t,n,o,r)}}});var rc,Or,kM=p(()=>{"use strict";"use client";rc=l(H(),1);JS();fb();ut();Fe();Gt();Or=class extends mb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){rc.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){rc.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return rc.useDebugValue(t),ub(this,this.selectors[t],n,o,r)}useContextCallback(t,n){rc.useDebugValue(t);let o=te(n??Ze);this.context[t]=o}useStateSetter(t){let n=rc.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var gb,zne,Une,RM,CM=p(()=>{"use strict";"use client";gb=l(H(),1),zne=l(Er(),1),Une=l(nf(),1),RM=l(E(),1)});var Ed=p(()=>{"use strict";iM();pM();fb();JS();kM();CM()});var zs=p(()=>{"use strict";uo();vd();Nr();wd();Kh()});var Wne,Td,QS=p(()=>{"use strict";Ed();FN();zs();Wne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Td=class extends Or{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:HN(),nested:o,triggerElements:i},Wne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&tN(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function bb(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Td({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Je,inactiveTriggerProps:Je,popupProps:Je}}function TM(e,t){return t!==void 0&&hb(e)&&rf(e)===t}function $ne(e,t){return TM(e,t)?!0:t!==void 0&&hb(e)&&rf(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var rf,hb,EM,xb,PM=p(()=>{"use strict";Gt();QS();rf=e=>e.triggerIdProp??e.activeTriggerId,hb=e=>e.openProp??e.open,EM=e=>(e.popupElement?.id??e.floatingId)||void 0;xb={open:hb,mounted:e=>e.mounted,transitionStatus:e=>hb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:rf,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:EM,isTriggerActive:(e,t)=>t!==void 0&&rf(e)===t,isOpenedByTrigger:(e,t)=>TM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&rf(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>$ne(e,t)?EM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function yb(e){let t=e_.useCallback(o=>e===void 0?Ze:e.subscribeStore(o),[e]),n=e_.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,IM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var e_,IM,NM=p(()=>{"use strict";"use client";e_=l(H(),1),IM=l(nf(),1);Gt()});var Lr=p(()=>{"use strict";XN();tb();WS();rM();PM();NM()});function t_(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Ba(),i=Wa()!=null,s=gt(()=>new Td({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new $i,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var MM=p(()=>{"use strict";"use client";At();Mu();Fe();Gn();Lr();js();QS()});function o_(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Gi.useRef(!1),a=Gi.useRef(null),d=Gi.useRef(!0),c=Ct();Gi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=tt(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ke(b)&&b===Sn(Le(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function x(){d.current=!1}return Kn(Be(m,"blur",g),n_&&Be(m,"keydown",h,!0),n_&&Be(m,"pointerdown",x,!0))},[e,n]),Gi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===be.triggerPress||m.reason===be.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let u=Gi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=ht(m.nativeEvent);if(je(h)){if(n_&&!m.relatedTarget){if(!d.current&&!Ds(h))return}else if(!aN(h))return}let x=Fa(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:w}=m;if(e.select("open")&&x||!o){e.setOpen(!0,Re(be.triggerFocus,b,w));return}c.start(o,()=>{s.current||e.setOpen(!0,Re(be.triggerFocus,b,w))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,x=je(g)&&g.hasAttribute(Wi("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),w=Sn(Le(b));!g&&w===b||_e(i.current.floatingContext?.refs.floating.current,w)||_e(b,w)||x||Fa(g??w,e.context.triggerElements)||e.setOpen(!1,Re(be.triggerFocus,h))})}}},[i,o,e,c]);return Gi.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Gi,n_,AM=p(()=>{"use strict";"use client";Gi=l(H(),1);Fi();Ir();Xl();vn();qn();At();qu();uo();Bt();Vt();n_=_t.os.mac&&_t.engine.webkit});function Pd(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&wb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),wb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function vb(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=wb.get(n);i&&i!==e&&Pd(i),Pd(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,wb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Id(e){let t=e.context.dataRef.current,n=gt(()=>t.hoverInteractionState??r_.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),ld(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var r_,wb,Sb=p(()=>{"use strict";"use client";ph();Gn();qn();zs();r_=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new po;restTimeout=new po;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},wb=new WeakMap});function s_(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Ar(),u=Wa(),f=Id(e),m=Ct(),g=te(()=>Vh(d.current.openEvent?.type,f.interactedInside)),h=te(()=>lN(d.current.openEvent?.type)),x=te(()=>{Pd(f)});K(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,x())},[i,f,x]),i_.useEffect(()=>x,[x]),K(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,w=s,y=Le(s),_=c?.nodesRef.current.find(P=>P.id===u)?.context?.elements.floating;_&&(_.style.pointerEvents="");let v=f.pointerEventsScopeElement!==w?f.pointerEventsScopeElement:null,S=_!==w?_:null,R=f.handleCloseOptions?.getScope?.()??v??S??ai(b,"[data-rootownerid]")??y.body;return vb(f,{scopeElement:R,referenceElement:b,floatingElement:w}),()=>{x()}}},[n,i,a,s,f,h,c,u,x]),i_.useEffect(()=>{if(!n)return;function b(){return!!(c&&u&&Mr(c.nodesRef.current,u).length>0)}function w(P){let C=ci(o,"close",f.pointerType),I=()=>{e.setOpen(!1,Re(be.triggerHover,P)),c?.events.emit("floating.closed",P)};C?f.openChangeTimeout.start(C,I):(f.openChangeTimeout.clear(),I())}function y(P){let C=ht(P);if(!SS(C)){f.interactedInside=!1;return}f.interactedInside=ai(C,"[aria-haspopup]")!=null}function _(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",S),x()}function v(P){if(b()&&c){c.events.on("floating.closed",S);return}if(Fa(P.relatedTarget,e.context.triggerElements))return;let C=d.current.floatingContext?.nodeId??r,I=P.relatedTarget;if(!(c&&C&&je(I)&&Mr(c.nodesRef.current,C,!1).some(k=>_e(k.context?.elements.floating,I)))){if(f.handler){f.handler(P);return}x(),h()&&!g()&&w(P)}}function S(P){!c||!u||b()||m.start(0,()=>{c.events.off("floating.closed",S),e.setOpen(!1,Re(be.triggerHover,P)),c.events.emit("floating.closed",P)})}let R=s;return Kn(R&&Be(R,"mouseenter",_),R&&Be(R,"mouseleave",v),R&&Be(R,"pointerdown",y,!0),()=>{c?.events.off("floating.closed",S)})},[n,s,e,d,o,r,h,g,x,f,c,u,m])}var i_,OM=p(()=>{"use strict";"use client";i_=l(H(),1);Fi();Xl();Fe();vn();ut();qn();At();Bt();Vt();js();uo();vd();Sb();ju()});function a_(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=Gne,externalTree:c,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:x,events:b}=e.context,w=Ar(c),y=Id(e),_=Ga.useRef(!1),v=St(r),S=St(o),R=St(s),P=St(n),C=St(g),I=St(m),A=te(()=>Vh(x.current.openEvent?.type,y.interactedInside)),k=te(()=>C.current?.()!==!1),M=te((T,O,F)=>{let D=e.context.triggerElements;if(D.hasElement(O))return!T||!_e(T,O);if(!je(F))return!1;let V=F;return D.hasMatchingElement(B=>_e(B,V))&&(!T||!_e(T,V))}),N=te(()=>{if(!y.handler)return;Le(e.select("domReferenceElement")).removeEventListener("mousemove",y.handler),y.handler=void 0}),L=te(()=>{Pd(y)});return u&&(y.handleCloseOptions=r?.__options),Ga.useEffect(()=>N,[N]),Ga.useEffect(()=>{if(!n)return;function T(O){O.open?_.current=!1:(_.current=O.reason===be.triggerHover,N(),y.openChangeTimeout.clear(),y.restTimeout.clear(),y.blockMouseMove=!0,y.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,y,N]),Ga.useEffect(()=>{if(!n)return;function T(U,W=!0){let q=ci(S.current,"close",y.pointerType);q?y.openChangeTimeout.start(q,()=>{e.setOpen(!1,Re(be.triggerHover,U)),w?.events.emit("floating.closed",U)}):W&&(y.openChangeTimeout.clear(),e.setOpen(!1,Re(be.triggerHover,U)),w?.events.emit("floating.closed",U))}let O=d.current??(u?e.select("domReferenceElement"):null);if(!je(O))return;function F(U){if(y.openChangeTimeout.clear(),y.blockMouseMove=!1,i&&!tr(y.pointerType))return;let W=_S(R.current),q=ci(S.current,"open",y.pointerType),z=ht(U),$=U.currentTarget??null,X=e.select("domReferenceElement"),J=$;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let ae of e.context.triggerElements.elements())if(_e(ae,z)){J=ae;break}}je($)&&je(X)&&!e.context.triggerElements.hasElement($)&&_e($,X)&&(J=X);let he=J==null?!1:M(X,J,z),ee=e.select("open"),xe=I.current?.()??e.select("transitionStatus")==="ending",ke=!ee&&xe&&_.current,de=!he&&je(J)&&je(X)&&_e(X,J)&&ke,ve=W>0&&!q,ie=he&&(ee||ke)||de,ye=!ee||he;if(ie){k()&&e.setOpen(!0,Re(be.triggerHover,U,J));return}ve||(q?y.openChangeTimeout.start(q,()=>{ye&&k()&&e.setOpen(!0,Re(be.triggerHover,U,J))}):ye&&k()&&e.setOpen(!0,Re(be.triggerHover,U,J)))}function D(U){if(A()){L();return}N();let W=e.select("domReferenceElement"),q=Le(W);y.restTimeout.clear(),y.restTimeoutPending=!1;let z=x.current.floatingContext??f?.();if(Fa(U.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||y.openChangeTimeout.clear();let X=d.current;y.handler=v.current({...z,tree:w,x:U.clientX,y:U.clientY,onClose(){L(),N(),P.current&&!A()&&X===e.select("domReferenceElement")&&T(U,!0)}}),q.addEventListener("mousemove",y.handler),y.handler(U);return}(y.pointerType==="touch"?!_e(e.select("floatingElement"),U.relatedTarget):!0)&&T(U)}function V(U){_e(O,U.relatedTarget)||(y.openChangeTimeout.clear(),y.restTimeout.clear(),y.restTimeoutPending=!1)}let B=h?Be(O,"mouseout",V):void 0;return a?Kn(Be(O,"mousemove",F,{once:!0}),Be(O,"mouseenter",F),Be(O,"mouseleave",D),B):Kn(Be(O,"mouseenter",F),Be(O,"mouseleave",D),B)},[N,L,x,S,e,n,v,y,u,M,A,i,a,R,d,w,P,f,I,k,h]),Ga.useMemo(()=>{if(!n)return;function T(O){y.pointerType=O.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(O){let{nativeEvent:F}=O,D=O.currentTarget,V=e.select("domReferenceElement"),B=e.select("open"),U=M(V,D,O.target);if(i&&!tr(y.pointerType))return;if(B&&U&&y.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let $=y.handleCloseOptions?.getScope?.()??D.ownerDocument.body;vb(y,{scopeElement:$,referenceElement:D,floatingElement:z})}}let W=_S(R.current);if(B&&!U||W===0||!U&&y.restTimeoutPending&&O.movementX**2+O.movementY**2<2)return;y.restTimeout.clear();function q(){if(y.restTimeoutPending=!1,A())return;let z=e.select("open");!y.blockMouseMove&&(!z||U)&&k()&&e.setOpen(!0,Re(be.triggerHover,F,D))}y.pointerType==="touch"?LM.flushSync(()=>{q()}):U&&B?q():(y.restTimeoutPending=!0,y.restTimeout.start(W,q))}}},[n,y,A,M,i,e,R,k])}var Ga,LM,Gne,DM=p(()=>{"use strict";"use client";Ga=l(H(),1),LM=l(Er(),1);Fi();Xl();vn();ut();Ha();At();Bt();Vt();js();uo();Nr();Sb();ju();Gne={current:null}});function BM(e){return _t.engine.webkit&&e.movementX===0&&e.movementY===0}function kb(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function _b(e,t){return kb(t,e===hS||e===Ah,e===Bu||e===Vu)}function l_(e,t,n){return kb(t,e===Ah,n?e===Bu:e===Vu)||e==="Enter"||e===" "||e===""}function qne(e,t,n){return kb(t,n?e===Bu:e===Vu,e===Ah)}function Yne(e,t,n,o){let r=n?e===Vu:e===Bu,i=e===hS;return t==="both"||t==="horizontal"&&o?e==="Escape":kb(t,r,i)}function c_(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:x=void 0,orientation:b="vertical",triggerOrientation:w=b,parentOrientation:y,id:_,resetOnPointerLeave:v=!0,externalTree:S,nestedReturnFocusRef:R,grid:P}=t,C=P!=null,I=e.useState("open"),A=e.useState("floatingElement"),k=e.useState("domReferenceElement"),M=e.context.dataRef,N=Kl(A),L=Fu(k),T=St(N),O=Wa(),F=Ar(S),D=jn.useRef(m),V=jn.useRef(s??-1),B=jn.useRef(null),U=jn.useRef(!0),W=te(G=>{r(V.current===-1?null:V.current,G)}),q=jn.useRef(!!A),z=jn.useRef(I),$=jn.useRef(!1),X=jn.useRef(!1),J=jn.useRef(null),he=St(x),ee=St(I),xe=St(s),ke=St(v),de=co(),ve=co(),ie=te(()=>{de.cancel();function G(me){f||(J.current=Sd(me,{sync:$.current,preventScroll:!0}))}let oe=n.current[V.current],se=X.current;oe&&G(oe),($.current?me=>me():me=>de.request(me))(()=>{let me=n.current[V.current]||oe;if(!me)return;oe||G(me),Se&&(se||!U.current)&&me.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{M.current.orientation=b},[M,b]),K(()=>{I||(B.current=null),(!I||m!=="auto")&&(D.current=m)},[I,m]),K(()=>{i&&(I&&A?(V.current=s??-1,D.current&&s!=null&&(X.current=!0,W())):q.current&&(V.current=-1,W()))},[i,I,A,s,W]),K(()=>{if(i){if(!I){$.current=!1;return}if(A)if(o==null){if($.current=!1,xe.current!=null)return;if(q.current&&(V.current=-1,ie()),(!z.current||!q.current)&&D.current&&(B.current!=null||D.current===!0&&B.current==null)){let G=0,oe=()=>{n.current[0]==null?(G<2&&(G?ne=>ve.request(ne):queueMicrotask)(oe),G+=1):(V.current=B.current==null||l_(B.current,w,u)||c?Zl(n):yd(n),B.current=null,W())};oe()}}else Hs(n.current,o)||(V.current=o,ie(),X.current=!1)}},[i,I,A,o,xe,c,n,w,u,W,ie,ve]),K(()=>{if(!i||A||!F||f||!q.current)return;let G=F.nodesRef.current,oe=G.find(me=>me.id===O)?.context?.elements.floating,se=Sn(Le(k??oe??null)),ne=G.some(me=>me.context&&_e(me.context.elements.floating,se));oe&&!ne&&U.current&&oe.focus({preventScroll:!0})},[i,A,k,F,O,f]),K(()=>{z.current=I,q.current=!!A});let ye=o!=null,ae=te(G=>{if(!ee.current)return;let oe=n.current.indexOf(G.currentTarget);oe!==-1&&(V.current!==oe||o!==oe)&&(V.current=oe,W(G))}),Y=te(()=>y??F?.nodesRef.current.find(G=>G.id===O)?.context?.dataRef?.current.orientation),pe=te(()=>Zl(n,he.current)),Q=te(G=>{if(U.current=!1,$.current=!0,G.which===229||!ee.current&&G.currentTarget===T.current)return;if(c&&Yne(G.key,b,u,C)){_b(G.key,Y())||Io(G),e.setOpen(!1,Re(be.listNavigation,G.nativeEvent));let me=R?.current??k;Ke(me)&&me.focus();return}o!=null&&o!==V.current&&!Hs(n.current,o)&&(V.current=o);let oe=V.current,se=Zl(n,x),ne=yd(n,x);if(L||(G.key==="Home"&&(Io(G),V.current=se,W(G)),G.key==="End"&&(Io(G),V.current=ne,W(G))),P!=null){let me=P(G,V.current,n,b,d,u,x,se,ne);if(me!=null&&me!==V.current&&(V.current=me,W(G)),b==="both")return}if(_b(G.key,b)){Io(G);let me=Sn(G.currentTarget.ownerDocument);if(I&&!f&&_e(G.currentTarget,me)&&!n.current.some(et=>et!=null&&_e(et,me))){V.current=l_(G.key,b,u)?se:ne,W(G),o===V.current&&ie();return}let{index:Qe,wrapped:mt}=yN(n.current,oe,{decrement:!l_(G.key,b,u),loopFocus:d,allowEscape:a,disabledIndices:x,minIndex:se,maxIndex:ne});mt&&($.current=!1),V.current=Qe,W(G)}}),Se=jn.useMemo(()=>({onFocus(oe){$.current=!0,ae(oe)},onClick({currentTarget:oe}){f||oe.focus({preventScroll:!0})},onMouseMove(oe){BM(oe)||($.current=!0,X.current=!1,g&&ae(oe))},onPointerLeave(oe){if(!ee.current||!U.current||oe.pointerType==="touch")return;$.current=!0;let se=oe.relatedTarget;if(!(!g||n.current.includes(se))&&ke.current&&(J.current?.(),J.current=null,V.current=-1,W(oe),!f)){let ne=T.current,me=Sn(Le(ne));ne&&_e(ne,me)&&ne.focus({preventScroll:!0})}}}),[ae,ee,T,g,n,W,ke,f]),re=jn.useMemo(()=>f&&I&&ye&&{"aria-activedescendant":`${_}-${o}`},[f,I,ye,_,o]),fe=jn.useMemo(()=>({...L?{}:re,onKeyDown(G){if(G.key==="Tab"&&G.shiftKey&&I&&!f){let oe=ht(G.nativeEvent);if(oe&&!_e(T.current,oe))return;Io(G);let se=Re(be.focusOut,G.nativeEvent);e.setOpen(!1,se);let ne=R?.current??k;!se.isCanceled&&Ke(ne)&&ne.focus();return}Q(G)},onPointerMove(G){BM(G)||(U.current=!0)}}),[re,Q,T,L,e,I,f,k,R]),Me=jn.useMemo(()=>{function G(ne){e.setOpen(!0,Re(be.listNavigation,ne.nativeEvent,ne.currentTarget))}function oe(ne){m==="auto"&&ji(ne.nativeEvent)&&(D.current=!f)}function se(ne){D.current=m,m==="auto"&&md(ne.nativeEvent)&&(D.current=!0)}return{onKeyDown(ne){let me=e.select("open");U.current=!1;let Qe=ne.key.startsWith("Arrow"),mt=qne(ne.key,Y(),u),et=_b(ne.key,me?b:w),yt=(c?mt:et)||ne.key==="Enter"||ne.key.trim()==="";if(f&&me&&(!c||Ds(ne.currentTarget)))return Q(ne);if(!(!me&&!h&&Qe)){if(yt){let dn=_b(ne.key,Y());B.current=c&&dn?null:ne.key}if(c){mt&&(Io(ne),me?(V.current=pe(),W(ne),f&&T.current?.focus()):G(ne));return}et&&(xe.current!=null&&(V.current=xe.current),Io(ne),!me&&h?G(ne):Q(ne),me&&W(ne))}},onFocus(ne){ne.target===ne.currentTarget&&e.select("open")&&!f&&(V.current=-1,W(ne))},onPointerDown:se,onPointerEnter:se,onMouseDown:oe,onClick:oe}},[Q,m,pe,c,W,e,h,b,w,Y,u,xe,f,T]),We=jn.useMemo(()=>({...re,...Me}),[re,Me]);return jn.useMemo(()=>i?{reference:We,floating:fe,item:Se,trigger:Me}:{},[i,We,fe,Me,Se])}var jn,VM=p(()=>{"use strict";"use client";jn=l(H(),1);Oi();Fe();vn();ut();Ha();Ir();At();Bt();Vt();js();wd();Oh();uo();MS();Nr()});function d_(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:u=null}=t,f=te(a),m=e.useState("open"),g=Ct(),h=ic.useRef(""),x=ic.useRef(u??r??-1),b=ic.useRef(null),w=te(v=>{function S(L){return o?.current[L]}function R(L){let T=S(L);return T&&!Jl(T)||T?.matches(":disabled")?!1:s==null||!Fs(Tr,L,s)}function P(L,T,O=0){if(L.length===0)return-1;let F=(O%L.length+L.length)%L.length,D=T.toLowerCase();for(let V=0;V<L.length;V+=1){let B=(F+V)%L.length;if(!(!L[B]?.toLowerCase().startsWith(D)||!R(B)))return B}return-1}let C=n.current;if(h.current.length>0&&v.key===" "&&(Io(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&P(C,h.current)===-1&&v.key!==" "&&f?.(!1),C==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(Io(v),f?.(!0));let I=h.current==="";I&&(x.current=u??r??-1),C.every((L,T)=>L&&R(T)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",x.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",x.current=b.current,f?.(!1)});let M=((I?u??r??-1:x.current)??0)+1,N=P(C,h.current,M);N!==-1?(i?.(N,v),b.current=N):v.key!==" "&&(h.current="",f?.(!1))}),y=te(v=>{let S=v.relatedTarget,R=e.select("domReferenceElement"),P=e.select("floatingElement");_e(R,S)||_e(P,S)||(g.clear(),h.current="",x.current=b.current,f?.(!1))});K(()=>{!m&&u!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,u,g,f]);let _=ic.useMemo(()=>({onKeyDown:w,onBlur:y}),[w,y]);return ic.useMemo(()=>d?{reference:_,floating:_}:{},[d,_])}var ic,HM=p(()=>{"use strict";"use client";ic=l(H(),1);Fe();ut();qn();Gt();wd();uo();Nr()});function Rb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Cb(e,t,n,o,r,i,s,a,d,c){let u=!1;return Rb(e,t,n,o,r,i)&&(u=!u),Rb(e,t,r,i,s,a)&&(u=!u),Rb(e,t,s,a,d,c)&&(u=!u),Rb(e,t,d,c,n,o)&&(u=!u),u}function Xne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Eb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function p_(e={}){let{blockPointerEvents:t=!1}=e,n=new po,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:u})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,x=typeof performance<"u"?performance.now():0;function b(y,_){let v=performance.now(),S=v-x;if(g===null||h===null||S===0)return g=y,h=_,x=v,!1;let R=y-g,P=_-h,C=R*R+P*P,I=S*S*Kne;return g=y,h=_,x=v,C<I}function w(){n.clear(),d()}return function(_){n.clear();let v=a.domReference,S=a.floating;if(!v||!S||f==null||r==null||i==null)return;let{clientX:R,clientY:P}=_,C=ht(_),I=_.type==="mouseleave",A=_e(S,C),k=_e(v,C);if(A&&(m=!0,!I))return;if(k&&(m=!1,!I)){m=!0;return}if(I&&je(_.relatedTarget)&&_e(S,_.relatedTarget))return;function M(){return!!(u&&Mr(u.nodesRef.current,c).length>0)}function N(){M()||w()}if(M())return;let L=v.getBoundingClientRect(),T=S.getBoundingClientRect(),O=r>T.right-T.width/2,F=i>T.bottom-T.height/2,D=T.width>L.width,V=T.height>L.height,B=(D?L:T).left,U=(D?L:T).right,W=(V?L:T).top,q=(V?L:T).bottom;if(f==="top"&&i>=L.bottom-1||f==="bottom"&&i<=L.top+1||f==="left"&&r>=L.right-1||f==="right"&&r<=L.left+1){N();return}let z=!1;switch(f){case"top":z=Eb(R,P,B,L.top+1,U,T.bottom-1);break;case"bottom":z=Eb(R,P,B,T.top+1,U,L.bottom-1);break;case"left":z=Eb(R,P,T.right-1,q,L.left+1,W);break;case"right":z=Eb(R,P,L.right-1,q,T.left+1,W);break;default:}if(z)return;if(m&&!Xne(R,P,L)){N();return}if(!I&&b(R,P)){N();return}let $=!1;switch(f){case"top":{let X=D?Pt/2:Pt*4,J=D||O?r+X:r-X,he=D?r-X:O?r+X:r-X,ee=i+Pt+1,xe=O||D?T.bottom-Pt:T.top,ke=O?D?T.bottom-Pt:T.top:T.bottom-Pt;$=Cb(R,P,J,ee,he,ee,T.left,xe,T.right,ke);break}case"bottom":{let X=D?Pt/2:Pt*4,J=D||O?r+X:r-X,he=D?r-X:O?r+X:r-X,ee=i-Pt,xe=O||D?T.top+Pt:T.bottom,ke=O?D?T.top+Pt:T.bottom:T.top+Pt;$=Cb(R,P,J,ee,he,ee,T.left,xe,T.right,ke);break}case"left":{let X=V?Pt/2:Pt*4,J=V||F?i+X:i-X,he=V?i-X:F?i+X:i-X,ee=r+Pt+1,xe=F||V?T.right-Pt:T.left,ke=F?V?T.right-Pt:T.left:T.right-Pt;$=Cb(R,P,xe,T.top,ke,T.bottom,ee,J,ee,he);break}case"right":{let X=V?Pt/2:Pt*4,J=V||F?i+X:i-X,he=V?i-X:F?i+X:i-X,ee=r-Pt,xe=F||V?T.left+Pt:T.right,ke=F?V?T.left+Pt:T.right:T.left+Pt;$=Cb(R,P,ee,J,ee,he,xe,T.top,ke,T.bottom);break}default:}$?m||n.start(40,N):N()}};return o.__options={...e,blockPointerEvents:t},o}var FM,Kne,Pt,jM=p(()=>{"use strict";At();qn();uo();vd();FM=.1,Kne=FM*FM,Pt=.5});function zM(e,t,n){let{reference:o,floating:r}=e,i=No(t),s=$u(t),a=Wu(s),d=Hn(t),c=i==="y",u=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:u,y:o.y-r.height};break;case"bottom":g={x:u,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=nr(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function UM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=Ui(t,e),h=$h(g),b=a[m?f==="floating"?"reference":"floating":f],w=Bs(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:d})),y=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},S=Bs(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:y,offsetParent:_,strategy:d}):y);return{top:(w.top-S.top+h.top)/v.y,bottom:(S.bottom-w.bottom+h.bottom)/v.y,left:(w.left-S.left+h.left)/v.x,right:(S.right-w.right+h.right)/v.x}}async function Jne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Hn(n),a=nr(n),d=No(n)==="y",c=GM.has(s)?-1:1,u=i&&d?-1:1,f=Ui(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*u,y:m*c}:{x:m*c,y:g*u}}var Zne,WM,$M,GM,qM,YM,KM,XM,ZM=p(()=>{"use strict";Vs();Vs();Zne=50,WM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:UM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=zM(c,o,d),m=o,g=0,h={};for(let x=0;x<i.length;x++){let b=i[x];if(!b)continue;let{name:w,fn:y}=b,{x:_,y:v,data:S,reset:R}=await y({x:u,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});u=_??u,f=v??f,h[w]={...h[w],...S},R&&g<Zne&&(g++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(c=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=zM(c,m,d)),x=-1)}return{x:u,y:f,placement:m,strategy:r,middlewareData:h}},$M=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:x=!0,...b}=Ui(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let w=Hn(r),y=No(a),_=Hn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),S=m||(_||!x?[zu(a)]:bN(a)),R=h!=="none";!m&&R&&S.push(...xN(a,x,h,v));let P=[a,...S],C=await d.detectOverflow(t,b),I=[],A=((o=i.flip)==null?void 0:o.overflows)||[];if(u&&I.push(C[w]),f){let L=hN(r,s,v);I.push(C[L[0]],C[L[1]])}if(A=[...A,{placement:r,overflows:I}],!I.every(L=>L<=0)){var k,M;let L=(((k=i.flip)==null?void 0:k.index)||0)+1,T=P[L];if(T&&(!(f==="alignment"?y!==No(T):!1)||A.every(D=>No(D.placement)===y?D.overflows[0]>0:!0)))return{data:{index:L,overflows:A},reset:{placement:T}};let O=(M=A.filter(F=>F.overflows[0]<=0).sort((F,D)=>F.overflows[1]-D.overflows[1])[0])==null?void 0:M.placement;if(!O)switch(g){case"bestFit":{var N;let F=(N=A.filter(D=>{if(R){let V=No(D.placement);return V===y||V==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(V=>V>0).reduce((V,B)=>V+B,0)]).sort((D,V)=>D[1]-V[1])[0])==null?void 0:N[0];F&&(O=F);break}case"initialPlacement":O=a;break}if(r!==O)return{reset:{placement:O}}}return{}}}},GM=new Set(["left","top"]);qM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await Jne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},YM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:y=>{let{x:_,y:v}=y;return{x:_,y:v}}},...c}=Ui(e,t),u={x:n,y:o},f=await i.detectOverflow(t,c),m=No(r),g=Wh(m),h=u[g],x=u[m],b=(y,_)=>Uh(_+f[y==="y"?"top":"left"],_,_-f[y==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(x=b(m,x));let w=d.fn({...t,[g]:h,[m]:x});return{...w,data:{x:w.x-n,y:w.y-o,enabled:{[g]:s,[m]:a}}}}}},KM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:u=!0,crossAxis:f=!0}=Ui(e,t),m={x:r,y:i},g=No(s),h=Wh(g),x=m[h],b=m[g],w=Ui(c,t),y=typeof w=="number"?{mainAxis:w,crossAxis:0}:{mainAxis:(n=w.mainAxis)!=null?n:0,crossAxis:(o=w.crossAxis)!=null?o:0};if(u){let S=h==="y"?"height":"width",R=a.reference[h]-a.floating[S]+y.mainAxis,P=a.reference[h]+a.reference[S]-y.mainAxis;x<R?x=R:x>P&&(x=P)}if(f){var _,v;let S=h==="y"?"width":"height",R=GM.has(Hn(s)),P=a.reference[g]-a.floating[S]+(R&&((_=d.offset)==null?void 0:_[g])||0)+(R?0:y.crossAxis),C=a.reference[g]+a.reference[S]+(R?0:((v=d.offset)==null?void 0:v[g])||0)-(R?y.crossAxis:0);b<P?b=P:b>C&&(b=C)}return{[h]:x,[g]:b}}}},XM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=Ui(e,t),d=await r.detectOverflow(t,a),c=Hn(n),u=nr(n),f=No(n)==="y",{width:m,height:g}=o.floating,h,x;c==="top"||c==="bottom"?(h=c,x=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(x=c,h=u==="end"?"top":"bottom");let b=g-d.top-d.bottom,w=m-d.left-d.right,y=ja(g-d[h],b),_=ja(m-d[x],w),v=t.middlewareData.shift,S=!v,R=y,P=_;v!=null&&v.enabled.x&&(P=w),v!=null&&v.enabled.y&&(R=b),S&&!u&&(f?P=m-2*di(d.left,d.right):R=g-2*di(d.top,d.bottom)),await s({...t,availableWidth:P,availableHeight:R});let C=await r.getDimensions(i.floating);return m!==C.width||g!==C.height?{reset:{rects:!0}}:{}}}}});function eA(e){let t=wn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=za(n)!==i||za(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function f_(e){return je(e)?e:e.contextElement}function Nd(e){let t=f_(e);if(!Ke(t))return zi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=eA(t),s=(i?za(n.width):n.width)/o,a=(i?za(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function tA(e){let t=tt(e);return!Ch()||!t.visualViewport?Qne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function eoe(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===tt(e)}function sc(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=f_(e),s=zi(1);t&&(o?je(o)&&(s=Nd(o)):s=Nd(e));let a=eoe(i,n,o)?tA(i):zi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&o){let m=tt(i),g=je(o)?tt(o):o,h=m,x=Eh(h);for(;x&&g!==h;){let b=Nd(x),w=x.getBoundingClientRect(),y=wn(x),_=w.left+(x.clientLeft+parseFloat(y.paddingLeft))*b.x,v=w.top+(x.clientTop+parseFloat(y.paddingTop))*b.y;d*=b.x,c*=b.y,u*=b.x,f*=b.y,d+=_,c+=v,h=tt(x),x=Eh(h)}}return Bs({width:u,height:f,x:d,y:c})}function Tb(e,t){let n=Ou(e).scrollLeft;return t?t.left+n:sc(Vi(e)).left+n}function nA(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Tb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function toe(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Vi(o),a=t?Au(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=zi(1),u=zi(0),f=Ke(o);if((f||!i)&&((an(o)!=="body"||Gl(s))&&(d=Ou(o)),f)){let g=sc(o);c=Nd(o),u.x=g.x+o.clientLeft,u.y=g.y+o.clientTop}let m=s&&!f&&!i?nA(s,d):zi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+u.x+m.x,y:n.y*c.y-d.scrollTop*c.y+u.y+m.y}}function noe(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function ooe(e){let t=Ou(e),n=e.ownerDocument.body,o=di(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=di(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Tb(e),s=-t.scrollTop;return wn(n).direction==="rtl"&&(i+=di(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function ioe(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=tt(e),i=Vi(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,u=0;if(s){let m=!Ch()||t==="fixed";o?m||(c=-s.offsetLeft,u=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,u=s.offsetTop))}if(Tb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),x=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-x),w=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;w<=roe&&(a-=w)}return{width:a,height:d,x:c,y:u}}function soe(e,t){let n=sc(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Nd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function JM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=ioe(e,n,t);else if(t==="document")o=ooe(Vi(e));else if(je(t))o=soe(t,n);else{let r=tA(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Bs(o)}function aoe(e,t){let n=t.get(e);if(n)return n;let o=Va(e,[],!1).filter(a=>je(a)&&an(a)!=="body"),r=null,i=wn(e).position==="fixed",s=i?Bi(e):e;for(;je(s)&&!Hi(s);){let a=wn(s),d=Rh(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Bi(s)}return t.set(e,o),o}function loe(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Au(t)?[]:aoe(t,this._c):[].concat(n),o],a=JM(t,s[0],r),d=a.top,c=a.right,u=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=JM(t,s[m],r);d=di(g.top,d),c=ja(g.right,c),u=ja(g.bottom,u),f=di(g.left,f)}return{width:c-f,height:u-d,x:f,y:d}}function coe(e){let{width:t,height:n}=eA(e);return{width:t,height:n}}function doe(e,t,n){let o=Ke(t),r=Vi(t),i=n==="fixed",s=sc(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=zi(0);if((o||!i)&&((an(t)!=="body"||Gl(r))&&(a=Ou(t)),o)){let m=sc(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=Tb(r));let c=r&&!o&&!i?nA(r,a):zi(0),u=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:u,y:f,width:s.width,height:s.height}}function u_(e){return wn(e).position==="static"}function QM(e,t){if(!Ke(e)||wn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Vi(e)===n&&(n=n.ownerDocument.body),n}function oA(e,t){let n=tt(e);if(Au(e))return n;if(!Ke(e)){let r=Bi(e);for(;r&&!Hi(r);){if(je(r)&&!u_(r))return r;r=Bi(r)}return n}let o=QM(e,t);for(;o&&E4(o)&&u_(o);)o=QM(o,t);return o&&Hi(o)&&u_(o)&&!Rh(o)?n:o||T4(e)||n}function uoe(e){return wn(e).direction==="rtl"}function rA(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function foe(e,t,n){let o=null,r,i=Vi(e);function s(){var u;clearTimeout(r),(u=o)==null||u.disconnect(),o=null}function a(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:x,height:b}=m;if(u||t(),!x||!b)return;let w=Uu(h),y=Uu(i.clientWidth-(g+x)),_=Uu(i.clientHeight-(h+b)),v=Uu(g),R={rootMargin:-w+"px "+-y+"px "+-_+"px "+-v+"px",threshold:di(0,ja(1,f))||1},P=!0;function C(I){let A=I[0].intersectionRatio;if(!rA(m,e.getBoundingClientRect()))return a();if(A!==f){if(!P)return a();A?a(!1,A):r=setTimeout(()=>{a(!1,1e-7)},1e3)}P=!1}try{o=new IntersectionObserver(C,{...R,root:i.ownerDocument})}catch{o=new IntersectionObserver(C,R)}o.observe(e)}let d=tt(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function af(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=f_(e),u=r||i?[...c?Va(c):[],...t?Va(t):[]]:[];u.forEach(w=>{r&&w.addEventListener("scroll",n),i&&w.addEventListener("resize",n)});let f=c&&a?foe(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(w=>{let[y]=w;y&&y.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var _;(_=g)==null||_.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,x=d?sc(e):null;d&&b();function b(){let w=sc(e);x&&!rA(x,w)&&n(),x=w,h=requestAnimationFrame(b)}return n(),()=>{var w;u.forEach(y=>{r&&y.removeEventListener("scroll",n),i&&y.removeEventListener("resize",n)}),f?.(),(w=g)==null||w.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var Qne,roe,poe,sf,iA,sA,aA,lA,cA,Pb,m_=p(()=>{"use strict";ZM();Vs();At();Qne=zi(0);roe=25;poe=async function(e){let t=this.getOffsetParent||oA,n=this.getDimensions,o=await n(e.floating);return{reference:doe(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};sf={convertOffsetParentRelativeRectToViewportRelativeRect:toe,getDocumentElement:Vi,getClippingRect:loe,getOffsetParent:oA,getElementRects:poe,getClientRects:noe,getDimensions:coe,getScale:Nd,isElement:je,isRTL:uoe};iA=qM,sA=YM,aA=$M,lA=XM,cA=KM,Pb=(e,t,n)=>{let o=new Map,r=n??{},i={...sf,...r.platform,_c:o};return WM(e,t,{...r,platform:i})}});function Nb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!Nb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!Nb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function fA(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function dA(e,t){let n=fA(e);return Math.round(t*n)/n}function g_(e){let t=fn.useRef(e);return Ib(()=>{t.current=e}),t}function mA(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[u,f]=fn.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=fn.useState(o);Nb(m,o)||g(o);let[h,x]=fn.useState(null),[b,w]=fn.useState(null),y=fn.useCallback(D=>{D!==R.current&&(R.current=D,x(D))},[]),_=fn.useCallback(D=>{D!==P.current&&(P.current=D,w(D))},[]),v=i||h,S=s||b,R=fn.useRef(null),P=fn.useRef(null),C=fn.useRef(u),I=d!=null,A=g_(d),k=g_(r),M=g_(c),N=fn.useCallback(()=>{if(!R.current||!P.current)return;let D={placement:t,strategy:n,middleware:m};k.current&&(D.platform=k.current),Pb(R.current,P.current,D).then(V=>{let B={...V,isPositioned:M.current!==!1};L.current&&!Nb(C.current,B)&&(C.current=B,uA.flushSync(()=>{f(B)}))})},[m,t,n,k,M]);Ib(()=>{c===!1&&C.current.isPositioned&&(C.current.isPositioned=!1,f(D=>({...D,isPositioned:!1})))},[c]);let L=fn.useRef(!1);Ib(()=>(L.current=!0,()=>{L.current=!1}),[]),Ib(()=>{if(v&&(R.current=v),S&&(P.current=S),v&&S){if(A.current)return A.current(v,S,N);N()}},[v,S,N,A,I]);let T=fn.useMemo(()=>({reference:R,floating:P,setReference:y,setFloating:_}),[y,_]),O=fn.useMemo(()=>({reference:v,floating:S}),[v,S]),F=fn.useMemo(()=>{let D={position:n,left:0,top:0};if(!O.floating)return D;let V=dA(O.floating,u.x),B=dA(O.floating,u.y);return a?{...D,transform:"translate("+V+"px, "+B+"px)",...fA(O.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:V,top:B}},[n,a,O.floating,u.x,u.y]);return fn.useMemo(()=>({...u,update:N,refs:T,elements:O,floatingStyles:F}),[u,N,T,O,F])}var fn,pA,uA,goe,hoe,Ib,h_,b_,x_,y_,w_,v_=p(()=>{"use strict";m_();m_();fn=l(H(),1),pA=l(H(),1),uA=l(Er(),1),goe=typeof document<"u",hoe=function(){},Ib=goe?pA.useLayoutEffect:hoe;h_=(e,t)=>{let n=iA(e);return{name:n.name,fn:n.fn,options:[e,t]}},b_=(e,t)=>{let n=sA(e);return{name:n.name,fn:n.fn,options:[e,t]}},x_=(e,t)=>({fn:cA(e).fn,options:[e,t]}),y_=(e,t)=>{let n=aA(e);return{name:n.name,fn:n.fn,options:[e,t]}},w_=(e,t)=>{let n=lA(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var or=p(()=>{"use strict";pN();$N();eb();GN();YN();KN();MM();AM();OM();DM();VM();HM();jM();v_()});function gA({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,u]=S_.useState(0),[f,m]=S_.useState(0),g=c===0,h=oc(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(x){if(!e.context.outsidePressEnabledRef.current||"button"in x&&x.button!==0)return!1;if("touches"in x){if(x.type==="touchend"){if(x.changedTouches.length!==1||x.touches.length!==0)return!1}else if(x.touches.length!==1)return!1}let b=ht(x);if(g&&!i){if(s){let w=e.context.internalBackdropRef.current,y=e.context.backdropRef.current;return w||y?w===b||y===b||_e(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Mh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(x,b)=>{!e.select("open")&&!e.select("mounted")||(u(x),m(b))}),K(()=>{!o&&!r&&(u(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),lb(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var S_,hA=p(()=>{"use strict";"use client";S_=l(H(),1);Fe();mS();or();zs();Lr()});function Pn(e){let t=Mb.useContext(__);if(!e&&t===void 0)throw new Error(rt(27));return t}var Mb,__,qi=p(()=>{"use strict";"use client";xn();Mb=l(H(),1),__=Mb.createContext(void 0)});var Md,k_=p(()=>{"use strict";Ed();Md=class extends Or{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function xA(){let e=new $i;return new Md(Object.freeze(yA(void 0,e)),Object.freeze(wA(e)),bA)}function yA(e,t,n,o=!1){return{...bb(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function wA(e){return{popupRef:Ab.createRef(),backdropRef:Ab.createRef(),internalBackdropRef:Ab.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Ab,bA,Ob,R_=p(()=>{"use strict";Ab=l(H(),1);Ed();k_();Lr();bA={...xb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Ob=class extends Or{constructor(t,n,o){let r=new $i,i=yA(t,r,n,o);super(i,wA(r),bA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(zS(this.state,t,n.trigger)))}}});function SA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:u,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",x=h?!0:d,b=h||a,w=h?"alertdialog":"dialog",y=Pn(!0),_=y!=null,v={modal:x,disablePointerDismissal:b,nested:_,role:w},S=ob((k,M)=>new Ob({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},k,M),!0);S.useControlledProp("openProp",o),S.useControlledProp("triggerIdProp",f),S.useSyncedValues(v),S.useContextCallback("onOpenChange",i),S.useContextCallback("onOpenChangeComplete",s);let R=S.useState("open"),P=S.useState("mounted"),C=S.useState("payload");oM(S,R),sb(S);let{forceUnmount:I}=ab(R,S);vA.useImperativeHandle(c,()=>({unmount:I,close:()=>S.setOpen(!1,Re(be.imperativeAction))}),[I,S]);let A=R||P||u!=null;return(0,lf.jsxs)(__.Provider,{value:S,children:[u&&(0,lf.jsx)(rb,{handle:u,store:S}),A&&(0,lf.jsx)(gA,{store:S,parentContext:y?.context,isDrawer:g}),typeof n=="function"?n({payload:C}):n]})}var vA,lf,_A=p(()=>{"use strict";"use client";vA=l(H(),1);hA();qi();R_();Bt();Vt();Lr();lf=l(E(),1)});var kA,RA,CA=p(()=>{"use strict";"use client";kA=l(H(),1);qi();Ye();Ce();RA=kA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=Pn(),c=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return we("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:hd,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!u})})});var EA,TA,PA=p(()=>{"use strict";"use client";EA=l(H(),1);qi();Ye();Lu();Bt();Vt();TA=EA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=Pn(),u=c.useState("open"),{getButtonProps:f,buttonRef:m}=er({disabled:s,native:a}),g={disabled:s};function h(x){u&&c.setOpen(!1,Re(be.closePress,x.nativeEvent))}return we("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var IA,NA,MA=p(()=>{"use strict";"use client";IA=l(H(),1);qi();Ye();Po();NA=IA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Pn(),c=Mt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),we("p",t,{ref:n,props:[{id:c},a]})})});function Db(){let e=Lb.useContext(C_);if(e===void 0)throw new Error(rt(26));return e}var Lb,C_,Bb=p(()=>{"use strict";"use client";xn();Lb=l(H(),1),C_=Lb.createContext(void 0)});function boe(e){return Ke(e)&&e.tagName==="INPUT"}function T_(e){return!!(boe(e)&&e.selectionStart!=null||Ke(e)&&e.tagName==="TEXTAREA")}function P_(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=AA(e,t,"left"),c=Vb(e),u=Vb(t);n==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-u.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=AA(e,t,"top"),c=Vb(e),u=Vb(t);d-u.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-u.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function AA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Vb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Hb,Fb,jb,zb,Ub,Wb,Ad,E_,OA,cf=p(()=>{"use strict";At();zs();Hb="ArrowUp",Fb="ArrowDown",jb="ArrowLeft",zb="ArrowRight",Ub="Home",Wb="End",Ad=new Set([Hb,Fb,jb,zb,Ub,Wb]),E_="Shift",OA=[E_,"Control","Alt","Meta"]});var LA,$b=p(()=>{"use strict";LA="--nested-dialogs"});var CSe,ESe,TSe,PSe,DA,Gb=p(()=>{"use strict";Ce();CSe=j.open,ESe=j.closed,TSe=j.startingStyle,PSe=j.endingStyle,DA="data-nested-dialog-open"});var qb,M_=p(()=>{"use strict";sn();Ce();Gb();qb={...li,...To,nestedDialogOpen(e){return e?{[DA]:""}:null}}});var BA,VA,HA,FA=p(()=>{"use strict";"use client";BA=l(H(),1);or();qi();Ye();Bb();Da();cf();Lr();$b();M_();VA=l(E(),1),HA=BA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=Pn(),u=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),x=c.useState("mounted"),b=c.useState("nested"),w=c.useState("nestedOpenDialogCount"),y=c.useState("open"),_=c.useState("openMethod"),v=c.useState("titleElementId"),S=c.useState("transitionStatus"),R=c.useState("role"),P=m.useState("floatingId");Db(),Eo({open:y,ref:c.context.popupRef,onComplete(){y&&c.context.onOpenChangeComplete?.(!0)}});let C=a===void 0?tM(c.context.popupRef):a,I=w>0,A=c.useStateSetter("popupElement"),M=we("div",t,{state:{open:y,nested:b,transitionStatus:S,nestedDialogOpen:I},props:[g,{id:P,"aria-labelledby":v,"aria-describedby":u,role:R,...kd,hidden:!x,onKeyDown(N){Ad.has(N.key)&&N.stopPropagation()},style:{[LA]:w}},d],ref:[n,c.context.popupRef,A],stateAttributesMapping:qb});return(0,VA.jsx)(Ju,{context:m,openInteractionType:_,disabled:!x,closeOnFocusOut:!f,initialFocus:C,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:M})})});function Od(e){return ad(19)?e:e?"true":void 0}var Yb=p(()=>{"use strict";ch()});var jA,zA,Kb,A_=p(()=>{"use strict";jA=l(H(),1),zA=l(E(),1),Kb=jA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,zA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var UA,df,WA,$A=p(()=>{"use strict";"use client";UA=l(H(),1);Yb();or();qi();Bb();A_();df=l(E(),1),WA=UA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Pn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,df.jsx)(C_.Provider,{value:o,children:(0,df.jsxs)(Xu,{ref:n,...r,children:[s&&a===!0&&(0,df.jsx)(Kb,{ref:i.context.internalBackdropRef,inert:Od(!d)}),t.children]})}):null})});var GA,qA,YA=p(()=>{"use strict";"use client";GA=l(H(),1);qi();Ye();Po();qA=GA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Pn(),c=Mt(s);return d.useSyncedValueWithCleanup("titleElementId",c),we("h2",t,{ref:n,props:[{id:c},a]})})});function KA(e){let t=pf.useRef(""),n=pf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:pf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var pf,XA=p(()=>{"use strict";"use client";pf=l(H(),1)});function Yi(e,t){let n=ZA.useRef(e),o=te(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var ZA,Ld=p(()=>{"use strict";"use client";ZA=l(H(),1);Fe();ut()});function O_(e,t){let n=te((i,s)=>{(typeof e=="function"?e():e)||t(s||(_t.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=KA(n);return uf.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function JA(e){let[t,n]=uf.useState(null),o=O_(e,n);return Yi(e,r=>{r&&!e&&n(null)}),uf.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var uf,L_=p(()=>{"use strict";"use client";uf=l(H(),1);ut();XA();Ir();Ld()});var QA,e6,t6=p(()=>{"use strict";"use client";xn();QA=l(H(),1);Cd();qi();Ph();Ye();Ce();ec();Lr();Po();or();L_();e6=pb(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:u,...f}=t,m=Pn(!0),h=yb(u)??m;if(!h)throw new Error(rt(79));let x=Mt(d),b=h.useState("floatingRootContext"),w=h.useState("isOpenedByTrigger",x),y=h.useState("triggerPopupId",x),_=QA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:S}=ib(x,_,h,{payload:c}),{getButtonProps:R,buttonRef:P}=er({disabled:s,native:a}),C=ef(b),I=O_(()=>h.select("open"),M=>{h.set("openMethod",M)}),A={disabled:s,open:w},k=h.useState("triggerProps",S);return we("button",t,{state:A,ref:[P,n,v,_],props:[C.reference,k,I,{[Jh]:"",id:x,"aria-haspopup":"dialog","aria-expanded":w,"aria-controls":y},f,R],stateAttributesMapping:gd})})});var n6,o6,r6=p(()=>{"use strict";"use client";n6=l(H(),1);Ye();qi();Bb();M_();o6=n6.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Db(),c=Pn(),u=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),x=c.useStateSetter("viewportElement"),b=g>0;return we("div",t,{enabled:d||h,state:{open:u,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,x],stateAttributesMapping:qb,props:[{role:"presentation",hidden:!h,style:{pointerEvents:u?void 0:"none"},children:s},a]})})});function i6(){return new ff}var ff,s6=p(()=>{"use strict";R_();Bt();Vt();tb();ff=class extends _d{constructor(){super(xA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,Re(be.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var a6=p(()=>{"use strict"});var A_e,O_e,L_e,D_e,D_=p(()=>{"use strict";Ce();A_e=j.open,O_e=j.closed,L_e=j.startingStyle,D_e=j.endingStyle});var Xb=p(()=>{"use strict"});var V_e,c6=p(()=>{"use strict";Ce();V_e=$e.popupOpen});var F_e,j_e,z_e,U_e,V_=p(()=>{"use strict";Ce();F_e=j.open,j_e=j.closed,z_e=j.startingStyle,U_e=j.endingStyle});var p6=p(()=>{"use strict";a6();D_();Xb();$b();Gb();c6();V_()});function f6(e){let t=u6.useRef(!0);t.current&&(t.current=!1,e())}var u6,m6=p(()=>{"use strict";"use client";u6=l(H(),1)});function g6(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var h6=p(()=>{"use strict"});function Us(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function b6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!g6(e,t,(o,r)=>Us(o,r,n)):e!==t}function H_(e,t,n){return e?e.some(o=>o===void 0?!1:Us(t,o,n)):!1}function mf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Us(o,t,n)):-1}function woe(e,t){if(t!==F_)return o=>H_(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function j_(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(woe(t,n)):mf(e,t,n);return r===-1?null:r}function x6(e,t,n,o,r,i){return H_(o,t,r)?i!=null&&e>i&&H_(o,n[i],r)?i:e:e===i?j_(n,o,r,!0):i}function y6(e,t,n){return e.filter(o=>!Us(t,o,n))}var F_,gf=p(()=>{"use strict";h6();F_=(e,t)=>Object.is(e,t)});function Zb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var w6=p(()=>{"use strict"});function voe(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function _6(e){return voe(e?.[0])}function Soe(e){return _6(e)?e.flatMap(t=>t.items):e}function k6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(_6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function z_(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Zb(e)}function qa(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Zb(e.value):Zb(e)}function U_(e,t,n){function o(){return z_(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=Soe(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function R6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,S6.jsx)(v6.Fragment,{children:U_(r,t,n)},i)),o),[])}var v6,S6,Jb=p(()=>{"use strict";"use client";v6=l(H(),1);w6();S6=l(E(),1)});var C6,E6,W_=p(()=>{"use strict";C6="data-valid",E6="data-invalid"});var ac,_oe,P6,mn,rr=p(()=>{"use strict";W_();ac={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},_oe={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},P6={disabled:!1,..._oe},mn={valid(e){return e===null?null:e?{[C6]:""}:{[E6]:""}}}});function Ot(e=!0){let t=Qb.useContext($_);if(t.setValidityData===Ze&&!e)throw new Error(rt(28));return t}var Qb,koe,$_,mo=p(()=>{"use strict";"use client";xn();Qb=l(H(),1);Gt();pd();rr();koe={invalid:void 0,name:void 0,validityData:{state:ac,errors:[],error:"",value:"",initialValue:null},setValidityData:Ze,disabled:void 0,setTouched:Ze,setDirty:Ze,setFilled:Ze,setFocused:Ze,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:P6,registerFieldControl:Ze,validation:{getValidationProps:(e,t=Je)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Ze,getInputControl:()=>null,commit:async()=>{},change:Ze}},$_=Qb.createContext(koe)});function Ya(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Ot(),a=gt(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var hf=p(()=>{"use strict";"use client";Fe();Gn();mo()});function Zn(){return ex.useContext(Roe)}var ex,Roe,Ws=p(()=>{"use strict";"use client";ex=l(H(),1);pd();Roe=ex.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Ze,validationMode:"onSubmit",submitCountRef:{current:0}})});function Xt(){return tx.useContext(G_)}var tx,G_,Dr=p(()=>{"use strict";"use client";tx=l(H(),1);pd();G_=tx.createContext({controlId:void 0,registerControlId:Ze,resetControlId:Ze,labelId:void 0,setLabelId:Ze,messageIds:[],setMessageIds:Ze,getDescriptionProps:e=>e})});function Ka(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Xt(),s=Mt(),a=gt(()=>Symbol()),d=q_.useRef(!1),c=q_.useRef(!1),u=te(()=>{!d.current||r===Ze||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===Ze){u();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,u]),K(()=>u,[u]),(n?o:void 0)??t??s}var q_,bf=p(()=>{"use strict";"use client";q_=l(H(),1);Fe();ut();Gn();pd();Po();Dr()});function Ki(){return nx.useContext(Y_)?.direction??"ltr"}var nx,Y_,Dd=p(()=>{"use strict";"use client";nx=l(H(),1),Y_=nx.createContext(void 0)});var vke,Ske,K_=p(()=>{"use strict";Ce();vke=$e.popupOpen,Ske=$e.pressed});function Bd(e,t,n){let{setFocused:o,focusOwnerRef:r}=Ot(),i=te(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var ox=p(()=>{"use strict";"use client";Fe();ut();mo()});function N6(e,t){let n=Coe(t);return e.clientX>=n.left-rx&&e.clientX<=n.right+rx&&e.clientY>=n.top-rx&&e.clientY<=n.bottom+rx}function Coe(e){let t=e.getBoundingClientRect(),n=tt(e);if(_t.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=u-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var rx,M6=p(()=>{"use strict";vn();Ir();rx=5});function A6(e){return e==null?void 0:`${e}-label`}function O6(e,t){return e??t}var X_=p(()=>{"use strict";"use client"});function L6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,u]=Br.useState(null),f=Br.useRef(null),m=Ar(n),g=Br.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=mA({...e,elements:{...g,...c&&{reference:c}}}),x=Br.useCallback(_=>{let v=je(_)?{getBoundingClientRect:()=>_.getBoundingClientRect(),getClientRects:()=>_.getClientRects(),contextElement:_}:_;u(v),h.refs.setReference(v)},[h.refs]),b=Br.useMemo(()=>({...h.refs,setPositionReference:x,domReference:f}),[h.refs,x]),w=Br.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),y=Br.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:w,nodeId:t,rootStore:o}),[h,b,w,t,o,a,d]);return K(()=>{s&&(f.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=y;let _=m?.nodesRef.current.find(v=>v.id===t);_&&(_.context=y)}),Br.useMemo(()=>({...h,context:y,refs:b,elements:w,rootStore:o}),[h,b,w,y,o])}var Br,D6=p(()=>{"use strict";"use client";Br=l(H(),1);Fe();v_();At();js()});var Eoe,B6,V6=p(()=>{"use strict";Vs();Eoe=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:u=0}=Ui(e,t)||{};if(c==null)return{};let f=$h(u),m={x:n,y:o},g=$u(r),h=Wu(g),x=await s.getDimensions(c),b=g==="y",w=b?"top":"left",y=b?"bottom":"right",_=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],S=m[g]-i.reference[g],R=a.floating[_]||i.floating[h],P=v/2-S/2,C=R/2-x[h]/2-1,I=Math.min(f[w],C),A=Math.min(f[y],C),k=I,M=R-x[h]-A,N=R/2-x[h]/2+P,L=Uh(k,N,M),T=!d.arrow&&nr(r)!=null&&N!==L&&i.reference[h]/2-(N<k?I:A)-x[h]/2<0,O=T?N<k?N-k:N-M:0;return{[g]:m[g]+O,data:{[g]:L,centerOffset:N-L-O,...T&&{alignmentOffset:O}},reset:T}}}),B6=(e,t)=>{let{name:n,fn:o}=Eoe(e);return{name:n,fn:o,options:[e,t]}}});var H6,F6=p(()=>{"use strict";H6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Vd,Z_=p(()=>{"use strict";Vd={sideX:"left",sideY:"top"}});var ix,sx,j6,z6,U6,W6,$6,J_=p(()=>{"use strict";ix="--available-width",sx="--available-height",j6="--anchor-width",z6="--anchor-height",U6="--transform-origin",W6="--positioner-width",$6="--positioner-height"});function Z6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function K6(e,t,n){let{rects:o,placement:r}=e;return{side:Z6(t,Hn(r),n),align:nr(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function ax(e){return Toe(e,L6)}function Toe(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:x,mounted:b,collisionAvoidance:w,shift:y,nodeId:_,adaptiveOrigin:v,lazyFlip:S=!1,externalTree:R}=e,P=w.side||"flip",C=w.align||"flip",I=w.fallbackAxisSide||"end",A=y?.crossAxis??!1,k=y?.rootBoundary,M=typeof n=="function"?n:void 0,N=te(M),L=M?N:n,T=St(n),O=St(b),D=Ki()==="rtl",[V,B]=ir.useState(null);!b&&V!==null&&B(null);let U=S==="placement",W=V?Hn(V):null,q=V&&U?nr(V)||"center":null,z=W||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],$=q||s,X=$==="center"?z:`${z}-${$}`,J=c;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let he=1,ee=r==="bottom"?he:0,xe=r==="top"?he:0,ke=r==="right"?he:0,de=r==="left"?he:0,ve={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:J},ie=ir.useRef(null),ye=St(i),ae=St(a),Y=typeof i!="function"?i:0,pe=typeof a!="function"?a:0,Q=[];g&&Q.push(g),Q.push(h_(st=>{let rn=K6(st,r,D),un=typeof ye.current=="function"?ye.current(rn):ye.current,Wt=typeof ae.current=="function"?ae.current(rn):ae.current;return{mainAxis:un,crossAxis:Wt,alignmentAxis:Wt}},[Y,pe,D,r]));let Se=C==="none"&&P!=="shift",re=!Se&&(u||A||P==="shift"),fe=P==="none"?null:y_({...ve,padding:{top:J.top+he+ee,right:J.right+he+de,bottom:J.bottom+he+xe,left:J.left+he+ke},mainAxis:!A&&P==="flip",crossAxis:C==="flip"?"alignment":!1,fallbackAxisSideDirection:I}),Me=Se?null:b_({...ve,rootBoundary:k,mainAxis:C!=="none",crossAxis:re,limiter:u||A?void 0:x_(st=>{if(!ie.current)return{};let{width:rn,height:un}=ie.current.getBoundingClientRect(),Wt=No(Hn(st.placement)),$n=Wt==="y"?rn:un,Vn=Wt==="y"?J.left+J.right:J.top+J.bottom;return{offset:$n/2+Vn/2}})},[ve,u,A,k,J,C]);P==="shift"||C==="shift"||$==="center"?Q.push(Me,fe):Q.push(fe,Me),Q.push(w_({...ve,apply({elements:{floating:st},availableWidth:rn,availableHeight:un,rects:Wt}){if(!O.current)return;let $n=st.style;$n.setProperty(q6,`${rn}px`),$n.setProperty(Y6,`${un}px`);let Vn=tt(st).devicePixelRatio||1,{x:Ni,y:ze,width:pt,height:bn}=Wt.reference,Yo=(Math.round((Ni+pt)*Vn)-Math.round(Ni*Vn))/Vn,Ko=(Math.round((ze+bn)*Vn)-Math.round(ze*Vn))/Vn;$n.setProperty(j6,`${Yo}px`),$n.setProperty(z6,`${Ko}px`)}}),B6(st=>({element:ie.current||Le(st.elements.floating).createElement("div"),padding:ie.current?f:0}),[f]),{name:"transformOrigin",fn(st){let{elements:{floating:rn},middlewareData:un,placement:Wt,platform:$n,rects:Vn,y:Ni}=st,ze=Hn(Wt),pt=nr(Wt),bn=No(ze)==="y",Yo=ie.current,Ko=typeof i=="function"?i(K6(st,r,D)):i,ri;if(!Yo&&pt&&Math.abs(bn?un.shift?.x||0:un.shift?.y||0)<=1)ri=pt==="start"===(bn&&$n.isRTL?.(rn)===!0)?"100%":"0%";else{let Pa=bn?un.arrow?.x||0:un.arrow?.y||0,od=bn?Yo?.clientWidth||0:Yo?.clientHeight||0;ri=`${Pa+od/2}px`}let Xo=ze==="top"||ze==="left"?`calc(100% + ${Ko}px)`:`${-Ko}px`;return re&&bn&&Math.abs(un.shift?.y||0)>Ko&&(Xo=`${Vn.reference.y+Vn.reference.height/2-Ni}px`),rn.style.setProperty(U6,bn?`${ri} ${Xo}`:`${Xo} ${ri}`),{}}},H6,v),K(()=>{!b&&x&&x.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,x]);let We=ir.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:G,elements:oe,x:se,y:ne,middlewareData:me,update:Qe,placement:mt,context:et,isPositioned:yt,floatingStyles:dn}=t({rootContext:x,open:h?b:void 0,placement:X,middleware:Q,strategy:o,whileElementsMounted:h?void 0:(...st)=>af(...st,We),nodeId:_,externalTree:R}),{sideX:qo,sideY:ko}=me.adaptiveOrigin||Vd,pn=yt?o:"fixed",so=ir.useMemo(()=>{let st;return yt?v?st={position:pn,[qo]:se,[ko]:ne}:st={...dn,position:pn}:st={position:pn,top:0,left:0},st[q6]="100vw",st[Y6]="100vh",yt||(st.opacity=0),st},[v,pn,qo,se,ko,ne,dn,yt]),dt=ir.useRef(null);K(()=>{if(!b)return;let st=T.current,rn=typeof st=="function"?st():st,Wt=(X6(rn)?rn.current:rn)||null||null;Wt!==dt.current&&(G.setPositionReference(Wt),dt.current=Wt)},[b,G,L,T]),ir.useEffect(()=>{if(!b)return;let st=T.current;typeof st!="function"&&X6(st)&&st.current!==dt.current&&(G.setPositionReference(st.current),dt.current=st.current)},[b,G,L,T]),ir.useEffect(()=>{if(h&&b&&oe.reference&&oe.floating)return af(oe.reference,oe.floating,Qe,We)},[h,b,oe,Qe,We]);let ao=Hn(mt),Kt=Z6(r,ao,D),Ro=nr(mt)||"center",_r=!!me.hide?.referenceHidden;K(()=>{S&&b&&yt&&(ao!==z||U&&Ro!==$)&&B(mt)},[S,U,b,yt,mt,ao,Ro,z,$]);let kr=ir.useMemo(()=>({position:"absolute",top:me.arrow?.y,left:me.arrow?.x}),[me.arrow]),Rr=me.arrow?.centerOffset!==0;return ir.useMemo(()=>({positionerStyles:so,arrowStyles:kr,arrowRef:ie,arrowUncentered:Rr,side:Kt,align:Ro,physicalSide:ao,anchorHidden:_r,refs:G,context:et,isPositioned:yt,update:Qe}),[so,kr,ie,Rr,Kt,Ro,ao,_r,G,et,yt,Qe])}function X6(e){return e!=null&&"current"in e}var ir,q6,Y6,Q_=p(()=>{"use strict";"use client";ir=l(H(),1);Vs();vn();Fe();Ha();ut();or();D6();Dd();V6();F6();Z_();J_();q6=ix,Y6=sx});function Hd(e){return e==="starting"?ON:Je}var lx=p(()=>{"use strict";Gt();ec()});function cx(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),we("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Hd(o),r],stateAttributesMapping:li})}var ek=p(()=>{"use strict";"use client";Ce();Ye();lx()});function Q6(e,t,n,o){let[r,i]=J6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Le(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-Poe)},[e,t,n]),Mh(e&&(!t||r),o)}var J6,Poe,e8=p(()=>{"use strict";"use client";J6=l(H(),1);vn();mS();Fe();Poe=20});var t8,n8,o8=p(()=>{"use strict";"use client";t8=l(H(),1);Ye();n8=t8.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return we("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var r8=p(()=>{"use strict"});var uRe,fRe,i8=p(()=>{"use strict";Ce();uRe=$e.popupOpen,fRe=$e.pressed});var s8=p(()=>{"use strict"});var gRe,hRe,bRe,tk=p(()=>{"use strict";Ce();gRe=$e.popupOpen,hRe=j.startingStyle,bRe=j.endingStyle});var a8=p(()=>{"use strict";tk()});var wRe,vRe,SRe,_Re,nk=p(()=>{"use strict";Ce();wRe=j.open,vRe=j.closed,SRe=j.startingStyle,_Re=j.endingStyle});var ok=p(()=>{"use strict"});var RRe,CRe,ERe,TRe,PRe,rk=p(()=>{"use strict";Ce();RRe=j.open,CRe=j.closed,ERe=j.anchorHidden,TRe=j.side,PRe=j.align});var NRe,MRe,ARe,ORe,LRe,DRe,BRe,ik=p(()=>{"use strict";Ce();NRe=j.open,MRe=j.closed,ARe=j.startingStyle,ORe=j.endingStyle,LRe=j.side,DRe=j.align,BRe=j.anchorHidden});var HRe,FRe,jRe,zRe,sk=p(()=>{"use strict";Ce();HRe=j.open,FRe=j.closed,jRe=j.side,zRe=j.align});var f8=p(()=>{"use strict"});var m8=p(()=>{"use strict"});var Xa=p(()=>{"use strict"});var g8=p(()=>{"use strict";r8();i8();K_();s8();a8();nk();ok();rk();ik();sk();m8();Xa()});var h8,xf,b8=p(()=>{"use strict";"use client";h8=l(H(),1);Ph();Ye();xf=h8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:u,buttonRef:f}=er({disabled:i,focusableWhenDisabled:s,native:a});return we("button",t,{state:{disabled:i},ref:[n,f],props:[c,u]})})});var x8=p(()=>{"use strict"});var dx=p(()=>{"use strict";b8();x8()});var y8=p(()=>{"use strict"});function ux(){return px.useContext(ak)}var px,ak,fx=p(()=>{"use strict";"use client";px=l(H(),1),ak=px.createContext({disabled:!1})});function v8(e,t,n,o=!0,r,i){let[s,a]=w8.useState(),d=Mt(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return K(()=>{let m=e||t||c||!o?void 0:Hoe(n.current,d);s!==m&&a(m)}),f}function Hoe(e,t){let n=Foe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function Foe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var w8,S8=p(()=>{"use strict";"use client";w8=l(H(),1);Fe();Po()});var _8=p(()=>{"use strict"});var eCe,tCe,k8=p(()=>{"use strict";sn();eCe=Ue.startingStyle,tCe=Ue.endingStyle});var R8=p(()=>{"use strict";_8();y8();k8()});function cc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var mx=p(()=>{"use strict"});function dk(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function C8(e,t){let n=null;for(let o of e.keys())if(dk(o,t)){if(!o.validity.valid)return o;n??=o}return n}function E8(e){return{...ac,valid:!e,customError:e}}function ck(e){return e&&e.validationMessage?[e.validationMessage]:[]}function T8(e){let{elementRef:t,formRef:n}=Zn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Xt(),x=Ct(),b=$s.useRef(null),w=gt(()=>new Map).current,y=$s.useRef(0),_=$s.useRef(null),v=$s.useCallback((I,A)=>(w.set(I,A),()=>{w.delete(I)}),[w]),S=te(()=>{let I=C8(w,t.current);return I&&w.get(I)?.controlRef.current||null}),R=te(async(I,A=!1)=>{y.current+=1;let k=y.current;function M(z,$=a){let X=m.current??g;if(X==null)return;let J=n.current.fields.get(X);if(!J)return;let he=cc(z,$);n.current.fields.set(X,{...J,validityData:he})}function N(z,$){let X=z.valid===!1?$:[];return{value:I,state:z,error:X[0]??"",errors:X,initialValue:i.initialValue}}function L(z,$){let X=z.validity.customError?z.validationMessage:"",J=$.replace(/\r\n?/g,`
`);z.setCustomValidity(J),_.current=[z,J,X]}function T(){let z=_.current;_.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function O(z,$,X){let J=N(z,$);M(J,X),o(J)}function F(z){let $=lk.reduce((J,he)=>(J[he]=z.validity[he],J),{}),X=!1;for(let J of lk)if(J!=="valid"){if(J==="valueMissing"&&$[J])X=!0;else if($[J])return $}return X&&!d.current&&($.valid=!0,$.valueMissing=!1),$}function D(){return w.size>0?C8(w,t.current):b.current}let V=D();function B(){return V=D(),V?.willValidate?F(V):E8(!1)}if(A){if(c.valid!==!1||!V)return;if(!V.validity.valueMissing){T();let z=D(),$=z?.validity.customError?ck(z):[];O(E8($.length>0),$,!1);return}for(let z of lk)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&V.validity[z])return}x.clear(),T();let U=B(),W=ck(V),q=u();if(W.length===0||q){let z=Array.from(n.current.fields.values()).reduce((J,he)=>(he.name&&(J[he.name]=he.getValue()),J),{}),$=r(I,z),X;if(typeof $=="object"&&$!==null&&"then"in $){if(U.valid===!1?O(U,W):(f==="onSubmit"||!i.state.customError)&&(U.valid=null,O(U,W)),X=await $,k!==y.current)return;U=B()}else X=$;W=X?[].concat(X).filter(Boolean):[],W.length>0?(U.valid=!1,U.customError=!0,V?.willValidate&&L(V,W.join(`
`))):W=ck(V)}O(U,W)}),P=te((I,A=!1)=>{if(x.clear(),y.current+=1,A)return;let k=u();k&&I!==""&&s?x.start(s,()=>{R(I)}):R(I,!k)}),C=$s.useCallback((I,A={})=>Rt(h(A),c.valid===!1&&!c.disabled&&!I?{"aria-invalid":!0}:Je),[h,c.disabled,c.valid]);return $s.useMemo(()=>({getValidationProps:C,inputRef:b,registeredInputs:w,registerInput:v,getInputControl:S,commit:R,change:P}),[C,w,v,S,R,P])}var $s,lk,pk=p(()=>{"use strict";"use client";$s=l(H(),1);Gt();qn();ut();Gn();Dr();Oa();rr();Ws();mx();lk=Object.keys(ac)});var P8=p(()=>{"use strict"});var I8=p(()=>{"use strict";P8()});var N8=p(()=>{"use strict"});var M8=p(()=>{"use strict"});var hCe,bCe,A8=p(()=>{"use strict";sn();hCe=Ue.startingStyle,bCe=Ue.endingStyle});var O8=p(()=>{"use strict";M8();A8();R4();N8();k4()});function L8(e,t){let n=Mt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var D8=p(()=>{"use strict";"use client";Fe();Po()});function gx(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Xt(),d=te(g=>{a(g),r?.(g)}),c=L8(t,d),u=s??n;function f(g){if(i){i(g,u);return}if(!u)return;let h=qoe(g.currentTarget,u);Ke(h)&&Yoe(h)}function m(g){let h=ht(g.nativeEvent);ai(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:u,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function qoe(e,t){let n=e.getRootNode();for(;Qo(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Le(e).getElementById(t)}function Yoe(e){e.focus({focusVisible:!0})}var uk=p(()=>{"use strict";"use client";At();vn();ut();zs();D8();Dr()});var Fd,B8,V8=p(()=>{"use strict";"use client";Fd=l(H(),1);dd();Da();Ye();sn();B8=Fd.memo(Fd.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Fd.useRef(null),{transitionStatus:u,setMounted:f}=Li(a),g=we("span",t,{ref:[n,c],state:{selected:a,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var H8=p(()=>{"use strict"});var F8=p(()=>{"use strict"});var LCe,DCe,j8=p(()=>{"use strict";Ce();LCe=$e.popupOpen,DCe=$e.pressed});var VCe,HCe,z8=p(()=>{"use strict";sn();VCe=Ue.startingStyle,HCe=Ue.endingStyle});var U8=p(()=>{"use strict";H8();K_();F8();j8();nk();ok();rk();ik();sk();f8();z8();tk();Xa()});var fk=p(()=>{"use strict"});function $8(e){let t=hx.useContext(Qoe);if(t===void 0&&!e)throw new Error(rt(69));return t}var hx,Qoe,G8=p(()=>{"use strict";"use client";xn();hx=l(H(),1),Qoe=hx.createContext(void 0)});function bx(e){let[t,n]=q8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var q8,mk=p(()=>{"use strict";"use client";q8=l(H(),1)});function gk(e){let t=wn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(za(n)!==i||za(o)!==s)&&(n=i,o=s),{width:n,height:o}}var Y8=p(()=>{"use strict";Vs();At()});var yf,wf,hk=p(()=>{"use strict";yf="--popup-width",wf="--popup-height"});function Z8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=cd(t,!0),u=co(),f=wx.useRef(null),m=te(i),g=te(s),h=wx.useMemo(()=>ere(a,d),[a,d]);K(()=>{if(!r){f.current=null;return}if(!t||!n)return;let x=X8(t,h);bk(t,"auto");let b=yx(t,"position","static"),w=yx(t,"transform","none"),y=yx(t,"scale","1"),_=X8(n,{[ix]:"max-content",[sx]:"max-content"});function v(){b(),w(),_(),y()}if(m?.(),f.current===null){xx(n,"max-content");let C=gk(t);return f.current=C,xx(n,C),v(),g?.(null,C),x}xx(n,"max-content");let S=f.current,R=gk(t);f.current=R,bk(t,S),v(),g?.(S,R),xx(n,R);let P=new AbortController;return u.request(()=>{bk(t,R),c(()=>{t.style.setProperty(yf,"auto"),t.style.setProperty(wf,"auto")},P.signal)}),()=>{P.abort(),u.cancel(),x()}},[o,t,n,c,u,r,m,g,h])}function ere(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Je:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function yx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function X8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(yx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Ze}function bk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(yf,n),e.style.setProperty(wf,o)}function xx(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(W6,n),e.style.setProperty($6,o)}var wx,J8=p(()=>{"use strict";"use client";wx=l(H(),1);Oi();Fe();ut();Gt();hh();Y8();hk();J_()});var Q8,e7,vx,t7=p(()=>{"use strict";"use client";Q8=l(H(),1);Dd();e7=l(E(),1),vx=function(t){let{direction:n="ltr"}=t,o=Q8.useMemo(()=>({direction:n}),[n]);return(0,e7.jsx)(Y_.Provider,{value:o,children:t.children})}});var n7=p(()=>{"use strict";t7();Dd()});var Sx=p(()=>{"use strict";n7()});var o7,r7=p(()=>{"use strict";vn();Vs();Z_();o7={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=tt(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Vd};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let y=Le(r);m={width:y.documentElement.clientWidth,height:y.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=Hn(a),h=t,x=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(x=m.height-(n+o.height));let b=g==="left"?"right":Vd.sideX,w=g==="top"?"bottom":Vd.sideY;return{x:h,y:x,data:{sideX:b,sideY:w}}}}});var i7,s7=p(()=>{"use strict";i7="data-activation-direction"});function d7(e){let{store:t,side:n,children:o}=e,r=Ki(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),m=bx(a?i:null),g=rre(s,d),h=zn.useRef(null),[x,b]=zn.useState(null),[w,y]=zn.useState(null),_=zn.useRef(null),v=zn.useRef(null),S=cd(_,!0),R=co(),P=zn.useRef(null),[C,I]=zn.useState(null),[A,k]=zn.useState(!1);K(()=>(t.set("adaptiveOrigin",o7),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let M=te(()=>{_.current?.style.setProperty("animation","none"),_.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),N=te(V=>{_.current?.style.removeProperty("animation"),_.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),V&&I(V)}),L=te(()=>{P.current?.abort();let V=new AbortController;P.current=V,S(()=>{b(null),I(null),h.current=null},V.signal)}),T=zn.useRef(null);K(()=>{(!a||!c)&&(T.current=null)},[a,c]),K(()=>{if(a&&i&&m&&i!==m&&T.current!==i&&h.current){b(h.current),k(!0);let V=ore(m,i);y(V),T.current=i}},[a,i,m]),K(()=>{x!=null&&(P.current?.abort(),k(!0),R.request(()=>{l7.flushSync(()=>{k(!1)}),L()}))},[g,x,L,R]),K(()=>{let V=_.current;if(!V)return;let B=Le(V).createElement("div");for(let U of Array.from(V.childNodes))B.appendChild(U.cloneNode(!0));h.current=B});let O=x!=null,F;O?F=(0,jd.jsxs)(zn.Fragment,{children:[(0,jd.jsx)("div",{"data-previous":!0,inert:Od(!0),ref:v,style:{...C?{[yf]:`${C.width}px`,[wf]:`${C.height}px`}:null,position:"absolute"},"data-ending-style":A?void 0:""},"previous"),(0,jd.jsx)("div",{"data-current":!0,ref:_,"data-starting-style":A?"":void 0,children:o},g)]}):F=(0,jd.jsx)("div",{"data-current":!0,ref:_,children:o},g),K(()=>{let V=v.current;!V||!x||V.replaceChildren(...Array.from(x.childNodes))},[x]),Z8({popupElement:u,positionerElement:f,mounted:c,content:d,onMeasureLayout:M,onMeasureLayoutComplete:N,side:n,direction:r});let D={activationDirection:nre(w),transitioning:O};return{children:F,state:D}}function nre(e){if(e)return`${a7(e.horizontal,5,"right","left")} ${a7(e.vertical,5,"down","up")}`}function a7(e,t,n,o){return e>t?n:e<-t?o:""}function ore(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function rre(e,t){let[n,o]=zn.useState(0),r=zn.useRef(e),i=zn.useRef(t),s=zn.useRef(!1);return K(()=>{let a=r.current,d=i.current,c=e!==a,u=t!==d;c?(o(f=>f+1),s.current=!u):s.current&&u&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var zn,l7,jd,c7,p7=p(()=>{"use strict";"use client";zn=l(H(),1),l7=l(Er(),1);Yb();Oi();mk();Fe();ut();vn();hh();J8();Sx();r7();hk();s7();jd=l(E(),1),c7={activationDirection:e=>e?{[i7]:e}:null}});function _x(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var xk=p(()=>{"use strict"});var u7=p(()=>{"use strict"});var k5e,R5e,C5e,E5e,yk=p(()=>{"use strict";Ce();k5e=j.open,R5e=j.closed,C5e=j.side,E5e=j.align});var P5e,I5e,N5e,M5e,wk=p(()=>{"use strict";Ce();P5e=j.open,I5e=j.closed,N5e=j.startingStyle,M5e=j.endingStyle});var O5e,L5e,vk=p(()=>{"use strict";sn();O5e=Ue.startingStyle,L5e=Ue.endingStyle});var Sk=p(()=>{"use strict"});var _k=p(()=>{"use strict"});var B5e,V5e,H5e,F5e,j5e,z5e,kk=p(()=>{"use strict";Ce();B5e=j.open,V5e=j.closed,H5e=j.startingStyle,F5e=j.endingStyle,j5e=j.side,z5e=j.align});var Rk=p(()=>{"use strict"});var W5e,$5e,G5e,q5e,Y5e,Ck=p(()=>{"use strict";Ce();W5e=j.open,$5e=j.closed,G5e=j.anchorHidden,q5e=j.side,Y5e=j.align});var Ek=p(()=>{"use strict"});var X5e,Z5e,Tk=p(()=>{"use strict";sn();X5e=Ue.startingStyle,Z5e=Ue.endingStyle});var Q5e,eEe,_7=p(()=>{"use strict";Ce();Q5e=$e.popupOpen,eEe=$e.pressed});var k7=p(()=>{"use strict"});var R7=p(()=>{"use strict"});var nEe,Pk=p(()=>{"use strict";Ce();nEe=$e.popupOpen});var E7=p(()=>{"use strict"});var T7=p(()=>{"use strict"});var P7=p(()=>{"use strict";u7();yk();wk();fk();vk();Sk();_k();kk();Rk();Ck();Ek();Tk();_7();k7();R7();Xa();Pk();E7();T7()});var I7=p(()=>{"use strict"});var iEe,sEe,N7=p(()=>{"use strict";Ce();iEe=$e.popupOpen,sEe=$e.pressed});var M7=p(()=>{"use strict";I7();N7();wk();Rk();Ck();kk();yk();Sk();fk();vk();_k();Ek();Tk();Pk();Xa()});function A7(){return kx.useContext(fre)??mre}var kx,fre,mre,O7=p(()=>{"use strict";"use client";kx=l(H(),1),fre=kx.createContext(void 0),mre={disableStyleElements:!1}});var L7=p(()=>{"use strict"});var D7,B7=p(()=>{"use strict";"use client";Cd();_A();D7=of(function(t){return SA("dialog",t)})});var Jn={};$t(Jn,{Backdrop:()=>RA,Close:()=>TA,Description:()=>NA,Handle:()=>ff,Popup:()=>HA,Portal:()=>WA,Root:()=>D7,Title:()=>qA,Trigger:()=>e6,Viewport:()=>o6,createHandle:()=>i6});var V7=p(()=>{"use strict";CA();PA();MA();FA();$A();B7();r6();YA();t6();s6()});var kEe,Ik=p(()=>{"use strict";Ce();kEe=$e.popupOpen});var Za=p(()=>{"use strict";V7();D_();Xb();$b();Gb();V_();Ik()});var F7=p(()=>{"use strict"});var j7=p(()=>{"use strict"});var EEe,TEe,PEe,IEe,z7=p(()=>{"use strict";Ce();EEe=j.open,TEe=j.closed,PEe=j.startingStyle,IEe=j.endingStyle});function dc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var Nk=p(()=>{"use strict"});var AEe,OEe,U7=p(()=>{"use strict";Ce();AEe=j.open,OEe=j.closed});var W7=p(()=>{"use strict"});var $7=p(()=>{"use strict"});var DEe,BEe,VEe,HEe,G7=p(()=>{"use strict";Ce();DEe=j.open,BEe=j.closed,VEe=j.startingStyle,HEe=j.endingStyle});var jEe,zEe,UEe,WEe,q7=p(()=>{"use strict";Ce();jEe=j.open,zEe=j.closed,UEe=j.startingStyle,WEe=j.endingStyle});var Y7=p(()=>{"use strict";$7();j7();G7();F7();z7();U7();W7();q7();Ik();Xb()});function Cx(e=!1){let t=Rx.useContext(_re);if(!t&&!e)throw new Error(rt(86));return t}var Rx,_re,Mk=p(()=>{"use strict";"use client";xn();Rx=l(H(),1),_re=Rx.createContext(void 0)});var Ja,K7,Ex,X7=p(()=>{"use strict";"use client";Ja=l(H(),1);ut();Gn();Po();Dr();K7=l(E(),1),Ex=function(t){let n=Mt(),[o,r]=Ja.useState(n),[i,s]=Ja.useState(),[a,d]=Ja.useState([]),c=o===void 0?n:o,u=gt(()=>new Map),{messageIds:f}=Xt(),m=te((b,w)=>{let y=u.current;w===void 0?y.delete(b):y.set(b,w),r(_=>{if(y.size===0)return _;let v;for(let S of y.values()){if(S===_)return _;v===void 0&&(v=S)}return v})}),g=te(()=>{u.current.size===0&&r(n)}),h=Ja.useCallback(b=>{let w=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return w.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(w)).join(" ")||void 0}},[f,a]),x=Ja.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,K7.jsx)(G_.Provider,{value:x,children:t.children})}});var Ak=p(()=>{"use strict";X7()});function Z7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:u}=Zn(),f=Tx.useRef(null),m=Tx.useRef(null),g=Tx.useRef(!1),h=te(()=>{let S=m.current;if(S)return S.getValue?S.getValue():S.value});function x(S){return S.value===void 0?h():S.value}let b=te(()=>{let S=m.current;if(r.current=!0,!S){n(c.value);return}n(x(S))});function w(){let S=m.current;!S||!S.id||u.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:cc(c,o),validate:b})}function y(S=m.current?.id){S&&u.current.fields.delete(S)}function _(S){if(g.current)return;g.current=!0;let R=x(S);d(P=>P.initialValue===R?P:{...P,initialValue:R})}K(()=>{let S=m.current;!S||!S.id||(s(i?void 0:S.name),u.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:cc(c,o),validate:b}))},[u,h,o,i,s,b,c]),K(()=>{let S=u.current.fields;return()=>{let R=m.current?.id;R&&S.delete(R)}},[u]);let v=te((S,R)=>{if(!R){f.current===S&&(f.current=null,t(void 0,!0),y(),m.current=null,s(void 0),a.current=void 0);return}let P=m.current?.id,C=f.current;C&&C!==S&&t(void 0,!0),f.current=S,m.current=R,i||s(R.name),a.current=R.id,P&&P!==R.id&&y(P),_(R),w()});return[b,v]}var Tx,J7=p(()=>{"use strict";"use client";Tx=l(H(),1);Fe();ut();mx();Ws()});var _n,Px,kre,Q7,eO=p(()=>{"use strict";"use client";_n=l(H(),1);Fe();ut();mo();rr();Mk();Ws();Ak();Ye();pk();J7();Px=l(E(),1),kre=_n.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Zn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:u=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:x,actionsRef:b,style:w,...y}=t,_=Cx(!0)?.disabled,v=te(d||(()=>null)),S=_||m,[R,P]=_n.useState(!1),[C,I]=_n.useState(!1),[A,k]=_n.useState(!1),[M,N]=_n.useState(!1),L=_n.useRef(void 0),T=h??C,O=x??R,F=_n.useRef(T),D=_n.useRef(void 0),[V,B]=_n.useState(),U=f??V;K(()=>{h!==void 0&&(F.current=h)},[h]);let W=te(Y=>{h===void 0&&(Y&&(F.current=!0),I(Y))}),q=te(Y=>{x===void 0&&P(Y)}),z=te(()=>u==="onChange"||u==="onSubmit"&&i.current>0),$=U&&Object.hasOwn(o,U)?o[U]:null,X=!!(Array.isArray($)?$.length:$),J=g===!0||X,[he,ee]=_n.useState({state:ac,error:"",errors:[],value:null,initialValue:null}),xe=!J&&(S?null:he.state.valid),ke=_n.useMemo(()=>({disabled:S,touched:O,dirty:T,valid:xe,filled:A,focused:M}),[S,O,T,xe,A,M]),de=T8({setValidityData:ee,validate:v,validityData:he,validationDebounceTime:c,invalid:J,markedDirtyRef:F,state:ke,shouldValidateOnChange:z,validationMode:u,registeredFieldIdRef:D}),[ve,ie]=Z7({change:de.change,commit:de.commit,invalid:J,markedDirtyRef:F,name:f,setRegisteredFieldName:B,registeredFieldIdRef:D,setValidityData:ee,validityData:he});_n.useImperativeHandle(b,()=>({validate:ve}),[ve]);let ye=_n.useMemo(()=>({invalid:J,name:U,validityData:he,setValidityData:ee,disabled:S,setTouched:q,setDirty:W,setFilled:k,setFocused:N,focusOwnerRef:L,validationMode:u,shouldValidateOnChange:z,state:ke,registerFieldControl:ie,validation:de}),[J,U,he,S,q,W,k,N,u,z,ke,ie,de]),ae=we("div",t,{ref:n,state:ke,props:y,stateAttributesMapping:mn});return(0,Px.jsx)($_.Provider,{value:ye,children:ae})}),Q7=_n.forwardRef(function(t,n){return(0,Px.jsx)(Ex,{children:(0,Px.jsx)(kre,{...t,ref:n})})})});var vf,tO,nO=p(()=>{"use strict";"use client";vf=l(H(),1);mo();rr();Ye();Dr();uk();fx();tO=vf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Ot(!1),u=ux(),{labelId:f}=Xt(),m={...c.state,disabled:c.disabled||u.disabled},g=vf.useRef(null),h=gx({id:f??s,native:a});return we("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:mn})})});var pc,Ok,Rre,oO,rO=p(()=>{"use strict";"use client";pc=l(H(),1);Fe();mo();Dr();rr();Ws();Ye();Po();Da();sn();dd();Ok=l(E(),1),Rre={...mn,...To},oO=pc.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Mt(r),{validityData:u,state:f,name:m}=Ot(!1),{setMessageIds:g}=Xt(),{errors:h}=Zn(),x=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(x)?x.length:x),w=typeof s=="string",y=!1;s===!0?y=!0:f.disabled?y=!1:w?y=!!u.state[s]:y=b||u.state.valid===!1;let{mounted:_,transitionStatus:v,setMounted:S}=Li(y);K(()=>{if(!(!y||!c))return g(O=>O.concat(c)),()=>{g(O=>O.filter(F=>F!==c))}},[y,c,g]);let R=pc.useRef(null),[P,C]=pc.useState(null),[I,A]=pc.useState(null),k=u.error;!w&&b?k=x:u.errors.length>1&&(k=u.errors);let M=k;Array.isArray(k)&&(M=k.length>1?(0,Ok.jsx)("ul",{children:k.map(O=>(0,Ok.jsx)("li",{children:O},O))}):k[0]);let N=Array.isArray(k)?JSON.stringify(k):k;y&&N!==I&&(A(N),C(M)),Eo({open:y,ref:R,onComplete(){y||S(!1)}});let L={...f,transitionStatus:v},T=we("div",t,{ref:[n,R],state:L,props:[{id:c,children:y?M:P},d],stateAttributesMapping:Rre,enabled:_});return _?T:null})});var iO,sO,aO=p(()=>{"use strict";"use client";iO=l(H(),1);Fe();mo();Dr();rr();Po();Ye();fx();sO=iO.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Mt(r),c=Ot(!1),u=ux(),{setMessageIds:f}=Xt(),m={...c.state,disabled:c.disabled||u.disabled};return K(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(x=>x!==d))}},[d,f]),we("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:mn})})});var Ix,lO,cO=p(()=>{"use strict";"use client";Ix=l(H(),1);Fe();ut();qn();mo();ox();hf();Ws();Dr();bf();rr();Ye();Ld();Bt();Vt();lO=Ix.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:u,autoFocus:f=!1,style:m,...g}=t,{state:h,name:x,disabled:b,setTouched:w,setDirty:y,validityData:_,setFilled:v,validationMode:S,validation:R}=Ot(),{clearErrors:P,elementRef:C,submitCountRef:I}=Zn(),A=b||d,k=x??s,M={...h,disabled:A},{labelId:N}=Xt(),L=Ka({id:i}),T=a!==void 0,O=a==null?void 0:String(a),F=te(()=>R.inputRef.current?.value);Ya(R.inputRef,L,O,F,!A,s),K(()=>{let W=O??R.inputRef.current?.value;W!==void 0&&v(W!=="")},[O,u,R.inputRef,v]),Yi(O,()=>{O!==void 0&&(P(k),y(O!==(_.initialValue??"")),R.change(O))});let D=Ix.useRef(null),V=Bd(A,D),B=Ct();return we("input",t,{ref:[n,D],state:M,props:[{id:L,disabled:A,name:k,ref:R.inputRef,"aria-labelledby":N,autoFocus:f,...T?{value:a}:{defaultValue:u},onChange(W){let q=W.currentTarget.value,z=Re(be.none,W.nativeEvent);c?.(q,z),!T&&(y(q!==(_.initialValue??"")),v(q!==""),!W.nativeEvent.defaultPrevented&&!z.isCanceled&&(P(k),R.change(q)))},onFocus(){V(!0)},onBlur(W){if(w(!0),V(!1),S==="onBlur"){let q=W.currentTarget.value;R.commit(q),T&&queueMicrotask(()=>{let z=R.inputRef.current?.value;z!==void 0&&z!==q&&z!==(_.initialValue??"")&&R.commit(z)})}},onKeyDown(W){if(W.currentTarget.tagName==="INPUT"&&W.key==="Enter"){w(!0);let q=W.currentTarget.value,z=W.currentTarget.form;if(z&&z===C.current&&!W.defaultPrevented){let $=W.currentTarget,X=I.current;B.start(0,()=>{I.current===X&&R.commit($.value)})}else R.commit(q)}}},g,W=>R.getValidationProps(A,W)],stateAttributesMapping:mn})})});var Sf,dO,pO,uO=p(()=>{"use strict";"use client";Sf=l(H(),1);mo();mx();dd();dO=l(E(),1),pO=function(t){let{children:n}=t,{validityData:o,invalid:r}=Ot(!1),i=Sf.useMemo(()=>cc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Li(s),d=Sf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,dO.jsx)(Sf.Fragment,{children:n(d)})}});var Nx,Lk,fO,mO=p(()=>{"use strict";"use client";Nx=l(H(),1);mo();rr();Ye();fx();Ak();Lk=l(E(),1),fO=Nx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Ot(!1),u=c||s,f={...d,disabled:u},m=Nx.useMemo(()=>({disabled:u}),[u]),g=we("div",t,{ref:n,state:f,props:a,stateAttributesMapping:mn});return(0,Lk.jsx)(Ex,{children:(0,Lk.jsx)(ak.Provider,{value:m,children:g})})})});var Zt={};$t(Zt,{Control:()=>lO,Description:()=>sO,Error:()=>oO,Item:()=>fO,Label:()=>tO,Root:()=>Q7,Validity:()=>pO});var gO=p(()=>{"use strict";eO();nO();rO();aO();cO();uO();mO()});var hO=p(()=>{"use strict"});var bO=p(()=>{"use strict"});var STe,_Te,xO=p(()=>{"use strict";sn();STe=Ue.startingStyle,_Te=Ue.endingStyle});var yO=p(()=>{"use strict"});var wO=p(()=>{"use strict"});var Vr=p(()=>{"use strict";gO();hO();bO();xO();yO();W_();wO()});var vO=p(()=>{"use strict"});var SO=p(()=>{"use strict"});var _O=p(()=>{"use strict";vO();SO()});var kO=p(()=>{"use strict"});var RO,CO,_f,EO=p(()=>{"use strict";"use client";RO=l(H(),1);Vr();CO=l(E(),1),_f=RO.forwardRef(function(t,n){return(0,CO.jsx)(Zt.Control,{ref:n,...t})})});var TO=p(()=>{"use strict"});var Mx=p(()=>{"use strict";EO();TO()});var Dk,PO=p(()=>{"use strict";Dk="data-composite-item-active"});function IO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:m=Tr}=e,[g,h]=uc.useState(0),x=o!=null,b=uc.useRef(null),w=Co(b,d),y=uc.useRef([]),_=uc.useRef(!1),v=uc.useRef(null),S=s??g,R=te((k,M=!1)=>{if(v.current=y.current[k]??null,(a??h)(k),M){let N=y.current[k];P_(b.current,N,i,n)}}),P=te(k=>{if(k.size===0)return;if(_.current){let T=y.current,O=T.indexOf(v.current);if(O===-1){let F=T[S];!F||Fs(T,S,f)?R(Ore(T,f)):v.current=F}else O!==S&&R(O);return}_.current=!0;let M=Array.from(k.keys()),N=M.find(T=>T?.hasAttribute(Dk))??null,L=N?k.get(N)?.index??-1:-1;if(L!==-1)R(L);else if(Fs(M,S,f)){let T=Ua(M,{disabledIndices:f});Hs(M,T)||R(T)}P_(b.current,N,i,n)});K(()=>{if(f==null||s!=null||!_.current)return;let k=y.current;if(Fs(k,S,f)){let M=Ua(k,{disabledIndices:f});Hs(k,M)||R(M)}},[f,s,S,y,R]);let C=te((k,M,N)=>r?r(k,M,N,y):N),I=te(k=>{let M=k.key===Ub||k.key===Wb;if(!Ad.has(k.key)||!c&&M||Lre(k,m)||!b.current)return;let L=i==="rtl",T=L?jb:zb,O=L?zb:jb,F=n==="vertical"?Fb:T,D=n==="vertical"?Hb:O,V=ht(k.nativeEvent);if(V!=null&&T_(V)&&!_x(V)){let $=V.selectionStart,X=V.selectionEnd,J=V.value;if($==null||k.shiftKey||$!==X||k.key!==D&&$<J.length||k.key!==F&&$>0)return}let B=S,U=Zl(y,f),W=yd(y,f);o!=null&&(B=o({disabledIndices:f,elementsRef:y,event:k,highlightedIndex:S,loopFocus:t,maxIndex:W,minIndex:U,onLoop:C,orientation:n,rtl:L}));let q=n!=="vertical"&&k.key===T||n!=="horizontal"&&k.key===Fb,z=n!=="vertical"&&k.key===O||n!=="horizontal"&&k.key===Hb;c&&(k.key===Ub?B=U:k.key===Wb&&(B=W)),B===S&&(q||z)&&(t&&B===W&&q?(B=U,r&&(B=r(k,S,B,y))):t&&B===U&&z?(B=W,r&&(B=r(k,S,B,y))):B=Ua(y.current,{startingIndex:B,decrement:z,disabledIndices:f})),B!==S&&!Hs(y.current,B)&&(u&&k.stopPropagation(),(x||M||q||z)&&k.preventDefault(),R(B,!0),queueMicrotask(()=>{y.current[B]?.focus()}))});return{props:{ref:w,onFocus(k){let M=b.current,N=ht(k.nativeEvent);!M||N==null||!T_(N)||N.setSelectionRange(0,N.value.length)},onKeyDown:I},highlightedIndex:S,onHighlightedIndexChange:R,elementsRef:y,onMapChange:P,relayKeyboardEvent:I}}function Ore(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Fs(e,o,t))){if(r.hasAttribute(Dk))return o;n===-1&&(n=o)}}return Math.max(n,0)}function Lre(e,t){for(let n of OA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var uc,NO=p(()=>{"use strict";"use client";uc=l(H(),1);xk();ut();Fl();Fe();Gt();cf();PO();zs()});function AO(e){let{render:t,className:n,style:o,refs:r=Tr,props:i=Tr,state:s=Je,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:u,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:x,stopEventPropagation:b=!0,rootRef:w,disabledIndices:y,modifierKeys:_,highlightItemOnHover:v=!1,tag:S="div",...R}=e,P=Ki(),{props:C,highlightedIndex:I,onHighlightedIndexChange:A,elementsRef:k,onMapChange:M,relayKeyboardEvent:N}=IO({grid:f,loopFocus:m,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:w,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:P,disabledIndices:y,modifierKeys:_}),L=we(S,e,{state:s,ref:r,props:[C,...i,R],stateAttributesMapping:a}),T=MO.useMemo(()=>({highlightedIndex:I,onHighlightedIndexChange:A,highlightItemOnHover:v,relayKeyboardEvent:N}),[I,A,v,N]);return(0,Bk.jsx)(eS.Provider,{value:T,children:(0,Bk.jsx)(yh,{elementsRef:k,onMapChange:O=>{x?.(O),M(O)},children:L})})}var MO,Bk,OO=p(()=>{"use strict";"use client";MO=l(H(),1);Gt();Z0();NO();tS();Ye();Dd();Bk=l(E(),1)});var LO=p(()=>{"use strict"});var DO=p(()=>{"use strict";LO()});var BO=p(()=>{"use strict"});var VO=p(()=>{"use strict";BO()});var HO=p(()=>{"use strict"});var FO=p(()=>{"use strict"});var ZTe,JTe,QTe,ePe,jO=p(()=>{"use strict";Ce();ZTe=j.open,JTe=j.closed,QTe=j.startingStyle,ePe=j.endingStyle});var zO=p(()=>{"use strict"});var nPe,oPe,UO=p(()=>{"use strict";Ce();nPe=$e.popupOpen,oPe=$e.pressed});var iPe,sPe,aPe,lPe,cPe,WO=p(()=>{"use strict";Ce();iPe=j.open,sPe=j.closed,aPe=j.anchorHidden,lPe=j.side,cPe=j.align});var pPe,uPe,fPe,mPe,$O=p(()=>{"use strict";Ce();pPe=j.open,uPe=j.closed,fPe=j.startingStyle,mPe=j.endingStyle});var hPe,bPe,xPe,yPe,wPe,vPe,SPe,GO=p(()=>{"use strict";Ce();hPe=j.open,bPe=j.closed,xPe=j.startingStyle,yPe=j.endingStyle,wPe=j.anchorHidden,vPe=j.side,SPe=j.align});var kPe,RPe,CPe,EPe,qO=p(()=>{"use strict";Ce();kPe=j.open,RPe=j.closed,CPe=j.side,EPe=j.align});var YO=p(()=>{"use strict"});var PPe,KO=p(()=>{"use strict";Ce();PPe=$e.popupOpen});var XO=p(()=>{"use strict";zO();jO();UO();HO();WO();$O();FO();GO();qO();YO();KO()});var ZO=p(()=>{"use strict"});var JO=p(()=>{"use strict"});var QO=p(()=>{"use strict"});var e9=p(()=>{"use strict"});var t9=p(()=>{"use strict"});var n9=p(()=>{"use strict"});var o9=p(()=>{"use strict"});var r9=p(()=>{"use strict"});var i9=p(()=>{"use strict";ZO();JO();QO();e9();t9();n9();o9();r9()});var s9=p(()=>{"use strict"});var a9=p(()=>{"use strict"});var l9=p(()=>{"use strict"});var c9=p(()=>{"use strict";s9();a9();l9();Xa()});var d9=p(()=>{"use strict"});var OPe,LPe,p9=p(()=>{"use strict";Ce();OPe=$e.popupOpen,LPe=$e.pressed});var u9=p(()=>{"use strict"});var BPe,VPe,HPe,FPe,jPe,f9=p(()=>{"use strict";Ce();BPe=j.open,VPe=j.closed,HPe=j.anchorHidden,FPe=j.side,jPe=j.align});var m9=p(()=>{"use strict"});var UPe,WPe,$Pe,GPe,qPe,YPe,g9=p(()=>{"use strict";Ce();UPe=j.open,WPe=j.closed,$Pe=j.startingStyle,GPe=j.endingStyle,qPe=j.side,YPe=j.align});var XPe,ZPe,JPe,QPe,h9=p(()=>{"use strict";Ce();XPe=j.open,ZPe=j.closed,JPe=j.side,QPe=j.align});var tIe,nIe,oIe,rIe,b9=p(()=>{"use strict";Ce();tIe=j.open,nIe=j.closed,oIe=j.startingStyle,rIe=j.endingStyle});var x9=p(()=>{"use strict"});var y9=p(()=>{"use strict"});var w9=p(()=>{"use strict";d9();p9();u9();f9();m9();g9();h9();b9();x9();y9()});var Ax,v9,S9,_9,k9=p(()=>{"use strict";"use client";Ax=l(H(),1),v9=l(Er(),1);eb();S9=l(E(),1),_9=Ax.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:u}=Qh({container:r,ref:n,componentProps:t,elementProps:d});return!u&&!c?null:(0,S9.jsxs)(Ax.Fragment,{children:[u,c&&v9.createPortal(o,c)]})})});var R9=p(()=>{"use strict"});var cIe,C9=p(()=>{"use strict";Ce();cIe=$e.popupOpen});var E9=p(()=>{"use strict"});var pIe,uIe,fIe,mIe,gIe,T9=p(()=>{"use strict";Ce();pIe=j.open,uIe=j.closed,fIe=j.anchorHidden,mIe=j.side,gIe=j.align});var bIe,xIe,yIe,wIe,vIe,SIe,P9=p(()=>{"use strict";Ce();bIe=j.open,xIe=j.closed,yIe=j.startingStyle,wIe=j.endingStyle,vIe=j.side,SIe=j.align});var kIe,RIe,CIe,EIe,I9=p(()=>{"use strict";Ce();kIe=j.open,RIe=j.closed,CIe=j.side,EIe=j.align});var PIe,IIe,NIe,MIe,N9=p(()=>{"use strict";Ce();PIe=j.open,IIe=j.closed,NIe=j.startingStyle,MIe=j.endingStyle});var M9=p(()=>{"use strict"});var A9=p(()=>{"use strict"});var O9=p(()=>{"use strict";R9();C9();E9();T9();P9();I9();N9();M9();A9()});var L9=p(()=>{"use strict"});var D9=p(()=>{"use strict"});var B9=p(()=>{"use strict"});var V9=p(()=>{"use strict"});var H9=p(()=>{"use strict"});var F9=p(()=>{"use strict"});var j9=p(()=>{"use strict";D9();L9();B9();V9();H9();F9()});var z9=p(()=>{"use strict"});var Vk,U9,W9=p(()=>{"use strict";"use client";Vk=l(H(),1),U9=Vk.createContext(void 0)});var $9=p(()=>{"use strict"});var BIe,VIe,G9=p(()=>{"use strict";sn();BIe=Ue.startingStyle,VIe=Ue.endingStyle});var q9=p(()=>{"use strict";$9();z9();G9()});var pi,Hk,Oie,Fk,Y9=p(()=>{"use strict";"use client";pi=l(H(),1);bh();Fe();Fl();ut();Po();zs();cf();OO();mo();hf();rr();pk();Mk();Ws();Dr();Ld();W9();Hk=l(E(),1),Oie=[E_],Fk=pi.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:u,form:f,name:m,inputRef:g,id:h,style:x,...b}=t,{setTouched:w,setFocused:y,validationMode:_,name:v,disabled:S,state:R,validation:P,setDirty:C,setFilled:I,validityData:A}=Ot(),{labelId:k}=Xt(),{clearErrors:M,elementRef:N}=Zn(),L=Cx(!0),T=S||i,O=v??m,F=Mt(h),[D,V]=Ul({controlled:c,default:u,name:"RadioGroup",state:"value"}),[B,U]=pi.useState(!1),W=te((ae,Y)=>{d?.(ae,Y),!Y.isCanceled&&V(ae)}),q=P.getInputControl,z=pi.useMemo(()=>({get current(){return q()}}),[q]),$=pi.useRef(null),X=pi.useRef(null),J=Co($,g),he=pi.useRef(J),ee=te(ae=>{$.current===ae&&he.current===J||(he.current=J,J?.(ae))});K(()=>{ee($.current)},[J,ee]);let xe=te(ae=>{if(ae){if(!ae.disabled){X.current||(X.current=ae);let Y=$.current;(ae.checked||Y==null||Y.disabled)&&ee(ae)}return()=>{X.current===ae&&(X.current=null),$.current===ae&&ee(null)}}}),ke=te(()=>{let ae=N.current;if(!ae)return D??null;for(let Y of P.registeredInputs.keys())if(Y.checked&&dk(Y,ae))return D??null;return null});Ya(z,F,D??null,ke,!T,m),Yi(D,()=>{M(O),C(D!==A.initialValue),I(D!=null),P.change(D);let ae=X.current;D==null&&ae&&!ae.disabled&&ee(ae)});let de=k??L?.legendId,ve={...R,disabled:T??!1,required:a??!1,readOnly:s??!1},ie=pi.useMemo(()=>({checkedValue:D,disabled:T,form:f,validation:P,name:O,readOnly:s,registerInputRef:xe,required:a,setCheckedValue:W,setTouched:U,touched:B}),[D,T,f,P,O,s,xe,a,W,U,B]),ye={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":T||void 0,"aria-readonly":s||void 0,"aria-labelledby":de,onBlur(ae){_e(ae.currentTarget,ae.relatedTarget)||(U(!1),w(!0),y(!1),_==="onBlur"&&P.commit(D))},onKeyDownCapture(ae){ae.key.startsWith("Arrow")&&U(!0)}};return(0,Hk.jsx)(U9.Provider,{value:ie,children:(0,Hk.jsx)(AO,{render:o,className:r,style:x,state:ve,props:[ye,b,ae=>P.getValidationProps(T??!1,ae)],refs:[n],stateAttributesMapping:mn,enableHomeAndEndKeys:!1,modifierKeys:Oie})})})});var K9=p(()=>{"use strict"});var jk=p(()=>{"use strict";Y9();K9()});var X9,Ox,kf,zk=p(()=>{"use strict";X9=l(E(),1),Ox="base-ui-disable-scrollbar",kf={className:Ox,getElement(e){return(0,X9.jsx)("style",{nonce:e,href:Ox,precedence:"base-ui:low",children:`.${Ox}{scrollbar-width:none}.${Ox}::-webkit-scrollbar{display:none}`})}}});var Z9=p(()=>{"use strict"});var J9=p(()=>{"use strict"});var Q9=p(()=>{"use strict"});function zd(e,t){return Math.max(0,e-t)}function Ud(e,t){if(t<=0)return 0;let n=dc(e,0,t),o=n,r=t-n,i=o<=sr,s=r<=sr;return i&&s?o<=r?0:t:i?0:s?t:n}var sr,Lx=p(()=>{"use strict";Nk();sr=1});var eL=p(()=>{"use strict"});var tL=p(()=>{"use strict"});var nL=p(()=>{"use strict"});var oL=p(()=>{"use strict"});var rL=p(()=>{"use strict"});var iL=p(()=>{"use strict"});var sL=p(()=>{"use strict";nL();J9();Z9();eL();oL();tL();Q9();rL();iL()});function Lt(){let e=Wd.useContext(Uk);if(e===void 0)throw new Error(rt(60));return e}function Dx(){let e=Wd.useContext(Wk);if(e===void 0)throw new Error(rt(61));return e}var Wd,Uk,Wk,go=p(()=>{"use strict";"use client";xn();Wd=l(H(),1),Uk=Wd.createContext(void 0),Wk=Wd.createContext(void 0)});var aL,lL=p(()=>{"use strict";gf();Jb();aL={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:qa(t,o)!==""},hasNullItemLabel:(e,t)=>t?k6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Us(t,r,n)):Us(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function cL(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:u,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:x,inputRef:b,onOpenChangeComplete:w,items:y,multiple:_=!1,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R=F_,highlightItemOnHover:P=!0,children:C}=e,{clearErrors:I}=Zn(),{setDirty:A,setTouched:k,setFocused:M,validityData:N,setFilled:L,name:T,disabled:O,validation:F,validationMode:D}=Ot(),V=Ka({id:t}),B=O||f,U=T??d,[W,q]=Ul({controlled:n,default:_?o??Tr:o,name:"Select",state:"value"}),[z,$]=Ul({controlled:i,default:s,name:"Select",state:"open"}),X=Ft.useRef([]),J=Ft.useRef([]),he=Ft.useRef(null),ee=Ft.useRef(null),xe=Ft.useRef(0),ke=Ft.useRef(null),de=Ft.useRef([]),ve=Ft.useRef(!1),ie=Ft.useRef(null),ye=Ft.useRef(null),ae=Ft.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Ft.useRef(!1),pe=Ft.useRef(W),{openMethod:Q,triggerProps:Se}=JA(z),re=gt(()=>new Or({id:V,labelId:void 0,modal:h,multiple:_,disabled:B,readOnly:m,required:g,highlightItemOnHover:P,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R,value:W,open:z,mounted:z,transitionStatus:void 0,items:y,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Je,triggerProps:Je,itemRoot:{props:Je,multiple:_,disabled:B,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Ze,setOpen:Ze,handleScrollArrowVisibility:Ze,onOpenChangeComplete:Ze,listRef:X,popupRef:he,scrollHandlerRef:ee,scrollArrowsMountedCountRef:xe,valueRef:ke,valuesRef:de,labelsRef:J,typingRef:ve,selectionRef:ae,firstItemTextRef:ie,selectedItemTextRef:ye,alignItemWithTriggerActiveRef:Y,initialValueRef:pe},aL)).current,[fe,Me]=Ft.useState(!1),{mounted:We,transitionStatus:G,forceUnmount:oe}=nb({open:z,ref:he,preventUnmountOnClose:fe,setPreventUnmountOnClose:Me,onUnmount(){re.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),w?.(!1)}}),se=re.useState("activeIndex"),ne=re.useState("selectedIndex"),me=re.useState("triggerElement"),Qe=re.useState("positionerElement"),mt=bx(Q),et=Q??mt,yt=Ft.useMemo(()=>_?"":qa(W,S),[_,W,S]),dn=Ft.useMemo(()=>_&&Array.isArray(W)?W.map(ze=>qa(ze,S)):qa(W,S),[_,W,S]),qo=St(me),ko=te(()=>dn);Ya(qo,V,W,ko,!B,d);let pn=_?Array.isArray(W)&&W.length>0:W!=null&&yt!=="";K(()=>{L(pn)},[pn,L]),K(function(){let pt=j_(de.current,W,R,_);pt===null&&(ye.current=null),!z&&re.set("selectedIndex",pt)},[_,z,W,R,re]),Yi(W,()=>{I(U),A(b6(W,N.initialValue,R)),F.change(W)});let so=te((ze,pt)=>{let bn=pt,Yo=US(bn);a?.(ze,bn),!pt.isCanceled&&(ze||Me(Yo()),$(ze),!ze&&(pt.reason===be.focusOut||pt.reason===be.outsidePress)&&(k(!0),M(!1),D==="onBlur"&&F.commit(W)))});Ft.useImperativeHandle(x,()=>({unmount:oe,close:()=>{re.state.open&&so(!1,Re(be.imperativeAction))}}),[oe,so,re]);let dt=te((ze,pt)=>{r?.(ze,pt),!pt.isCanceled&&q(ze)}),ao=te(ze=>{let pt=zd(ze.scrollHeight,ze.clientHeight),bn=Ud(ze.scrollTop,pt),Yo=bn>0,Ko=bn<pt;re.set("scrollUpArrowVisible",Yo),re.set("scrollDownArrowVisible",Ko)}),Kt=t_({open:z,onOpenChange:so,elements:{reference:me,floating:Qe}}),Ro=ef(Kt,{enabled:!B,event:"mousedown"}),_r=oc(Kt),kr=c_(Kt,{enabled:!B,listRef:X,activeIndex:se,selectedIndex:ne,disabledIndices:Tr,onNavigate(ze){ze===null&&!z||re.set("activeIndex",ze)},focusItemOnHover:P}),Rr=d_(Kt,{enabled:!B&&(z||!m&&!_),listRef:J,activeIndex:se,selectedIndex:ne,disabledIndices:ze=>_x(X.current[ze]),onMatch(ze){z?re.set("activeIndex",ze):dt(de.current[ze],Re(be.none))},onTyping(ze){ve.current=ze}}),st=Ft.useMemo(()=>Rt(Rr.reference,kr.reference,_r.reference,Ro.reference,Se),[Ro.reference,Rr.reference,kr.reference,_r.reference,Se]),rn=Ft.useMemo(()=>Rt(kd,Rr.floating,kr.floating,_r.floating),[Rr.floating,kr.floating,_r.floating]),un=kr.item??Je,Wt=Ft.useMemo(()=>({props:un,multiple:_,disabled:B,readOnly:m,isItemEqualToValue:R}),[un,_,B,m,R]);re.useContextCallback("setValue",dt),re.useContextCallback("setOpen",so),re.useContextCallback("handleScrollArrowVisibility",ao),re.useContextCallback("onOpenChangeComplete",w),f6(()=>{re.update({popupProps:rn,triggerProps:st,itemRoot:Wt})}),re.useSyncedValues({id:V,modal:h,multiple:_,disabled:B,readOnly:m,required:g,highlightItemOnHover:P,value:W,open:z,mounted:We,transitionStatus:G,popupProps:rn,triggerProps:st,itemRoot:Wt,items:y,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R,openMethod:et});let $n=Co(b,F.inputRef),Vn=_?void 0:U,Ni=Ft.useMemo(()=>!_||!Array.isArray(W)||!U?null:W.map(ze=>{let pt=qa(ze,S);return(0,$d.jsx)("input",{type:"hidden",form:c,name:U,value:pt,disabled:B},pt)}),[_,W,c,U,S,B]);return(0,$d.jsxs)(Uk.Provider,{value:re,children:[(0,$d.jsx)(Wk.Provider,{value:Kt,children:C}),(0,$d.jsx)("input",{...F.getValidationProps(B,{onFocus(){re.state.triggerElement?.focus({focusVisible:!0})},onChange(ze){if(ze.nativeEvent.defaultPrevented||B||m)return;let pt=ze.currentTarget.value,bn=Re(be.none,ze.nativeEvent);function Yo(){if(_)return;let Ko=pt.toLowerCase(),ri=de.current.findIndex(Pa=>qa(Pa,S).toLowerCase()===Ko||z_(Pa,v).toLowerCase()===Ko);ri===-1&&(ri=de.current.findIndex((Pa,od)=>{let rd=J.current[od];return rd!=null&&rd.toLowerCase()===Ko}));let Xo=de.current[ri];Xo!=null&&dt(Xo,bn)}re.set("forceMount",!0),queueMicrotask(Yo)}}),id:V&&Vn==null?`${V}-hidden-input`:void 0,form:c,name:Vn,autoComplete:u,value:yt,disabled:B,required:g&&!(_&&pn),readOnly:m,ref:$n,style:U?Hh:bd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ni]})}var Ft,$d,dL=p(()=>{"use strict";"use client";Ft=l(H(),1);Fh();Fl();Gn();m6();mk();xk();bh();Fe();ut();Ha();Ed();Gt();or();go();mo();hf();bf();FS();lL();Bt();Vt();WS();Ws();Jb();gf();Ld();L_();Lx();Lr();Oa();pd();$d=l(E(),1)});var pL,uL,fL=p(()=>{"use strict";"use client";pL=l(H(),1);Ye();mo();rr();uk();X_();go();uL=pL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Ot(),c=Lt(),u=c.useState("triggerElement"),f=c.useState("id"),m=A6(f),g=gx({id:m,fallbackControlId:u?.id??f,setLabelId(h){let x=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",x)}});return we("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:mn})})});var tNe,nNe,mL,$k=p(()=>{"use strict";Ce();tNe=$e.popupOpen,nNe=$e.pressed,mL="data-popup-side"});var Gd,$ie,Gie,hL,bL=p(()=>{"use strict";"use client";Gd=l(H(),1);vn();qn();Ha();go();mo();ox();Dr();Ce();rr();Ye();M6();zs();Oa();Lu();Bt();Vt();bf();X_();$k();$ie=400,Gie={...iN,...mn,popupSide:e=>e?{[mL]:e}:null,value:()=>null},hL=Gd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:u,validationMode:f,validation:m,state:g,disabled:h}=Ot(),{labelId:x}=Xt(),b=Lt(),w=b.useState("readOnly"),y=b.useState("required"),_=b.useState("disabled"),v=h||_||s,S=b.useState("open"),R=b.useState("mounted"),P=b.useState("value"),C=b.useState("triggerProps"),I=b.useState("positionerElement"),A=b.useState("listElement"),k=b.useState("popupSide"),M=b.useState("id"),N=b.useState("labelId"),L=b.useState("hasSelectedValue"),T=R&&I?k:null,O=i??M,F=O6(x,N);Ka({id:i});let D=St(I),V=Gd.useRef(null),B=Bd(v,V),{getButtonProps:U,buttonRef:W}=er({disabled:v,native:a}),q=b.useStateSetter("triggerElement"),z=Ct(),$=Ct(),X=Ct();Gd.useEffect(()=>{if(S)return X.start($ie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{X.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},$.clear()},[S,b,$,X]);let J=Rt(C,{id:O,role:"combobox","aria-expanded":S,"aria-haspopup":"listbox","aria-controls":S?A?.id??Kl(I)?.id:void 0,"aria-labelledby":F,"aria-readonly":w||void 0,"aria-required":y||void 0,tabIndex:v?-1:0,onFocus(xe){B(!0),S&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,Re(be.none,xe.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(xe){_e(I,xe.relatedTarget)||(u(!0),B(!1),f==="onBlur"&&m.commit(P))},onMouseDown(xe){if(S)return;let ke=Le(xe.currentTarget);function de(ve){if(!V.current)return;let ie=ve.target;_e(V.current,ie)||_e(D.current,ie)||N6(ve,V.current)||b.context.setOpen(!1,Re(be.cancelOpen,ve))}$.start(0,()=>{ke.addEventListener("mouseup",de,{once:!0})})}},c,U),he=m.getValidationProps(v,J);he.role="combobox";let ee={...g,open:S,disabled:v,value:P,readOnly:w,popupSide:T,placeholder:!L};return we("button",t,{ref:[n,V,W,q],state:ee,stateAttributesMapping:Gie,props:he})})});var xL,qie,yL,wL=p(()=>{"use strict";"use client";xL=l(H(),1);Ye();go();Jb();qie={value:()=>null},yL=xL.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Lt(),u=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,x=c.useState("hasNullItemLabel",h),b={value:u,placeholder:!g},w=null;return typeof i=="function"?w=i(u):i!=null?w=i:h&&!x?w=s:Array.isArray(u)?w=R6(u,f,m):w=U_(u,f,m),we("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:w},d],stateAttributesMapping:qie})})});var vL,SL,_L=p(()=>{"use strict";"use client";vL=l(H(),1);Ye();go();Ce();SL=vL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Lt().useState("open")};return we("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:gd})})});var kL,RL,CL,EL=p(()=>{"use strict";"use client";kL=l(H(),1);or();go();RL=l(E(),1),CL=kL.forwardRef(function(t,n){let o=Lt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,RL.jsx)(Xu,{ref:n,...t}):null})});var TL,Yie,PL,IL=p(()=>{"use strict";"use client";TL=l(H(),1);go();Ce();sn();Ye();Yie={...li,...To},PL=TL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("open"),c=a.useState("mounted"),u=a.useState("transitionStatus");return we("div",t,{state:{open:d,transitionStatus:u},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:Yie})})});function Qa(){let e=Bx.useContext(Gk);if(!e)throw new Error(rt(59));return e}var Bx,Gk,qd=p(()=>{"use strict";"use client";xn();Bx=l(H(),1),Gk=Bx.createContext(void 0)});function Yd(e,t){e&&Object.assign(e.style,t)}var Vx,Hx=p(()=>{"use strict";Vx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Hr,Rf,Kie,NL,ML=p(()=>{"use strict";"use client";Hr=l(H(),1);Yb();Fe();ut();go();Z0();Q_();qd();A_();ec();Hx();Bt();Vt();gf();ek();e8();Rf=l(E(),1),Kie={position:"fixed"},NL=Hr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:x,alignItemWithTrigger:b=!0,collisionAvoidance:w=LN,style:y,..._}=t,v=Lt(),S=Dx(),R=v.useState("open"),P=v.useState("mounted"),C=v.useState("modal"),I=v.useState("value"),A=v.useState("openMethod"),k=v.useState("positionerElement"),M=v.useState("triggerElement"),N=v.useState("isItemEqualToValue"),L=v.useState("transitionStatus"),T=Hr.useRef(null),O=Hr.useRef(null),[F,D]=Hr.useState(b),V=P&&F&&A!=="touch";!P&&F!==b&&D(b),Hr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>V),Q6((V||C)&&R,A==="touch",k,M);let B=ax({anchor:o,floatingRootContext:S,positionMethod:s,mounted:P,side:a,sideOffset:c,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:x??V,collisionAvoidance:w,keepMounted:!0}),U=V?"none":B.side,W=V?Kie:B.positionerStyles,q={open:R,side:U,align:B.align,anchorHidden:B.anchorHidden};K(()=>{v.set("popupSide",B.side)},[v,B.side]);let z=v.useStateSetter("positionerElement"),$=cx(t,q,{styles:W,transitionStatus:L,props:_,refs:[n,z],hidden:!P,inert:!R}),X=Hr.useRef(0),J=te(ee=>{if(v.context.valuesRef.current.length===0)return;let xe=X.current;X.current=ee.size;let ke=Re(be.none);if(xe!==0&&!v.state.multiple&&I!==null&&mf(v.context.valuesRef.current,I,N)===-1){let ve=v.context.initialValueRef.current,ye=ve!=null&&mf(v.context.valuesRef.current,ve,N)!==-1?ve:null;v.context.setValue(ye,ke),ye===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(xe!==0&&v.state.multiple&&Array.isArray(I)){let de=I.filter(ve=>mf(v.context.valuesRef.current,ve,N)!==-1);de.length!==I.length&&(v.context.setValue(de,ke),de.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(R&&V){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let de={height:""};Yd(k,de),Yd(v.context.popupRef.current,de)}}),he=Hr.useMemo(()=>({...B,side:U,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:D,scrollUpArrowRef:T,scrollDownArrowRef:O}),[B,U,V,D]);return(0,Rf.jsx)(yh,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:J,children:(0,Rf.jsxs)(Gk.Provider,{value:he,children:[P&&C&&(0,Rf.jsx)(Kb,{inert:Od(!R),cutout:M}),$]})})})});var qk,Yk=p(()=>{"use strict";qk="--transform-origin"});function OL(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Fx(e){return zd(e.scrollHeight,e.clientHeight)}function LL(e){return sf.getScale(e)}function Cf(e,t,n){return e/n[t]}function jx(e,t){return Bs({x:Cf(e.x,"x",t),y:Cf(e.y,"y",t),width:Cf(e.width,"x",t),height:Cf(e.height,"y",t)})}function Zie(e){let{style:t}=e,n={};for(let[o,r]of DL)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of DL){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Fr,zx,Xie,BL,DL,VL=p(()=>{"use strict";"use client";Fr=l(H(),1);Vs();Fi();Ir();ut();vn();Fe();Oi();Nk();or();go();Ce();qd();zk();sn();Da();Ye();Hx();Bt();Vt();G8();cf();lx();Lx();O7();Dd();Yk();zx=l(E(),1),Xie={...li,...To},BL=Fr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Lt(),c=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=Dx(),{side:g,align:h,alignItemWithTriggerActive:x,isPositioned:b,setControlledAlignItemWithTrigger:w}=Qa(),y=$8(!0)!=null,_=Ki(),{nonce:v,disableStyleElements:S}=A7(),R=d.useState("id"),P=d.useState("open"),C=d.useState("openMethod"),I=d.useState("mounted"),A=d.useState("popupProps"),k=d.useState("transitionStatus"),M=d.useState("triggerElement"),N=d.useState("positionerElement"),L=d.useState("listElement"),T=Fr.useRef(!1),O=Fr.useRef(!1),F=Fr.useRef({}),D=co(),V=te(q=>{if(!N||!d.context.popupRef.current||!O.current)return;let z=N.style.top==="0px",$=N.style.bottom==="0px";if(T.current||!x||!z&&!$){d.context.handleScrollArrowVisibility(q);return}let X=LL(N),J=Cf(N.getBoundingClientRect().height,"y",X),he=Le(N),ee=tt(N),xe=ee.getComputedStyle(N),ke=parseFloat(xe.marginTop),de=parseFloat(xe.marginBottom),ve=OL(ee.getComputedStyle(d.context.popupRef.current)),ie=Math.min(he.documentElement.clientHeight-ke-de,ve),ye=q.scrollTop,ae=Fx(q),Y=null,pe=fe=>{N.style.height=`${fe}px`},Q=z?ae-ye:ye,Se=Math.min(J+Q,ie);if(Q<=sr){let fe=dc(Q,0,ie-J);fe>0&&pe(J+fe),q.scrollTop=z?ae:0,ie-(J+fe)<=sr&&(T.current=!0),d.context.handleScrollArrowVisibility(q);return}if(ie-Se>sr)Y=z?1/0:0;else if($&&ye<ae){let fe=J+Q-ie;Y=ye-(Q-fe)}let re=Math.ceil(Se);if(re!==0&&pe(re),Y!=null){let fe=dc(Y,0,Fx(q));Math.abs(q.scrollTop-fe)>sr&&(q.scrollTop=fe)}re>=ie-sr&&(T.current=!0),d.context.handleScrollArrowVisibility(q)});Fr.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),Eo({open:P,ref:d.context.popupRef,onComplete(){P&&d.context.onOpenChangeComplete(!0)}});let B={open:P,transitionStatus:k,side:g,align:h};K(()=>{!N||!d.context.popupRef.current||Object.keys(F.current).length||(F.current={top:N.style.top||"0",left:N.style.left||"0",right:N.style.right,height:N.style.height,bottom:N.style.bottom,minHeight:N.style.minHeight,maxHeight:N.style.maxHeight,marginTop:N.style.marginTop,marginBottom:N.style.marginBottom})},[d,N]),K(()=>{P||x||(O.current=!1,T.current=!1,Yd(N,F.current))},[P,x,N]),K(()=>{let q=d.context.popupRef.current;if(!P||!M||!N||!q||x&&!b||d.state.transitionStatus==="ending")return;if(O.current=!0,q.style.removeProperty(qk),!x){D.request(()=>d.context.handleScrollArrowVisibility(L||q));return}let z=Zie(q);try{let $=d.context.selectedItemTextRef.current;$?.isConnected||($=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let X=d.context.valueRef.current,J=tt(N),he=J.getComputedStyle(N),ee=J.getComputedStyle(q),xe=Le(M),ke=LL(M),de=jx(M.getBoundingClientRect(),ke),ve=jx(N.getBoundingClientRect(),ke),ie=de.height,ye=L||q,ae=ye.scrollHeight,Y=parseFloat(ee.borderBottomWidth),pe=parseFloat(he.marginTop)||10,Q=parseFloat(he.marginBottom)||10,Se=parseFloat(he.minHeight)||100,re=OL(ee),fe=5,Me=5,We=20,G=xe.documentElement.clientHeight-pe-Q,oe=xe.documentElement.clientWidth,se=G-de.bottom+ie,ne,me=_==="rtl"?de.right-ve.width:de.left,Qe=0;if($&&X){let Kt=jx(X.getBoundingClientRect(),ke);ne=jx($.getBoundingClientRect(),ke),me=ve.left+(_==="rtl"?Kt.right-ne.right:Kt.left-ne.left);let Ro=Kt.top-de.top+Kt.height/2;Qe=ne.top-ve.top+ne.height/2-Ro}let mt=se+Qe+Q+Y,et=Math.min(G,mt),yt=G-pe-Q,dn=mt-et,qo=oe-Me;N.style.left=`${dc(me,fe,qo-ve.width)}px`,N.style.height=`${et}px`,N.style.maxHeight="none",N.style.marginTop=`${pe}px`,N.style.marginBottom=`${Q}px`,q.style.height="100%";let ko=Fx(ye),pn=dn>=ko-sr;pn&&(et=Math.min(G,ve.height)-(dn-ko));let so=de.top<We||de.bottom>G-We||Math.ceil(et)+sr<Math.min(ae,Se),dt=(J.visualViewport?.scale??1)!==1&&_t.engine.webkit;if(so||dt){Yd(N,F.current),w(!1);return}let ao=Math.max(Se,et);if(pn){let Kt=Math.max(0,G-mt);N.style.top=ve.height>=yt?"0":`${Kt}px`,N.style.height=`${et}px`,ye.scrollTop=Fx(ye)}else N.style.bottom="0",ye.scrollTop=dn;if(ne){let Kt=ve.top,Ro=ve.height,_r=ne.top+ne.height/2,kr=dc(Ro>0?(_r-Kt)/Ro*100:50,0,100);q.style.setProperty(qk,`50% ${kr}%`)}(ao===G||et>=re)&&(T.current=!0),d.context.handleScrollArrowVisibility(ye),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,P,N,M,x,w,D,L,f,_,b]),Fr.useEffect(()=>{if(!x||!N||!P)return;let q=tt(N);function z($){d.context.setOpen(!1,Re(be.windowResize,$))}return Be(q,"resize",z)},[d,x,N,P]);let U={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(q){y&&Ad.has(q.key)&&q.stopPropagation()},onScroll(q){L||V(q.currentTarget)},...x&&{style:L?{height:"100%"}:Vx},className:!L&&x?kf.className:void 0},W=we("div",t,{ref:[n,d.context.popupRef],state:B,stateAttributesMapping:Xie,props:[A,U,Hd(k),a]});return(0,zx.jsxs)(Fr.Fragment,{children:[!S&&kf.getElement(v),(0,zx.jsx)(Ju,{context:m,modal:!1,disabled:!I,openInteractionType:C,returnFocus:s,restoreFocus:!0,children:W})]})});DL=[["transform","none"],["scale","1"],["translate","0 0"]]});var HL,FL,jL=p(()=>{"use strict";"use client";HL=l(H(),1);go();qd();Ye();zk();Hx();FL=HL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:u}=Qa(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...u&&{style:Vx},className:f&&m!=="touch"?kf.className:void 0},x=a.useStateSetter("listElement");return we("div",t,{ref:[n,x],props:[h,s]})})});function Wx(){let e=Ux.useContext(Kk);if(!e)throw new Error(rt(57));return e}var Ux,Kk,$x=p(()=>{"use strict";"use client";xn();Ux=l(H(),1),Kk=Ux.createContext(void 0)});var ui,zL,UL,WL=p(()=>{"use strict";"use client";ui=l(H(),1);Fe();go();_4();Ye();$x();Lu();Bt();Vt();gf();Nr();zL=l(E(),1),UL=ui.memo(ui.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...u}=t,f=ui.useRef(null),m=S4({guess:!0,label:a,textRef:f}),g=Lt(),{props:h,multiple:x,disabled:b,readOnly:w,isItemEqualToValue:y}=g.useState("itemRoot"),_=b||d,v=g.useState("isActive",m.index),S=g.useState("open"),R=g.useState("isSelected",s),P=g.useState("isSelectedByFocus",m.index),C=m.index,I=ui.useRef(null);K(()=>{let B=g.context.valuesRef.current;return B[C]=s,()=>{delete B[C]}},[C,s,g]),K(()=>{let B=g.state.value,U=g.state.selectedIndex,W=U,q;x&&Array.isArray(B)?(W=x6(C,s,g.context.valuesRef.current,B,y,U),q=W===C,C===U&&!q&&(g.context.selectedItemTextRef.current=null)):(q=B!==void 0&&Us(s,B,y),q&&(W=C)),g.set("selectedIndex",W),q&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[C,x,y,g,s]);let A=ui.useRef("mouse"),k=ui.useRef(!1),{getButtonProps:M,buttonRef:N}=er({disabled:_,focusableWhenDisabled:!0,native:c,composite:!0}),L={disabled:_,selected:R,highlighted:v};function T(B){if(b||w)return;let U=g.state.value;if(x){let W=Array.isArray(U)?U:[],q=R?y6(W,s,y):[...W,s];g.context.setValue(q,Re(be.itemPress,B))}else g.context.setValue(s,Re(be.itemPress,B)),g.context.setOpen(!1,Re(be.itemPress,B))}function O(){g.context.selectionRef.current.dragY=0}let F={role:"option","aria-selected":R,tabIndex:S&&v?0:-1,onKeyDown(B){g.set("activeIndex",C),B.key===" "&&g.context.typingRef.current&&B.preventDefault()},onClick(B){let U=A.current!=="touch",W=B.nativeEvent.pointerType,q=U&&ji(B.nativeEvent)&&(W!==void 0||v),z=U&&!q&&!k.current;k.current=!1,!(_||z)&&T(B.nativeEvent)},onPointerEnter(B){A.current=B.pointerType},onPointerMove(B){if(B.pointerType==="mouse"&&B.buttons===1){let U=g.context.selectionRef.current;U.dragY+=B.movementY,U.dragY**2>=64&&(U.allowUnselectedMouseUp=!0)}},onPointerDown(B){A.current=B.pointerType,k.current=!0,O()},onMouseUp(){if(O(),_||A.current==="touch"||k.current)return;let B=!g.context.selectionRef.current.allowSelectedMouseUp&&R,U=!g.context.selectionRef.current.allowUnselectedMouseUp&&!R;B||U||(k.current=!0,I.current?.click(),k.current=!1)}},D=we("div",t,{ref:[N,n,m.ref,I],state:L,props:[h,F,u,M]}),V=ui.useMemo(()=>({selected:R,index:C,textRef:f,selectedByFocus:P}),[R,C,f,P]);return(0,zL.jsx)(Kk.Provider,{value:V,children:D})}))});var $L,GL,qL,YL=p(()=>{"use strict";"use client";$L=l(H(),1);$x();V8();GL=l(E(),1),qL=$L.forwardRef(function(t,n){let{selected:o}=Wx();return t.keepMounted||o?(0,GL.jsx)(B8,{...t,selected:o,ref:n}):null})});var Kd,KL,XL=p(()=>{"use strict";"use client";Kd=l(H(),1);go();$x();Ye();KL=Kd.memo(Kd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Wx(),s=Lt(),{render:a,className:d,style:c,...u}=t,f=Kd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return we("div",t,{ref:[f,n,r],props:u})}))});var ZL,JL,QL=p(()=>{"use strict";"use client";ZL=l(H(),1);qd();go();Ce();Ye();JL=ZL.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),{side:d,align:c,arrowRef:u,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=Qa(),x={open:a.useState("open"),side:d,align:c,uncentered:m},b=we("div",t,{state:x,ref:[u,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:hd});return g?null:b})});function Jie(e,t,n,o,r,i){if(t){let u=0,f=n+r-sr;for(let h=0;h<e.length;h+=1){let x=e[h];if(x&&x.offsetTop>=f){u=h;break}}let m=Math.max(0,u-1),g=e[m];return m<u&&g?Ud(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+sr;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?Ud(c.offsetTop+c.offsetHeight-o+r,i):i}var eD,Gx,Xk=p(()=>{"use strict";"use client";eD=l(H(),1);qn();Fe();go();qd();dd();Da();Ye();sn();Lx();Gx=eD.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",u=Lt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=Qa(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",x=u.useState(h),b=u.useState("openMethod"),w=x&&b!=="touch",y=Ct(),_=c?g:m,{mounted:v,transitionStatus:S,setMounted:R}=Li(w);K(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),Eo({open:w,ref:_,onComplete(){w||R(!1)}});let I=we("div",t,{ref:[n,_],state:{direction:s,visible:w,side:f,transitionStatus:S},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(k){if(k.movementX===0&&k.movementY===0||y.isStarted())return;u.set("activeIndex",null);function M(){let N=u.state.listElement??u.context.popupRef.current;if(!N)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(N);let L=zd(N.scrollHeight,N.clientHeight),T=Ud(N.scrollTop,L),O=T===(c?0:L),F=u.context.listRef.current;if(T!==N.scrollTop&&(N.scrollTop=T),O){y.clear();return}if(F.length>0){let D=_.current?.offsetHeight||0;N.scrollTop=Jie(F,c,T,N.clientHeight,D,L)}y.start(40,M)}y.start(40,M)},onMouseLeave(){y.clear()}},d],stateAttributesMapping:To});return v||a?I:null})});var tD,nD,oD,rD=p(()=>{"use strict";"use client";tD=l(H(),1);Xk();nD=l(E(),1),oD=tD.forwardRef(function(t,n){return(0,nD.jsx)(Gx,{...t,ref:n,direction:"down"})})});var iD,sD,aD,lD=p(()=>{"use strict";"use client";iD=l(H(),1);Xk();sD=l(E(),1),aD=iD.forwardRef(function(t,n){return(0,sD.jsx)(Gx,{...t,ref:n,direction:"up"})})});function cD(){let e=qx.useContext(Zk);if(e===void 0)throw new Error(rt(56));return e}var qx,Zk,Jk=p(()=>{"use strict";"use client";xn();qx=l(H(),1),Zk=qx.createContext(void 0)});var Xd,dD,pD,uD=p(()=>{"use strict";"use client";Xd=l(H(),1);Jk();Ye();dD=l(E(),1),pD=Xd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Xd.useState(),c=Xd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),u=we("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,dD.jsx)(Zk.Provider,{value:c,children:u})})});var fD,mD,gD=p(()=>{"use strict";"use client";fD=l(H(),1);Fe();Po();Jk();Ye();mD=fD.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=cD(),c=Mt(s);return K(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),we("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var hD,bD=p(()=>{"use strict";"use client";o8();hD=n8});var it={};$t(it,{Arrow:()=>JL,Backdrop:()=>PL,Group:()=>pD,GroupLabel:()=>mD,Icon:()=>SL,Item:()=>UL,ItemIndicator:()=>qL,ItemText:()=>KL,Label:()=>uL,List:()=>FL,Popup:()=>BL,Portal:()=>CL,Positioner:()=>NL,Root:()=>cL,ScrollDownArrow:()=>oD,ScrollUpArrow:()=>aD,Separator:()=>hD,Trigger:()=>hL,Value:()=>yL});var xD=p(()=>{"use strict";dL();fL();bL();wL();_L();EL();IL();ML();VL();jL();WL();YL();XL();QL();rD();lD();uD();gD();bD()});var yD=p(()=>{"use strict"});var JAe,wD=p(()=>{"use strict";Ce();JAe=$e.popupOpen});var e6e,t6e,n6e,o6e,vD=p(()=>{"use strict";Ce();e6e=j.open,t6e=j.closed,n6e=j.startingStyle,o6e=j.endingStyle});var i6e,s6e,a6e,l6e,c6e,SD=p(()=>{"use strict";Ce();i6e=j.open,s6e=j.closed,a6e=j.anchorHidden,l6e=j.side,c6e=j.align});var p6e,u6e,f6e,m6e,g6e,h6e,_D=p(()=>{"use strict";Ce();p6e=j.open,u6e=j.closed,f6e=j.startingStyle,m6e=j.endingStyle,g6e=j.side,h6e=j.align});var kD=p(()=>{"use strict"});var x6e,y6e,RD=p(()=>{"use strict";sn();x6e=Ue.startingStyle,y6e=Ue.endingStyle});var v6e,S6e,_6e,k6e,CD=p(()=>{"use strict";Ce();v6e=j.open,S6e=j.closed,_6e=j.side,k6e=j.align});var C6e,E6e,T6e,ED=p(()=>{"use strict";Ce();C6e=j.startingStyle,E6e=j.endingStyle,T6e=j.side});var I6e,N6e,M6e,TD=p(()=>{"use strict";Ce();I6e=j.startingStyle,N6e=j.endingStyle,M6e=j.side});var Qn=p(()=>{"use strict";xD();$k();yD();wD();vD();Yk();SD();_D();kD();RD();CD();ED();TD();Xa()});var PD=p(()=>{"use strict";Xa()});var ID=p(()=>{"use strict"});var ND=p(()=>{"use strict"});var MD=p(()=>{"use strict"});var AD=p(()=>{"use strict"});var OD=p(()=>{"use strict"});var LD=p(()=>{"use strict"});var DD=p(()=>{"use strict"});var BD=p(()=>{"use strict";ND();MD();AD();OD();LD();ID();DD()});function VD(){let e=Yx.useContext(Qk);if(e===void 0)throw new Error(rt(63));return e}var Yx,Qk,eR=p(()=>{"use strict";"use client";xn();Yx=l(H(),1),Qk=Yx.createContext(void 0)});var HD,FD,tR=p(()=>{"use strict";HD="data-checked",FD="data-unchecked"});var Kx,nR=p(()=>{"use strict";rr();tR();Kx={...mn,checked(e){return e?{[HD]:""}:{[FD]:""}}}});var fc,Ef,zD,UD=p(()=>{"use strict";"use client";fc=l(H(),1);bh();Fl();Fe();Fh();Gt();Ye();Po();Lu();eR();nR();nS();mo();ox();hf();Ws();Dr();S8();bf();Bt();Vt();Ld();Ef=l(E(),1),zD=fc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:u,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:x=!1,render:b,uncheckedValue:w,value:y,style:_,...v}=t,{clearErrors:S}=Zn(),{state:R,setTouched:P,setDirty:C,validityData:I,setFilled:A,validationMode:k,disabled:M,name:N,validation:L}=Ot(),{labelId:T}=Xt(),O=M||x,F=N??u,D=fc.useRef(null),V=Co(D,c,L.inputRef),B=fc.useRef(null),U=Bd(O,B),W=Mt(),q=Ka({id:d}),z=f?void 0:q,[$,X]=Ul({controlled:o,default:!!i,name:"Switch",state:"checked"});Ya(B,W,$,void 0,!O,u),K(()=>{A($)},[$,A]),Yi($,()=>{S(F),C($!==I.initialValue),L.change($)});let{getButtonProps:J,buttonRef:he}=er({disabled:O,native:f}),ee=v8(s,T,D,!f,z,v["aria-label"]),xe={id:f?q:W,role:"switch","aria-checked":$,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":ee,onFocus(){U(!0)},onBlur(){let ie=D.current;!ie||O||(P(!0),U(!1),k==="onBlur"&&L.commit(ie.checked))},onClick(ie){if(g||O)return;ie.preventDefault();let ye=D.current;ye&&ud(ye,ie)}},ke={...L.getValidationProps(O),checked:$,disabled:O,form:a,id:z,name:F,required:h,style:F?Hh:bd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ie){if(ie.nativeEvent.defaultPrevented)return;if(g){ie.preventDefault();return}let ye=ie.currentTarget.checked,ae=Re(be.none,ie.nativeEvent);m?.(ye,ae),!ae.isCanceled&&X(ye)},onClick(ie){ie.stopPropagation()},onFocus(){B.current?.focus()},...y!==void 0?{value:y}:Je},de=fc.useMemo(()=>({...R,checked:$,disabled:O,readOnly:g,required:h}),[R,$,O,g,h]),ve=we("span",t,{state:de,ref:[n,B,he],props:[xe,v,J,ie=>L.getValidationProps(O,ie)],stateAttributesMapping:Kx});return(0,Ef.jsxs)(Qk.Provider,{value:de,children:[ve,!$&&F&&w!==void 0&&(0,Ef.jsx)("input",{type:"hidden",form:a,name:F,value:w,disabled:O}),(0,Ef.jsx)("input",{...ke,suppressHydrationWarning:!0})]})})});var WD,$D,GD=p(()=>{"use strict";"use client";WD=l(H(),1);eR();Ye();nR();$D=WD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=VD();return we("span",t,{state:a,ref:n,stateAttributesMapping:Kx,props:s})})});var Tf={};$t(Tf,{Root:()=>zD,Thumb:()=>$D});var qD=p(()=>{"use strict";UD();GD()});var YD=p(()=>{"use strict"});var oR=p(()=>{"use strict";qD();tR();YD()});var KD=p(()=>{"use strict"});var XD=p(()=>{"use strict"});var h8e,b8e,ZD=p(()=>{"use strict";sn();h8e=Ue.startingStyle,b8e=Ue.endingStyle});var JD=p(()=>{"use strict"});var QD=p(()=>{"use strict"});var e3=p(()=>{"use strict"});var t3=p(()=>{"use strict"});var n3=p(()=>{"use strict";JD();KD();QD();XD();e3();ZD();t3()});var o3=p(()=>{"use strict"});var r3=p(()=>{"use strict"});var w8e,v8e,i3=p(()=>{"use strict";sn();w8e=Ue.startingStyle,v8e=Ue.endingStyle});var s3=p(()=>{"use strict"});var a3=p(()=>{"use strict"});var l3=p(()=>{"use strict"});var c3=p(()=>{"use strict"});var d3=p(()=>{"use strict"});var p3=p(()=>{"use strict"});var u3=p(()=>{"use strict"});var f3=p(()=>{"use strict"});var _8e,k8e,R8e,m3=p(()=>{"use strict";Ce();_8e=j.anchorHidden,k8e=j.side,R8e=j.align});var E8e,T8e,g3=p(()=>{"use strict";Ce();E8e=j.side,T8e=j.align});var h3=p(()=>{"use strict";s3();o3();a3();r3();i3();l3();c3();d3();p3();u3();f3();m3();g3()});var b3=p(()=>{"use strict"});var x3=p(()=>{"use strict";b3()});var y3=p(()=>{"use strict"});var w3=p(()=>{"use strict";y3()});var v3=p(()=>{"use strict"});var S3=p(()=>{"use strict"});var _3=p(()=>{"use strict"});var k3=p(()=>{"use strict"});var R3=p(()=>{"use strict"});var C3=p(()=>{"use strict"});var E3=p(()=>{"use strict"});var T3=p(()=>{"use strict";v3();S3();_3();k3();R3();C3();E3()});function jr(e){let t=Xx.useContext(rR);if(t===void 0&&!e)throw new Error(rt(72));return t}var Xx,rR,el=p(()=>{"use strict";"use client";xn();Xx=l(H(),1),rR=Xx.createContext(void 0)});function N3(){let e=new $i,t=new Md(Object.freeze(M3(void 0,e)),Object.freeze(A3(e)),I3);return Object.assign(t,{setOpen:Ze,cancelPendingOpen:Ze})}function M3(e,t,n,o=!1){return{...bb(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function A3(e){return{popupRef:P3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var P3,I3,Zx,iR=p(()=>{"use strict";P3=l(H(),1);Ed();Gt();Bt();Vt();k_();Lr();I3={...xb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Zx=class extends Or{constructor(t,n,o){let r=new $i;super(M3(t,r,n,o),A3(r),I3)}setOpen=(t,n)=>{nM(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,Re(be.triggerPress,t))}}});function Gse({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=oc(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=VS(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Zd.useMemo(()=>Rt(i.reference,r.reference),[i.reference,r.reference]);return lb(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Je}),null}var Zd,Pf,O3,L3=p(()=>{"use strict";"use client";Zd=l(H(),1);Cd();Gt();Fe();el();or();Bt();Lr();Oa();iR();Vt();Pf=l(E(),1),O3=of(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:u,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=ob((k,M)=>new Zx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},k,M));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let x=h.useState("open"),b=!n&&x,w=h.useState("activeTriggerId"),y=h.useState("mounted"),_=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),sb(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:S}=ab(b,h),R=h.useState("isInstantPhase"),P=h.useState("instantType"),C=h.useState("lastOpenChangeReason"),I=Zd.useRef(null);K(()=>{x&&n&&h.setOpen(!1,Re(be.disabled))},[x,n,h]),K(()=>{S==="ending"&&C===be.none||S!=="ending"&&R?(P!=="delay"&&(I.current=P),h.set("instantType","delay")):I.current!==null&&(h.set("instantType",I.current),I.current=null)},[S,R,C,P,h]),K(()=>{b&&w==null&&h.set("payload",void 0)},[h,w,b]),Zd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,Re(be.imperativeAction))}),[v,h]);let A=b||y||!n&&s!=="none";return(0,Pf.jsxs)(rR.Provider,{value:h,children:[u&&(0,Pf.jsx)(rb,{handle:u,store:h}),A&&(0,Pf.jsx)(Gse,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:_}):g]})})});function D3(){return Jx.useContext(sR)}var Jx,sR,aR=p(()=>{"use strict";"use client";Jx=l(H(),1),sR=Jx.createContext(void 0)});function V3(e){let t=ht(e);return je(t)?t:null}var Qx,B3,H3,F3=p(()=>{"use strict";"use client";xn();Qx=l(H(),1);At();Cd();qn();Ha();el();Ce();Ye();Lr();Po();aR();or();uo();Nr();Bt();Vt();Sb();ju();Dh();B3="data-base-ui-tooltip-trigger";H3=pb(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:u=!0,closeDelay:f,id:m,...g}=t,h=jr(!0),b=yb(s)??h;if(!b)throw new Error(rt(82));let w=Mt(m),y=b.useState("isTriggerActive",w),_=b.useState("isOpenedByTrigger",w),v=b.useState("floatingRootContext"),S=Qx.useRef(null),R=f??0,{registerTrigger:P,isMountedByThisTrigger:C}=ib(w,S,b,{payload:a,closeOnClick:u,closeDelay:R}),I=D3(),{activeIdRef:A,delayRef:k,isInstantPhase:M,hasProvider:N}=RS(v,{open:_}),L=Id(v);b.useSyncedValue("isInstantPhase",M);let T=b.useState("disabled"),O=d??T,F=St(O),D=b.useState("trackCursorAxis"),V=b.useState("disableHoverablePopup"),B=Qx.useRef(!1),U=Ct(),W=Qx.useRef(void 0);function q(){return N&&A.current!=null?0:c??I??600}function z(de){let ve=S.current;if(!ve||!de)return!1;let ie=ai(de,`[${B3}]`);return ie!==null&&ie!==ve&&_e(ve,ie)}function $(de){let ve=z(de);return B.current=ve,ve&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,U.clear()),ve}let X=a_(v,{enabled:!O,mouseOnly:!0,move:!1,handleClose:!V&&D!=="both"?p_():null,restMs:q,delay(){return f==null&&N?{close:ci(k.current,"close")}:{close:R}},triggerElementRef:S,isActiveTrigger:y,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!B.current}}),J=o_(v,{enabled:!O}).reference,he=de=>{let ve=B.current,ie=V3(de),ye=$(ie),ae=S.current,Y=ae&&ie&&_e(ae,ie);if(ye&&b.select("open")&&b.select("lastOpenChangeReason")===be.triggerHover){b.setOpen(!1,Re(be.triggerHover,de));return}if(ve&&!ye&&Y&&!F.current&&!b.select("open")&&ae&&tr(W.current)){let pe=()=>{!B.current&&!F.current&&!b.select("open")&&b.setOpen(!0,Re(be.triggerHover,de,ae))},Q=q();Q===0?(U.clear(),pe()):U.start(Q,pe)}},ee=b.useState("appliedTriggerProps",C||D!=="none");return we("button",t,{state:{open:_},ref:[n,P,S],props:[X,J,ee,{onMouseOver(de){he(de.nativeEvent)},onFocus(de){z(V3(de.nativeEvent))&&de.preventBaseUIHandler()},onMouseLeave(){B.current=!1,U.clear(),W.current=void 0},onPointerEnter(de){W.current=de.pointerType},onPointerDown(de){W.current=de.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(de.nativeEvent)},onClick(de){u&&!b.select("open")&&b.cancelPendingOpen(de.nativeEvent)},id:w,[Hu]:O?"":void 0,[B3]:O?void 0:""},g],stateAttributesMapping:gd})})});function j3(){let e=ey.useContext(lR);if(e===void 0)throw new Error(rt(70));return e}var ey,lR,cR=p(()=>{"use strict";"use client";xn();ey=l(H(),1),lR=ey.createContext(void 0)});var z3,dR,U3,W3=p(()=>{"use strict";"use client";z3=l(H(),1);el();cR();k9();dR=l(E(),1),U3=z3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return jr().useState("mounted")||o?(0,dR.jsx)(lR.Provider,{value:o,children:(0,dR.jsx)(_9,{ref:n,...r})}):null})});function Jd(){let e=ty.useContext(pR);if(e===void 0)throw new Error(rt(71));return e}var ty,pR,If=p(()=>{"use strict";"use client";xn();ty=l(H(),1),pR=ty.createContext(void 0)});var ny,$3,G3,q3=p(()=>{"use strict";"use client";ny=l(H(),1);el();If();Q_();cR();ec();ek();$3=l(E(),1),G3=ny.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:x=!1,collisionAvoidance:b=DN,style:w,...y}=t,_=jr(),v=j3(),S=_.useState("open"),R=_.useState("mounted"),P=_.useState("trackCursorAxis"),C=_.useState("disableHoverablePopup"),I=_.useState("floatingRootContext"),A=_.useState("instantType"),k=_.useState("transitionStatus"),M=_.useState("adaptiveOrigin"),N=ax({anchor:i,positionMethod:s,floatingRootContext:I,mounted:R,side:a,sideOffset:c,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:x,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:M}),L=ny.useMemo(()=>({open:S,side:N.side,align:N.align,anchorHidden:N.anchorHidden,instant:P!=="none"?"tracking-cursor":A}),[S,N.side,N.align,N.anchorHidden,P,A]),T=cx(t,L,{styles:N.positionerStyles,transitionStatus:k,props:y,refs:[n,_.useStateSetter("positionerElement")],hidden:!R,inert:!S||P==="both"||C});return(0,$3.jsx)(pR.Provider,{value:N,children:T})})});var Y3,K3,X3=p(()=>{"use strict";"use client";Y3=l(H(),1);el();If();Ce();Da();Ye();lx();or();Lr();K3=Y3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=jr(),{side:d,align:c}=Jd(),u=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),x=a.useState("disabled"),b=a.useState("closeDelay");Eo({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),s_(h,{enabled:!x,closeDelay:b});let w=a.useStateSetter("popupElement");return we("div",t,{state:{open:u,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,w],props:[kd,g,Hd(m),s],stateAttributesMapping:hd})})});var Z3,J3,Q3=p(()=>{"use strict";"use client";Z3=l(H(),1);If();Ce();Ye();el();J3=Z3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=jr(),{arrowRef:d,side:c,align:u,arrowUncentered:f,arrowStyles:m}=Jd(),g=a.useState("open"),h=a.useState("instantType");return we("div",t,{state:{open:g,side:c,align:u,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:li})})});var eB,uR,tB,nB=p(()=>{"use strict";"use client";eB=l(H(),1);or();aR();uR=l(E(),1),tB=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=eB.useMemo(()=>({open:n,close:o}),[n,o]);return(0,uR.jsx)(sR.Provider,{value:n,children:(0,uR.jsx)(kS,{delay:i,timeoutMs:r,children:t.children})})}});var oB,rB,iB=p(()=>{"use strict";"use client";oB=l(H(),1);el();If();Ye();p7();rB=oB.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=jr(),c=Jd(),u=d.useState("instantType"),{children:f,state:m}=d7({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:u};return we("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:c7})})});function sB(){return new Nf}var Nf,aB=p(()=>{"use strict";iR();tb();Nf=class extends _d{constructor(){super(N3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Jt={};$t(Jt,{Arrow:()=>J3,Handle:()=>Nf,Popup:()=>K3,Portal:()=>U3,Positioner:()=>G3,Provider:()=>tB,Root:()=>O3,Trigger:()=>H3,Viewport:()=>rB,createHandle:()=>sB});var lB=p(()=>{"use strict";L3();F3();W3();q3();X3();Q3();nB();iB();aB()});var cB=p(()=>{"use strict"});var hOe,bOe,xOe,yOe,wOe,dB=p(()=>{"use strict";Ce();hOe=j.open,bOe=j.closed,xOe=j.anchorHidden,yOe=j.side,wOe=j.align});var SOe,_Oe,kOe,ROe,COe,EOe,pB=p(()=>{"use strict";Ce();SOe=j.open,_Oe=j.closed,kOe=j.startingStyle,ROe=j.endingStyle,COe=j.side,EOe=j.align});var POe,IOe,NOe,MOe,uB=p(()=>{"use strict";Ce();POe=j.open,IOe=j.closed,NOe=j.side,MOe=j.align});var fB=p(()=>{"use strict"});var mB=p(()=>{"use strict"});var fi=p(()=>{"use strict";lB();Dh();cB();dB();pB();uB();fB();mB()});function eo(e){return we(e.defaultTagName??"div",e,e)}var gB=p(()=>{"use strict";Ye()});var hB=p(()=>{"use strict";gB()});var Xi=p(()=>{"use strict";F4();p6();g8();u4();dx();R8();I8();O8();U8();M7();L7();Za();Sx();Y7();Vr();_O();kO();Mx();P7();DO();Oa();VO();XO();i9();c9();w9();O9();j9();q9();jk();sL();Qn();PD();BD();oR();n3();h3();x3();w3();T3();fi();hB();});var ar=wt((E9e,bB)=>{"use strict";bB.exports=window.wp.compose});function mR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eae(document)),e.__wpStyleRuntime}function Qse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fR}]`))if(n.getAttribute(fR)===t)return!0;return!1}function xB(e,t,n){if(!e.head)return;let o=mR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Qse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function eae(e){let t=mR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tae(e,t){let n=mR();n.styles.set(e,t);for(let o of n.documents.keys())xB(o,e,t)}var fR,gR,yB=p(()=>{"use strict";fR="data-wp-hash";typeof process>"u",tae("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");gR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var wB,hR,bR,vB=p(()=>{"use strict";Ae();wB=l(Ne(),1);yB();hR=l(E(),1),bR=(0,wB.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,hR.jsx)("svg",{className:Z(gR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,hR.jsx)("path",{className:gR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var xR=p(()=>{"use strict";vB()});function wR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&oae(document)),e.__wpStyleRuntime}function nae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${yR}]`))if(n.getAttribute(yR)===t)return!0;return!1}function SB(e,t,n){if(!e.head)return;let o=wR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(nae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function oae(e){let t=wR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)SB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function rae(e,t){let n=wR();n.styles.set(e,t);for(let o of n.documents.keys())SB(o,e,t)}var yR,Ao,oy=p(()=>{"use strict";yR="data-wp-hash";typeof process>"u",rae("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Ao={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function SR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sae(document)),e.__wpStyleRuntime}function iae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${vR}]`))if(n.getAttribute(vR)===t)return!0;return!1}function _B(e,t,n){if(!e.head)return;let o=SR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(iae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(vR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function sae(e){let t=SR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_B(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function aae(e,t){let n=SR();n.styles.set(e,t);for(let o of n.documents.keys())_B(o,e,t)}var vR,tl,Mf=p(()=>{"use strict";vR="data-wp-hash";typeof process>"u",aae("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");tl={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as lae}from"@wordpress/a11y";var ry,kB,iy,RB,CB=p(()=>{"use strict";dx();Ae();ry=l(Ne(),1),kB=l(Pe(),1);xR();oy();Os();Mf();Di();iy=l(E(),1),RB=(0,ry.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,kB.__)("Loading"),children:c,...u},f){let m=Z(yn.button,Yn["box-sizing"],tl["outset-ring--focus-except-active"],n!=="unstyled"&&Ao.button,Ao[`is-${t}`],Ao[`is-${n}`],Ao[`is-${o}`],a&&Ao["is-loading"],r);return(0,ry.useEffect)(()=>{a&&d&&lae(d)},[a,d]),(0,iy.jsxs)(xf,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...u,children:[c,a&&n!=="unstyled"&&(0,iy.jsx)(bR,{className:Ao.spinner})]})})});var le=wt(($9e,EB)=>{"use strict";EB.exports=window.wp.primitives});var TB,PB,IB,ft,NB=p(()=>{"use strict";TB=l(Ne(),1),PB=l(le(),1),IB=l(E(),1),ft=(0,TB.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,IB.jsx)(PB.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var nl=p(()=>{"use strict";NB()});var MB,AB,Af,_R=p(()=>{"use strict";Ae();MB=l(Ne(),1);nl();oy();AB=l(E(),1),Af=(0,MB.forwardRef)(function({className:t,icon:n,...o},r){return(0,AB.jsx)(ft,{ref:r,icon:n,className:Z(Ao.icon,t),size:24,...o})})});var Oo,kR=p(()=>{"use strict";CB();_R();Af.displayName="Button.Icon";Oo=Object.assign(RB,{Icon:Af})});var sy,RR,OB=p(()=>{"use strict";sy=l(Ne(),1),RR=(0,sy.forwardRef)(({icon:e,size:t=24,style:n,...o},r)=>{let i=e.props.style,s=i||n?{...i,...n}:void 0;return(0,sy.cloneElement)(e,{width:t,height:t,...o,...s?{style:s}:{},ref:r})})});var ay,CR,ER,LB=p(()=>{"use strict";ay=l(le(),1),CR=l(E(),1),ER=(0,CR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CR.jsx)(ay.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var ly,TR,PR,DB=p(()=>{"use strict";ly=l(le(),1),TR=l(E(),1),PR=(0,TR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ly.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var cy,IR,NR,BB=p(()=>{"use strict";cy=l(le(),1),IR=l(E(),1),NR=(0,IR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IR.jsx)(cy.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var dy,MR,Of,VB=p(()=>{"use strict";dy=l(le(),1),MR=l(E(),1),Of=(0,MR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(dy.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var py,AR,Zi,HB=p(()=>{"use strict";py=l(le(),1),AR=l(E(),1),Zi=(0,AR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(py.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var uy,OR,Ji,FB=p(()=>{"use strict";uy=l(le(),1),OR=l(E(),1),Ji=(0,OR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(uy.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var fy,LR,DR,jB=p(()=>{"use strict";fy=l(le(),1),LR=l(E(),1),DR=(0,LR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(fy.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var my,BR,zr,zB=p(()=>{"use strict";my=l(le(),1),BR=l(E(),1),zr=(0,BR.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(my.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var gy,VR,HR,UB=p(()=>{"use strict";gy=l(le(),1),VR=l(E(),1),HR=(0,VR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(gy.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Lf,Df,Bf,WB=p(()=>{"use strict";Lf=l(le(),1),Df=l(E(),1),Bf=(0,Df.jsxs)(Lf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Df.jsx)(Lf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Df.jsx)(Lf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var hy,FR,jR,$B=p(()=>{"use strict";hy=l(le(),1),FR=l(E(),1),jR=(0,FR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FR.jsx)(hy.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var by,zR,ol,GB=p(()=>{"use strict";by=l(le(),1),zR=l(E(),1),ol=(0,zR.jsx)(by.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(by.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var xy,UR,WR,qB=p(()=>{"use strict";xy=l(le(),1),UR=l(E(),1),WR=(0,UR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(xy.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Vf,Hf,$R,YB=p(()=>{"use strict";Vf=l(le(),1),Hf=l(E(),1),$R=(0,Hf.jsxs)(Vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Vf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Hf.jsx)(Vf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var mc,gc,yy,KB=p(()=>{"use strict";mc=l(le(),1),gc=l(E(),1),yy=(0,gc.jsxs)(mc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gc.jsx)(mc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,gc.jsx)(mc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,gc.jsx)(mc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,gc.jsx)(mc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var wy,GR,qR,XB=p(()=>{"use strict";wy=l(le(),1),GR=l(E(),1),qR=(0,GR.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(wy.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var vy,YR,rl,ZB=p(()=>{"use strict";vy=l(le(),1),YR=l(E(),1),rl=(0,YR.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(vy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var Sy,KR,Ff,JB=p(()=>{"use strict";Sy=l(le(),1),KR=l(E(),1),Ff=(0,KR.jsx)(Sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KR.jsx)(Sy.Path,{d:"M7 12L10 15L17 8"})})});var _y,XR,ZR,QB=p(()=>{"use strict";_y=l(le(),1),XR=l(E(),1),ZR=(0,XR.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(_y.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var ky,JR,lr,eV=p(()=>{"use strict";ky=l(le(),1),JR=l(E(),1),lr=(0,JR.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(ky.Path,{d:"M7 11L12 15L17 11"})})});var Ry,QR,eC,tV=p(()=>{"use strict";Ry=l(le(),1),QR=l(E(),1),eC=(0,QR.jsx)(Ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(Ry.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var Cy,tC,hc,nV=p(()=>{"use strict";Cy=l(le(),1),tC=l(E(),1),hc=(0,tC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,tC.jsx)(Cy.Path,{d:"M14 6.5L9 12L14 17.5"})})});var Ey,nC,oC,oV=p(()=>{"use strict";Ey=l(le(),1),nC=l(E(),1),oC=(0,nC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nC.jsx)(Ey.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Ty,rC,jf,rV=p(()=>{"use strict";Ty=l(le(),1),rC=l(E(),1),jf=(0,rC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,rC.jsx)(Ty.Path,{d:"M10 6.5L15 12L10 17.5"})})});var Py,iC,Gs,iV=p(()=>{"use strict";Py=l(le(),1),iC=l(E(),1),Gs=(0,iC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iC.jsx)(Py.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Iy,sC,aC,sV=p(()=>{"use strict";Iy=l(le(),1),sC=l(E(),1),aC=(0,sC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(Iy.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Ny,lC,cC,aV=p(()=>{"use strict";Ny=l(le(),1),lC=l(E(),1),cC=(0,lC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lC.jsx)(Ny.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var My,dC,Ay,lV=p(()=>{"use strict";My=l(le(),1),dC=l(E(),1),Ay=(0,dC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,dC.jsx)(My.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Qd,ep,pC,cV=p(()=>{"use strict";Qd=l(le(),1),ep=l(E(),1),pC=(0,ep.jsxs)(Qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ep.jsx)(Qd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,ep.jsx)(Qd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,ep.jsx)(Qd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Oy,uC,qs,dV=p(()=>{"use strict";Oy=l(le(),1),uC=l(E(),1),qs=(0,uC.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,uC.jsx)(Oy.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Ly,fC,mC,pV=p(()=>{"use strict";Ly=l(le(),1),fC=l(E(),1),mC=(0,fC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fC.jsx)(Ly.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var zf,Uf,Ys,uV=p(()=>{"use strict";zf=l(le(),1),Uf=l(E(),1),Ys=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Uf.jsx)(zf.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var ho,bo,gC,fV=p(()=>{"use strict";ho=l(le(),1),bo=l(E(),1),gC=(0,bo.jsxs)(ho.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bo.jsx)(ho.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,bo.jsx)(ho.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,bo.jsx)(ho.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var Dy,hC,bC,mV=p(()=>{"use strict";Dy=l(le(),1),hC=l(E(),1),bC=(0,hC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(Dy.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var By,xC,Vy,gV=p(()=>{"use strict";By=l(le(),1),xC=l(E(),1),Vy=(0,xC.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xC.jsx)(By.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Hy,yC,wC,hV=p(()=>{"use strict";Hy=l(le(),1),yC=l(E(),1),wC=(0,yC.jsx)(Hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(Hy.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Fy,vC,Qi,bV=p(()=>{"use strict";Fy=l(le(),1),vC=l(E(),1),Qi=(0,vC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vC.jsx)(Fy.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Wf,$f,jy,xV=p(()=>{"use strict";Wf=l(le(),1),$f=l(E(),1),jy=(0,$f.jsxs)(Wf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$f.jsx)(Wf.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,$f.jsx)(Wf.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Gf,qf,SC,yV=p(()=>{"use strict";Gf=l(le(),1),qf=l(E(),1),SC=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,qf.jsx)(Gf.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Yf,Kf,_C,wV=p(()=>{"use strict";Yf=l(le(),1),Kf=l(E(),1),_C=(0,Kf.jsxs)(Yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kf.jsx)(Yf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Kf.jsx)(Yf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var zy,kC,RC,vV=p(()=>{"use strict";zy=l(le(),1),kC=l(E(),1),RC=(0,kC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kC.jsx)(zy.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var Uy,CC,Ks,SV=p(()=>{"use strict";Uy=l(le(),1),CC=l(E(),1),Ks=(0,CC.jsx)(Uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,CC.jsx)(Uy.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Wy,EC,tp,_V=p(()=>{"use strict";Wy=l(le(),1),EC=l(E(),1),tp=(0,EC.jsx)(Wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,EC.jsx)(Wy.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Xf,Zf,TC,kV=p(()=>{"use strict";Xf=l(le(),1),Zf=l(E(),1),TC=(0,Zf.jsxs)(Xf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zf.jsx)(Xf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Zf.jsx)(Xf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Jf,Qf,em,RV=p(()=>{"use strict";Jf=l(le(),1),Qf=l(E(),1),em=(0,Qf.jsxs)(Jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qf.jsx)(Jf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Qf.jsx)(Jf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var $y,PC,es,CV=p(()=>{"use strict";$y=l(le(),1),PC=l(E(),1),es=(0,PC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PC.jsx)($y.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Gy,IC,Xs,EV=p(()=>{"use strict";Gy=l(le(),1),IC=l(E(),1),Xs=(0,IC.jsx)(Gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IC.jsx)(Gy.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var qy,NC,MC,TV=p(()=>{"use strict";qy=l(le(),1),NC=l(E(),1),MC=(0,NC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)(qy.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Yy,AC,OC,PV=p(()=>{"use strict";Yy=l(le(),1),AC=l(E(),1),OC=(0,AC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AC.jsx)(Yy.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Ky,LC,DC,IV=p(()=>{"use strict";Ky=l(le(),1),LC=l(E(),1),DC=(0,LC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)(Ky.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Xy,BC,VC,NV=p(()=>{"use strict";Xy=l(le(),1),BC=l(E(),1),VC=(0,BC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BC.jsx)(Xy.Path,{d:"M5 12H19"})})});var Zy,HC,tm,MV=p(()=>{"use strict";Zy=l(le(),1),HC=l(E(),1),tm=(0,HC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Zy.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Jy,FC,Qy,AV=p(()=>{"use strict";Jy=l(le(),1),FC=l(E(),1),Qy=(0,FC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FC.jsx)(Jy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var ew,jC,zC,OV=p(()=>{"use strict";ew=l(le(),1),jC=l(E(),1),zC=(0,jC.jsx)(ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(ew.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var nm,om,tw,LV=p(()=>{"use strict";nm=l(le(),1),om=l(E(),1),tw=(0,om.jsxs)(nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,om.jsx)(nm.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,om.jsx)(nm.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var nw,UC,WC,DV=p(()=>{"use strict";nw=l(le(),1),UC=l(E(),1),WC=(0,UC.jsx)(nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(nw.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var ow,$C,GC,BV=p(()=>{"use strict";ow=l(le(),1),$C=l(E(),1),GC=(0,$C.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$C.jsx)(ow.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Zs,Js,qC,VV=p(()=>{"use strict";Zs=l(le(),1),Js=l(E(),1),qC=(0,Js.jsxs)(Zs.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Js.jsx)(Zs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,Js.jsx)(Zs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,Js.jsx)(Zs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,Js.jsx)(Zs.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,Js.jsx)(Zs.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,Js.jsx)(Zs.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var rw,YC,iw,HV=p(()=>{"use strict";rw=l(le(),1),YC=l(E(),1),iw=(0,YC.jsx)(rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YC.jsx)(rw.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var rm,im,sw,FV=p(()=>{"use strict";rm=l(le(),1),im=l(E(),1),sw=(0,im.jsxs)(rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,im.jsx)(rm.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,im.jsx)(rm.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var aw,KC,il,jV=p(()=>{"use strict";aw=l(le(),1),KC=l(E(),1),il=(0,KC.jsx)(aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(aw.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var sm,am,lm,zV=p(()=>{"use strict";sm=l(le(),1),am=l(E(),1),lm=(0,am.jsxs)(sm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,am.jsx)(sm.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,am.jsx)(sm.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var cm,dm,lw,UV=p(()=>{"use strict";cm=l(le(),1),dm=l(E(),1),lw=(0,dm.jsxs)(cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dm.jsx)(cm.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,dm.jsx)(cm.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var pm,um,np,WV=p(()=>{"use strict";pm=l(le(),1),um=l(E(),1),np=(0,um.jsxs)(pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,um.jsx)(pm.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,um.jsx)(pm.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var cw,XC,sl,$V=p(()=>{"use strict";cw=l(le(),1),XC=l(E(),1),sl=(0,XC.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(cw.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var dw,ZC,JC,GV=p(()=>{"use strict";dw=l(le(),1),ZC=l(E(),1),JC=(0,ZC.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZC.jsx)(dw.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var pw,QC,op,qV=p(()=>{"use strict";pw=l(le(),1),QC=l(E(),1),op=(0,QC.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QC.jsx)(pw.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var uw,e5,rp,YV=p(()=>{"use strict";uw=l(le(),1),e5=l(E(),1),rp=(0,e5.jsx)(uw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e5.jsx)(uw.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var fm,mm,t5,KV=p(()=>{"use strict";fm=l(le(),1),mm=l(E(),1),t5=(0,mm.jsxs)(fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mm.jsx)(fm.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,mm.jsx)(fm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var fw,n5,bc,XV=p(()=>{"use strict";fw=l(le(),1),n5=l(E(),1),bc=(0,n5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n5.jsx)(fw.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var mw,o5,gw,ZV=p(()=>{"use strict";mw=l(le(),1),o5=l(E(),1),gw=(0,o5.jsx)(mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(mw.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var hw,r5,ip,JV=p(()=>{"use strict";hw=l(le(),1),r5=l(E(),1),ip=(0,r5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(hw.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var bw,i5,xw,QV=p(()=>{"use strict";bw=l(le(),1),i5=l(E(),1),xw=(0,i5.jsx)(bw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i5.jsx)(bw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var yw,s5,a5,eH=p(()=>{"use strict";yw=l(le(),1),s5=l(E(),1),a5=(0,s5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(yw.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var ww,l5,xc,tH=p(()=>{"use strict";ww=l(le(),1),l5=l(E(),1),xc=(0,l5.jsx)(ww.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l5.jsx)(ww.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var sp,gm,c5,nH=p(()=>{"use strict";sp=l(le(),1),gm=l(E(),1),c5=(0,gm.jsxs)(sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gm.jsx)(sp.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,gm.jsx)(sp.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var vw,d5,cr,oH=p(()=>{"use strict";vw=l(le(),1),d5=l(E(),1),cr=(0,d5.jsx)(vw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d5.jsx)(vw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Sw,p5,u5,rH=p(()=>{"use strict";Sw=l(le(),1),p5=l(E(),1),u5=(0,p5.jsx)(Sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p5.jsx)(Sw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var _w,f5,ap,iH=p(()=>{"use strict";_w=l(le(),1),f5=l(E(),1),ap=(0,f5.jsx)(_w.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f5.jsx)(_w.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var kw,m5,g5,sH=p(()=>{"use strict";kw=l(le(),1),m5=l(E(),1),g5=(0,m5.jsx)(kw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m5.jsx)(kw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var Rw,h5,lp,aH=p(()=>{"use strict";Rw=l(le(),1),h5=l(E(),1),lp=(0,h5.jsx)(Rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h5.jsx)(Rw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var Cw,b5,x5,lH=p(()=>{"use strict";Cw=l(le(),1),b5=l(E(),1),x5=(0,b5.jsx)(Cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b5.jsx)(Cw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var Ew,y5,yc,cH=p(()=>{"use strict";Ew=l(le(),1),y5=l(E(),1),yc=(0,y5.jsx)(Ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y5.jsx)(Ew.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var hm,bm,cp,dH=p(()=>{"use strict";hm=l(le(),1),bm=l(E(),1),cp=(0,bm.jsxs)(hm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bm.jsx)(hm.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,bm.jsx)(hm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var xm,ym,Tw,pH=p(()=>{"use strict";xm=l(le(),1),ym=l(E(),1),Tw=(0,ym.jsxs)(xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ym.jsx)(xm.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,ym.jsx)(xm.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var Pw,w5,wm,uH=p(()=>{"use strict";Pw=l(le(),1),w5=l(E(),1),wm=(0,w5.jsx)(Pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w5.jsx)(Pw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var vm,Sm,v5,fH=p(()=>{"use strict";vm=l(le(),1),Sm=l(E(),1),v5=(0,Sm.jsxs)(vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Sm.jsx)(vm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,Sm.jsx)(vm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var _m,km,Iw,mH=p(()=>{"use strict";_m=l(le(),1),km=l(E(),1),Iw=(0,km.jsxs)(_m.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,km.jsx)(_m.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,km.jsx)(_m.Path,{d:"M15 15L11.75 12.25V8"})]})});var Nw,S5,al,gH=p(()=>{"use strict";Nw=l(le(),1),S5=l(E(),1),al=(0,S5.jsx)(Nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S5.jsx)(Nw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var Mw,_5,wc,hH=p(()=>{"use strict";Mw=l(le(),1),_5=l(E(),1),wc=(0,_5.jsx)(Mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_5.jsx)(Mw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var Rm,Cm,k5,bH=p(()=>{"use strict";Rm=l(le(),1),Cm=l(E(),1),k5=(0,Cm.jsxs)(Rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cm.jsx)(Rm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Cm.jsx)(Rm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var Aw,R5,C5,xH=p(()=>{"use strict";Aw=l(le(),1),R5=l(E(),1),C5=(0,R5.jsx)(Aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,R5.jsx)(Aw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var Ow,E5,T5,yH=p(()=>{"use strict";Ow=l(le(),1),E5=l(E(),1),T5=(0,E5.jsx)(Ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E5.jsx)(Ow.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var dp,pp,up,wH=p(()=>{"use strict";dp=l(le(),1),pp=l(E(),1),up=(0,pp.jsxs)(dp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pp.jsx)(dp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,pp.jsx)(dp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,pp.jsx)(dp.Path,{d:"M5 19.25H12"})]})});var Lw,P5,Em,vH=p(()=>{"use strict";Lw=l(le(),1),P5=l(E(),1),Em=(0,P5.jsx)(Lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,P5.jsx)(Lw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var SH=p(()=>{"use strict";LB();DB();BB();VB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eV();tV();nV();oV();rV();iV();sV();aV();lV();cV();dV();pV();uV();fV();mV();gV();hV();bV();xV();yV();wV();vV();SV();_V();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();BV();VV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eH();tH();nH();oH();rH();iH();sH();aH();lH();cH();dH();pH();uH();fH();mH();gH();hH();bH();xH();yH();wH();vH()});var Ge=p(()=>{"use strict";OB();SH()});function N5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dae(document)),e.__wpStyleRuntime}function cae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${I5}]`))if(n.getAttribute(I5)===t)return!0;return!1}function _H(e,t,n){if(!e.head)return;let o=N5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(cae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(I5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function dae(e){let t=N5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_H(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function pae(e,t){let n=N5();n.styles.set(e,t);for(let o of n.documents.keys())_H(o,e,t)}var I5,kH,RH=p(()=>{"use strict";I5="data-wp-hash";typeof process>"u",pae("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");kH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var CH,vc,EH=p(()=>{"use strict";Xi();CH=l(Ne(),1);RH();vc=(0,CH.forwardRef)(function({render:t,...n},o){return eo({render:t,ref:o,props:Rt({className:kH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var Tm=p(()=>{"use strict";EH()});function TH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Pm.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Pm,Bw,Dw,PH,IH,NH=p(()=>{"use strict";Pm=l(Ne(),1),Bw=l(Pe(),1);Tm();Dw=l(E(),1);PH=(0,Pm.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Dw.jsx)(vc,{id:t,"aria-hidden":"true",render:(0,Dw.jsx)("span",{ref:o}),children:(0,Bw.sprintf)((0,Bw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),IH=(0,Pm.forwardRef)(function({className:t,shortcut:n},o){return(0,Dw.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function MH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=dr.Children.toArray(e),s=(0,dr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,dr.isValidElement)(d)&&d.type===n);if(uae&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function M5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,dr.useId)(),s=(0,dr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=MH(e,t),u=d?c??i:void 0,f=a.map((w,y)=>w??`${s}-${y}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:x,descriptionValidationToken:b}=t;return{contentChildren:dr.Children.map(e,w=>{if(!(0,dr.isValidElement)(w))return w;if(w.type===h)return w.props.id===u?w:(0,dr.cloneElement)(w,{id:u});if(w.type!==x)return w;let y=f[g++];return!b&&w.props.id===y?w:(0,dr.cloneElement)(w,{id:y,...b&&{validationToken:b}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:u)}}}var dr,uae,AH=p(()=>{"use strict";dr=l(Ne(),1),uae=!1});var OH=p(()=>{"use strict";AH()});function O5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&mae(document)),e.__wpStyleRuntime}function fae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${A5}]`))if(n.getAttribute(A5)===t)return!0;return!1}function LH(e,t,n){if(!e.head)return;let o=O5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(fae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(A5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function mae(e){let t=O5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)LH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function gae(e,t){let n=O5();n.styles.set(e,t);for(let o of n.documents.keys())LH(o,e,t)}var A5,L5,DH=p(()=>{"use strict";A5="data-wp-hash";typeof process>"u",gae("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');L5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var BH,Qs,VH=p(()=>{"use strict";Xi();Ae();BH=l(Ne(),1);DH();Di();Qs=(0,BH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return eo({render:n,defaultTagName:"span",ref:i,props:Rt(r,{className:Z(L5.text,yn.heading,yn.p,L5[t],o)})})})});var fp=p(()=>{"use strict";VH()});function mp(e,t,n){return(0,HH.cloneElement)(e??t,{children:n})}var HH,D5=p(()=>{"use strict";HH=l(Ne(),1)});function V5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bae(document)),e.__wpStyleRuntime}function hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${B5}]`))if(n.getAttribute(B5)===t)return!0;return!1}function FH(e,t,n){if(!e.head)return;let o=V5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(B5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function bae(e){let t=V5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)FH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function xae(e,t){let n=V5();n.styles.set(e,t);for(let o of n.documents.keys())FH(o,e,t)}var B5,Et,ts=p(()=>{"use strict";B5="data-wp-hash";typeof process>"u",xae("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Et={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function jH(e="anchor"){switch(e){case"available":return Et["is-width-available"];case"content":return Et["is-width-content"];case"lg":return Et["is-width-lg"];case"md":return Et["is-width-md"];case"sm":return Et["is-width-sm"];case"anchor":return Et["is-width-anchor"];default:return!1}}var zH=p(()=>{"use strict";ts()});function F5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wae(document)),e.__wpStyleRuntime}function yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${H5}]`))if(n.getAttribute(H5)===t)return!0;return!1}function UH(e,t,n){if(!e.head)return;let o=F5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(H5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wae(e){let t=F5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)UH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vae(e,t){let n=F5();n.styles.set(e,t);for(let o of n.documents.keys())UH(o,e,t)}var H5,j5,WH=p(()=>{"use strict";H5="data-wp-hash";typeof process>"u",vae("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");j5={slot:"_9e7887c25dedb459__slot"}});function Sae(){return typeof document>"u"?null:document}function _ae(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function z5(e){return e.setAttribute("aria-hidden","false"),e}function kae(e){let t=e.createElement("div");return t.setAttribute($H,""),j5.slot&&t.classList.add(j5.slot),e.body.appendChild(t),t}function Vw(){if(typeof window>"u"||!_ae()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Sae();if(!e||!e.body)return;if(ns&&ns.ownerDocument===e&&ns.isConnected)return z5(ns);let t=e.querySelector(`[${$H}]`);return t instanceof HTMLDivElement?(ns=z5(t),ns):(ns?.isConnected&&ns.remove(),ns=z5(kae(e)),ns)}var $H,ns,U5=p(()=>{"use strict";WH();$H="data-wp-compat-overlay-slot";ns=null});var GH,qH=p(()=>{"use strict";GH={align:"start",sideOffset:8,collisionPadding:12}});function Hw({children:e}){return(0,KH.jsx)(vx,{direction:(0,YH.isRTL)()?"rtl":"ltr",children:e})}var YH,KH,W5=p(()=>{"use strict";Sx();YH=l(Pe(),1),KH=l(E(),1)});function XH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,gp.useRef)(null),i=e??r,[s,a]=(0,gp.useState)(t??!1),d=o??s;return(0,gp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,u){n?.(c,u),u.isCanceled||a(c)}}}var gp,ZH=p(()=>{"use strict";gp=l(Ne(),1)});var JH,QH,eF,tF=p(()=>{"use strict";fi();JH=l(Ne(),1);U5();QH=l(E(),1),eF=(0,JH.forwardRef)(function({container:t,...n},o){return(0,QH.jsx)(Jt.Portal,{container:t===void 0?Vw():t,...n,ref:o})})});function G5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Cae(document)),e.__wpStyleRuntime}function Rae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$5}]`))if(n.getAttribute($5)===t)return!0;return!1}function nF(e,t,n){if(!e.head)return;let o=G5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Rae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Cae(e){let t=G5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)nF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Eae(e,t){let n=G5();n.styles.set(e,t);for(let o of n.documents.keys())nF(o,e,t)}var $5,Fw,q5=p(()=>{"use strict";$5="data-wp-hash";typeof process>"u",Eae("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Fw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var oF,rF,iF,sF=p(()=>{"use strict";Ae();fi();oF=l(Ne(),1);Os();q5();rF=l(E(),1),iF=(0,oF.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,rF.jsx)(Jt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:Z(Yn["box-sizing"],Fw.positioner,n)})})});var aF,jw,Y5,lF=p(()=>{"use strict";Ae();fi();aF=l(Ne(),1);tF();sF();D5();q5();jw=l(E(),1),Y5=(0,aF.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,jw.jsx)(Jt.Popup,{ref:s,className:Z(Fw.popup,r),...i,children:o}),d=mp(n,(0,jw.jsx)(iF,{}),a);return mp(t,(0,jw.jsx)(eF,{}),d)})});var cF,dF,K5,pF=p(()=>{"use strict";fi();cF=l(Ne(),1),dF=l(E(),1),K5=(0,cF.forwardRef)(function(t,n){return(0,dF.jsx)(Jt.Trigger,{ref:n,...t})})});function Z5(e){return(0,X5.jsx)(Hw,{children:(0,X5.jsx)(Jt.Root,{...e})})}var X5,uF=p(()=>{"use strict";fi();W5();X5=l(E(),1)});var fF=p(()=>{"use strict";lF();pF();uF()});function Q5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Iae(document)),e.__wpStyleRuntime}function Pae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${J5}]`))if(n.getAttribute(J5)===t)return!0;return!1}function mF(e,t,n){if(!e.head)return;let o=Q5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(J5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Iae(e){let t=Q5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)mF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nae(e,t){let n=Q5();n.styles.set(e,t);for(let o of n.documents.keys())mF(o,e,t)}var J5,Sc,gF=p(()=>{"use strict";J5="data-wp-hash";typeof process>"u",Nae("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');Sc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var hF,bF,_c,Im,xF=p(()=>{"use strict";Xi();Ae();hF=l(Ne(),1),bF=l(Pe(),1);Os();Mf();gF();Di();_c=l(E(),1),Im=(0,hF.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let u=r||/^_blank$/i.test(i??"");return eo({render:s,defaultTagName:"a",ref:c,props:Rt(d,{className:Z(yn.a,Yn["box-sizing"],tl["outset-ring--focus-except-active"],n!=="unstyled"&&Sc.link,n!=="unstyled"&&u&&Sc["link-with-icon"],n!=="unstyled"&&Sc[`is-${o}`],n==="unstyled"&&Sc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,_c.jsxs)(_c.Fragment,{children:[u&&n!=="unstyled"?(0,_c.jsx)("span",{className:Sc["link-contents"],children:t}):t,u&&(0,_c.jsx)("span",{className:Sc["link-icon"],role:"img","aria-label":(0,bF.__)("(opens in a new tab)")})]})})})})});var eE=p(()=>{"use strict";xF()});function nE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Aae(document)),e.__wpStyleRuntime}function Mae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${tE}]`))if(n.getAttribute(tE)===t)return!0;return!1}function yF(e,t,n){if(!e.head)return;let o=nE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Mae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(tE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Aae(e){let t=nE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Oae(e,t){let n=nE();n.styles.set(e,t);for(let o of n.documents.keys())yF(o,e,t)}var tE,wF,vF=p(()=>{"use strict";tE="data-wp-hash";typeof process>"u",Oae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");wF={stack:"_8e8e79c1a2eec43b__stack"}});var SF,Lae,Ur,_F=p(()=>{"use strict";Xi();SF=l(Ne(),1);vF();Lae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Ur=(0,SF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&Lae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return eo({render:s,ref:d,props:Rt(a,{style:c,className:wF.stack})})})});var zw=p(()=>{"use strict";_F()});function rE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bae(document)),e.__wpStyleRuntime}function Dae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oE}]`))if(n.getAttribute(oE)===t)return!0;return!1}function kF(e,t,n){if(!e.head)return;let o=rE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Dae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(oE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Bae(e){let t=rE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vae(e,t){let n=rE();n.styles.set(e,t);for(let o of n.documents.keys())kF(o,e,t)}var oE,iE,RF=p(()=>{"use strict";oE="data-wp-hash";typeof process>"u",Vae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");iE={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var CF,Wr,lt,EF=p(()=>{"use strict";Ae();CF=l(Ne(),1);kR();nl();fF();NH();RF();Wr=l(E(),1),lt=(0,CF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":u,"aria-keyshortcuts":f,...m},g){let h=Z(iE["icon-button"],n),{descriptionId:x,targetProps:b}=TH({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,Wr.jsxs)(Z5,{children:[(0,Wr.jsxs)(K5,{ref:g,...b,disabled:r&&!i,render:(0,Wr.jsx)(Oo,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Wr.jsx)(ft,{icon:s,size:24,className:iE.icon}),d&&x&&(0,Wr.jsx)(PH,{descriptionId:x,shortcut:d})]}),(0,Wr.jsxs)(Y5,{positioner:c,children:[t,d&&(0,Wr.jsxs)(Wr.Fragment,{children:[" ",(0,Wr.jsx)(IH,{shortcut:d})]})]})]})})});var sE=p(()=>{"use strict";EF()});function lE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fae(document)),e.__wpStyleRuntime}function Hae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${aE}]`))if(n.getAttribute(aE)===t)return!0;return!1}function TF(e,t,n){if(!e.head)return;let o=lE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(aE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fae(e){let t=lE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jae(e,t){let n=lE();n.styles.set(e,t);for(let o of n.documents.keys())TF(o,e,t)}var aE,PF,IF=p(()=>{"use strict";aE="data-wp-hash";typeof process>"u",jae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");PF={"button-link":"_536f317cc24e88ad__button-link"}});var NF,MF,AF,OF=p(()=>{"use strict";Ae();NF=l(Ne(),1);eE();oy();IF();MF=l(E(),1),AF=(0,NF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,MF.jsx)(Im,{ref:a,variant:"unstyled",className:Z(PF["button-link"],n!=="unstyled"&&Ao.button,Ao[`is-${t}`],Ao[`is-${n}`],Ao[`is-${o}`],r),...s,children:i})})});var LF,DF,cE,BF=p(()=>{"use strict";LF=l(Ne(),1);_R();DF=l(E(),1),cE=(0,LF.forwardRef)(function(t,n){return(0,DF.jsx)(Af,{ref:n,...t})})});var hHe,VF=p(()=>{"use strict";OF();BF();cE.displayName="ButtonLink.Icon";hHe=Object.assign(AF,{Icon:cE})});function pE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Uae(document)),e.__wpStyleRuntime}function zae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dE}]`))if(n.getAttribute(dE)===t)return!0;return!1}function HF(e,t,n){if(!e.head)return;let o=pE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(zae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Uae(e){let t=pE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)HF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Wae(e,t){let n=pE();n.styles.set(e,t);for(let o of n.documents.keys())HF(o,e,t)}var dE,hp,FF=p(()=>{"use strict";dE="data-wp-hash";typeof process>"u",Wae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');hp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var jF,kc,uE,zF=p(()=>{"use strict";Ae();jF=l(Ne(),1);Ge();FF();fp();nl();Di();kc=l(E(),1),uE=(0,jF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,kc.jsxs)(Qs,{ref:a,className:Z(hp.badge,hp[`is-${t}-intent`],n),...s,render:r?(0,kc.jsx)(r.popover.Trigger,{className:Z(hp["infotip-trigger"],yn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,kc.jsx)("span",{className:hp.label,children:o}),r&&(0,kc.jsx)(ft,{icon:em,size:16,"aria-hidden":"true",className:hp["infotip-icon"]})]});return r?(0,kc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var UF=p(()=>{"use strict";zF()});var WF=p(()=>{"use strict"});function mE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gae(document)),e.__wpStyleRuntime}function $ae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${fE}]`))if(n.getAttribute(fE)===t)return!0;return!1}function $F(e,t,n){if(!e.head)return;let o=mE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($ae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(fE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Gae(e){let t=mE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)$F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qae(e,t){let n=mE();n.styles.set(e,t);for(let o of n.documents.keys())$F(o,e,t)}var fE,gE,GF=p(()=>{"use strict";fE="data-wp-hash";typeof process>"u",qae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");gE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function bE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kae(document)),e.__wpStyleRuntime}function Yae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${hE}]`))if(n.getAttribute(hE)===t)return!0;return!1}function qF(e,t,n){if(!e.head)return;let o=bE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Yae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(hE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Kae(e){let t=bE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)qF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Xae(e,t){let n=bE();n.styles.set(e,t);for(let o of n.documents.keys())qF(o,e,t)}var hE,os,xE=p(()=>{"use strict";hE="data-wp-hash";typeof process>"u",Xae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');os={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Nm,Mm,YF,KF=p(()=>{"use strict";Ae();Nm=l(Ne(),1);Di();Os();xE();Mm=l(E(),1),YF=(0,Nm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Mm.jsxs)("div",{ref:c,className:Z(yn.div,Yn["box-sizing"],os["input-layout"],os[`is-size-${r}`],o&&os["is-disabled"],i&&os["is-borderless"],t),...d,children:[Nm.Children.count(s)>0&&(0,Mm.jsx)("div",{className:os["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Nm.Children.count(a)>0&&(0,Mm.jsx)("div",{className:os["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var XF,ZF,yE,JF=p(()=>{"use strict";Ae();XF=l(Ne(),1);xE();ZF=l(E(),1),yE=(0,XF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,ZF.jsx)("div",{ref:r,className:Z(os["input-layout-slot"],os[`is-padding-${t}`],n),...o})});yE.displayName="InputLayout.Slot"});var mi,bp=p(()=>{"use strict";KF();JF();mi=Object.assign(YF,{Slot:yE})});function QF(e){return e==null?"":String(e)}function ej(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,xp.useRef)(null),[c,u]=(0,xp.useState)(()=>QF(o));(0,xp.useEffect)(()=>{let g=d.current;if(!a||!g)return;u(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>u(g.value))},{ownerDocument:x}=g;return x.addEventListener("reset",h),()=>x.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&u(g),i?.(g,h)},m=a?c:QF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var xp,tj=p(()=>{"use strict";xp=l(Ne(),1)});var nj,oj,wE,ll,rj=p(()=>{"use strict";Mx();Ae();nj=l(ar(),1),oj=l(Ne(),1);Di();Mf();GF();bp();tj();wE=l(E(),1),ll=(0,oj.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:u,...f}=ej({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,nj.useMergeRefs)([c,u]);return(0,wE.jsx)(mi,{className:Z(gE.layout,tl["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,wE.jsx)(_f,{ref:m,className:Z(yn.input,gE.input),...f,...d})})})});var Uw=p(()=>{"use strict";rj()});function SE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Jae(document)),e.__wpStyleRuntime}function Zae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${vE}]`))if(n.getAttribute(vE)===t)return!0;return!1}function ij(e,t,n){if(!e.head)return;let o=SE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Zae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(vE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Jae(e){let t=SE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ij(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Qae(e,t){let n=SE();n.styles.set(e,t);for(let o of n.documents.keys())ij(o,e,t)}var vE,sj,aj=p(()=>{"use strict";vE="data-wp-hash";typeof process>"u",Qae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");sj={"search-icon":"c77daded24059704__search-icon"}});function kE(){return(0,_E.jsx)(mi.Slot,{padding:"minimal",children:(0,_E.jsx)(ft,{icon:xc,className:sj["search-icon"]})})}var _E,lj=p(()=>{"use strict";Ge();nl();bp();aj();_E=l(E(),1)});var cj=p(()=>{"use strict";lj()});function CE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tle(document)),e.__wpStyleRuntime}function ele(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${RE}]`))if(n.getAttribute(RE)===t)return!0;return!1}function dj(e,t,n){if(!e.head)return;let o=CE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ele(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(RE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function tle(e){let t=CE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)dj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function nle(e,t){let n=CE();n.styles.set(e,t);for(let o of n.documents.keys())dj(o,e,t)}var RE,Rc,pj=p(()=>{"use strict";RE="data-wp-hash";typeof process>"u",nle("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Rc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var uj,EE,ole,fj,mj=p(()=>{"use strict";Ae();Vr();uj=l(Ne(),1);Os();zw();EE=l(E(),1),ole=e=>(0,EE.jsx)(Ur,{...e,direction:"column",gap:"sm"}),fj=(0,uj.forwardRef)(function({className:t,render:n=ole,...o},r){return(0,EE.jsx)(Zt.Root,{ref:r,className:Z(Yn["box-sizing"],t),render:n,...o})})});var gj,hj,bj,xj=p(()=>{"use strict";Vr();gj=l(Ne(),1),hj=l(E(),1),bj=(0,gj.forwardRef)(function(t,n){return(0,hj.jsx)(Zt.Item,{ref:n,...t})})});function PE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ile(document)),e.__wpStyleRuntime}function rle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${TE}]`))if(n.getAttribute(TE)===t)return!0;return!1}function yj(e,t,n){if(!e.head)return;let o=PE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(TE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ile(e){let t=PE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sle(e,t){let n=PE();n.styles.set(e,t);for(let o of n.documents.keys())yj(o,e,t)}var TE,rs,Am=p(()=>{"use strict";TE="data-wp-hash";typeof process>"u",sle("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');rs={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var wj,IE,vj,Sj=p(()=>{"use strict";Ae();Vr();wj=l(Ne(),1);Am();Tm();IE=l(E(),1),vj=(0,wj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,IE.jsx)(Zt.Label,{ref:i,className:Z(rs.label,o&&rs[`is-${o}`],t),...r});return n?(0,IE.jsx)(vc,{render:s}):s})});var _j,kj,Rj,Cj=p(()=>{"use strict";Ae();Vr();_j=l(Ne(),1);Di();Am();kj=l(E(),1),Rj=(0,_j.forwardRef)(function({className:t,...n},o){return(0,kj.jsx)(Zt.Description,{ref:o,className:Z(yn.p,rs.description,t),...n})})});var Ej,Tj,cl,Pj,Ij=p(()=>{"use strict";Ae();Vr();Ej=l(Ne(),1),Tj=l(Pe(),1);Am();Tm();cl=l(E(),1),Pj=(0,Ej.forwardRef)(function({className:t,...n},o){return(0,cl.jsxs)(cl.Fragment,{children:[(0,cl.jsx)(vc,{render:(0,cl.jsx)(Zt.Description,{}),children:(0,Tj.__)("More details follow the field.")}),(0,cl.jsx)("div",{ref:o,className:Z(rs.description,t),...n})]})})});var Nj,Mj,Aj,Oj=p(()=>{"use strict";Vr();Nj=l(Ne(),1),Mj=l(E(),1),Aj=(0,Nj.forwardRef)(function(t,n){return(0,Mj.jsx)(Zt.Control,{ref:n,...t})})});var Lj,NE,Dj=p(()=>{"use strict";Xi();Ae();Lj=l(Ne(),1);Am();NE=(0,Lj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return eo({defaultTagName:"span",render:n,ref:i,props:Rt(r,{className:Z(rs.label,o&&rs[`is-${o}`],t)})})});NE.displayName="Field.VisualLabel"});var Qt={};$t(Qt,{Control:()=>Aj,Description:()=>Rj,Details:()=>Pj,Item:()=>bj,Label:()=>vj,Root:()=>fj,VisualLabel:()=>NE});var Bj=p(()=>{"use strict";mj();xj();Sj();Cj();Ij();Oj();Dj()});var Vj,Hj,Om,ME=p(()=>{"use strict";Qn();Ae();Vj=l(Ne(),1);ts();Hj=l(E(),1),Om=(0,Vj.forwardRef)(function({className:t,children:n,...o},r){return(0,Hj.jsx)(it.Group,{className:Z(Et.group,t),ref:r,...o,children:n})})});var Fj,AE,Lm,OE=p(()=>{"use strict";Qn();Ae();Fj=l(Ne(),1);fp();ts();AE=l(E(),1),Lm=(0,Fj.forwardRef)(function({className:t,children:n,...o},r){return(0,AE.jsx)(Qs,{variant:"heading-sm",className:Z(Et["group-label"],t),render:(0,AE.jsx)(it.GroupLabel,{ref:r,...o}),children:n})})});var jj,zj,Uj,Cc,Ww=p(()=>{"use strict";Ae();jj=l(Ne(),1);fp();ts();zj=l(E(),1),Uj=Symbol(),Cc=(0,jj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,zj.jsx)(Qs,{ref:n,variant:"body-sm",className:Z(Et["item-description"],o),...i})})});var Wj,LE,Ec,$w=p(()=>{"use strict";Qn();Ae();Wj=l(Ne(),1);fp();ts();LE=l(E(),1),Ec=(0,Wj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,LE.jsx)(Qs,{ref:i,variant:"body-md",render:(0,LE.jsx)(it.ItemText,{render:o}),className:Z(Et["item-label"],n),...r,children:t})})});var $j,yp,ale,Gj,qj=p(()=>{"use strict";Qn();Ae();$j=l(Ne(),1);Ge();OH();Di();ts();Os();nl();Ww();$w();yp=l(E(),1),ale={Label:Ec,Description:Cc,descriptionValidationToken:Uj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Gj=(0,$j.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:u,itemAriaProps:f}=M5(r,ale,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,yp.jsxs)(it.Item,{className:Z(yn.div,Yn["box-sizing"],Et.item,o==="small"&&Et["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,yp.jsx)("span",{className:Et["item-icon"],children:(0,yp.jsx)(ft,{icon:Ff,className:Et["item-indicator-icon"],size:20})}),(0,yp.jsx)("div",{className:Et["item-text"],children:u})]})})});var Yj,Kj,Gw,DE=p(()=>{"use strict";Qn();Yj=l(Ne(),1);U5();Kj=l(E(),1),Gw=(0,Yj.forwardRef)(function({container:t,...n},o){return(0,Kj.jsx)(it.Portal,{container:t===void 0?Vw():t,...n,ref:o})})});function VE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cle(document)),e.__wpStyleRuntime}function lle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${BE}]`))if(n.getAttribute(BE)===t)return!0;return!1}function Xj(e,t,n){if(!e.head)return;let o=VE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(lle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cle(e){let t=VE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Xj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dle(e,t){let n=VE();n.styles.set(e,t);for(let o of n.documents.keys())Xj(o,e,t)}var BE,qw,HE=p(()=>{"use strict";BE="data-wp-hash";typeof process>"u",dle("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");qw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Zj,Jj,Yw,FE=p(()=>{"use strict";Ae();Qn();Zj=l(Ne(),1);Os();ts();HE();qH();Jj=l(E(),1),Yw=(0,Zj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Jj.jsx)(it.Positioner,{...GH,...o,alignItemWithTrigger:n,ref:r,className:Z(Yn["box-sizing"],qw.positioner,n&&Et["is-align-item-with-trigger"],t)})})});var Qj,Dm,ez,tz=p(()=>{"use strict";Qn();Ae();Qj=l(Ne(),1);DE();FE();D5();ts();zH();HE();Dm=l(E(),1),ez=(0,Qj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Dm.jsx)(it.Popup,{ref:a,className:Z(Et.popup,jH(r),t),...s,children:(0,Dm.jsx)(it.List,{className:Z(Et["list-chrome"],Et["list-scroller"],qw.list),children:i})}),c=mp(o,(0,Dm.jsx)(Yw,{}),d);return mp(n,(0,Dm.jsx)(Gw,{}),c)})});function nz(e){let t=XH(e);return(0,jE.jsx)(Hw,{children:(0,jE.jsx)(it.Root,{...e,...t})})}var jE,oz=p(()=>{"use strict";Qn();W5();ZH();jE=l(E(),1)});var rz,iz,Kw,zE=p(()=>{"use strict";Qn();Ae();rz=l(Ne(),1);ts();iz=l(E(),1),Kw=(0,rz.forwardRef)(function({className:t,orientation:n,...o},r){return(0,iz.jsx)(it.Separator,{ref:r,className:Z(Et.separator,t),...o})})});var sz,az,wp,lz,cz=p(()=>{"use strict";Qn();Ae();sz=l(Ne(),1);Ge();az=l(Pe(),1);Mf();pj();bp();nl();wp=l(E(),1),lz=(0,sz.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,az.__)("Select"),...s},a){return(0,wp.jsx)(mi,{className:Z(tl["outset-ring--focus-within-except-active"],Rc["trigger-wrapper"],o==="minimal"&&Rc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,wp.jsxs)(it.Trigger,{...s,className:Z(Rc.trigger,o==="minimal"&&Rc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,wp.jsx)(it.Value,{placeholder:i,className:Rc["trigger-value"],children:r}),(0,wp.jsx)(ft,{className:Rc["trigger-caret"],icon:lr,size:18})]})})})});var gi={};$t(gi,{Group:()=>Om,GroupLabel:()=>Lm,Item:()=>Gj,ItemDescription:()=>Cc,ItemLabel:()=>Ec,Popup:()=>ez,Portal:()=>Gw,Positioner:()=>Yw,Root:()=>nz,Separator:()=>Kw,Trigger:()=>lz});var dz=p(()=>{"use strict";ME();OE();qj();Ww();$w();tz();DE();FE();oz();zE();cz()});function WE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ule(document)),e.__wpStyleRuntime}function ple(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${UE}]`))if(n.getAttribute(UE)===t)return!0;return!1}function pz(e,t,n){if(!e.head)return;let o=WE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ple(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(UE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ule(e){let t=WE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)pz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function fle(e,t){let n=WE();n.styles.set(e,t);for(let o of n.documents.keys())pz(o,e,t)}var UE,$E,uz=p(()=>{"use strict";UE="data-wp-hash";typeof process>"u",fle("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");$E={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function mle(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Zw,vp,Xw,Bm,Vm,fz=p(()=>{"use strict";Ae();Zw=l(ar(),1),vp=l(Ne(),1),Xw=l(Pe(),1);Ge();sE();Uw();bp();cj();uz();Bm=l(E(),1);Vm=(0,vp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Xw.__)("Search"),autoComplete:r="off",...i},s){let a=(0,vp.useRef)(null),d=(0,Zw.useMergeRefs)([a,s]),[c,u]=(0,vp.useState)(!1);(0,Zw.useIsomorphicLayoutEffect)(()=>{u(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),mle(m))};return(0,Bm.jsx)(ll,{ref:d,type:"search",className:Z($E["search-input"],t),"aria-label":n??(c?void 0:(0,Xw.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Bm.jsx)(kE,{}),suffix:(0,Bm.jsx)(mi.Slot,{padding:"minimal",className:$E["clear-slot"],children:(0,Bm.jsx)(lt,{icon:Gs,label:(0,Xw.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var mz=p(()=>{"use strict";fz()});function qE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hle(document)),e.__wpStyleRuntime}function gle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${GE}]`))if(n.getAttribute(GE)===t)return!0;return!1}function gz(e,t,n){if(!e.head)return;let o=qE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(GE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hle(e){let t=qE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)gz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ble(e,t){let n=qE();n.styles.set(e,t);for(let o of n.documents.keys())gz(o,e,t)}var GE,dl,hz=p(()=>{"use strict";GE="data-wp-hash";typeof process>"u",ble("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');dl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var bz,Tc,ea,xle,yle,Jw,xz=p(()=>{"use strict";oR();Ae();bz=l(Ne(),1),Tc=l(le(),1);Os();hz();ea=l(E(),1),xle=(0,ea.jsx)(Tc.SVG,{className:Z(dl.label,dl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ea.jsx)(Tc.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),yle=(0,ea.jsx)(Tc.SVG,{className:Z(dl.label,dl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ea.jsx)(Tc.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Jw=(0,bz.forwardRef)(function({className:t,...n},o){return(0,ea.jsxs)(Tf.Root,{ref:o,className:Z(Yn["box-sizing"],dl.root,t),...n,children:[(0,ea.jsxs)("span",{className:dl.labels,children:[xle,yle]}),(0,ea.jsx)(Tf.Thumb,{className:dl.thumb})]})})});var yz=p(()=>{"use strict";xz()});function KE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vle(document)),e.__wpStyleRuntime}function wle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${YE}]`))if(n.getAttribute(YE)===t)return!0;return!1}function wz(e,t,n){if(!e.head)return;let o=KE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(wle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(YE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function vle(e){let t=KE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)wz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Sle(e,t){let n=KE();n.styles.set(e,t);for(let o of n.documents.keys())wz(o,e,t)}var YE,XE,vz=p(()=>{"use strict";YE="data-wp-hash";typeof process>"u",Sle("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");XE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var JE,ZE,_le,Qw,Sz=p(()=>{"use strict";Xi();Ae();JE=l(Ne(),1);vz();Uw();Di();ZE=l(E(),1),_le=(0,JE.forwardRef)(function({render:t,...n},o){return eo({render:t,defaultTagName:"textarea",ref:o,props:n})}),Qw=(0,JE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,ZE.jsx)(ll,{ref:u,className:Z(XE.wrapper,t),style:a,render:(0,ZE.jsx)(_le,{className:Z(yn.textarea,XE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var _z=p(()=>{"use strict";Sz()});var pl=p(()=>{"use strict";Bj();Uw();bp();dz();mz();yz();_z()});var kz=p(()=>{"use strict"});function e2(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rle(document)),e.__wpStyleRuntime}function kle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${QE}]`))if(n.getAttribute(QE)===t)return!0;return!1}function Rz(e,t,n){if(!e.head)return;let o=e2(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(QE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rle(e){let t=e2();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Rz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cle(e,t){let n=e2();n.styles.set(e,t);for(let o of n.documents.keys())Rz(o,e,t)}var QE,Cz,Ez=p(()=>{"use strict";QE="data-wp-hash";typeof process>"u",Cle("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");Cz={root:"df5861c8fb684609__root"}});var Tz,Pc,Hm,Pz=p(()=>{"use strict";Ae();Tz=l(Ne(),1);pl();Ez();Pc=l(E(),1),Hm=(0,Tz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Pc.jsxs)(Qt.Root,{className:Z(Cz.root,t),children:[(0,Pc.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Pc.jsx)(ll,{ref:a,...s}),o&&(0,Pc.jsx)(Qt.Description,{children:o}),r&&(0,Pc.jsx)(Qt.Details,{children:r})]})})});var Iz=p(()=>{"use strict";Pz()});var Nz=p(()=>{"use strict"});var Mz,Az,Fm,t2=p(()=>{"use strict";Mz=l(Ne(),1);pl();Az=l(E(),1),Fm=(0,Mz.forwardRef)(function(t,n){return(0,Az.jsx)(gi.Item,{ref:n,...t})})});var Oz,Lz,jm,n2=p(()=>{"use strict";Oz=l(Ne(),1);pl();Lz=l(E(),1),jm=(0,Oz.forwardRef)(function(t,n){return(0,Lz.jsx)(gi.Trigger,{ref:n,...t})})});var Dz,$r,Ele,Bz,Vz=p(()=>{"use strict";Xi();Dz=l(Ne(),1);pl();t2();n2();$r=l(E(),1),Ele=(0,$r.jsx)(jm,{}),Bz=(0,Dz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:u="default",trigger:f,...m},g){let h=eo({render:f??Ele,ref:g,props:{placeholder:d,size:u}});return(0,$r.jsxs)(Qt.Root,{className:t,children:[(0,$r.jsx)(Qt.Label,{hideFromVision:a,children:r}),(0,$r.jsxs)(gi.Root,{items:o,...m,children:[h,(0,$r.jsx)(gi.Popup,{width:c,children:n!==void 0?n:o?.map(x=>(0,$r.jsxs)(Fm,{value:x,label:x.label,disabled:x.disabled,children:[(0,$r.jsx)(gi.ItemLabel,{children:x.label}),x.description?(0,$r.jsx)(gi.ItemDescription,{children:x.description}):null]},x.value??"null"))})]}),i&&(0,$r.jsx)(Qt.Description,{children:i}),s&&(0,$r.jsx)(Qt.Details,{children:s})]})})});var Hz,Fz=p(()=>{"use strict";Vz();ME();OE();Ww();$w();zE();t2();n2();jm.displayName="SelectControl.Trigger";Om.displayName="SelectControl.Group";Lm.displayName="SelectControl.GroupLabel";Fm.displayName="SelectControl.Item";Ec.displayName="SelectControl.ItemLabel";Cc.displayName="SelectControl.ItemDescription";Hz=Object.assign(Bz,{Trigger:jm,Group:Om,GroupLabel:Lm,Item:Fm,ItemLabel:Ec,ItemDescription:Cc,Separator:Kw})});function r2(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ple(document)),e.__wpStyleRuntime}function Tle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${o2}]`))if(n.getAttribute(o2)===t)return!0;return!1}function jz(e,t,n){if(!e.head)return;let o=r2(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Tle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o2,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ple(e){let t=r2();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)jz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ile(e,t){let n=r2();n.styles.set(e,t);for(let o of n.documents.keys())jz(o,e,t)}var o2,zm,zz=p(()=>{"use strict";o2="data-wp-hash";typeof process>"u",Ile("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");zm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var ev,Gr,Nle,Mle,i2,Uz=p(()=>{"use strict";Ae();ev=l(Ne(),1);pl();zw();zz();Gr=l(E(),1),Nle=(0,Gr.jsx)(Ur,{gap:"sm",align:"start"}),Mle=({isStack:e,...t})=>e?(0,Gr.jsx)(Ur,{direction:"column",gap:"xs",...t}):(0,Gr.jsx)(ev.Fragment,{...t}),i2=(0,ev.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,Gr.jsxs)(Qt.Root,{name:s,className:Z(zm.root,i),render:Nle,children:[(0,Gr.jsx)("div",{className:zm["switch-wrapper"],children:(0,Gr.jsx)(Jw,{ref:d,className:zm.switch,...a})}),(0,Gr.jsxs)(Mle,{isStack:c,children:[(0,Gr.jsx)(Qt.Label,{variant:"plain",hideFromVision:r,className:zm.label,children:t}),n&&(0,Gr.jsx)(Qt.Description,{children:n}),o&&(0,Gr.jsx)(Qt.Details,{children:o})]})]})})});var Wz=p(()=>{"use strict";Uz()});var $z,Ic,s2,Gz=p(()=>{"use strict";$z=l(Ne(),1);pl();Ic=l(E(),1),s2=(0,$z.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Ic.jsxs)(Qt.Root,{className:t,children:[(0,Ic.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Ic.jsx)(Qw,{ref:a,...s}),o&&(0,Ic.jsx)(Qt.Description,{children:o}),r&&(0,Ic.jsx)(Qt.Details,{children:r})]})})});var qz=p(()=>{"use strict";Gz()});var Yz=p(()=>{"use strict"});var Kz=p(()=>{"use strict"});var Xz=p(()=>{"use strict";Yz();Kz()});var Zz=p(()=>{"use strict";pl();kz();Iz();Nz();Fz();Wz();qz();Xz()});var Jz=p(()=>{"use strict"});var ln=p(()=>{"use strict";UF();kR();VF();WF();Zz();nl();sE();eE();Jz();xR();zw();fp();Tm()});var nt=wt((sWe,Qz)=>{"use strict";Qz.exports=window.wp.components});var tv=wt((aWe,eU)=>{"use strict";eU.exports=window.wp.commands});var xo=wt((lWe,tU)=>{"use strict";tU.exports=window.wp.notices});var a2=wt((cWe,nU)=>{"use strict";nU.exports=window.wp.plugins});var oU,rU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3e28689c5a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3e28689c5a"),e.appendChild(document.createTextNode(`@layer wp-ui-components {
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
`)),document.head.appendChild(e)}oU={action:"co_nkW-action"}});var iU,aU,sU,ot,nv=p(()=>{"use strict";dx();Ae();iU=l(H(),1);rU();aU=l(E(),1),sU=oU.action,ot=(0,iU.forwardRef)(function({variant:t="default",size:n="default",className:o,type:r="button",...i},s){return(0,aU.jsx)(xf,{...i,ref:s,type:r,className:Z(sU,o),"data-variant":t,"data-size":n})})});var lU,Sp,ov=p(()=>{"use strict";lU=l(H(),1),Sp=(0,lU.createContext)({})});function dU({title:e,...t}){let n=(0,cU.useMemo)(()=>({title:e}),[e]);return(0,l2.jsx)(Jn.Root,{...t,children:(0,l2.jsx)(Sp.Provider,{value:n,children:t.children})})}var cU,l2,pU=p(()=>{"use strict";Za();cU=l(H(),1);ov();l2=l(E(),1)});var uU,mU,fU,gU=p(()=>{"use strict";uU=l(H(),1);Za();mU=l(E(),1),fU=(0,uU.forwardRef)(function(t,n){return(0,mU.jsx)(Jn.Trigger,{ref:n,...t})})});var is,Um=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d8fff8529e']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d8fff8529e"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}is={backdrop:"_17dHRq-backdrop",footer:"_17dHRq-footer",header:"_17dHRq-header",heading:"_17dHRq-heading","is-large":"_17dHRq-is-large","is-medium":"_17dHRq-is-medium","is-small":"_17dHRq-is-small",popup:"_17dHRq-popup"}});var rv,Wm,hU,bU=p(()=>{"use strict";rv=l(H(),1);Ae();Za();Um();ov();Wm=l(E(),1),hU=(0,rv.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,rv.useContext)(Sp);return(0,Wm.jsxs)(Jn.Portal,{children:[(0,Wm.jsx)(Jn.Backdrop,{className:is.backdrop}),(0,Wm.jsx)(Jn.Popup,{ref:i,className:Z(is.popup,t,n&&is[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var xU,wU,yU,vU=p(()=>{"use strict";xU=l(H(),1);Ae();Um();wU=l(E(),1),yU=(0,xU.forwardRef)(function({className:t,...n},o){return(0,wU.jsx)("div",{ref:o,className:Z(is.header,t),...n})})});var iv,_U,SU,kU=p(()=>{"use strict";iv=l(H(),1);Za();Um();ov();_U=l(E(),1),SU=(0,iv.forwardRef)(function(t,n){let{title:o}=(0,iv.useContext)(Sp);return(0,_U.jsx)(Jn.Title,{ref:n,className:is.heading,...t,children:o})})});var RU,CU,sv,EU,TU=p(()=>{"use strict";RU=l(H(),1);Za();Ge();CU=l(Pe(),1);nv();sv=l(E(),1),EU=(0,RU.forwardRef)(function({label:t,icon:n,...o},r){return(0,sv.jsx)(Jn.Close,{ref:r,render:(0,sv.jsx)(ot,{variant:"ghost",size:"icon","aria-label":t??(0,CU.__)("Close","spacepress-admin"),...o,children:(0,sv.jsx)(RR,{icon:n??aC,size:20})})})})});var PU,c2,IU,NU=p(()=>{"use strict";PU=l(H(),1);Za();nv();c2=l(E(),1),IU=(0,PU.forwardRef)(function(t,n){return(0,c2.jsx)(Jn.Close,{ref:n,render:(0,c2.jsx)(ot,{...t})})})});var MU,OU,AU,LU=p(()=>{"use strict";MU=l(H(),1);Ae();Um();OU=l(E(),1),AU=(0,MU.forwardRef)(function({className:t,children:n,...o},r){return(0,OU.jsx)("div",{ref:r,className:Z(is.footer,t),...o,children:n})})});var yo={};$t(yo,{Action:()=>IU,CloseIcon:()=>EU,Footer:()=>AU,Header:()=>yU,Heading:()=>SU,Popup:()=>hU,Root:()=>dU,Trigger:()=>fU});var DU=p(()=>{"use strict";pU();gU();bU();vU();kU();TU();NU();LU()});var BU=p(()=>{"use strict"});var ss,_p=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}ss={"box-sizing":"kgxacW-box-sizing"}});var av,d2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}av={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var VU=p(()=>{"use strict"});var ta,p2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ta={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var HU,FU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}HU={input:"d-Zr1W-input"}});var na,u2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}na={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function zU(){return(0,lv.useContext)(jU)}function f2({type:e,children:t}){return t==null?null:(0,UU.jsx)(jU.Provider,{value:e,children:t})}var lv,UU,jU,m2=p(()=>{"use strict";lv=l(H(),1),UU=l(E(),1),jU=(0,lv.createContext)(null)});var WU,$m,$U,GU=p(()=>{"use strict";Ae();WU=l(H(),1);_p();u2();m2();$m=l(E(),1),$U=(0,WU.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,$m.jsxs)("div",{ref:c,className:Z(ss["box-sizing"],na["input-layout"],na[`is-size-${r}`],o&&na["is-disabled"],i&&na["is-borderless"],t),...d,children:[(0,$m.jsx)(f2,{type:"prefix",children:s}),n,(0,$m.jsx)(f2,{type:"suffix",children:a})]})})});var qU,YU,g2,KU=p(()=>{"use strict";Ae();qU=l(H(),1);u2();m2();YU=l(E(),1),g2=(0,qU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=zU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,YU.jsx)("div",{ref:i,className:Z(na["input-layout-slot"],na[`is-${a}`],n!=="default"&&na[`is-padding-${n}`],o),...r})});g2.displayName="InputLayout.Slot"});var cv,dv=p(()=>{"use strict";GU();KU();cv=Object.assign($U,{Slot:g2})});var XU,h2,b2,ZU=p(()=>{"use strict";Mx();Ae();XU=l(H(),1);d2();FU();dv();h2=l(E(),1),b2=(0,XU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,h2.jsx)(cv,{className:Z(av["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,h2.jsx)(_f,{ref:a,className:HU.input,...s})})})});var x2=p(()=>{"use strict";ZU()});var JU,QU=p(()=>{"use strict";JU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var ul,eW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}ul={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var tW=p(()=>{"use strict"});var pv,nW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}pv={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var oW,Lle,wo,rW=p(()=>{"use strict";oW=l(H(),1);Xi();Ae();nW();Lle=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,wo=(0,oW.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=Z(pv.stack,pv[`is-direction-${t}`],pv[`is-${i}`]),u={"--wp-ui-stack-gap":Lle(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return eo({render:s,ref:d,props:Rt({style:u,className:c},a)})})});var y2=p(()=>{"use strict";rW()});var iW,w2,Dle,sW,aW=p(()=>{"use strict";Ae();Vr();iW=l(H(),1);_p();y2();w2=l(E(),1),Dle=e=>(0,w2.jsx)(wo,{...e,direction:"column",gap:2}),sW=(0,iW.forwardRef)(function({className:t,render:n=Dle,...o},r){return(0,w2.jsx)(Zt.Root,{ref:r,className:Z(ss["box-sizing"],t),render:n,...o})})});var Gm,v2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Gm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var lW,dW,cW,pW=p(()=>{"use strict";Ae();Vr();lW=l(H(),1);v2();dW=l(E(),1),cW=(0,lW.forwardRef)(function({className:t,variant:n,...o},r){return(0,dW.jsx)(Zt.Label,{ref:r,className:Z(Gm.label,n&&Gm[`is-${n}`],t),...o})})});var uW,mW,fW,gW=p(()=>{"use strict";Ae();Vr();uW=l(H(),1);v2();mW=l(E(),1),fW=(0,uW.forwardRef)(function({className:t,...n},o){return(0,mW.jsx)(Zt.Description,{ref:o,className:Z(Gm.description,t),...n})})});var hW=p(()=>{"use strict"});var bW=p(()=>{"use strict"});var xW=p(()=>{"use strict"});var yW,wW,X$e,vW=p(()=>{"use strict";jk();yW=l(H(),1),wW=l(E(),1),X$e=(0,yW.forwardRef)(function(t,n){return(0,wW.jsx)(Fk,{ref:n,...t})})});var SW,qm,_W,kW=p(()=>{"use strict";Qn();Ae();SW=l(H(),1);Ge();ln();p2();_p();qm=l(E(),1),_W=(0,SW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,qm.jsxs)(it.Item,{className:Z(ss["box-sizing"],ta.item,ta["is-default"],ta[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,qm.jsx)(ft,{icon:Ff,className:Z(ta["item-indicator-icon"]),size:o==="small"?20:24}),(0,qm.jsx)(it.ItemText,{children:r})]})})});var RW,CW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}RW={positioner:"wLaC4W-positioner"}});var EW,TW,Nc,PW,IW=p(()=>{"use strict";Qn();Ae();EW=l(H(),1),TW=l(id(),1);p2();_p();CW();QU();Nc=l(E(),1),PW=(0,EW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Nc.jsx)(it.Portal,{children:(0,Nc.jsx)(it.Positioner,{...JU,alignItemWithTrigger:!1,style:o,className:Z(ss["box-sizing"],RW.positioner,t),children:(0,Nc.jsx)(TW.ThemeProvider,{children:(0,Nc.jsx)(it.Popup,{ref:i,className:ta.popup,...r,children:(0,Nc.jsx)(it.List,{className:ta.list,children:(0,Nc.jsx)("div",{className:ta["list-scrollable-container"],children:n})})})})})})})});function NW(e){return(0,MW.jsx)(it.Root,{...e})}var MW,AW=p(()=>{"use strict";Qn();MW=l(E(),1)});var OW,kp,LW,DW=p(()=>{"use strict";Qn();Ae();OW=l(H(),1);Ge();ln();d2();eW();dv();kp=l(E(),1),LW=(0,OW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,kp.jsx)(cv,{className:Z(av["outset-ring--focus-within-except-active"],ul["trigger-wrapper"],o==="minimal"&&ul["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,kp.jsxs)(it.Trigger,{...i,className:Z(ul.trigger,o==="minimal"&&ul["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,kp.jsx)(it.Value,{className:a=>Z(ul["trigger-value"],a.value===""&&ul["is-placeholder"]),children:r}),(0,kp.jsx)(ft,{className:ul["trigger-caret"],icon:lr,size:18})]})})})});var fl={};$t(fl,{Item:()=>_W,Popup:()=>PW,Root:()=>NW,Trigger:()=>LW});var BW=p(()=>{"use strict";kW();IW();AW();DW()});var S2,VW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}S2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var uv,_2,Hle,MGe,HW=p(()=>{"use strict";Ae();uv=l(H(),1);Xi();VW();x2();_2=l(E(),1),Hle=(e,t)=>function(o){return typeof e=="function"?e(Rt(o,t)):(0,uv.cloneElement)(e,Rt(o,t))},MGe=(0,uv.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,_2.jsx)(b2,{className:Z(S2.wrapper,t),style:a,render:Hle(i||(f=>(0,_2.jsx)("textarea",{...f})),{className:S2.textarea,ref:u,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var fv=p(()=>{"use strict";VU();tW();hW();bW();x2();dv();xW();vW();BW();HW()});var FW=p(()=>{"use strict"});function jW({className:e,label:t,description:n,children:o}){return(0,Ym.jsxs)(sW,{className:e,children:[(0,Ym.jsx)(cW,{children:t}),o,n&&(0,Ym.jsx)(fW,{children:n})]})}var Ym,zW=p(()=>{"use strict";aW();pW();gW();Ym=l(E(),1)});var UW=p(()=>{"use strict"});var WW=p(()=>{"use strict"});var mv,k2,$W,R2=p(()=>{"use strict";mv=l(H(),1),k2=(0,mv.createContext)(void 0),$W=()=>(0,mv.useContext)(k2)});var GW,qW,Km,C2=p(()=>{"use strict";GW=l(H(),1);fv();R2();qW=l(E(),1),Km=(0,GW.forwardRef)(function({size:t,...n},o){let r=$W(),i=t??r;return(0,qW.jsx)(fl.Item,{size:i,ref:o,...n})})});var YW,ml,KW,XW=p(()=>{"use strict";YW=l(H(),1);fv();zW();R2();C2();ml=l(E(),1),KW=(0,YW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,ml.jsx)(jW,{className:t,label:r,description:i,children:(0,ml.jsxs)(fl.Root,{items:o,inputRef:c,...d,children:[(0,ml.jsx)(fl.Trigger,{size:s,children:a}),(0,ml.jsx)(fl.Popup,{children:(0,ml.jsx)(k2.Provider,{value:s,children:n||o?.map(u=>(0,ml.jsx)(Km,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var iqe,ZW=p(()=>{"use strict";XW();C2();Km.displayName="SelectControl.Item";iqe=Object.assign(KW,{Item:Km})});var JW=p(()=>{"use strict"});var QW=p(()=>{"use strict";fv();FW();UW();WW();ZW();JW()});var e$=p(()=>{"use strict"});var E2,t$=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}E2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var n$,o$,Xm,r$,i$=p(()=>{"use strict";n$=l(H(),1);Ae();fi();o$=l(id(),1);_p();t$();Xm=l(E(),1),r$=(0,n$.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Xm.jsx)(Jt.Portal,{children:(0,Xm.jsx)(Jt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:Z(ss["box-sizing"],i,E2.positioner),children:(0,Xm.jsx)(o$.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Xm.jsx)(Jt.Popup,{ref:d,className:E2.popup,...a,children:r})})})})})});var s$,l$,a$,c$=p(()=>{"use strict";s$=l(H(),1);fi();l$=l(E(),1),a$=(0,s$.forwardRef)(function({children:t,...n},o){return(0,l$.jsx)(Jt.Trigger,{ref:o,...n,children:t})})});function d$(e){return(0,p$.jsx)(Jt.Root,{...e})}var p$,u$=p(()=>{"use strict";fi();p$=l(E(),1)});function f$({children:e,...t}){return(0,m$.jsx)(Jt.Provider,{...t,children:e})}var m$,g$=p(()=>{"use strict";fi();m$=l(E(),1)});var Mc={};$t(Mc,{Popup:()=>r$,Provider:()=>f$,Root:()=>d$,Trigger:()=>a$});var h$=p(()=>{"use strict";i$();c$();u$();g$()});var to=p(()=>{"use strict";nv();DU();BU();QW();y2();e$();h$()});function jle(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function zle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Ule(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Wle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function $le(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Gle(e=b$,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...b$,...t.context}}return e}function qle(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function Yle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Kle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var x$,b$,y$,w$=p(()=>{"use strict";x$=l(Te(),1);b$={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};y$=(0,x$.combineReducers)({routes:jle,menuItems:zle,metaMenuItems:Ule,dashboardWidgetTypes:Wle,dashboardDefaultLayout:$le,dashboardContext:Gle,nudges:qle,dashboardNotices:Yle,modals:Kle})});var T2={};$t(T2,{registerDashboardNotice:()=>sce,registerMenuItem:()=>Jle,registerModal:()=>dce,registerRoute:()=>Xle,registerSiteHubHelpMenuItem:()=>Qle,setDashboardContext:()=>rce,setDashboardDefaultLayout:()=>cce,setDashboardWidgetTypes:()=>oce,setNudges:()=>ice,unregisterDashboardNotice:()=>ace,unregisterMenuItem:()=>tce,unregisterModal:()=>pce,unregisterRoute:()=>Zle,unregisterSiteHubHelpMenuItem:()=>ece,updateDashboardNotice:()=>lce,updateMenuItem:()=>nce});function Xle(e){return{type:"REGISTER_ROUTE",route:e}}function Zle(e){return{type:"UNREGISTER_ROUTE",path:e}}function Jle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Qle(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function ece(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function tce(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function nce(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function oce(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function rce(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function ice(e){return{type:"SET_NUDGES",nudges:e}}function sce(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function ace(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function lce(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function cce(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function dce(e){return{type:"REGISTER_MODAL",modal:e}}function pce(e){return{type:"UNREGISTER_MODAL",id:e}}var v$=p(()=>{"use strict"});function S$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var _$=p(()=>{"use strict"});var P2={};$t(P2,{getCurrentNudge:()=>xce,getDashboardContext:()=>gce,getDashboardDefaultLayout:()=>hce,getDashboardNotices:()=>_ce,getDashboardWidgetTypes:()=>mce,getMenuItems:()=>fce,getMetaMenuItems:()=>vce,getModals:()=>kce,getNudgeByType:()=>yce,getNudges:()=>bce,getRoutes:()=>uce,getSettingsRoute:()=>Sce});function uce(e){return e.routes}function fce(e){return e.menuItems}function mce(e){return e.dashboardWidgetTypes}function gce(e){return e.dashboardContext}function hce(e){return e.dashboardDefaultLayout}function bce(e){return e.nudges}function xce(e){return e.nudges[0]??null}function yce(e,t){return e.nudges?.find(o=>o.type===t)??null}function Sce(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function _ce(e){return e.dashboardNotices}function kce(e){return e.modals}var k$,wce,vce,R$=p(()=>{"use strict";k$=l(Te(),1);_$();wce=[],vce=(0,k$.createSelector)((e,t)=>S$(e.metaMenuItems).find(({id:r})=>r===t)?.children??wce,e=>[e.metaMenuItems])});var gv,Rce,Cce,Oe,no=p(()=>{"use strict";gv=l(Te(),1);w$();v$();R$();Rce="spacepress-admin",Cce={reducer:y$,actions:T2,selectors:P2},Oe=(0,gv.createReduxStore)(Rce,Cce);(0,gv.register)(Oe)});var _v=wt((OYe,Y$)=>{"use strict";Y$.exports=window.wp.htmlEntities});var X$=wt((LYe,K$)=>{"use strict";K$.exports=window.wp.keycodes});function D2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(Z$);for(let o of Object.values(Z$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function B2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function J$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function ra(e,t,n=4.5){let o=J$(B2(e,t)),r=J$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function Q$(e){let t=D2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!ra(m,g)||!ra(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?D2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=B2(f[m],g);return!ra(f.fg,h)||!ra(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>ra(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&ra(o.fg,f)&&ra(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=D2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return ra(g,m)&&ra(g,B2(o[f+"-soft"],m))}),u=!c("destructive");u&&e("destructive-text","destructive-soft"),(!d||!c("warning")||u&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var Z$,eG=p(()=>{"use strict";Z$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as jce,setHostThemeColorSettings as zce}from"@spacepress-admin/admin-toolkit";function hi(){return bl}function Tp(e){return`${e.pathname}${e.search}${e.hash}`}function nG(e){return e==="light"||e==="dark"?e:void 0}function Wce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function oG(e,t){H2=e,zce(e?jce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;V2.delete(i)&&n.style.removeProperty(i)};for(let r of tG){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Wce(s)?(n.style.setProperty(i,s),V2.add(i)):o(r)}V2.size&&Q$((...r)=>{for(let i of r.length?r:tG)o(i)})}function F2(){let e=new URLSearchParams;return bl&&(e.set("embed","1"),H2&&e.set("theme",H2)),e}function iG(e){if(!bl)return e;let t=new URL(e,window.location.origin);for(let[n,o]of F2())t.searchParams.set(n,o);return Tp(t)}function j2(e){let t=new URL(e,window.location.origin);for(let n of Uce)t.searchParams.delete(n);return Tp(t)}function z2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function sG(e){bl&&(z2({type:rG?"spacepress:route":"spacepress:ready",route:e}),rG=!0)}function aG(e){bl&&z2({type:"spacepress:title",title:e})}function lG(e){bl&&z2({type:"spacepress:dirty",dirty:e})}function cG(e){bl=e.embed===!0,bl&&(document.documentElement.classList.add("is-embedded"),oG(nG(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=nG(o);i&&oG(i,r)}))}var Uce,tG,bl,H2,V2,rG,ia=p(()=>{"use strict";eG();Uce=["embed","theme"],tG=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],bl=!1,V2=new Set;rG=!1});function pG(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function $ce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function uG(e){let t=pG();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=$ce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}dG=t}function Oc(){return dG??pG()}var dG,Pp=p(()=>{"use strict"});function W2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function gG(e){try{return decodeURIComponent(e)}catch{return e}}function Yce(e,t){let n=W2(gG(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function Kce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Oc();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function hG(e){return Kce().some(t=>Yce(e,t))}function $2(e){return e&&typeof e=="object"?e:{}}function Qm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Gce||!t.startsWith("/")||t.startsWith("//")||fG.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(qce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return mG.test(n)||mG.test(o)||fG.test(o)||hG(W2(o))?null:t}function Xce(e){let t=new URLSearchParams(e),n=Qm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Qm(r.searchParams.get("return"))}catch{return null}return null}function Zce(){return Qm($2(window.history.state)[U2])}function kv(e,t=Ip){return t?{...$2(e),[U2]:t}:e}function Jce(e=Ip){if(e)try{let t=window.history.state;if($2(t)[U2]===e)return;window.history.replaceState(kv(t,e),"")}catch{}}function bG(e={}){if(hi()){Ip=null;return}let t=Qm(e.return_path)??Xce(window.location.search);if(t){Ip=t,Jce(t);return}Ip=Zce()}function xl(){return Ip}function G2(e,t){let n=e??"/",o=Qm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=W2(gG(i.pathname));return hG(s)?n:i.href}catch{return n}}function q2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Tp(t)):e}var U2,Gce,fG,qce,mG,Ip,eg=p(()=>{"use strict";ia();Pp();U2="spAdminReturnPath",Gce=1024,fG=/[\\\x00-\x20\x7f]/,qce=/%(?![0-9a-fA-F]{2})/,mG=/(?:^|\/)\.\.(?:\/|$)/,Ip=null});function Sde(e){return tT.add(e),()=>tT.delete(e)}function Ap(){return(0,BG.useSyncExternalStore)(Sde,()=>Sl)}function Bc(e){Sl&&window.parent.postMessage({type:"spacepress:navigate",action:e},Sl.origin)}function nT(e){Sl&&window.parent.postMessage({type:"spacepress:editor",active:e},Sl.origin)}function VG(e){if(!hi()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){Sl={origin:n.origin,compact:o.compact};for(let r of tT)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&Sl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),Sl=void 0}}var BG,Sl,tT,Nv=p(()=>{"use strict";BG=l(H(),1);ia();tT=new Set});function Lde(e){return pT.add(e),()=>pT.delete(e)}function $G(){return(0,WG.useSyncExternalStore)(Lde,()=>dT)}function fT(e){dT={...dT,...e};for(let t of pT)t()}function GG(...e){for(let t of e)Dp.add(t)}function YG(e,t){if(!Dp.has(e)||!Dp.has(t))return!1;for(let n of uT)n();return!0}function Bv(e){return uT.add(e),()=>{uT.delete(e)}}function KG(e){return Lv=e,()=>{Lv===e&&(Lv=void 0)}}function XG(){_l.clear(),Dp.clear(),xi.clear(),ng.clear(),fT({canvas:!1})}function JG(e,t){ng.get(e)?.edits!==t&&ng.delete(e)}function gT(e,t,n,o){let r=window.spReactBlocks?.[t]?.renderHtml;if(!r||!n||typeof n!="object"||Array.isArray(n))return;let i=e.createElement("template");try{i.innerHTML=r({...n},o)}catch{return}for(let s of i.content.querySelectorAll("script"))s.remove();if(i.content.childElementCount||i.content.textContent?.trim())return i.content}function QG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},u)=>{c?.disabled&&a[u].remove()});for(let c of i.querySelectorAll(Dde))c.remove();for(let c of Bde)for(let u of i.querySelectorAll("."+c))u.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let u=o(c.getAttribute("data-block")??""),f=c.querySelector(":scope > .sp-react-island-canvas"),m=c.getAttribute("data-type");if(f&&m&&!f.querySelector("sp-slot, [data-block]")){let b=gT(r,m,u,!1);b&&f.replaceChildren(b)}let g=typeof u?.url=="string"?u.url:void 0,h=g&&c.querySelector(".wp-block-button__link");if(!h)continue;let x=r.createElement("a");for(let{name:b,value:w}of Array.from(h.attributes))x.setAttribute(b,w);x.setAttribute("href",g),x.append(...Array.from(h.childNodes)),h.replaceWith(x)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let u of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(u);for(let c of i.querySelectorAll("*")){c.hasAttribute("data-sp-edit-record-title")&&c.removeAttribute("title");for(let{name:u}of Array.from(c.attributes))(u==="contenteditable"||u==="inert"||u==="data-studio-chosen"||u==="data-studio-noted"||u==="draggable"||u==="tabindex"||u==="role"&&c.getAttribute(u)==="textbox"||u==="data-sp-collection"||u==="data-sp-record"||u.startsWith("data-sp-edit")||u.startsWith("on"))&&c.removeAttribute(u)}i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),ng.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var WG,kt,dT,pT,Dp,uT,Dv,qG,Lv,mT,xi,_l,ng,ZG,Dde,Bde,Lo=p(()=>{"use strict";WG=l(H(),1),kt=(e,t)=>`${e}/${t}`,dT={canvas:!1},pT=new Set;Dp=new Set,uT=new Set;Dv=()=>Dp.size>1,qG=e=>Dp.has(e);mT=()=>Lv;xi=new Map,_l=new Map;ng=new Map,ZG=e=>ng.get(e)?.html;Dde="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",Bde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var Xr=wt((nXe,nq)=>{"use strict";nq.exports=window.wp.editor});var rq=wt((oXe,oq)=>{"use strict";oq.exports=window.wp.mediaUtils});var iq=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Wde,viewToQuery as $de}from"@spacepress-admin/admin-toolkit";function Gde(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Xde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,Vv.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,pr.useState)(e),u=(0,Hv.useRegistry)(),{record:f,hasResolved:m}=(0,jc.useEntityRecord)("root","postType",t),g=(0,Hv.useSelect)(A=>A(jc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,x]=(0,pr.useState)();(0,pr.useEffect)(()=>{if(m&&!h){let A=f?.default_view??sq;x({...A,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,pr.useMemo)(()=>h?$de(h,t):{},[t,h]),w=(0,pr.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:y,fields:_}=s({postType:t}),{records:v,totalItems:S,totalPages:R,hasResolved:P}=Yde("postType",t,w,{enabled:m&&!!h}),C=(0,pr.useMemo)(()=>[{id:"select",label:(0,Vv.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let A={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},M=await u.resolveSelect(jc.store).getEntityRecords("postType",t,A),N=r?M:M?.[0];N&&o(N)},supportsBulk:!!r}],[r,o,u,d,t,n]),I=(0,pr.useCallback)(A=>{m&&x(A)},[x,m]);return(0,kl.jsxs)(kl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,kl.jsx)(aq.DropZone,{onFilesDrop:A=>{let k=A,M=n?.media_type;if(M){let N=Array.isArray(M)?M:M.split(",");k=A.filter(L=>N.some(T=>L.type===T||L.type.startsWith(T.replace("*",""))))}k.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(N=>{Gde(N)&&N.default(u,k)}).catch(N=>{console.error("Error loading import handler:",N)})},label:(0,Vv.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,kl.jsx)(a,{data:v??[],fields:_,view:h??sq,actions:C,defaultLayouts:{pickerGrid:{}},onChangeView:I,isLoading:!m||!P||y,paginationInfo:{totalItems:S??0,totalPages:R??0},selection:d,onChangeSelection:c,getItemId:Kde,itemListLabel:i})]})}var pr,jc,Vv,aq,Hv,kl,qde,Yde,Kde,sq,Zde,lq,cq=p(()=>{"use strict";pr=l(H(),1),jc=l(vt(),1),Vv=l(Pe(),1),aq=l(nt(),1),Hv=l(Te(),1);iq();kl=l(E(),1);qde=Wde(jc.privateApis),Yde=qde.useEntityRecordsWithPermissions,Kde=e=>e.id.toString(),sq={type:"pickerGrid",page:1,search:""};Zde=(0,pr.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,kl.jsx)(Xde,{...o,usePostFields:e,DataViewsPicker:t})}}}),lq=Zde});var dq=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function xT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Fv.useState)(!1),a=(0,gq.useRegistry)(),d=(0,Fv.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,ds.jsxs)(ds.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,ds.jsx)(Bp.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,og.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,ds.jsx)(Bp.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let u=c.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,og.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(hq.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,ds.jsx)(Bp.Button,{icon:T5,onClick:c,children:(0,og.__)("Upload","spacepress-admin")})}),children:(0,ds.jsx)(uq.Suspense,{fallback:null,children:(0,ds.jsx)(lq,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(pq):pq(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,og.__)("Media list","spacepress-admin")})})})]})}var uq,fq,Bp,Fv,mq,og,gq,hq,ds,Jde,pq,jv=p(()=>{"use strict";uq=l(H(),1),fq=l(Na(),1),Bp=l(nt(),1),Fv=l(Ne(),1),mq=l(rq(),1),og=l(Pe(),1);Ge();gq=l(Te(),1),hq=l(xo(),1);cq();dq();ds=l(E(),1),Jde=e=>({...(0,mq.transformAttachment)(e),type:e.media_type}),pq=e=>Jde(e);(0,fq.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>xT,10)});import{useEntityValidity as Qde}from"@spacepress-admin/admin-toolkit";import{useParams as bq}from"@wordpress/route";function epe(){let e=bq({from:"/collections/$collection/$slug",shouldThrow:!1}),t=bq({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Vp.useSelect)(i=>{let s=i(rg.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,zc.jsx)(ps.Suspense,{fallback:null,children:(0,zc.jsx)(npe,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function tpe({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:u,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:x,object:b,map:w}=r,[y]=(0,ps.useState)(()=>new i),{setIsEntityValid:_}=Qde(),{lockPostSaving:v,unlockPostSaving:S,lockPostAutosaving:R,unlockPostAutosaving:P}=(0,Vp.useDispatch)(rg.store),C=x(()=>f(e),[e]),{base:I,edited:A,pending:k}=(0,Vp.useSelect)(D=>{let V=D(yT.store);return{base:V.getEntityRecord("postType",t,n),edited:V.getEditedEntityRecord("postType",t,n),pending:V.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:M}=(0,Vp.useDispatch)(yT.store),{record:N,values:L,omit:T}=(0,ps.useMemo)(()=>{let D=I&&A&&{...A,meta:{...w(b(I).meta??{}),...w(b(A).meta??{})}},V=C.kind==="ready"&&D?g(C.value,D):void 0;if(!o&&C.kind==="ready"&&V){let{role:U}=u(),W=m(C.value.columns,z=>c(z.create,U)),q=g(C.value,k??{});for(let[z,$]of Object.entries(W))V[z]==null&&!(z in q)&&(V[z]=$)}let B=C.kind==="ready"?[C.value.primaryKey,C.value.title??"",C.value.content??"",C.value.slug??"","status","publishedAt"]:[];return{record:D,values:V,omit:B}},[C,I,A,k,o,c,u,m,g,w,b]),O=a(C.kind==="ready"&&L?{fields:C.value.columns,values:L,objects:y,omit:T,editing:o}:void 0),F=O.valid;return(0,ps.useEffect)(()=>{let D=`spacepress-fields:${e}/${n}`;return _(F),F||(v(D),R(D)),()=>{S(D),P(D),_(!0)}},[F,e,n,_,v,S,R,P]),N?(0,zc.jsx)(rg.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:C.kind!=="ready"?(0,zc.jsx)(d,{state:C}):(0,zc.jsx)(s,{fields:C.value.columns,editing:o,values:L??{},objects:y,jsonDrafts:O,omit:T,onChange:(D,V)=>{let B=h(C.value,{[D]:V});M("postType",t,n,{...B,...B.meta?{meta:{...w(b(k??{}).meta??{}),...b(B.meta??{})}}:{}})}})}):null}var ps,xq,rg,Vp,yT,zc,npe,yq=p(()=>{"use strict";ps=l(H(),1),xq=l(a2(),1),rg=l(Xr(),1),Vp=l(Te(),1),yT=l(vt(),1),zc=l(E(),1);npe=(0,ps.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,zc.jsx)(tpe,{...n,collection:o,schemaMod:e})}}});(0,xq.registerPlugin)("spacepress-admin-content-fields",{render:epe})});import{unlock as ope}from"@spacepress-admin/admin-toolkit";var wq,vq=p(()=>{"use strict";wq=l(Na(),1);(0,wq.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=ope(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as _q}from"@spacepress-admin/admin-toolkit";function Eq({postId:e,current:t}){let n=(0,Hp.useSelect)(r=>{let i=r(zv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=_q((0,Hp.useDispatch)(zv.store));return(0,vo.jsx)(Do.DropdownMenu,{icon:cC,label:(0,Nn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,vo.jsx)(Do.MenuGroup,{label:(0,Nn.sprintf)((0,Nn.__)("Current build %s","spacepress-admin"),t),children:(0,vo.jsx)(Iq,{path:rpe(e),infoOf:Cq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function Tq(){return(0,Hp.useSelect)(t=>{let{getCurrentRevision:n}=_q(t(zv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,vo.jsx)(Do.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Nn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function Pq({id:e,name:t}){let{createInfoNotice:n}=(0,Hp.useDispatch)(Rq.store),o=i=>!Sq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(Sq(i))),n((0,Nn.sprintf)((0,Nn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,vo.jsx)(Do.DropdownMenu,{icon:HR,label:(0,Nn.sprintf)((0,Nn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,vo.jsx)(Do.MenuGroup,{label:(0,Nn.__)("Bring back text from","spacepress-admin"),children:(0,vo.jsx)(Iq,{path:ipe(e),isDisabled:o,infoOf:s=>s.textGone?(0,Nn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Nn.__)("Made for earlier code","spacepress-admin"):s.versionId?Cq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function Iq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,ig.useState)(null),[s,a]=(0,ig.useState)(!1);return(0,ig.useEffect)(()=>{let d=new AbortController;return(0,kq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,vo.jsx)(Do.MenuItem,{disabled:!0,children:(0,Nn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,vo.jsx)(vo.Fragment,{children:r.map(d=>(0,vo.jsx)(Do.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,vo.jsx)(Do.MenuItem,{disabled:!0,children:(0,Nn.__)("No saved revisions yet.","spacepress-admin")}):(0,vo.jsx)(Do.Spinner,{})}var ig,kq,Do,Hp,zv,Nn,Rq,vo,Cq,rpe,ipe,Sq,Uv=p(()=>{"use strict";ig=l(H(),1),kq=l(lo(),1),Do=l(nt(),1),Hp=l(Te(),1),zv=l(Xr(),1),Nn=l(Pe(),1);Ge();Rq=l(xo(),1),vo=l(E(),1),Cq=({versionId:e})=>e?(0,Nn.sprintf)((0,Nn.__)("Build %s","spacepress-admin"),e):(0,Nn.__)("Build unknown","spacepress-admin"),rpe=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",ipe=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",Sq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var aa=p(()=>{"use strict"});var ape,RXe,Rl=p(()=>{"use strict";aa();ape=new Map([["published","publish"],["scheduled","future"]]),RXe=new Map([...ape].map(([e,t])=>[t,e]))});var Aq,lpe,Cl=p(()=>{"use strict";Aq=l(E(),1),lpe=l(H(),1)});var Oq,Fp,IXe,Uc=p(()=>{"use strict";Oq=l(E(),1),Fp=l(H(),1);Rl();Cl();IXe=(0,Fp.createContext)(null)});function kn(e,t="default",n){return{...cpe[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var cpe,yi=p(()=>{"use strict";cpe={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var Lq,Dq,OXe,ST=p(()=>{"use strict";Lq=l(E(),1),Dq=l(H(),1);yi();OXe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var kT,la,WXe,RT=p(()=>{"use strict";kT=l(E(),1),la=l(H(),1);yi();Rl();aa();Uc();ST();Cl();WXe=(0,la.createContext)(null)});function Gv(e,t){return t?t.kind==="text"?us(e).trim()?[us(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>Gv(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>Gv(e[n],o)):[]:[]}function qv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>Gv(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function mpe({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},u=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,x=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":x||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:zr,label:`Move ${h} up`,disabled:m===0,onClick:()=>u(m,m-1)}),(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:Zi,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>u(m,m+1)}),(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:Ys,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:wc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ee.jsx)(ET,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(Oo,{...kn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Ee.jsx)(Oo.Icon,{icon:bc})," Add"]})]})}function CT(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function ET({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,u={label:c,onFocus:()=>i.onFocusField?.(e),hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(mpe,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ee.jsx)(ET,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ee.jsx)(i2,{onFocus:u.onFocus,label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=us(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(Hz,{...u,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:us(n),label:c,onSelect:f=>s(e,f)}),(0,Ee.jsx)(Hm,{...u,label:`${c} address`,value:us(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ee.jsx)(Hm,{...u,type:"number",value:us(n),onValueChange:f=>s(e,CT(f))});case"url":return(0,Ee.jsx)(Hm,{...u,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:us(n),onValueChange:f=>s(e,f)});default:return(0,Ee.jsx)(s2,{...u,rows:1,value:us(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function gpe({keys:e,label:t,values:n,onChange:o,activePath:r,onFocusField:i}){let s=(0,oo.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:s,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(mi,{role:"group","aria-labelledby":s,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((a,d)=>(0,Ee.jsx)("textarea",{rows:1,onFocus:()=>i?.(a),value:us(n[a]),"data-active":r===a||void 0,"aria-label":`${t}, part ${d+1} of ${e.length}`,onChange:c=>o(a,c.target.value),onKeyDown:c=>{c.key==="Enter"&&!c.nativeEvent.isComposing&&c.preventDefault()}},a))})})]})}function hpe({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)(gpe,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(ET,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function bpe(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function xpe({shared:e,actions:t,children:n}){let o=(0,oo.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(ft,{icon:Tw,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function Yv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onFocusField:a,onReveal:d,createItem:c,renderMedia:u,renderShared:f}){let m=(0,oo.useMemo)(()=>{let T=(t??[]).map(D=>D.map(V=>V.filter(B=>e[B])).filter(V=>V.length)).filter(D=>D.length),O=new Set(T.flat(2)),F=Object.keys(e).filter(D=>!O.has(D)).map(D=>[D]);return F.length?[...T,F]:T},[e,t]),[g,h]=(0,oo.useState)(null),[x,b]=(0,oo.useState)(""),[w,y]=(0,oo.useState)(null),_=(0,oo.useRef)(null),v=(0,oo.useRef)(null),S=m.length<2,R=S?0:g;(0,oo.useEffect)(()=>{i?.path===null&&h(null);let T=i?.path;if(!T)return;let O=m.findIndex(F=>F.flat().includes(fpe(T)));O>=0&&h(O)},[i,m]),(0,oo.useEffect)(()=>{let T=i&&_.current?.querySelector("[data-active]");T&&!T.contains(T.ownerDocument.activeElement)&&T.scrollIntoView?.({block:a?"center":"nearest"})},[i,R]),(0,oo.useEffect)(()=>{v.current&&(_.current?.querySelector(v.current)?.focus(),v.current=null)},[R]);let P=r?.map(T=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",T," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},T));if(!m.length)return P?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:P}):null;let C={onChange:s,onFocusField:a,createItem:c,renderMedia:u,activePath:i?.path??void 0},I=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function A(T){h(T),d?.(m[T].flat())}if(R===null||!m[R]){let T=x.trim().toLowerCase(),O=m.map((F,D)=>({index:D,shared:F.flat().every(V=>e[V]?.shared)&&F.flat().some(V=>!e[V].shared.alone),...qv(F,e,o,D)})).filter(F=>F.search.includes(T));return(0,Ee.jsxs)("div",{ref:_,className:"sp-ui-content",children:[P,I,m.length>8&&(0,Ee.jsx)(Vm,{"aria-label":"Search page content",placeholder:"Search",value:x,onValueChange:b}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(F=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":F.index,onClick:()=>{v.current="h2",A(F.index)},children:[(0,Ee.jsx)("span",{children:F.title}),F.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(ft,{icon:Tw,size:20})}),F.summary&&(0,Ee.jsx)("small",{children:F.summary})]})},F.index))}),!O.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let k=m[R],M=S&&a&&k.length>8,N=M&&w?k.filter(([T])=>w.keys.has(T)):k;function L(T){let O=T.trim().toLowerCase(),F=k.filter(D=>D.some(V=>[e[V]?.label??V,...Gv(o[V],e[V]),us(o[V])].some(B=>B.toLowerCase().includes(O))));y(T?{term:T,keys:new Set(F.map(([D])=>D))}:null),_.current?.scrollIntoView?.({block:"start"})}return(0,Ee.jsxs)("div",{ref:_,className:"sp-ui-content",children:[P,I,M&&(0,Ee.jsx)("div",{className:"sp-ui-content-search",children:(0,Ee.jsx)(Vm,{"aria-label":"Find a field",placeholder:"Find a field or text",value:w?.term??"",onValueChange:L})}),!N.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching fields."}),!S&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:hc,label:"All sections",onClick:()=>{v.current=`[data-section="${R}"]`,h(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:qv(N,e,o,R).title}),(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:zr,label:"Previous section",disabled:R===0,onClick:()=>A(R-1)}),(0,Ee.jsx)(lt,{...kn("ghost","compact"),icon:Zi,label:"Next section",disabled:R===m.length-1,onClick:()=>A(R+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:bpe(N,e).map(T=>{let O=T.lines.map(F=>(0,Ee.jsx)(hpe,{...C,keys:F,fields:e,values:o,required:n},F[0]));return T.shared?(0,Ee.jsx)(xpe,{shared:T.shared,actions:f?.(T.shared),children:O},T.lines[0][0]):O})},R)]})}var Ee,oo,fpe,us,Vq=p(()=>{"use strict";Ee=l(E(),1);ln();Ge();oo=l(H(),1);yi();fpe=e=>e.split(".")[0],us=e=>typeof e=="string"||typeof e=="number"?String(e):""});var TT,lg,Kv=p(()=>{"use strict";TT=l(E(),1),lg=l(H(),1);yi();Rl();aa();ST();RT();Uc();Cl()});var PT=p(()=>{"use strict";aa()});var IT,cg,vZe,jq=p(()=>{"use strict";IT=l(E(),1),cg=l(H(),1);yi();PT();Rl();aa();Uc();Cl();vZe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var NT,Tpe,MT=p(()=>{"use strict";NT=l(E(),1),Tpe=l(H(),1);Rl();aa();Kv();yi();PT();Uc();Cl()});var AT,Xv,zq=p(()=>{"use strict";AT=l(E(),1),Xv=l(H(),1);yi();Rl();aa();Kv();MT();Uc();Cl()});var Uq,Wq=p(()=>{"use strict";Uq=l(E(),1);yi();Cl()});var $q,Gq=p(()=>{"use strict";$q=l(E(),1);yi()});var OT=p(()=>{"use strict";aa();Rl();Uc();yi();RT();Vq();Kv();jq();zq();MT();Wq();Gq()});var tn=wt((dJe,qq)=>{"use strict";qq.exports=window.wp.blockEditor});var Zv,Ppe,LT,cn,Zr=p(()=>{"use strict";Zv=l(H(),1),Ppe={on:!1,available:!1,body:null,data:!1,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},LT=(0,Zv.createContext)(Ppe),cn=()=>(0,Zv.useContext)(LT)});function t1(e,t,n){if(!t.url)return t.alt||n.alt;if(ca(t.url)===ca(n.url))return t.alt;let o=Jq.get(ca(t.url));return t.alt&&t.alt===o?n.alt:(Jv(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Qq({at:e,url:t,alt:n,describe:o}){let r=(0,wi.useSyncExternalStore)(s=>(BT.add(s),()=>BT.delete(s)),()=>DT.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,xt.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,nn.__)("Description of the new picture","spacepress-admin"),children:[(0,xt.jsx)("p",{role:"status",children:n?(0,nn.sprintf)((0,nn.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,nn.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,xt.jsxs)("div",{children:[i&&(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>{Jv(e),o(i)},children:(0,nn.sprintf)((0,nn.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>{Jv(e),o("")},children:(0,nn.__)("Clear it","spacepress-admin")}),(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>Jv(e),children:n?(0,nn.__)("Keep it","spacepress-admin"):(0,nn.__)("Leave it empty","spacepress-admin")})]})]})}function Yq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Npe(e){let[t,n]=(0,wi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Yq(r.contentDocument,window.location.origin))),[o]=(0,wi.useState)(e);return(0,wi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Ipe).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Yq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function n1({value:e,of:t,choose:n,back:o}){let r=Npe(cn().links),[i,s]=(0,wi.useState)(!1),{createErrorNotice:a}=(0,e1.useDispatch)(Zq.store),{library:d,upload:c}=(0,e1.useSelect)(g=>({library:g(Kq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Xq.store).getSettings().mediaUpload}),[]);(0,wi.useEffect)(()=>{for(let g of d??[])Jq.set(ca(g.source_url),g.alt_text??"")},[d]);let u=(0,wi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(ca(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[ca(h.url),g.get(ca(h.url))??h]),...g]).values())},[r,d]),f=e&&ca(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,nn.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,xt.jsxs)("div",{className:"studio-pictures",children:[(0,xt.jsxs)("header",{children:[(0,xt.jsx)(ot,{variant:"ghost",type:"button",className:"studio-tool","aria-label":(0,nn.__)("Back","spacepress-admin"),onClick:o,children:(0,xt.jsx)(Qv.Icon,{icon:Ji,size:18})}),(0,xt.jsx)("h2",{children:(0,nn.__)("Pictures","spacepress-admin")}),c&&(0,xt.jsx)(Qv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,nn.__)("Uploading","spacepress-admin"):(0,nn.__)("Upload","spacepress-admin")})]}),t&&(0,xt.jsx)(Qq,{...t,url:e}),(0,xt.jsx)("ul",{children:u.map(({thumb:g,...h})=>(0,xt.jsx)("li",{children:(0,xt.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":ca(h.url)===f,onClick:()=>n(h),children:(0,xt.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!u.length&&d!==null&&(0,xt.jsx)("p",{className:"studio-hint",children:(0,nn.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function dg({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,xt.jsxs)(xt.Fragment,{children:[t&&(0,xt.jsx)("div",{className:"studio-picture",children:(0,xt.jsx)("img",{src:t,alt:""})}),(0,xt.jsxs)("div",{className:"studio-pair",children:[(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:o,children:t?(0,nn.__)("Replace","spacepress-admin"):(0,nn.__)("Choose picture","spacepress-admin")}),t&&r&&(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:r,children:(0,nn.__)("Remove","spacepress-admin")})]}),e&&i&&(0,xt.jsx)(Qq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,xt.jsxs)("label",{className:"studio-row",children:[(0,xt.jsx)("span",{children:(0,nn.__)("Describe","spacepress-admin")}),(0,xt.jsx)("input",{type:"text",value:n??"",placeholder:(0,nn.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var wi,Qv,Kq,e1,Xq,nn,Zq,xt,DT,BT,Jv,Jq,ca,Ipe,VT=p(()=>{"use strict";to();wi=l(H(),1),Qv=l(nt(),1),Kq=l(vt(),1),e1=l(Te(),1),Xq=l(tn(),1),nn=l(Pe(),1);Ge();Zq=l(xo(),1);Zr();xt=l(E(),1),DT=new Map,BT=new Set,Jv=(e,t)=>{t?DT.set(e,t):DT.delete(e);for(let n of BT)n()},Jq=new Map,ca=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Ipe=12});function jp({label:e,className:t,children:n}){return(0,Bo.jsx)("div",{role:"group","aria-label":e,className:Z("studio-pill",t),children:n})}function da({label:e,value:t,options:n,onChange:o,className:r}){return(0,Bo.jsx)("div",{role:"group","aria-label":e,className:Z("studio-segments",r),children:n.map(i=>(0,Bo.jsx)(ot,{variant:"ghost",type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var eY,o1,Bo,tY,nY,oY,bt,fs=p(()=>{"use strict";to();eY=l(H(),1);Ae();o1=l(nt(),1),Bo=l(E(),1),tY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),nY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),oY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),bt=(0,eY.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Bo.jsx)(o1.Tooltip,{text:n,delay:500,children:(0,Bo.jsxs)(ot,{variant:"ghost",size:"icon",ref:d,type:"button",...a,className:Z("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Bo.jsx)(o1.Icon,{icon:t,size:o}),s]})})})});function rY({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(u=>u.includes(r))?.filter(u=>e[u]?.kind==="text"&&/ alt$/i.test(e[u].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,c=Object.entries(d??{}).filter(([u,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(u)&&typeof o.get(t,[a,u].filter(Boolean).join("."))!="object");return c.length===1?[a,c[0][0]].filter(Boolean).join("."):null}function iY({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,So.__)("On","spacepress-admin"),a=(0,So.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),u=f=>o(t.kind==="boolean"?!!f:f);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:r}),(0,qe.jsx)("div",{children:d.length<=3?(0,qe.jsx)(da,{label:r,value:c,onChange:u,options:d.map(f=>({...f,content:f.label}))}):(0,qe.jsx)("select",{"aria-label":r,value:c,onChange:f=>u(f.target.value),children:d.map(f=>(0,qe.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,qe.jsxs)("label",{className:"studio-row is-tall",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,qe.jsxs)("label",{className:"studio-row",children:[(0,qe.jsx)("span",{children:r}),(0,qe.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?CT(s.target.value):s.target.value)})]})}function Mpe({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,qe.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,qe.jsxs)("header",{children:[(0,qe.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,qe.jsxs)("details",{children:[(0,qe.jsx)("summary",{children:n}),(0,qe.jsx)("ul",{children:o.map(r=>(0,qe.jsx)("li",{children:r},r))})]}):(0,qe.jsx)("p",{children:n})]})}function Ape({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(u=>/^\d+$/.test(u));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,c=u=>t.onChange(r,u);return(0,qe.jsxs)("div",{className:"studio-row",children:[(0,qe.jsx)("span",{"aria-hidden":"true",children:(0,So.sprintf)((0,So.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,qe.jsxs)("div",{role:"group","aria-label":(0,So.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,qe.jsx)(bt,{icon:zr,label:(0,So.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(s.move(a,i,-1))}),(0,qe.jsx)(bt,{icon:Zi,label:(0,So.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>c(s.move(a,i,1))}),(0,qe.jsx)(bt,{icon:Ys,label:(0,So.__)("Duplicate item","spacepress-admin"),onClick:()=>c(s.add(a,structuredClone(a[i]),i))}),(0,qe.jsx)(bt,{icon:wc,label:(0,So.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>c(s.remove(a,i))})]})]})}function lY(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{data:d,setField:c,whole:u,setWhole:f}=cn(),m=(0,aY.useRegistry)(),g=u==="all"?null:o,[h,x]=(0,pa.useState)(null),[b,w]=(0,pa.useState)(!1),y=(0,pa.useRef)(o);(0,pa.useEffect)(()=>{y.current!==o&&(x(null),w(!1),f(null)),y.current=o},[o,f]);let _=g?.path??null,v=_?n.field(r,_):void 0,S=v&&v.kind!=="list"&&v.kind!=="object"?v:void 0,R=S&&u!=="section"?S.label??null:null,P=(e.sections?.length??0)>1?e.sections.findIndex(D=>D.flat().includes(_?.split(".")[0]??"")):-1,C=P<0?void 0:qv(e.sections[P],r,i,P).title;(0,pa.useEffect)(()=>(c(R===null?null:{label:R,section:C}),()=>c(null)),[c,R,C]),(0,pa.useEffect)(()=>{if(!_||!t)return;let D=CSS.escape(_),V=m.select(sY.store).getSelectedBlockClientId();if(!V)return;let B=`[data-block="${CSS.escape(V)}"]`,U=()=>{let q=t.querySelectorAll(`${B} :is([data-sp-edit-media="${D}"], [data-sp-edit="${D}"], [data-sp-edit-url="${D}"])`),z=q.length===1?q[0]:null;z&&!z.hasAttribute("data-studio-chosen")&&z.setAttribute("data-studio-chosen","")};U();let W=new MutationObserver(U);return W.observe(t,{childList:!0,subtree:!0}),()=>{W.disconnect();for(let q of t.querySelectorAll("[data-studio-chosen]"))q.removeAttribute("data-studio-chosen")}},[_,t,m]);let I=D=>window.location.search+D,A=D=>String(n.get(i,D)??""),k=h&&rY(e,h.path);if(h)return(0,qe.jsx)(n1,{value:A(h.path)||h.value,back:()=>x(null),of:k?{at:I(h.path),alt:A(k),describe:D=>s(k,D)}:void 0,choose:({url:D,alt:V})=>{let B=k&&t1(I(h.path),{url:A(h.path),alt:A(k)},{url:D,alt:V});if(!k||B===A(k))return h.choose(D);let U=h.path.split(".").slice(0,-1).join("."),W=q=>q.split(".").at(-1);if(U)return s(U,{...n.get(i,U),[W(h.path)]:D,[W(k)]:B});m.batch(()=>{s(h.path,D),s(k,B)})}});let M=(D,V,B)=>x({path:B,choose:V,value:D}),N=(0,qe.jsx)(Yv,{...a,onFocusField:d?a.onFocusField:void 0,onReveal:d?void 0:a.onReveal,active:g,fields:r,values:i,onChange:s,renderMedia:({value:D,label:V,onSelect:B})=>(0,qe.jsx)(dg,{url:D||void 0,replace:()=>M(D,B,V)})}),L=Object.entries(r).filter(([D,V])=>(V.kind==="choice"||V.kind==="boolean")&&D!==_),T=Object.keys(r).length-(S?1:L.length);if(d||u==="section"&&S||!S&&(g?.path===null||(e.sections?.length??0)>1))return N;let O=_&&S?.kind==="media"?rY(e,_):null,F=_&&S?.kind==="media"?String(n.get(i,_)??""):"";return(0,qe.jsxs)(qe.Fragment,{children:[e.held?.length?(0,qe.jsx)("p",{className:"studio-hint",children:(0,So.sprintf)((0,So.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,_&&S&&(S.kind==="media"?(0,qe.jsx)(dg,{at:I(_),url:F||void 0,alt:O?String(n.get(i,O)??""):void 0,replace:()=>M(F,D=>s(_,D),_),remove:()=>s(_,""),describe:O?D=>s(O,D):void 0}):(0,qe.jsx)(iY,{path:_,field:S,value:n.get(i,_),change:D=>s(_,D)})),_&&(0,qe.jsx)(Ape,{path:_,props:e}),S?.shared&&!S.shared.alone&&(0,qe.jsx)(Mpe,{shared:S.shared,children:e.renderShared?.(S.shared)}),!S&&L.map(([D,V])=>(0,qe.jsx)(iY,{path:D,field:V,value:i[D],change:B=>s(D,B)},D)),T>0&&(0,qe.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":b,onClick:()=>w(!b),children:b?(0,So.__)("Hide other fields","spacepress-admin"):(0,So.__)("All fields of this section","spacepress-admin")}),b&&N]})}var pa,sY,aY,So,qe,cY=p(()=>{"use strict";pa=l(H(),1);OT();sY=l(tn(),1),aY=l(Te(),1),So=l(Pe(),1);Ge();Zr();VT();fs();qe=l(E(),1)});function Dpe(e){let{on:t,body:n}=cn(),o={...e,renderMedia:Ope,renderShared:Lpe};return t&&window.spInline?(0,ur.jsx)(lY,{...o,inline:window.spInline,body:n}):(0,ur.jsx)(Yv,{...o})}var i1,HT,r1,dY,pY,ur,Ope,Lpe,uY=p(()=>{"use strict";OT();i1=l(tn(),1),HT=l(Na(),1),r1=l(Pe(),1),dY=l(Te(),1),pY=l(Xr(),1);ln();Uv();cY();Zr();ur=l(E(),1),Ope=({value:e,onSelect:t})=>(0,ur.jsxs)(ur.Fragment,{children:[e&&(0,ur.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,ur.jsx)(i1.MediaUploadCheck,{children:(0,ur.jsx)(i1.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,ur.jsx)(Oo,{...kn("secondary","compact"),onClick:n,children:e?(0,r1.__)("Replace image","spacepress-admin"):(0,r1.__)("Choose image","spacepress-admin")})})})]}),Lpe=({id:e,name:t})=>e?(0,ur.jsx)(Pq,{id:e,name:t},e):null;(0,HT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,dY.select)(pY.store).getCurrentPostType()==="sp_tsx_page"?(0,r1.__)("Content","spacepress-admin"):e);(0,HT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,ur.jsx)(Dpe,{...t}))});function fY(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function Bpe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),fY(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),fY(r,i),o.append(i)}return o}function s1(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function bY(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return Bpe(e,n);if(!hY.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=s1(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=bY(e,a);d&&r.append(d)}return r}function xY(e){return Array.from(e.attributes).filter(({name:t})=>Vpe.test(t))}function mY(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:u}of xY(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,u);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function FT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function gY(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function jT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function Hpe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function Fpe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,u){for(let f of Array.from(c.childNodes))if(f===r[0])u.append(s);else if(a.has(f)){let m=f,g=e.createElement(hY.has(m.localName)?m.localName:"div");for(let{name:h,value:x}of xY(m))g.setAttribute(h,x);u.append(g),d(m,g)}else if(!n){let m=bY(e,f);m&&u.append(m)}}return d(o.content,i),{root:i,page:s}}function jpe(e,t,n,o){let r=e.ownerDocument,i=Fpe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),u=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,u?u.replaceWith(f):a.before(f),d.push(f);let m=FT(f,s),g=FT(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let S=v.dataset.spImageField;if(!S||!Object.hasOwn(o.fields,S))continue;let R=r.createElement("span");R.style.display="contents",v.replaceWith(R),h.push({target:R,field:S,kind:o.fields[S],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(R)}let x=new Set([s]);for(let v of d){x.add(v);for(let S of FT(v,s))x.add(S)}for(let v of x)if(!d.includes(v))for(let S of Array.from(v.children))x.has(S)||S.setAttribute("inert",""),S!==a&&S.setAttribute(S.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,w=Hpe(e,b);function y(v,S,R){return gY(e,v,P=>{let C=r.createComment("");P.before(C),b.set(P,C),S===a?jT(P,a,null):jT(P,S.parentNode,S);let I=mY(P,R.slice(-1));return()=>{I(),b.delete(P),e.contains(P)&&jT(P,e,C),C.remove()}})}let _=[y(".is-root-container",a,g),y(".editor-visual-editor__post-title-wrapper",f,m)];return u&&_.push(gY(e,".editor-visual-editor__post-title-wrapper > h1",v=>mY(v,[u],!1))),o&&o.mount(h),()=>{_.forEach(v=>v()),w(),s.remove()}}function Wpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(Upe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function a1(e,t,n,o=!1,r){let i=zT(e,n);return i?.render(t,o,r),i?.dispose}function zT(e,t){let n=e.ownerDocument;if(n===document)return;let o=n.defaultView?.frameElement,r=o instanceof HTMLIFrameElement?o.style:void 0,i=r?.backgroundColor;r&&!i&&(r.backgroundColor="Canvas");let s,a=t.length,d;function c(v,S=!1,R){d=()=>{s?.(),s=v?jpe(e,v,S,R):void 0},f()}let u=!1;function f(){a||u||(d?.(),d=void 0)}function m(){a--,f()}function g(v){u=v.type==="compositionstart",u||setTimeout(f)}n.addEventListener("compositionstart",g),n.addEventListener("compositionend",g);let h=n.createElement("style");h.textContent=zpe+`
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
	`,t.length>0&&(h.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(h);let x,b=t.map(v=>{let S=n.createElement("link");return S.rel="stylesheet",S.href=v,S.onload=()=>{x??=Wpe(n),m()},S.onerror=m,n.head.append(S),S}),w=t.length>0&&!e.classList.contains("spacepress-app");w&&e.classList.add("spacepress-app");function y(){n.removeEventListener("compositionstart",g),n.removeEventListener("compositionend",g),d=void 0,s?.(),h.remove(),r&&!i&&(r.backgroundColor=""),x?.(),w&&e.classList.remove("spacepress-app");for(let v of b)v.onload=v.onerror=null,v.remove()}function _(v,S){return v===e&&S.length===t.length&&S.every((R,P)=>R===t[P])}return{matches:_,render:c,dispose:y}}function l1(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var hY,Vpe,zpe,Upe,c1=p(()=>{"use strict";hY=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));Vpe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;zpe=`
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
`,Upe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function WT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function pg(e){return WT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function $pe(e){return WT(e)?pg({...pg(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function wY({postType:e,postId:t,slot:n,interact:o}){let r=(0,f1.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:u,writable:f,loaded:m}=(0,f1.useSelect)(b=>{let w=b(d1.store),y=w.getEntityRecord("postType",e,t),_=w.getEntityRecordEdits("postType",e,t)?.meta,v=y&&"meta"in y&&WT(y.meta)?y.meta:void 0,S=_&&Object.hasOwn(_,i)?_[i]:v?.[i],R=s==="media"&&typeof S=="number"&&S>0?w.getEntityRecord("postType","attachment",S):null;return{loaded:!!v,value:S,attachment:R,writable:!!v&&Object.hasOwn(v,i)&&w.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?$pe(u):pg(c):pg(d),h=s1(g.src),x=h&&(0,u1.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,UT.createPortal)(x,a):(0,u1.jsx)(xT,{allowedTypes:["image"],render:({open:b})=>(0,UT.createPortal)((0,u1.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,p1.__)("Replace image","spacepress-admin"):(0,p1.__)("Add image","spacepress-admin"),children:x||(0,p1.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let w=Array.isArray(b)?b[0]:b;if(!w||w.media_type!=="image"||!s1(w.url))return;let y=r.select(yY.store),_=r.select(d1.store);if(!a.isConnected||y.getCurrentPostType()!==e||String(y.getCurrentPostId())!==t||_.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=_.getEntityRecordEdits("postType",e,t)?.meta,{width:S,height:R}=pg(w.media_details),P=s==="media"?w.id:{src:w.url,alt:w.alt??"",...typeof S=="number"&&{width:S},...typeof R=="number"&&{height:R}};r.dispatch(d1.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:P}})}})}var UT,f1,d1,yY,p1,u1,vY=p(()=>{"use strict";UT=l(Ne(),1),f1=l(Te(),1),d1=l(vt(),1),yY=l(Xr(),1),p1=l(Pe(),1);jv();c1();u1=l(E(),1)});import{speak as _Y}from"@wordpress/a11y";function $T(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function ug(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!$T(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function Gpe({target:e,source:t,position:n,finish:o}){let r=(0,Jr.useSelect)(ms.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Jr.useDispatch)(ms.store),{setIsInserterOpened:c}=(0,Jr.useDispatch)(m1.store),u=(0,Jr.useSelect)(x=>ug(x(ms.store),e,t,n),[e,t,n]);if(!u)return null;function f(){let x=ug(r,e,t,n);x&&(o(),t?(a([t],r.getBlockRootClientId(t),x.root,x.index),d(t),_Y((0,Mn.__)("Block moved.","spacepress-admin"))):c({rootClientId:x.root,insertionIndex:x.index}))}let m=()=>void s(u.root,u.marker),g=()=>void i(),h={before:t?(0,Mn.__)("Move before","spacepress-admin"):(0,Mn.__)("Insert before","spacepress-admin"),inside:t?(0,Mn.__)("Move inside","spacepress-admin"):(0,Mn.__)("Insert inside","spacepress-admin"),after:t?(0,Mn.__)("Move after","spacepress-admin"):(0,Mn.__)("Insert after","spacepress-admin")};return(0,Un.jsx)(vi.MenuItem,{icon:{before:zr,inside:TC,after:Zi}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function SY({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Jr.useDispatch)(ms.store),i=(0,Jr.useSelect)(d=>d(ms.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,zp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Un.jsxs)(vi.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,Mn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Un.jsx)(ms.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function kY(){let[e,t]=(0,zp.useState)(null),[n,o]=(0,zp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Jr.useDispatch)(ms.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Jr.useDispatch)(m1.store),d=(0,Jr.useSelect)(w=>w(m1.store).isInserterOpened(),[]),{target:c,parent:u,children:f,canMove:m,validSource:g}=(0,Jr.useSelect)(w=>{let y=w(ms.store),_=y.getSelectedBlockClientId(),v=R=>y.getBlockEditingMode(R)!=="disabled",S=_&&v(_)?_:null;return{target:S,parent:S&&y.getBlockParents(S,!0).find(v),children:S&&n&&!y.areInnerBlocksControlled(S)?y.getBlockOrder(S):null,canMove:n&&S&&$T(y,S),validSource:!e||$T(y,e)}},[e,n]);(0,zp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function x(){t(null),h()}function b(w){h(),r(w)}return(0,Un.jsx)(vi.DropdownMenu,{label:e?(0,Mn.__)("Place block","spacepress-admin"):(0,Mn.__)("Block placement","spacepress-admin"),text:e?(0,Mn.__)("Place","spacepress-admin"):void 0,icon:iw,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:w=>{if(!w)return h();d&&a(!1),o(!0)},children:()=>(0,Un.jsxs)(Un.Fragment,{children:[c&&c!==e&&(0,Un.jsxs)(vi.MenuGroup,{children:[["before","inside","after"].map(w=>(0,Un.jsx)(Gpe,{target:c,source:e,position:w,finish:x},w)),!e&&m&&(0,Un.jsx)(vi.MenuItem,{icon:iw,info:(0,Mn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),_Y((0,Mn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Mn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Un.jsx)(vi.MenuItem,{onClick:()=>{x(),r(e)},children:(0,Mn.__)("Cancel move","spacepress-admin")}),(0,Un.jsxs)(vi.MenuGroup,{label:(0,Mn.__)("Select","spacepress-admin"),children:[u&&(0,Un.jsx)(SY,{id:u,choose:b}),f?.map((w,y)=>(0,Un.jsx)(SY,{id:w,index:y,choose:b},w)),(0,Un.jsx)(vi.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,Mn.__)("Open List View","spacepress-admin")})]})]})})}var zp,ms,vi,Jr,m1,Mn,Un,GT=p(()=>{"use strict";zp=l(H(),1),ms=l(tn(),1),vi=l(nt(),1),Jr=l(Te(),1),m1=l(Xr(),1),Mn=l(Pe(),1);Ge();Un=l(E(),1)});var Si=wt((BJe,RY)=>{"use strict";RY.exports=window.wp.blocks});function qpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function CY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Up.useState)(null),[s,a]=(0,Up.useState)(null),d=(0,Wp.useSelect)(g1.store),{selectBlock:c,duplicateBlocks:u,mergeBlocks:f}=(0,Wp.useDispatch)(g1.store),{setIsListViewOpened:m}=(0,Wp.useDispatch)(qT.store),{order:g,current:h,multiple:x,canDuplicate:b,listOpen:w}=(0,Wp.useSelect)(v=>{let S=v(g1.store),R=S.getBlockOrder(),P=S.getSelectedBlockClientId(),I=[P&&S.getBlockHierarchyRootClientId(P),s,R[n??0],R[0]].find(k=>k!=null&&R.includes(k)),A=I&&S.getBlockName(I);return{order:R,current:I,multiple:S.hasMultiSelection(),canDuplicate:A&&S.getBlockEditingMode(I)==="default"&&(0,h1.hasBlockSupport)(A,"multiple",!0)&&S.canInsertBlockType(A,""),listOpen:v(qT.store).isListViewOpened()}},[s,n]),y=(r??t)&&!x;if((0,Up.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Up.useLayoutEffect)(()=>{if(!y||!h)return;let v=e.ownerDocument,S=v.createElement("style"),R='[data-block="'+CSS.escape(h)+'"]';S.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			.is-root-container:has(> ${R}) > [data-block]:not(${R}) { display: none !important }
			.is-root-container > ${R} { margin-block: 0 !important }
		`,t&&(S.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${R} ),
				.is-root-container:has(> ${R}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${R} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${R}) { min-height: 100dvh !important; align-content: center !important }
				.is-root-container > ${R} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),v.head.append(S),e.dataset.spFocus=t?"deck":"section";let P=C=>{if(C.defaultPrevented||C.isComposing||C.key!=="Backspace"&&C.key!=="Delete")return;let I=C.key==="Backspace",A=I?-1:1;if(!d.getAdjacentBlockClientId(h,A))return;let k=qpe(v,I);if(!k||k!==h&&d.getBlockRootClientId(k)!==h)return;let M=k!==h&&d.getAdjacentBlockClientId(k,A);if(M&&I)return;C.preventDefault();let N=d.getBlockName(k);M&&N&&d.canRemoveBlock(k)&&d.canRemoveBlock(M)&&(0,h1.getBlockType)(N)?.merge&&f(k,M)};return e.addEventListener("keydown",P,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",P,!0),S.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,h,y,t,d,f]),!h||g.length<2&&!y&&!t)return null;let _=g.indexOf(h);return(0,Qr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Qr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:RC,label:t?(0,gs.__)("Focus slide","spacepress-admin"):(0,gs.__)("Focus section","spacepress-admin"),"aria-pressed":y,disabled:x,onClick:()=>i(!y)}),y&&(0,Qr.jsxs)(Qr.Fragment,{children:[(0,Qr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:hc,label:t?(0,gs.__)("Previous slide","spacepress-admin"):(0,gs.__)("Previous section","spacepress-admin"),disabled:_===0,onClick:()=>void c(g[_-1],null)}),(0,Qr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,gs.__)("Toggle List View","spacepress-admin"),"aria-pressed":w,onClick:()=>void m(!w),children:(0,Qr.jsxs)("span",{"aria-live":"polite",children:[_+1," / ",g.length]})}),(0,Qr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:jf,label:t?(0,gs.__)("Next slide","spacepress-admin"):(0,gs.__)("Next section","spacepress-admin"),disabled:_===g.length-1,onClick:()=>void c(g[_+1],null)}),o&&b&&(0,Qr.jsx)(lt,{variant:"minimal",tone:"neutral",icon:t5,label:t?(0,gs.__)("Duplicate slide","spacepress-admin"):(0,gs.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([h])})]})]})}var Up,g1,h1,Wp,qT,gs,Qr,EY=p(()=>{"use strict";Up=l(H(),1),g1=l(tn(),1),h1=l(Si(),1),Wp=l(Te(),1),qT=l(Xr(),1),gs=l(Pe(),1);Ge();ln();Qr=l(E(),1)});var fg=wt((jJe,TY)=>{"use strict";TY.exports=window.wp.preferences});function y1(e){return(0,x1.useSelect)(t=>!!t(YT.store).get(Gp,e),[e])}function NY(e,t,n,o){let[r,i]=(0,fa.useState)("design"),[s,a]=(0,fa.useState)(!1);(0,fa.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function u(m){m!=="interact"&&i(m),a(m==="interact")}(0,fa.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,fa.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=Ype,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=y1("markFields");return(0,fa.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:u,exit:()=>a(!1)}}function MY({mode:e,choose:t}){let n={content:{icon:k5,title:(0,ua.__)("Content","spacepress-admin"),info:(0,ua.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:ol,title:(0,ua.__)("Design","spacepress-admin"),info:(0,ua.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:op,title:(0,ua.__)("Interact","spacepress-admin"),info:(0,ua.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,$p.jsx)(El.DropdownMenu,{label:(0,ua.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:lr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,$p.jsx)(El.MenuGroup,{children:["content","design","interact"].map(r=>(0,$p.jsx)(El.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function AY({body:e,exit:t}){return(0,fa.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,$p.jsx)("div",{className:"spacepress-interact-exit",children:(0,$p.jsx)(El.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ua.__)("Back to editing","spacepress-admin")})})}var fa,El,ua,x1,YT,$p,Gp,Wc,PY,IY,b1,Ype,KT=p(()=>{"use strict";fa=l(H(),1),El=l(nt(),1),ua=l(Pe(),1);Ge();x1=l(Te(),1),YT=l(fg(),1),$p=l(E(),1),Gp="spacepress-admin";(0,x1.dispatch)(YT.store).setDefaults(Gp,{markFields:!0,pageStyles:!0});Wc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",PY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",IY="[data-sp-shared][data-sp-shared]",b1=":not(:focus-visible, :hover, [data-sp-revealed])",Ype=`
	${Wc} [data-sp-edit] { cursor: text }
	${Wc} :is([data-sp-edit], [data-sp-edit-media], ${PY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Wc} :is([data-sp-edit], [data-sp-edit-media])${b1},
	body[data-sp-mark-fields] ${Wc} ${PY}${b1} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Wc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${b1} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Wc} ${IY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Wc} ${IY}${b1} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function XT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function BY(e,t){return t.isValid&&XT(e,t.clientId)&&(0,Vo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>BY(e,n))}function OY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>XT(e,i)))return{};let o=new Set(t.filter(i=>(0,Vo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Vo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&BY(e,s)&&e.getBlockParents(i).every(a=>XT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function LY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Vo.createBlock)(e,o)}function VY(e){let[t,n]=(0,$c.useState)(!1),[o]=(0,$c.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,Rn.jsxs)(Rn.Fragment,{children:[(0,Rn.jsx)(lt,{variant:"minimal",tone:"neutral",icon:tp,label:(0,ma.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,Rn.jsx)(Kpe,{names:o,...e,close:()=>n(!1)})]}):null}function Kpe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,$c.useState)(""),[s,a]=(0,$c.useState)(),d=(0,mg.useSelect)(qp.store),{insertBlocks:c}=(0,mg.useDispatch)(qp.store),u=(0,mg.useSelect)(b=>OY(b(qp.store),e),[e]),f=Object.entries(u).flatMap(([b,w])=>{let y=(0,Vo.getBlockType)(b);if(!y)return[];let _=w&&(Vo.getBlockLabel??Vo.__experimentalGetBlockLabel)(y,w.attributes,"list-view"),v=y.title;return[v,_].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:_,block:w}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,$c.useMemo)(()=>m&&LY(m.name,m.block),[m?.name,m?.block]),h=(0,DY.useRefEffect)(b=>l1(b,".block-editor-block-preview__content iframe",w=>a1(w,t,n,!0)),[t,n]);function x(){let b=OY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:w,rootClientId:y}=d.getBlockInsertionPoint(),_=LY(m.name,b[m.name]);o(),c([(0,Vo.cloneSanitizedBlock)(_)],w,y,!0,null)}return(0,Rn.jsx)(Yp.Modal,{title:(0,ma.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,Rn.jsxs)("div",{className:"spacepress-components",children:[(0,Rn.jsxs)("div",{className:"spacepress-components__browse",children:[(0,Rn.jsx)(Yp.SearchControl,{label:(0,ma.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,Rn.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:w,label:y})=>(0,Rn.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[w,y&&y!==w&&(0,Rn.jsx)("span",{children:y})]},b))})]}),g?(0,Rn.jsxs)("div",{className:"spacepress-components__detail",children:[(0,Rn.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,Rn.jsx)(qp.BlockPreview,{blocks:g},m.name)}),(0,Rn.jsx)(Yp.Button,{variant:"primary",onClick:x,children:(0,ma.sprintf)((0,ma.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,Rn.jsx)("p",{role:"status",children:r?(0,ma.__)("No matching components.","spacepress-admin"):(0,ma.__)("No components can be inserted here.","spacepress-admin")})]})})}var $c,qp,Vo,DY,Yp,mg,ma,Rn,HY=p(()=>{"use strict";$c=l(H(),1),qp=l(tn(),1),Vo=l(Si(),1),DY=l(ar(),1);c1();Yp=l(nt(),1),mg=l(Te(),1),ma=l(Pe(),1);Ge();ln();Rn=l(E(),1)});import{errorMessage as Xpe}from"@spacepress-admin/admin-toolkit";function jY({postId:e,postType:t}){let[n,o]=(0,Gc.useState)(!1);return t!=="page"?null:(0,An.jsxs)(An.Fragment,{children:[(0,An.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Ys,label:(0,ei.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,An.jsx)(Zpe,{postId:e,close:()=>o(!1)},e)]})}function Zpe({postId:e,close:t}){let[n,o]=(0,Gc.useState)(""),[r,i]=(0,Gc.useState)(""),[s,a]=(0,Gc.useState)(!1),[d,c]=(0,Gc.useState)(""),[u,f]=(0,Gc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,FY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(Xpe(g,(0,ei.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,An.jsx)(hs.Modal,{title:u?(0,ei.__)("Draft created","spacepress-admin"):(0,ei.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,An.jsxs)(An.Fragment,{children:[(0,An.jsx)("p",{children:(0,ei.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,An.jsx)(hs.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,ei.__)("Open draft in a new tab","spacepress-admin")})]}):(0,An.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,An.jsx)("p",{children:(0,ei.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,An.jsx)(hs.Notice,{status:"error",isDismissible:!1,children:d}),(0,An.jsx)(hs.TextControl,{label:(0,ei.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,An.jsx)(hs.TextControl,{label:(0,ei.__)("Slug","spacepress-admin"),disabled:s,help:(0,ei.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,An.jsx)(hs.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,ei.__)("Create draft","spacepress-admin")})]})})}var Gc,FY,hs,ei,An,zY=p(()=>{"use strict";Gc=l(H(),1),FY=l(lo(),1),hs=l(nt(),1);Ge();ei=l(Pe(),1);ln();An=l(E(),1)});import{SiteIconBackButton as Jpe}from"@spacepress-admin/admin-toolkit";function JT(){if(hi()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(xl()??"/")}function WY({postType:e}){let t=Ap();return(0,UY.useSelect)(o=>!!o(Oe).getDashboardContext().inplace,[])?(0,w1.jsx)(bt,{icon:Ji,label:(0,ZT.__)("Back to page","spacepress-admin"),onClick:JT}):t?t.compact?(0,w1.jsx)(bt,{icon:Ji,label:(0,ZT.__)("Go back","spacepress-admin"),onClick:()=>Bc("admin")}):null:(0,w1.jsx)(Jpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!Dv()})}var UY,ZT,w1,QT=p(()=>{"use strict";UY=l(Te(),1),ZT=l(Pe(),1);Ge();ia();Nv();eg();no();Lo();fs();w1=l(E(),1)});import{unlock as KY}from"@spacepress-admin/admin-toolkit";function JY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function GY(e,t){return JY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function QY(e,t,n){let o=(0,bs.useSelect)(O=>O(Oe).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,On.useState)(null),[a,d]=(0,On.useState)(null),c=y1("pageStyles"),[u,f]=(0,On.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,bs.useSelect)(O=>{let F=m&&O(XY.store).getEntityRecord("postType",e,t);return{status:F&&"status"in F?F.status:void 0,slug:F&&"slug"in F?F.slug:void 0}},[m,e,t]),x=m&&u?.postId===t&&u.postType===e?u:null,b=(0,On.useMemo)(()=>x?.styles.length?x.styles:r?.styles??tue,[x,r]);(0,On.useEffect)(()=>{if(!m)return;let O=new AbortController;return(0,qY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:O.signal}).then(F=>{O.signal.aborted||f(F)}).catch(()=>{O.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>O.abort()},[t,e,m,g,h]);let w=(0,On.useRef)(null),y=(0,bs.useSelect)(O=>{if(r?.block==null||w.current===r)return null;let F=O(_i.store);return F.getCurrentPostType()!==e||String(F.getCurrentPostId())!==t?null:O(v1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:_}=(0,bs.useDispatch)(v1.store),v=(0,bs.useSelect)(O=>{let F=O(v1.store);return!n&&e==="sp_tsx_page"&&!F.hasSelectedBlock()?F.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:S}=(0,bs.useDispatch)(Qpe),{on:R}=cn(),P=(0,On.useRef)(null);(0,On.useEffect)(()=>{!v||P.current===t||(P.current=t,_(v,null),!R&&window.matchMedia("(min-width: 782px)").matches&&S("core","edit-post/block"))},[v,t,_,S,R]);let[C,I]=(0,On.useState)([]),A=(0,On.useRef)(void 0);(0,On.useLayoutEffect)(()=>{if(I([]),!i||!c||!x&&!r){A.current?.dispose(),A.current=void 0;return}A.current?.matches(i,b)||(A.current?.dispose(),A.current=zT(i,b)),A.current?.render(x?.layout,!1,x?.imageFields?{fields:x.imageFields,mount:I}:void 0)},[i,r,x,c,b]);let k=(0,On.useRef)(null),M=(0,On.useRef)(null),N=(0,Kp.useRefEffect)(O=>()=>{A.current?.dispose(),A.current=void 0;let D=Array.from(O.querySelectorAll(".is-root-container > [data-block]")).findIndex(V=>V.matches(".is-selected, .has-child-selected"));M.current=D<0?null:D},[]),L=(0,Kp.useRefEffect)(O=>{if(!(!x&&!r))return l1(O,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',F=>{let D=c?a1(F,x?.layout,b):void 0,V=M.current??r?.block??null;k.current=V;let B=V===null?void 0:GY(F,V);return()=>{B?.(),D?.()}})},[c,r,x,b]),T=(0,Kp.useRefEffect)(O=>{let F=k.current;if(F!=null)return k.current=null,GY(O,F);if(r?.block==null||w.current===r)return;let D=()=>{w.current=r};return JY(O,()=>x&&y?O.querySelector('[data-block="'+y+'"]'):null,V=>{V.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),D(),y&&_(y,null)},D)},[r,x,y,_]);return{page:r,site:x,pageStyles:b,images:C,body:i,setBody:s,deck:a===r,styleRef:N,focusRef:T,revisionsRef:L}}function eK({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=cn(),d=(0,Kp.useViewportMatch)("medium"),c=(0,bs.useSelect)(g=>KY(g(_i.store)).isRevisionsMode(),[]),u=y1("pageStyles"),{toggle:f}=(0,bs.useDispatch)(ZY.store),m=!!t?.layout||n.length>0;return(0,qt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Tl.__)("Page editing","spacepress-admin"),children:[e?(0,qt.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Ji,label:(0,Tl.__)("Back to page","spacepress-admin"),onClick:JT}):s,a.available&&!c&&(d?(0,qt.jsx)(YY.Button,{size:"compact",onClick:a.showStudio,children:(0,Tl.__)("Back to Space Canvas","spacepress-admin")}):(0,qt.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Gs,label:(0,Tl.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,qt.jsx)(MY,{...i}),!d&&!c&&(0,qt.jsxs)(qt.Fragment,{children:[(0,qt.jsx)(_i.EditorHistoryUndo,{size:"compact"}),(0,qt.jsx)(_i.EditorHistoryRedo,{size:"compact"})]}),(0,qt.jsxs)(eue,{children:[i.mode==="content"&&(0,qt.jsx)($Y,{scope:Gp,name:"markFields",label:(0,Tl.__)("Mark editable text","spacepress-admin")}),m&&(0,qt.jsx)($Y,{scope:Gp,name:"pageStyles",label:(0,Tl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,qt.jsx)(lt,{variant:"minimal",tone:"neutral",icon:cp,label:(0,Tl.__)("Use page styles","spacepress-admin"),"aria-pressed":u,onClick:()=>void f(Gp,"pageStyles")}),e&&o&&!i.fixed&&(0,qt.jsx)(CY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,qt.jsxs)(qt.Fragment,{children:[o&&(0,qt.jsx)(VY,{layout:t?.layout,styles:n}),(0,qt.jsx)(kY,{})]}),t?.canCopyPage&&(0,qt.jsx)(jY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,qt.jsx)(Eq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,qt.jsx)(_i.PostLastRevision,{})]})}var On,qY,YY,_i,v1,bs,XY,Kp,Tl,ZY,qt,Qpe,$Y,eue,tue,tK=p(()=>{"use strict";On=l(H(),1),qY=l(lo(),1);c1();GT();EY();KT();HY();Uv();zY();QT();Zr();YY=l(nt(),1);ln();Ge();_i=l(Xr(),1),v1=l(tn(),1),bs=l(Te(),1),XY=l(vt(),1),Kp=l(ar(),1),Tl=l(Pe(),1),ZY=l(fg(),1);no();qt=l(E(),1),{interfaceStore:Qpe,MoreMenuPreferenceItem:$Y,ViewMoreMenuGroup:eue}=KY(_i.privateApis);tue=[]});function qc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ga.get(kt(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>qc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&S1 in t.meta&&(o.meta={...t.meta,[S1]:n.document});for(let[i,s]of Object.entries(n.params))if(rK.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?Yc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function oue(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>rK.includes(i)||i.startsWith("c_"))?ga.set(kt(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ga.delete(kt(e,t.id))}function C1(e,t){ga.clear();let n=e.select(Xp.store);for(let o of t){if(!o.params||o.stale)continue;let r=Ho(o);ga.set(kt(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Xp.store).receiveEntityRecords("postType",r,[qc(r,i)])}}function hg(e){let t=gg();if(ga.clear(),!e)return;let n=e.select(Xp.store);for(let o of t){let r=Ho(o);n.hasEntityRecord("postType",r,o.id)&&(0,_1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Xp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Xp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var _1,k1,Xp,ha,R1,nue,oK,S1,rK,ga,gg,Ho,Zp,Yc,nK,eP,iK,bg=p(()=>{"use strict";_1=l(lo(),1),k1=l(Si(),1),Xp=l(vt(),1);Lo();ha={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},R1=Object.fromEntries(Object.entries(ha).map(([e,t])=>[t,e])),nue=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,oK=/"_rev":"(?:[^"\\]|\\.)*"/,S1="_crdt_document",rK=["title","content","excerpt"],ga=new Map,gg=()=>Array.from(ga.values()),Ho=e=>R1[e.rest],Zp=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,Yc=(e,t)=>typeof t=="string"?e.replace(oK,()=>'"_rev":'+JSON.stringify(t)):e;nK=e=>(0,k1.serialize)((0,k1.parse)(e.replace(oK,'"_rev":""'))),eP=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||nK(e)===nK(t));_1.default.use((e,t)=>{let n=ga.size&&!e.bare?nue.exec(e.path??""):null;if(!n)return t(e);let o=R1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(u=>qc(o,u)):qc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(u=>qc(o,u)):qc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ga.get(kt(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(eP(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(oue(o,s,i,a),qc(o,a)))});iK=({rest:e,id:t})=>(0,_1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});var aK=wt((_Qe,sK)=>{"use strict";sK.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function rue(e,t){let n=cK.get(e);if(n?.content===t)return n.text;let o=uK((0,yg.__unstableSerializeAndClean)((0,yg.parse)(t)));return cK.set(e,{content:t,text:o}),o}function E1(e,t,n,o,r){let i=e.select(xg.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,yg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function T1(e,t,n){let o=e.select(xg.store).getEntityRecordNonTransientEdits("postType",t,n),r="content"in o?{...o,content:E1(e,t,n,o.content,Tn(t))}:o;return{edits:o,data:r}}function P1(e,t,n){let o=e.select(xg.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=kt(t,n),{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=dK.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;dK.set(s,d);let u=Object.entries(i).filter(([f,m])=>{let g=Zp(r[f]);if(f!=="content")return(0,pK.default)(lK(g),lK(m));let h=E1(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&uK(h)===rue(s,g)});u.length&&e.dispatch(xg.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(u))}var yg,xg,pK,lK,uK,cK,dK,wg=p(()=>{"use strict";yg=l(Si(),1),xg=l(vt(),1),pK=l(aK(),1);Lo();bg();Jo();lK=e=>{if(!e||typeof e!="object")return e;let{[S1]:t,...n}=e;return n},uK=e=>Yc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),cK=new Map;dK=new Map});import{useNavigate as iue}from"@wordpress/route";import{errorMessage as sue}from"@spacepress-admin/admin-toolkit";function gK({close:e}){let t=(0,Kc.useRegistry)(),n=iue(),{createSuccessNotice:o}=(0,Kc.useDispatch)(mK.store),{clearEntityRecordEdits:r}=(0,Kc.useDispatch)(tP.store),i=(0,Kc.useSelect)(x=>x(tP.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:x,name:b,key:w,title:y})=>x==="postType"&&w!==void 0&&Object.hasOwn(ha,b)?[{name:b,key:w,title:y||(0,fr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,I1.useState)(""),[u,f]=(0,I1.useState)(!1),[m,g]=(0,I1.useState)("");async function h(){if(!(u||!s.length)){f(!0),g("");try{let{id:x}=await(0,N1.default)({path:fK,method:"POST",data:{title:d.trim()}});for(let{name:b,key:w}of s){let{data:y}=T1(t,b,w);await(0,N1.default)({path:`/wp/v2/${ha[b]}/${w}`,method:"POST",data:{...y,sp_review:x}})}if(await(0,N1.default)({path:`${fK}/${x}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:b,key:w}of s)Tn(b)||(xi.delete(b+"/"+w),r("postType",b,w))}),e(),s.some(({name:b})=>Tn(b))){o((0,fr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(b=>setTimeout(b)),await n({to:"/reviews/"+x})}catch(x){g(sue(x,(0,fr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,ki.jsx)(Pl.Modal,{title:(0,fr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{u||e()},isDismissible:!u,children:(0,ki.jsxs)("form",{className:"spacepress-share-review",onSubmit:x=>{x.preventDefault(),h()},children:[(0,ki.jsx)("p",{children:(0,fr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,ki.jsx)("ul",{children:s.map(x=>(0,ki.jsx)("li",{children:x.title},x.name+x.key))}),a>0&&(0,ki.jsx)("p",{children:(0,fr.sprintf)((0,fr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,ki.jsx)(Pl.Notice,{status:"error",isDismissible:!1,children:m}),(0,ki.jsx)(Pl.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,fr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,fr.__)("June programme","spacepress-admin"),disabled:u}),(0,ki.jsx)(Pl.Button,{type:"submit",variant:"primary",isBusy:u,disabled:u||!s.length,children:(0,fr.__)("Share","spacepress-admin")})]})})}var I1,N1,Pl,tP,Kc,fr,mK,ki,fK,hK=p(()=>{"use strict";I1=l(H(),1),N1=l(lo(),1),Pl=l(nt(),1),tP=l(vt(),1),Kc=l(Te(),1),fr=l(Pe(),1),mK=l(xo(),1);Jo();bg();wg();Lo();ki=l(E(),1),fK="/spacepress-admin/v1/reviews"});import{unlock as aue}from"@spacepress-admin/admin-toolkit";function vK(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function bK(e){let t=String(e.id);return{key:kt("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,yK.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,wK.__)("(no title)","spacepress-admin"),path:vK(e.link,e.status),saved:e.modified_gmt??""}}function SK({postType:e,postId:t},n,o){let r=n&&Il(e),i=(0,Jp.useRegistry)(),[s,a]=(0,mr.useState)(1),[d,c]=(0,mr.useState)(""),u=kt(e,t),[{react:f,unused:m},g]=(0,mr.useState)({react:[],unused:[]}),{records:h,more:x,loading:b}=(0,Jp.useSelect)(P=>{let C=[];if(!r)return{records:C,more:!1,loading:!1};let I=P(vg.store),A=T=>["postType","page",T],k=nP,M=!1;for(let T=1;T<=s;T++)k={...nP,page:T,...m.length&&{exclude:m},...d&&{search:d}},C.push(...I.getEntityRecords(...A(k))??[]),M||=!I.hasFinishedResolution("getEntityRecords",A(k));let N=new Set(C.map(({id:T})=>T));for(let T of[u,...o]){let O=T.startsWith("page/")?Number(T.slice(5)):0,F=O&&!N.has(O)&&I.getEntityRecord("postType","page",O);F&&C.push(F)}let L=aue(I).getEntityRecordsPermissions("postType","page",C.map(({id:T})=>T));return{records:C.filter((T,O)=>L[O]?.update),more:(I.getEntityRecordsTotalPages(...A(k))??1)>s,loading:M}},[r,s,d,u,o,m]),[w,y]=(0,mr.useState)(0);(0,mr.useEffect)(()=>{if(!r)return;let P=new AbortController;return(0,oP.default)({path:"/spacepress-admin/v1/pages",signal:P.signal}).then(({react:C,unused:I})=>g({react:C,unused:I}),()=>{}),()=>P.abort()},[r,w]);let _=(0,Jp.useSelect)(P=>{let C=Il(e)&&P(vg.store).getEntityRecord("postType",e,t);return C&&"modified_gmt"in C?String(C.modified_gmt):""},[e,t]),v=(0,mr.useMemo)(()=>{let P=[];for(let C of h)m.includes(C.id)||P.push(bK(C));for(let{path:C,title:I,id:A,link:k}of f)P.push({key:A===null?"route:"+C:kt(M1,A),postType:M1,id:A===null?null:String(A),title:I,link:k,path:vK(k,"publish"),status:"publish",saved:""});return P.map(C=>C.key===u&&_?{...C,saved:_}:C).sort(cue)},[h,f,m,u,_]),S=(0,mr.useCallback)(async P=>{if(P.id!==null)return{postType:P.postType,postId:P.id};let C=f.find(({link:A})=>A===P.link)?.path,I=await(0,oP.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:C}});return y(A=>A+1),{postType:I.postType,postId:String(I.id)}},[f]),R=(0,mr.useCallback)(async P=>{let C=M=>M.path!==null&&Sg(M.path)===Sg(P),I=v.find(C),A=P.split("/").filter(Boolean).pop();return I||!A?I:(await i.resolveSelect(vg.store).getEntityRecords("postType","page",{...nP,slug:A}))?.map(bK).find(C)},[v,i]);return{pages:v,resolve:S,find:R,loading:b,more:x,loadMore:()=>a(P=>P+1),search:(0,xK.useDebounce)(P=>{c(P),a(1)},250)}}function _K(){let e=(0,Jp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(vg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?kt(M1,s):kt(r,i))}return Array.from(n).sort().join("|")},[]);return(0,mr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var mr,oP,vg,Jp,xK,yK,wK,M1,Il,lue,nP,Sg,cue,A1=p(()=>{"use strict";mr=l(H(),1),oP=l(lo(),1),vg=l(vt(),1),Jp=l(Te(),1),xK=l(ar(),1),yK=l(_v(),1),wK=l(Pe(),1);Lo();M1="sp_tsx_page",Il=e=>e==="page"||e===M1,lue=50,nP={per_page:lue,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};Sg=e=>e.replace(/\/*$/,"/"),cue=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as due}from"@wordpress/route";import{errorMessage as pue,useRouter as uue}from"@spacepress-admin/admin-toolkit";function fue(e,t,n){let o=(0,Xc.useRegistry)(),r=(0,gr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,gr.useEffect)(()=>{if(!e)return;let i=o.select(_g.store),s=(c,u)=>Object.keys({...c,...u}).every(f=>c[f]===u[f]||typeof c[f]=="function"&&typeof u[f]=="string"),a=({name:c,id:u})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,u)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,u)}};for(let c of xi.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:u,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||Tn(u)||xi.has(u+"/"+f))continue;let m={name:u,id:f},g=a(m);xi.set(u+"/"+f,{record:m,...g,base:kK(g.saved)})}for(let c of xi.values()){let{edits:u,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=kK(m.saved)),!(s(u,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,_g.store)},[e,o])}function TK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Il(i),d=_K(),c=SK(e,a,d),{pages:u,resolve:f}=c,[m,g]=(0,gr.useState)(null),h=(0,Xc.useRegistry)(),x=uue(),b=due(),{createErrorNotice:w,createInfoNotice:y}=(0,Xc.useDispatch)(EK.store),_=kt(i,s),v=(0,gr.useCallback)(async k=>{let M=r(k.postType,k.postId);GG(x.state.location.pathname,x.buildLocation({to:M}).pathname),await b({to:M,viewTransition:!1})},[r,b,x]),S=(0,gr.useCallback)(async k=>{if(k.key!==_){g(k.key);try{await v(await f(k))}catch(M){w(pue(M,(0,kg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[_,v,f,w]),R=(0,gr.useCallback)(()=>{let k=h.select(_g.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return JG(_,k);let M=h.select(CK.store);QG(_,t,k,N=>M.getBlockAttributes(N))},[t,_,i,s,n,h]);(0,gr.useEffect)(()=>a?Bv(R):void 0,[a,R]);let P=({name:k,id:M})=>{if(k!=="sp_tsx_text")return Il(k)?{postType:k,postId:String(M)}:null;let N=window.spComponentText?.page?.(Number(M));return N?{postType:"sp_tsx_page",postId:String(N)}:null},C=(0,Xc.useSelect)(k=>{let M=a&&k(_g.store).getEntityRecord("postType",i,s);return M&&typeof M=="object"&&"tsxShared"in M&&Array.isArray(M.tsxShared)?M.tsxShared:void 0},[a,i,s]),I=k=>{let M=u.find(N=>N.key===kt(k.postType,k.postId))?.title;v(k).then(()=>{M&&y((0,kg.sprintf)((0,kg.__)("Showing the change on %s","spacepress-admin"),M),{type:"snackbar",id:"sp-undo-page"})})},A=(0,gr.useRef)(I);return A.current=I,(0,gr.useEffect)(()=>a?II(k=>{let[M,N]=k.split("/");k!==_&&Il(M)&&A.current({postType:M,postId:N})}):void 0,[a,_]),fue(a,k=>{if(k.name==="sp_tsx_text"&&C?.some(({id:N})=>N===Number(k.id)))return!0;let M=P(k);return!M||kt(M.postType,M.postId)===_},k=>{let M=P(k);M&&I(M)}),{...c,enabled:a,unsaved:d,key:_,opening:m,open:S,capture:R}}var gr,RK,CK,_g,Xc,kg,EK,kK,PK=p(()=>{"use strict";gr=l(H(),1),RK=l(lo(),1),CK=l(tn(),1),_g=l(vt(),1),Xc=l(Te(),1),kg=l(Pe(),1),EK=l(xo(),1);Jo();A1();Lo();kK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;RK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!Tn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&xi.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});import{unlock as mue}from"@spacepress-admin/admin-toolkit";var IK,NK,O1,Qp,rP=p(()=>{"use strict";IK=l(Xr(),1),{interfaceStore:NK}=mue(IK.privateApis),O1=e=>e(NK).getActiveComplementaryArea("core"),Qp=e=>e.dispatch(NK)});function ys(e){let t=e.getBoundingClientRect();return{outer:t,scale:t.width/(e.offsetWidth||1)}}function bue(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(hue,(c,u)=>Number(u)*L1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function xue(e){let t=e.contentDocument?.documentElement;if(!t)return L1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(gue,Math.max(120,Math.ceil(o)))}function iP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,bue(n,i),t(xue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,u=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(u);f.observe(n.body,{childList:!0,subtree:!0}),u();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function MK(e,t,n,o){let[r,i]=(0,Rg.useState)(null),[s,a]=(0,Rg.useState)(null);return(0,Rg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,u=c.createElement("style");u.dataset.studio="",u.textContent=yue,c.head.append(u);let f=iP(d,b=>i(w=>w?.page===t&&w.height===b?w:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(x),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),x=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(x),f(),u.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var Rg,L1,gue,hue,Nl,xs,yue,Zc=p(()=>{"use strict";Rg=l(H(),1),L1=640,gue=2e4,hue=/(-?\d*\.?\d+)[sld]?vh\b/g,Nl=e=>e?.ownerDocument.defaultView?.frameElement;xs="var(--studio-line, 1.5px)",yue=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; touch-action: pan-x pan-y; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${xs} solid var(--studio-blue) !important; outline-offset: calc(${xs} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${xs} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${xs} * 2);
	}
	.is-root-container [data-sp-record] { cursor: pointer; }
	.is-root-container [data-sp-record]:is(:hover, :focus-visible) { outline: 2px solid var(--wp-admin-theme-color, #3858e9); outline-offset: 3px; }
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${xs} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${xs} * 2) !important;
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
	.is-root-container [data-studio-chosen] { outline: ${xs} solid var(--studio-blue) !important; outline-offset: calc(${xs} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	/* Notes have a panel of their own. The page keeps its width while they are open. */
	:root:root { padding-inline-end: 0 !important; min-height: 0 !important; }
	/* A name over a caret covers the line above it. The studio puts a face in the margin. */
	.collaborators-overlay-user-label, .collaborators-overlay-block-label-anchor { display: none !important; }
	.is-root-container [data-studio-noted] { outline: calc(${xs} * 1.3) dashed var(--studio-blue) !important; outline-offset: calc(${xs} * 2) !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function DK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(LK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(Eg)&&Tg(o))?n:[]}function sP(e,t){let n=DK(e);if(n.length)return n.flatMap((r,i)=>sP(r,`${t}.${i}`));let o=ti((Tg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function BK(e){if(e?.matches(".sp-react-island-canvas")){let o=Array.from(e.querySelectorAll(Eg)).filter(r=>{let i=r.getBoundingClientRect();return i.height>0&&i.bottom>0&&i.right>0});if(o.length)return o.map((r,i)=>({key:"heading"+i,element:r,name:r.innerText.replace(/\s+/g," ").trim()})).filter(r=>r.name)}for(;e?.children.length===1&&!e.children[0].matches(Eg);)e=e.children[0];let t=Array.from(e?.children??[]).filter(LK),n=t.filter(Tg);return e&&DK(e).length?sP(e,"drawn"):(n.length?n:t).flatMap((o,r)=>sP(o,"drawn"+r))}function Sue(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&aP(o))?n:[]}function lP(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>vue.test(f)&&typeof m=="string"&&ti(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(ti(i));let a=Sue(e);if(a.length)return a.flatMap(f=>lP(f,t));let d=ti(aP(e)?.attributes.content)||VK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),u=c&&Tg(c);return s(ti(u?.textContent)||ti(n.alt)||ws(r,!0))}var AK,Cg,wue,ws,ti,Eg,vue,Tg,OK,LK,aP,VK,Pg=p(()=>{"use strict";AK=l(Si(),1),Cg=l(Pe(),1),wue={"core/paragraph":()=>(0,Cg.__)("Text","spacepress-admin"),"core/image":()=>(0,Cg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,Cg.__)("Buttons","spacepress-admin")},ws=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,Cg.__)("Section","spacepress-admin"):wue[e]?.()??(0,AK.getBlockType)(e)?.title??e,ti=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},Eg="h1, h2, h3, h4",vue=/^(title|heading|headline|name)$/i,Tg=e=>e.matches(Eg)?e:e.querySelector(Eg),OK=e=>{let t=Tg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=ti(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},LK=e=>e.getBoundingClientRect().height>0;aP=e=>e.name==="core/heading"&&ti(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??aP(n),void 0),VK=e=>ti(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||VK(n),"")});function jK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function D1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?ba(dP,o):[];return i.push(...[...ba(".studio-zoom",o),...ba(_ue)].filter(s=>s.left<t.right+eu&&s.right>t.left-eu)),{top:Math.max(r.top,...ba(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+eu,bottom:Math.min(r.bottom,jK(),...i.map(({top:s})=>s))-eu,left:Math.max(r.left,...(n?[]:ba(".studio-outline",o)).map(({right:s})=>s))+eu,right:Math.min(r.right,...(n?[]:ba(dP,o)).map(({left:s})=>s))-eu}}function cP(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function zK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,FK.useSelect)(m=>m(HK.store).getSelectedBlockClientId(),[]),s=(0,Ri.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,Ri.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,Ri.useCallback)(()=>{let m=a.current,{clientId:g,narrow:h}=s.current,x=Nl(n),b=g&&n?.querySelector(`[data-block="${g}"]`),w=b&&(b.querySelector("[data-studio-chosen]")??b);if(!n||!t||!x||!w||m.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let{outer:y,scale:_}=ys(x),v=({left:D,right:V,top:B,bottom:U})=>({left:y.left+D*_,right:y.left+V*_,top:y.top+B*_,bottom:y.top+U*_}),S=v(w.getBoundingClientRect()),R=kue(n,b),{x:P,y:C}=m.point,I=R?v(R):m.mode==="pointer"?v({left:P-2,right:P+2,top:C-12,bottom:C+12}):null,A=ba(".studio-block-tools",t),k={left:Math.min(S.left,...A.map(({left:D})=>D)),right:S.right,top:Math.min(S.top,...A.filter(({bottom:D})=>D<=S.top+2).map(({top:D})=>D)),bottom:S.bottom},M=D1(t,k,h);if(M.bottom-M.top<24)return;let N=m.mode==="field"&&(S.top<M.top||S.bottom>M.bottom)?S.top-M.top-Math.max(0,(M.bottom-M.top-(S.bottom-S.top))/2):m.mode==="pointer"&&I?cP(I.top,I.bottom,M.top,M.bottom,[I.top,I.bottom]):cP(k.top,k.bottom,M.top,M.bottom,I?[I.top,I.bottom]:[k.top,k.top+M.bottom-M.top]),L=k.right-k.left>M.right-M.left?S:k,T=m.mode==="pointer"&&I?I:L,O=cP(T.left,T.right,M.left,M.right,I?[I.left,I.right]:[T.left,T.left+M.right-M.left]);if(O>1&&s.current.makeRoom()&&(O=0),Math.abs(N)<1&&Math.abs(O)<1)return;let F=m.mode==="caret"||h||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:N,left:O,behavior:F?"instant":"smooth"})},[n,t]),c=(0,Ri.useCallback)((m,g)=>{let h=a.current;performance.now()<h.quiet||(h.mode=m,clearTimeout(h.timer),h.timer=window.setTimeout(d,g))},[d]);return(0,Ri.useEffect)(()=>{let m=a.current;m.browsing=!1,m.follow=performance.now()+1500,!(!e||!i||m.down||performance.now()-m.pressed<tu)&&c("block",tu)},[e,i,c]),(0,Ri.useEffect)(()=>{if(!e||!n||!t)return;let m=n.ownerDocument,g=a.current,h=()=>{g.down=!1,g.browsing=!0,g.follow=0,clearTimeout(g.timer)},x=C=>{C.target instanceof Element&&C.target.closest(".studio-drag")&&h()},b=C=>{Object.assign(g,{down:!0,browsing:!1,pressed:performance.now(),point:{x:C.clientX,y:C.clientY},follow:0}),clearTimeout(g.timer)},w=()=>{g.down&&(g.down=!1,c("pointer",tu))},y=()=>{g.browsing=!1,g.follow=performance.now()+1500,g.pressed=-1/0},_=()=>{g.down||performance.now()>g.follow||performance.now()-g.pressed<tu||c("caret",0)},v=()=>{y(),_()},S=new AbortController,{signal:R}=S,P={capture:!0,signal:R};window.addEventListener("pointerdown",x,P),m.addEventListener("pointerdown",b,P);for(let C of[m,window])C.addEventListener("pointerup",w,P),C.addEventListener("pointercancel",h,P);m.addEventListener("keydown",y,P),m.addEventListener("input",v,P),m.addEventListener("selectionchange",_,{signal:R});for(let C of[m,t])C.addEventListener("touchmove",h,{passive:!0,signal:R}),C.addEventListener("wheel",h,{passive:!0,signal:R});return()=>{clearTimeout(g.timer),S.abort()}},[e,n,t,c]),(0,Ri.useEffect)(()=>{let m=t?.parentElement;if(!e||!t||!m)return;let g=document.documentElement,h=a.current,x=()=>{let{narrow:S}=s.current,R=S?ba(dP,m)[0]:void 0,P=ba(".studio-zoom",m)[0],C=Math.max(0,window.innerHeight-jK());if(m.toggleAttribute("data-keyboard",C>80),g.style.setProperty("--studio-keyboard",C+"px"),g.style.setProperty("--studio-below",Math.round(C+(R?.height??(S&&P?P.height+10:0)))+"px"),h.down||h.browsing)return;let I=performance.now()-h.pressed<2*tu,A=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(I&&!S?"pointer":A&&!I?"caret":"block",I?tu:30)},b=new ResizeObserver(x),w=()=>{b.disconnect();for(let S of m.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))b.observe(S)},y=new MutationObserver(w);y.observe(m,{childList:!0}),w();let _=document.querySelector(".spacepress-admin-notices__snackbar"),v=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&x()});return _&&v.observe(_,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",x),window.visualViewport?.addEventListener("scroll",x),()=>{b.disconnect(),y.disconnect(),v.disconnect(),window.visualViewport?.removeEventListener("resize",x),window.visualViewport?.removeEventListener("scroll",x),g.style.removeProperty("--studio-keyboard"),g.style.removeProperty("--studio-below")}},[e,t,n,c]),{hush:(0,Ri.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[]),revealField:()=>{n?.querySelector("[data-studio-chosen]")&&(Object.assign(a.current,{quiet:0,browsing:!1,pressed:-1/0}),c("field",0))}}}function kue(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var Ri,HK,FK,eu,tu,dP,_ue,ba,pP=p(()=>{"use strict";Ri=l(H(),1),HK=l(tn(),1),FK=l(Te(),1);Zc();eu=8,tu=340,dP=".studio-inspector, .studio-notes",_ue=".spacepress-admin-notices__snackbar .components-snackbar",ba=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as uP}from"@wordpress/a11y";function UK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let u=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return u?.width&&u.height?u:null},a=[],d=c=>{let u=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=u.indexOf(n);if(c&&!u.length){let g=s(c),h=g&&ug(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}u.forEach((g,h)=>{let x=s(g),b=w=>{if(!x)return;let y=m>=0&&(h===m||(w==="before"?h===m+1:h===m-1)),_=y?null:ug(e,g,n,w);if(!y&&!_)return;let v=w==="after";a.push({to:_,beside:g,position:w,line:f?{x:v?x.right+4:x.left-4,y:x.top,width:0,height:x.height}:{x:x.left,y:Math.max(2,v?x.bottom+6:x.top-6),width:x.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===u.length-1&&h!==m&&b("after")})};return d(""),a}function Rue(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function Cue(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function $K({body:e,index:t,clientId:n,label:o}){let r=(0,B1.useSelect)(mP.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,B1.useDispatch)(mP.store),[c,u]=(0,ni.useState)(null),[f,m]=(0,ni.useState)(null),g=(0,ni.useRef)(null),h=(0,ni.useRef)(null),x=(0,ni.useRef)(null),b=(0,ni.useRef)(null),w=Nl(e),y=k=>{b.current=k,m(k)},_=k=>{let M=k?b.current?.to:null;x.current=null,s(),u(null),y(null),M&&(a([n],r.getBlockRootClientId(n)??"",M.root,M.index),d(n,null),uP((0,Ci.__)("Block moved.","spacepress-admin")))},v=(0,ni.useRef)(_);v.current=_,(0,ni.useEffect)(()=>{if(!c)return;let k=document.querySelector(".studio");k?.setAttribute("data-dragging",c);let M=L=>{L.key==="Escape"&&(L.preventDefault(),L.stopImmediatePropagation(),v.current(!1),uP((0,Ci.__)("The block stays where it was.","spacepress-admin")))},N=e.ownerDocument;return window.addEventListener("keydown",M,!0),N.addEventListener("keydown",M,!0),()=>{k?.removeAttribute("data-dragging"),window.removeEventListener("keydown",M,!0),N.removeEventListener("keydown",M,!0)}},[c,e]),(0,ni.useEffect)(()=>{let k=document.querySelector(".studio-stage");if(c!=="pointer"||!k||!w)return;let M=!!k.closest("[data-narrow]"),N=[],L=-1/0,T=!M,O=requestAnimationFrame(function F(D){let V=x.current;if(!V)return;let{outer:B,scale:U}=ys(w);D-L>300&&(N=UK(r,e,n),L=D);let W=(V.y-B.top)/U,q=Cue(Rue(r,e,n,W)?N.filter(({to:he})=>he):N,(V.x-B.left)/U,W);if((q?.beside!==b.current?.beside||q?.position!==b.current?.position||q?.line.y!==b.current?.line.y||q?.line.x!==b.current?.line.x)&&y(q),g.current){let{offsetWidth:he,offsetHeight:ee}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(V.x,window.innerWidth-he-28))}px, ${Math.min(V.y,window.innerHeight-ee-28)}px)`}let{top:z,bottom:$}=D1(k,{left:V.x,right:V.x},M),X=Math.min(90,($-z)/6);(V.from.y<$-X||V.y<$-X)&&(T=!0);let J=V.y<z+X?V.y-z-X:T&&V.y>$-X?V.y-$+X:0;J&&k.scrollBy(0,Math.max(-14,Math.min(14,J/4))),O=requestAnimationFrame(F)});return()=>cancelAnimationFrame(O)},[c,e,r,n,w]);function S(k){if(k.button!==0||!k.isPrimary)return;k.currentTarget.setPointerCapture(k.pointerId);let M={x:k.clientX,y:k.clientY};x.current={id:k.pointerId,...M,from:M}}function R(k){let M=x.current;M?.id===k.pointerId&&(Object.assign(M,{x:k.clientX,y:k.clientY}),!(c||Math.hypot(M.x-M.from.x,M.y-M.from.y)<4)&&(u("pointer"),i([n])))}function P(k,M){x.current?.id===k.pointerId&&(c?_(M):x.current=null)}function C(k){if(c==="pointer")return;let M={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[k.key];if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),c)return _(!0)}else if(!M||!c)return;k.preventDefault(),k.stopPropagation();let N=UK(r,e,n),L=b.current?N.findIndex(({beside:O,position:F})=>O===b.current.beside&&F===b.current.position):N.findIndex(({to:O})=>!O),T=N[Math.min(N.length-1,Math.max(0,L+(M??0)))];T&&(u("keys"),y(T),A(T),uP(T.to?I(T):(0,Ci.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function I({beside:k,position:M}){let N=e.querySelector(`[data-block="${k}"]`),L=N&&OK(N)||ws(r.getBlockName(k),!r.getBlockRootClientId(k));return(0,Ci.sprintf)({before:(0,Ci.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,Ci.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,Ci.__)("After \u201C%s\u201D","spacepress-admin")}[M],L)}function A({line:k}){let M=document.querySelector(".studio-stage");if(!M||!w)return;let{outer:N,scale:L}=ys(w),{top:T,bottom:O}=D1(M,{left:N.left,right:N.right},!!M.closest("[data-narrow]")),F=N.top+k.y*L;(F<T+20||F>O-20)&&M.scrollBy({top:F-(T+O)/2,behavior:"instant"})}return(0,vs.jsxs)(vs.Fragment,{children:[(0,vs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,Ci.__)("Drag to move","spacepress-admin"),"aria-description":(0,Ci.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:S,onPointerMove:R,onPointerUp:k=>P(k,!0),onPointerCancel:k=>P(k,!1),onKeyDown:C,onBlur:()=>{c==="keys"&&_(!1)},children:(0,vs.jsx)(WK.Icon,{icon:gC,size:16})}),c==="pointer"&&(0,fP.createPortal)((0,vs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,vs.jsx)("small",{children:I(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,fP.createPortal)((0,vs.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:gP(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var ni,fP,mP,WK,B1,Ci,vs,gP,GK=p(()=>{"use strict";ni=l(H(),1),fP=l(Er(),1),mP=l(tn(),1),WK=l(nt(),1),B1=l(Te(),1),Ci=l(Pe(),1);Ge();GT();Zc();Pg();pP();vs=l(E(),1),gP=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Tue(e,t,n){let[o,r]=(0,V1.useState)(null),i=(0,nu.useSelect)(s=>t?s(Ig.store).getBlocks():null,[t]);return(0,V1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:u,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===u&&h.y===f&&h.width===m&&h.height===g?h:{x:u,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Pue(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Iue({body:e,clientId:t,close:n}){let o=(0,nu.useSelect)(Ig.store),{insertBlock:r}=(0,nu.useDispatch)(Ig.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,xa.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let u=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,xa.createBlock)("core/buttons",{},[(0,xa.createBlock)("core/button")]):c==="core/group"?(0,xa.createBlock)(c,{layout:{type:"default"}},[(0,xa.createBlock)("core/heading"),(0,xa.createBlock)("core/paragraph")]):(0,xa.createBlock)(c,u&&window.spInline?.empty({...u,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),Pue(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,hr.jsxs)(oi.NavigableMenu,{role:"menu","aria-label":(0,Ss.__)("Add below","spacepress-admin"),children:[(0,hr.jsx)(oi.MenuGroup,{children:Eue.filter(({name:c,top:u})=>s(c)&&(!u||!i)).map(({name:c,label:u,icon:f})=>(0,hr.jsx)(oi.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:u()},c))}),a.length>0&&(0,hr.jsx)(oi.MenuGroup,{label:(0,Ss.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,hr.jsx)(oi.MenuItem,{onClick:()=>d(c),children:ws(c)},c))})]})}function H1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,nu.useSelect)(f=>{let m=f(Ig.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",x=g?m.getBlockRootClientId(g):null;return{clientId:g,root:x,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(x??void 0)}},[]),c=Tue(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let u=ws(s,i==="");return(0,hr.jsxs)("div",{role:"toolbar","aria-label":u,className:"studio-block-tools",style:c?gP(t,c):void 0,children:[d&&(0,hr.jsx)(oi.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,hr.jsx)("button",{type:"button","aria-label":(0,Ss.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,hr.jsx)(oi.Icon,{icon:bc,size:16})}),renderContent:({onClose:f})=>(0,hr.jsx)(Iue,{body:e,clientId:r,close:f})}),a&&(0,hr.jsx)($K,{body:e,index:t,clientId:r,label:u},r)]})}var V1,Ig,xa,oi,nu,Ss,hr,Eue,hP=p(()=>{"use strict";V1=l(H(),1),Ig=l(tn(),1),xa=l(Si(),1),oi=l(nt(),1),nu=l(Te(),1),Ss=l(Pe(),1);Ge();GK();Pg();fs();hr=l(E(),1),Eue=[{name:"core/heading",label:()=>(0,Ss.__)("Heading","spacepress-admin"),icon:nY,top:!1},{name:"core/paragraph",label:()=>(0,Ss.__)("Text","spacepress-admin"),icon:oY,top:!1},{name:"core/button",label:()=>(0,Ss.__)("Button","spacepress-admin"),icon:WR,top:!1},{name:"core/image",label:()=>(0,Ss.__)("Picture","spacepress-admin"),icon:Xs,top:!1},{name:"core/group",label:()=>(0,Ss.__)("Section","spacepress-admin"),icon:g5,top:!0},{name:"core/icon",label:()=>(0,Ss.__)("Icon","spacepress-admin"),icon:lp,top:!1}]});import{unlock as Nue}from"@spacepress-admin/admin-toolkit";function XK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&Ru(),i=`${t}/${n}`,s=(0,yP.useSelect)(R=>R(xP.store).getCurrentUser()?.id,[]),a=(0,yP.useSelect)(R=>r?wP(R(xP.store),t,n):void 0,[r,t,n]),[d,c]=(0,Ln.useState)([]),[u,f]=(0,Ln.useState)([]),[m,g]=(0,Ln.useState)(()=>!A0(i));(0,Ln.useEffect)(()=>{let R=()=>g(!A0(i));return R(),As(R)},[i]);let h=(0,Ln.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||u.length>0,(0,Ln.useEffect)(()=>(I0(r&&m?i:null),()=>I0(null)),[r,m,i]);let x=(0,Ln.useRef)(null),b=(0,Ln.useRef)(()=>{});(0,Ln.useEffect)(()=>{if(!r||!Number(n))return c([]);let R=0,P=!0,C=async()=>{clearTimeout(R);let k=h.current.busy?YK:Mue;try{let{allowed:M,people:N,versions:L}=await bP(Number(n));if(!P)return;M||lh(i),c(N),OI(N.map(({tab:T})=>T)),N.length&&(k=YK),x.current!==null&&x.current!==L&&h.current.onVersions(),x.current=L}catch(M){if(!P)return;let N=Aue(M);if(N===404)return;(N===401||N===403)&&lh(i),c([])}document.visibilityState==="visible"&&(R=window.setTimeout(()=>void C(),k))},I=()=>{document.visibilityState==="visible"&&C()},A=()=>void bP(0,!0).catch(()=>{});return b.current=I,C(),document.addEventListener("visibilitychange",I),window.addEventListener("pagehide",A),()=>{P=!1,clearTimeout(R),document.removeEventListener("visibilitychange",I),window.removeEventListener("pagehide",A)}},[r,n,i]),(0,Ln.useEffect)(()=>r?()=>void bP(0).catch(()=>{}):void 0,[r]);let w=r&&m&&a==="connected",y=(0,Ln.useRef)(new Map),_=(0,Ln.useCallback)(()=>{let R=w?Aa(i,s):[],P=!1;for(let{client:I,shared:A}of R)P||=y.current.has(I)&&y.current.get(I)!==A?.versions,y.current.set(I,A?.versions);P&&h.current.onVersions();let C=new Map;for(let{client:I,info:A}of R){let k=A.id??I;C.set(k,{user:k,name:A.name,avatar:A.avatar_urls?.["48"]??"",color:F1(k),page:i,here:!0})}f(I=>{let A=Array.from(C.values());return JSON.stringify(I)===JSON.stringify(A)?I:A})},[w,i,s]);(0,Ln.useEffect)(()=>(_(),As(_)),[_]);let v=u.length>0;(0,Ln.useEffect)(()=>{v&&b.current()},[v]);let S=[...u];if(r&&m)for(let{user:R,name:P,avatar:C,page:I}of d)R!==s&&!S.some(A=>A.user===R)&&S.push({user:R,name:P,avatar:C,color:F1(R),page:I,here:!1});return{access:m,people:S,me:s}}var Ln,KK,xP,yP,qK,F1,ou,Mue,YK,wP,bP,Aue,Ng=p(()=>{"use strict";Ln=l(H(),1),KK=l(lo(),1),xP=l(vt(),1),yP=l(Te(),1);Jo();qK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],F1=e=>qK[e%qK.length],ou=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",Mue=12e3,YK=5e3,wP=(e,t,n)=>Nue(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,bP=(e,t=!1)=>(0,KK.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Su,post:e},keepalive:t}),Aue=e=>e?.data?.status});function JK({person:e,size:t=22}){let[n,o]=(0,ZK.useState)(!1);return(0,ro.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":ou(e.color)},children:e.avatar&&!n?(0,ro.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function j1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,ro.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,Dn.sprintf)((0,Dn.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,ro.jsx)(JK,{person:o,size:16},o.user)),n.length>3&&(0,ro.jsxs)("small",{children:["+",n.length-3]})]}):null}function QK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,Dn.__)("Another page","spacepress-admin");return(0,ro.jsx)(ya.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,ro.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,Dn.sprintf)((0,Dn._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,ro.jsx)(JK,{person:d},d.user)),e.length>3&&(0,ro.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,ro.jsxs)(ya.NavigableMenu,{role:"menu","aria-label":(0,Dn.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,ro.jsxs)(ya.MenuGroup,{label:(0,Dn.sprintf)((0,Dn.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,ro.jsx)(ya.MenuItem,{onClick:()=>{s(),o(a)},children:(0,Dn.sprintf)((0,Dn.__)("Go to %s","spacepress-admin"),a.name)}),(0,ro.jsx)(ya.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,Dn.sprintf)((0,Dn.__)("Stop following %s","spacepress-admin"),a.name):(0,Dn.sprintf)((0,Dn.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,ro.jsx)("p",{className:"studio-hint",children:(0,Dn.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var ZK,ya,Dn,ro,z1=p(()=>{"use strict";ZK=l(H(),1),ya=l(nt(),1),Dn=l(Pe(),1);Ng();ro=l(E(),1)});function U1(){return(0,nX.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,tX.__)("Unsaved changes","spacepress-admin")})}function Oue(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function eX(e){let t=new Map(Object.entries(window.spContentBlocks??{}).map(([n,o])=>[o.reactIsland,n]));for(let n of e.querySelectorAll("[data-sp-react-island][data-sp-props]:not([data-sp-ssr])")){let o=t.get(n.dataset.spReactIsland);if(!o||!n.isConnected)continue;let r=n.querySelector(":scope > sp-slot");if(Array.from(n.childNodes).some(a=>a!==r&&(a.nodeType===Node.ELEMENT_NODE||a.textContent?.trim())))continue;let i;try{i=JSON.parse(n.dataset.spProps??"")}catch{continue}let s=gT(e,o,i,!!r);if(s){if(r){let a=s.querySelector("sp-slot[data-sp-children]");if(!a&&(r.childElementCount||r.textContent?.trim()))continue;a?.replaceWith(r)}n.replaceChildren(s),n.setAttribute("data-sp-ssr","1")}}}function W1({page:e,copy:t,editorBody:n,onLoad:o,...r}){let i=t&&"html"in t,s=(0,Mg.useRef)(null);return(0,Mg.useEffect)(()=>{let a=s.current;if(!a||!n)return;let d=n.ownerDocument.documentElement,c=[],u=()=>{let f=a.contentDocument;f?.body?.classList.contains("spacepress-app")&&(d.classList.remove(...c),c=Array.from(f.documentElement.classList).filter(m=>!d.classList.contains(m)),d.classList.add(...c))};return u(),a.addEventListener("load",u),()=>{a.removeEventListener("load",u),d.classList.remove(...c)}},[n,e.saved,i,t&&"version"in t?t.version:null]),(0,Mg.useEffect)(()=>{if(i)return;let a=()=>{let d=s.current?.contentDocument;d?.readyState==="complete"&&eX(d)};return window.addEventListener("sp:react-block-ready",a),()=>window.removeEventListener("sp:react-block-ready",a)},[i]),(0,oX.createElement)("iframe",{...r,ref:s,key:i?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...i?{srcDoc:t.html}:{src:Oue(e,t)},onLoad:a=>{let d=a.currentTarget;!i&&d.contentDocument&&eX(d.contentDocument),o?.(d)}})}var Mg,tX,nX,oX,$1=p(()=>{"use strict";Mg=l(H(),1),tX=l(Pe(),1);Lo();nX=l(E(),1),oX=l(H(),1)});function Due({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,iX.useDispatch)(sX.store),r=e.path===null?"":e.link,i=(0,rX.useCopyToClipboard)(r,()=>void o((0,io.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,jt.jsxs)("div",{className:"studio-board__tools",children:[(0,jt.jsx)(bt,{icon:op,size:16,label:(0,io.sprintf)((0,io.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,jt.jsx)(bt,{ref:i,icon:tm,size:16,label:(0,io.sprintf)((0,io.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,jt.jsx)(_s.DropdownMenu,{icon:qC,label:(0,io.sprintf)((0,io.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,jt.jsxs)(_s.MenuGroup,{children:[r&&(0,jt.jsx)(_s.MenuItem,{icon:Qi,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,io.__)("Open live page","spacepress-admin")}),(0,jt.jsx)(_s.MenuItem,{icon:op,iconPosition:"left",onClick:()=>{s(),t()},children:(0,io.__)("Preview","spacepress-admin")}),n&&(0,jt.jsx)(_s.MenuItem,{icon:cr,iconPosition:"left",onClick:()=>{s(),n()},children:(0,io.__)("Page settings","spacepress-admin")})]})})]})}function Bue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:u,open:f,preview:m,openTools:g}){let{body:h}=cn(),[x,b]=(0,Ml.useState)(L1),w=(0,Ml.useRef)(void 0);(0,Ml.useEffect)(()=>()=>w.current?.(),[]);let y=s??x;return(0,Ml.useEffect)(()=>u(e.key,y),[u,e.key,y]),(0,jt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:Lue(t,y),"aria-label":e.title,children:[(0,jt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,jt.jsx)(_s.Icon,{icon:es,size:15}),(0,jt.jsx)("span",{className:"studio-board__name",title:e.title,children:!a&&e.path&&!o?e.path:e.title}),d&&(0,jt.jsx)(U1,{}),(0,jt.jsx)(j1,{people:c,page:e.key}),e.path===null&&(0,jt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,io.__)("Scheduled","spacepress-admin"):(0,io.__)("Draft","spacepress-admin")}),a&&(0,jt.jsx)(Due,{page:e,preview:m,openTools:i?g:void 0})]}),(0,jt.jsxs)("div",{className:"studio-board__sheet",children:[(0,jt.jsx)(W1,{page:e,copy:n,editorBody:i?h:null,inert:"true","aria-hidden":!0,style:{width:r,height:x},onLoad:_=>{w.current?.(),w.current=iP(_,b)}}),(!i||!a)&&(0,jt.jsx)("button",{type:"button",onClick:_=>{let v=_.currentTarget.getBoundingClientRect();f(_.detail?(_.clientY-v.top)/v.height*y:0)},"aria-label":(0,io.sprintf)((0,io.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function aX({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:u,preview:f,openTools:m}){let{pages:g,key:h,unsaved:x}=e,b=(0,Ml.useRef)(new Map),w=y=>((!i||y.key!==h||!b.current.has(y.key))&&b.current.set(y.key,a(y)),b.current.get(y.key)??null);return(0,jt.jsx)(jt.Fragment,{children:g.map((y,_)=>(o||y.key===h)&&(0,jt.jsx)(Bue,{page:y,index:o?_:0,copy:w(y),home:y.path!==null&&y.path===t,width:r,active:y.key===h,editorHeight:y.key===h?s:void 0,editable:n.editable,unsaved:x.has(y.key),people:d,onHeight:c,open:v=>u(y,_,v),preview:()=>f(y),openTools:m},y.key))})}var Ml,_s,rX,iX,io,sX,jt,Lue,lX=p(()=>{"use strict";Ml=l(H(),1),_s=l(nt(),1),rX=l(ar(),1),iX=l(Te(),1),io=l(Pe(),1);Ge();sX=l(xo(),1);z1();Zr();$1();Zc();fs();jt=l(E(),1),Lue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as Vue}from"@spacepress-admin/admin-toolkit";function dX({versions:e,close:t}){let[n]=(0,Ag.useState)(e.draft),[o,r]=(0,Ag.useState)(()=>e.versions.find(({id:u})=>u===n?.id)?.chat??[]),[i,s]=(0,Ag.useState)(!1),[a,d]=(0,Ag.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,cX.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(u){d(Vue(u,(0,wa.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,va.jsxs)(Sa.Modal,{title:(0,wa.sprintf)((0,wa.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,va.jsx)("p",{children:(0,wa.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,va.jsx)(Sa.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:u,title:f})=>(0,va.jsx)(Sa.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,wa.__)("(no title)","spacepress-admin"),checked:o.includes(u),disabled:i,onChange:m=>r(m?[...o,u]:o.filter(g=>g!==u))},u)),(0,va.jsxs)("footer",{children:[(0,va.jsx)(Sa.Button,{variant:"tertiary",onClick:t,children:(0,wa.__)("Cancel","spacepress-admin")}),(0,va.jsx)(Sa.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,wa.__)("Use these pages","spacepress-admin")})]})]})}var Ag,cX,Sa,wa,va,pX=p(()=>{"use strict";Ag=l(H(),1),cX=l(lo(),1),Sa=l(nt(),1),wa=l(Pe(),1),va=l(E(),1)});import{unlock as Hue}from"@spacepress-admin/admin-toolkit";function Fue(){let e=(0,gX.useSelect)(n=>n(G1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!uX)return null;let t=e.split(" ");return(0,It.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,It.jsx)(uX.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function hX({notes:e}){return e.supported?(0,It.jsx)(bt,{icon:mC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,Yt.sprintf)((0,Yt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,Yt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,It.jsx)("small",{children:e.waiting})}):null}function bX({notes:e,comments:t,room:n}){let[o,r]=(0,fX.useState)("notes");return e.open?(0,It.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,Yt.__)("Notes and comments","spacepress-admin"),children:[(0,It.jsxs)("header",{children:[t?(0,It.jsx)(da,{label:(0,Yt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,Yt.__)("Editor notes","spacepress-admin"),content:(0,Yt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,Yt.__)("Page comments","spacepress-admin"),content:(0,Yt.__)("Page comments","spacepress-admin")}]}):(0,It.jsx)("strong",{children:(0,Yt.__)("Editor notes","spacepress-admin")}),(0,It.jsx)(bt,{icon:Gs,label:(0,Yt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,It.jsxs)("div",{className:"studio-notes__comments",children:[(0,It.jsx)("p",{children:(0,Yt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,It.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,It.jsx)(mX.Icon,{icon:Qi,size:16}),(0,Yt.__)("Open page comments","spacepress-admin")]})]}):(0,It.jsxs)(It.Fragment,{children:[(0,It.jsx)("p",{className:"studio-hint",children:(0,Yt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,It.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,It.jsxs)("p",{children:[(0,Yt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,It.jsx)("div",{children:(0,It.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,Yt.__)("Attach to what is selected","spacepress-admin"):(0,Yt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,It.jsx)("p",{className:"studio-hint",children:(0,Yt.sprintf)((0,Yt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,It.jsx)("p",{className:"studio-hint",children:(0,Yt.__)("About the whole page.","spacepress-admin")}),(0,It.jsx)(Fue,{}),!e.total&&(0,It.jsx)("p",{className:"studio-hint",children:(0,Yt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,It.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var fX,G1,mX,gX,Yt,It,uX,vP=p(()=>{"use strict";to();fX=l(H(),1),G1=l(tn(),1),mX=l(nt(),1),gX=l(Te(),1),Yt=l(Pe(),1);Ge();fs();It=l(E(),1),{NoteIconSlotFill:uX}=Hue(G1.privateApis)});function ru(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function jue(e,{doc:t,Y:n},o){let r=e.select(_P.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let u=s&&c<s.length?s.get(c):void 0;if(!s||!u)return null;if(d===a.length-1)return i&&u.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=u.get("innerBlocks")}return null}function wX(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!SP(a.get(0))){let m=s.type;for(;m&&!(SP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=xX(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!SP(m))break;a=m.parent,d=xX(a,m)}let u=e.select(_P.store),f="";for(let m of c){let g=u.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&u.getBlockName(f)!==o?null:f}function xX(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function kP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&jue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(iu),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:Og(d)},x:yX(o,c.left,c.width),y:yX(r,c.top,c.height)}}function Y1(e,t,n,{block:o,name:r,field:i}){let s=wX(e,t,o,r),a=s&&Lg(n,s);return a?i===void 0?a:ru(a,i):null}function Dg(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?wX(e,t,o):n?.startEndpoint?Dg(e,t,n.startEndpoint):null}function EP(e,{field:t,words:n,length:o}){if(!t)return null;let r=ru(e,t),i=RP(t);if(!i||!n||q1(r)===n)return r;let[,s,,a=""]=i,d=CP(e,s),c=Array.from({length:d},(u,f)=>ru(e,`${s}.${f}${a}`)).filter(u=>q1(u)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var _P,iu,Og,Lg,SP,yX,q1,RP,CP,Bg=p(()=>{"use strict";_P=l(tn(),1),iu="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",Og=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";Lg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);SP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;yX=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;q1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),RP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),CP=(e,t)=>new Set(Array.from(e.querySelectorAll(iu),n=>Og(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function SX(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function Gue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let u of o.getClientRects())if(i>=u.left&&i<=u.right&&r>=u.top&&r<=u.bottom)return!0}}return!1}function kX({page:e,body:t,stage:n,me:o}){let r=(0,K1.useRef)(null),i=(0,_X.useRegistry)();return(0,K1.useEffect)(()=>{let s=r.current,a=Nl(t);if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),u=0,f=0,m=(w,y)=>{let _=su("studio-pointer",s);_.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${zue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=su("studio-pointer__name",_),S=su("studio-beside",s),R=su("studio-face",S),P=su("studio-beside__name",S),C=su("studio-their-field",s);v.textContent=P.textContent=S.title=w,R.textContent=Array.from(w)[0]?.toUpperCase()??"";for(let I of[_,S,C])I.style.setProperty("--person",y),I.style.setProperty("--person-ink",ou(y));return{pointer:_,flag:v,badge:S,label:P,field:C,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=w=>{for(let y of[w.pointer,w.badge,w.field])y.remove()};function h(w){u=0;let y=Zo(e),_=y?Aa(e,o):[];for(let[T,O]of d)_.some(F=>F.client===T)||(g(O),d.delete(T));if(!y||!_.length)return;let v=Math.min(.05,f?(w-f)/1e3:.016);f=w;let S=s.getBoundingClientRect(),{outer:R,scale:P}=ys(a),C=n.getBoundingClientRect(),I=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],T=>T.getBoundingClientRect()).filter(T=>T.width&&T.top<C.top+200),A=Array.from(n.querySelectorAll(".studio-board"),T=>T.getBoundingClientRect()).filter(T=>T.left>R.right),k=Math.min(C.right,...[...I,...A].map(T=>T.left)),M=k-R.right,N=T=>{let F=(T&&Y1(i,y,t,T))?.getBoundingClientRect();return F&&F.width?{left:R.left+F.left*P,top:R.top+F.top*P,width:F.width*P,height:F.height*P}:null},L=new Map;for(let{client:T,info:O,shared:F,selection:D}of _){let V=F1(O.id??T),B=d.get(T);B||d.set(T,B=m(O.name,V));let U=N(F?.pointer);if(U&&F?.pointer){let X=U.left+U.width*F.pointer.x-S.left,J=U.top+U.height*F.pointer.y-S.top,he=JSON.stringify(F.pointer);if(he!==B.anchor){B.anchor=he,B.moved=w;let xe=B.flag.offsetWidth;B.side=Uue.find(([ke,de,ve])=>{let ie=X+S.left+(ke.endsWith("left")?de-xe:de),ye=J+S.top+ve;if(ie<C.left||ie+xe>k||ye<C.top)return!1;let ae=(re,fe)=>[(re-R.left)/P,(fe-R.top)/P],[Y,pe]=ae(ie,ye),[Q,Se]=ae(ie+xe,ye+20);return!Gue(t.ownerDocument,{left:Y,top:pe,right:Q,bottom:Se},5/P)})?.[0]??null,B.pointer.dataset.side=B.side??""}!B.shown||c.matches?Object.assign(B,{x:X,y:J,vx:0,vy:0,shown:!0}):([B.x,B.vx]=SX(B.x,B.vx,X,v),[B.y,B.vy]=SX(B.y,B.vy,J,v));let ee=B.y<C.top-S.top||B.y>C.bottom-S.top||B.x>C.right-S.left||B.x<0;B.pointer.hidden=ee,B.pointer.style.transform=`translate(${B.x}px, ${B.y}px)`,B.pointer.dataset.kind=F.touch?"touch":"mouse",B.pointer.toggleAttribute("data-named",B.side!==null&&w-B.moved<vX),B.pointer.toggleAttribute("data-resting",w-B.moved>Wue)}else B.pointer.hidden=!0,B.shown=!1;let W=N(F?.focus);B.field.hidden=!W,W&&Object.assign(B.field.style,{transform:`translate(${W.left-S.left-4}px, ${W.top-S.top-4}px)`,width:W.width+8+"px",height:W.height+8+"px"});let q=Dg(i,y,D),z=q?Lg(t,q)?.getBoundingClientRect():void 0,$=W??(z&&{left:0,top:R.top+z.top*P,width:0,height:z.height*P});if(q!==B.block&&(B.block=q,B.since=w),B.badge.hidden=!$,$){let X=Math.max(C.top+50,Math.min($.top,C.bottom-30)),J=$.top+$.height<C.top+50||$.top>C.bottom-20,he=Math.round($.top),ee=L.get(he)??0;L.set(he,ee+1),B.badge.hidden=J,B.badge.dataset.kind=M>=TP?"face":"bar",B.badge.toggleAttribute("data-named",M>=$ue&&w-B.since<vX),B.badge.style.transform=M>=TP?`translate(${R.right-S.left+5}px, ${X-S.top+ee*24}px)`:`translate(${(M>=6?R.right+2+ee*4:Math.max(C.left,R.left-5-ee*4))-S.left}px, ${$.top-S.top}px)`,B.badge.style.height=M>=TP?"":$.height+"px"}}u=requestAnimationFrame(h)}let x=()=>{u||=requestAnimationFrame(h)};x();let b=As(x);return()=>{b(),cancelAnimationFrame(u);for(let w of d.values())g(w)}},[e,t,n,o,i]),(0,RX.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var K1,_X,RX,zue,Uue,vX,Wue,TP,$ue,su,CX=p(()=>{"use strict";K1=l(H(),1),_X=l(Te(),1);Zc();Bg();Jo();Ng();RX=l(E(),1),zue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",Uue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],vX=1600,Wue=5e3,TP=28,$ue=92,su=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function TX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,X1.useRegistry)(),{createInfoNotice:d}=(0,X1.useDispatch)(EX.store),[c,u]=(0,Fo.useState)(null),{pages:f,key:m,open:g,loading:h}=n,x=c?e.find(({user:I})=>I===c.user):void 0,b=(0,Fo.useRef)({name:""});x&&(b.current.name=x.name);let w=(0,Fo.useCallback)(I=>{u(null),I&&d(I,{type:"snackbar",id:"studio-follow"})},[d]),y=(0,Fo.useCallback)((I,A)=>{let k=Zo(m),M=k&&Aa(m,t).find(({client:T,info:O})=>(O.id??T)===I);if(!k||!M||!o)return;let{view:N,pointer:L}=M.shared??{};for(let T of A?[N,L]:[L,N]){let O=T&&Y1(a,k,o,T)?.getBoundingClientRect();if(T&&O)return O.top+O.height*T.y;let F=Dg(a,k,M.selection),D=F?Lg(o,F)?.getBoundingClientRect():void 0;if(D)return D.top}},[m,t,o,a]);(0,Fo.useEffect)(()=>{c&&!x&&w((0,Vg.sprintf)((0,Vg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,x,w]);let _=x?.page,v=(0,Fo.useRef)(null);(0,Fo.useEffect)(()=>{if(!c||!_||_===m){v.current=null;return}if(v.current===_)return;let I=f.find(A=>A.key===_);I?(v.current=_,g(I)):h||w((0,Vg.__)("That page is not in this list.","spacepress-admin"))},[c,_,m,f,g,h,w]);let{show:S}=i,R=(0,Fo.useRef)(S);R.current=S,(0,Fo.useEffect)(()=>{if(!c||_!==m||!r)return;let I,A=()=>{let N=y(c.user,c.stay);N===void 0||I!==void 0&&Math.abs(N-I)<24||(I=N,R.current(s,N),c.stay||u(null))};A();let k=c.stay?0:window.setTimeout(()=>u(null),1500),M=As(A);return()=>{clearTimeout(k),M()}},[c,_,m,r,s,y]);let P=c?.stay?c.user:null,C=i.stage;return(0,Fo.useEffect)(()=>{if(P===null)return;let I=M=>{M instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(M.key)||w()},A=o?.ownerDocument,k=[window,A].filter(M=>!!M);for(let M of k)M.addEventListener("keydown",I,!0);for(let M of[C,A])for(let N of["wheel","touchmove","pointerdown"])M?.addEventListener(N,I,{capture:!0,passive:!0});return()=>{for(let M of k)M.removeEventListener("keydown",I,!0);for(let M of[C,A])for(let N of["wheel","touchmove","pointerdown"])M?.removeEventListener(N,I,!0)}},[P,o,C,w]),{following:P!==null&&x?x:null,go:({user:I})=>u({user:I,stay:!1}),follow:I=>I?u({user:I.user,stay:!0}):w()}}var Fo,X1,Vg,EX,PX=p(()=>{"use strict";Fo=l(H(),1),X1=l(Te(),1),Vg=l(Pe(),1),EX=l(xo(),1);Bg();Jo()});import{errorMessage as que,unlock as Yue}from"@spacepress-admin/admin-toolkit";function LX({on:e,postType:t,postId:n,body:o}){let r=(0,br.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,br.useDispatch)(OX.store),a=t===IX,d=(0,br.useSelect)(k=>{let M=e&&k(Hg.store).getPostType(t)?.supports?.editor;return Array.isArray(M)&&M.some(N=>N.notes)},[e,t]),c=(0,br.useSelect)(k=>O1(k)===J1,[])&&e&&d,u=(0,br.useSelect)(k=>d&&Number(n)?k(Hg.store).getEntityRecords("root","comment",NX(n)):null,[d,n]);(0,Wn.useEffect)(()=>{if(!d||!Number(n))return;let k=`${t}/${n}`,M=new Map,N=!0,L=()=>{let T=!1;for(let{client:O,shared:F}of Aa(k,void 0))T||=!N&&F?.notes!==void 0&&M.get(O)!==F.notes,M.set(O,F?.notes);N=!1,T&&r.dispatch(Hg.store).invalidateResolution("getEntityRecords",["root","comment",NX(n)])};return L(),As(L)},[d,t,n,r]);let f=(0,Wn.useMemo)(()=>(u??[]).filter(({parent:k,status:M})=>!k&&M!=="trash"),[u]),m=f.filter(({status:k})=>k==="hold").length,g=(0,br.useSelect)(k=>Yue(k(AX.store)).getSelectedNote?.(),[]),h=(0,Wn.useCallback)(k=>{let M=Qp(r);k?M.enableComplementaryArea("core",J1):M.disableComplementaryArea("core")},[r]),x=(0,Wn.useCallback)((k,M,N=!1)=>{let L=r.dispatch(ks.store);L.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),L.updateBlockAttributes(k,M),N||L.__unstableMarkLastChangeAsPersistent()},[r]);(0,Wn.useEffect)(()=>{if(!e||!d||a||!o)return;let k=r.select(ks.store),M=()=>{let T=new Map,O=k.getClientIdsWithDescendants();for(let F of O)for(let D of au(k.getBlockAttributes(F)))T.set(D,[...T.get(D)??[],F]);return{ids:new Set(O),found:T}},N=M(),L=k.getBlocks();return r.subscribe(()=>{if(k.getBlocks()===L)return;L=k.getBlocks();let T=N;N=M();for(let[O,F]of N.found){let D=F.filter(U=>T.ids.has(U));if(!D.length||D.length===F.length)continue;let V=F.filter(U=>MX(k.getBlockAttributes(U),O)),B=V.some(U=>D.includes(U))||!V.length?D:V;for(let U of F){if(B.includes(U))continue;let W=k.getBlockAttributes(U),q=Object.fromEntries(Object.entries(W).flatMap(([z,$])=>z!=="metadata"&&MX({value:$},O)?[[z,String($).replace(new RegExp(`<mark[^>]*data-id="${O}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));x(U,{...q,metadata:PP(W,au(W).filter(z=>z!==O))})}}},ks.store)},[e,d,a,o,r,x]);let b=(0,br.useSelect)(k=>a?k(ks.store).getBlockOrder()[0]??null:null,[a]),w=(0,br.useSelect)(k=>b?au(k(ks.store).getBlockAttributes(b)).join():"",[b]);(0,Wn.useEffect)(()=>{if(!e||!b||!u||!o)return;let k=f.map(({id:N})=>N),M=r.select(ks.store).getBlockAttributes(b);M&&au(M).join()!==k.join()&&x(b,{metadata:PP(M,k)},!0),P1(r,IX,n)},[e,b,u,o,f,w,r,x,n]);let[y,_]=(0,Wn.useState)(null);(0,Wn.useEffect)(()=>{let k=o?.ownerDocument;if(!e||!a||!k)return _(null);let M=N=>{let L=N.target.closest?.(iu);_(L?Og(L):null)};return k.addEventListener("click",M,!0),()=>k.removeEventListener("click",M,!0)},[e,a,o]),(0,Wn.useEffect)(()=>{if(!(!e||!a||!o))return Fg=()=>{let k=y?ru(o,y):null,M=k&&Og(k);if(!M)return null;let N=RP(M);return{field:M,words:q1(k),label:k.getAttribute("aria-label")?.slice(0,200)||void 0,...N&&{length:CP(o,N[1])}}},()=>{Fg=null}},[e,a,o,y]);let v=f.find(({id:k})=>k===g),S=v?.meta?._sp_note_target,R=(0,br.useSelect)(k=>{let M=k(ks.store);return v&&!a?M.getClientIdsWithDescendants().some(N=>au(M.getBlockAttributes(N)).includes(v.id)):!0},[v,a]),P=(0,Wn.useRef)(null),C=v?a?S?.field?o&&EP(o,S)?"here":"lost":"page":R?"here":"lost":null;(0,Wn.useEffect)(()=>{if(!c||!a||!o||!S&&!y)return;let k=()=>{let N=S?EP(o,S):ru(o,y);N!==P.current&&(P.current?.removeAttribute("data-studio-noted"),N?.setAttribute("data-studio-noted",""),P.current=N)};k();let M=new MutationObserver(k);return M.observe(o,{childList:!0,subtree:!0}),()=>{M.disconnect(),P.current?.removeAttribute("data-studio-noted"),P.current=null}},[c,a,o,S,y]);let I=(0,br.useSelect)(k=>k(ks.store).getSelectedBlockClientId(),[]),A=(0,Wn.useCallback)(async()=>{if(!(!v||!I))try{if(a){let k=Fg?.();if(!k?.field)throw new Error((0,Z1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Hg.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:k}},{throwOnError:!0})}else{let k=r.select(ks.store).getBlockAttributes(I);x(I,{metadata:PP(k,[...au(k),v.id])})}s((0,Z1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(k){i(que(k,(0,Z1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,I,a,r,x,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:C,label:S?.label??S?.words,reattach:I&&(!a||y)?A:null}}var Wn,Q1,ks,Hg,br,AX,Z1,OX,J1,IX,NX,au,PP,MX,Kue,Xue,Fg,DX=p(()=>{"use strict";Wn=l(H(),1),Q1=l(lo(),1),ks=l(tn(),1),Hg=l(vt(),1),br=l(Te(),1),AX=l(Xr(),1),Z1=l(Pe(),1),OX=l(xo(),1);rP();Bg();Jo();wg();J1="edit-post/collab-history-sidebar",IX="sp_tsx_page",NX=e=>({post:Number(e),type:"note",status:"all",per_page:-1}),au=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},PP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},MX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),Kue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,Xue=e=>e.replace(Kue,"");Q1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:Xue(n.content)}}:e)});Fg=null;Q1.default.use((e,t)=>{let n=e.data,o=Fg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Fg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});Q1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(NI,()=>{}),n})});function HX({on:e,page:t,body:n,stage:o}){let r=(0,VX.useRegistry)();(0,BX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=Nl(n);if(!e||!i||!s||!a||!o)return;let d=null,c=0,u=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(A,k,M=!1)=>{let N=JSON.stringify(k);m[A]!==N&&(m[A]=N,N0({[A]:k,...A==="pointer"&&{touch:M||void 0}}))},h=(A,k)=>{let M=Zo(t),{outer:N,scale:L}=ys(a),T={x:(A-N.left)/L,y:(k-N.top)/L};return M?kP(r,M,i.elementFromPoint(T.x,T.y),T.x,T.y):null},x=(A,k)=>{for(let M of[0,16,-16,40,-40,90]){let N=h(A,k+M);if(N)return N}return null},b=()=>{u=0,g("pointer",d&&x(d.x,d.y),c>0)},w=()=>{u||=window.setTimeout(b,Zue)},y=A=>{let{outer:k,scale:M}=ys(a),N=A.pointerType==="touch";N&&A.type==="pointermove"||(d={x:k.left+A.clientX*M,y:k.top+A.clientY*M},clearTimeout(c),c=N?window.setTimeout(_,Que):0,w())},_=()=>{d=null,c=0,clearTimeout(u),u=0,g("pointer",null)},v=A=>{!A.relatedTarget&&A.pointerType!=="touch"&&_()},S=()=>{document.visibilityState==="hidden"&&_()},R=()=>{let A=i.activeElement?.closest(iu),k=Zo(t);g("focus",A&&k?kP(r,k,A,0,0):null)},P=()=>{f=0;let A=o.getBoundingClientRect(),k=a.getBoundingClientRect();g("view",x(k.left+k.width/2,A.top+A.height/3))},C=()=>{d&&w(),f||=window.setTimeout(P,Jue)};i.addEventListener("pointermove",y,{passive:!0}),i.addEventListener("pointerdown",y,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",S),i.addEventListener("focusin",R),i.addEventListener("focusout",R),o.addEventListener("scroll",C,{passive:!0}),s.addEventListener("blur",_);let I=new ResizeObserver(C);return I.observe(a),C(),R(),()=>{clearTimeout(u),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",y),i.removeEventListener("pointerdown",y),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",S),i.removeEventListener("focusin",R),i.removeEventListener("focusout",R),o.removeEventListener("scroll",C),s.removeEventListener("blur",_),I.disconnect(),N0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var BX,VX,Zue,Jue,Que,FX=p(()=>{"use strict";BX=l(H(),1),VX=l(Te(),1);Zc();Bg();Jo();Zue=80,Jue=250,Que=1500});import{ScreenBody as efe}from"@spacepress-admin/screens";import{useRouteHref as tfe}from"@spacepress-admin/schema";function nfe({id:e,to:t}){return/^\/screens\/[a-z0-9][a-z0-9-]*$/.test(t)?e==="screen-"+t.slice(9):/^\/collections\/[a-zA-Z0-9_-]+$/.test(t)?e==="collection-"+t.slice(13):t==="/media"||/^\/types\/(post|product|shop_order)(\/list)?$/.test(t)}function UX({title:e,close:t,children:n}){return(0,jo.jsx)(yo.Root,{title:e,open:!0,onOpenChange:o=>{o||t()},children:(0,jo.jsxs)(yo.Popup,{size:"large",className:"studio-workspace",children:[(0,jo.jsxs)(yo.Header,{children:[(0,jo.jsx)(yo.Heading,{}),(0,jo.jsx)(yo.CloseIcon,{})]}),n]})})}function ofe({title:e,path:t,close:n}){let o=tfe(),r=new URL(o(t),window.location.href);r.searchParams.set("embed","1");let i=(0,Rs.useRef)(null),s=(0,Rs.useRef)(!1);function a(){(!s.current||window.confirm((0,zX.__)("Discard unsaved changes to this record?","spacepress-admin")))&&n()}return(0,Rs.useEffect)(()=>{function d(c){c.origin!==window.location.origin||c.source!==i.current?.contentWindow||(c.data?.type==="spacepress:dirty"&&typeof c.data.dirty=="boolean"&&(s.current=c.data.dirty),c.data?.type==="spacepress:close-editor"&&a())}return window.addEventListener("message",d),()=>window.removeEventListener("message",d)}),(0,jo.jsx)(UX,{title:e,close:a,children:r.origin===window.location.origin&&(0,jo.jsx)("iframe",{ref:i,title:e,src:r.href,style:{display:"block",width:"100%",height:"68dvh",border:0}})})}function WX(e){let{body:t}=cn(),n=(0,jX.useSelect)(c=>c(Oe).getMenuItems(),[]),o=(0,Rs.useMemo)(()=>n.filter(nfe),[n]),[r,i]=(0,Rs.useState)(null),s=o.find(c=>c.id===r?.id);(0,Rs.useEffect)(()=>{if(!t||!e||r)return;function c(u){if("key"in u&&(u.isComposing||!["Enter"," "].includes(u.key)))return;let f=u.target;if(!f||!("closest"in f)||typeof f.closest!="function")return;let m=f.closest("[data-sp-collection][data-sp-record]");if(!m||f.closest("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable=true]"))return;let{spCollection:g,spRecord:h}=m.dataset;if(!/^[1-9][0-9]*$/.test(h))return;let x=o.find(b=>b.to==="/collections/"+g);x&&(u.preventDefault(),u.stopPropagation(),i({id:x.id,record:h}))}return t.addEventListener("click",c,!0),t.addEventListener("keydown",c,!0),()=>{t.removeEventListener("click",c,!0),t.removeEventListener("keydown",c,!0)}},[t,e,o,r]);function a(){i(null),window.dispatchEvent(new Event("sp:records-changed"))}let d=s&&(s.to.startsWith("/screens/")?(0,jo.jsx)(UX,{title:s.label,close:a,children:(0,jo.jsx)(efe,{id:s.to.slice(9),host:"spacepress-admin",placement:"canvas",frame:(c,u)=>(0,jo.jsxs)("div",{className:"spacepress-admin-screen-page",children:[c?.description&&(0,jo.jsx)("p",{children:c.description}),u]})},s.id)}):(0,jo.jsx)(ofe,{title:s.label,path:s.to+(r?.record?"/"+r.record:""),close:a}));return{items:o,open:c=>i({id:c.id}),dialog:d}}var Rs,jX,zX,jo,$X=p(()=>{"use strict";Rs=l(H(),1);to();jX=l(Te(),1),zX=l(Pe(),1);no();Zr();jo=l(E(),1)});import{useNavigate as rfe}from"@wordpress/route";function YX({close:e}){let t=rfe(),[n,o]=(0,e0.useState)([]);return(0,e0.useEffect)(()=>{let r=new AbortController;return(0,GX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,IP.jsx)(t0.MenuGroup,{label:(0,qX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,IP.jsx)(t0.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var e0,GX,t0,qX,IP,KX=p(()=>{"use strict";e0=l(H(),1),GX=l(lo(),1),t0=l(nt(),1),qX=l(Pe(),1),IP=l(E(),1)});import{useNavigate as ife}from"@wordpress/route";function MP({label:e,children:t}){return(0,Ie.jsx)(Dt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function sfe({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,ue.__)("No access","spacepress-admin"),info:(0,ue.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,ue.__)("Reconnecting","spacepress-admin"),info:(0,ue.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,ue.__)("Saving paused","spacepress-admin"),info:(0,ue.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,ue.__)("Syncing\u2026","spacepress-admin"),info:(0,ue.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,ue.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,ue.sprintf)((0,ue.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,ue.sprintf)((0,ue.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(Tn)?(0,ue.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,ue.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,ue.sprintf)((0,ue.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,ue.sprintf)((0,ue.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,JX(s.createdAt)),(0,ue.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,ue.__)("Published","spacepress-admin"),info:t?(0,ue.sprintf)((0,ue.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,ue.__)("This is what visitors see.","spacepress-admin")}}function afe(e=[]){let t=e.length-2;return t>1?(0,ue.sprintf)((0,ue.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function lfe({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=ife(),{draft:s,live:a,unsaved:d,versions:c}=e,u=s?.number??a,f=!!s&&c.find(({id:_})=>_===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,ue.__)("Unsaved","spacepress-admin"),saved:(0,ue.__)("Unpublished","spacepress-admin"),live:(0,ue.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,ue.sprintf)((0,ue.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,ue.__)("Only you see these changes.","spacepress-admin"),saved:(0,ue.sprintf)((0,ue.__)("Version %d has been saved. Visitors see the live pages.","spacepress-admin"),u??0),live:u?(0,ue.sprintf)((0,ue.__)("Version %d is what visitors see.","spacepress-admin"),u):(0,ue.__)("This is what visitors see.","spacepress-admin")}[m],{state:x,label:b,info:w}=e.shared||e.hold==="access"?sfe(e):{state:m,label:g,info:h},y=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(jp,{label:(0,ue.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)(Dt.Dropdown,{popoverProps:{...NP,placement:"bottom-end"},renderToggle:({isOpen:_,onToggle:v})=>(0,Ie.jsxs)(ot,{variant:"ghost",type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":_,"aria-label":`${b}. ${w}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":x}),(0,Ie.jsx)("span",{children:n&&x==="saved"?XX(u??0):b}),(0,Ie.jsx)(Dt.Icon,{icon:lr,size:16})]}),renderContent:({onClose:_})=>(0,Ie.jsx)(MP,{label:(0,ue.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)(Dt.MenuGroup,{label:w,children:[c.map(v=>(0,Ie.jsx)(Dt.MenuItem,{info:[v.number===a?(0,ue.__)("Live","spacepress-admin"):v.state==="published"?(0,ue.__)("Published earlier","spacepress-admin"):(0,ue.__)("Not published","spacepress-admin"),v.author,JX(v.createdAt),e.shared&&afe(v.pages)].filter(Boolean).join(", "),onClick:()=>{_(),i({to:"/reviews/"+v.id})},children:XX(v.number)},v.id)),f&&(0,Ie.jsx)(Dt.MenuItem,{onClick:()=>{_(),o()},children:(0,ue.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)(Dt.MenuItem,{icon:Qi,iconPosition:"left",onClick:()=>{_(),y()},children:(0,ue.__)("View live page","spacepress-admin")}),!c.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,ue.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(bt,{icon:c5,label:(0,ue.__)("View live page","spacepress-admin"),onClick:y})]})}function cfe({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,Ug.useDispatch)(jg.store),{hasUndo:r,hasRedo:i}=(0,Ug.useSelect)(y=>({hasUndo:y(jg.store).hasUndo(),hasRedo:y(jg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:u,review:f,dismiss:m}=e,g=!!e.hold,h=(0,zg.useRef)(null),x=(0,zg.useRef)(null);(0,zg.useEffect)(()=>{c&&x.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,ue.__)("Saving","spacepress-admin"):a==="publish"?(0,ue.__)("Publishing","spacepress-admin"):s?(0,ue.__)("Save Version","spacepress-admin"):d?(0,ue.__)("Review & publish","spacepress-admin"):c?(0,ue.__)("Live","spacepress-admin"):(0,ue.__)("Save Version","spacepress-admin"),w=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(jp,{label:(0,ue.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(bt,{icon:C5,label:(0,ue.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(bt,{icon:a5,label:(0,ue.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ie.jsx)(ot,{variant:s||d?"default":"tint",type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:y=>{y.detail<2&&(s?u():d?f():w())},children:b}),(0,Ie.jsx)(Dt.Dropdown,{popoverProps:{...NP,placement:"bottom-end"},renderToggle:({isOpen:y,onToggle:_})=>(0,Ie.jsx)(ot,{variant:"ghost",type:"button","aria-label":(0,ue.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":y,disabled:!!a,onClick:_,children:(0,Ie.jsx)(Dt.Icon,{icon:lr,size:16})}),renderContent:({onClose:y})=>(0,Ie.jsxs)(MP,{label:(0,ue.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)(Dt.MenuItem,{icon:zr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{y(),f()},children:s?(0,ue.__)("Save and review to publish","spacepress-admin"):(0,ue.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:Qi,iconPosition:"left",disabled:!t,onClick:()=>{y(),w()},children:(0,ue.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ie.jsxs)(Dt.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,ue.sprintf)((0,ue.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ie.jsx)("p",{children:c.hidden.length?(0,ue.sprintf)((0,ue.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,ue.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)(ot,{variant:"ghost",ref:x,type:"button",className:"studio-action",onClick:w,children:(0,ue.__)("Open","spacepress-admin")})]})]})}function QX({data:e,setData:t,back:n,previewing:o,setPreviewing:r,phone:i,setPhone:s,outline:a,setOutline:d,all:c,setAll:u,many:f,narrow:m,versions:g,liveUrl:h,shareable:x,share:b,openTools:w,people:y,pages:_,follow:v,notes:S,chat:R}){let P=(0,Ug.useSelect)(M=>M(jg.store).getEntityRecord("root","__unstableBase",void 0),[]),{items:C,open:I,dialog:A}=WX(!o&&!e&&!c),k=(0,ZX.decodeEntities)(P?.name??"")||(0,ue.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,ue.__)("Space Canvas","spacepress-admin"),children:[(0,Ie.jsxs)(jp,{label:(0,ue.__)("Space","spacepress-admin"),className:"studio-space",children:[n,(0,Ie.jsx)(Dt.Dropdown,{popoverProps:NP,renderToggle:({isOpen:M,onToggle:N})=>(0,Ie.jsxs)(ot,{variant:"ghost",type:"button",className:"studio-text",onClick:N,"aria-haspopup":"true","aria-expanded":M,"aria-label":k,children:[(0,Ie.jsx)("span",{children:k}),(0,Ie.jsx)(Dt.Icon,{icon:lr,size:16})]}),renderContent:({onClose:M})=>{let N=L=>()=>{M(),L()};return(0,Ie.jsxs)(MP,{label:k,children:[(0,Ie.jsxs)(Dt.MenuGroup,{label:(0,ue.__)("Space Canvas","spacepress-admin"),children:[f&&(0,Ie.jsx)(Dt.MenuItem,{icon:lm,iconPosition:"left",onClick:N(()=>u(!c)),children:c?(0,ue.__)("Edit one page","spacepress-admin"):(0,ue.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:u5,iconPosition:"left",disabled:!x,onClick:N(b),children:(0,ue.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:cr,iconPosition:"left",onClick:N(w),children:(0,ue.__)("Editing tools","spacepress-admin")})]}),C.length>0&&(0,Ie.jsx)(Dt.MenuGroup,{label:(0,ue.__)("Data","spacepress-admin"),children:C.map(L=>(0,Ie.jsx)(Dt.MenuItem,{onClick:N(()=>I(L)),children:L.label},L.id))}),(0,Ie.jsx)(YX,{close:M})]})}}),(0,Ie.jsx)(bt,{icon:bC,label:(0,ue.__)("Pages and sections","spacepress-admin"),pressed:a,"data-studio-outline":!0,disabled:o||e,onClick:()=>d(!a)}),t&&(0,Ie.jsx)(ot,{variant:"ghost",type:"button",className:"studio-text","data-studio-fields":!0,"aria-expanded":e,onClick:()=>t(!e),children:(0,ue.__)("Fields","spacepress-admin")})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(jp,{label:(0,ue.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(da,{label:(0,ue.__)("Mode","spacepress-admin"),value:o?"preview":"edit",onChange:M=>{t?.(!1),r(M==="preview")},options:[{value:"edit",label:(0,ue.__)("Edit","spacepress-admin"),content:(0,ue.__)("Edit","spacepress-admin")},{value:"preview",label:(0,ue.__)("Preview","spacepress-admin"),content:(0,ue.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(jp,{label:(0,ue.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(bt,{icon:tY,label:(0,ue.__)("Desktop","spacepress-admin"),pressed:!i,onClick:()=>s(!1)}),(0,Ie.jsx)(bt,{icon:GC,label:(0,ue.__)("Phone","spacepress-admin"),pressed:i,onClick:()=>s(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),g.supported&&(0,Ie.jsxs)(lfe,{versions:g,liveUrl:h,narrow:m,chat:R,children:[(0,Ie.jsx)(QK,{people:y,pages:_,following:v.following?.user??null,go:v.go,follow:v.follow}),!o&&!e&&(0,Ie.jsx)(hX,{notes:S})]}),A,(0,Ie.jsx)(cfe,{versions:g,homeUrl:P?.home})]})}var zg,Dt,jg,Ug,ZX,ue,Ie,NP,XX,JX,eZ=p(()=>{"use strict";to();zg=l(H(),1),Dt=l(nt(),1),jg=l(vt(),1),Ug=l(Te(),1),ZX=l(_v(),1),ue=l(Pe(),1);Ge();$X();KX();Jo();vP();z1();fs();Ie=l(E(),1),NP={placement:"bottom-start",offset:6,className:"studio-menu"};XX=e=>(0,ue.sprintf)((0,ue.__)("Version %d","spacepress-admin"),e);JX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function lu(e,t,n){let[o,...r]=t,i={...e},s=r.length?lu(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function tZ(e){let n=Object.values((0,xr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,xr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,xr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,xr.hasBlockSupport)(e,"typography.textAlign"),color:(0,xr.hasBlockSupport)(e,"color")&&(0,xr.hasBlockSupport)(e,"color.text",!0),background:(0,xr.hasBlockSupport)(e,"color")&&(0,xr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,xr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,xr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:AP(e,"spacing.padding","top"),sides:AP(e,"spacing.padding","left"),gap:AP(e,"spacing.margin","bottom")}}function nZ(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=LP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function DP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var xr,Wg,AP,OP,_a,LP,oZ=p(()=>{"use strict";xr=l(Si(),1);Wg=(e,t)=>t.reduce((n,o)=>n?.[o],e),AP=(e,t,n)=>{let o=(0,xr.hasBlockSupport)(e,t)&&Wg(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};OP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,_a={bold:"core/bold",italic:"core/italic",link:"core/link"},LP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function $g(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function iZ(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,dfe)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(pfe))continue;let c=t.getComputedStyle(a);o($g(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(u=>u.nodeType===Node.TEXT_NODE&&u.nodeValue?.trim())&&o($g(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():$g(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,rZ);return s.includes("#ffffff")||s.splice(rZ-1,1,"#ffffff"),s}function VP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Al.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Al.jsx)("button",{type:"button",className:"is-none","aria-label":(0,BP.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Al.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Al.jsx)(n0.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Al.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,BP.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Al.jsx)(n0.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var n0,BP,Al,dfe,pfe,rZ,sZ=p(()=>{"use strict";n0=l(nt(),1),BP=l(Pe(),1),Al=l(E(),1),dfe=400,pfe='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',rZ=5});function Ol({label:e,children:t}){return(0,ge.jsxs)("div",{className:"studio-row",children:[(0,ge.jsx)("span",{"aria-hidden":"true",children:e}),(0,ge.jsx)("div",{children:t})]})}function Gg({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,Cn.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,ge.jsx)(Ol,{label:e,children:(0,ge.jsxs)("div",{className:"studio-length",children:[(0,ge.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,ge.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Ve.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function ufe({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Jc.useSelect)(g=>{let h=g(Ei.store).getSelectionStart(),x=g(Ei.store).getSelectionEnd();return h.clientId===e&&x.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&x.offset!==void 0?{start:Math.min(h.offset,x.offset),end:Math.max(h.offset,x.offset)}:null},[e,r]),[s,a]=(0,Cn.useState)(null),d=String(n[r]??""),c=DP(d,i);if(!c||!lZ(t,r))return null;let u=t==="core/button",f=u?String(n.url??""):c.active(_a.link)?.attributes?.url??"",m=g=>{if(u)return o({url:g});let h=DP(d,s);g?o({[r]:h.toggle(_a.link,{url:g})}):h.active(_a.link)&&o({[r]:h.toggle(_a.link)})};return(0,ge.jsx)(Ol,{label:(0,Ve.__)("Words","spacepress-admin"),children:(0,ge.jsxs)("div",{role:"group","aria-label":(0,Ve.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,ge.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(_a.bold),onClick:()=>o({[r]:c.toggle(_a.bold)}),children:(0,ge.jsx)(Cs.Icon,{icon:SC,size:18})}),(0,ge.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(_a.italic),onClick:()=>o({[r]:c.toggle(_a.italic)}),children:(0,ge.jsx)(Cs.Icon,{icon:_C,size:18})}),(0,ge.jsx)(Cs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,ge.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,ge.jsx)(Cs.Icon,{icon:tm,size:17})}),renderContent:({onClose:g})=>(0,ge.jsx)(Ei.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function ffe({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=lZ(e,o)&&nZ(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,ge.jsx)(Ol,{label:(0,Ve.__)("Icon","spacepress-admin"),children:(0,ge.jsxs)("div",{className:"studio-pair is-small",children:[(0,ge.jsx)(Cs.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,ge.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-label":r.current?(0,Ve.__)("Change icon","spacepress-admin"):(0,Ve.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Ve.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,ge.jsx)("div",{className:"studio-symbols",children:LP.map(a=>(0,ge.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,ge.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-label":(0,Ve.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Ve.__)("Remove","spacepress-admin")})]})})}function mfe({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Jc.useDispatch)(Ei.store),a=k=>void s(e,k),d=(0,Cn.useMemo)(()=>tZ(t),[t]),[c,u]=(0,Cn.useState)([]);(0,Cn.useEffect)(()=>u(iZ(o)),[o,e]);let[f,m]=(0,Cn.useState)({}),{style:g}=n;(0,Cn.useEffect)(()=>{let k=()=>{let N=o.querySelector(`[data-block="${e}"]`),L=o.ownerDocument.defaultView;if(!N||!L)return;let T=L.getComputedStyle(OP(N,t)),O=L.getComputedStyle(t==="core/image"||t==="core/button"?N:OP(N,t));m({size:T.fontSize,weight:T.fontWeight,align:T.textAlign,color:T.color,background:T.backgroundColor,corners:T.borderTopLeftRadius,vertical:T.paddingTop,sides:T.paddingLeft,gap:O.marginBottom})};k();let M=setTimeout(k,120);return()=>clearTimeout(M)},[o,e,t,n,r]);let h=(...k)=>a({style:k.reduce((M,[N,L])=>lu(M,N,L),g)}),x=k=>Math.max(0,Math.round(parseFloat(k??"")||0)),b=(...k)=>M=>h(...k.map(N=>[N,M+"px"])),w=(k,M)=>{let N=Wg(g,k);return typeof N=="string"&&/^#[\da-f]{6}$/i.test(N)?N.toLowerCase():$g(M??"")},y=(k,M,N)=>a({[M]:void 0,style:lu(g,["color",k],N)}),_=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",S=Wg(g,["background","backgroundImage"]),R=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,P=d.align&&(0,ge.jsx)(Ol,{label:(0,Ve.__)("Align","spacepress-admin"),children:(0,ge.jsx)(da,{label:(0,Ve.__)("Align","spacepress-admin"),value:v,onChange:k=>h([["typography","textAlign"],k]),options:[{value:"left",label:(0,Ve.__)("Left","spacepress-admin"),content:(0,ge.jsx)(Cs.Icon,{icon:PR,size:18})},{value:"center",label:(0,Ve.__)("Center","spacepress-admin"),content:(0,ge.jsx)(Cs.Icon,{icon:ER,size:18})},{value:"right",label:(0,Ve.__)("Right","spacepress-admin"),content:(0,ge.jsx)(Cs.Icon,{icon:NR,size:18})}]})}),C=d.color&&(0,ge.jsx)(Ol,{label:(0,Ve.__)("Color","spacepress-admin"),children:(0,ge.jsx)(VP,{label:(0,Ve.__)("Color","spacepress-admin"),value:w(["color","text"],f.color),colors:c,onChange:k=>y("text","textColor",k)})}),{text:I}=d,A=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,ge.jsxs)(ge.Fragment,{children:[I&&(0,ge.jsxs)("div",{className:"studio-group",children:[d.size&&(0,ge.jsx)(Gg,{label:(0,Ve.__)("Size","spacepress-admin"),min:10,max:120,value:x(f.size),onChange:k=>a({fontSize:void 0,style:lu(g,["typography","fontSize"],k+"px")})}),d.weight&&(0,ge.jsx)(Ol,{label:(0,Ve.__)("Weight","spacepress-admin"),children:(0,ge.jsx)(da,{label:(0,Ve.__)("Weight","spacepress-admin"),value:_,onChange:k=>h([["typography","fontWeight"],k]),options:[{value:"400",label:(0,Ve.__)("Regular","spacepress-admin"),content:(0,ge.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Ve.__)("Medium","spacepress-admin"),content:(0,ge.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Ve.__)("Bold weight","spacepress-admin"),content:(0,ge.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),P,(0,ge.jsx)(ufe,{clientId:e,name:t,attributes:n,update:a}),C,(0,ge.jsx)(ffe,{name:t,attributes:n,update:a})]}),A&&(0,ge.jsxs)("div",{className:"studio-group",children:[d.background&&(0,ge.jsx)(Ol,{label:(0,Ve.__)("Background","spacepress-admin"),children:(0,ge.jsx)(VP,{none:!0,label:(0,Ve.__)("Background","spacepress-admin"),value:w(["color","background"],f.background),colors:c,onChange:k=>y("background","backgroundColor",k)})}),d.picture&&(0,ge.jsx)(Ol,{label:(0,Ve.__)("Picture","spacepress-admin"),children:(0,ge.jsxs)("div",{className:"studio-pair is-small",children:[(0,ge.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:i,children:S?.url?(0,Ve.__)("Replace","spacepress-admin"):(0,Ve.__)("Add","spacepress-admin")}),S?.url&&(0,ge.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Ve.__)("Remove","spacepress-admin")})]})}),!I&&C,!I&&P,d.corners&&(0,ge.jsx)(Gg,{label:(0,Ve.__)("Corners","spacepress-admin"),max:60,value:x(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,ge.jsx)(Gg,{label:(0,Ve.__)("Top, bottom","spacepress-admin"),max:160,value:x(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,ge.jsx)(Gg,{label:(0,Ve.__)("Sides","spacepress-admin"),max:160,value:x(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,ge.jsx)("div",{className:"studio-group",children:(0,ge.jsx)(Gg,{label:(0,Ve.__)("Gap below","spacepress-admin"),max:200,value:x(f.gap),onChange:b(["spacing","margin","bottom"])})}),R&&(I||A||d.gap)&&(0,ge.jsx)("div",{className:"studio-group",children:(0,ge.jsx)(ot,{variant:"ghost",type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Ve.__)("Reset Style","spacepress-admin")})})]})}function cZ({body:e,index:t,height:n,locked:o,field:r,narrow:i,closeFields:s}){let{selectBlock:a,clearSelectedBlock:d,moveBlocksUp:c,moveBlocksDown:u,duplicateBlocks:f,removeBlock:m,updateBlockAttributes:g}=(0,Jc.useDispatch)(Ei.store),h=(0,Jc.useSelect)(O=>{let F=O(Ei.store),D=F.getSelectedBlockClientId(),V=D&&F.getBlock(D);if(!V)return null;let B=F.getBlockRootClientId(D),U=F.getBlockOrder(B??""),W=U.indexOf(D),q=F.getBlockEditingMode(D)==="default";return{clientId:D,block:V,free:q,up:q&&W>0&&F.canMoveBlock(D),down:q&&W<U.length-1&&F.canMoveBlock(D),remove:q&&F.canRemoveBlock(D),duplicate:q&&(0,o0.hasBlockSupport)(V.name,"multiple",!0)&&F.canInsertBlockType(V.name,B??void 0)}},[]),x=h?.clientId,b=(0,Jc.useSelect)(O=>{let F=O(Ei.store);return x?F.getBlockParents(x).map(D=>D+"|"+F.getBlockName(D)).join(" "):""},[x]),[w,y]=(0,Cn.useState)(!1),[_,v]=(0,Cn.useState)(!i),{data:S,setWhole:R}=cn(),P=(0,Cn.useRef)(null);if((0,Cn.useEffect)(()=>{S&&P.current?.focus({preventScroll:!0})},[S]),(0,Cn.useEffect)(()=>{let O=P.current;if(!O||!S||w)return;let F=D=>{D.key!=="Escape"||D.defaultPrevented||D.isComposing||D.target instanceof HTMLInputElement&&D.target.type==="search"&&D.target.value||(D.stopPropagation(),s())};return O.addEventListener("keydown",F),()=>O.removeEventListener("keydown",F)},[S,w,s]),(0,Cn.useEffect)(()=>()=>R(null),[x,R]),(0,Cn.useEffect)(()=>y(!1),[x]),(0,Cn.useEffect)(()=>{r&&v(!0)},[r]),!h)return null;let{block:C}=h,{name:I}=C,A=C.attributes,k=b.split(" ").filter(Boolean).map(O=>O.split("|")),M=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,I),N=({id:O,url:F,alt:D})=>{g(C.clientId,I==="core/image"?{id:O,url:F,alt:t1(C.clientId,{url:A.url,alt:ti(A.alt)},{url:F,alt:D})}:{style:lu(A.style,["background","backgroundImage"],{id:O,url:F,source:"file"})})},L=O=>void g(C.clientId,{alt:O}),T=I==="core/image"?A.url:Wg(A.style,["background","backgroundImage"])?.url;return(0,ge.jsx)("aside",{ref:P,className:"studio-panel studio-inspector","data-field":!!r||void 0,"data-open":S||_||void 0,"aria-label":S?(0,Ve.__)("Page fields","spacepress-admin"):(0,Ve.__)("Selected block","spacepress-admin"),tabIndex:S?-1:void 0,children:w?(0,ge.jsx)(n1,{value:T,of:I==="core/image"?{at:C.clientId,alt:ti(A.alt),describe:L}:void 0,choose:N,back:()=>y(!1)}):(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("div",{className:"studio-trail",children:[(0,ge.jsx)("nav",{"aria-label":(0,Ve.__)("Where the block is","spacepress-admin"),children:(0,ge.jsx)("ol",{children:[...S?[]:[(0,ge.jsx)("button",{type:"button",onClick:()=>void d(),children:(0,Ve.__)("Content","spacepress-admin")},"page")],...(S?[]:k).map(([O,F])=>(0,ge.jsx)("button",{type:"button",onClick:()=>void a(O,null),children:ws(F,O===k[0][0])},O)),...r?[(0,ge.jsx)("button",{type:"button",onClick:()=>R("all"),children:ws(I,!k.length)},"block"),...r.section?[(0,ge.jsx)("button",{type:"button",title:r.section,onClick:()=>R("section"),children:r.section},"section")]:[],r.label]:[ws(I,!k.length)]].slice(-3).map((O,F,D)=>(0,ge.jsx)("li",{"aria-current":F===D.length-1?"true":void 0,children:O},F))})}),(S||r)&&(0,ge.jsx)(ot,{variant:"ghost",type:"button",className:"studio-text studio-done",onClick:S?s:()=>void d(),children:(0,Ve.__)("Done","spacepress-admin")}),i&&!S&&!r&&(0,ge.jsx)(bt,{icon:lr,className:"studio-sheet-toggle",label:_?(0,Ve.__)("Hide settings","spacepress-admin"):(0,Ve.__)("Show settings","spacepress-admin"),"aria-expanded":_,onClick:()=>v(!_)})]}),!S&&!r&&!o&&(i||h.up||h.down||h.remove||h.duplicate)&&(0,ge.jsxs)("div",{role:"group","aria-label":(0,Ve.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,ge.jsx)(H1,{body:e,index:t,docked:!0}),(0,ge.jsx)(bt,{icon:zr,label:(0,Ve.__)("Move up","spacepress-admin"),disabled:!h.up,onClick:()=>void c([C.clientId],aZ(k))}),(0,ge.jsx)(bt,{icon:Zi,label:(0,Ve.__)("Move down","spacepress-admin"),disabled:!h.down,onClick:()=>void u([C.clientId],aZ(k))}),(0,ge.jsx)(bt,{icon:Ys,label:(0,Ve.__)("Duplicate","spacepress-admin"),disabled:!h.duplicate,onClick:()=>void f([C.clientId])}),(0,ge.jsx)(bt,{icon:wc,label:(0,Ve.__)("Remove","spacepress-admin"),disabled:!h.remove,onClick:()=>void m(C.clientId)})]}),(0,ge.jsxs)("div",{className:"studio-settings",children:[I==="core/image"&&(0,ge.jsx)("div",{className:"studio-group",children:(0,ge.jsx)(dg,{at:C.clientId,url:A.url,alt:A.alt,replace:()=>y(!0),remove:()=>void g(C.clientId,{id:void 0,url:void 0,alt:""}),describe:L})}),M&&(0,ge.jsx)("div",{className:"studio-group studio-fields",children:(0,ge.jsx)(Ei.InspectorControls.Slot,{})}),!S&&h.free&&!o&&!r&&(0,ge.jsx)(mfe,{clientId:C.clientId,name:I,attributes:A,body:e,height:n,choosePicture:()=>y(!0)},C.clientId)]})]})})}var Cn,Ei,o0,Cs,Jc,Ve,ge,lZ,aZ,dZ=p(()=>{"use strict";to();Cn=l(H(),1),Ei=l(tn(),1),o0=l(Si(),1),Cs=l(nt(),1),Jc=l(Te(),1),Ve=l(Pe(),1);Ge();oZ();hP();sZ();Zr();Pg();VT();fs();ge=l(E(),1);lZ=(e,t)=>(0,o0.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";aZ=e=>e.at(-1)?.[0]??""});function uZ({versions:e}){let t=(0,du.useSelect)(c=>c(cu.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},u,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,du.useDispatch)(cu.store),o=(0,du.useRegistry)();(0,pZ.useLayoutEffect)(()=>{let c=()=>{for(let{id:u}of o.select(cu.store).getNotices())u.startsWith("collab-")&&o.dispatch(cu.store).removeNotice(u)};return c(),o.subscribe(c,cu.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,_o.jsxs)("div",{className:"studio-notices",children:[d&&(0,_o.jsx)("div",{role:"status","data-status":"warning",children:(0,_o.jsx)("p",{children:i==="access"?(0,Es.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,Es.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,_o.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,_o.jsx)("p",{children:(0,Es.sprintf)((0,Es.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,_o.jsx)("a",{className:"studio-action",href:Oc().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,Es.__)("Compare","spacepress-admin")}),(0,_o.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,Es.__)("Keep mine","spacepress-admin")}),(0,_o.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,Es.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:u,content:f,actions:m,isDismissible:g})=>(0,_o.jsxs)("div",{role:u==="error"?"alert":"status","data-status":u,children:[(0,_o.jsx)("p",{children:f}),m?.map(({label:h,url:x,onClick:b})=>x?(0,_o.jsx)("a",{className:"studio-action",href:x,children:h},h):(0,_o.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,_o.jsx)(bt,{icon:Gs,label:(0,Es.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var pZ,du,Es,cu,_o,fZ=p(()=>{"use strict";to();pZ=l(H(),1),du=l(Te(),1),Es=l(Pe(),1);Ge();cu=l(xo(),1);Pp();fs();_o=l(E(),1)});function gfe(e,t){let n=(0,Yg.useSelect)(o=>o(r0.store).getBlocks(),[]);return(0,qg.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>mZ(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > :is(.sp-inline-block, .sp-react-island-block):only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ll.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?BK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>lP(s,r))).map(s=>({...s,at:()=>mZ(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ll.__)("Footer","spacepress-admin"))]},[e,n,t])}function hZ({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:u,unsaved:f,opening:m,more:g,loading:h,loadMore:x}=t,{selectBlock:b,clearSelectedBlock:w}=(0,Yg.useDispatch)(r0.store),y=(0,Yg.useSelect)(L=>{let T=L(r0.store),O=T.getSelectedBlockClientId();return O?[O,...T.getBlockParents(O)].join(" "):""},[]).split(" "),[_,v]=(0,qg.useState)(""),S=gfe(o,r),{setWhole:R}=cn(),[P,C]=(0,qg.useState)(""),I=P.trim().toLocaleLowerCase(),A=L=>L.toLocaleLowerCase().includes(I),k=L=>A(L.title)||A(L.path??""),M=S.filter(L=>A(L.name)),N=c.map((L,T)=>({page:L,index:T})).filter(({page:L})=>k(L)||L.key===u&&M.length>0);return(0,Bn.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:L=>{L.key==="Escape"&&(L.stopPropagation(),a())},"aria-label":(0,Ll.__)("Pages and sections","spacepress-admin"),children:[(c.length+S.length>6||P||g)&&(0,Bn.jsx)("div",{className:"studio-find",children:(0,Bn.jsx)("input",{type:"search","aria-label":(0,Ll.__)("Find pages and sections","spacepress-admin"),placeholder:(0,Ll.__)("Find a page or section","spacepress-admin"),value:P,onChange:L=>C(L.target.value)})}),!N.length&&!h&&I&&(0,Bn.jsx)("p",{role:"status",children:(0,Ll.__)("No matches in these pages.","spacepress-admin")}),(0,Bn.jsx)("ul",{children:N.map(({page:L,index:T})=>(0,Bn.jsxs)("li",{children:[(0,Bn.jsxs)("button",{type:"button","aria-current":L.key===u?"page":void 0,"aria-busy":m===L.key,onClick:()=>i(L,T),children:[(0,Bn.jsx)(gZ.Icon,{icon:L.path!==null&&L.path===n?es:il,size:16}),(0,Bn.jsxs)("span",{children:[L.title,L.path&&L.path!=="/"&&(0,Bn.jsx)("small",{"aria-hidden":"true",children:L.path})]}),(0,Bn.jsx)(j1,{people:e,page:L.key}),f.has(L.key)&&(0,Bn.jsx)(U1,{})]}),L.key===u&&S.length>0&&(0,Bn.jsx)("ul",{children:(k(L)?S:M).map(O=>(0,Bn.jsx)("li",{children:(0,Bn.jsx)("button",{type:"button","aria-current":(O.clientId?y.includes(O.clientId):O.key===_)?"true":void 0,onClick:()=>{R("all"),v(O.key),O.clientId?b(O.clientId,null):w(),s(O.at())},children:O.name})},O.key))})]},L.path??L.key))}),g&&(0,Bn.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",disabled:h,onClick:x,children:(0,Ll.__)("Show more pages","spacepress-admin")})]})}var qg,gZ,r0,Yg,Ll,Bn,mZ,bZ=p(()=>{"use strict";to();qg=l(H(),1),gZ=l(nt(),1),r0=l(tn(),1),Yg=l(Te(),1),Ll=l(Pe(),1);Ge();z1();Zr();Pg();$1();Bn=l(E(),1),mZ=e=>e?.getBoundingClientRect().top??0});function xZ(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Qc(e,t){let n=xZ(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??HP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function pu(e,t){let n=xZ(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,HP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??HP(e))-r)}var HP,i0=p(()=>{"use strict";HP=e=>e.documentElement.scrollHeight});function yZ({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,zo.useState)(t),[c,u]=(0,zo.useState)(""),f=(0,zo.useRef)(i);f.current=i;let m=(0,zo.useRef)(null),g=(0,zo.useRef)(n);(0,zo.useEffect)(()=>{s.current=()=>{let _=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:_?.defaultView&&_.readyState==="complete"?Qc(_,_.defaultView.scrollY):null}}},[s,a]),(0,zo.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(_,v){let S=_.getAttribute("href"),R=new URL(v.link,window.location.origin);if(!S||!URL.canParse(S,R))return;let P=new URL(S,R),C=P.origin===window.location.origin?await e.find(P.pathname):void 0;C?(u(""),g.current=null,d(C)):u((0,Kg.sprintf)((0,Kg.__)("Links to %s open only on the live site.","spacepress-admin"),P.origin===window.location.origin?P.pathname:P.host||P.href))}function x(_){_.key==="Escape"&&!_.defaultPrevented&&f.current()}(0,zo.useEffect)(()=>(document.addEventListener("keydown",x),()=>document.removeEventListener("keydown",x)),[]);let b=(0,zo.useRef)(a);b.current=a;let w=(0,zo.useRef)(new WeakSet);function y(_){!_||w.current.has(_)||(w.current.add(_),_.addEventListener("click",v=>{let S=v.target.closest("a[href], area[href]");!S||S.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(S,b.current))},!0),_.addEventListener("auxclick",v=>v.preventDefault(),!0),_.addEventListener("keydown",x))}return(0,zo.useEffect)(()=>{let _=requestAnimationFrame(function v(){let S=m.current?.querySelector("iframe")?.contentDocument;y(S),(!S||S.URL==="about:blank"||S.readyState!=="complete")&&(_=requestAnimationFrame(v))});return()=>cancelAnimationFrame(_)},[a]),(0,Xg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Kg.__)("Preview","spacepress-admin"),children:[(0,Xg.jsx)(W1,{page:a,copy:r(a),onLoad:({contentDocument:_})=>{y(_),_&&g.current&&_.defaultView?.scrollTo(0,pu(_,g.current))}},a.key),(0,Xg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var zo,Kg,Xg,wZ=p(()=>{"use strict";zo=l(H(),1),Kg=l(Pe(),1);$1();i0();Xg=l(E(),1)});import{ReviewItems as hfe,useReview as bfe}from"@spacepress-admin/admin-toolkit";function vZ({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:u}=bfe(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],x=r?(0,zt.sprintf)((0,zt.__)("Publish %s?","spacepress-admin"),r.title):(0,zt.__)("Review & publish","spacepress-admin");return(0,En.jsxs)(yr.Modal,{title:x,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,En.jsx)(yr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,zt.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,En.jsx)(yr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,zt.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,zt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,En.jsx)(yr.Notice,{status:"warning",isDismissible:!1,children:(0,zt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,En.jsx)("p",{children:f.state==="published"?(0,zt.__)("This version is already published.","spacepress-admin"):(0,zt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,En.jsx)(yr.Spinner,{}),r&&(m||a)&&(0,En.jsxs)(En.Fragment,{children:[(0,En.jsx)("p",{className:"studio-publish__lead",children:(0,zt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,En.jsx)("p",{className:"studio-publish__lead",children:(0,zt.sprintf)((0,zt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,En.jsx)(yr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,zt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,zt.sprintf)((0,zt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,zt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,En.jsxs)(yr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:w=0})=>(0,zt.sprintf)((0,zt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",w,"spacepress-admin"),b,w)).join(" ")," ",(0,zt.__)("Visitors never see notes.","spacepress-admin")]}),(0,En.jsx)(hfe,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,En.jsxs)("footer",{children:[(0,En.jsx)(yr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,zt.__)("Keep editing","spacepress-admin")}),m&&(0,En.jsx)(yr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void u("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,zt.__)("Publishing","spacepress-admin"):(0,zt.__)("Publish","spacepress-admin")})]})]})}var yr,zt,En,SZ=p(()=>{"use strict";yr=l(nt(),1),zt=l(Pe(),1),En=l(E(),1)});function vfe(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function _Z(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Sfe(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(Ti.store).getEditedEntityRecord("postType",t,n);if(i&&EZ({...i,content:E1(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function kZ(e,{records:t,build:n},o){let r=e.resolveSelect(Ti.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),u=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(u&&EZ(u,a.data))continue;if(Tn(a.name)){await Sfe(e,a)||s.push(a);continue}(!!u&&a.build===void 0&&n===o.build&&a.version===o.versionOf(UP(a))&&a.base===(d?u._rev:u.sp_base)&&!e.select(Ti.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function _fe(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,WP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([u,f])=>u.startsWith("_")||/^(style|className|url|id)$/.test(u)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function TZ({ready:e,build:t,draft:n,collect:o}){let r=(0,uu.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,uu.useDispatch)(CZ.store),c=(0,uu.useSelect)(h=>{let x=h(Ti.store).getCurrentUser()?.id,b=h(Ti.store).getEntityRecord("root","__unstableBase",void 0)?.home;return x&&b?[wfe,x,new URL(b).pathname].join("-"):null},[]),u=(0,Dl.useRef)({build:t,draft:n,collect:o});u.current={build:t,draft:n,collect:o};let f=(0,Dl.useCallback)(h=>{let{draft:x}=u.current;return x?.items.some(b=>kt(R1[b.rest],b.id)===h)?x.id:null},[]),m=(0,Dl.useCallback)(()=>{if(!c)return;if(zP)return _Z(c,null);let h=r.select(Ti.store),x=u.current.collect().flatMap(({name:_,id:v,data:S})=>{if(!Number(v))return[];let R=kt(_,v),P=_==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,C=h.getEditedEntityRecord("postType",_,v);return[{name:_,id:Number(v),title:String(Zp(C&&C.title)||(0,Uo.__)("(no title)","spacepress-admin")),version:f(R),data:S,base:(_==="sp_tsx_text"?P?.rev:xi.get(R)?.base)??null,...P?.page!==void 0&&{page:Number(P.page)}}]}),b=new Set(x.map(UP)),w=Zg.get(c),y=(w?.records??[]).filter(_=>!b.has(UP(_))).map(_=>w.build===u.current.build?_:{..._,build:w.build});_Z(c,{at:x.length||!w?Date.now():w.at,build:u.current.build,records:[...x,...y]})},[c,r,f]),g=(0,Dl.useCallback)(async h=>{if(!c)return;let x=R=>R.length?Zg.set(c,{...h,records:R}):Zg.delete(c),{fresh:b,old:w}=await kZ(r,h,{build:u.current.build,versionOf:f});if(!b.length&&!w.length){x([]),d(FP),m();return}x([...b,...w]);let y=R=>{x(R),d(FP),d(xfe),m(),R.length&&g({...h,records:R})},_=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let R=await kZ(r,h,{build:u.current.build,versionOf:f}),{editEntityRecord:P}=r.dispatch(Ti.store),C=[...R.old],I=!0;for(let k of R.fresh){let M=I?{}:{isCached:!0};if(k.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(k.id,k.page,k.base,k.data,M)){C.push(k);continue}}else{let N=r.select(Ti.store).getRawEntityRecord("postType",k.name,k.id),{content:L,...T}=k.data,O=typeof L=="string"?Yc(L,N?._rev):void 0;await P("postType",k.name,k.id,{...T,...O!==void 0&&{content:O,blocks:(0,WP.parse)(O)}},M)}I=!1}y(C);let A=R.fresh.filter(k=>!C.includes(k));A.length&&s((0,Uo.sprintf)((0,Uo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),jP(A)),{type:"snackbar",id:"studio-recovered"})},S=()=>navigator.clipboard.writeText(_fe(w)).then(()=>void s((0,Uo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Uo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Uo.sprintf)((0,Uo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),jP(b),_),w.length>0&&(0,Uo.sprintf)((0,Uo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),jP(w),_)].filter(Boolean).join(" "),{id:FP,isDismissible:!1,actions:[...b.length?[{label:(0,Uo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...w.length?[{label:(0,Uo.__)("Copy text","spacepress-admin"),onClick:()=>void S()}]:[],{label:(0,Uo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:R}of[...b,...w])window.sessionStorage.removeItem(yfe(R));y([])}}]})},[c,r,f,m,d,s,a,i]);(0,Dl.useEffect)(()=>{if(!e||!c)return;zP=!1;let h=Zg.get(c)??(r.select(Ti.store).__experimentalGetDirtyEntityRecords().length?null:vfe(c));h&&(Zg.set(c,h),g(h));let x=0,b=()=>{x||=window.setTimeout(()=>{x=0,m()},400)},w=()=>{clearTimeout(x),x=0,m()},y=r.subscribe(b,Ti.store);return window.addEventListener("pagehide",w),()=>{y(),window.removeEventListener("pagehide",w),w()}},[e,c,r,g,m])}var Dl,WP,Ti,uu,RZ,Uo,CZ,FP,xfe,yfe,wfe,Zg,zP,UP,jP,EZ,PZ=p(()=>{"use strict";Dl=l(H(),1),WP=l(Si(),1),Ti=l(vt(),1),uu=l(Te(),1),RZ=l(Na(),1),Uo=l(Pe(),1),CZ=l(xo(),1);Lo();Jo();wg();bg();FP="studio-recovery",xfe="wpEditorAutosaveRestore",yfe=e=>"wp-autosave-block-editor-post-"+e,wfe="wp-autosave-spacepress-pages",Zg=new Map,zP=!1;(0,RZ.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{zP=!0});UP=({name:e,id:t})=>kt(e,t),jP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),EZ=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?eP(Zp(e.content),o):JSON.stringify(Zp(e[n]))===JSON.stringify(o))});function IZ({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Jg.useRef)(null);(0,Jg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let u=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!u||c.button!==0||c.target.closest("button"))return;let f=u.getBoundingClientRect(),m=f.width/(u.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let u=i.current;if(!u||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!Rfe.includes(c.key))||(u.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Jg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+kfe,u=a.getSelection(),f=()=>{let b=u?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),w=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),w){w.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let y=a.caretPositionFromPoint?.(s.x,s.y);y&&u?.collapse(y.offsetNode,y.offset)},x=requestAnimationFrame(function b(){if(i.current===s){if(m){let w=s.keys.shift();if(w===void 0){i.current=null;return}if(w==="All"){let y=(u?.anchorNode instanceof d.Element?u.anchorNode:u?.anchorNode?.parentElement)?.closest("[contenteditable]");y&&u?.selectAllChildren(y)}else if(w==="End"||w==="Home")u?.modify("move",w==="End"?"forward":"backward","lineboundary");else if(w==="Backspace")a.execCommand("delete");else{let y=w;for(;s.keys[0]?.length===1;)y+=s.keys.shift();a.execCommand("insertText",!1,y)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}x=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(x)},[t,n,r])}var Jg,kfe,Rfe,NZ=p(()=>{"use strict";Jg=l(H(),1),kfe=2e3,Rfe=["End","Home","Backspace"]});function Nfe({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?Efe:0,s=o?12:Cfe,a=e*t+(e-1)*a0;return{inset:i,edge:s,overview:Math.min(.5,Math.max(o?136/t:0,s0((r.width-i-s*2)/a))),focus:s0(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Qg,Math.min(1,(r.width-i-s-(o?s:BZ))/t))}}function VZ(e,t,n){let[o,r]=(0,hn.useState)(null),[i,s]=(0,hn.useState)({width:0,height:0}),[a,d]=(0,hn.useState)(null),c=(0,OZ.useReducedMotion)(),{width:u,all:f}=e,{inset:m,edge:g,overview:h,focus:x,single:b}=Nfe(e,i),w=(0,hn.useRef)(u),y=w.current!==u,_=(y?null:a)??(f?h:b);(0,hn.useLayoutEffect)(()=>{y&&(w.current=u,d(null))},[y,u]);let v=f?0:i.width-m-g-(e.aside&&!e.narrow?BZ:g),S=(0,hn.useCallback)(T=>m+g+Math.max(0,(v-u*T)/2),[m,g,v,u]),R=S(_),P=(0,hn.useRef)({zoom:0,start:0}),C=(0,hn.useRef)(null),I=(0,hn.useRef)(0),[A,k]=(0,hn.useState)(0);(0,hn.useEffect)(()=>{if(!o)return;let T=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return T.observe(o),()=>T.disconnect()},[o]);let M=(0,hn.useCallback)((T,O)=>{P.current={zoom:T,start:O},o?.style.setProperty("--z",String(T)),o?.style.setProperty("--x",O+"px")},[o]);(0,hn.useLayoutEffect)(()=>{if(!o||!i.width)return;let T={...P.current,left:o.scrollLeft,top:o.scrollTop},O=C.current;cancelAnimationFrame(I.current);let F=T.zoom===0;if(!F&&!O&&T.zoom===_&&T.start===R)return;let D=(U,W,q)=>{if(O&&"page"in O){let z=O.page*(u+a0)*_,$=O.at===void 0?0:Math.max(0,O.top?O.at*_+Pi-AZ:O.at*_-(i.height-Pi)/3);o.scrollTo(T.left+(z-T.left)*U,T.top+($-T.top)*U)}else{let{x:z,y:$}=O?O.point:{x:R,y:Pi};o.scrollTo((T.left+z-T.start)/T.zoom*W+q-z,(T.top+$-Pi)/T.zoom*W+Pi-$)}};if(F||c||y||O?.now){M(_,R),(!F||O)&&D(1,_,R),y&&!f&&(o.scrollLeft=0),C.current=null;return}let V=performance.now(),B=U=>{let W=Math.min(1,Math.max(0,(U-V)/Ife)),q=1-(1-W)**3,z=T.zoom*(_/T.zoom)**q,$=T.start+(R-T.start)*q;M(z,$),D(q,z,$),W<1?I.current=requestAnimationFrame(B):C.current=null};return I.current=requestAnimationFrame(B),()=>cancelAnimationFrame(I.current)},[o,i.width,i.height,_,R,u,c,M,A,y,f]);let N=(0,hn.useCallback)((T,O)=>{C.current=O,d(T),k(F=>F+1)},[]),L={x:i.width/2,y:i.height/2};return(0,hn.useEffect)(()=>{if(!t||!o)return;let T=n?.ownerDocument.documentElement,O=n?.ownerDocument.defaultView?.frameElement,F=new AbortController,{signal:D}=F,V=()=>{C.current&&(cancelAnimationFrame(I.current),C.current=null,d(P.current.zoom))},B=(ee,xe,ke)=>{let de=o.getBoundingClientRect(),ve=ee===T?O?.getBoundingClientRect():null,ie=ve?P.current.zoom:1;return{x:(ve?.left??0)+xe*ie-de.left,y:(ve?.top??0)+ke*ie-de.top}},U=ee=>{if(!ee.ctrlKey&&!ee.metaKey)return V();ee.preventDefault(),N(s0(P.current.zoom*Math.exp(-ee.deltaY/240)),{point:B(ee.currentTarget,ee.clientX,ee.clientY),now:!0})},W,q=0,z,$=()=>{q=0,z?.(),z=void 0},X=ee=>{if(V(),ee.touches.length!==2||!P.current.zoom)return;let[xe,ke]=ee.touches,de=Math.hypot(xe.screenX-ke.screenX,xe.screenY-ke.screenY);if(!de)return;ee.preventDefault();let{zoom:ve,start:ie}=P.current,ye=B(ee.currentTarget,(xe.clientX+ke.clientX)/2,(xe.clientY+ke.clientY)/2),ae=(o.scrollLeft+ye.x-ie)/ve,Y=(o.scrollTop+ye.y-Pi)/ve;W=(pe,Q)=>{let Se=s0(ve*Math.hypot(pe.screenX-Q.screenX,pe.screenY-Q.screenY)/de),re=(pe.screenX+Q.screenX-xe.screenX-ke.screenX)/2,fe=(pe.screenY+Q.screenY-xe.screenY-ke.screenY)/2,Me=S(Se);M(Se,Me),o.scrollTo(ae*Se+Me-ye.x-re,Y*Se+Pi-ye.y-fe)}},J=ee=>{if(!W||ee.touches.length!==2)return;let[xe,ke]=ee.touches;z=()=>W?.(xe,ke),q||=requestAnimationFrame($)},he=()=>{W&&(cancelAnimationFrame(q),$(),W=void 0,d(P.current.zoom))};for(let ee of[o,T])ee?.addEventListener("wheel",U,{passive:!1,signal:D}),ee?.addEventListener("touchstart",X,{passive:!1,signal:D}),ee?.addEventListener("touchmove",J,{passive:!0,signal:D}),ee?.addEventListener("touchend",he,{signal:D}),ee?.addEventListener("touchcancel",he,{signal:D});return()=>{F.abort(),cancelAnimationFrame(q)}},[o,t,n,N,M,S]),{setStage:r,stage:o,room:i,zoom:_,narrow:e.narrow,tail:f&&_>=Qg?Math.max(g,i.width-R-u*_):g,editable:_>=Qg,inFit:a===null,fit:()=>N(null,f?{page:0}:{point:{x:R,y:Pi}}),at:()=>Math.max(0,((o?.scrollTop??0)+AZ-Pi)/(P.current.zoom||1)),step(T,O=L){let F=T>0?MZ.find(D=>D>_+.01):MZ.findLast(D=>D<_-.01);F&&N(F,{point:O})},show(T,O,F=!1){N(_>=Qg?a:f?Math.max(Qg,x):null,{page:f?T:0,at:O,top:F})},land:(T,O)=>N(a,{page:f?T:0,at:O,top:!0,now:!0}),reset:()=>N(null,{page:0,now:!0})}}var hn,OZ,LZ,DZ,a0,Pi,Cfe,Efe,BZ,Qg,Tfe,Pfe,MZ,Ife,AZ,s0,HZ=p(()=>{"use strict";hn=l(H(),1),OZ=l(ar(),1),LZ=994,DZ=390,a0=94,Pi=87,Cfe=19,Efe=199,BZ=247,Qg=.4,Tfe=.1,Pfe=2,MZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Ife=280,AZ=52,s0=e=>Math.min(Pfe,Math.max(Tfe,e))});import{unlock as Mfe}from"@spacepress-admin/admin-toolkit";function UZ(e,t){let n=Mfe(e.select(GP.store)).getUndoManager();if(!jZ.has(n)){jZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:u})=>{if(typeof u=="string")return!0;let f=`${u.name}/${u.recordId}`;return u.kind!==FZ?!$P.get(f):($P.set(f,($P.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(GP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:FZ,name:o,recordId:r},changes:{text:{from:zZ,to:++zZ}}}])}var GP,FZ,jZ,$P,zZ,WZ=p(()=>{"use strict";GP=l(vt(),1),FZ="spacepress/theirs",jZ=new WeakSet,$P=new Map,zZ=0});import{errorMessage as Afe}from"@spacepress-admin/admin-toolkit";function GZ(e,t,n){typeof t?._rev!="string"||typeof n._rev!="string"||(Ho(e)==="sp_tsx_page"?window.spPageCopies?.became(t._rev,n._rev):window.spComponentText?.became?.(e.id,n._rev))}function XZ(e,{page:t,access:n,others:o}){let r=(0,td.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,td.useDispatch)(KZ.store),[u,f]=(0,ct.useState)(null),[m,g]=(0,ct.useState)(!0),[h,x]=(0,ct.useState)(null),[b,w]=(0,ct.useState)(null),y=(0,ct.useRef)(!1),_=(0,td.useSelect)(Y=>Y(Wo.store).__experimentalGetDirtyEntityRecords(),[]),v=_.filter(({kind:Y,name:pe,key:Q})=>Y==="postType"&&Q!==void 0&&Object.hasOwn(ha,pe)),S=_.length-v.length,R=e&&Ru(),{postType:P,postId:C}=t,I=(0,ct.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let pe=Y(Wo.store),Se=(R?[{name:P,id:C},...pe.__experimentalGetDirtyEntityRecords().flatMap(({kind:re,name:fe,key:Me})=>re==="postType"&&Me!==void 0?[{name:fe,id:Me}]:[]),...gg().map(re=>({name:Ho(re),id:re.id}))]:[]).filter(({name:re})=>Tn(re)).map(({name:re,id:fe})=>wP(pe,re,fe));return Se.includes("disconnected")?"reconnecting":Se.includes("connecting")?"syncing":Y(YZ.store).isPostSavingLocked()?"locked":null},[e,n,R,P,C]),A=(0,td.useSelect)(I,[I]),[k,M]=(0,ct.useState)(!1);(0,ct.useEffect)(()=>{if(A!=="locked")return M(!1);let Y=setTimeout(()=>M(!0),4e3);return()=>clearTimeout(Y)},[A]);let N=A==="locked"&&R&&!k?"syncing":A,L=(0,ct.useRef)({holdOf:I,company:!1,found:u});L.current.holdOf=I,L.current.found=u,L.current.company||=o;let T=(0,ct.useCallback)(()=>{let Y=L.current.holdOf(r.select);if(Y==="access")throw new Error((0,Tt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,Tt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,Tt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),O=(0,ct.useRef)(!1),F=(0,ct.useRef)(new Set),D=(0,ct.useCallback)(async()=>{let Y=await fu();return O.current&&(Y.draft?C1(r,Y.draft.items):hg(),f(Y)),Y},[r]);(0,ct.useEffect)(()=>{if(!e)return;let Y=!0;return O.current=!0,D().then(({draft:pe})=>{let Q=Y&&l0(pe);!pe||!Q||d((0,Tt.sprintf)((0,Tt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Q,pe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(Ofe))}),()=>{Y=!1,O.current=!1,hg(r)}},[e,D,r,d]);let V=(0,ct.useCallback)(()=>r.select(Wo.store).__experimentalGetDirtyEntityRecords().flatMap(({kind:Y,name:pe,key:Q})=>{if(Y!=="postType"||Q===void 0||!Object.hasOwn(ha,pe))return[];let Se=T1(r,pe,Q);return Object.keys(Se.edits).length?[{name:pe,id:Q,...Se}]:[]}),[r]),B=(0,ct.useCallback)(()=>{for(let{kind:Y,name:pe,key:Q}of r.select(Wo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Q!==void 0&&Object.hasOwn(ha,pe)&&Tn(pe)&&P1(r,pe,Q)},[r]);(0,ct.useEffect)(()=>{if(!R||!u)return;let Y=0,pe=()=>{Y||=window.setTimeout(()=>{Y=0,y.current||B()},250)};pe();let Q=r.subscribe(pe,Wo.store);return()=>{Q(),clearTimeout(Y)}},[R,u,r,B]);let[U,W]=(0,ct.useState)(null),q=(0,ct.useCallback)(async(Y,pe=null)=>{let Q=r.select(Wo.store),Se=L.current.found?.draft??null,re=new Map(gg().map(se=>[kt(Ho(se),se.id),se])),fe=new Map((Y.draft?.items??[]).map(se=>[kt(Ho(se),se.id),se])),Me=Array.from(fe).filter(([se,ne])=>!Tn(Ho(ne))&&c0(ne)!==c0(re.get(se))&&Q.hasEditsForEntityRecord("postType",Ho(ne),ne.id));if(Me.length&&!pe){let se=Y.versions.find(({id:ne})=>ne===Y.draft.id);return W({version:se,next:Y,pages:Me.map(([,{title:ne}])=>`\u201C${ne}\u201D`).join(", ")}),!1}let We=Array.from(re).filter(([se,ne])=>fe.get(se)?.base!==ne.base&&Q.hasEntityRecord("postType",Ho(ne),ne.id)),G=await Promise.all(We.map(async([,se])=>({item:se,row:await iK(se)})));if(!O.current)return!1;let oe=Se!==null&&Y.versions.find(({id:se})=>se===Se.id)?.state==="published";return r.batch(()=>{hg();for(let{item:se,row:ne}of G){let me=Ho(se),Qe=Q.getEntityRecord("postType",me,se.id);oe&&GZ(se,Qe,ne),r.dispatch(Wo.store).receiveEntityRecords("postType",me,[ne])}Y.draft&&C1(r,Y.draft.items);for(let se of new Set([...re.keys(),...fe.keys()])){let[ne,me]=se.split("/");Tn(ne)||c0(fe.get(se))===c0(re.get(se))||!Q.hasEntityRecord("postType",ne,me)||oe&&!fe.has(se)||Q.hasEditsForEntityRecord("postType",ne,me)&&!(pe==="theirs"&&Me.some(([mt])=>mt===se))||(r.dispatch(Wo.store).clearEntityRecordEdits("postType",ne,me),UZ(r,se))}}),L.current.found=Y,f(Y),W(null),B(),!0},[r,B]),z=(0,ct.useRef)(!1),$=(0,ct.useCallback)(async()=>{if(!R||!L.current.found)return!0;if(y.current)return z.current=!0,!0;let Y=await fu();if(!O.current||y.current)return!0;let pe=L.current.found,Q=({versions:Me})=>Me.map(({id:We,state:G})=>We+G).join();if(Q(Y)===Q(pe)&&Y.live===pe.live)return!0;let Se=new Map(pe.versions.map(({id:Me,state:We})=>[Me,We])),re=Y.versions.find(({id:Me,state:We})=>Se.get(Me)!==We),fe=await q(Y);return fe&&re&&!re.mine&&!Se.has(re.id)?s((0,Tt.sprintf)((0,Tt.__)("%1$s saved Version %2$d.","spacepress-admin"),re.author,re.number),{id:"studio-peer",type:"snackbar"}):fe&&re?.state==="published"&&s((0,Tt.sprintf)((0,Tt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),re.number),{id:"studio-peer",type:"snackbar"}),fe},[R,q,s]),X=(0,ct.useCallback)(async()=>{if(!R)return;let Y=await fu();if(Y.draft?.id!==L.current.found?.draft?.id&&!await q(Y))throw new Error((0,Tt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[R,q]),J=(0,ct.useCallback)(async()=>{let Y=r.select(Wo.store);if(T(),R&&!await MI())throw new Error((0,Tt.__)("Others are typing. Try again in a moment.","spacepress-admin"));B(),r.dispatch(qZ.store).__unstableMarkLastChangeAsPersistent();let pe=!!L.current.found?.documents,Q=V().map(se=>{let ne=Tn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof ne?.sp_base=="string"&&{sp_base:ne.sp_base},...ne&&pe&&{sp_document:AI(kt(se.name,se.id))}}}}),Se=new Set(Q.map(({name:se,id:ne})=>kt(se,ne))),re=gg(),{id:fe}=await(0,ed.default)({path:d0+"/reviews",method:"POST",data:{version:!0,...R&&{together:L.current.company}}}),Me=(se,ne,me)=>(0,ed.default)({path:`/wp/v2/${ha[se]}/${ne}`,method:"POST",data:{...me,sp_review:fe}}),We=0;for(let se of re){let ne=Ho(se);if(Se.has(kt(ne,se.id)))continue;let{content:me,_rev:Qe,...mt}=se.params;await Me(ne,se.id,{...mt,...ne==="page"&&{sp_base:se.base},...Qe!==void 0&&{_rev:Qe},...me!==void 0&&{content:Yc(String(me),Qe)},...pe&&se.document&&{sp_document:se.document}}),We++}for(let{name:se,id:ne,data:me,extra:Qe}of Q){let mt=re.find(et=>kt(Ho(et),et.id)===kt(se,ne))?.params;await Me(se,ne,{...mt,...me,...Qe}),We++}T(),await(0,ed.default)({path:`${d0}/reviews/${fe}/seal`,method:"POST",data:{count:We,...R&&{after:L.current.found?.draft?.id??0}}}),R&&M0();let G=await fu(),{draft:oe}=G;if(oe?.id!==fe)throw new Error((0,Tt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{C1(r,oe.items);for(let{name:se,id:ne,edits:me}of Q){let Qe=Y.getEntityRecord("postType",se,ne);Qe&&r.dispatch(Wo.store).receiveEntityRecords("postType",se,[Qe],void 0,!1,me)}}),L.current.company=o,R?(L.current.found=G,f(G),B()):await D(),oe},[r,V,D,T,R,B,o]),he=(0,ct.useCallback)(async()=>{await X();try{return await J()}catch(Y){if(Y.code!=="version_moved")throw Y;return await X(),J()}},[X,J]),[ee,xe]=(0,ct.useState)(null),ke=(0,ct.useCallback)(async Y=>{let pe=r.select(Wo.store);for(let Q of Y){let Se=Ho(Q),re=pe.getEntityRecord("postType",Se,Q.id);if(!re)continue;let fe=await(0,ed.default)({path:`/wp/v2/${Q.rest}/${Q.id}?context=edit`});GZ(Q,re,fe),r.dispatch(Wo.store).receiveEntityRecords("postType",Se,[fe])}},[r]),de=(0,ct.useCallback)(async(Y,pe,Q)=>{if(y.current)return!1;y.current=!0,x(Y),c("studio-save");try{return await pe(),!0}catch(Se){return i(Afe(Se,Q),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{y.current=!1,x(null),z.current&&(z.current=!1,$().catch(()=>{}))}},[i,c,$]),ve=(0,ct.useCallback)(()=>de("save",async()=>{if(T(),!V().length)return;let Y=u?.draft&&l0(u.draft),{number:pe}=await he();c("studio-stale"),a(Y?(0,Tt.sprintf)((0,Tt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),pe,Y,u.draft.number):(0,Tt.sprintf)((0,Tt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),pe),{id:"studio-save",type:"snackbar"})},(0,Tt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[de,u,V,he,T,a,c]),ie=(0,ct.useCallback)(()=>de("save",async()=>{if(T(),R){await X(),B();let fe=L.current.found?.draft??null,Me=l0(fe);if(Me&&!V().length)throw $Z(Me,fe);if((V().length||fe?.outdated)&&(fe=await he()),!fe)throw new Error((0,Tt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),xe(fe);return}let Y=u?.draft??null,pe=await fu(),Q=pe.draft&&pe.draft.id!==Y?.id?pe.versions.find(({id:fe})=>fe===pe.draft.id):void 0;if(Q&&!F.current.has(Q.id))throw F.current.add(Q.id),f(fe=>fe&&{...fe,versions:pe.versions}),new Error((0,Tt.sprintf)((0,Tt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Q.number,Q.author));if(Y&&pe.draft?.id===Y.id&&(Y=pe.draft),Y&&pe.versions.find(({id:fe})=>fe===Y.id)?.state!=="ready"&&!V().length)throw await D(),new Error((0,Tt.sprintf)((0,Tt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let re=l0(Y);if(re)throw $Z(re,Y);(!Y||Y.outdated||V().length)&&(Y=await he()),c("studio-stale"),xe(Y)},(0,Tt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[de,u,D,V,he,c,T,R,X,B]),ye=(0,ct.useCallback)(async Y=>{let pe=R?ee:u?.draft;if(T(),y.current||pe?.id!==Y)throw new Error((0,Tt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));y.current=!0,x("publish");try{let Q;await(0,ed.default)({path:`${d0}/reviews/${Y}/publish`,method:"POST"}).catch(G=>{Q=G});let Se=await fu(),re=Se.versions.find(G=>G.id===Y)?.state==="ready",fe={...Se,draft:re?pe:null};if(R&&Se.versions.find(G=>G.id===Y)?.state==="published")M0(),await q(Se);else if(Se.live!==pe.number)throw R||f(fe),Q??new Error((0,Tt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));R||(hg(),await ke(pe.items),f(fe));let Me=r.select(Wo.store),We=pe.items.flatMap(G=>(G.rest==="pages"?Me.getEntityRecord("postType","page",G.id)?.status:"publish")==="publish"?[]:[G.title]);w({number:pe.number,hidden:We})}finally{y.current=!1,x(null)}},[u,ee,R,q,T,ke,r]),ae=v.length>0;return(0,ct.useEffect)(()=>{ae&&w(null)},[ae]),{ready:u!==null,supported:m,busy:h,unsaved:ae,others:S,save:ve,review:ie,reviewing:ee,closeReview:()=>xe(null),publish:ye,announced:b,reload:D,collect:V,sync:$,hold:N,shared:R,open:v.map(({name:Y})=>Y),conflict:U,settleConflict:Y=>{U&&q(U.next,Y)},build:u?.build??null,draft:u?.draft??null,live:u?.live??null,versions:u?.versions??[],dismiss:()=>w(null)}}var ct,ed,qZ,Wo,td,YZ,Tt,KZ,d0,l0,$Z,c0,fu,Ofe,ZZ=p(()=>{"use strict";ct=l(H(),1),ed=l(lo(),1),qZ=l(tn(),1),Wo=l(vt(),1),td=l(Te(),1),YZ=l(Xr(),1),Tt=l(Pe(),1),KZ=l(xo(),1);Lo();Jo();wg();WZ();Ng();bg();d0="/spacepress-admin/v1",l0=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",$Z=(e,{number:t})=>new Error((0,Tt.sprintf)((0,Tt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),e,t)),c0=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},fu=()=>(0,ed.default)({path:d0+"/versions"}),Ofe={draft:null,live:null,versions:[]}});function QZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,JZ.useRegistry)(),{at:s}=r,a=(0,eh.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(p0.store),u=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Qc(o.ownerDocument,s())};u&&(g.block={name:c.getBlockName(u)??"",path:[...c.getBlockParents(u),u].map(h=>c.getBlockIndex(h)),...f.clientId===u&&m.clientId===u&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),_l.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,eh.useEffect)(()=>e?Bv(a):void 0,[e,a]);let d=(0,eh.useCallback)(({block:c})=>{let u=i.select(p0.store);if(!c||u.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=u.getBlockOrder(f)[h]??"gone";if(u.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(p0.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var eh,p0,JZ,eJ=p(()=>{"use strict";eh=l(H(),1),p0=l(tn(),1),JZ=l(Te(),1);Lo();i0()});var tJ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='51fcd9437d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","51fcd9437d"),e.appendChild(document.createTextNode(`.studio-off {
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
`)),document.head.appendChild(e)}});var nJ={};$t(nJ,{Studio:()=>Lfe});function Lfe({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Ra.useRegistry)(),s=(0,u0.useViewportMatch)("medium","<"),a=(0,u0.useMediaQuery)("(max-width: 1000px)"),{canvas:d}=$G(),[c,u]=(0,De.useState)(null),f=c?.postType===e&&c.postId===t?c:null,m=f?.body??null,g=TK({postType:e,postId:t},m,!!f?.layout,n,o),h=(0,De.useRef)(()=>{}),x=XK({on:g.enabled,postType:e,postId:t,onVersions:(0,De.useCallback)(()=>h.current(),[])}),{people:b,me:w}=x,y=XZ(g.enabled,{page:{postType:e,postId:t},access:x.access,others:b.length>0}),{sync:_}=y;h.current=()=>void _().catch(()=>{});let v=(0,Ra.useSelect)(ce=>{let He=g.enabled&&ce(qP.store).getEntityRecord("postType",e,t);return!!He&&He.status==="auto-draft"},[g.enabled,e,t]),S=g.enabled&&y.supported&&!v,[R,P]=(0,De.useState)(null);(0,De.useEffect)(()=>{v&&P(!0)},[v]);let C=S&&!(R??!!f?.deck),{pages:I,key:A,capture:k}=g,M=I.findIndex(ce=>ce.key===A),N=Math.max(0,M),L=M>=0,T=I.find(ce=>ce.key===A),[O,F]=(0,De.useState)(!1),D=s||O,[V,B]=(0,De.useState)(!1),[U,W]=(0,De.useState)(null),[q,z]=(0,De.useState)(!1),[$,X]=(0,De.useState)(!1),[J,he]=(0,De.useState)(null),[ee,xe]=(0,De.useState)(null),[ke,de]=(0,De.useState)(null),[ve,ie]=(0,De.useState)(!1),ye=D?DZ:LZ,ae=VZ({count:Math.max(1,I.length),width:ye,all:d,outline:V&&!U,narrow:a,aside:ve},C&&!U,m),Y=MK(m,A,!!f?.layout,C),[pe,Q]=(0,De.useState)({}),Se=(0,De.useCallback)((ce,He)=>Q(at=>at[ce]===He?at:{...at,[ce]:He}),[]),re=Math.max(...(d?I:I.filter(ce=>ce.key===A)).map(ce=>pe[ce.key]??0),0),fe=(0,Ra.useSelect)(ce=>{let He=ce(qP.store).getEntityRecord("root","__unstableBase",void 0);return He?.home?new URL(He.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:Me}=y,We=Me&&!Me.outdated&&!Me.items.some(({stale:ce})=>ce)?Me.id:null,G=ce=>{let He=g.unsaved.has(ce.key)?ZG(ce.key):void 0;return He?{html:He}:We?{version:We}:null};(0,De.useLayoutEffect)(()=>{if(C)return(0,mu.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!a),(0,mu.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,mu.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,mu.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[C,a]);let oe=(0,Ra.useSelect)(ce=>O1(ce),[]),se=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{!C||!oe||oe===J1||(se.current=oe,Qp(i).disableComplementaryArea("core"))},[C,oe,i]),(0,De.useEffect)(()=>{if(C)return()=>{se.current&&Qp(i).enableComplementaryArea("core",se.current),se.current=null}},[C,i]);let ne=ce=>{W(null),P(!0),s||setTimeout(()=>Qp(i).enableComplementaryArea("core",ce))},{reload:me,save:Qe}=y;TZ({ready:C&&y.ready,build:y.build,draft:y.draft,collect:y.collect});let mt=(0,De.useCallback)(()=>{P(!1),me()},[me]);(0,De.useEffect)(()=>{if(!C)return;let ce=m?.ownerDocument,He=at=>{at.key.toLowerCase()!=="s"||!(at.metaKey||at.ctrlKey)||at.shiftKey||at.altKey||(at.preventDefault(),at.stopImmediatePropagation(),Qe())};return window.addEventListener("keydown",He,!0),ce?.defaultView?.addEventListener("keydown",He,!0),()=>{window.removeEventListener("keydown",He,!0),ce?.defaultView?.removeEventListener("keydown",He,!0)}},[C,m,Qe]),(0,De.useEffect)(()=>C?KG(Qe):void 0,[C,Qe]);let{zoom:et,stage:yt,show:dn,land:qo}=ae;(0,De.useEffect)(()=>{m?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/et+"px")},[m,et]);let ko=(0,De.useRef)(A),pn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{ko.current===A||!L||(ko.current=A,C&&dn(N,pn.current?.key===A||d?void 0:_l.get(A)?.place.y,!0))},[A,N,L,C,dn,d]);let so=(0,De.useRef)(null),dt=C&&Y.ready&&Y.height!==void 0&&(L||!d);(0,De.useLayoutEffect)(()=>{if(!dt||!("activeViewTransition"in document))return;let ce=document.activeViewTransition;ce instanceof ViewTransition&&ce.skipTransition()},[dt,A]),(0,De.useEffect)(()=>{if(!dt||!m||so.current)return;so.current=A;let ce=i.select(ka.store),He=ce.getSelectedBlockClientId(),at=He&&ce.getBlockOrder().length>1?m.querySelector(`[data-block="${He}"]`):null;at&&dn(N,at.getBoundingClientRect().top)},[dt,m,A,N,i,dn]);let{remember:ao,reselect:Kt}=QZ({on:C,live:dt,page:A,body:m,stage:ae}),[Ro,_r]=(0,De.useState)(!1),kr=(0,De.useCallback)(()=>d||a||ve?!1:(ie(!0),!0),[d,a,ve]),{hush:Rr,revealField:st}=zK({on:dt&&ae.editable&&!U,stage:yt,body:m,narrow:a,makeRoom:kr}),rn=(0,Ra.useSelect)(ce=>!!ce(ka.store).getSelectedBlockClientId(),[]);(0,De.useEffect)(()=>{if(rn||!ve)return;let ce=setTimeout(()=>ie(!1),600);return()=>clearTimeout(ce)},[rn,ve]);let un=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{if(!dt||!m){un.current=null;return}if(un.current===A)return;un.current=A;let ce=pn.current?.key===A?pn.current.place:void 0;pn.current=null;let He=_l.get(A);if(ce){so.current??=A,Rr(),qo(N,pu(m.ownerDocument,ce));return}!He||d||(Rr(),qo(N,pu(m.ownerDocument,He.place)),Kt(He))},[dt,m,A,N,d,Ro,qo,Kt,Rr]),IZ({on:C&&ae.editable&&!U,live:dt,page:A,stage:yt,body:m});let Wt=dt&&ae.editable&&!U,$n=(0,Ra.useSelect)(ce=>{let He=ce(ka.store),at=He.getBlockOrder(),Cr=He.getSelectedBlockClientId()??(at.length===1?at[0]:null),Mi=Cr&&He.getBlockName(Cr),ii=Mi&&window.spContentBlocks?.[Mi];return ii&&Object.keys(ii.fields).length?Cr:null},[]),[Vn,Ni]=(0,De.useState)(null),ze=LX({on:C&&!U,postType:e,postId:t,body:dt?m:null}),pt=!!Vn&&Vn===$n&&rn&&Wt&&!ze.open;(0,De.useEffect)(()=>{pt||Ni(null)},[pt]);let bn=ce=>{ce!==pt&&(i.dispatch(ka.store).__unstableMarkLastChangeAsPersistent(),ce&&$n?(B(!1),de(null),rn||i.dispatch(ka.store).selectBlock($n,null),Ni($n)):(Ni(null),st()))},Yo=()=>{bn(!1),document.querySelector("[data-studio-fields]")?.focus({preventScroll:!0})},Ko=(0,Ra.useSelect)(ce=>!!ce(Oe).getDashboardContext()?.page_comments,[]),ri=b.some(ce=>ce.here);HX({on:Wt&&ri,page:A,body:m,stage:yt});let Xo=TX({people:C&&!U?b:[],me:w,switcher:g,body:dt?m:null,live:dt,stage:ae,index:N}),Pa=(ce,He,at)=>{ao(),dn(He,at),a&&B(!1),ce.key!==A&&(ko.current=ce.id===null||!d?ko.current:ce.key,g.open(ce))},od=ce=>{k(),ao();let He=dt&&m&&ae.editable?Qc(m.ownerDocument,ae.at()):_l.get(A)?.place;ae.reset(),fT({canvas:ce}),!ce&&He&&(pn.current={key:A,place:He},un.current=null,_r(at=>!at))},rd=ce=>{ce&&(k(),ao(),dI.current=ce.key===A&&dt&&m?Qc(m.ownerDocument,ae.at()):_l.get(ce.key)?.place??null,W(ce))},dI=(0,De.useRef)(null),pI=(0,De.useRef)(null),yQ=()=>{let ce=pI.current?.();if(W(null),!ce)return;let{page:He,place:at}=ce;if(He.key===A){at&&m&&qo(N,pu(m.ownerDocument,at)),Rr();return}at&&(pn.current={key:He.key,place:at}),g.open(He)},wQ=ce=>{let He=new URL(ce,window.location.origin).pathname;rd(I.find(at=>at.path!==null&&Sg(at.path)===Sg(He))??T)},uI=ce=>{let He=i.select(ka.store).getSelectedBlockClientId(),at=dt&&m?.ownerDocument.defaultView?.frameElement,Cr=He&&m?.querySelector(`[data-block="${He}"]`),Mi=Cr&&(Cr.querySelector("[data-studio-chosen]")??Cr).getBoundingClientRect(),ii=yt?.getBoundingClientRect();if(!at||!Mi||!ii)return ae.step(ce);let vu=at.getBoundingClientRect(),Ia={x:vu.left-ii.left+(Mi.left+Mi.width/2)*et,y:vu.top-ii.top+(Mi.top+Math.min(Mi.height,80)/2)*et};ae.step(ce,Ia.x>0&&Ia.x<ii.width&&Ia.y>0&&Ia.y<ii.height?Ia:void 0)},v0=(0,De.useRef)(null),vQ=()=>{B(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,De.useEffect)(()=>{if(!V||!a)return;v0.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ce=at=>{let Cr=at.target;!v0.current?.contains(Cr)&&!Cr.closest?.("[data-studio-outline]")&&B(!1)},He=m?.ownerDocument;return document.addEventListener("pointerdown",ce,!0),He?.addEventListener("pointerdown",ce,!0),()=>{document.removeEventListener("pointerdown",ce,!0),He?.removeEventListener("pointerdown",ce,!0)}},[V,a,m]);let SQ=ce=>{if(ce.button!==0||ce.pointerType==="touch"||!yt||ce.target!==ce.currentTarget&&ce.target!==ce.currentTarget.firstElementChild)return;i.dispatch(ka.store).clearSelectedBlock();let{clientX:He,clientY:at}=ce,{scrollLeft:Cr,scrollTop:Mi}=yt,ii=Ia=>yt.scrollTo(Cr-Ia.clientX+He,Mi-Ia.clientY+at),vu=()=>{yt.removeAttribute("data-panning"),window.removeEventListener("pointermove",ii),window.removeEventListener("pointerup",vu)};yt.setAttribute("data-panning",""),window.addEventListener("pointermove",ii),window.addEventListener("pointerup",vu)},fI=(0,De.useCallback)(ce=>u(ce),[]),mI=(0,De.useMemo)(()=>I.flatMap(ce=>ce.path===null?[]:[ce.link]),[I]),_Q=(0,De.useMemo)(()=>({on:C,available:S,body:m,data:pt,links:mI,report:fI,showStudio:mt,setField:xe,whole:ke,setWhole:de,notesRoom:C?J:null}),[C,S,m,pt,mI,fI,mt,ke,J]);return(0,Nt.jsx)(LT.Provider,{value:_Q,children:(0,Nt.jsxs)("div",{className:C?"studio":"studio-off","data-narrow":a||void 0,"data-fields":pt||void 0,"data-previewing":U?"":void 0,style:{"--top":Pi+"px","--w":ye,"--gap":a0,"--count":d?Math.max(1,I.length):1,"--tall":re,"--tail":ae.tail+"px"},children:[C&&(0,Nt.jsx)(QX,{data:pt,setData:Wt&&$n&&!ze.open?bn:void 0,back:(0,Nt.jsx)(WY,{postType:e}),previewing:!!U,setPreviewing:ce=>{ce!==!!U&&(ce?rd(T):yQ())},phone:D,setPhone:F,outline:V,setOutline:B,all:d,setAll:od,many:I.length>1,narrow:a,versions:y,liveUrl:T&&T.path!==null?T.link:void 0,shareable:y.unsaved&&!y.hold,share:()=>z(!0),people:b,pages:I,follow:Xo,notes:ze,chat:()=>X(!0),openTools:()=>ne(i.select(ka.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Nt.jsx)("div",{ref:ae.setStage,className:C?"studio-stage":"studio-off",inert:C&&(U||pt)?"true":void 0,onPointerDown:C?SQ:void 0,children:(0,Nt.jsxs)("div",{className:C?"studio-row-of-pages":"studio-off",children:[C&&(0,Nt.jsx)(aX,{switcher:g,homePath:fe,stage:ae,all:d,width:ye,live:dt,editorHeight:dt?Y.height:void 0,copyOf:G,people:b,onHeight:Se,open:Pa,preview:rd,openTools:()=>ne("edit-post/document")}),(0,Nt.jsx)("div",{className:C?"studio-editor":"studio-off","data-live":dt||void 0,inert:C&&!Wt?"true":void 0,style:C?{"--i":d?N:0,"--h":Y.height??640}:void 0,children:(!g.enabled||y.ready)&&r}),Wt&&m&&!a&&!ee&&(0,Nt.jsx)(H1,{body:m,index:d?N:0,height:Y.height})]})}),C&&V&&!U&&!pt&&(0,Nt.jsx)(hZ,{people:b,switcher:g,homePath:fe,body:dt?m:null,height:Y.height,region:v0,close:vQ,open:Pa,reveal:ce=>{dn(N,ce),a&&B(!1)}}),C&&!U&&dt&&m&&yt&&ri&&(0,Nt.jsx)(kX,{page:A,body:m,stage:yt,me:w}),C&&!U&&(0,Nt.jsx)(bX,{notes:ze,room:he,comments:Ko&&T&&T.path!==null?T.link+"#spacefastPanel=comments":null}),C&&Xo.following&&(0,Nt.jsx)("div",{className:"studio-following",role:"status",style:{"--person":Xo.following.color,"--person-ink":ou(Xo.following.color)},children:(0,Nt.jsx)("button",{type:"button",onClick:()=>Xo.follow(null),children:(0,Ts.sprintf)((0,Ts.__)("Following %s. Stop","spacepress-admin"),Xo.following.name)})}),Wt&&m&&!ze.open&&(0,Nt.jsx)(cZ,{closeFields:Yo,index:d?N:0,body:m,height:Y.height,locked:!!f?.locked,field:ee,narrow:a}),C&&U&&(0,Nt.jsx)(yZ,{switcher:g,start:U,from:dI.current,shown:pI,phone:D,copyOf:G,exit:()=>W(null)},U.key),C&&!U&&!pt&&(0,Nt.jsxs)("div",{role:"group","aria-label":(0,Ts.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Nt.jsx)(bt,{icon:VC,label:(0,Ts.__)("Zoom out","spacepress-admin"),onClick:()=>uI(-1)}),(0,Nt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,Ts.__)("Fit to the window","spacepress-admin"),onClick:ae.fit,children:[Math.round(et*100),"%"]}),(0,Nt.jsx)(bt,{icon:bc,label:(0,Ts.__)("Zoom in","spacepress-admin"),onClick:()=>uI(1)}),(!s||d)&&I.length>1&&(0,Nt.jsx)(bt,{icon:lm,label:d?(0,Ts.__)("Edit one page","spacepress-admin"):(0,Ts.__)("Show all pages","spacepress-admin"),pressed:d,onClick:()=>od(!d)})]}),C&&(0,Nt.jsx)(uZ,{versions:y}),C&&y.reviewing!==null&&(0,Nt.jsx)(vZ,{id:y.reviewing.id,versions:y,close:y.closeReview,look:wQ},y.reviewing.id),$&&(0,Nt.jsx)(dX,{versions:y,close:()=>X(!1)}),q&&(0,Nt.jsx)(gK,{close:()=>z(!1)})]})})}var De,ka,u0,qP,Ra,mu,Ts,Nt,oJ=p(()=>{"use strict";De=l(H(),1),ka=l(tn(),1),u0=l(ar(),1),qP=l(vt(),1),Ra=l(Te(),1),mu=l(Na(),1),Ts=l(Pe(),1);Ge();hK();A1();PK();Lo();rP();QT();hP();lX();Zc();pX();vP();CX();PX();DX();Ng();FX();no();Zr();eZ();dZ();fZ();bZ();i0();wZ();SZ();PZ();fs();pP();NZ();HZ();ZZ();eJ();tJ();Nt=l(E(),1)});function iJ(e){return(0,rJ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(oJ(),nJ)),import("@spacepress-admin/schema")]);return{default:o=>(0,YP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,YP.jsx)(e,{...o})})}})}var rJ,YP,sJ=p(()=>{"use strict";rJ=l(H(),1),YP=l(E(),1)});function uJ(){let{on:e,notesRoom:t,body:n}=cn(),[o]=(0,Bl.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Bl.useState)(!1);(0,Bl.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,dJ.useSelect)(a=>[a(cJ.store).getSettings().isPreviewMode,a(pJ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Bl.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Bl.useEffect)(()=>()=>o.remove(),[o]),r?(0,aJ.createPortal)((0,fJ.jsx)(lJ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Bl,aJ,lJ,cJ,dJ,pJ,fJ,mJ=p(()=>{"use strict";Bl=l(H(),1),aJ=l(Er(),1),lJ=l(nt(),1),cJ=l(tn(),1),dJ=l(Te(),1),pJ=l(fg(),1);Zr();fJ=l(E(),1)});var gJ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Dfe,privateApis as Bfe}from"@wordpress/route";import{unlock as Vfe,useRouter as Hfe}from"@spacepress-admin/admin-toolkit";function hJ(e,t,n){let o=Dfe(),r=Hfe(),i=Ffe(),s=(0,Vl.useRef)(t?null:e??null);(0,Vl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Vl.useCallback)(u=>{o({to:n(u.postType,u.postId)})},[o,n]),d=e&&!Il(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Vl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Vl,Ffe,bJ=p(()=>{"use strict";Vl=l(H(),1);A1();({useCanGoBack:Ffe}=Vfe(Bfe))});function jfe(){let e=(0,yJ.useSelect)(t=>t(wJ.store).get("core","showIconLabels"),[]);(0,xJ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var xJ,yJ,wJ,vJ,SJ=p(()=>{"use strict";xJ=l(H(),1),yJ=l(Te(),1),wJ=l(fg(),1);vJ=jfe});import{useNavigate as zfe}from"@wordpress/route";function RJ(e,t,n){let o=zfe(),r=(0,f0.useRef)(null),i=(0,_J.useSelect)(s=>{let a=s(kJ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,f0.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var f0,_J,kJ,CJ=p(()=>{"use strict";f0=l(H(),1),_J=l(Te(),1),kJ=l(vt(),1)});function PJ(e,t){let n=(0,m0.useSelect)(r=>{let i=r(TJ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!Ufe.includes(i.code))return null;let s=r(KP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,m0.useDispatch)(KP.store);(0,EJ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var EJ,m0,TJ,KP,Ufe,IJ=p(()=>{"use strict";EJ=l(H(),1),m0=l(Te(),1),TJ=l(vt(),1),KP=l(xo(),1),Ufe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Wfe,useLinkProps as $fe}from"@wordpress/route";import{unlock as Gfe,SiteIconBackButton as qfe}from"@spacepress-admin/admin-toolkit";function NJ(){let{permalink:e,label:t}=(0,th.useSelect)(o=>{let r=o(Ca.store),i=r.getCurrentPostType(),s=i?o(MJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ut.jsx)(Ca.PluginMoreMenuItem,{icon:Qi,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,gu.__)("View post","spacepress-admin")}):null}function Jfe({to:e}){let t=Ap(),n=(0,Hl.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,wr.useEffect)(()=>{if(t)return nT(!0),()=>nT(!1)},[t]),t?.compact?(0,Ut.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,gu.__)("Dashboard","spacepress-admin"),children:[(0,Ut.jsx)(lt,{variant:"minimal",tone:"neutral",icon:Ji,label:(0,gu.__)("Go back","spacepress-admin"),onClick:()=>Bc("admin")}),(0,Ut.jsx)(Ca.PluginMoreMenuItem,{icon:xc,onClick:()=>Bc("palette"),children:(0,gu.__)("Search","spacepress-admin")}),n&&(0,Ut.jsx)(NJ,{})]}):(0,Ut.jsxs)(Ut.Fragment,{children:[!t&&(0,Ut.jsx)(qfe,{to:e,canRestore:()=>!Dv()}),n&&(0,Ut.jsx)(NJ,{})]})}function Qfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function eme({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);vJ(),RJ(t,n,i),PJ(t,n);let a=Wfe(),d=(0,wr.useRef)(),c=(0,Hl.useRefEffect)(L=>{L.inert=!0;function T(){r!==null&&a({to:s})}return L.parentElement?.addEventListener("click",T),()=>{L.parentElement?.removeEventListener("click",T),L.inert=!1}},[a,s,r]),{page:u,site:f,pageStyles:m,images:g,body:h,setBody:x,deck:b,styleRef:w,focusRef:y,revisionsRef:_}=QY(t,n,o),v=NY(h,t,n,o),{report:S}=cn();(0,wr.useEffect)(()=>S({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!u&&b}),[S,t,n,h,f,u,v.mode,b]);let R=(0,Hl.useMergeRefs)([w,y,o?c:null,d,x]),P=(0,wr.useRef)(null),C=$fe({to:s}),I=(0,Hl.usePrevious)(o)??o;(0,wr.useEffect)(()=>{o!==I&&(o?P.current?.focus():d.current?.focus())},[o,I]);let A=hJ({postType:t,postId:n},o,i),k=(0,th.useSelect)(L=>L(Ca.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:M}=(0,th.useDispatch)(Ca.store);(0,wr.useLayoutEffect)(()=>{k&&M("post-only")},[k,M]);let N=(0,wr.useMemo)(()=>({...e,...A,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,A,v.mode]);return!t||!n?null:(0,Ut.jsxs)("div",{ref:_,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Ut.jsxs)(Yfe,{postType:t,postId:n,settings:N,styles:e.styles,forceDisableBlockTools:o,contentRef:R,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ut.jsx)(Xfe,{children:(0,Ut.jsx)(eK,{canvas:v,page:u,site:f,pageStyles:m,body:h,deck:b,children:(0,Ut.jsx)(Jfe,{to:Qfe(t,n,s)})})}),f&&g.map((L,T)=>(0,Ut.jsx)(wY,{postId:n,postType:t,slot:L,interact:v.mode==="interact"},n+":"+T)),(0,Ut.jsx)(Zfe,{}),!o&&(0,Ut.jsx)(uJ,{})]}),v.fixed&&(0,Ut.jsx)(Tq,{}),v.mode==="interact"&&(0,Ut.jsx)(AY,{body:h,exit:v.exit}),(0,Ut.jsx)(Kfe,{isActive:!o}),o&&r!==null&&(0,Ut.jsx)("a",{...C,className:Z("spacepress-admin-site-editor__hyperlink",C.className),"aria-label":(0,gu.__)("Edit","spacepress-admin"),ref:P})]})}var wr,MJ,th,Ca,gu,Hl,Ut,Yfe,Kfe,Xfe,Zfe,tme,AJ,OJ=p(()=>{"use strict";Ae();ln();Ge();Nv();wr=l(H(),1),MJ=l(vt(),1),th=l(Te(),1),Ca=l(Xr(),1),gu=l(Pe(),1),Hl=l(ar(),1);jv();yq();vq();Uv();uY();vY();tK();KT();Lo();sJ();Zr();mJ();gJ();bJ();SJ();CJ();IJ();Ut=l(E(),1),{Editor:Yfe,FullscreenMode:Kfe,BackButton:Xfe,PreferencesModal:Zfe}=Gfe(Ca.privateApis);tme=(0,wr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ut.jsx)(eme,{...r,entityEditorPath:n})}return{default:t(e(o))}}),AJ=iJ(tme)});function nh({children:e}){return(0,LJ.jsx)(wo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var LJ,XP=p(()=>{"use strict";to();LJ=l(E(),1)});import{unlock as nme}from"@spacepress-admin/admin-toolkit";function rme({settings:e,template:t,postType:n,postId:o}){let r=(0,g0.useRef)(null);return(0,Ea.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Ea.jsx)(Ps.BlockContextProvider,{value:{postId:o,postType:n},children:(0,Ea.jsx)(ome,{value:t,settings:e,children:(0,Ea.jsx)(Ps.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Ea.jsxs)(DJ.Disabled,{children:[(0,Ea.jsx)(Ps.__unstableEditorStyles,{styles:e.styles}),(0,Ea.jsx)(Ps.BlockList,{renderAppender:!1})]})})})})})}var g0,DJ,Ps,Ea,ome,ime,BJ,VJ=p(()=>{"use strict";g0=l(H(),1),DJ=l(nt(),1),Ps=l(tn(),1);jv();Ea=l(E(),1),{ExperimentalBlockEditorProvider:ome}=nme(Ps.privateApis);ime=(0,g0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(rme))}}),BJ=ime});function ZP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,FJ.jsx)("iframe",{src:t.toString(),title:(0,HJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var HJ,FJ,jJ=p(()=>{"use strict";HJ=l(Pe(),1),FJ=l(E(),1)});var UJ=wt((Mot,zJ)=>{"use strict";zJ.exports=window.wp.blockSerializationDefaultParser});function sme(e){let t=(0,Ta.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Ta.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Ta.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Ta.createBlock)("core/html",{content:e})]}function WJ(e,t,n){if(!ih(e))return;let o=(0,h0.select)(JP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Ta.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?sme(s.originalContent):[s]);(0,h0.dispatch)(JP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Ta,JP,h0,$J=p(()=>{"use strict";Ta=l(Si(),1),JP=l(vt(),1),h0=l(Te(),1);R0()});import{unlock as ame}from"@spacepress-admin/admin-toolkit";function*qJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*qJ(t.innerBlocks))}function QP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function GJ(e){return e?YJ((0,eI.parse)(e)):void 0}async function YJ(e){let t=[];for(let n of qJ(e))if(n.blockName==="core/navigation"){t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,$o.resolveSelect)(Go.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>GJ(QP(r)))):t.push(ame((0,$o.resolveSelect)(Go.store)).getNavigationFallbackId().then(r=>(0,$o.resolveSelect)(Go.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>GJ(QP(i)))))}else n.blockName==="core/page-list"&&t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function lme(e){if(e)return Promise.allSettled([(0,$o.resolveSelect)(Go.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,$o.resolveSelect)(Go.store).getEntityRecord("root","globalStyles",e)])}async function oh(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new hu("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,$o.resolveSelect)(Go.store).getEntityRecord("postType",t,n).then(o=>{let r=QP(o),i=r?(0,eI.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&WJ(t,n,r),YJ(i)}),(0,$o.resolveSelect)(Go.store).canUser("update",{kind:"root",name:"site"}),(0,$o.resolveSelect)(Go.store).__experimentalGetCurrentGlobalStylesId().then(lme),(0,$o.resolveSelect)(Go.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var $o,Go,eI,hu,tI=p(()=>{"use strict";$o=l(Te(),1),Go=l(vt(),1),eI=l(UJ(),1);$J();hu=class extends Error{}});var ZJ={};$t(ZJ,{default:()=>XJ});import{privateApis as cme}from"@wordpress/route";import{unlock as dme}from"@spacepress-admin/admin-toolkit";function ume(e){return"url"in e?(0,nd.jsx)(ZP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,nd.jsx)(BJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,nd.jsx)(AJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function XJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=pme({from:e})??{},[o,r]=(0,rh.useState)(),[i,s]=(0,rh.useState)({isLoaded:!1,template:[]});if((0,rh.useEffect)(()=>{let c=!1;return t&&fme(t,n).then(u=>{c||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof hu){c||r(u);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=ume,...d}=t;return i.isLoaded?(0,nd.jsx)(a,{...d,template:i.template??[]}):(0,nd.jsx)(nh,{children:(0,nd.jsx)(KJ.ProgressBar,{})})}var rh,KJ,nd,pme,fme,JJ=p(()=>{"use strict";rh=l(Ne(),1),KJ=l(nt(),1);OJ();XP();VJ();jJ();tI();nd=l(E(),1),{useLoaderData:pme}=dme(cme);fme=async(e,t)=>{try{await(t??oh(e))}catch(o){if(!t||!(o instanceof hu))throw o;await oh(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var bQ=l(bI(),1),xQ=l(lo(),1);var SI=l(vt(),1),_I=l(Te(),1),kI=l(k0(),1);R0();var RI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,_I.select)(SI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&ih(c));return t(a?{...e,path:(0,kI.addQueryArgs)(n,{_embed:"author"})}:e)};var w0=l(H(),1),Sr=l(Te(),1),Prt=l(id(),1);Jo();import{privateApis as zme}from"@wordpress/route";import{unlock as Ume}from"@spacepress-admin/admin-toolkit";var cI=l(H(),1),lQ=l(id(),1);Ae();var cQ=l(Pe(),1),sI=l(Te(),1),aI=l(vt(),1);import{privateApis as Eme}from"@wordpress/route";import{Page as Tme,useColorPreference as Pme,unlock as Ime}from"@spacepress-admin/admin-toolkit";Ae();var on=l(H(),1);ln();var b0=l(id(),1);Ge();var Is=l(nt(),1),eQ=l(vt(),1),bu=l(Pe(),1),x0=l(ar(),1),tQ=l(tv(),1),Ii=l(Te(),1),y0=l(xo(),1),nQ=l(a2(),1);import{NavigableRegion as mme,useColorPreference as gme,Page as hme,unlock as bme,EntityValidityProvider as xme,formatDocumentTitle as QJ,useRouterState as oI,useSiteName as yme}from"@spacepress-admin/admin-toolkit";import{speak as wme}from"@wordpress/a11y";import{privateApis as vme}from"@wordpress/route";var Dc=l(H(),1);to();var vl=l(Pe(),1),Q2=l(Te(),1);Ge();no();Ae();ln();var D$=l(nt(),1);Ge();var C$=l(H(),1),E$=l(nt(),1),T$=l(E(),1);import{privateApis as Ece}from"@wordpress/route";import{unlock as Tce}from"@spacepress-admin/admin-toolkit";var{createLink:Pce}=Tce(Ece);function Ice(e,t){return(0,T$.jsx)(E$.__experimentalItem,{as:"a",ref:t,...e})}var Nce=(0,C$.forwardRef)(Ice),Mce=Pce(Nce),hv=Mce;var A$=l(H(),1);ln();to();var xv=l(nt(),1),O$=l(Pe(),1);Ge();ln();var P$=l(E(),1);function I2({badge:e}){return e==null||e===""?null:(0,P$.jsx)(uE,{children:String(e)})}var L$=l(le(),1);Ge();var bv={home:es,dashboard:es,page:il,pages:il,post:up,verse:up,book:ip,docs:ip,postContent:ip,postList:xw,list:xw,listView:Qy,table:wm,database:wm,grid:tp,image:Xs,media:Xs,brush:ol,calendar:$R,design:ol,settings:cr,cog:cr,gear:cr,clock:Iw,location:tw,star:lp,person:gw,mail:Vy,people:sl,pin:JC,users:sl,plugins:rp,postAuthor:gw,comment:qs,comments:qs,commentContent:qs,envelope:Vy,store:yc,commerce:yc,cart:yc,products:yc,globe:Ks,globals:Ks,shield:ap,starEmpty:lp,identity:ap,lock:zC,mapMarker:tw,key:OC,tool:al,tools:al,chartBar:rl,analytics:rl,layout:DC,box:jR,archive:Of,bell:Bf,tag:v5,time:Iw,category:yy,code:Ay,file:jy,wordpress:Em,styles:cp,navigation:sw,payment:np,paragraph:lw,"admin-home":es,"admin-page":il,"admin-post":up,"admin-media":Xs,"admin-comments":qs,"admin-appearance":ol,"admin-plugins":rp,"admin-users":sl,"admin-tools":al,"admin-settings":cr,"admin-generic":cr,"admin-site":Ks,"admin-site-alt3":Ks,"admin-network":Ks,"admin-customizer":cp,"admin-links":sw,"book-alt":ip,"chart-bar":rl,"chart-area":rl,"chart-line":rl,"chart-pie":rl,"editor-code":Ay,"editor-table":wm,"grid-view":tp,"list-view":Qy,"media-document":jy,"media-archive":Of,"shield-alt":ap,"wordpress-alt":Em,groups:sl,networking:Ks,"products-alt":yc,money:np,"money-alt":np,art:ol,category_icon:yy};function I$(e){let t=e.trim();if(t){if(Object.hasOwn(bv,t))return bv[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(bv,n))return bv[n]}}}var Ace={dashboard:es,settings:cr,"settings-general":cr,"settings-users":sl,"settings-reading":lw,"settings-discussion":qs,"settings-plugins":rp,"settings-tools":al,"settings-deployments":Of,"settings-experiments":al,page:il,post:up,plugins:rp,attachment:Xs,media:Xs,comment:qs,comments:qs,globals:Ks,tools:al,users:sl,"users-identity":ap,classic:Em,finance:np};function N$(e){for(let[t,n]of Object.entries(Ace))e(t,{icon:n})}var as=l(E(),1);function M$(e){return(0,A$.isValidElement)(e)&&(e.type===L$.SVG||e.type==="svg")}function N2(e){if(M$(e))return(0,as.jsx)(ft,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,as.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=I$(e);if(M$(t))return(0,as.jsx)(ft,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,as.jsx)(xv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function yv(){return(0,as.jsx)(ft,{icon:(0,O$.isRTL)()?eC:oC})}function gl({icon:e,badge:t,trailing:n,children:o}){return(0,as.jsxs)(wo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[N2(e),(0,as.jsx)(xv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,as.jsx)(I2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Rp=l(E(),1);function Zm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,Rp.jsx)(gl,{icon:t,badge:o,children:n});return s?(0,Rp.jsxs)(D$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:Z("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,Rp.jsx)(ft,{icon:DR,size:20})]}):(0,Rp.jsx)(hv,{to:r,className:Z("spacepress-admin-sidebar-navigation-item",e),children:a})}Ae();var B$=l(nt(),1);var wv=l(E(),1);function M2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,wv.jsx)(B$.__experimentalItem,{className:Z("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,wv.jsx)(gl,{icon:n,badge:r,trailing:(0,wv.jsx)(yv,{}),children:o})})}Ae();var V$=l(H(),1);ln();var Cp=l(nt(),1);Ge();var H$=l(ar(),1),F$=l(Te(),1);no();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var oa=l(E(),1),Oce=.2;function A2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,F$.useSelect)(u=>u(Oe).getMenuItems(),[]),d=(0,V$.useMemo)(()=>a.filter(u=>u.parent===t),[a,t]),c=(0,H$.useReducedMotion)();return(0,oa.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,oa.jsx)(Cp.__experimentalItem,{className:Z("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,oa.jsx)(gl,{icon:n,badge:r,trailing:(0,oa.jsx)(ft,{icon:ZR,className:Z("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,oa.jsx)(Cp.__unstableAnimatePresence,{initial:!1,children:i&&(0,oa.jsx)(Cp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:Oce,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,oa.jsx)(Zm,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var vv=l(E(),1);function O2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,vv.jsx)(hv,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,vv.jsx)(gl,{icon:n,badge:r,trailing:(0,vv.jsx)(yv,{}),children:o})})}ln();to();var Ep=l(nt(),1),Sv=l(Pe(),1);Ge();var z$=l(ar(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var hl=l(E(),1);import{useNavigate as Lce}from"@wordpress/route";var Dce=.3,j$=e=>({x:e==="forward"?100:-100,opacity:0}),Bce={initial:j$,animate:{x:0,opacity:1},exit:j$};function L2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,Sv.isRTL)()?jf:hc,c=(0,z$.useReducedMotion)(),u=Lce(),f=async m=>{m.preventDefault(),await u({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,hl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,hl.jsx)(Ep.__unstableAnimatePresence,{initial:!1,children:(0,hl.jsxs)(Ep.__unstableMotion.div,{custom:o,variants:Bce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:Dce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,hl.jsxs)(wo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,hl.jsx)(lt,{icon:d,onClick:f,label:(0,Sv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,hl.jsx)(Ep.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}ln();to();var U$=l(nt(),1);Ge();var Jm=l(Pe(),1),W$=l(Ne(),1),$$=l(Te(),1),G$=l(vt(),1);no();import{Link as Vce}from"@wordpress/route";import{unlock as Hce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var In=l(E(),1),{Menu:Ac}=Hce(U$.privateApis);function Fce(){let{currentUser:e,logoutUrl:t}=(0,$$.useSelect)(i=>{let{getCurrentUser:s}=i(G$.store),{getDashboardContext:a}=i(Oe);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,W$.useState)();return(0,In.jsx)(Mc.Provider,{delay:0,children:(0,In.jsxs)(Mc.Root,{children:[(0,In.jsxs)(Ac,{onOpenChange:()=>{},children:[(0,In.jsx)(Ac.TriggerButton,{render:(0,In.jsx)(Mc.Trigger,{"aria-label":(0,Jm.__)("Account","spacepress-admin"),render:(0,In.jsx)(Oo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,In.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,In.jsx)(ft,{size:22,icon:pC})})}),(0,In.jsxs)(Ac.Popover,{children:[(0,In.jsx)(Ac.Item,{render:(0,In.jsx)(Vce,{to:"/profile"}),children:(0,In.jsx)(Ac.ItemLabel,{children:(0,Jm.__)("Profile","spacepress-admin")})}),(0,In.jsx)(Ac.Item,{render:(0,In.jsx)("a",{href:t}),children:(0,In.jsx)(Ac.ItemLabel,{children:(0,Jm.__)("Log out","spacepress-admin")})})]})]}),(0,In.jsx)(Mc.Popup,{children:(0,Jm.__)("Account","spacepress-admin")})]})})}var q$=Fce;Ae();ln();var Rv=l(Te(),1),yl=l(Pe(),1),xG=l(vt(),1),yG=l(_v(),1);Ge();var Np=l(X$(),1),wG=l(tv(),1),Y2=l(k0(),1);eg();import{SiteIconLink as Qce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var ls=l(E(),1),ede={displayShortcut:Np.displayShortcut.primary("k"),ariaKeyShortcut:Np.rawShortcut.primary("k"),label:Np.shortcutAriaLabel.primary("k")};function tde(){let{homeUrl:e,siteTitle:t}=(0,Rv.useSelect)(a=>{let{getEntityRecord:d}=a(xG.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,Y2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,Rv.useDispatch)(wG.store),o=(0,yl.__)("Open command palette","spacepress-admin"),r=xl(),i,s;return r?r==="/"?(i={href:G2(e,r),"aria-label":(0,yl.__)("Back to site","spacepress-admin")},s=(0,yl.__)("\u2190 Back to site","spacepress-admin")):(i={href:G2(e,r),"aria-label":(0,yl.sprintf)((0,yl.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,Y2.filterURLForDisplay)(e):"/"),(0,ls.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,ls.jsx)(Qce,{to:"/","aria-label":(0,yl.__)("Go to the Dashboard","spacepress-admin")}),(0,ls.jsx)(Im,{...i,className:Z("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,ls.jsxs)("span",{children:[(0,ls.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,yG.decodeEntities)(t)}),(0,ls.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,ls.jsx)(Ur,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,ls.jsx)(lt,{variant:"minimal",tone:"neutral",icon:xc,onClick:()=>n(),size:"compact",label:o,shortcut:ede})})]})}var vG=tde;var tg=l(H(),1),kG=l(Te(),1);no();import{useMatches as ode}from"@spacepress-admin/admin-toolkit";var SG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},nde=(e,t,n)=>{if(!n||n===e)return!1;let o=SG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},Cv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=SG(e),r=null,i=0;for(let s of t)s.to&&nde(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Mp=(e,t)=>e?t.find(n=>n.id===e):void 0,K2=(e,t)=>{let n=Mp(Mp(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:K2(n.id,t)},_G=(e,t)=>{let n=Mp(Mp(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},X2=(e,t)=>{let n=Mp(e,t);if(n)return n.parent_type==="submenu"?n.id:X2(Mp(n.parent,t)?.id,t)};var rde=(e,t)=>{if(e)return e.parent_type==="drilldown"?K2(e.id,t):X2(e.id,t)},Z2=(e,t)=>{let n=Cv(e,t);return[rde(n,t),_G(n?.id,t)]};function RG(){let e=ode(),t=(0,kG.useSelect)(a=>a(Oe).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,tg.useState)(()=>Z2(n,t)[0]),[i,s]=(0,tg.useState)(()=>Z2(n,t)[1]);return(0,tg.useEffect)(()=>{let[a,d]=Z2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}ln();var EG=l(nt(),1);Ge();var wl=l(Pe(),1);import{Link as ide}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var bi=l(E(),1),sde={info:MC,warning:qR,star:x5,bell:Bf},CG={primary:"solid",secondary:"outline",link:"minimal"},ade={info:(0,wl.__)("Information","spacepress-admin"),warning:(0,wl.__)("Warning","spacepress-admin"),urgent:(0,wl.__)("Urgent","spacepress-admin"),error:(0,wl.__)("Error","spacepress-admin")},lde={info:"info",warning:"warning",urgent:"error",error:"error"};function TG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?sde[e.icon]:void 0,n=e.action?.style&&CG[e.action.style]?CG[e.action.style]:"outline";return(0,bi.jsx)(EG.Notice,{status:lde[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,bi.jsxs)(Ur,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,bi.jsx)(ft,{icon:t,size:24,"aria-label":(0,wl.sprintf)((0,wl.__)("%s notification","spacepress-admin"),ade[e.severity]||e.severity)}),(0,bi.jsxs)(Ur,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,bi.jsxs)(Ur,{direction:"column",children:[(0,bi.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,bi.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,bi.jsx)(Oo,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,bi.jsx)(ide,{to:e.action.url}),children:e.action.text})]})]})})}var PG=l(H(),1);to();var Ev=l(Pe(),1),Tv=l(nt(),1),Lc=l(E(),1);import{Page as cde}from"@spacepress-admin/admin-toolkit";var sa=class extends PG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Lc.jsx)(cde,{title:(0,Ev.__)("Something went wrong","spacepress-admin"),children:(0,Lc.jsxs)(wo,{direction:"column",gap:4,align:"flex-start",children:[(0,Lc.jsx)("div",{style:{width:"100%"},children:(0,Lc.jsx)(Tv.Notice,{status:"error",isDismissible:!1,children:(0,Ev.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Lc.jsx)(Tv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,Ev.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var Pv=l(H(),1);ln();var IG=l(Te(),1),Iv=l(Pe(),1),NG=l(nt(),1);no();var gn=l(E(),1);import{Link as dde,useNavigate as pde}from"@wordpress/route";import{unlock as ude}from"@spacepress-admin/admin-toolkit";var{Menu:qr}=ude(NG.privateApis);function MG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function AG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!MG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function fde(e){if(!(e.callback||!e.to))return MG(e)?(0,gn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,gn.jsx)(dde,{to:e.to})}function mde(e,t){return(0,gn.jsx)(qr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:AG(e,t),children:e.label?(0,gn.jsx)(qr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function gde(e,t){return(0,gn.jsxs)(Pv.default.Fragment,{children:[(0,gn.jsx)(qr.Separator,{}),(0,gn.jsxs)(qr.Group,{children:[e.label&&(0,gn.jsx)(qr.GroupLabel,{children:e.label}),J2(e.children,t)]})]},`group-${e.id}`)}function hde(e,t){return(0,gn.jsxs)(qr,{children:[(0,gn.jsx)(qr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,gn.jsx)(qr.ItemLabel,{children:e.label})}),(0,gn.jsx)(qr.Popover,{children:J2(e.children,t)})]},`submenu-${e.id}`)}function J2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?gde({...n,children:o},t):hde({...n,children:o},t):mde(n,t)})}function bde({icon:e,item:t}){let[n,o]=(0,Pv.useState)(!1),r=AG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,gn.jsx)(lt,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,Iv.sprintf)((0,Iv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:fde(t)})}function xde({parent:e,icon:t,label:n}){let o=(0,IG.useSelect)(s=>s(Oe).getMetaMenuItems(e),[e]),r=o.length,i=pde();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,gn.jsx)(bde,{icon:t,item:o[0]}):(0,gn.jsxs)(qr,{children:[(0,gn.jsx)(qr.TriggerButton,{render:(0,gn.jsx)(lt,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,gn.jsx)(qr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:J2(o,i)})]})}var OG=xde;var en=l(E(),1),LG=["home","content","commerce","data","site","extensions"],DG={content:(0,vl.__)("Content","spacepress-admin"),commerce:(0,vl.__)("Commerce","spacepress-admin"),data:(0,vl.__)("Data","spacepress-admin"),site:(0,vl.__)("Manage","spacepress-admin"),extensions:(0,vl.__)("Extensions","spacepress-admin"),system:(0,vl.__)("System","spacepress-admin")};function yde(e,t){return t||(e in DG?DG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function wde(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:yde(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!LG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...LG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function vde(){let e=(0,Q2.useSelect)(b=>b(Oe).getCurrentNudge(),[]),[t,n]=(0,Dc.useState)(),[o,r,i,s]=RG(),a=(0,Q2.useSelect)(b=>b(Oe).getMenuItems(),[]),d=(0,Dc.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",u=({id:b,direction:w})=>{n(w),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Dc.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Dc.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,en.jsx)(A2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,en.jsx)(M2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:u,children:b.label},b.id):b.parent_type==="submenu"?(0,en.jsx)(O2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,en.jsx)(Zm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),x=(0,Dc.useMemo)(()=>d?null:wde(m),[d,m]);return(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,en.jsx)(vG,{}),(0,en.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,en.jsx)(L2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:u,content:x?(0,en.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:x.map(b=>(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,en.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,en.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,en.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,en.jsx)(sa,{children:(0,en.jsx)(TG,{nudge:e})}),(0,en.jsx)(wo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,en.jsxs)(wo,{direction:"row",align:"center",justify:"space-between",children:[(0,en.jsx)(q$,{}),(0,en.jsx)(wo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,en.jsx)(OG,{parent:"wp-logo",icon:em,label:(0,vl.__)("Help","spacepress-admin")})})]})})]})}var eT=vde;var Vc=l(tv(),1),Hc=l(Ne(),1),Op=l(Pe(),1);Nv();var Mv=l(Te(),1);import{useNavigate as _de}from"@wordpress/route";no();function kde(){let e=_de(),t=(0,Mv.useSelect)(o=>o(Oe).getMenuItems(),[]);return{commands:(0,Hc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Op._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Op.sprintf)((0,Op.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:N2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,u=c?c.to:a.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function HG(){return(0,Vc.useCommandLoader)({name:"spacepress-admin/navigate",hook:kde}),null}function FG(){let e=(0,Mv.useRegistry)(),t=Ap(),n=(0,Hc.useRef)(!1);(0,Hc.useLayoutEffect)(()=>VG(()=>{n.current=!0,e.dispatch(Vc.store).open()}),[e]),(0,Hc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Vc.store).isOpen()?n.current||(e.dispatch(Vc.store).close(),Bc("palette")):n.current=!1},Vc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var Av=l(Te(),1),jG="core",oT=!1;async function rT(){if(!oT){oT=!0;try{await(0,Av.resolveSelect)(jG).getPostTypes({per_page:-1})}catch{oT=!1}}}function Rde(){try{let t=(0,Av.select)(jG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Cde=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function Ede(e,t){let n=t.filter(o=>o.slug!=="product");return Cde.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Tde(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Pde(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Tde(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function iT(e,t){try{let n=Rde(),o=e.flatMap(i=>Ede(i.path,n));return{menuItems:Pde(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}no();var sT=l(Ne(),1);ia();var zG=l(Te(),1),UG=l(vt(),1);import{useEntityValidity as Ide}from"@spacepress-admin/admin-toolkit";function Ov(){let{isEntityValid:e,documentChanges:t}=Ide(),n=(0,zG.useSelect)(i=>i(UG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function aT(){let{isDirty:e}=Ov();return(0,sT.useEffect)(()=>{lG(e)},[e]),(0,sT.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Lp=l(H(),1);import{unlock as Nde}from"@spacepress-admin/admin-toolkit";import{privateApis as Mde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var lT=l(E(),1),{useRouterState:Ade}=Nde(Mde),Ode=150;function cT(){let{isLoading:e,isTransitioning:t}=Ade({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Lp.useState)(0),[r,i]=(0,Lp.useState)(!1);return(0,Lp.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},Ode);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Lp.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,lT.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,lT.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}ia();ln();to();var hT=l(vt(),1),Fc=l(Te(),1),eq=l(Na(),1),Yr=l(Pe(),1);Ge();var tq=l(xo(),1),cs=l(H(),1);import{errorMessage as Vde,getNoticeFromSettledResults as Hde,saveDirtyEntitiesSettled as Fde,useBlocker as jde,useRouter as zde}from"@spacepress-admin/admin-toolkit";Lo();var Kr=l(E(),1),Ude={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function bT(){let e=zde(),t=(0,Fc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=Ov(),{clearEntityRecordEdits:s}=(0,Fc.useDispatch)(hT.store),{createErrorNotice:a}=(0,Fc.useDispatch)(tq.store),d=(0,Fc.useSelect)(C=>i.some(I=>C(hT.store).isSavingEntityRecord(I.kind,I.name,I.key)),[i]),[c,u]=(0,cs.useState)(!1),f=(0,cs.useRef)(!1),m=(0,cs.useRef)(!1),g=(0,cs.useRef)(i),h=(0,cs.useRef)(o);h.current=o;let x=(0,cs.useRef)(!1);x.current=n&&!r?.dirty;let b=c||d||!!r?.saving,w=jde({shouldBlockFn:({current:C,next:I})=>h.current&&C.pathname!==I.pathname&&!(x.current&&YG(C.pathname,I.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,cs.useEffect)(()=>e.subscribe("onResolved",({toLocation:C})=>{if(qG(C.pathname)||XG(),!!m.current){for(let I of g.current)I.key!==void 0&&s(I.kind,I.name,I.key);m.current=!1,g.current=[]}}),[s,e]);let y=n?(0,Yr.__)("Save changes before leaving?","spacepress-admin"):(0,Yr.__)("Fix errors before leaving?","spacepress-admin"),_=n?(0,Yr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Yr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,Yr.__)("Discard changes","spacepress-admin"),S=n?mT()?(0,Yr.__)("Save Version","spacepress-admin"):(0,Yr.__)("Save changes","spacepress-admin"):(0,Yr.__)("Continue editing","spacepress-admin"),R=C=>void a(C,{...Ude,icon:(0,Kr.jsx)(ft,{icon:wC})}),P=()=>{m.current=!1,g.current=[],w.reset?.()};return w.status==="blocked"?(0,Kr.jsx)(yo.Root,{open:!0,title:y,onOpenChange:C=>{C||P()},children:(0,Kr.jsxs)(yo.Popup,{children:[(0,Kr.jsxs)(yo.Header,{children:[(0,Kr.jsx)(yo.Heading,{}),(0,Kr.jsx)(yo.CloseIcon,{})]}),(0,Kr.jsx)("p",{children:_}),(0,Kr.jsxs)(yo.Footer,{children:[(0,Kr.jsx)(Oo,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,eq.doAction)("spAdmin.unsavedChangesDiscarded"),w.proceed()},children:v}),(0,Kr.jsx)(Oo,{loading:n&&b,disabled:b,loadingAnnouncement:(0,Yr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){P();return}if(!f.current){f.current=!0,u(!0),m.current=!1,g.current=[];try{let C=mT();if(C){await C()&&w.proceed();return}let I=await Fde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&I.push(...await Promise.allSettled([r.save()])),I.every(k=>k.status==="fulfilled")){w.proceed();return}let A=Hde({results:I,messages:{error:(0,Yr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});A.kind==="error"&&R(A.message)}catch(C){R(Vde(C,(0,Yr.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:S})]})]})}):null}var Xe=l(E(),1),Sme=(0,on.lazy)(()=>import("@spacepress-admin/ai-agent")),_me=(0,on.lazy)(()=>Promise.resolve().then(()=>(JJ(),ZJ))),{Outlet:nI,useLoaderData:oQ}=bme(vme),kme=.2,xu=(0,on.createContext)("");function Rme(e){let t=(0,on.useRef)(!1),n=oI({select:m=>m.location.pathname}),o=oQ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=yme(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,Ii.useSelect)(m=>({labels:!a&&i?m(eQ.store).getPostType(i)?.labels:void 0,menuItems:m(Oe).getMenuItems()}),[a,i]),{fullTitle:u,leafTitle:f}=(0,on.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=Cv(n,c);if(m){let x=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:QJ(m,x,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(x=>x.id===g.parent)?.label:void 0;return{fullTitle:QJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,on.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,on.useEffect)(()=>{f&&aG(f)},[f]),(0,on.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&wme(f,"assertive")},[f])}function Cme(){let e=(0,Ii.useSelect)(b=>b(Oe).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=gme(),n=(0,x0.useViewportMatch)("medium","<"),[o,r]=(0,on.useState)(!1),i=(0,Is.__unstableUseNavigateRegions)(),s=(0,x0.useReducedMotion)(),a=oI({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=oI({select:b=>b.location.pathname});Rme(a),HG(),FG();let{createErrorNotice:c}=(0,Ii.useDispatch)(y0.store);function u(b){c((0,bu.sprintf)((0,bu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=oQ({from:a})??{};(0,on.useEffect)(()=>{r(!1)},[d,n]);let m=hi(),g=f?.isPreview&&n&&!m;(0,on.useEffect)(()=>{sG(d)},[d]),(0,on.useEffect)(()=>{if(!e)return;let b=!0,w;return rT(),import("@spacepress-admin/ai-agent").then(({store:y})=>{b&&(w=y,(0,Ii.dispatch)(y).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>iT((0,Ii.select)(Oe).getRoutes(),(0,Ii.select)(Oe).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,w&&(0,Ii.dispatch)(w).removeContextEntry("sitemap")}},[e]);let h=(0,Xe.jsx)(lt,{variant:"minimal",tone:"neutral",icon:WC,onClick:()=>r(!0),label:(0,bu.__)("Open sidebar","spacepress-admin"),size:"compact"}),x={type:"tween",duration:s?0:kme,ease:"easeOut"};return(0,Xe.jsx)(Is.SlotFillProvider,{children:(0,Xe.jsxs)(xme,{children:[(0,Xe.jsxs)(b0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Xe.jsx)(cT,{}),(0,Xe.jsxs)(b0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Xe.jsx)(hme.SidebarToggleFill,{children:h}),(0,Xe.jsx)(aT,{}),(0,Xe.jsx)(bT,{}),(0,Xe.jsx)(tQ.CommandMenu,{}),(0,Xe.jsx)(y0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Xe.jsx)("div",{...i,ref:i.ref,className:Z("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Xe.jsx)(Is.__unstableAnimatePresence,{children:n&&o&&(0,Xe.jsx)(Is.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:x,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Xe.jsx)(Is.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Xe.jsx)(Is.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:x,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Xe.jsx)(eT,{})})}),!n&&!m&&(0,Xe.jsx)(mme,{ariaLabel:(0,bu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Xe.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Xe.jsx)(eT,{})})}),(0,Xe.jsx)(xu.Provider,{value:"base",children:(0,Xe.jsx)(nI,{})}),(0,Xe.jsx)(xu.Provider,{value:"stage",children:(0,Xe.jsx)(nI,{})}),(0,Xe.jsx)(xu.Provider,{value:"inspector",children:(0,Xe.jsx)(nI,{})}),f&&(0,Xe.jsx)(b0.ThemeProvider,{color:t.app,children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Xe.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Xe.jsx)("div",{className:Z("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Xe.jsx)(sa,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(_me,{currentRouteId:a})})})})]})})]})})]})]}),(0,Xe.jsx)(nQ.PluginArea,{onError:u}),e&&(0,Xe.jsx)(sa,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(Sme,{})})})]})})}var rI=Cme;XP();tI();function rQ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Pp();ia();eg();var vr=l(E(),1),{createRootRoute:Nme,createRoute:iQ,createRouter:Mme,createLazyRoute:Ame,createBrowserHistory:dQ,useLoaderData:Ome,parseHref:pQ}=Ime(Eme),yu=e=>import(e);function lI({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Pme();return(0,vr.jsx)(lQ.ThemeProvider,{color:n.app,children:(0,vr.jsx)("div",{className:Z("spacepress-admin-layout__surface",t),children:(0,vr.jsx)(sa,{children:e})})})}function Lme(){let e=(0,cI.useContext)(xu);if(!e)return(0,vr.jsx)(rI,{});if(e==="stage")return(0,vr.jsx)(lI,{wrapperClassname:"is-stage",children:(0,vr.jsx)(Tme,{children:(0,vr.jsx)(nh,{children:(0,vr.jsx)("h1",{children:(0,cQ.__)("Route not found","spacepress-admin")})})})})}var iI=Nme({component:rI,loader:async()=>{await Promise.all([(0,sI.resolveSelect)(aI.store).getEntityRecord("root","__unstableBase"),(0,sI.resolveSelect)(aI.store).getCurrentUser()])}});function sQ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=oh(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function Dme(e,t){return function(){let{inspector:o}=Ome({from:e})??{};switch((0,cI.useContext)(xu)){case"inspector":return t.inspector&&o?(0,vr.jsx)(lI,{wrapperClassname:"is-inspector",children:(0,vr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,vr.jsx)(lI,{wrapperClassname:"is-stage",children:(0,vr.jsx)(t.stage,{})}):null}return null}}var aQ=({search:e})=>({search:e});function Bme(e,t,n){return n?e.lazy(()=>yu(n).then(o=>Ame(t)({component:Dme(t,o)}))):e}var Vme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?iQ({getParentRoute:()=>iI,loaderDeps:aQ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await yu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await yu(o);if(s)return sQ({...n,...s})(i)}}):iQ({getParentRoute:()=>iI,loaderDeps:aQ,path:n.path,loader:sQ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return Bme(r,n.path,n.content_module)});return iI.addChildren(t)};function uQ(e){let t=xl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Tp(n)}function Hme(e){return dQ({parseLocation:()=>{let t=new URL(window.location.href),n=q2(j2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return pQ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of F2())o.set(r,i);return uQ(`${window.location.pathname}?${o}`)}})}function Fme(){let e=hi();return dQ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=q2(e?j2(t):t);return pQ(n,window.history.state)},createHref:e?iG:uQ})}function jme(e){if(!xl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,kv(i),s),e.replace=(r,i,s)=>o(r,kv(i),s),e}var fQ=(e=[])=>{let t=Vme(e),{mountPath:n}=Oc(),o=rQ(window.location.pathname,n)==="browser"?Fme():Hme(n),r=jme(o);return Mme({context:{returnPath:xl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Lme,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Pp();ia();eg();no();var mQ=l(Te(),1);no();var hQ=l(E(),1);function gQ(){let t=(0,mQ.useSelect)(r=>r(Oe).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,hQ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var wu=l(E(),1),{RouterProvider:Wme}=Ume(zme);xQ.default.use(RI);function $me(){let e=(0,Sr.useSelect)(n=>n(Oe).getRoutes(),[]),t=(0,w0.useMemo)(()=>fQ(e),[e]);return(0,wu.jsx)(Wme,{router:t})}async function Gme(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};uG(a),cG(a),bG(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:u}=await yu(c.route_module);return{...c,...u}}return c})),e.forEach((0,Sr.dispatch)(Oe).registerRoute),t.forEach(c=>{(0,Sr.dispatch)(Oe).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,Sr.dispatch)(Oe).registerSiteHubHelpMenuItem(c.id,c)}),N$((0,Sr.dispatch)(Oe).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let u=await yu(c);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${c}:`,u)}})),r?.dashboard_widget_types&&(0,Sr.dispatch)(Oe).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Sr.dispatch)(Oe).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Sr.dispatch)(Oe).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,bQ.createRoot)(s);return d.render((0,wu.jsxs)(w0.StrictMode,{children:[(0,wu.jsx)($me,{}),(0,wu.jsx)(gQ,{})]})),()=>{d.unmount();for(let c of e)(0,Sr.dispatch)(Oe).unregisterRoute(c.path);for(let c of t)(0,Sr.dispatch)(Oe).unregisterMenuItem(c.id);for(let c of n)(0,Sr.dispatch)(Oe).unregisterSiteHubHelpMenuItem(c.id)}}var qme=Gme;var Ns=l(Te(),1);no();function Yme(e,t){(0,Ns.dispatch)(Oe).updateMenuItem(e,t)}function Kme(e){(0,Ns.dispatch)(Oe).unregisterSiteHubHelpMenuItem(e)}function Xme(e){(0,Ns.dispatch)(Oe).setNudges(e)}function Zme(e){(0,Ns.dispatch)(Oe).registerDashboardNotice(e)}function Jme(e){(0,Ns.dispatch)(Oe).unregisterDashboardNotice(e)}function Qme(e,t){(0,Ns.dispatch)(Oe).updateDashboardNotice(e,t)}function ege(e){(0,Ns.dispatch)(Oe).registerModal(e)}function tge(e){(0,Ns.dispatch)(Oe).unregisterModal(e)}function nge(e){(0,Ns.dispatch)(Oe).setDashboardContext(e)}no();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Pp();ia();export{iT as buildSitemapData,qme as init,hi as isEmbedded,rT as preloadSitemapData,Zme as registerDashboardNotice,ege as registerModal,nge as setDashboardContext,Xme as setNudges,Oc as siteConfig,Oe as store,Jme as unregisterDashboardNotice,tge as unregisterModal,Kme as unregisterSiteHubHelpMenuItem,Qme as updateDashboardNotice,Yme as updateMenuItem};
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
