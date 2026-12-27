import '__i18n__';
var _Q=Object.create;var _0=Object.defineProperty;var kQ=Object.getOwnPropertyDescriptor;var RQ=Object.getOwnPropertyNames;var CQ=Object.getPrototypeOf,EQ=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var yt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Wt=(e,t)=>{for(var n in t)_0(e,n,{get:t[n],enumerable:!0})},TQ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of RQ(t))!EQ.call(e,r)&&r!==n&&_0(e,r,{get:()=>t[r],enumerable:!(o=kQ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?_Q(CQ(e)):{},TQ(t||!e||!e.__esModule?_0(n,"default",{value:e,enumerable:!0}):n,e));var Rr=yt((oge,mI)=>{"use strict";mI.exports=window.ReactDOM});var hI=yt(k0=>{"use strict";var gI=Rr();k0.createRoot=gI.createRoot,k0.hydrateRoot=gI.hydrateRoot;var rge});var lo=yt((sge,bI)=>{"use strict";bI.exports=window.wp.apiFetch});var vt=yt((age,xI)=>{"use strict";xI.exports=window.wp.coreData});var Te=yt((lge,yI)=>{"use strict";yI.exports=window.wp.data});var R0=yt((cge,wI)=>{"use strict";wI.exports=window.wp.url});function rh(e){return e!=="attachment"&&!e.startsWith("wp_")}var C0=p(()=>{"use strict"});var H=yt((fge,RI)=>{"use strict";RI.exports=window.React});var id=yt((mge,CI)=>{"use strict";CI.exports=window.wp.theme});var Ia=yt((gge,EI)=>{"use strict";EI.exports=window.wp.hooks});function Os(e){return E0.add(e),()=>{E0.delete(e)}}function PI(e){return T0.add(e),()=>{T0.delete(e)}}function sd(e){let t=e.key===As?{tab:Su,...Ni}:{tab:Su,away:!0,versions:Ni.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===As?e.selection:sh,spacepress:t}})}function PQ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Na.get(a)?.doc===n)return Na.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:sh,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(u,f)=>{if(u!=="editorState")return c(u,f);a===As&&(d.selection=f?.selection??sh,sd(d))},o.on("change",_u),n.on("afterTransaction",({origin:u,changed:f})=>{if(f.size&&d.changes++,u instanceof i.UndoManager&&f.size)for(let m of T0)m(a)}),Na.set(a,d),sd(d),_u(),d}function N0(e){if(e===As)return;let t=Jo(As);As=e,Ni={versions:Ni.versions};for(let n of[t,Jo(e)])n&&(n.selection=sh,sd(n));_u()}function M0(e){Ni={...Ni,...e};let t=Jo(As);t&&sd(t)}function A0(){Ni={...Ni,versions:Date.now()};for(let e of Na.values())sd(e)}function II(){Ni={...Ni,notes:Date.now()};let e=Jo(As);e&&sd(e)}async function NI(){let e=()=>Array.from(Na.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function MI(e){let t=Na.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function AI(e){let t=Array.from(Jo(As)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)P0.set(n,n===Su||e.includes(n)?0:(P0.get(n)??0)+1);_u()}function ah(e){ku.has(e)||(ku.add(e),OI.has(e)||Na.get(e)?.leave(),_u())}function Ma(e,t){let n=Jo(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(P0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var TI,I0,sh,Na,E0,T0,As,Ni,Su,Ru,Tn,Jo,_u,P0,ku,OI,O0,ih,Cr=p(()=>{"use strict";TI=l(lo(),1),I0=l(Ia(),1),sh={type:"none"},Na=new Map,E0=new Set,T0=new Set,As=null,Ni={},Su=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),Ru=()=>!!window.__experimentalEnableRealTimeCollaboration,Tn=e=>{let t=window._wpCollaborationDisabledPostTypes;return Ru()&&!(Array.isArray(t)&&t.includes(e))},Jo=e=>e===null?void 0:Na.get(e),_u=()=>{for(let e of E0)e()};(0,I0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=PQ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),ku.has(o.key)&&o.leave()}),r}),100);(0,I0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));P0=new Map;ku=new Set,OI=new Set,O0=e=>ku.has(e);ih=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");TI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=ih(i);s&&OI.add(s)}let o=({room:i})=>!ku.has(ih(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:u})=>u)).map(ih);if(a!==403||!c.some(Boolean))throw s;for(let u of c)u&&ah(u);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>ih(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:u})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:u},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function LI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=LI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function IQ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=LI(e))&&(o&&(o+=" "),o+=t);return o}var J,Me=p(()=>{"use strict";J=IQ});var Pe=yt((xge,DI)=>{"use strict";DI.exports=window.wp.i18n});function gt(e,t){let n=VI.useRef(BI);return n.current===BI&&(n.current=e(t)),n}var VI,BI,qn=p(()=>{"use strict";"use client";VI=l(H(),1),BI={}});function Co(e,t,n,o){let r=gt(FI).current;return NQ(r,e,t,n,o)&&jI(r,[e,t,n,o]),r.callback}function HI(e){let t=gt(FI).current;return MQ(t,e)&&jI(t,e),t.callback}function FI(){return{callback:null,cleanup:null,refs:[]}}function NQ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function MQ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function jI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Hl=p(()=>{"use strict";qn()});function ad(e){return AQ>=e}var zI,AQ,lh=p(()=>{"use strict";zI=l(H(),1),AQ=parseInt(zI.version,10)});function L0(e){if(!UI.isValidElement(e))return null;let t=e,n=t.props;return(ad(19)?n?.ref:t.ref)??null}var UI,WI=p(()=>{"use strict";UI=l(H(),1);lh()});function Cu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var D0=p(()=>{"use strict"});function Qe(){}var Er,et,$t=p(()=>{"use strict";Er=Object.freeze([]),et=Object.freeze({})});function $I(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var GI=p(()=>{"use strict"});function qI(e,t){return typeof e=="function"?e(t):e}var YI=p(()=>{"use strict"});function KI(e,t){return typeof e=="function"?e(t):e}var XI=p(()=>{"use strict"});function Rt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return ch(t);let i=ch(e);return t&&(i=Eu(i,t)),n&&(i=Eu(i,n)),o&&(i=Eu(i,o)),r&&(i=Eu(i,r)),i}function JI(e){if(e.length===0)return ZI;if(e.length===1)return ch(e[0]);let t=ch(e[0]);for(let n=1;n<e.length;n+=1)t=Eu(t,e[n]);return t}function ch(e){return e4(e)?{...e(ZI)}:OQ(e)}function Eu(e,t){return e4(t)?t(e):LQ(e,t)}function OQ(e){let t={...e};for(let n in t){let o=t[n];QI(n,o)&&(t[n]=t4(o))}return t}function LQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=Cu(e.style,o);break}case"className":{e[n]=B0(e.className,o);break}default:QI(n,o)?e[n]=DQ(e[n],o):e[n]=o}}return e}function QI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function e4(e){return typeof e=="function"}function DQ(e,t){return t?e?(...n)=>{let o=n[0];if(n4(o)){let i=o;Tu(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:t4(t):e}function t4(e){return e&&((...t)=>{let n=t[0];return n4(n)&&Tu(n),e(...t)})}function Tu(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function B0(e,t){return t?e?t+" "+e:t:e}function n4(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var ZI,o4=p(()=>{"use strict";D0();ZI={}});var Aa=p(()=>{"use strict";o4()});function we(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=FQ(o));let r=BQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??et;return jQ(e,o,r,i)}function BQ(e,t,n){let{className:o,style:r}=e,{state:i=et,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,u=c?qI(o,i):void 0,f=c?KI(r,i):void 0,m=c?$I(i,d):et,g=c&&a?VQ(a):void 0,h=c?Cu(m,g)??{}:et;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=HI([h.ref,L0(n),...s]):h.ref=Co(h.ref,L0(n),s):Co(null,null)),c?(u!==void 0&&(h.className=B0(h.className,u)),f!==void 0&&(h.style=Cu(h.style,f)),h):et}function VQ(e){return Array.isArray(e)?JI(e):Rt(void 0,e)}function FQ(e){if(e?.$$typeof!==HQ)return e;let t=Oa.Children.toArray(e)[0];return Oa.isValidElement(t)?t:e}function jQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=Rt(n,t.props);return r.ref=n.ref,Oa.cloneElement(t,r)}return zQ(e,n)}function zQ(e,t){return e==="button"?(0,V0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,V0.createElement)("img",{alt:"",...t,key:t.key}):Oa.createElement(e,t)}var Oa,V0,HQ,Ke=p(()=>{"use strict";Oa=l(H(),1);Hl();WI();D0();$t();GI();YI();XI();Aa();V0=l(H(),1);HQ=Symbol.for("react.lazy")});function UQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var WQ,rt,hn=p(()=>{"use strict";WQ=UQ("https://base-ui.com/production-error","Base UI"),rt=WQ});var E=yt((Wge,r4)=>{"use strict";r4.exports=window.ReactJSXRuntime});var $Q,Pu,H0=p(()=>{"use strict";$Q=l(H(),1),Pu={...$Q}});function ne(e){let t=gt(qQ).current;return t.next=e,GQ(t.effect),t.trampoline}function qQ(){let e={next:void 0,callback:YQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function YQ(){}var F0,GQ,ut=p(()=>{"use strict";"use client";H0();qn();F0=Pu.useInsertionEffect,GQ=F0&&F0!==Pu.useLayoutEffect?F0:e=>e()});var i4,KQ,K,Fe=p(()=>{"use strict";"use client";i4=l(H(),1),KQ=()=>{},K=typeof document<"u"?i4.useLayoutEffect:KQ});function ld(e){s4.useEffect(e,Er)}var s4,dh=p(()=>{"use strict";"use client";s4=l(H(),1);$t()});function co(){let e=gt(Tr.create).current;return ld(e.disposeEffect),e}var ph,ehe,j0,uh,Tr,Mi=p(()=>{"use strict";"use client";qn();dh();ph=null,ehe=globalThis.requestAnimationFrame,j0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},uh=new j0,Tr=class e{static create(){return new e}static request(t){return uh.request(t)}static cancel(t){return uh.cancel(t)}currentId=ph;request(t){this.cancel(),this.currentId=uh.request(()=>{this.currentId=ph,t()})}cancel=()=>{this.currentId!==ph&&(uh.cancel(this.currentId),this.currentId=ph)};disposeEffect=()=>this.cancel}});function ii(e){return e==null?e:"current"in e?e.current:e}var z0=p(()=>{"use strict"});function U0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var a4=p(()=>{"use strict"});var We={};Wt(We,{endingStyle:()=>Iu,startingStyle:()=>Fl});var Fl,Iu,fh=p(()=>{"use strict";Fl="data-starting-style",Iu="data-ending-style"});function XQ(e){if(!mh){let t=[];mh=t,queueMicrotask(()=>{mh=null,W0.flushSync(()=>{for(let n of t)n()})})}mh.push(e)}function cd(e,t=!1,n=!1){let o=co();return ne((r,i=null)=>{o.cancel();let s=ii(e);if(s==null)return;let a=s,d=()=>{if(!n){W0.flushSync(r);return}XQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(U0(a).map(u=>u.finished.then(Qe))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(U0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let u=Fl;if(!a.hasAttribute(u)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(u)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var W0,mh,gh=p(()=>{"use strict";"use client";W0=l(Rr(),1);Mi();ut();$t();z0();a4();fh();mh=null});function Eo(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=ne(i),a=cd(o,n,r);l4.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var l4,La=p(()=>{"use strict";"use client";l4=l(H(),1);ut();gh()});var ZQ,JQ,To,an=p(()=>{"use strict";fh();ZQ={[Fl]:""},JQ={[Iu]:""},To={transitionStatus(e){return e==="starting"?ZQ:e==="ending"?JQ:null}}});function Ai(e,t=!1,n=!1,o=!1){let[r,i]=$0.useState(e&&t?"idle":void 0),[s,a]=$0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=Tr.request(()=>{i("ending")});return()=>{Tr.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=Tr.request(()=>{i(void 0)});return()=>{Tr.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=Tr.request(()=>{i("idle")});return()=>{Tr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var $0,dd=p(()=>{"use strict";"use client";$0=l(H(),1);Fe();Mi()});var pd=p(()=>{"use strict";$t()});function Ct(){let e=gt(po.create).current;return ld(e.disposeEffect),e}var Nu,po,Yn=p(()=>{"use strict";"use client";qn();dh();Nu=0,po=class e{static create(){return new e}currentId=Nu;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Nu,n()},t)}isStarted(){return this.currentId!==Nu}clear=()=>{this.currentId!==Nu&&(clearTimeout(this.currentId),this.currentId=Nu)};disposeEffect=()=>this.clear}});var c4=p(()=>{"use strict"});var _he,khe,d4=p(()=>{"use strict";an();_he=We.startingStyle,khe=We.endingStyle});var p4=p(()=>{"use strict";c4();d4()});var Ne=yt((Che,u4)=>{"use strict";u4.exports=window.wp.element});function q0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nee(document)),e.__wpStyleRuntime}function tee(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${G0}]`))if(n.getAttribute(G0)===t)return!0;return!1}function f4(e,t,n){if(!e.head)return;let o=q0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(tee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function nee(e){let t=q0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)f4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function oee(e,t){let n=q0();n.styles.set(e,t);for(let o of n.documents.keys())f4(o,e,t)}var G0,Kn,Ls=p(()=>{"use strict";G0="data-wp-hash";typeof process>"u",oee("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Kn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function K0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iee(document)),e.__wpStyleRuntime}function ree(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Y0}]`))if(n.getAttribute(Y0)===t)return!0;return!1}function m4(e,t,n){if(!e.head)return;let o=K0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ree(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Y0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function iee(e){let t=K0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)m4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function see(e,t){let n=K0();n.styles.set(e,t);for(let o of n.documents.keys())m4(o,e,t)}var Y0,bn,Oi=p(()=>{"use strict";Y0="data-wp-hash";typeof process>"u",see("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');bn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function zl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=jl.useRef(e!==void 0),[i,s]=jl.useState(()=>t),a=r&&e!==void 0?e:i,d=jl.useCallback(c=>{r||s(c)},[]);return[a,d]}var jl,hh=p(()=>{"use strict";"use client";jl=l(H(),1)});function g4(){return bh.useContext(X0)}var bh,X0,Z0=p(()=>{"use strict";"use client";bh=l(H(),1),X0=bh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function xh(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=ne(r),[,s]=Ds.useState(0),a=gt(lee).current,d=gt(aee).current,c=Ds.useRef(0),u=Ds.useRef(!0),f=Ds.useRef(null),m=Ds.useRef(null),g=ne(()=>{u.current||(u.current=!0,s(S=>S+1))}),h=ne((S,R)=>{d.set(S,R),g()}),y=ne(S=>{d.delete(S),g()}),b=ne(S=>{let R=new Map;return n.current.length=0,o&&(o.current.length=0),S.forEach(C=>{R.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,R});function x(S){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||S.length<2)return;let R=new MutationObserver(I=>{if(!pee(I))return;let P=null;for(let O of S)if(O.isConnected){if(P&&b4(P,O)>0){R.disconnect(),g();return}P=O}});m.current=R;let C=new Set;for(let I=1;I<S.length;I+=1){let P=dee(S[I-1],S[I]);P&&C.add(P)}C.forEach(I=>R.observe(I,{childList:!0}))}let w=ne(()=>{let[S,R]=cee(d),C=b(S),I=f.current,P=!I||I.length!==S.length||S.some((O,k)=>{let N=I[k];return O.index!==N.index||O.element!==N.element||O.registration.index!==N.registration.index||O.registration.metadata!==N.registration.metadata});x(R),f.current=S,u.current=!1,P&&(a.forEach(O=>O(C)),i(C))});K(()=>(!u.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{u.current&&w()}),K(()=>()=>{m.current?.disconnect(),u.current=!0},[]);let _=ne(S=>(a.add(S),()=>{a.delete(S)})),v=Ds.useMemo(()=>({register:h,unregister:y,subscribeMapChange:_,nextIndexRef:c}),[h,y,_,c]);return(0,h4.jsx)(X0.Provider,{value:v,children:t})}function aee(){return new Map}function lee(){return new Set}function cee(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>b4(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function dee(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function pee(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function b4(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Ds,h4,J0=p(()=>{"use strict";"use client";Ds=l(H(),1);qn();ut();Fe();Z0();h4=l(E(),1)});function wh(){let[,e]=yh.useState({});return yh.useCallback(()=>{e({})},[])}var yh,Q0=p(()=>{"use strict";"use client";yh=l(H(),1)});function uee(e,t="mui"){let n=vh.useRef(void 0),o=wh(),r=e??n.current;return vh.useEffect(()=>{n.current==null&&(x4+=1,n.current=`${t}-${x4}`,e==null&&o())},[e,t,o]),r}function Da(e,t){if(y4!==void 0){let n=y4();return e??(t?`${t}-${n}`:n)}return uee(e,t)}var vh,x4,y4,Mu=p(()=>{"use strict";"use client";vh=l(H(),1);H0();Q0();x4=0;y4=Pu.useId});function Mt(e){return Da(e,"base-ui")}var Po=p(()=>{"use strict";"use client";Mu()});function Re(e,t,n,o){let r=!1,i=!1,s=o??et;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Bt=p(()=>{"use strict";$t()});var xe={};Wt(xe,{cancelOpen:()=>jee,chipRemovePress:()=>See,clearPress:()=>vee,closePress:()=>yee,closeWatcher:()=>Aee,decrementPress:()=>Ree,disabled:()=>Uee,drag:()=>Bee,escapeKey:()=>Mee,focusOut:()=>Nee,imperativeAction:()=>Gee,incrementPress:()=>kee,initial:()=>$ee,inputBlur:()=>Tee,inputChange:()=>Cee,inputClear:()=>Eee,inputPaste:()=>Pee,inputPress:()=>Iee,itemPress:()=>xee,keyboard:()=>Lee,linkPress:()=>wee,listNavigation:()=>Oee,missing:()=>Wee,none:()=>fee,outsidePress:()=>bee,pointer:()=>Dee,popupClose:()=>Fee,scrub:()=>Hee,siblingOpen:()=>zee,swipe:()=>qee,trackPress:()=>_ee,triggerFocus:()=>hee,triggerHover:()=>gee,triggerPress:()=>mee,wheel:()=>Vee,windowResize:()=>Yee});var fee,mee,gee,hee,bee,xee,yee,wee,vee,See,_ee,kee,Ree,Cee,Eee,Tee,Pee,Iee,Nee,Mee,Aee,Oee,Lee,Dee,Bee,Vee,Hee,Fee,jee,zee,Uee,Wee,$ee,Gee,qee,Yee,w4=p(()=>{"use strict";fee="none",mee="trigger-press",gee="trigger-hover",hee="trigger-focus",bee="outside-press",xee="item-press",yee="close-press",wee="link-press",vee="clear-press",See="chip-remove-press",_ee="track-press",kee="increment-press",Ree="decrement-press",Cee="input-change",Eee="input-clear",Tee="input-blur",Pee="input-paste",Iee="input-press",Nee="focus-out",Mee="escape-key",Aee="close-watcher",Oee="list-navigation",Lee="keyboard",Dee="pointer",Bee="drag",Vee="wheel",Hee="scrub",Fee="popup-close",jee="cancel-open",zee="sibling-open",Uee="disabled",Wee="missing",$ee="initial",Gee="imperative-action",qee="swipe",Yee="window-resize"});var Vt=p(()=>{"use strict";w4()});function v4(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=g4(),u=Ul.useRef(-1),[f,m]=Ul.useState(i==null&&t?()=>{if(u.current===-1){let b=c.current;c.current+=1,u.current=b}return u.current}:-1),g=i??f,h=Ul.useRef(null),y=Ul.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:y,index:g}}var Ul,S4=p(()=>{"use strict";"use client";Ul=l(H(),1);Fe();Z0()});var Khe,Xhe,_4=p(()=>{"use strict";an();Khe=We.startingStyle,Xhe=We.endingStyle});var k4=p(()=>{"use strict"});var R4=p(()=>{"use strict"});function Sh(){return typeof window<"u"}function ln(e){return _h(e)?(e.nodeName||"").toLowerCase():"#document"}function tt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Di(e){var t;return(t=(_h(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function _h(e){return Sh()?e instanceof Node||e instanceof tt(e).Node:!1}function je(e){return Sh()?e instanceof Element||e instanceof tt(e).Element:!1}function Xe(e){return Sh()?e instanceof HTMLElement||e instanceof tt(e).HTMLElement:!1}function Qo(e){return!Sh()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof tt(e).ShadowRoot}function $l(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=xn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function C4(e){return/^(table|td|th)$/.test(ln(e))}function Au(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function kh(e){let t=je(e)?xn(e):e;return Wl(t.transform)||Wl(t.translate)||Wl(t.scale)||Wl(t.rotate)||Wl(t.perspective)||!Rh()&&(Wl(t.backdropFilter)||Wl(t.filter))||Jee.test(t.willChange||"")||Qee.test(t.contain||"")}function E4(e){let t=Li(e);for(;Xe(t)&&!Bi(t);){if(kh(t))return t;if(Au(t))return null;t=Li(t)}return null}function Rh(){return eS==null&&(eS=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),eS}function Bi(e){return/^(html|body|#document)$/.test(ln(e))}function xn(e){return tt(e).getComputedStyle(e)}function Ou(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Li(e){if(ln(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Qo(e)&&e.host||Di(e);return Qo(t)?t.host:t}function T4(e){let t=Li(e);return Bi(t)?(e.ownerDocument||e).body:Xe(t)&&$l(t)?t:T4(t)}function Ba(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=T4(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=tt(r);if(i){let a=Ch(s);return t.concat(s,s.visualViewport||[],$l(r)?r:[],a&&n?Ba(a):[])}else return t.concat(r,Ba(r,[],n))}function Ch(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Jee,Qee,Wl,eS,At=p(()=>{"use strict";Jee=/transform|translate|scale|rotate|perspective|filter/,Qee=/paint|layout|strict|content/,Wl=e=>!!e&&e!=="none"});function P4(e=!1){let t=Eh.useContext(tS);if(t===void 0&&!e)throw new Error(rt(16));return t}var Eh,tS,nS=p(()=>{"use strict";"use client";hn();Eh=l(H(),1),tS=Eh.createContext(void 0)});function N4(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:I4.useMemo(()=>{let c={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var I4,M4=p(()=>{"use strict";"use client";I4=l(H(),1)});function Le(e){return e?.ownerDocument||document}var yn=p(()=>{"use strict";At()});function ud(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(tt(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var oS=p(()=>{"use strict";yn()});function er(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=fd.useRef(null),a=P4(!0),d=i??a!==void 0,{props:c}=N4({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),u=fd.useCallback(()=>{let g=s.current;rS(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);K(u,[u]);let f=fd.useCallback((g={})=>{let{onClick:h,onMouseDown:y,onKeyUp:b,onKeyDown:x,onPointerDown:w,..._}=g;return Rt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||y?.(v)},onKeyDown(v){if(t||(Tu(v),x?.(v),v.baseUIHandlerPrevented))return;let S=v.target===v.currentTarget,R=v.currentTarget,C=rS(R),I=!r&&ete(R),P=S&&(r?C:!I),O=v.key==="Enter",k=v.key===" ",N=R.getAttribute("role"),M=N?.startsWith("menuitem")||N==="option"||N==="gridcell";if(S&&d&&k){if(v.defaultPrevented&&M)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),ud(R,v));return}if(!P||r||!k&&!O){S&&I&&k&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),O&&(v.preventBaseUIHandler(),ud(R,v)))},onKeyUp(v){if(!t){if(Tu(v),b?.(v),v.target===v.currentTarget&&r&&d&&rS(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),ud(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}w?.(v)}},r?{type:"button"}:{role:"button"},c,_)},[t,c,d,r]),m=ne(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:m}}function rS(e){return Xe(e)&&e.tagName==="BUTTON"}function ete(e){return Xe(e)&&e.tagName==="A"&&!!e.href}var fd,Th=p(()=>{"use strict";"use client";fd=l(H(),1);At();ut();Fe();Aa();nS();M4();oS()});var Lu=p(()=>{"use strict";Th()});function Be(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Vi=p(()=>{"use strict"});function St(e){let t=gt(tte,e).current;return t.next=e,K(t.effect),t}function tte(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Va=p(()=>{"use strict";"use client";Fe();qn()});var A4=p(()=>{"use strict"});var O4=p(()=>{"use strict"});var L4=p(()=>{"use strict"});var D4=p(()=>{"use strict"});var B4=p(()=>{"use strict"});var wbe,vbe,V4=p(()=>{"use strict";an();wbe=We.startingStyle,vbe=We.endingStyle});var H4=p(()=>{"use strict";O4();L4();R4();D4();B4();A4();V4()});function lte(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var cte,dte,F4,Gl,ql,Ph=p(()=>{"use strict";({userAgent:cte,platform:dte,maxTouchPoints:F4}=lte()),Gl=cte.toLowerCase(),ql=dte.toLowerCase()});var aS={};Wt(aS,{android:()=>z4,apple:()=>sS,ios:()=>iS,linux:()=>ute,mac:()=>U4,windows:()=>pte});var iS,j4,z4,U4,pte,ute,sS,lS=p(()=>{"use strict";Ph();iS=/^i(os$|p)/.test(ql)||ql==="macintel"&&F4>1,j4="android",z4=ql===j4||Gl.includes(j4),U4=!iS&&ql.startsWith("mac"),pte=ql.startsWith("win"),ute=!z4&&/^(linux|chrome os)/.test(ql),sS=U4||iS});var dS={};Wt(dS,{blink:()=>mte,gecko:()=>fte,webkit:()=>cS});var cS,fte,mte,W4=p(()=>{"use strict";Ph();cS=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),fte=!cS&&Gl.includes("firefox"),mte=!cS&&Gl.includes("chrom")});var pS={};Wt(pS,{voiceOver:()=>gte});var gte,$4=p(()=>{"use strict";lS();gte=sS});var uS={};Wt(uS,{jsdom:()=>hte});var hte,G4=p(()=>{"use strict";Ph();hte=/jsdom|happydom/.test(Gl)});var fS={};Wt(fS,{iOS:()=>bte});var bte,q4=p(()=>{"use strict";bte="@supports (-webkit-touch-callout: none)"});var _t={};Wt(_t,{engine:()=>dS,env:()=>uS,mediaQuery:()=>fS,os:()=>aS,screenReader:()=>pS});var Y4=p(()=>{"use strict";lS();W4();$4();G4();q4()});var Pr=p(()=>{"use strict";Y4()});function Ih(e,t){return $l(e)?e:t}function J4(e,t,n){return/hidden|clip/.test(e.getComputedStyle(Ih(t,n)).overflowY)}function xte(e){if(typeof document>"u")return!1;let t=Le(e);return tt(t).innerWidth-t.documentElement.clientWidth>0}function yte(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Le(e),o=n.documentElement,r=n.body,i=Ih(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function wte(e){let t=Le(e),n=t.documentElement,o=t.body,r=Ih(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function vte(e){let t=Le(e),n=t.documentElement,o=t.body,r=tt(n),i=0,s=0,a=!1,d=Tr.create();if(_t.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,K4={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},Z4=n.style.scrollBehavior,X4={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let w=n.scrollHeight>n.clientHeight,_=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",S=g.overflowX==="scroll"||h.overflowX==="scroll",R=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),I=parseFloat(h.marginTop)+parseFloat(h.marginBottom),P=parseFloat(h.marginLeft)+parseFloat(h.marginRight),O=Ih(n,o);if(a=yte(e),a){n.style.scrollbarGutter=x,O.style.overflowY="hidden",O.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(w||v)&&(n.style.overflowY="scroll"),(_||S)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:I||C?`calc(100dvh - ${I+C}px)`:"100dvh",width:P||R?`calc(100vw - ${P+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function u(){Object.assign(n.style,K4),Object.assign(o.style,X4),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=Z4)}function f(){u(),d.request(c)}c();let m=Be(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&m()}}function Nh(e=!0,t=null){K(()=>{if(e)return Ste.acquire(t)},[e,t])}var K4,X4,Z4,mS,Ste,gS=p(()=>{"use strict";"use client";At();Vi();Pr();yn();Fe();Yn();Mi();K4={},X4={},Z4="";mS=class{lockCount=0;restore=null;timeoutLock=po.create();timeoutUnlock=po.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Le(t),o=n.documentElement,r=n.body,i=tt(o);if(J4(i,o,r)){let a=new i.MutationObserver(()=>{J4(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=_t.os.ios||!xte(t);this.restore=s?wte(t):vte(t)}},Ste=new mS});function Io(e){e.preventDefault(),e.stopPropagation()}function Q4(e){return"nativeEvent"in e}function Hi(e){return e.pointerType===""&&e.isTrusted?!0:_t.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function md(e){return _t.env.jsdom?!1:!_t.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(_t.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function tr(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function eN(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Ir=p(()=>{"use strict";Pr()});function wn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function _e(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Qo(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function si(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Qo(n)?n.host:null)}return null}function ht(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var tN=p(()=>{"use strict";At()});var Du,hS,Bu,Vu,bS,Mh,Ah=p(()=>{"use strict";Du="data-base-ui-focusable",hS="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Bu="ArrowLeft",Vu="ArrowRight",bS="ArrowUp",Mh="ArrowDown"});var j={};Wt(j,{align:()=>Cte,anchorHidden:()=>wS,closed:()=>yS,endingStyle:()=>kte,open:()=>xS,side:()=>Rte,startingStyle:()=>_te});var xS,yS,_te,kte,wS,Rte,Cte,nN=p(()=>{"use strict";fh();xS="data-open",yS="data-closed",_te=Fl,kte=Iu,wS="data-anchor-hidden",Rte="data-side",Cte="data-align"});var Ge={};Wt(Ge,{popupOpen:()=>Oh,pressed:()=>vS});var Oh,vS,oN=p(()=>{"use strict";Oh="data-popup-open",vS="data-pressed"});var Ete,Tte,Pte,Ite,Nte,gd,rN,ai,hd,Ce=p(()=>{"use strict";an();nN();oN();Ete={[Oh]:""},Tte={[Oh]:"",[vS]:""},Pte={[xS]:""},Ite={[yS]:""},Nte={[wS]:""},gd={open(e){return e?Ete:null}},rN={open(e){return e?Tte:null}},ai={open(e){return e?Pte:Ite},anchorHidden(e){return e?Nte:null}},hd={...ai,...To}});var $be,Hu,Lh=p(()=>{"use strict";Ce();$be=Ge.popupOpen,Hu="data-trigger-disabled"});function Ha(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Hu);for(let[,o]of t.entries())if(_e(o,n))return!o.hasAttribute(Hu);return!1}function Dh(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function iN(e){return e.matches("html,body")}function Bs(e){return Xe(e)&&e.matches(hS)}function _S(e){return si(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${hS}`)!=null}function Fu(e){return e?e.getAttribute("role")==="combobox"&&Bs(e):!1}function sN(e){if(!e||_t.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Yl(e){return e?e.hasAttribute(Du)?e:e.querySelector(`[${Du}]`)||e:null}var uo=p(()=>{"use strict";At();Pr();tN();Ah();Lh()});function Mte(e,t){return t!=null&&!tr(t)?0:typeof e=="function"?e():e}function li(e,t,n){let o=Mte(e,n);return typeof o=="number"?o:o?.[t]}function kS(e){return typeof e=="function"?e():e}function Bh(e,t){return t||e==="click"||e==="mousedown"}function aN(e){return e?.includes("mouse")&&e!=="mousedown"}var ju=p(()=>{"use strict";Ir();uo()});function Ate(e,t){e.current=t.current}function RS(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=fo.useRef(n),i=fo.useRef(n),s=fo.useRef(null),a=fo.useRef(null),d=Ct();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:li(r.current,"open"),close:li(n,"close")}},[n,s,r,i]),(0,lN.jsx)(cN.Provider,{value:fo.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function CS(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=fo.useContext(cN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:u,timeout:f}=r,[m,g]=fo.useState(!1),h=fo.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function y(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||y()}),()=>{(h.current||i.current!==b)&&f.clear()}}y()}},[n,o,i,s,a,d,c,f,e]),K(()=>{if(!n)return;let y=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:li(d.current,"close")},b!==null&&b!==o?(g(!0),y?.setIsInstantPhase(!0),y?.onOpenChange(!1,Re(xe.none))):(g(!1),y?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),K(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,Ate(s,d),f.clear()}},[c,i,s,o,d,f]),fo.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:m}),[i,u,s,m])}var fo,lN,cN,dN=p(()=>{"use strict";"use client";fo=l(H(),1);Yn();Fe();ju();Bt();Vt();lN=l(E(),1),cN=fo.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new po,currentIdRef:{current:null},currentContextRef:{current:null}})});function Xn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var Kl=p(()=>{"use strict"});var pN,bd,Vh,Hh=p(()=>{"use strict";pN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},bd={...pN,position:"fixed",margin:0,top:0,left:0},Vh={...pN,position:"absolute"}});var Fh,uN,xd,ES=p(()=>{"use strict";"use client";Fh=l(H(),1);Fe();Pr();Hh();uN=l(E(),1),xd=Fh.forwardRef(function(t,n){let[o,r]=Fh.useState();return K(()=>{_t.screenReader.voiceOver&&_t.engine.webkit&&r("button")},[]),(0,uN.jsx)("span",{...t,ref:n,style:bd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function zh(e,t,n){return ci(e,Fa(t,n))}function ji(e,t){return typeof e=="function"?e(t):e}function Hn(e){return e.split("-")[0]}function nr(e){return e.split("-")[1]}function Uh(e){return e==="x"?"y":"x"}function Wu(e){return e==="y"?"height":"width"}function No(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function $u(e){return Uh(No(e))}function gN(e,t,n){n===void 0&&(n=!1);let o=nr(e),r=$u(e),i=Wu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=zu(s)),[s,zu(s)]}function hN(e){let t=zu(e);return[jh(e),t,jh(t)]}function jh(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function Bte(e,t,n){switch(e){case"top":case"bottom":return n?t?mN:fN:t?fN:mN;case"left":case"right":return t?Lte:Dte;default:return[]}}function bN(e,t,n,o){let r=nr(e),i=Bte(Hn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(jh)))),i}function zu(e){let t=Hn(e);return Ote[t]+e.slice(t.length)}function Vte(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Wh(e){return typeof e!="number"?Vte(e):{top:e,right:e,bottom:e,left:e}}function Vs(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var Fa,ci,ja,Uu,Fi,Ote,fN,mN,Lte,Dte,Hs=p(()=>{"use strict";Fa=Math.min,ci=Math.max,ja=Math.round,Uu=Math.floor,Fi=e=>({x:e,y:e}),Ote={left:"right",right:"left",bottom:"top",top:"bottom"};fN=["left","right"],mN=["right","left"],Lte=["top","bottom"],Dte=["bottom","top"]});function Fs(e,t){return t<0||t>=e.length}function Xl(e,t){return za(e.current,{disabledIndices:t})}function yd(e,t){return za(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function xN(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>za(e,{startingIndex:t,decrement:o,disabledIndices:s}),u,f=!1;if(!r)u=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?u=-1:(u=o?d:a,f=!0)}else u=c();return{index:Fs(e,u)?-1:u,wrapped:f}}function za(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&js(e,i,o));return i}function js(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Zl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function Hte(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Zl(e,t=e?xn(e):null){return!e||!e.isConnected||!t||Hte(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var wd=p(()=>{"use strict";At()});function jte(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Qo(n)?n.host:null}function PS(e){for(let t of Array.from(e.children))if(ln(t)==="summary")return t;return null}function zte(e,t){let n=PS(t);return!!n&&(e===n||_e(n,e))}function yN(e){let t=e?ln(e):"";return e!=null&&e.matches(Fte)&&(t!=="summary"||e.parentElement!=null&&ln(e.parentElement)==="details"&&PS(e.parentElement)===e)&&(t!=="details"||PS(e)==null)&&(t!=="input"||e.type!=="hidden")}function wN(e){if(!yN(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=jte(t)){let n=t!==e,o=ln(t)==="slot";if(t.hasAttribute("inert")||n&&ln(t)==="details"&&!t.open&&!zte(e,t)||t.hasAttribute("hidden")||!o&&!Ute(t,n))return!1}return!0}function Ute(e,t){let n=xn(e);return t?n.display!=="none":Zl(e,n)}function vN(e){let t=e.tabIndex;if(t<0){let n=ln(e);if(n==="details"||n==="audio"||n==="video"||Xe(e)&&e.isContentEditable)return 0}return t}function TS(e){if(ln(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function Wte(e,t){let n=TS(e);if(!n)return!0;let o=t.find(r=>{let i=TS(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=TS(r);return i?.name===n.name&&i.form===n.form})===n}function SN(e){if(Xe(e)&&ln(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Xe(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function _N(e,t){SN(e).forEach(n=>{yN(n)&&t.push(n),_N(n,t)})}function kN(e,t,n){SN(e).forEach(o=>{Xe(o)&&o.matches(t)&&n.push(o),kN(o,t,n)})}function $h(e){return wN(e)&&vN(e)>=0}function IS(e){let t=[];return _N(e,t),t.filter(wN)}function Gu(e){let t=IS(e);return t.filter(n=>vN(n)>=0&&Wte(n,t))}function RN(e,t){let n=Gu(e),o=n.length;if(o===0)return;let r=wn(Le(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Gh(e){return RN(Le(e).body,1)||e}function qh(e){return RN(Le(e).body,-1)||e}function Jl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!_e(n,o)}function CN(e){Gu(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function NS(e){let t=[];kN(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var Fte,Yh=p(()=>{"use strict";At();yn();uo();wd();Fte='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Nr(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Nr(e,r.id,n)])}function MS(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var vd=p(()=>{"use strict"});function zi(e){return`data-base-ui-${e}`}var qu=p(()=>{"use strict"});function Sd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(Kh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Qe;let s=requestAnimationFrame(i);return Kh=s,()=>{Kh===s&&(cancelAnimationFrame(s),Kh=0)}}var Kh,AS=p(()=>{"use strict";$t();Kh=0});function NN(e){return e?Qo(e)?e.host:NN(e.parentNode):null}function $te(e,t,n,{mark:o=!0}){let r=TN(t,e),i=o?IN(t,PN(r),new Set(r)):[],s=[],a=[];if(n){let d=TN(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);IN(t,PN(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Yu.get(f)||0)+1;Yu.set(f,h),s.push(f),h===1&&g&&Xh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Ku.get(d)||0)+1;Ku.set(d,c),a.push(d),c===1&&d.setAttribute(EN,"")}),OS+=1,()=>{s.forEach(d=>{let c=(Yu.get(d)||0)-1;Yu.set(d,c),c||(Xh.has(d)||d.removeAttribute("aria-hidden"),Xh.delete(d))}),o&&a.forEach(d=>{let c=(Ku.get(d)||0)-1;Ku.set(d,c),c||d.removeAttribute(EN)}),OS-=1,OS||(Yu=new WeakMap,Xh=new WeakSet,Ku=new WeakMap)}}function LS(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Le(e[0]).body;return $te(e,r,n,{mark:o})}var EN,Yu,Xh,Ku,OS,TN,PN,IN,MN=p(()=>{"use strict";At();yn();EN="data-base-ui-inert",Yu=new WeakMap,Xh=new WeakSet,Ku=new WeakMap,OS=0;TN=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=NN(n);return e.contains(o)?o:null}).filter(n=>n!=null),PN=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},IN=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{ln(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var AN,Zh,Gte,qte,Exe,Txe,ON,LN,DN,Ql=p(()=>{"use strict";AN={style:{transition:"none"}},Zh="data-base-ui-click-trigger",Gte="data-base-ui-swipe-ignore",qte="data-swipe-ignore",Exe=`[${Gte}]`,Txe=`[${qte}]`,ON={fallbackAxisSide:"none"},LN={fallbackAxisSide:"end"},DN={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Jh(e={}){let{ref:t,container:n,componentProps:o=et,elementProps:r}=e,i=Da(),a=BS()?.portalNode,[d,c]=Ht.useState(null),[u,f]=Ht.useState(null),m=ne(b=>{b!==null&&f(b)}),g=Ht.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(_h(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=we("div",o,{ref:[t,m],props:[{id:i,[Yte]:""},r]}),y=d&&h?DS.createPortal(h,d):null;return{node:u,nodeId:Ht.isValidElement(h)?h.props.id:void 0,subtree:y}}var Ht,DS,ec,BN,BS,Yte,Xu,Qh=p(()=>{"use strict";"use client";Ht=l(H(),1),DS=l(Rr(),1);At();Vi();Kl();Mu();Fe();ut();$t();ES();Yh();Bt();Vt();qu();Ke();Ql();ec=l(E(),1),BN=Ht.createContext(null),BS=()=>Ht.useContext(BN),Yte=zi("portal");Xu=Ht.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:u,nodeId:f,subtree:m}=Jh({container:a,ref:n,componentProps:t,elementProps:c}),g=Ht.useRef(null),h=Ht.useRef(null),y=Ht.useRef(null),b=Ht.useRef(null),[x,w]=Ht.useState(null),_=Ht.useRef(!1),v=x?.modal,S=x?.open,R=!!x&&!x.modal&&x.open&&!!u;Ht.useEffect(()=>{if(!u||v)return;function I(P){u&&P.relatedTarget&&Jl(P)&&(P.type==="focusin"?_.current&&(NS(u),_.current=!1):(CN(u),_.current=!0))}return Xn(Be(u,"focusin",I,!0),Be(u,"focusout",I,!0))},[u,v]),K(()=>{!u||S!==!0||!_.current||(NS(u),_.current=!1)},[S,u]);let C=Ht.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:y,afterInsideRef:b,portalNode:u,setFocusManagerState:w}),[u]);return(0,ec.jsxs)(Ht.Fragment,{children:[m,(0,ec.jsxs)(BN.Provider,{value:C,children:[R&&u&&(0,ec.jsx)(xd,{"data-type":"outside",ref:g,onFocus:I=>{if(Jl(I,u))y.current?.focus();else{let P=x?x.domReference:null;qh(P)?.focus()}}}),R&&u&&(0,ec.jsx)("span",{role:d,"aria-owns":f,style:DN}),u&&DS.createPortal(s,u),R&&u&&(0,ec.jsx)(xd,{"data-type":"outside",ref:h,onFocus:I=>{if(Jl(I,u))b.current?.focus();else{let P=x?x.domReference:null;Gh(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,Re(xe.focusOut,I.nativeEvent))}}})]})]})})});function VN(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var HN=p(()=>{"use strict"});var tc,Kte,Xte,Zte,Ua,Mr,zs=p(()=>{"use strict";"use client";tc=l(H(),1),Kte=l(E(),1),Xte=tc.createContext(null),Zte=tc.createContext(null),Ua=()=>tc.useContext(Xte)?.id||null,Mr=e=>{let t=tc.useContext(Zte);return e??t}});function Jte(e,t){let n=tt(ht(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Hi(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function VS(){Wa=Wa.filter(e=>e.deref()?.isConnected)}function jN(e){VS(),e&&ln(e)!=="body"&&(Wa.push(new WeakRef(e)),Wa.length>FN&&(Wa=Wa.slice(-FN)))}function zN(){return VS(),Wa[Wa.length-1]?.deref()}function Qte(e){return e?$h(e)?e:Gu(e)[0]||e:null}function UN(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=IS(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return $h(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Ju(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:y}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),w=t.useState("floatingElement"),{events:_,dataRef:v}=t.context,S=ne(()=>v.current.floatingContext?.nodeId),R=r===!1,C=Fu(x)&&R,I=St(r),P=St(i),O=St(s),k=St(u),N=St(b),M=Mr(h),L=BS(),T=Fn.useRef(!1),A=Fn.useRef(!1),F=Fn.useRef(!1),D=Fn.useRef(null),V=Fn.useRef(""),B=Fn.useRef(""),$=Fn.useRef(null),U=Fn.useRef(null),q=Co($,g,L?.beforeInsideRef),z=Co(U,L?.afterInsideRef),W=Ct(),X=Ct(),ee=co(),he=L!=null,te=Yl(w),ye=ne((ie=te)=>ie?Gu(ie):[]),ke=ne(()=>y?.().filter(ie=>ie!=null)??[]);Fn.useEffect(()=>{if(o||!d)return;function ie(de){de.key==="Tab"&&_e(te,wn(Le(te)))&&ye().length===0&&!C&&Io(de)}let pe=Le(te);return Be(pe,"keydown",ie)},[o,te,d,C,ye]),Fn.useEffect(()=>{if(o||!b)return;let ie=Le(te);function pe(){F.current=!1}function de(fe){let Z=ht(fe),ve=ke(),Q=_e(w,Z)||_e(x,Z)||_e(L?.portalNode,Z)||ve.some(ue=>ue===Z||_e(ue,Z));F.current=!Q,B.current=fe.pointerType||"keyboard",si(Z,`[${Zh}]`)&&(A.current=!0,X.start(0,()=>{A.current=!1}))}function Y(){B.current="keyboard"}return Xn(Be(ie,"pointerdown",de,!0),Be(ie,"pointerup",pe,!0),Be(ie,"pointercancel",pe,!0),Be(ie,"keydown",Y,!0),pe)},[o,w,x,te,b,L,X,ke]),Fn.useEffect(()=>{if(o||!c)return;let ie=Le(te);function pe(){A.current=!0,X.start(0,()=>{A.current=!1})}function de(ve){let Q=ht(ve);$h(Q)&&(D.current=Q)}function Y(ve){let Q=ve.relatedTarget,ue=ve.currentTarget,Ae=ht(ve);d&&Q==null&&Ae!=null&&_e(w,Ae)&&jN(Ae),queueMicrotask(()=>{let $e=S(),G=t.context.triggerElements,re=ke(),se=Q?.hasAttribute(zi("focus-guard"))&&[$.current,U.current,L?.beforeInsideRef.current,L?.afterInsideRef.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,ii(m),ii(f)].includes(Q),oe=!(_e(x,Q)||_e(w,Q)||_e(Q,w)||_e(L?.portalNode,Q)||re.some(ge=>ge===Q||_e(ge,Q))||G.hasMatchingElement(ge=>_e(ge,Q))||se||M&&(Nr(M.nodesRef.current,$e).find(ge=>_e(ge.context?.elements.floating,Q)||_e(ge.context?.elements.domReference,Q))||MS(M.nodesRef.current,$e).find(ge=>[ge.context?.elements.floating,Yl(ge.context?.elements.floating)].includes(Q)||ge.context?.elements.domReference===Q)));if(ue===x&&te&&UN(te),a&&ue!==x&&!Zl(Ae)&&wn(ie)===ie.body){if(Xe(te)&&(te.focus(),a==="popup")){ee.request(()=>{te.focus()});return}let ge=ye(),st=D.current,at=(st&&ge.includes(st)?st:null)||ge[ge.length-1]||te;Xe(at)&&at.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&Q&&oe&&!A.current&&(C||Q!==zN())&&(T.current=!0,t.setOpen(!1,Re(xe.focusOut,ve)))})}function fe(){F.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let Z=Xe(x)?x:null;if(!(!w&&!Z))return Xn(Z&&Be(Z,"focusout",Y),Z&&Be(Z,"pointerdown",pe),w&&Be(w,"focusin",de),w&&Be(w,"focusout",Y),w&&L&&Be(w,"focusout",fe,!0))},[o,x,w,te,d,M,L,t,c,a,ye,C,S,v,W,X,ee,f,m,ke]),Fn.useEffect(()=>{if(o||!w||!b)return;let ie=Array.from(L?.portalNode?.querySelectorAll(`[${zi("portal")}]`)||[]),de=(M?MS(M.nodesRef.current,S()):[]).find(ue=>Fu(ue.context?.elements.domReference||null))?.context?.elements.domReference,fe=[...[w,...ie,$.current,U.current,L?.beforeOutsideRef.current,L?.afterOutsideRef.current,...ke()],de,ii(m),ii(f),C?x:null].filter(ue=>ue!=null),Z=LS(fe,{ariaHidden:d||C,mark:!1}),ve=[w,...ie].filter(ue=>ue!=null),Q=LS(ve);return()=>{Q(),Z()}},[b,o,x,w,d,L,C,M,S,f,m,ke]),K(()=>{if(!b||o||!Xe(te))return;V.current="",B.current="";let ie=Le(te),pe=wn(ie);queueMicrotask(()=>{let de=I.current,Y=typeof de=="function"?de(k.current||""):de;if(Y===void 0||Y===!1||_e(te,pe))return;let Z=null,ve=()=>(Z==null&&(Z=ye(te)),Z[0]||te),Q;Y===!0||Y===null?Q=ve():Q=ii(Y),Q=Q||ve();let ue=_e(te,wn(ie)),Ae=v.current.openEvent,$e=Ae?.type==="mousedown"&&Hi(Ae);Sd(Q,{sync:$e,preventScroll:Q===te,shouldFocus(){if(!N.current)return!1;if(ue)return!0;let G=wn(ie);return!(G!==Q&&_e(te,G))}})})},[o,b,te,ye,I,k,N,v]);let le=Fn.useRef(null);K(()=>{if(o||!te){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let ie=Le(te),pe=wn(ie),de=k.current==null;jN(pe);function Y(Z){if(Z.open||(V.current=Jte(Z.nativeEvent,B.current)),(Z.reason===xe.focusOut&&Z.triggerElement?.hasAttribute(zi("focus-guard"))||Z.reason===xe.triggerHover&&Z.nativeEvent.type==="mouseleave")&&(T.current=!0),Z.reason===xe.outsidePress)if(Z.nested)T.current=!1;else if(Hi(Z.nativeEvent)||md(Z.nativeEvent))T.current=!1;else{let ve=!1;Le(te).createElement("div").focus({get preventScroll(){return ve=!0,!1}}),ve?T.current=!1:T.current=!0}}_.on("openchange",Y);function fe(Z){let ve=P.current,Q=typeof ve=="function"?ve(Z):ve;if(Q===void 0||Q===!1)return null;Q===null&&(Q=!0);let ue=x?.isConnected?x:null,Ae=pe?.isConnected&&ln(pe)!=="body"?pe:null,$e=de?Ae||ue:ue||Ae;return $e||($e=zN()||null),typeof Q=="boolean"?$e:ii(Q)||$e||null}return()=>{_.off("openchange",Y);let Z=wn(ie),ve=ke(),Q=_e(w,Z)||ve.some(re=>re===Z||_e(re,Z))||M&&Nr(M.nodesRef.current,S(),!1).some(re=>_e(re.context?.elements.floating,Z)),ue=P.current,Ae=V.current,$e=fe(Ae),G={cancelled:!1};le.current=G,queueMicrotask(()=>{le.current===G&&(le.current=null);let re=Qte($e),se=O.current??typeof ue!="boolean";if(!G.cancelled&&ue&&!T.current&&Xe(re)&&(!(!se&&re!==Z&&Z!==ie.body)||Q)){let oe={preventScroll:!0};Ae==="keyboard"&&(oe.focusVisible=!0),re.focus(oe)}T.current=!1})}},[o,w,te,P,O,k,_,M,x,S,ke]),K(()=>{if(!_t.engine.webkit||b||!w)return;let ie=wn(Le(w));!Xe(ie)||!Bs(ie)||_e(w,ie)&&ie.blur()},[b,w]),K(()=>{if(!(o||!L))return L.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{L.setFocusManagerState(null)}},[o,L,d,b,t,c,x]),K(()=>{if(!(o||!te))return UN(te),()=>{queueMicrotask(VS)}},[o,te]);let Se=!o&&(d?!C:!0)&&(he||d);return(0,Zu.jsxs)(Fn.Fragment,{children:[Se&&(0,Zu.jsx)(xd,{"data-type":"inside",ref:q,onFocus:ie=>{if(d){let pe=ye();Sd(pe[pe.length-1])}else L?.portalNode&&(T.current=!1,Jl(ie,L.portalNode)?Gh(x)?.focus():ii(m??L.beforeOutsideRef)?.focus())}}),n,Se&&(0,Zu.jsx)(xd,{"data-type":"inside",ref:z,onFocus:ie=>{d?Sd(ye()[0]):L?.portalNode&&(c&&(T.current=!0),Jl(ie,L.portalNode)?qh(x)?.focus():ii(f??L.afterOutsideRef)?.focus())}})]})}var Fn,Zu,FN,Wa,WN=p(()=>{"use strict";"use client";Fn=l(H(),1);At();Vi();Kl();Hl();Va();ut();Fe();Yn();Pr();Mi();yn();ES();uo();Ir();Yh();vd();wd();Bt();Vt();qu();AS();MN();Qh();zs();Ql();z0();Zu=l(E(),1);FN=20,Wa=[]});function ef(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=xe.triggerPress}=t,c=e.context.dataRef,u=Qu.useRef(void 0),f=co(),m=Ct(),g=Qu.useMemo(()=>{function h(b,x,w,_){let v=Re(d,x,w);b&&_==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function y(b,x,w){let _=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:_&&(typeof s=="function"?s():s)?!w(_.type):!1}return{onPointerDown(b){u.current=tr(b.pointerType,!0)&&md(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=u.current,w=b.nativeEvent,_=e.select("open");if(b.button!==0||o==="click"||tr(x,!0)&&i)return;let v=y(_,b.currentTarget,I=>I==="click"||I==="mousedown"),S=ht(w),R=Bs(S);if(R||x==="virtual"){h(v,w,R?S:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(v,w,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=u.current;if(o==="mousedown"&&x){u.current=void 0;return}if(tr(x,!0)&&i)return;let w=e.select("open"),_=y(w,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(_,b.nativeEvent,b.currentTarget,x)},onKeyDown(){u.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return Qu.useMemo(()=>n?{reference:g}:et,[n,g])}var Qu,$N=p(()=>{"use strict";"use client";Qu=l(H(),1);Mi();Yn();$t();uo();Ir();Bt();Vt()});function ene(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:u,x:f,y:m,top:m,right:f+c,bottom:m+u,left:f}}}}function GN(e){return e!=null&&e.clientX!=null}function HS(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Mo.useRef(!1),c=Mo.useRef(null),[u,f]=Mo.useState(),[m,g]=Mo.useState([]),h=ne(_=>{e.set("positionReference",_)}),y=ne((_,v,S)=>{d.current||a.current.openEvent&&!GN(a.current.openEvent)||e.set("positionReference",ene(S??s,{x:_,y:v,axis:o,dataRef:a,pointerType:u}))}),b=ne(_=>{r?c.current||(y(_.clientX,_.clientY,_.currentTarget),g([])):y(_.clientX,_.clientY,_.currentTarget)}),x=tr(u)?i:r;Mo.useEffect(()=>{if(!n){h(s);return}if(!x)return;function _(){c.current?.(),c.current=null}let v=tt(i);function S(R){let C=ht(R);_e(i,C)?_():y(R.clientX,R.clientY)}return!a.current.openEvent||GN(a.current.openEvent)?c.current=Be(v,"mousemove",S):h(s),_},[x,n,i,a,s,e,y,h,m]),Mo.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Mo.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Mo.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let w=Mo.useMemo(()=>{function _(v){f(v.pointerType)}return{onPointerDown:_,onPointerEnter:_,onMouseMove:b,onMouseEnter:b}},[b]);return Mo.useMemo(()=>n?{reference:w,trigger:w}:{},[n,w])}var Mo,qN=p(()=>{"use strict";"use client";Mo=l(H(),1);Vi();ut();At();uo();Ir()});function tne(){return!1}function nne(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function nc(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=tne,bubbles:a,externalTree:d}=t,c=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Mr(d),h=ne(typeof r=="function"?r:()=>!1),y=typeof r=="function"?h:r,b=y!==!1,x=ne(()=>i),{escapeKey:w,outsidePress:_}=nne(a),v=Zn.useRef(!1),S=Zn.useRef(!1),R=Zn.useRef(!1),C=Zn.useRef(!1),I=Zn.useRef(!1),P=Zn.useRef(""),O=Zn.useRef(null),k=Ct(),N=Ct(),M=Ct(),L=ne(()=>{N.clear(),f.current.insideReactTree=!1}),T=ne(z=>{let W=f.current.floatingContext?.nodeId;return(g?Nr(g.nodesRef.current,W):[]).some(ee=>ee.context?.open&&!ee.context.dataRef.current[z])}),A=ne(z=>Dh(z,e.select("floatingElement"))||Dh(z,e.select("domReferenceElement"))),F=ne(z=>{s()&&e.setOpen(!1,Re(xe.triggerPress,z.nativeEvent))}),D=ne(z=>{if(!c||!n||!o||z.key!=="Escape")return;let W=Q4(z)?z.nativeEvent:z;if(I.current||W.isComposing||!w&&T("__escapeKeyBubbles"))return;let X=Re(xe.escapeKey,W);e.setOpen(!1,X),X.isCanceled||z.preventDefault(),!w&&!X.isPropagationAllowed&&z.stopPropagation()}),V=ne(()=>{f.current.insideReactTree=!0,N.start(0,L)}),B=ne(z=>{if(!c||!n||z.button!==0)return;let W=ht(z.nativeEvent);_e(e.select("floatingElement"),W)&&(v.current||(v.current=!0,S.current=!1))}),$=ne(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(S.current=!0)});Zn.useEffect(()=>{function z(W){W.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Zn.useEffect(()=>L,[L]),Zn.useEffect(()=>{if(!c||!n)return c||(C.current=!1,I.current=!1,P.current="",O.current=null),L;f.current.__escapeKeyBubbles=w,f.current.__outsidePressBubbles=_;let z=new po,W=Le(u);function X(){M.clear(),I.current=!0}function ee(){I.current=!0,M.start(_t.engine.webkit?5:0,()=>{I.current=!1})}function he(){R.current=!0,z.start(0,()=>{R.current=!1})}function te(){v.current=!1,S.current=!1}function ye(){let G=P.current,re=G==="pen"||!G?"mouse":G,se=x(),oe=typeof se=="function"?se():se;return typeof oe=="string"?oe:oe[re]}function ke(G){let re=ye();return re==="intentional"&&G.type!=="click"||re==="sloppy"&&G.type==="click"}function le(G){let re=f.current.floatingContext?.nodeId,se=g&&Nr(g.nodesRef.current,re).some(oe=>Dh(G,oe.context?.elements.floating));return A(G)||se}function Se(G){if(ke(G)){G.type!=="click"&&!A(G)&&(z.clear(),R.current=!1),L();return}if(f.current.insideReactTree){L();return}let re=ht(G),se=`[${zi("inert")}]`,oe=je(re)?re.getRootNode():null,ge=Array.from((Qo(oe)?oe:Le(e.select("floatingElement"))).querySelectorAll(se)),st=e.context.triggerElements;if(re&&(st.hasElement(re)||st.hasMatchingElement(ze=>_e(ze,re))))return;let at=je(re)?re:null;for(;at&&!Bi(at);){let ze=Li(at);if(Bi(ze)||!je(ze))break;at=ze}if(!(ge.length&&je(re)&&!iN(re)&&!_e(re,e.select("floatingElement"))&&ge.every(ze=>!_e(at,ze)))){if(Xe(re)&&!("touches"in G)){let ze=Bi(re),Nt=xn(re),Cn=/auto|scroll/,qo=ze||Cn.test(Nt.overflowX),$n=ze||Cn.test(Nt.overflowY),Vn=qo&&re.clientWidth>0&&re.scrollWidth>re.clientWidth,mt=$n&&re.clientHeight>0&&re.scrollHeight>re.clientHeight,Gn=Nt.direction==="rtl",ko=mt&&(Gn?G.offsetX<=re.offsetWidth-re.clientWidth:G.offsetX>re.clientWidth),Kt=Vn&&G.offsetY>re.clientHeight;if(ko||Kt)return}if(!le(G)){if(ye()==="intentional"){if(G.detail!==0&&!Hi(G)&&!C.current)return;if(R.current){z.clear(),R.current=!1;return}}typeof y=="function"&&!y(G)||T("__outsidePressBubbles")||(e.setOpen(!1,Re(xe.outsidePress,G)),L())}}}function ie(G){ye()!=="sloppy"||G.pointerType==="touch"||!e.select("open")||!n||A(G)||Se(G)}function pe(G){if(ye()!=="sloppy"||!e.select("open")||!n||A(G))return;let re=G.touches[0];re&&(O.current={startTime:Date.now(),startX:re.clientX,startY:re.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},k.start(1e3,()=>{O.current&&(O.current.dismissOnTouchEnd=!1,O.current.dismissOnMouseDown=!1)}))}function de(G,re){let se=ht(G);if(!se)return;let oe=Be(se,G.type,()=>{re(G),oe()})}function Y(G){P.current="touch",de(G,pe)}function fe(G){k.clear(),G.type==="pointerdown"&&(G.button===0&&(C.current=!0),P.current=G.pointerType),!(G.type==="mousedown"&&O.current&&!O.current.dismissOnMouseDown)&&de(G,re=>{re.type==="pointerdown"?ie(re):Se(re)})}function Z(G){if(G.type==="pointercancel"&&(C.current=!1),!v.current)return;let re=S.current;if(te(),ye()==="intentional"){if(G.type==="pointercancel"){re&&he();return}if(!le(G)){if(re){he();return}typeof y=="function"&&!y(G)||(z.clear(),R.current=!0,L())}}}function ve(G){if(ye()!=="sloppy"||!O.current||A(G))return;let re=G.touches[0];if(!re)return;let se=Math.abs(re.clientX-O.current.startX),oe=Math.abs(re.clientY-O.current.startY),ge=Math.sqrt(se*se+oe*oe);ge>5&&(O.current.dismissOnTouchEnd=!0),ge>10&&(Se(G),k.clear(),O.current=null)}function Q(G){de(G,ve)}function ue(G){ye()!=="sloppy"||!O.current||A(G)||(O.current.dismissOnTouchEnd&&Se(G),k.clear(),O.current=null)}function Ae(G){de(G,ue)}let $e=Xn(o&&Xn(Be(W,"keydown",D),Be(W,"compositionstart",X),Be(W,"compositionend",ee)),b&&Xn(Be(W,"click",fe,!0),Be(W,"pointerdown",fe,!0),Be(W,"pointerup",Z,!0),Be(W,"pointercancel",Z,!0),Be(W,"mousedown",fe,!0),Be(W,"mouseup",Z,!0),Be(W,"touchstart",Y,{capture:!0,passive:!0}),Be(W,"touchmove",Q,{capture:!0,passive:!0}),Be(W,"touchend",Ae,{capture:!0,passive:!0})));return()=>{$e(),z.clear(),te(),R.current=!1}},[f,u,o,b,y,c,n,w,_,D,L,x,T,A,g,e,k,M]);let U=Zn.useMemo(()=>({onKeyDown:D,onPointerDown:F,onClick:F}),[D,F]),q=Zn.useMemo(()=>({onKeyDown:D,onPointerDown:$,onMouseDown:$,onClickCapture:V,onMouseDownCapture(z){V(),B(z)},onPointerDownCapture(z){V(),B(z)},onMouseUpCapture:V,onTouchEndCapture:V,onTouchMoveCapture:V}),[D,V,B,$]);return Zn.useMemo(()=>n?{reference:U,floating:q,trigger:U}:{},[n,U,q])}var Zn,YN=p(()=>{"use strict";"use client";Zn=l(H(),1);Vi();Kl();yn();ut();Yn();At();Pr();zs();Bt();Vt();qu();uo();Ir();vd()});var KN=p(()=>{"use strict"});var _d,eb=p(()=>{"use strict";hn();Bt();Vt();_d=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(rt(99,this.componentName,t,this.componentName));n.setOpen(!0,Re(xe.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,Re(xe.imperativeAction))}}});function XN(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),K(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=u,o.context.nested=i,o}var ZN=p(()=>{"use strict";"use client";Fe();At()});function tb(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=ne(r),{mounted:d,setMounted:c,transitionStatus:u}=Ai(t,!1,!1,s),f=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=FS.useRef(d),g=FS.useRef(!1),h=wh(),y=()=>{m.current=!1,c(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&y())});let b=ne(()=>{if(m.current){if(t){g.current=!0,h();return}y()}});return Eo({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:b}}var FS,jS=p(()=>{"use strict";"use client";FS=l(H(),1);ut();Fe();Q0();dd();La()});function eM(e){return t=>t==="touch"?e.current:!0}function nb(e,t=!1){let n=Da(),o=Ua()!=null,r=gt(()=>e(n,o)).current;return XN({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function ob({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function JN(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function one(e,t){let n=zS.useRef(null);return ne(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),JN(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),JN(t))})}function US(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function WS(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function tM(e,t,n,o={}){let r=n.reason,i=r===xe.triggerHover,s=t&&r===xe.triggerFocus,a=!t&&(r===xe.triggerPress||r===xe.escapeKey),d=WS(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let u=US(e.state,t,n.trigger,d()),f={...o.extraState,...u};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?QN.flushSync(c):c()}function rb(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=one(e,n),s=ne(d=>{let c=n.select("open"),u=n.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(u==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=ne(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function ib(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=zS.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let m=e.context.triggerElements.getById(u);if(m)o.current=u,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===u?f=u:o.current=null)}}else o.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=Re(xe.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function sb(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=tb({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return gt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function ab(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:et,inactiveTriggerProps:et,popupProps:et})},[e])}function nM(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var zS,QN,kd,$S=p(()=>{"use strict";"use client";zS=l(H(),1),QN=l(Rr(),1);$t();Mu();ut();Fe();qn();Ah();zs();ZN();jS();Bt();Vt();kd={tabIndex:-1,[Du]:""}});var Ui,oM=p(()=>{"use strict";Ui=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var rM=p(()=>{"use strict"});function tf(){return{s:sne,v:void 0,o:null,p:null}}function ane(e){return e instanceof sM?e.deref():e}function lne(e,t={}){let n=tf(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,u=!1;function f(){a>=r&&(s=n,n=tf(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,w=h;x<w;x++){let _=arguments[x];if(typeof _=="function"||typeof _=="object"&&_!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let S=v.get(_);S===void 0?(g=tf(),v.set(_,g)):g=S}else{let v=g.p;v===null&&(g.p=v=new Map);let S=v.get(_);S===void 0?(g=tf(),v.set(_,g),a++):g=S}}if(g.s===lb)return g.v;if(s!==null){let x=s;for(let w=0,_=h;w<_;w++){let v=arguments[w],S;if(typeof v=="function"||typeof v=="object"&&v!==null){let R=x.o;S=R!==null?R.get(v):void 0}else{let R=x.p;S=R!==null?R.get(v):void 0}if(S===void 0){x=null;break}x=S}if(x!==null&&x.s===lb){let w=g;return w.s=lb,w.v=x.v,f(),x.v}}let y=g,b=e.apply(null,arguments);if(c++,o){let x=ane(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new sM(b):b}return y.s=lb,y.v=b,i&&f(),b}return m.clearCache=()=>{n=tf(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function cne(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function dne(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function pne(e){let t=Array.isArray(e[0])?e[0]:e;return dne(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function aM(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),cne(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let u={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=lne,argsMemoizeOptions:h=[]}=u,y=iM(m),b=iM(h),x=pne(r),w=f(function(){return i++,c.apply(null,arguments)},...y),_=!0,v=g(function(){s++;let{length:R}=x,C=new Array(R);for(let I=0;I<R;I++)C[I]=x[I].apply(null,arguments);return a=w.apply(null,C),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:w,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function une(e){let t;return{get(n){return t&&e(t.key,n)?t.value:GS},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function fne(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return GS}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:u}=c;for(let f=0;f<u;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function gne(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function qS(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=mne,maxSize:r=1,resultEqualityCheck:i}=n,s=gne(o),a=0,d=r<=1?une(s):fne(r,s);function c(){let u=d.get(arguments);if(u===GS){if(u=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,a!==0&&a--)}d.put(arguments,u)}return u}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var rne,ine,sM,sne,lb,GS,iM,mne,YS=p(()=>{"use strict";rne=class{constructor(e){this.value=e}deref(){return this.value}},ine=()=>typeof WeakRef>"u"?rne:WeakRef,sM=ine(),sne=0,lb=1;GS=Symbol("NOT_FOUND");iM=e=>Array.isArray(e)?e:[e];mne=(e,t)=>e===t});var lM=p(()=>{"use strict";YS()});var cM,hne,bne,Iwe,dM=p(()=>{"use strict";hn();YS();lM();cM={maxSize:1,equalityCheck:Object.is},hne=aM({memoize:qS,memoizeOptions:cM}),bne=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...cM,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(rt(2));return(f,m,g,h)=>{let y=f.__cacheKey__;y||(y={id:i},f.__cacheKey__=y,i+=1);let b=r.get(y);if(!b){let x=a,w=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>w[0],s];break}case 2:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],s];break}default:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],()=>w[2],s];break}}n&&(x=[...x,n]),b=hne(...x),b.selectorArgs=w,r.set(y,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},Iwe=bne()});var uM=yt(pM=>{"use strict";var Rd=H();function xne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var yne=typeof Object.is=="function"?Object.is:xne,wne=Rd.useState,vne=Rd.useEffect,Sne=Rd.useLayoutEffect,_ne=Rd.useDebugValue;function kne(e,t){var n=t(),o=wne({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Sne(function(){r.value=n,r.getSnapshot=t,KS(r)&&i({inst:r})},[e,n,t]),vne(function(){return KS(r)&&i({inst:r}),e(function(){KS(r)&&i({inst:r})})},[e]),_ne(n),n}function KS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yne(e,n)}catch{return!0}}function Rne(e,t){return t()}var Cne=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?Rne:kne;pM.useSyncExternalStore=Rd.useSyncExternalStore!==void 0?Rd.useSyncExternalStore:Cne});var nf=yt((Awe,fM)=>{"use strict";fM.exports=uM()});var gM=yt(mM=>{"use strict";var cb=H(),Ene=nf();function Tne(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pne=typeof Object.is=="function"?Object.is:Tne,Ine=Ene.useSyncExternalStore,Nne=cb.useRef,Mne=cb.useEffect,Ane=cb.useMemo,One=cb.useDebugValue;mM.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=Nne(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=Ane(function(){function d(g){if(!c){if(c=!0,u=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,Pne(u,g))return h;var y=o(g);return r!==void 0&&r(h,y)?(u=g,h):(u=g,f=y)}var c=!1,u,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=Ine(e,i[0],i[1]);return Mne(function(){s.hasValue=!0,s.value=a},[a]),One(a),a}});var bM=yt((Lwe,hM)=>{"use strict";hM.exports=gM()});function yM(){return ZS}function wM(e){XS.push(e)}function of(e){let t=(n,o)=>{let r=gt(Lne).current,i;try{ZS=r;for(let s of XS)s.before(r);i=e(n,o);for(let s of XS)s.after(r);r.didInitialize=!0}finally{ZS=void 0}return i};return t.displayName=e.displayName||e.name,t}function db(e){return xM.forwardRef(of(e))}function Lne(){return{didInitialize:!1}}var xM,XS,ZS,Cd=p(()=>{"use strict";xM=l(H(),1);qn();XS=[]});function pb(e,t,n,o,r){return Bne(e,t,n,o,r)}function Vne(e,t,n,o,r){let i=vM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,JS.useSyncExternalStore)(e.subscribe,i,i)}function Hne(e,t,n,o,r){let i=yM();if(!i)return Vne(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function Fne(e,t,n,o,r){return(0,SM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var vM,JS,SM,Dne,Bne,ub=p(()=>{"use strict";vM=l(H(),1),JS=l(nf(),1),SM=l(bM(),1);lh();Cd();Dne=ad(19),Bne=Dne?Hne:Fne;wM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,JS.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var fb,QS=p(()=>{"use strict";ub();fb=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return pb(this,t,n,o,r)}}});var oc,Ar,_M=p(()=>{"use strict";"use client";oc=l(H(),1);QS();ub();ut();Fe();$t();Ar=class extends fb{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){oc.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){oc.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return oc.useDebugValue(t),pb(this,this.selectors[t],n,o,r)}useContextCallback(t,n){oc.useDebugValue(t);let o=ne(n??Qe);this.context[t]=o}useStateSetter(t){let n=oc.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var mb,jne,zne,kM,RM=p(()=>{"use strict";"use client";mb=l(H(),1),jne=l(Rr(),1),zne=l(nf(),1),kM=l(E(),1)});var Ed=p(()=>{"use strict";rM();dM();ub();QS();_M();RM()});var Us=p(()=>{"use strict";uo();vd();Ir();wd();Yh()});var Une,Td,e_=p(()=>{"use strict";Ed();HN();Us();Une={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Td=class extends Ar{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:VN(),nested:o,triggerElements:i},Une),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&eN(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function hb(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Td({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:et,inactiveTriggerProps:et,popupProps:et}}function EM(e,t){return t!==void 0&&gb(e)&&rf(e)===t}function Wne(e,t){return EM(e,t)?!0:t!==void 0&&gb(e)&&rf(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var rf,gb,CM,bb,TM=p(()=>{"use strict";$t();e_();rf=e=>e.triggerIdProp??e.activeTriggerId,gb=e=>e.openProp??e.open,CM=e=>(e.popupElement?.id??e.floatingId)||void 0;bb={open:gb,mounted:e=>e.mounted,transitionStatus:e=>gb(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:rf,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:CM,isTriggerActive:(e,t)=>t!==void 0&&rf(e)===t,isOpenedByTrigger:(e,t)=>EM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&rf(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>Wne(e,t)?CM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function xb(e){let t=t_.useCallback(o=>e===void 0?Qe:e.subscribeStore(o),[e]),n=t_.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,PM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var t_,PM,IM=p(()=>{"use strict";"use client";t_=l(H(),1),PM=l(nf(),1);$t()});var Or=p(()=>{"use strict";KN();eb();$S();oM();TM();IM()});function n_(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Da(),i=Ua()!=null,s=gt(()=>new Td({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Ui,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var NM=p(()=>{"use strict";"use client";At();Mu();Fe();qn();Or();zs();e_()});function r_(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Wi.useRef(!1),a=Wi.useRef(null),d=Wi.useRef(!0),c=Ct();Wi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=tt(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Xe(b)&&b===wn(Le(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function y(){d.current=!1}return Xn(Be(m,"blur",g),o_&&Be(m,"keydown",h,!0),o_&&Be(m,"pointerdown",y,!0))},[e,n]),Wi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===xe.triggerPress||m.reason===xe.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let u=Wi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=ht(m.nativeEvent);if(je(h)){if(o_&&!m.relatedTarget){if(!d.current&&!Bs(h))return}else if(!sN(h))return}let y=Ha(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&y||!o){e.setOpen(!0,Re(xe.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,Re(xe.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,y=je(g)&&g.hasAttribute(zi("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=wn(Le(b));!g&&x===b||_e(i.current.floatingContext?.refs.floating.current,x)||_e(b,x)||y||Ha(g??x,e.context.triggerElements)||e.setOpen(!1,Re(xe.triggerFocus,h))})}}},[i,o,e,c]);return Wi.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Wi,o_,MM=p(()=>{"use strict";"use client";Wi=l(H(),1);Vi();Pr();Kl();yn();Yn();At();qu();uo();Bt();Vt();o_=_t.os.mac&&_t.engine.webkit});function Pd(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&yb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),yb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function wb(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=yb.get(n);i&&i!==e&&Pd(i),Pd(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,yb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Id(e){let t=e.context.dataRef.current,n=gt(()=>t.hoverInteractionState??i_.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),ld(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var i_,yb,vb=p(()=>{"use strict";"use client";dh();qn();Yn();Us();i_=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new po;restTimeout=new po;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},yb=new WeakMap});function a_(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Mr(),u=Ua(),f=Id(e),m=Ct(),g=ne(()=>Bh(d.current.openEvent?.type,f.interactedInside)),h=ne(()=>aN(d.current.openEvent?.type)),y=ne(()=>{Pd(f)});K(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,y())},[i,f,y]),s_.useEffect(()=>y,[y]),K(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,x=s,w=Le(s),_=c?.nodesRef.current.find(C=>C.id===u)?.context?.elements.floating;_&&(_.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,S=_!==x?_:null,R=f.handleCloseOptions?.getScope?.()??v??S??si(b,"[data-rootownerid]")??w.body;return wb(f,{scopeElement:R,referenceElement:b,floatingElement:x}),()=>{y()}}},[n,i,a,s,f,h,c,u,y]),s_.useEffect(()=>{if(!n)return;function b(){return!!(c&&u&&Nr(c.nodesRef.current,u).length>0)}function x(C){let I=li(o,"close",f.pointerType),P=()=>{e.setOpen(!1,Re(xe.triggerHover,C)),c?.events.emit("floating.closed",C)};I?f.openChangeTimeout.start(I,P):(f.openChangeTimeout.clear(),P())}function w(C){let I=ht(C);if(!_S(I)){f.interactedInside=!1;return}f.interactedInside=si(I,"[aria-haspopup]")!=null}function _(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",S),y()}function v(C){if(b()&&c){c.events.on("floating.closed",S);return}if(Ha(C.relatedTarget,e.context.triggerElements))return;let I=d.current.floatingContext?.nodeId??r,P=C.relatedTarget;if(!(c&&I&&je(P)&&Nr(c.nodesRef.current,I,!1).some(k=>_e(k.context?.elements.floating,P)))){if(f.handler){f.handler(C);return}y(),h()&&!g()&&x(C)}}function S(C){!c||!u||b()||m.start(0,()=>{c.events.off("floating.closed",S),e.setOpen(!1,Re(xe.triggerHover,C)),c.events.emit("floating.closed",C)})}let R=s;return Xn(R&&Be(R,"mouseenter",_),R&&Be(R,"mouseleave",v),R&&Be(R,"pointerdown",w,!0),()=>{c?.events.off("floating.closed",S)})},[n,s,e,d,o,r,h,g,y,f,c,u,m])}var s_,AM=p(()=>{"use strict";"use client";s_=l(H(),1);Vi();Kl();Fe();yn();ut();Yn();At();Bt();Vt();zs();uo();vd();vb();ju()});function l_(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=$ne,externalTree:c,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:y,events:b}=e.context,x=Mr(c),w=Id(e),_=$a.useRef(!1),v=St(r),S=St(o),R=St(s),C=St(n),I=St(g),P=St(m),O=ne(()=>Bh(y.current.openEvent?.type,w.interactedInside)),k=ne(()=>I.current?.()!==!1),N=ne((T,A,F)=>{let D=e.context.triggerElements;if(D.hasElement(A))return!T||!_e(T,A);if(!je(F))return!1;let V=F;return D.hasMatchingElement(B=>_e(B,V))&&(!T||!_e(T,V))}),M=ne(()=>{if(!w.handler)return;Le(e.select("domReferenceElement")).removeEventListener("mousemove",w.handler),w.handler=void 0}),L=ne(()=>{Pd(w)});return u&&(w.handleCloseOptions=r?.__options),$a.useEffect(()=>M,[M]),$a.useEffect(()=>{if(!n)return;function T(A){A.open?_.current=!1:(_.current=A.reason===xe.triggerHover,M(),w.openChangeTimeout.clear(),w.restTimeout.clear(),w.blockMouseMove=!0,w.restTimeoutPending=!1)}return b.on("openchange",T),()=>{b.off("openchange",T)}},[n,b,w,M]),$a.useEffect(()=>{if(!n)return;function T($,U=!0){let q=li(S.current,"close",w.pointerType);q?w.openChangeTimeout.start(q,()=>{e.setOpen(!1,Re(xe.triggerHover,$)),x?.events.emit("floating.closed",$)}):U&&(w.openChangeTimeout.clear(),e.setOpen(!1,Re(xe.triggerHover,$)),x?.events.emit("floating.closed",$))}let A=d.current??(u?e.select("domReferenceElement"):null);if(!je(A))return;function F($){if(w.openChangeTimeout.clear(),w.blockMouseMove=!1,i&&!tr(w.pointerType))return;let U=kS(R.current),q=li(S.current,"open",w.pointerType),z=ht($),W=$.currentTarget??null,X=e.select("domReferenceElement"),ee=W;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let de of e.context.triggerElements.elements())if(_e(de,z)){ee=de;break}}je(W)&&je(X)&&!e.context.triggerElements.hasElement(W)&&_e(W,X)&&(ee=X);let he=ee==null?!1:N(X,ee,z),te=e.select("open"),ye=P.current?.()??e.select("transitionStatus")==="ending",ke=!te&&ye&&_.current,le=!he&&je(ee)&&je(X)&&_e(X,ee)&&ke,Se=U>0&&!q,ie=he&&(te||ke)||le,pe=!te||he;if(ie){k()&&e.setOpen(!0,Re(xe.triggerHover,$,ee));return}Se||(q?w.openChangeTimeout.start(q,()=>{pe&&k()&&e.setOpen(!0,Re(xe.triggerHover,$,ee))}):pe&&k()&&e.setOpen(!0,Re(xe.triggerHover,$,ee)))}function D($){if(O()){L();return}M();let U=e.select("domReferenceElement"),q=Le(U);w.restTimeout.clear(),w.restTimeoutPending=!1;let z=y.current.floatingContext??f?.();if(Ha($.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||w.openChangeTimeout.clear();let X=d.current;w.handler=v.current({...z,tree:x,x:$.clientX,y:$.clientY,onClose(){L(),M(),C.current&&!O()&&X===e.select("domReferenceElement")&&T($,!0)}}),q.addEventListener("mousemove",w.handler),w.handler($);return}(w.pointerType==="touch"?!_e(e.select("floatingElement"),$.relatedTarget):!0)&&T($)}function V($){_e(A,$.relatedTarget)||(w.openChangeTimeout.clear(),w.restTimeout.clear(),w.restTimeoutPending=!1)}let B=h?Be(A,"mouseout",V):void 0;return a?Xn(Be(A,"mousemove",F,{once:!0}),Be(A,"mouseenter",F),Be(A,"mouseleave",D),B):Xn(Be(A,"mouseenter",F),Be(A,"mouseleave",D),B)},[M,L,y,S,e,n,v,w,u,N,O,i,a,R,d,x,C,f,P,k,h]),$a.useMemo(()=>{if(!n)return;function T(A){w.pointerType=A.pointerType}return{onPointerDown:T,onPointerEnter:T,onMouseMove(A){let{nativeEvent:F}=A,D=A.currentTarget,V=e.select("domReferenceElement"),B=e.select("open"),$=N(V,D,A.target);if(i&&!tr(w.pointerType))return;if(B&&$&&w.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let W=w.handleCloseOptions?.getScope?.()??D.ownerDocument.body;wb(w,{scopeElement:W,referenceElement:D,floatingElement:z})}}let U=kS(R.current);if(B&&!$||U===0||!$&&w.restTimeoutPending&&A.movementX**2+A.movementY**2<2)return;w.restTimeout.clear();function q(){if(w.restTimeoutPending=!1,O())return;let z=e.select("open");!w.blockMouseMove&&(!z||$)&&k()&&e.setOpen(!0,Re(xe.triggerHover,F,D))}w.pointerType==="touch"?OM.flushSync(()=>{q()}):$&&B?q():(w.restTimeoutPending=!0,w.restTimeout.start(U,q))}}},[n,w,O,N,i,e,R,k])}var $a,OM,$ne,LM=p(()=>{"use strict";"use client";$a=l(H(),1),OM=l(Rr(),1);Vi();Kl();yn();ut();Va();At();Bt();Vt();zs();uo();Ir();vb();ju();$ne={current:null}});function DM(e){return _t.engine.webkit&&e.movementX===0&&e.movementY===0}function _b(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function Sb(e,t){return _b(t,e===bS||e===Mh,e===Bu||e===Vu)}function c_(e,t,n){return _b(t,e===Mh,n?e===Bu:e===Vu)||e==="Enter"||e===" "||e===""}function Gne(e,t,n){return _b(t,n?e===Bu:e===Vu,e===Mh)}function qne(e,t,n,o){let r=n?e===Vu:e===Bu,i=e===bS;return t==="both"||t==="horizontal"&&o?e==="Escape":_b(t,r,i)}function d_(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:y=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:w,id:_,resetOnPointerLeave:v=!0,externalTree:S,nestedReturnFocusRef:R,grid:C}=t,I=C!=null,P=e.useState("open"),O=e.useState("floatingElement"),k=e.useState("domReferenceElement"),N=e.context.dataRef,M=Yl(O),L=Fu(k),T=St(M),A=Ua(),F=Mr(S),D=jn.useRef(m),V=jn.useRef(s??-1),B=jn.useRef(null),$=jn.useRef(!0),U=ne(G=>{r(V.current===-1?null:V.current,G)}),q=jn.useRef(!!O),z=jn.useRef(P),W=jn.useRef(!1),X=jn.useRef(!1),ee=jn.useRef(null),he=St(y),te=St(P),ye=St(s),ke=St(v),le=co(),Se=co(),ie=ne(()=>{le.cancel();function G(ge){f||(ee.current=Sd(ge,{sync:W.current,preventScroll:!0}))}let re=n.current[V.current],se=X.current;re&&G(re),(W.current?ge=>ge():ge=>le.request(ge))(()=>{let ge=n.current[V.current]||re;if(!ge)return;re||G(ge),ve&&(se||!$.current)&&ge.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{N.current.orientation=b},[N,b]),K(()=>{P||(B.current=null),(!P||m!=="auto")&&(D.current=m)},[P,m]),K(()=>{i&&(P&&O?(V.current=s??-1,D.current&&s!=null&&(X.current=!0,U())):q.current&&(V.current=-1,U()))},[i,P,O,s,U]),K(()=>{if(i){if(!P){W.current=!1;return}if(O)if(o==null){if(W.current=!1,ye.current!=null)return;if(q.current&&(V.current=-1,ie()),(!z.current||!q.current)&&D.current&&(B.current!=null||D.current===!0&&B.current==null)){let G=0,re=()=>{n.current[0]==null?(G<2&&(G?oe=>Se.request(oe):queueMicrotask)(re),G+=1):(V.current=B.current==null||c_(B.current,x,u)||c?Xl(n):yd(n),B.current=null,U())};re()}}else Fs(n.current,o)||(V.current=o,ie(),X.current=!1)}},[i,P,O,o,ye,c,n,x,u,U,ie,Se]),K(()=>{if(!i||O||!F||f||!q.current)return;let G=F.nodesRef.current,re=G.find(ge=>ge.id===A)?.context?.elements.floating,se=wn(Le(k??re??null)),oe=G.some(ge=>ge.context&&_e(ge.context.elements.floating,se));re&&!oe&&$.current&&re.focus({preventScroll:!0})},[i,O,k,F,A,f]),K(()=>{z.current=P,q.current=!!O});let pe=o!=null,de=ne(G=>{if(!te.current)return;let re=n.current.indexOf(G.currentTarget);re!==-1&&(V.current!==re||o!==re)&&(V.current=re,U(G))}),Y=ne(()=>w??F?.nodesRef.current.find(G=>G.id===A)?.context?.dataRef?.current.orientation),fe=ne(()=>Xl(n,he.current)),Z=ne(G=>{if($.current=!1,W.current=!0,G.which===229||!te.current&&G.currentTarget===T.current)return;if(c&&qne(G.key,b,u,I)){Sb(G.key,Y())||Io(G),e.setOpen(!1,Re(xe.listNavigation,G.nativeEvent));let ge=R?.current??k;Xe(ge)&&ge.focus();return}o!=null&&o!==V.current&&!Fs(n.current,o)&&(V.current=o);let re=V.current,se=Xl(n,y),oe=yd(n,y);if(L||(G.key==="Home"&&(Io(G),V.current=se,U(G)),G.key==="End"&&(Io(G),V.current=oe,U(G))),C!=null){let ge=C(G,V.current,n,b,d,u,y,se,oe);if(ge!=null&&ge!==V.current&&(V.current=ge,U(G)),b==="both")return}if(Sb(G.key,b)){Io(G);let ge=wn(G.currentTarget.ownerDocument);if(P&&!f&&_e(G.currentTarget,ge)&&!n.current.some(ze=>ze!=null&&_e(ze,ge))){V.current=c_(G.key,b,u)?se:oe,U(G),o===V.current&&ie();return}let{index:st,wrapped:at}=xN(n.current,re,{decrement:!c_(G.key,b,u),loopFocus:d,allowEscape:a,disabledIndices:y,minIndex:se,maxIndex:oe});at&&(W.current=!1),V.current=st,U(G)}}),ve=jn.useMemo(()=>({onFocus(re){W.current=!0,de(re)},onClick({currentTarget:re}){f||re.focus({preventScroll:!0})},onMouseMove(re){DM(re)||(W.current=!0,X.current=!1,g&&de(re))},onPointerLeave(re){if(!te.current||!$.current||re.pointerType==="touch")return;W.current=!0;let se=re.relatedTarget;if(!(!g||n.current.includes(se))&&ke.current&&(ee.current?.(),ee.current=null,V.current=-1,U(re),!f)){let oe=T.current,ge=wn(Le(oe));oe&&_e(oe,ge)&&oe.focus({preventScroll:!0})}}}),[de,te,T,g,n,U,ke,f]),Q=jn.useMemo(()=>f&&P&&pe&&{"aria-activedescendant":`${_}-${o}`},[f,P,pe,_,o]),ue=jn.useMemo(()=>({...L?{}:Q,onKeyDown(G){if(G.key==="Tab"&&G.shiftKey&&P&&!f){let re=ht(G.nativeEvent);if(re&&!_e(T.current,re))return;Io(G);let se=Re(xe.focusOut,G.nativeEvent);e.setOpen(!1,se);let oe=R?.current??k;!se.isCanceled&&Xe(oe)&&oe.focus();return}Z(G)},onPointerMove(G){DM(G)||($.current=!0)}}),[Q,Z,T,L,e,P,f,k,R]),Ae=jn.useMemo(()=>{function G(oe){e.setOpen(!0,Re(xe.listNavigation,oe.nativeEvent,oe.currentTarget))}function re(oe){m==="auto"&&Hi(oe.nativeEvent)&&(D.current=!f)}function se(oe){D.current=m,m==="auto"&&md(oe.nativeEvent)&&(D.current=!0)}return{onKeyDown(oe){let ge=e.select("open");$.current=!1;let st=oe.key.startsWith("Arrow"),at=Gne(oe.key,Y(),u),ze=Sb(oe.key,ge?b:x),Nt=(c?at:ze)||oe.key==="Enter"||oe.key.trim()==="";if(f&&ge&&(!c||Bs(oe.currentTarget)))return Z(oe);if(!(!ge&&!h&&st)){if(Nt){let Cn=Sb(oe.key,Y());B.current=c&&Cn?null:oe.key}if(c){at&&(Io(oe),ge?(V.current=fe(),U(oe),f&&T.current?.focus()):G(oe));return}ze&&(ye.current!=null&&(V.current=ye.current),Io(oe),!ge&&h?G(oe):Z(oe),ge&&U(oe))}},onFocus(oe){oe.target===oe.currentTarget&&e.select("open")&&!f&&(V.current=-1,U(oe))},onPointerDown:se,onPointerEnter:se,onMouseDown:re,onClick:re}},[Z,m,fe,c,U,e,h,b,x,Y,u,ye,f,T]),$e=jn.useMemo(()=>({...Q,...Ae}),[Q,Ae]);return jn.useMemo(()=>i?{reference:$e,floating:ue,item:ve,trigger:Ae}:{},[i,$e,ue,Ae,ve])}var jn,BM=p(()=>{"use strict";"use client";jn=l(H(),1);Mi();Fe();yn();ut();Va();Pr();At();Bt();Vt();zs();wd();Ah();uo();AS();Ir()});function p_(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:u=null}=t,f=ne(a),m=e.useState("open"),g=Ct(),h=rc.useRef(""),y=rc.useRef(u??r??-1),b=rc.useRef(null),x=ne(v=>{function S(L){return o?.current[L]}function R(L){let T=S(L);return T&&!Zl(T)||T?.matches(":disabled")?!1:s==null||!js(Er,L,s)}function C(L,T,A=0){if(L.length===0)return-1;let F=(A%L.length+L.length)%L.length,D=T.toLowerCase();for(let V=0;V<L.length;V+=1){let B=(F+V)%L.length;if(!(!L[B]?.toLowerCase().startsWith(D)||!R(B)))return B}return-1}let I=n.current;if(h.current.length>0&&v.key===" "&&(Io(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(I,h.current)===-1&&v.key!==" "&&f?.(!1),I==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(Io(v),f?.(!0));let P=h.current==="";P&&(y.current=u??r??-1),I.every((L,T)=>L&&R(T)?L[0]?.toLowerCase()!==L[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",y.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",y.current=b.current,f?.(!1)});let N=((P?u??r??-1:y.current)??0)+1,M=C(I,h.current,N);M!==-1?(i?.(M,v),b.current=M):v.key!==" "&&(h.current="",f?.(!1))}),w=ne(v=>{let S=v.relatedTarget,R=e.select("domReferenceElement"),C=e.select("floatingElement");_e(R,S)||_e(C,S)||(g.clear(),h.current="",y.current=b.current,f?.(!1))});K(()=>{!m&&u!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,u,g,f]);let _=rc.useMemo(()=>({onKeyDown:x,onBlur:w}),[x,w]);return rc.useMemo(()=>d?{reference:_,floating:_}:{},[d,_])}var rc,VM=p(()=>{"use strict";"use client";rc=l(H(),1);Fe();ut();Yn();$t();wd();uo();Ir()});function kb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function Rb(e,t,n,o,r,i,s,a,d,c){let u=!1;return kb(e,t,n,o,r,i)&&(u=!u),kb(e,t,r,i,s,a)&&(u=!u),kb(e,t,s,a,d,c)&&(u=!u),kb(e,t,d,c,n,o)&&(u=!u),u}function Kne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function Cb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function u_(e={}){let{blockPointerEvents:t=!1}=e,n=new po,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:u})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,y=typeof performance<"u"?performance.now():0;function b(w,_){let v=performance.now(),S=v-y;if(g===null||h===null||S===0)return g=w,h=_,y=v,!1;let R=w-g,C=_-h,I=R*R+C*C,P=S*S*Yne;return g=w,h=_,y=v,I<P}function x(){n.clear(),d()}return function(_){n.clear();let v=a.domReference,S=a.floating;if(!v||!S||f==null||r==null||i==null)return;let{clientX:R,clientY:C}=_,I=ht(_),P=_.type==="mouseleave",O=_e(S,I),k=_e(v,I);if(O&&(m=!0,!P))return;if(k&&(m=!1,!P)){m=!0;return}if(P&&je(_.relatedTarget)&&_e(S,_.relatedTarget))return;function N(){return!!(u&&Nr(u.nodesRef.current,c).length>0)}function M(){N()||x()}if(N())return;let L=v.getBoundingClientRect(),T=S.getBoundingClientRect(),A=r>T.right-T.width/2,F=i>T.bottom-T.height/2,D=T.width>L.width,V=T.height>L.height,B=(D?L:T).left,$=(D?L:T).right,U=(V?L:T).top,q=(V?L:T).bottom;if(f==="top"&&i>=L.bottom-1||f==="bottom"&&i<=L.top+1||f==="left"&&r>=L.right-1||f==="right"&&r<=L.left+1){M();return}let z=!1;switch(f){case"top":z=Cb(R,C,B,L.top+1,$,T.bottom-1);break;case"bottom":z=Cb(R,C,B,T.top+1,$,L.bottom-1);break;case"left":z=Cb(R,C,T.right-1,q,L.left+1,U);break;case"right":z=Cb(R,C,L.right-1,q,T.left+1,U);break;default:}if(z)return;if(m&&!Kne(R,C,L)){M();return}if(!P&&b(R,C)){M();return}let W=!1;switch(f){case"top":{let X=D?Tt/2:Tt*4,ee=D||A?r+X:r-X,he=D?r-X:A?r+X:r-X,te=i+Tt+1,ye=A||D?T.bottom-Tt:T.top,ke=A?D?T.bottom-Tt:T.top:T.bottom-Tt;W=Rb(R,C,ee,te,he,te,T.left,ye,T.right,ke);break}case"bottom":{let X=D?Tt/2:Tt*4,ee=D||A?r+X:r-X,he=D?r-X:A?r+X:r-X,te=i-Tt,ye=A||D?T.top+Tt:T.bottom,ke=A?D?T.top+Tt:T.bottom:T.top+Tt;W=Rb(R,C,ee,te,he,te,T.left,ye,T.right,ke);break}case"left":{let X=V?Tt/2:Tt*4,ee=V||F?i+X:i-X,he=V?i-X:F?i+X:i-X,te=r+Tt+1,ye=F||V?T.right-Tt:T.left,ke=F?V?T.right-Tt:T.left:T.right-Tt;W=Rb(R,C,ye,T.top,ke,T.bottom,te,ee,te,he);break}case"right":{let X=V?Tt/2:Tt*4,ee=V||F?i+X:i-X,he=V?i-X:F?i+X:i-X,te=r-Tt,ye=F||V?T.left+Tt:T.right,ke=F?V?T.left+Tt:T.right:T.left+Tt;W=Rb(R,C,te,ee,te,he,ye,T.top,ke,T.bottom);break}default:}W?m||n.start(40,M):M()}};return o.__options={...e,blockPointerEvents:t},o}var HM,Yne,Tt,FM=p(()=>{"use strict";At();Yn();uo();vd();HM=.1,Yne=HM*HM,Tt=.5});function jM(e,t,n){let{reference:o,floating:r}=e,i=No(t),s=$u(t),a=Wu(s),d=Hn(t),c=i==="y",u=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:u,y:o.y-r.height};break;case"bottom":g={x:u,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=nr(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function zM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=ji(t,e),h=Wh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Vs(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:d})),w=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},S=Vs(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:w,offsetParent:_,strategy:d}):w);return{top:(x.top-S.top+h.top)/v.y,bottom:(S.bottom-x.bottom+h.bottom)/v.y,left:(x.left-S.left+h.left)/v.x,right:(S.right-x.right+h.right)/v.x}}async function Zne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Hn(n),a=nr(n),d=No(n)==="y",c=$M.has(s)?-1:1,u=i&&d?-1:1,f=ji(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*u,y:m*c}:{x:m*c,y:g*u}}var Xne,UM,WM,$M,GM,qM,YM,KM,XM=p(()=>{"use strict";Hs();Hs();Xne=50,UM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:zM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=jM(c,o,d),m=o,g=0,h={};for(let y=0;y<i.length;y++){let b=i[y];if(!b)continue;let{name:x,fn:w}=b,{x:_,y:v,data:S,reset:R}=await w({x:u,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});u=_??u,f=v??f,h[x]={...h[x],...S},R&&g<Xne&&(g++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(c=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=jM(c,m,d)),y=-1)}return{x:u,y:f,placement:m,strategy:r,middlewareData:h}},WM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:y=!0,...b}=ji(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=Hn(r),w=No(a),_=Hn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),S=m||(_||!y?[zu(a)]:hN(a)),R=h!=="none";!m&&R&&S.push(...bN(a,y,h,v));let C=[a,...S],I=await d.detectOverflow(t,b),P=[],O=((o=i.flip)==null?void 0:o.overflows)||[];if(u&&P.push(I[x]),f){let L=gN(r,s,v);P.push(I[L[0]],I[L[1]])}if(O=[...O,{placement:r,overflows:P}],!P.every(L=>L<=0)){var k,N;let L=(((k=i.flip)==null?void 0:k.index)||0)+1,T=C[L];if(T&&(!(f==="alignment"?w!==No(T):!1)||O.every(D=>No(D.placement)===w?D.overflows[0]>0:!0)))return{data:{index:L,overflows:O},reset:{placement:T}};let A=(N=O.filter(F=>F.overflows[0]<=0).sort((F,D)=>F.overflows[1]-D.overflows[1])[0])==null?void 0:N.placement;if(!A)switch(g){case"bestFit":{var M;let F=(M=O.filter(D=>{if(R){let V=No(D.placement);return V===w||V==="y"}return!0}).map(D=>[D.placement,D.overflows.filter(V=>V>0).reduce((V,B)=>V+B,0)]).sort((D,V)=>D[1]-V[1])[0])==null?void 0:M[0];F&&(A=F);break}case"initialPlacement":A=a;break}if(r!==A)return{reset:{placement:A}}}return{}}}},$M=new Set(["left","top"]);GM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await Zne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},qM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:w=>{let{x:_,y:v}=w;return{x:_,y:v}}},...c}=ji(e,t),u={x:n,y:o},f=await i.detectOverflow(t,c),m=No(r),g=Uh(m),h=u[g],y=u[m],b=(w,_)=>zh(_+f[w==="y"?"top":"left"],_,_-f[w==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(y=b(m,y));let x=d.fn({...t,[g]:h,[m]:y});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},YM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:u=!0,crossAxis:f=!0}=ji(e,t),m={x:r,y:i},g=No(s),h=Uh(g),y=m[h],b=m[g],x=ji(c,t),w=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(u){let S=h==="y"?"height":"width",R=a.reference[h]-a.floating[S]+w.mainAxis,C=a.reference[h]+a.reference[S]-w.mainAxis;y<R?y=R:y>C&&(y=C)}if(f){var _,v;let S=h==="y"?"width":"height",R=$M.has(Hn(s)),C=a.reference[g]-a.floating[S]+(R&&((_=d.offset)==null?void 0:_[g])||0)+(R?0:w.crossAxis),I=a.reference[g]+a.reference[S]+(R?0:((v=d.offset)==null?void 0:v[g])||0)-(R?w.crossAxis:0);b<C?b=C:b>I&&(b=I)}return{[h]:y,[g]:b}}}},KM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=ji(e,t),d=await r.detectOverflow(t,a),c=Hn(n),u=nr(n),f=No(n)==="y",{width:m,height:g}=o.floating,h,y;c==="top"||c==="bottom"?(h=c,y=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(y=c,h=u==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,w=Fa(g-d[h],b),_=Fa(m-d[y],x),v=t.middlewareData.shift,S=!v,R=w,C=_;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(R=b),S&&!u&&(f?C=m-2*ci(d.left,d.right):R=g-2*ci(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:R});let I=await r.getDimensions(i.floating);return m!==I.width||g!==I.height?{reset:{rects:!0}}:{}}}}});function QM(e){let t=xn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Xe(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=ja(n)!==i||ja(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function m_(e){return je(e)?e:e.contextElement}function Nd(e){let t=m_(e);if(!Xe(t))return Fi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=QM(t),s=(i?ja(n.width):n.width)/o,a=(i?ja(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function eA(e){let t=tt(e);return!Rh()||!t.visualViewport?Jne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Qne(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===tt(e)}function ic(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=m_(e),s=Fi(1);t&&(o?je(o)&&(s=Nd(o)):s=Nd(e));let a=Qne(i,n,o)?eA(i):Fi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&o){let m=tt(i),g=je(o)?tt(o):o,h=m,y=Ch(h);for(;y&&g!==h;){let b=Nd(y),x=y.getBoundingClientRect(),w=xn(y),_=x.left+(y.clientLeft+parseFloat(w.paddingLeft))*b.x,v=x.top+(y.clientTop+parseFloat(w.paddingTop))*b.y;d*=b.x,c*=b.y,u*=b.x,f*=b.y,d+=_,c+=v,h=tt(y),y=Ch(h)}}return Vs({width:u,height:f,x:d,y:c})}function Eb(e,t){let n=Ou(e).scrollLeft;return t?t.left+n:ic(Di(e)).left+n}function tA(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-Eb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function eoe(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Di(o),a=t?Au(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Fi(1),u=Fi(0),f=Xe(o);if((f||!i)&&((ln(o)!=="body"||$l(s))&&(d=Ou(o)),f)){let g=ic(o);c=Nd(o),u.x=g.x+o.clientLeft,u.y=g.y+o.clientTop}let m=s&&!f&&!i?tA(s,d):Fi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+u.x+m.x,y:n.y*c.y-d.scrollTop*c.y+u.y+m.y}}function toe(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function noe(e){let t=Ou(e),n=e.ownerDocument.body,o=ci(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=ci(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+Eb(e),s=-t.scrollTop;return xn(n).direction==="rtl"&&(i+=ci(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function roe(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=tt(e),i=Di(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,u=0;if(s){let m=!Rh()||t==="fixed";o?m||(c=-s.offsetLeft,u=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,u=s.offsetTop))}if(Eb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),y=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-y),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=ooe&&(a-=x)}return{width:a,height:d,x:c,y:u}}function ioe(e,t){let n=ic(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Nd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function ZM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=roe(e,n,t);else if(t==="document")o=noe(Di(e));else if(je(t))o=ioe(t,n);else{let r=eA(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Vs(o)}function soe(e,t){let n=t.get(e);if(n)return n;let o=Ba(e,[],!1).filter(a=>je(a)&&ln(a)!=="body"),r=null,i=xn(e).position==="fixed",s=i?Li(e):e;for(;je(s)&&!Bi(s);){let a=xn(s),d=kh(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Li(s)}return t.set(e,o),o}function aoe(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Au(t)?[]:soe(t,this._c):[].concat(n),o],a=ZM(t,s[0],r),d=a.top,c=a.right,u=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=ZM(t,s[m],r);d=ci(g.top,d),c=Fa(g.right,c),u=Fa(g.bottom,u),f=ci(g.left,f)}return{width:c-f,height:u-d,x:f,y:d}}function loe(e){let{width:t,height:n}=QM(e);return{width:t,height:n}}function coe(e,t,n){let o=Xe(t),r=Di(t),i=n==="fixed",s=ic(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Fi(0);if((o||!i)&&((ln(t)!=="body"||$l(r))&&(a=Ou(t)),o)){let m=ic(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=Eb(r));let c=r&&!o&&!i?tA(r,a):Fi(0),u=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:u,y:f,width:s.width,height:s.height}}function f_(e){return xn(e).position==="static"}function JM(e,t){if(!Xe(e)||xn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Di(e)===n&&(n=n.ownerDocument.body),n}function nA(e,t){let n=tt(e);if(Au(e))return n;if(!Xe(e)){let r=Li(e);for(;r&&!Bi(r);){if(je(r)&&!f_(r))return r;r=Li(r)}return n}let o=JM(e,t);for(;o&&C4(o)&&f_(o);)o=JM(o,t);return o&&Bi(o)&&f_(o)&&!kh(o)?n:o||E4(e)||n}function poe(e){return xn(e).direction==="rtl"}function oA(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function uoe(e,t,n){let o=null,r,i=Di(e);function s(){var u;clearTimeout(r),(u=o)==null||u.disconnect(),o=null}function a(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:y,height:b}=m;if(u||t(),!y||!b)return;let x=Uu(h),w=Uu(i.clientWidth-(g+y)),_=Uu(i.clientHeight-(h+b)),v=Uu(g),R={rootMargin:-x+"px "+-w+"px "+-_+"px "+-v+"px",threshold:ci(0,Fa(1,f))||1},C=!0;function I(P){let O=P[0].intersectionRatio;if(!oA(m,e.getBoundingClientRect()))return a();if(O!==f){if(!C)return a();O?a(!1,O):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(I,{...R,root:i.ownerDocument})}catch{o=new IntersectionObserver(I,R)}o.observe(e)}let d=tt(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function af(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=m_(e),u=r||i?[...c?Ba(c):[],...t?Ba(t):[]]:[];u.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=c&&a?uoe(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[w]=x;w&&w.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var _;(_=g)==null||_.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,y=d?ic(e):null;d&&b();function b(){let x=ic(e);y&&!oA(y,x)&&n(),y=x,h=requestAnimationFrame(b)}return n(),()=>{var x;u.forEach(w=>{r&&w.removeEventListener("scroll",n),i&&w.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var Jne,ooe,doe,sf,rA,iA,sA,aA,lA,Tb,g_=p(()=>{"use strict";XM();Hs();At();Jne=Fi(0);ooe=25;doe=async function(e){let t=this.getOffsetParent||nA,n=this.getDimensions,o=await n(e.floating);return{reference:coe(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};sf={convertOffsetParentRelativeRectToViewportRelativeRect:eoe,getDocumentElement:Di,getClippingRect:aoe,getOffsetParent:nA,getElementRects:doe,getClientRects:toe,getDimensions:loe,getScale:Nd,isElement:je,isRTL:poe};rA=GM,iA=qM,sA=WM,aA=KM,lA=YM,Tb=(e,t,n)=>{let o=new Map,r=n??{},i={...sf,...r.platform,_c:o};return UM(e,t,{...r,platform:i})}});function Ib(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!Ib(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!Ib(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function uA(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function cA(e,t){let n=uA(e);return Math.round(t*n)/n}function h_(e){let t=pn.useRef(e);return Pb(()=>{t.current=e}),t}function fA(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[u,f]=pn.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=pn.useState(o);Ib(m,o)||g(o);let[h,y]=pn.useState(null),[b,x]=pn.useState(null),w=pn.useCallback(D=>{D!==R.current&&(R.current=D,y(D))},[]),_=pn.useCallback(D=>{D!==C.current&&(C.current=D,x(D))},[]),v=i||h,S=s||b,R=pn.useRef(null),C=pn.useRef(null),I=pn.useRef(u),P=d!=null,O=h_(d),k=h_(r),N=h_(c),M=pn.useCallback(()=>{if(!R.current||!C.current)return;let D={placement:t,strategy:n,middleware:m};k.current&&(D.platform=k.current),Tb(R.current,C.current,D).then(V=>{let B={...V,isPositioned:N.current!==!1};L.current&&!Ib(I.current,B)&&(I.current=B,pA.flushSync(()=>{f(B)}))})},[m,t,n,k,N]);Pb(()=>{c===!1&&I.current.isPositioned&&(I.current.isPositioned=!1,f(D=>({...D,isPositioned:!1})))},[c]);let L=pn.useRef(!1);Pb(()=>(L.current=!0,()=>{L.current=!1}),[]),Pb(()=>{if(v&&(R.current=v),S&&(C.current=S),v&&S){if(O.current)return O.current(v,S,M);M()}},[v,S,M,O,P]);let T=pn.useMemo(()=>({reference:R,floating:C,setReference:w,setFloating:_}),[w,_]),A=pn.useMemo(()=>({reference:v,floating:S}),[v,S]),F=pn.useMemo(()=>{let D={position:n,left:0,top:0};if(!A.floating)return D;let V=cA(A.floating,u.x),B=cA(A.floating,u.y);return a?{...D,transform:"translate("+V+"px, "+B+"px)",...uA(A.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:V,top:B}},[n,a,A.floating,u.x,u.y]);return pn.useMemo(()=>({...u,update:M,refs:T,elements:A,floatingStyles:F}),[u,M,T,A,F])}var pn,dA,pA,moe,goe,Pb,b_,x_,y_,w_,v_,S_=p(()=>{"use strict";g_();g_();pn=l(H(),1),dA=l(H(),1),pA=l(Rr(),1),moe=typeof document<"u",goe=function(){},Pb=moe?dA.useLayoutEffect:goe;b_=(e,t)=>{let n=rA(e);return{name:n.name,fn:n.fn,options:[e,t]}},x_=(e,t)=>{let n=iA(e);return{name:n.name,fn:n.fn,options:[e,t]}},y_=(e,t)=>({fn:lA(e).fn,options:[e,t]}),w_=(e,t)=>{let n=sA(e);return{name:n.name,fn:n.fn,options:[e,t]}},v_=(e,t)=>{let n=aA(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var or=p(()=>{"use strict";dN();WN();Qh();$N();qN();YN();NM();MM();AM();LM();BM();VM();FM();S_()});function mA({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,u]=__.useState(0),[f,m]=__.useState(0),g=c===0,h=nc(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(y){if(!e.context.outsidePressEnabledRef.current||"button"in y&&y.button!==0)return!1;if("touches"in y){if(y.type==="touchend"){if(y.changedTouches.length!==1||y.touches.length!==0)return!1}else if(y.touches.length!==1)return!1}let b=ht(y);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,w=e.context.backdropRef.current;return x||w?x===b||w===b||_e(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return Nh(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(y,b)=>{!e.select("open")&&!e.select("mounted")||(u(y),m(b))}),K(()=>{!o&&!r&&(u(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),ab(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var __,gA=p(()=>{"use strict";"use client";__=l(H(),1);Fe();gS();or();Us();Or()});function Pn(e){let t=Nb.useContext(k_);if(!e&&t===void 0)throw new Error(rt(27));return t}var Nb,k_,$i=p(()=>{"use strict";"use client";hn();Nb=l(H(),1),k_=Nb.createContext(void 0)});var Md,R_=p(()=>{"use strict";Ed();Md=class extends Ar{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function bA(){let e=new Ui;return new Md(Object.freeze(xA(void 0,e)),Object.freeze(yA(e)),hA)}function xA(e,t,n,o=!1){return{...hb(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function yA(e){return{popupRef:Mb.createRef(),backdropRef:Mb.createRef(),internalBackdropRef:Mb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Mb,hA,Ab,C_=p(()=>{"use strict";Mb=l(H(),1);Ed();R_();Or();hA={...bb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Ab=class extends Ar{constructor(t,n,o){let r=new Ui,i=xA(t,r,n,o);super(i,yA(r),hA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(US(this.state,t,n.trigger)))}}});function vA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:u,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",y=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",w=Pn(!0),_=w!=null,v={modal:y,disablePointerDismissal:b,nested:_,role:x},S=nb((k,N)=>new Ab({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},k,N),!0);S.useControlledProp("openProp",o),S.useControlledProp("triggerIdProp",f),S.useSyncedValues(v),S.useContextCallback("onOpenChange",i),S.useContextCallback("onOpenChangeComplete",s);let R=S.useState("open"),C=S.useState("mounted"),I=S.useState("payload");nM(S,R),ib(S);let{forceUnmount:P}=sb(R,S);wA.useImperativeHandle(c,()=>({unmount:P,close:()=>S.setOpen(!1,Re(xe.imperativeAction))}),[P,S]);let O=R||C||u!=null;return(0,lf.jsxs)(k_.Provider,{value:S,children:[u&&(0,lf.jsx)(ob,{handle:u,store:S}),O&&(0,lf.jsx)(mA,{store:S,parentContext:w?.context,isDrawer:g}),typeof n=="function"?n({payload:I}):n]})}var wA,lf,SA=p(()=>{"use strict";"use client";wA=l(H(),1);gA();$i();C_();Bt();Vt();Or();lf=l(E(),1)});var _A,kA,RA=p(()=>{"use strict";"use client";_A=l(H(),1);$i();Ke();Ce();kA=_A.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=Pn(),c=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return we("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:hd,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!u})})});var CA,EA,TA=p(()=>{"use strict";"use client";CA=l(H(),1);$i();Ke();Lu();Bt();Vt();EA=CA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=Pn(),u=c.useState("open"),{getButtonProps:f,buttonRef:m}=er({disabled:s,native:a}),g={disabled:s};function h(y){u&&c.setOpen(!1,Re(xe.closePress,y.nativeEvent))}return we("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var PA,IA,NA=p(()=>{"use strict";"use client";PA=l(H(),1);$i();Ke();Po();IA=PA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Pn(),c=Mt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),we("p",t,{ref:n,props:[{id:c},a]})})});function Lb(){let e=Ob.useContext(E_);if(e===void 0)throw new Error(rt(26));return e}var Ob,E_,Db=p(()=>{"use strict";"use client";hn();Ob=l(H(),1),E_=Ob.createContext(void 0)});function hoe(e){return Xe(e)&&e.tagName==="INPUT"}function P_(e){return!!(hoe(e)&&e.selectionStart!=null||Xe(e)&&e.tagName==="TEXTAREA")}function I_(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=MA(e,t,"left"),c=Bb(e),u=Bb(t);n==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-u.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=MA(e,t,"top"),c=Bb(e),u=Bb(t);d-u.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-u.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function MA(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Bb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Vb,Hb,Fb,jb,zb,Ub,Ad,T_,AA,cf=p(()=>{"use strict";At();Us();Vb="ArrowUp",Hb="ArrowDown",Fb="ArrowLeft",jb="ArrowRight",zb="Home",Ub="End",Ad=new Set([Vb,Hb,Fb,jb,zb,Ub]),T_="Shift",AA=[T_,"Control","Alt","Meta"]});var OA,Wb=p(()=>{"use strict";OA="--nested-dialogs"});var RSe,CSe,ESe,TSe,LA,$b=p(()=>{"use strict";Ce();RSe=j.open,CSe=j.closed,ESe=j.startingStyle,TSe=j.endingStyle,LA="data-nested-dialog-open"});var Gb,A_=p(()=>{"use strict";an();Ce();$b();Gb={...ai,...To,nestedDialogOpen(e){return e?{[LA]:""}:null}}});var DA,BA,VA,HA=p(()=>{"use strict";"use client";DA=l(H(),1);or();$i();Ke();Db();La();cf();Or();Wb();A_();BA=l(E(),1),VA=DA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=Pn(),u=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),y=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),w=c.useState("open"),_=c.useState("openMethod"),v=c.useState("titleElementId"),S=c.useState("transitionStatus"),R=c.useState("role"),C=m.useState("floatingId");Lb(),Eo({open:w,ref:c.context.popupRef,onComplete(){w&&c.context.onOpenChangeComplete?.(!0)}});let I=a===void 0?eM(c.context.popupRef):a,P=x>0,O=c.useStateSetter("popupElement"),N=we("div",t,{state:{open:w,nested:b,transitionStatus:S,nestedDialogOpen:P},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":u,role:R,...kd,hidden:!y,onKeyDown(M){Ad.has(M.key)&&M.stopPropagation()},style:{[OA]:x}},d],ref:[n,c.context.popupRef,O],stateAttributesMapping:Gb});return(0,BA.jsx)(Ju,{context:m,openInteractionType:_,disabled:!y,closeOnFocusOut:!f,initialFocus:I,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:N})})});function Od(e){return ad(19)?e:e?"true":void 0}var qb=p(()=>{"use strict";lh()});var FA,jA,Yb,O_=p(()=>{"use strict";FA=l(H(),1),jA=l(E(),1),Yb=FA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,jA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var zA,df,UA,WA=p(()=>{"use strict";"use client";zA=l(H(),1);qb();or();$i();Db();O_();df=l(E(),1),UA=zA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Pn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,df.jsx)(E_.Provider,{value:o,children:(0,df.jsxs)(Xu,{ref:n,...r,children:[s&&a===!0&&(0,df.jsx)(Yb,{ref:i.context.internalBackdropRef,inert:Od(!d)}),t.children]})}):null})});var $A,GA,qA=p(()=>{"use strict";"use client";$A=l(H(),1);$i();Ke();Po();GA=$A.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Pn(),c=Mt(s);return d.useSyncedValueWithCleanup("titleElementId",c),we("h2",t,{ref:n,props:[{id:c},a]})})});function YA(e){let t=pf.useRef(""),n=pf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:pf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var pf,KA=p(()=>{"use strict";"use client";pf=l(H(),1)});function Gi(e,t){let n=XA.useRef(e),o=ne(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var XA,Ld=p(()=>{"use strict";"use client";XA=l(H(),1);Fe();ut()});function L_(e,t){let n=ne((i,s)=>{(typeof e=="function"?e():e)||t(s||(_t.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=YA(n);return uf.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function ZA(e){let[t,n]=uf.useState(null),o=L_(e,n);return Gi(e,r=>{r&&!e&&n(null)}),uf.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var uf,D_=p(()=>{"use strict";"use client";uf=l(H(),1);ut();KA();Pr();Ld()});var JA,QA,e6=p(()=>{"use strict";"use client";hn();JA=l(H(),1);Cd();$i();Th();Ke();Ce();Ql();Or();Po();or();D_();QA=db(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:u,...f}=t,m=Pn(!0),h=xb(u)??m;if(!h)throw new Error(rt(79));let y=Mt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",y),w=h.useState("triggerPopupId",y),_=JA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:S}=rb(y,_,h,{payload:c}),{getButtonProps:R,buttonRef:C}=er({disabled:s,native:a}),I=ef(b),P=L_(()=>h.select("open"),N=>{h.set("openMethod",N)}),O={disabled:s,open:x},k=h.useState("triggerProps",S);return we("button",t,{state:O,ref:[C,n,v,_],props:[I.reference,k,P,{[Zh]:"",id:y,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":w},f,R],stateAttributesMapping:gd})})});var t6,n6,o6=p(()=>{"use strict";"use client";t6=l(H(),1);Ke();$i();Db();A_();n6=t6.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Lb(),c=Pn(),u=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),y=c.useStateSetter("viewportElement"),b=g>0;return we("div",t,{enabled:d||h,state:{open:u,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,y],stateAttributesMapping:Gb,props:[{role:"presentation",hidden:!h,style:{pointerEvents:u?void 0:"none"},children:s},a]})})});function r6(){return new ff}var ff,i6=p(()=>{"use strict";C_();Bt();Vt();eb();ff=class extends _d{constructor(){super(bA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,Re(xe.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var s6=p(()=>{"use strict"});var M_e,A_e,O_e,L_e,B_=p(()=>{"use strict";Ce();M_e=j.open,A_e=j.closed,O_e=j.startingStyle,L_e=j.endingStyle});var Kb=p(()=>{"use strict"});var B_e,l6=p(()=>{"use strict";Ce();B_e=Ge.popupOpen});var H_e,F_e,j_e,z_e,H_=p(()=>{"use strict";Ce();H_e=j.open,F_e=j.closed,j_e=j.startingStyle,z_e=j.endingStyle});var d6=p(()=>{"use strict";s6();B_();Kb();Wb();$b();l6();H_()});function u6(e){let t=p6.useRef(!0);t.current&&(t.current=!1,e())}var p6,f6=p(()=>{"use strict";"use client";p6=l(H(),1)});function m6(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var g6=p(()=>{"use strict"});function Ws(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function h6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!m6(e,t,(o,r)=>Ws(o,r,n)):e!==t}function F_(e,t,n){return e?e.some(o=>o===void 0?!1:Ws(t,o,n)):!1}function mf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Ws(o,t,n)):-1}function yoe(e,t){if(t!==j_)return o=>F_(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function z_(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(yoe(t,n)):mf(e,t,n);return r===-1?null:r}function b6(e,t,n,o,r,i){return F_(o,t,r)?i!=null&&e>i&&F_(o,n[i],r)?i:e:e===i?z_(n,o,r,!0):i}function x6(e,t,n){return e.filter(o=>!Ws(t,o,n))}var j_,gf=p(()=>{"use strict";g6();j_=(e,t)=>Object.is(e,t)});function Xb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var y6=p(()=>{"use strict"});function woe(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function S6(e){return woe(e?.[0])}function voe(e){return S6(e)?e.flatMap(t=>t.items):e}function _6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(S6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function U_(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return Xb(e)}function Ga(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?Xb(e.value):Xb(e)}function W_(e,t,n){function o(){return U_(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=voe(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function k6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,v6.jsx)(w6.Fragment,{children:W_(r,t,n)},i)),o),[])}var w6,v6,Zb=p(()=>{"use strict";"use client";w6=l(H(),1);y6();v6=l(E(),1)});var R6,C6,$_=p(()=>{"use strict";R6="data-valid",C6="data-invalid"});var sc,Soe,T6,un,rr=p(()=>{"use strict";$_();sc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},Soe={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},T6={disabled:!1,...Soe},un={valid(e){return e===null?null:e?{[R6]:""}:{[C6]:""}}}});function Ot(e=!0){let t=Jb.useContext(G_);if(t.setValidityData===Qe&&!e)throw new Error(rt(28));return t}var Jb,_oe,G_,mo=p(()=>{"use strict";"use client";hn();Jb=l(H(),1);$t();pd();rr();_oe={invalid:void 0,name:void 0,validityData:{state:sc,errors:[],error:"",value:"",initialValue:null},setValidityData:Qe,disabled:void 0,setTouched:Qe,setDirty:Qe,setFilled:Qe,setFocused:Qe,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:T6,registerFieldControl:Qe,validation:{getValidationProps:(e,t=et)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Qe,getInputControl:()=>null,commit:async()=>{},change:Qe}},G_=Jb.createContext(_oe)});function qa(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Ot(),a=gt(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var hf=p(()=>{"use strict";"use client";Fe();qn();mo()});function Jn(){return Qb.useContext(koe)}var Qb,koe,$s=p(()=>{"use strict";"use client";Qb=l(H(),1);pd();koe=Qb.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Qe,validationMode:"onSubmit",submitCountRef:{current:0}})});function Zt(){return ex.useContext(q_)}var ex,q_,Lr=p(()=>{"use strict";"use client";ex=l(H(),1);pd();q_=ex.createContext({controlId:void 0,registerControlId:Qe,resetControlId:Qe,labelId:void 0,setLabelId:Qe,messageIds:[],setMessageIds:Qe,getDescriptionProps:e=>e})});function Ya(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Zt(),s=Mt(),a=gt(()=>Symbol()),d=Y_.useRef(!1),c=Y_.useRef(!1),u=ne(()=>{!d.current||r===Qe||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===Qe){u();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,u]),K(()=>u,[u]),(n?o:void 0)??t??s}var Y_,bf=p(()=>{"use strict";"use client";Y_=l(H(),1);Fe();ut();qn();pd();Po();Lr()});function qi(){return tx.useContext(K_)?.direction??"ltr"}var tx,K_,Dd=p(()=>{"use strict";"use client";tx=l(H(),1),K_=tx.createContext(void 0)});var wke,vke,X_=p(()=>{"use strict";Ce();wke=Ge.popupOpen,vke=Ge.pressed});function Bd(e,t,n){let{setFocused:o,focusOwnerRef:r}=Ot(),i=ne(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var nx=p(()=>{"use strict";"use client";Fe();ut();mo()});function I6(e,t){let n=Roe(t);return e.clientX>=n.left-ox&&e.clientX<=n.right+ox&&e.clientY>=n.top-ox&&e.clientY<=n.bottom+ox}function Roe(e){let t=e.getBoundingClientRect(),n=tt(e);if(_t.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=u-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var ox,N6=p(()=>{"use strict";yn();Pr();ox=5});function M6(e){return e==null?void 0:`${e}-label`}function A6(e,t){return e??t}var Z_=p(()=>{"use strict";"use client"});function O6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,u]=Dr.useState(null),f=Dr.useRef(null),m=Mr(n),g=Dr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=fA({...e,elements:{...g,...c&&{reference:c}}}),y=Dr.useCallback(_=>{let v=je(_)?{getBoundingClientRect:()=>_.getBoundingClientRect(),getClientRects:()=>_.getClientRects(),contextElement:_}:_;u(v),h.refs.setReference(v)},[h.refs]),b=Dr.useMemo(()=>({...h.refs,setPositionReference:y,domReference:f}),[h.refs,y]),x=Dr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),w=Dr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return K(()=>{s&&(f.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=w;let _=m?.nodesRef.current.find(v=>v.id===t);_&&(_.context=w)}),Dr.useMemo(()=>({...h,context:w,refs:b,elements:x,rootStore:o}),[h,b,x,w,o])}var Dr,L6=p(()=>{"use strict";"use client";Dr=l(H(),1);Fe();S_();At();zs()});var Coe,D6,B6=p(()=>{"use strict";Hs();Coe=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:u=0}=ji(e,t)||{};if(c==null)return{};let f=Wh(u),m={x:n,y:o},g=$u(r),h=Wu(g),y=await s.getDimensions(c),b=g==="y",x=b?"top":"left",w=b?"bottom":"right",_=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],S=m[g]-i.reference[g],R=a.floating[_]||i.floating[h],C=v/2-S/2,I=R/2-y[h]/2-1,P=Math.min(f[x],I),O=Math.min(f[w],I),k=P,N=R-y[h]-O,M=R/2-y[h]/2+C,L=zh(k,M,N),T=!d.arrow&&nr(r)!=null&&M!==L&&i.reference[h]/2-(M<k?P:O)-y[h]/2<0,A=T?M<k?M-k:M-N:0;return{[g]:m[g]+A,data:{[g]:L,centerOffset:M-L-A,...T&&{alignmentOffset:A}},reset:T}}}),D6=(e,t)=>{let{name:n,fn:o}=Coe(e);return{name:n,fn:o,options:[e,t]}}});var V6,H6=p(()=>{"use strict";V6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Vd,J_=p(()=>{"use strict";Vd={sideX:"left",sideY:"top"}});var rx,ix,F6,j6,z6,U6,W6,Q_=p(()=>{"use strict";rx="--available-width",ix="--available-height",F6="--anchor-width",j6="--anchor-height",z6="--transform-origin",U6="--positioner-width",W6="--positioner-height"});function X6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function Y6(e,t,n){let{rects:o,placement:r}=e;return{side:X6(t,Hn(r),n),align:nr(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function sx(e){return Eoe(e,O6)}function Eoe(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:y,mounted:b,collisionAvoidance:x,shift:w,nodeId:_,adaptiveOrigin:v,lazyFlip:S=!1,externalTree:R}=e,C=x.side||"flip",I=x.align||"flip",P=x.fallbackAxisSide||"end",O=w?.crossAxis??!1,k=w?.rootBoundary,N=typeof n=="function"?n:void 0,M=ne(N),L=N?M:n,T=St(n),A=St(b),D=qi()==="rtl",[V,B]=ir.useState(null);!b&&V!==null&&B(null);let $=S==="placement",U=V?Hn(V):null,q=V&&$?nr(V)||"center":null,z=U||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":D?"left":"right","inline-start":D?"right":"left"}[r],W=q||s,X=W==="center"?z:`${z}-${W}`,ee=c;typeof ee=="number"?ee={top:ee,right:ee,bottom:ee,left:ee}:ee&&(ee={top:ee.top||0,right:ee.right||0,bottom:ee.bottom||0,left:ee.left||0});let he=1,te=r==="bottom"?he:0,ye=r==="top"?he:0,ke=r==="right"?he:0,le=r==="left"?he:0,Se={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:ee},ie=ir.useRef(null),pe=St(i),de=St(a),Y=typeof i!="function"?i:0,fe=typeof a!="function"?a:0,Z=[];g&&Z.push(g),Z.push(b_(Je=>{let sn=Y6(Je,r,D),Xt=typeof pe.current=="function"?pe.current(sn):pe.current,Yt=typeof de.current=="function"?de.current(sn):de.current;return{mainAxis:Xt,crossAxis:Yt,alignmentAxis:Yt}},[Y,fe,D,r]));let ve=I==="none"&&C!=="shift",Q=!ve&&(u||O||C==="shift"),ue=C==="none"?null:w_({...Se,padding:{top:ee.top+he+te,right:ee.right+he+le,bottom:ee.bottom+he+ye,left:ee.left+he+ke},mainAxis:!O&&C==="flip",crossAxis:I==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),Ae=ve?null:x_({...Se,rootBoundary:k,mainAxis:I!=="none",crossAxis:Q,limiter:u||O?void 0:y_(Je=>{if(!ie.current)return{};let{width:sn,height:Xt}=ie.current.getBoundingClientRect(),Yt=No(Hn(Je.placement)),Yo=Yt==="y"?sn:Xt,En=Yt==="y"?ee.left+ee.right:ee.top+ee.bottom;return{offset:Yo/2+En/2}})},[Se,u,O,k,ee,I]);C==="shift"||I==="shift"||W==="center"?Z.push(Ae,ue):Z.push(ue,Ae),Z.push(v_({...Se,apply({elements:{floating:Je},availableWidth:sn,availableHeight:Xt,rects:Yt}){if(!A.current)return;let Yo=Je.style;Yo.setProperty(G6,`${sn}px`),Yo.setProperty(q6,`${Xt}px`);let En=tt(Je).devicePixelRatio||1,{x:Ms,y:Ue,width:pt,height:gn}=Yt.reference,Ko=(Math.round((Ms+pt)*En)-Math.round(Ms*En))/En,Xo=(Math.round((Ue+gn)*En)-Math.round(Ue*En))/En;Yo.setProperty(F6,`${Ko}px`),Yo.setProperty(j6,`${Xo}px`)}}),D6(Je=>({element:ie.current||Le(Je.elements.floating).createElement("div"),padding:ie.current?f:0}),[f]),{name:"transformOrigin",fn(Je){let{elements:{floating:sn},middlewareData:Xt,placement:Yt,platform:Yo,rects:En,y:Ms}=Je,Ue=Hn(Yt),pt=nr(Yt),gn=No(Ue)==="y",Ko=ie.current,Xo=typeof i=="function"?i(Y6(Je,r,D)):i,oi;if(!Ko&&pt&&Math.abs(gn?Xt.shift?.x||0:Xt.shift?.y||0)<=1)oi=pt==="start"===(gn&&Yo.isRTL?.(sn)===!0)?"100%":"0%";else{let Ta=gn?Xt.arrow?.x||0:Xt.arrow?.y||0,od=gn?Ko?.clientWidth||0:Ko?.clientHeight||0;oi=`${Ta+od/2}px`}let Zo=Ue==="top"||Ue==="left"?`calc(100% + ${Xo}px)`:`${-Xo}px`;return Q&&gn&&Math.abs(Xt.shift?.y||0)>Xo&&(Zo=`${En.reference.y+En.reference.height/2-Ms}px`),sn.style.setProperty(z6,gn?`${oi} ${Zo}`:`${Zo} ${oi}`),{}}},V6,v),K(()=>{!b&&y&&y.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,y]);let $e=ir.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:G,elements:re,x:se,y:oe,middlewareData:ge,update:st,placement:at,context:ze,isPositioned:Nt,floatingStyles:Cn}=t({rootContext:y,open:h?b:void 0,placement:X,middleware:Z,strategy:o,whileElementsMounted:h?void 0:(...Je)=>af(...Je,$e),nodeId:_,externalTree:R}),{sideX:qo,sideY:$n}=ge.adaptiveOrigin||Vd,Vn=Nt?o:"fixed",mt=ir.useMemo(()=>{let Je;return Nt?v?Je={position:Vn,[qo]:se,[$n]:oe}:Je={...Cn,position:Vn}:Je={position:Vn,top:0,left:0},Je[G6]="100vw",Je[q6]="100vh",Nt||(Je.opacity=0),Je},[v,Vn,qo,se,$n,oe,Cn,Nt]),Gn=ir.useRef(null);K(()=>{if(!b)return;let Je=T.current,sn=typeof Je=="function"?Je():Je,Yt=(K6(sn)?sn.current:sn)||null||null;Yt!==Gn.current&&(G.setPositionReference(Yt),Gn.current=Yt)},[b,G,L,T]),ir.useEffect(()=>{if(!b)return;let Je=T.current;typeof Je!="function"&&K6(Je)&&Je.current!==Gn.current&&(G.setPositionReference(Je.current),Gn.current=Je.current)},[b,G,L,T]),ir.useEffect(()=>{if(h&&b&&re.reference&&re.floating)return af(re.reference,re.floating,st,$e)},[h,b,re,st,$e]);let ko=Hn(at),Kt=X6(r,ko,D),Ro=nr(at)||"center",_r=!!ge.hide?.referenceHidden;K(()=>{S&&b&&Nt&&(ko!==z||$&&Ro!==W)&&B(at)},[S,$,b,Nt,at,ko,Ro,z,W]);let ao=ir.useMemo(()=>({position:"absolute",top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),Ns=ge.arrow?.centerOffset!==0;return ir.useMemo(()=>({positionerStyles:mt,arrowStyles:ao,arrowRef:ie,arrowUncentered:Ns,side:Kt,align:Ro,physicalSide:ko,anchorHidden:_r,refs:G,context:ze,isPositioned:Nt,update:st}),[mt,ao,ie,Ns,Kt,Ro,ko,_r,G,ze,Nt,st])}function K6(e){return e!=null&&"current"in e}var ir,G6,q6,ek=p(()=>{"use strict";"use client";ir=l(H(),1);Hs();yn();Fe();Va();ut();or();L6();Dd();B6();H6();J_();Q_();G6=rx,q6=ix});function Hd(e){return e==="starting"?AN:et}var ax=p(()=>{"use strict";$t();Ql()});function lx(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),we("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Hd(o),r],stateAttributesMapping:ai})}var tk=p(()=>{"use strict";"use client";Ce();Ke();ax()});function J6(e,t,n,o){let[r,i]=Z6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Le(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-Toe)},[e,t,n]),Nh(e&&(!t||r),o)}var Z6,Toe,Q6=p(()=>{"use strict";"use client";Z6=l(H(),1);yn();gS();Fe();Toe=20});var e8,t8,n8=p(()=>{"use strict";"use client";e8=l(H(),1);Ke();t8=e8.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return we("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var o8=p(()=>{"use strict"});var pRe,uRe,r8=p(()=>{"use strict";Ce();pRe=Ge.popupOpen,uRe=Ge.pressed});var i8=p(()=>{"use strict"});var mRe,gRe,hRe,nk=p(()=>{"use strict";Ce();mRe=Ge.popupOpen,gRe=j.startingStyle,hRe=j.endingStyle});var s8=p(()=>{"use strict";nk()});var yRe,wRe,vRe,SRe,ok=p(()=>{"use strict";Ce();yRe=j.open,wRe=j.closed,vRe=j.startingStyle,SRe=j.endingStyle});var rk=p(()=>{"use strict"});var kRe,RRe,CRe,ERe,TRe,ik=p(()=>{"use strict";Ce();kRe=j.open,RRe=j.closed,CRe=j.anchorHidden,ERe=j.side,TRe=j.align});var IRe,NRe,MRe,ARe,ORe,LRe,DRe,sk=p(()=>{"use strict";Ce();IRe=j.open,NRe=j.closed,MRe=j.startingStyle,ARe=j.endingStyle,ORe=j.side,LRe=j.align,DRe=j.anchorHidden});var VRe,HRe,FRe,jRe,ak=p(()=>{"use strict";Ce();VRe=j.open,HRe=j.closed,FRe=j.side,jRe=j.align});var u8=p(()=>{"use strict"});var f8=p(()=>{"use strict"});var Ka=p(()=>{"use strict"});var m8=p(()=>{"use strict";o8();r8();X_();i8();s8();ok();rk();ik();sk();ak();f8();Ka()});var g8,xf,h8=p(()=>{"use strict";"use client";g8=l(H(),1);Th();Ke();xf=g8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:u,buttonRef:f}=er({disabled:i,focusableWhenDisabled:s,native:a});return we("button",t,{state:{disabled:i},ref:[n,f],props:[c,u]})})});var b8=p(()=>{"use strict"});var cx=p(()=>{"use strict";h8();b8()});var x8=p(()=>{"use strict"});function px(){return dx.useContext(lk)}var dx,lk,ux=p(()=>{"use strict";"use client";dx=l(H(),1),lk=dx.createContext({disabled:!1})});function w8(e,t,n,o=!0,r,i){let[s,a]=y8.useState(),d=Mt(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return K(()=>{let m=e||t||c||!o?void 0:Voe(n.current,d);s!==m&&a(m)}),f}function Voe(e,t){let n=Hoe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function Hoe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var y8,v8=p(()=>{"use strict";"use client";y8=l(H(),1);Fe();Po()});var S8=p(()=>{"use strict"});var QRe,eCe,_8=p(()=>{"use strict";an();QRe=We.startingStyle,eCe=We.endingStyle});var k8=p(()=>{"use strict";S8();x8();_8()});function lc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var fx=p(()=>{"use strict"});function pk(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function R8(e,t){let n=null;for(let o of e.keys())if(pk(o,t)){if(!o.validity.valid)return o;n??=o}return n}function C8(e){return{...sc,valid:!e,customError:e}}function dk(e){return e&&e.validationMessage?[e.validationMessage]:[]}function E8(e){let{elementRef:t,formRef:n}=Jn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Zt(),y=Ct(),b=Gs.useRef(null),x=gt(()=>new Map).current,w=Gs.useRef(0),_=Gs.useRef(null),v=Gs.useCallback((P,O)=>(x.set(P,O),()=>{x.delete(P)}),[x]),S=ne(()=>{let P=R8(x,t.current);return P&&x.get(P)?.controlRef.current||null}),R=ne(async(P,O=!1)=>{w.current+=1;let k=w.current;function N(z,W=a){let X=m.current??g;if(X==null)return;let ee=n.current.fields.get(X);if(!ee)return;let he=lc(z,W);n.current.fields.set(X,{...ee,validityData:he})}function M(z,W){let X=z.valid===!1?W:[];return{value:P,state:z,error:X[0]??"",errors:X,initialValue:i.initialValue}}function L(z,W){let X=z.validity.customError?z.validationMessage:"",ee=W.replace(/\r\n?/g,`
`);z.setCustomValidity(ee),_.current=[z,ee,X]}function T(){let z=_.current;_.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function A(z,W,X){let ee=M(z,W);N(ee,X),o(ee)}function F(z){let W=ck.reduce((ee,he)=>(ee[he]=z.validity[he],ee),{}),X=!1;for(let ee of ck)if(ee!=="valid"){if(ee==="valueMissing"&&W[ee])X=!0;else if(W[ee])return W}return X&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function D(){return x.size>0?R8(x,t.current):b.current}let V=D();function B(){return V=D(),V?.willValidate?F(V):C8(!1)}if(O){if(c.valid!==!1||!V)return;if(!V.validity.valueMissing){T();let z=D(),W=z?.validity.customError?dk(z):[];A(C8(W.length>0),W,!1);return}for(let z of ck)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&V.validity[z])return}y.clear(),T();let $=B(),U=dk(V),q=u();if(U.length===0||q){let z=Array.from(n.current.fields.values()).reduce((ee,he)=>(he.name&&(ee[he.name]=he.getValue()),ee),{}),W=r(P,z),X;if(typeof W=="object"&&W!==null&&"then"in W){if($.valid===!1?A($,U):(f==="onSubmit"||!i.state.customError)&&($.valid=null,A($,U)),X=await W,k!==w.current)return;$=B()}else X=W;U=X?[].concat(X).filter(Boolean):[],U.length>0?($.valid=!1,$.customError=!0,V?.willValidate&&L(V,U.join(`
`))):U=dk(V)}A($,U)}),C=ne((P,O=!1)=>{if(y.clear(),w.current+=1,O)return;let k=u();k&&P!==""&&s?y.start(s,()=>{R(P)}):R(P,!k)}),I=Gs.useCallback((P,O={})=>Rt(h(O),c.valid===!1&&!c.disabled&&!P?{"aria-invalid":!0}:et),[h,c.disabled,c.valid]);return Gs.useMemo(()=>({getValidationProps:I,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:S,commit:R,change:C}),[I,x,v,S,R,C])}var Gs,ck,uk=p(()=>{"use strict";"use client";Gs=l(H(),1);$t();Yn();ut();qn();Lr();Aa();rr();$s();fx();ck=Object.keys(sc)});var T8=p(()=>{"use strict"});var P8=p(()=>{"use strict";T8()});var I8=p(()=>{"use strict"});var N8=p(()=>{"use strict"});var gCe,hCe,M8=p(()=>{"use strict";an();gCe=We.startingStyle,hCe=We.endingStyle});var A8=p(()=>{"use strict";N8();M8();k4();I8();_4()});function O8(e,t){let n=Mt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var L8=p(()=>{"use strict";"use client";Fe();Po()});function mx(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Zt(),d=ne(g=>{a(g),r?.(g)}),c=O8(t,d),u=s??n;function f(g){if(i){i(g,u);return}if(!u)return;let h=Goe(g.currentTarget,u);Xe(h)&&qoe(h)}function m(g){let h=ht(g.nativeEvent);si(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:u,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function Goe(e,t){let n=e.getRootNode();for(;Qo(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Le(e).getElementById(t)}function qoe(e){e.focus({focusVisible:!0})}var fk=p(()=>{"use strict";"use client";At();yn();ut();Us();L8();Lr()});var Fd,D8,B8=p(()=>{"use strict";"use client";Fd=l(H(),1);dd();La();Ke();an();D8=Fd.memo(Fd.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Fd.useRef(null),{transitionStatus:u,setMounted:f}=Ai(a),g=we("span",t,{ref:[n,c],state:{selected:a,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:To});return Eo({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var V8=p(()=>{"use strict"});var H8=p(()=>{"use strict"});var OCe,LCe,F8=p(()=>{"use strict";Ce();OCe=Ge.popupOpen,LCe=Ge.pressed});var BCe,VCe,j8=p(()=>{"use strict";an();BCe=We.startingStyle,VCe=We.endingStyle});var z8=p(()=>{"use strict";V8();X_();H8();F8();ok();rk();ik();sk();ak();u8();j8();nk();Ka()});var mk=p(()=>{"use strict"});function W8(e){let t=gx.useContext(Joe);if(t===void 0&&!e)throw new Error(rt(69));return t}var gx,Joe,$8=p(()=>{"use strict";"use client";hn();gx=l(H(),1),Joe=gx.createContext(void 0)});function hx(e){let[t,n]=G8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var G8,gk=p(()=>{"use strict";"use client";G8=l(H(),1)});function hk(e){let t=xn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Xe(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(ja(n)!==i||ja(o)!==s)&&(n=i,o=s),{width:n,height:o}}var q8=p(()=>{"use strict";Hs();At()});var yf,wf,bk=p(()=>{"use strict";yf="--popup-width",wf="--popup-height"});function X8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=cd(t,!0),u=co(),f=yx.useRef(null),m=ne(i),g=ne(s),h=yx.useMemo(()=>Qoe(a,d),[a,d]);K(()=>{if(!r){f.current=null;return}if(!t||!n)return;let y=K8(t,h);xk(t,"auto");let b=xx(t,"position","static"),x=xx(t,"transform","none"),w=xx(t,"scale","1"),_=K8(n,{[rx]:"max-content",[ix]:"max-content"});function v(){b(),x(),_(),w()}if(m?.(),f.current===null){bx(n,"max-content");let I=hk(t);return f.current=I,bx(n,I),v(),g?.(null,I),y}bx(n,"max-content");let S=f.current,R=hk(t);f.current=R,xk(t,S),v(),g?.(S,R),bx(n,R);let C=new AbortController;return u.request(()=>{xk(t,R),c(()=>{t.style.setProperty(yf,"auto"),t.style.setProperty(wf,"auto")},C.signal)}),()=>{C.abort(),u.cancel(),y()}},[o,t,n,c,u,r,m,g,h])}function Qoe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?et:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function xx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function K8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(xx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Qe}function xk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(yf,n),e.style.setProperty(wf,o)}function bx(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(U6,n),e.style.setProperty(W6,o)}var yx,Z8=p(()=>{"use strict";"use client";yx=l(H(),1);Mi();Fe();ut();$t();gh();q8();bk();Q_()});var J8,Q8,wx,e7=p(()=>{"use strict";"use client";J8=l(H(),1);Dd();Q8=l(E(),1),wx=function(t){let{direction:n="ltr"}=t,o=J8.useMemo(()=>({direction:n}),[n]);return(0,Q8.jsx)(K_.Provider,{value:o,children:t.children})}});var t7=p(()=>{"use strict";e7();Dd()});var vx=p(()=>{"use strict";t7()});var n7,o7=p(()=>{"use strict";yn();Hs();J_();n7={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=tt(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Vd};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let w=Le(r);m={width:w.documentElement.clientWidth,height:w.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=Hn(a),h=t,y=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(y=m.height-(n+o.height));let b=g==="left"?"right":Vd.sideX,x=g==="top"?"bottom":Vd.sideY;return{x:h,y,data:{sideX:b,sideY:x}}}}});var r7,i7=p(()=>{"use strict";r7="data-activation-direction"});function c7(e){let{store:t,side:n,children:o}=e,r=qi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),m=hx(a?i:null),g=ore(s,d),h=zn.useRef(null),[y,b]=zn.useState(null),[x,w]=zn.useState(null),_=zn.useRef(null),v=zn.useRef(null),S=cd(_,!0),R=co(),C=zn.useRef(null),[I,P]=zn.useState(null),[O,k]=zn.useState(!1);K(()=>(t.set("adaptiveOrigin",n7),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let N=ne(()=>{_.current?.style.setProperty("animation","none"),_.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),M=ne(V=>{_.current?.style.removeProperty("animation"),_.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),V&&P(V)}),L=ne(()=>{C.current?.abort();let V=new AbortController;C.current=V,S(()=>{b(null),P(null),h.current=null},V.signal)}),T=zn.useRef(null);K(()=>{(!a||!c)&&(T.current=null)},[a,c]),K(()=>{if(a&&i&&m&&i!==m&&T.current!==i&&h.current){b(h.current),k(!0);let V=nre(m,i);w(V),T.current=i}},[a,i,m]),K(()=>{y!=null&&(C.current?.abort(),k(!0),R.request(()=>{a7.flushSync(()=>{k(!1)}),L()}))},[g,y,L,R]),K(()=>{let V=_.current;if(!V)return;let B=Le(V).createElement("div");for(let $ of Array.from(V.childNodes))B.appendChild($.cloneNode(!0));h.current=B});let A=y!=null,F;A?F=(0,jd.jsxs)(zn.Fragment,{children:[(0,jd.jsx)("div",{"data-previous":!0,inert:Od(!0),ref:v,style:{...I?{[yf]:`${I.width}px`,[wf]:`${I.height}px`}:null,position:"absolute"},"data-ending-style":O?void 0:""},"previous"),(0,jd.jsx)("div",{"data-current":!0,ref:_,"data-starting-style":O?"":void 0,children:o},g)]}):F=(0,jd.jsx)("div",{"data-current":!0,ref:_,children:o},g),K(()=>{let V=v.current;!V||!y||V.replaceChildren(...Array.from(y.childNodes))},[y]),X8({popupElement:u,positionerElement:f,mounted:c,content:d,onMeasureLayout:N,onMeasureLayoutComplete:M,side:n,direction:r});let D={activationDirection:tre(x),transitioning:A};return{children:F,state:D}}function tre(e){if(e)return`${s7(e.horizontal,5,"right","left")} ${s7(e.vertical,5,"down","up")}`}function s7(e,t,n,o){return e>t?n:e<-t?o:""}function nre(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function ore(e,t){let[n,o]=zn.useState(0),r=zn.useRef(e),i=zn.useRef(t),s=zn.useRef(!1);return K(()=>{let a=r.current,d=i.current,c=e!==a,u=t!==d;c?(o(f=>f+1),s.current=!u):s.current&&u&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var zn,a7,jd,l7,d7=p(()=>{"use strict";"use client";zn=l(H(),1),a7=l(Rr(),1);qb();Mi();gk();Fe();ut();yn();gh();Z8();vx();o7();bk();i7();jd=l(E(),1),l7={activationDirection:e=>e?{[r7]:e}:null}});function Sx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var yk=p(()=>{"use strict"});var p7=p(()=>{"use strict"});var _5e,k5e,R5e,C5e,wk=p(()=>{"use strict";Ce();_5e=j.open,k5e=j.closed,R5e=j.side,C5e=j.align});var T5e,P5e,I5e,N5e,vk=p(()=>{"use strict";Ce();T5e=j.open,P5e=j.closed,I5e=j.startingStyle,N5e=j.endingStyle});var A5e,O5e,Sk=p(()=>{"use strict";an();A5e=We.startingStyle,O5e=We.endingStyle});var _k=p(()=>{"use strict"});var kk=p(()=>{"use strict"});var D5e,B5e,V5e,H5e,F5e,j5e,Rk=p(()=>{"use strict";Ce();D5e=j.open,B5e=j.closed,V5e=j.startingStyle,H5e=j.endingStyle,F5e=j.side,j5e=j.align});var Ck=p(()=>{"use strict"});var U5e,W5e,$5e,G5e,q5e,Ek=p(()=>{"use strict";Ce();U5e=j.open,W5e=j.closed,$5e=j.anchorHidden,G5e=j.side,q5e=j.align});var Tk=p(()=>{"use strict"});var K5e,X5e,Pk=p(()=>{"use strict";an();K5e=We.startingStyle,X5e=We.endingStyle});var J5e,Q5e,S7=p(()=>{"use strict";Ce();J5e=Ge.popupOpen,Q5e=Ge.pressed});var _7=p(()=>{"use strict"});var k7=p(()=>{"use strict"});var tEe,Ik=p(()=>{"use strict";Ce();tEe=Ge.popupOpen});var C7=p(()=>{"use strict"});var E7=p(()=>{"use strict"});var T7=p(()=>{"use strict";p7();wk();vk();mk();Sk();_k();kk();Rk();Ck();Ek();Tk();Pk();S7();_7();k7();Ka();Ik();C7();E7()});var P7=p(()=>{"use strict"});var rEe,iEe,I7=p(()=>{"use strict";Ce();rEe=Ge.popupOpen,iEe=Ge.pressed});var N7=p(()=>{"use strict";P7();I7();vk();Ck();Ek();Rk();wk();_k();mk();Sk();kk();Tk();Pk();Ik();Ka()});function M7(){return _x.useContext(ure)??fre}var _x,ure,fre,A7=p(()=>{"use strict";"use client";_x=l(H(),1),ure=_x.createContext(void 0),fre={disableStyleElements:!1}});var O7=p(()=>{"use strict"});var L7,D7=p(()=>{"use strict";"use client";Cd();SA();L7=of(function(t){return vA("dialog",t)})});var Qn={};Wt(Qn,{Backdrop:()=>kA,Close:()=>EA,Description:()=>IA,Handle:()=>ff,Popup:()=>VA,Portal:()=>UA,Root:()=>L7,Title:()=>GA,Trigger:()=>QA,Viewport:()=>n6,createHandle:()=>r6});var B7=p(()=>{"use strict";RA();TA();NA();HA();WA();D7();o6();qA();e6();i6()});var _Ee,Nk=p(()=>{"use strict";Ce();_Ee=Ge.popupOpen});var Xa=p(()=>{"use strict";B7();B_();Kb();Wb();$b();H_();Nk()});var H7=p(()=>{"use strict"});var F7=p(()=>{"use strict"});var CEe,EEe,TEe,PEe,j7=p(()=>{"use strict";Ce();CEe=j.open,EEe=j.closed,TEe=j.startingStyle,PEe=j.endingStyle});function cc(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var Mk=p(()=>{"use strict"});var MEe,AEe,z7=p(()=>{"use strict";Ce();MEe=j.open,AEe=j.closed});var U7=p(()=>{"use strict"});var W7=p(()=>{"use strict"});var LEe,DEe,BEe,VEe,$7=p(()=>{"use strict";Ce();LEe=j.open,DEe=j.closed,BEe=j.startingStyle,VEe=j.endingStyle});var FEe,jEe,zEe,UEe,G7=p(()=>{"use strict";Ce();FEe=j.open,jEe=j.closed,zEe=j.startingStyle,UEe=j.endingStyle});var q7=p(()=>{"use strict";W7();F7();$7();H7();j7();z7();U7();G7();Nk();Kb()});function Rx(e=!1){let t=kx.useContext(Sre);if(!t&&!e)throw new Error(rt(86));return t}var kx,Sre,Ak=p(()=>{"use strict";"use client";hn();kx=l(H(),1),Sre=kx.createContext(void 0)});var Za,Y7,Cx,K7=p(()=>{"use strict";"use client";Za=l(H(),1);ut();qn();Po();Lr();Y7=l(E(),1),Cx=function(t){let n=Mt(),[o,r]=Za.useState(n),[i,s]=Za.useState(),[a,d]=Za.useState([]),c=o===void 0?n:o,u=gt(()=>new Map),{messageIds:f}=Zt(),m=ne((b,x)=>{let w=u.current;x===void 0?w.delete(b):w.set(b,x),r(_=>{if(w.size===0)return _;let v;for(let S of w.values()){if(S===_)return _;v===void 0&&(v=S)}return v})}),g=ne(()=>{u.current.size===0&&r(n)}),h=Za.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),y=Za.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,Y7.jsx)(q_.Provider,{value:y,children:t.children})}});var Ok=p(()=>{"use strict";K7()});function X7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:u}=Jn(),f=Ex.useRef(null),m=Ex.useRef(null),g=Ex.useRef(!1),h=ne(()=>{let S=m.current;if(S)return S.getValue?S.getValue():S.value});function y(S){return S.value===void 0?h():S.value}let b=ne(()=>{let S=m.current;if(r.current=!0,!S){n(c.value);return}n(y(S))});function x(){let S=m.current;!S||!S.id||u.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:lc(c,o),validate:b})}function w(S=m.current?.id){S&&u.current.fields.delete(S)}function _(S){if(g.current)return;g.current=!0;let R=y(S);d(C=>C.initialValue===R?C:{...C,initialValue:R})}K(()=>{let S=m.current;!S||!S.id||(s(i?void 0:S.name),u.current.fields.set(S.id,{getValue:h,name:i??S.name,controlRef:S.controlRef,validityData:lc(c,o),validate:b}))},[u,h,o,i,s,b,c]),K(()=>{let S=u.current.fields;return()=>{let R=m.current?.id;R&&S.delete(R)}},[u]);let v=ne((S,R)=>{if(!R){f.current===S&&(f.current=null,t(void 0,!0),w(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,I=f.current;I&&I!==S&&t(void 0,!0),f.current=S,m.current=R,i||s(R.name),a.current=R.id,C&&C!==R.id&&w(C),_(R),x()});return[b,v]}var Ex,Z7=p(()=>{"use strict";"use client";Ex=l(H(),1);Fe();ut();fx();$s()});var vn,Tx,_re,J7,Q7=p(()=>{"use strict";"use client";vn=l(H(),1);Fe();ut();mo();rr();Ak();$s();Ok();Ke();uk();Z7();Tx=l(E(),1),_re=vn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Jn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:u=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:y,actionsRef:b,style:x,...w}=t,_=Rx(!0)?.disabled,v=ne(d||(()=>null)),S=_||m,[R,C]=vn.useState(!1),[I,P]=vn.useState(!1),[O,k]=vn.useState(!1),[N,M]=vn.useState(!1),L=vn.useRef(void 0),T=h??I,A=y??R,F=vn.useRef(T),D=vn.useRef(void 0),[V,B]=vn.useState(),$=f??V;K(()=>{h!==void 0&&(F.current=h)},[h]);let U=ne(Y=>{h===void 0&&(Y&&(F.current=!0),P(Y))}),q=ne(Y=>{y===void 0&&C(Y)}),z=ne(()=>u==="onChange"||u==="onSubmit"&&i.current>0),W=$&&Object.hasOwn(o,$)?o[$]:null,X=!!(Array.isArray(W)?W.length:W),ee=g===!0||X,[he,te]=vn.useState({state:sc,error:"",errors:[],value:null,initialValue:null}),ye=!ee&&(S?null:he.state.valid),ke=vn.useMemo(()=>({disabled:S,touched:A,dirty:T,valid:ye,filled:O,focused:N}),[S,A,T,ye,O,N]),le=E8({setValidityData:te,validate:v,validityData:he,validationDebounceTime:c,invalid:ee,markedDirtyRef:F,state:ke,shouldValidateOnChange:z,validationMode:u,registeredFieldIdRef:D}),[Se,ie]=X7({change:le.change,commit:le.commit,invalid:ee,markedDirtyRef:F,name:f,setRegisteredFieldName:B,registeredFieldIdRef:D,setValidityData:te,validityData:he});vn.useImperativeHandle(b,()=>({validate:Se}),[Se]);let pe=vn.useMemo(()=>({invalid:ee,name:$,validityData:he,setValidityData:te,disabled:S,setTouched:q,setDirty:U,setFilled:k,setFocused:M,focusOwnerRef:L,validationMode:u,shouldValidateOnChange:z,state:ke,registerFieldControl:ie,validation:le}),[ee,$,he,S,q,U,k,M,u,z,ke,ie,le]),de=we("div",t,{ref:n,state:ke,props:w,stateAttributesMapping:un});return(0,Tx.jsx)(G_.Provider,{value:pe,children:de})}),J7=vn.forwardRef(function(t,n){return(0,Tx.jsx)(Cx,{children:(0,Tx.jsx)(_re,{...t,ref:n})})})});var vf,eO,tO=p(()=>{"use strict";"use client";vf=l(H(),1);mo();rr();Ke();Lr();fk();ux();eO=vf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Ot(!1),u=px(),{labelId:f}=Zt(),m={...c.state,disabled:c.disabled||u.disabled},g=vf.useRef(null),h=mx({id:f??s,native:a});return we("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:un})})});var dc,Lk,kre,nO,oO=p(()=>{"use strict";"use client";dc=l(H(),1);Fe();mo();Lr();rr();$s();Ke();Po();La();an();dd();Lk=l(E(),1),kre={...un,...To},nO=dc.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Mt(r),{validityData:u,state:f,name:m}=Ot(!1),{setMessageIds:g}=Zt(),{errors:h}=Jn(),y=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(y)?y.length:y),x=typeof s=="string",w=!1;s===!0?w=!0:f.disabled?w=!1:x?w=!!u.state[s]:w=b||u.state.valid===!1;let{mounted:_,transitionStatus:v,setMounted:S}=Ai(w);K(()=>{if(!(!w||!c))return g(A=>A.concat(c)),()=>{g(A=>A.filter(F=>F!==c))}},[w,c,g]);let R=dc.useRef(null),[C,I]=dc.useState(null),[P,O]=dc.useState(null),k=u.error;!x&&b?k=y:u.errors.length>1&&(k=u.errors);let N=k;Array.isArray(k)&&(N=k.length>1?(0,Lk.jsx)("ul",{children:k.map(A=>(0,Lk.jsx)("li",{children:A},A))}):k[0]);let M=Array.isArray(k)?JSON.stringify(k):k;w&&M!==P&&(O(M),I(N)),Eo({open:w,ref:R,onComplete(){w||S(!1)}});let L={...f,transitionStatus:v},T=we("div",t,{ref:[n,R],state:L,props:[{id:c,children:w?N:C},d],stateAttributesMapping:kre,enabled:_});return _?T:null})});var rO,iO,sO=p(()=>{"use strict";"use client";rO=l(H(),1);Fe();mo();Lr();rr();Po();Ke();ux();iO=rO.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Mt(r),c=Ot(!1),u=px(),{setMessageIds:f}=Zt(),m={...c.state,disabled:c.disabled||u.disabled};return K(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(y=>y!==d))}},[d,f]),we("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:un})})});var Px,aO,lO=p(()=>{"use strict";"use client";Px=l(H(),1);Fe();ut();Yn();mo();nx();hf();$s();Lr();bf();rr();Ke();Ld();Bt();Vt();aO=Px.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:u,autoFocus:f=!1,style:m,...g}=t,{state:h,name:y,disabled:b,setTouched:x,setDirty:w,validityData:_,setFilled:v,validationMode:S,validation:R}=Ot(),{clearErrors:C,elementRef:I,submitCountRef:P}=Jn(),O=b||d,k=y??s,N={...h,disabled:O},{labelId:M}=Zt(),L=Ya({id:i}),T=a!==void 0,A=a==null?void 0:String(a),F=ne(()=>R.inputRef.current?.value);qa(R.inputRef,L,A,F,!O,s),K(()=>{let U=A??R.inputRef.current?.value;U!==void 0&&v(U!=="")},[A,u,R.inputRef,v]),Gi(A,()=>{A!==void 0&&(C(k),w(A!==(_.initialValue??"")),R.change(A))});let D=Px.useRef(null),V=Bd(O,D),B=Ct();return we("input",t,{ref:[n,D],state:N,props:[{id:L,disabled:O,name:k,ref:R.inputRef,"aria-labelledby":M,autoFocus:f,...T?{value:a}:{defaultValue:u},onChange(U){let q=U.currentTarget.value,z=Re(xe.none,U.nativeEvent);c?.(q,z),!T&&(w(q!==(_.initialValue??"")),v(q!==""),!U.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(k),R.change(q)))},onFocus(){V(!0)},onBlur(U){if(x(!0),V(!1),S==="onBlur"){let q=U.currentTarget.value;R.commit(q),T&&queueMicrotask(()=>{let z=R.inputRef.current?.value;z!==void 0&&z!==q&&z!==(_.initialValue??"")&&R.commit(z)})}},onKeyDown(U){if(U.currentTarget.tagName==="INPUT"&&U.key==="Enter"){x(!0);let q=U.currentTarget.value,z=U.currentTarget.form;if(z&&z===I.current&&!U.defaultPrevented){let W=U.currentTarget,X=P.current;B.start(0,()=>{P.current===X&&R.commit(W.value)})}else R.commit(q)}}},g,U=>R.getValidationProps(O,U)],stateAttributesMapping:un})})});var Sf,cO,dO,pO=p(()=>{"use strict";"use client";Sf=l(H(),1);mo();fx();dd();cO=l(E(),1),dO=function(t){let{children:n}=t,{validityData:o,invalid:r}=Ot(!1),i=Sf.useMemo(()=>lc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ai(s),d=Sf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,cO.jsx)(Sf.Fragment,{children:n(d)})}});var Ix,Dk,uO,fO=p(()=>{"use strict";"use client";Ix=l(H(),1);mo();rr();Ke();ux();Ok();Dk=l(E(),1),uO=Ix.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Ot(!1),u=c||s,f={...d,disabled:u},m=Ix.useMemo(()=>({disabled:u}),[u]),g=we("div",t,{ref:n,state:f,props:a,stateAttributesMapping:un});return(0,Dk.jsx)(Cx,{children:(0,Dk.jsx)(lk.Provider,{value:m,children:g})})})});var Jt={};Wt(Jt,{Control:()=>aO,Description:()=>iO,Error:()=>nO,Item:()=>uO,Label:()=>eO,Root:()=>J7,Validity:()=>dO});var mO=p(()=>{"use strict";Q7();tO();oO();sO();lO();pO();fO()});var gO=p(()=>{"use strict"});var hO=p(()=>{"use strict"});var vTe,STe,bO=p(()=>{"use strict";an();vTe=We.startingStyle,STe=We.endingStyle});var xO=p(()=>{"use strict"});var yO=p(()=>{"use strict"});var Br=p(()=>{"use strict";mO();gO();hO();bO();xO();$_();yO()});var wO=p(()=>{"use strict"});var vO=p(()=>{"use strict"});var SO=p(()=>{"use strict";wO();vO()});var _O=p(()=>{"use strict"});var kO,RO,_f,CO=p(()=>{"use strict";"use client";kO=l(H(),1);Br();RO=l(E(),1),_f=kO.forwardRef(function(t,n){return(0,RO.jsx)(Jt.Control,{ref:n,...t})})});var EO=p(()=>{"use strict"});var Nx=p(()=>{"use strict";CO();EO()});var Bk,TO=p(()=>{"use strict";Bk="data-composite-item-active"});function PO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:m=Er}=e,[g,h]=pc.useState(0),y=o!=null,b=pc.useRef(null),x=Co(b,d),w=pc.useRef([]),_=pc.useRef(!1),v=pc.useRef(null),S=s??g,R=ne((k,N=!1)=>{if(v.current=w.current[k]??null,(a??h)(k),N){let M=w.current[k];I_(b.current,M,i,n)}}),C=ne(k=>{if(k.size===0)return;if(_.current){let T=w.current,A=T.indexOf(v.current);if(A===-1){let F=T[S];!F||js(T,S,f)?R(Are(T,f)):v.current=F}else A!==S&&R(A);return}_.current=!0;let N=Array.from(k.keys()),M=N.find(T=>T?.hasAttribute(Bk))??null,L=M?k.get(M)?.index??-1:-1;if(L!==-1)R(L);else if(js(N,S,f)){let T=za(N,{disabledIndices:f});Fs(N,T)||R(T)}I_(b.current,M,i,n)});K(()=>{if(f==null||s!=null||!_.current)return;let k=w.current;if(js(k,S,f)){let N=za(k,{disabledIndices:f});Fs(k,N)||R(N)}},[f,s,S,w,R]);let I=ne((k,N,M)=>r?r(k,N,M,w):M),P=ne(k=>{let N=k.key===zb||k.key===Ub;if(!Ad.has(k.key)||!c&&N||Ore(k,m)||!b.current)return;let L=i==="rtl",T=L?Fb:jb,A=L?jb:Fb,F=n==="vertical"?Hb:T,D=n==="vertical"?Vb:A,V=ht(k.nativeEvent);if(V!=null&&P_(V)&&!Sx(V)){let W=V.selectionStart,X=V.selectionEnd,ee=V.value;if(W==null||k.shiftKey||W!==X||k.key!==D&&W<ee.length||k.key!==F&&W>0)return}let B=S,$=Xl(w,f),U=yd(w,f);o!=null&&(B=o({disabledIndices:f,elementsRef:w,event:k,highlightedIndex:S,loopFocus:t,maxIndex:U,minIndex:$,onLoop:I,orientation:n,rtl:L}));let q=n!=="vertical"&&k.key===T||n!=="horizontal"&&k.key===Hb,z=n!=="vertical"&&k.key===A||n!=="horizontal"&&k.key===Vb;c&&(k.key===zb?B=$:k.key===Ub&&(B=U)),B===S&&(q||z)&&(t&&B===U&&q?(B=$,r&&(B=r(k,S,B,w))):t&&B===$&&z?(B=U,r&&(B=r(k,S,B,w))):B=za(w.current,{startingIndex:B,decrement:z,disabledIndices:f})),B!==S&&!Fs(w.current,B)&&(u&&k.stopPropagation(),(y||N||q||z)&&k.preventDefault(),R(B,!0),queueMicrotask(()=>{w.current[B]?.focus()}))});return{props:{ref:x,onFocus(k){let N=b.current,M=ht(k.nativeEvent);!N||M==null||!P_(M)||M.setSelectionRange(0,M.value.length)},onKeyDown:P},highlightedIndex:S,onHighlightedIndexChange:R,elementsRef:w,onMapChange:C,relayKeyboardEvent:P}}function Are(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||js(e,o,t))){if(r.hasAttribute(Bk))return o;n===-1&&(n=o)}}return Math.max(n,0)}function Ore(e,t){for(let n of AA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var pc,IO=p(()=>{"use strict";"use client";pc=l(H(),1);yk();ut();Hl();Fe();$t();cf();TO();Us()});function MO(e){let{render:t,className:n,style:o,refs:r=Er,props:i=Er,state:s=et,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:u,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:y,stopEventPropagation:b=!0,rootRef:x,disabledIndices:w,modifierKeys:_,highlightItemOnHover:v=!1,tag:S="div",...R}=e,C=qi(),{props:I,highlightedIndex:P,onHighlightedIndexChange:O,elementsRef:k,onMapChange:N,relayKeyboardEvent:M}=PO({grid:f,loopFocus:m,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:w,modifierKeys:_}),L=we(S,e,{state:s,ref:r,props:[I,...i,R],stateAttributesMapping:a}),T=NO.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:O,highlightItemOnHover:v,relayKeyboardEvent:M}),[P,O,v,M]);return(0,Vk.jsx)(tS.Provider,{value:T,children:(0,Vk.jsx)(xh,{elementsRef:k,onMapChange:A=>{y?.(A),N(A)},children:L})})}var NO,Vk,AO=p(()=>{"use strict";"use client";NO=l(H(),1);$t();J0();IO();nS();Ke();Dd();Vk=l(E(),1)});var OO=p(()=>{"use strict"});var LO=p(()=>{"use strict";OO()});var DO=p(()=>{"use strict"});var BO=p(()=>{"use strict";DO()});var VO=p(()=>{"use strict"});var HO=p(()=>{"use strict"});var XTe,ZTe,JTe,QTe,FO=p(()=>{"use strict";Ce();XTe=j.open,ZTe=j.closed,JTe=j.startingStyle,QTe=j.endingStyle});var jO=p(()=>{"use strict"});var tPe,nPe,zO=p(()=>{"use strict";Ce();tPe=Ge.popupOpen,nPe=Ge.pressed});var rPe,iPe,sPe,aPe,lPe,UO=p(()=>{"use strict";Ce();rPe=j.open,iPe=j.closed,sPe=j.anchorHidden,aPe=j.side,lPe=j.align});var dPe,pPe,uPe,fPe,WO=p(()=>{"use strict";Ce();dPe=j.open,pPe=j.closed,uPe=j.startingStyle,fPe=j.endingStyle});var gPe,hPe,bPe,xPe,yPe,wPe,vPe,$O=p(()=>{"use strict";Ce();gPe=j.open,hPe=j.closed,bPe=j.startingStyle,xPe=j.endingStyle,yPe=j.anchorHidden,wPe=j.side,vPe=j.align});var _Pe,kPe,RPe,CPe,GO=p(()=>{"use strict";Ce();_Pe=j.open,kPe=j.closed,RPe=j.side,CPe=j.align});var qO=p(()=>{"use strict"});var TPe,YO=p(()=>{"use strict";Ce();TPe=Ge.popupOpen});var KO=p(()=>{"use strict";jO();FO();zO();VO();UO();WO();HO();$O();GO();qO();YO()});var XO=p(()=>{"use strict"});var ZO=p(()=>{"use strict"});var JO=p(()=>{"use strict"});var QO=p(()=>{"use strict"});var eL=p(()=>{"use strict"});var tL=p(()=>{"use strict"});var nL=p(()=>{"use strict"});var oL=p(()=>{"use strict"});var rL=p(()=>{"use strict";XO();ZO();JO();QO();eL();tL();nL();oL()});var iL=p(()=>{"use strict"});var sL=p(()=>{"use strict"});var aL=p(()=>{"use strict"});var lL=p(()=>{"use strict";iL();sL();aL();Ka()});var cL=p(()=>{"use strict"});var APe,OPe,dL=p(()=>{"use strict";Ce();APe=Ge.popupOpen,OPe=Ge.pressed});var pL=p(()=>{"use strict"});var DPe,BPe,VPe,HPe,FPe,uL=p(()=>{"use strict";Ce();DPe=j.open,BPe=j.closed,VPe=j.anchorHidden,HPe=j.side,FPe=j.align});var fL=p(()=>{"use strict"});var zPe,UPe,WPe,$Pe,GPe,qPe,mL=p(()=>{"use strict";Ce();zPe=j.open,UPe=j.closed,WPe=j.startingStyle,$Pe=j.endingStyle,GPe=j.side,qPe=j.align});var KPe,XPe,ZPe,JPe,gL=p(()=>{"use strict";Ce();KPe=j.open,XPe=j.closed,ZPe=j.side,JPe=j.align});var eIe,tIe,nIe,oIe,hL=p(()=>{"use strict";Ce();eIe=j.open,tIe=j.closed,nIe=j.startingStyle,oIe=j.endingStyle});var bL=p(()=>{"use strict"});var xL=p(()=>{"use strict"});var yL=p(()=>{"use strict";cL();dL();pL();uL();fL();mL();gL();hL();bL();xL()});var Mx,wL,vL,SL,_L=p(()=>{"use strict";"use client";Mx=l(H(),1),wL=l(Rr(),1);Qh();vL=l(E(),1),SL=Mx.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:u}=Jh({container:r,ref:n,componentProps:t,elementProps:d});return!u&&!c?null:(0,vL.jsxs)(Mx.Fragment,{children:[u,c&&wL.createPortal(o,c)]})})});var kL=p(()=>{"use strict"});var lIe,RL=p(()=>{"use strict";Ce();lIe=Ge.popupOpen});var CL=p(()=>{"use strict"});var dIe,pIe,uIe,fIe,mIe,EL=p(()=>{"use strict";Ce();dIe=j.open,pIe=j.closed,uIe=j.anchorHidden,fIe=j.side,mIe=j.align});var hIe,bIe,xIe,yIe,wIe,vIe,TL=p(()=>{"use strict";Ce();hIe=j.open,bIe=j.closed,xIe=j.startingStyle,yIe=j.endingStyle,wIe=j.side,vIe=j.align});var _Ie,kIe,RIe,CIe,PL=p(()=>{"use strict";Ce();_Ie=j.open,kIe=j.closed,RIe=j.side,CIe=j.align});var TIe,PIe,IIe,NIe,IL=p(()=>{"use strict";Ce();TIe=j.open,PIe=j.closed,IIe=j.startingStyle,NIe=j.endingStyle});var NL=p(()=>{"use strict"});var ML=p(()=>{"use strict"});var AL=p(()=>{"use strict";kL();RL();CL();EL();TL();PL();IL();NL();ML()});var OL=p(()=>{"use strict"});var LL=p(()=>{"use strict"});var DL=p(()=>{"use strict"});var BL=p(()=>{"use strict"});var VL=p(()=>{"use strict"});var HL=p(()=>{"use strict"});var FL=p(()=>{"use strict";LL();OL();DL();BL();VL();HL()});var jL=p(()=>{"use strict"});var Hk,zL,UL=p(()=>{"use strict";"use client";Hk=l(H(),1),zL=Hk.createContext(void 0)});var WL=p(()=>{"use strict"});var DIe,BIe,$L=p(()=>{"use strict";an();DIe=We.startingStyle,BIe=We.endingStyle});var GL=p(()=>{"use strict";WL();jL();$L()});var di,Fk,Aie,jk,qL=p(()=>{"use strict";"use client";di=l(H(),1);hh();Fe();Hl();ut();Po();Us();cf();AO();mo();hf();rr();uk();Ak();$s();Lr();Ld();UL();Fk=l(E(),1),Aie=[T_],jk=di.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:u,form:f,name:m,inputRef:g,id:h,style:y,...b}=t,{setTouched:x,setFocused:w,validationMode:_,name:v,disabled:S,state:R,validation:C,setDirty:I,setFilled:P,validityData:O}=Ot(),{labelId:k}=Zt(),{clearErrors:N,elementRef:M}=Jn(),L=Rx(!0),T=S||i,A=v??m,F=Mt(h),[D,V]=zl({controlled:c,default:u,name:"RadioGroup",state:"value"}),[B,$]=di.useState(!1),U=ne((de,Y)=>{d?.(de,Y),!Y.isCanceled&&V(de)}),q=C.getInputControl,z=di.useMemo(()=>({get current(){return q()}}),[q]),W=di.useRef(null),X=di.useRef(null),ee=Co(W,g),he=di.useRef(ee),te=ne(de=>{W.current===de&&he.current===ee||(he.current=ee,ee?.(de))});K(()=>{te(W.current)},[ee,te]);let ye=ne(de=>{if(de){if(!de.disabled){X.current||(X.current=de);let Y=W.current;(de.checked||Y==null||Y.disabled)&&te(de)}return()=>{X.current===de&&(X.current=null),W.current===de&&te(null)}}}),ke=ne(()=>{let de=M.current;if(!de)return D??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&pk(Y,de))return D??null;return null});qa(z,F,D??null,ke,!T,m),Gi(D,()=>{N(A),I(D!==O.initialValue),P(D!=null),C.change(D);let de=X.current;D==null&&de&&!de.disabled&&te(de)});let le=k??L?.legendId,Se={...R,disabled:T??!1,required:a??!1,readOnly:s??!1},ie=di.useMemo(()=>({checkedValue:D,disabled:T,form:f,validation:C,name:A,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:U,setTouched:$,touched:B}),[D,T,f,C,A,s,ye,a,U,$,B]),pe={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":T||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(de){_e(de.currentTarget,de.relatedTarget)||($(!1),x(!0),w(!1),_==="onBlur"&&C.commit(D))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&$(!0)}};return(0,Fk.jsx)(zL.Provider,{value:ie,children:(0,Fk.jsx)(MO,{render:o,className:r,style:y,state:Se,props:[pe,b,de=>C.getValidationProps(T??!1,de)],refs:[n],stateAttributesMapping:un,enableHomeAndEndKeys:!1,modifierKeys:Aie})})})});var YL=p(()=>{"use strict"});var zk=p(()=>{"use strict";qL();YL()});var KL,Ax,kf,Uk=p(()=>{"use strict";KL=l(E(),1),Ax="base-ui-disable-scrollbar",kf={className:Ax,getElement(e){return(0,KL.jsx)("style",{nonce:e,href:Ax,precedence:"base-ui:low",children:`.${Ax}{scrollbar-width:none}.${Ax}::-webkit-scrollbar{display:none}`})}}});var XL=p(()=>{"use strict"});var ZL=p(()=>{"use strict"});var JL=p(()=>{"use strict"});function zd(e,t){return Math.max(0,e-t)}function Ud(e,t){if(t<=0)return 0;let n=cc(e,0,t),o=n,r=t-n,i=o<=sr,s=r<=sr;return i&&s?o<=r?0:t:i?0:s?t:n}var sr,Ox=p(()=>{"use strict";Mk();sr=1});var QL=p(()=>{"use strict"});var e9=p(()=>{"use strict"});var t9=p(()=>{"use strict"});var n9=p(()=>{"use strict"});var o9=p(()=>{"use strict"});var r9=p(()=>{"use strict"});var i9=p(()=>{"use strict";t9();ZL();XL();QL();n9();e9();JL();o9();r9()});function Lt(){let e=Wd.useContext(Wk);if(e===void 0)throw new Error(rt(60));return e}function Lx(){let e=Wd.useContext($k);if(e===void 0)throw new Error(rt(61));return e}var Wd,Wk,$k,go=p(()=>{"use strict";"use client";hn();Wd=l(H(),1),Wk=Wd.createContext(void 0),$k=Wd.createContext(void 0)});var s9,a9=p(()=>{"use strict";gf();Zb();s9={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:Ga(t,o)!==""},hasNullItemLabel:(e,t)=>t?_6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Ws(t,r,n)):Ws(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function l9(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:u,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:y,inputRef:b,onOpenChangeComplete:x,items:w,multiple:_=!1,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R=j_,highlightItemOnHover:C=!0,children:I}=e,{clearErrors:P}=Jn(),{setDirty:O,setTouched:k,setFocused:N,validityData:M,setFilled:L,name:T,disabled:A,validation:F,validationMode:D}=Ot(),V=Ya({id:t}),B=A||f,$=T??d,[U,q]=zl({controlled:n,default:_?o??Er:o,name:"Select",state:"value"}),[z,W]=zl({controlled:i,default:s,name:"Select",state:"open"}),X=Ft.useRef([]),ee=Ft.useRef([]),he=Ft.useRef(null),te=Ft.useRef(null),ye=Ft.useRef(0),ke=Ft.useRef(null),le=Ft.useRef([]),Se=Ft.useRef(!1),ie=Ft.useRef(null),pe=Ft.useRef(null),de=Ft.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Ft.useRef(!1),fe=Ft.useRef(U),{openMethod:Z,triggerProps:ve}=ZA(z),Q=gt(()=>new Ar({id:V,labelId:void 0,modal:h,multiple:_,disabled:B,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R,value:U,open:z,mounted:z,transitionStatus:void 0,items:w,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:et,triggerProps:et,itemRoot:{props:et,multiple:_,disabled:B,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Qe,setOpen:Qe,handleScrollArrowVisibility:Qe,onOpenChangeComplete:Qe,listRef:X,popupRef:he,scrollHandlerRef:te,scrollArrowsMountedCountRef:ye,valueRef:ke,valuesRef:le,labelsRef:ee,typingRef:Se,selectionRef:de,firstItemTextRef:ie,selectedItemTextRef:pe,alignItemWithTriggerActiveRef:Y,initialValueRef:fe},s9)).current,[ue,Ae]=Ft.useState(!1),{mounted:$e,transitionStatus:G,forceUnmount:re}=tb({open:z,ref:he,preventUnmountOnClose:ue,setPreventUnmountOnClose:Ae,onUnmount(){Q.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=Q.useState("activeIndex"),oe=Q.useState("selectedIndex"),ge=Q.useState("triggerElement"),st=Q.useState("positionerElement"),at=hx(Z),ze=Z??at,Nt=Ft.useMemo(()=>_?"":Ga(U,S),[_,U,S]),Cn=Ft.useMemo(()=>_&&Array.isArray(U)?U.map(Ue=>Ga(Ue,S)):Ga(U,S),[_,U,S]),qo=St(ge),$n=ne(()=>Cn);qa(qo,V,U,$n,!B,d);let Vn=_?Array.isArray(U)&&U.length>0:U!=null&&Nt!=="";K(()=>{L(Vn)},[Vn,L]),K(function(){let pt=z_(le.current,U,R,_);pt===null&&(pe.current=null),!z&&Q.set("selectedIndex",pt)},[_,z,U,R,Q]),Gi(U,()=>{P($),O(h6(U,M.initialValue,R)),F.change(U)});let mt=ne((Ue,pt)=>{let gn=pt,Ko=WS(gn);a?.(Ue,gn),!pt.isCanceled&&(Ue||Ae(Ko()),W(Ue),!Ue&&(pt.reason===xe.focusOut||pt.reason===xe.outsidePress)&&(k(!0),N(!1),D==="onBlur"&&F.commit(U)))});Ft.useImperativeHandle(y,()=>({unmount:re,close:()=>{Q.state.open&&mt(!1,Re(xe.imperativeAction))}}),[re,mt,Q]);let Gn=ne((Ue,pt)=>{r?.(Ue,pt),!pt.isCanceled&&q(Ue)}),ko=ne(Ue=>{let pt=zd(Ue.scrollHeight,Ue.clientHeight),gn=Ud(Ue.scrollTop,pt),Ko=gn>0,Xo=gn<pt;Q.set("scrollUpArrowVisible",Ko),Q.set("scrollDownArrowVisible",Xo)}),Kt=n_({open:z,onOpenChange:mt,elements:{reference:ge,floating:st}}),Ro=ef(Kt,{enabled:!B,event:"mousedown"}),_r=nc(Kt),ao=d_(Kt,{enabled:!B,listRef:X,activeIndex:se,selectedIndex:oe,disabledIndices:Er,onNavigate(Ue){Ue===null&&!z||Q.set("activeIndex",Ue)},focusItemOnHover:C}),Ns=p_(Kt,{enabled:!B&&(z||!m&&!_),listRef:ee,activeIndex:se,selectedIndex:oe,disabledIndices:Ue=>Sx(X.current[Ue]),onMatch(Ue){z?Q.set("activeIndex",Ue):Gn(le.current[Ue],Re(xe.none))},onTyping(Ue){Se.current=Ue}}),Je=Ft.useMemo(()=>Rt(Ns.reference,ao.reference,_r.reference,Ro.reference,ve),[Ro.reference,Ns.reference,ao.reference,_r.reference,ve]),sn=Ft.useMemo(()=>Rt(kd,Ns.floating,ao.floating,_r.floating),[Ns.floating,ao.floating,_r.floating]),Xt=ao.item??et,Yt=Ft.useMemo(()=>({props:Xt,multiple:_,disabled:B,readOnly:m,isItemEqualToValue:R}),[Xt,_,B,m,R]);Q.useContextCallback("setValue",Gn),Q.useContextCallback("setOpen",mt),Q.useContextCallback("handleScrollArrowVisibility",ko),Q.useContextCallback("onOpenChangeComplete",x),u6(()=>{Q.update({popupProps:sn,triggerProps:Je,itemRoot:Yt})}),Q.useSyncedValues({id:V,modal:h,multiple:_,disabled:B,readOnly:m,required:g,highlightItemOnHover:C,value:U,open:z,mounted:$e,transitionStatus:G,popupProps:sn,triggerProps:Je,itemRoot:Yt,items:w,itemToStringLabel:v,itemToStringValue:S,isItemEqualToValue:R,openMethod:ze});let Yo=Co(b,F.inputRef),En=_?void 0:$,Ms=Ft.useMemo(()=>!_||!Array.isArray(U)||!$?null:U.map(Ue=>{let pt=Ga(Ue,S);return(0,$d.jsx)("input",{type:"hidden",form:c,name:$,value:pt,disabled:B},pt)}),[_,U,c,$,S,B]);return(0,$d.jsxs)(Wk.Provider,{value:Q,children:[(0,$d.jsx)($k.Provider,{value:Kt,children:I}),(0,$d.jsx)("input",{...F.getValidationProps(B,{onFocus(){Q.state.triggerElement?.focus({focusVisible:!0})},onChange(Ue){if(Ue.nativeEvent.defaultPrevented||B||m)return;let pt=Ue.currentTarget.value,gn=Re(xe.none,Ue.nativeEvent);function Ko(){if(_)return;let Xo=pt.toLowerCase(),oi=le.current.findIndex(Ta=>Ga(Ta,S).toLowerCase()===Xo||U_(Ta,v).toLowerCase()===Xo);oi===-1&&(oi=le.current.findIndex((Ta,od)=>{let rd=ee.current[od];return rd!=null&&rd.toLowerCase()===Xo}));let Zo=le.current[oi];Zo!=null&&Gn(Zo,gn)}Q.set("forceMount",!0),queueMicrotask(Ko)}}),id:V&&En==null?`${V}-hidden-input`:void 0,form:c,name:En,autoComplete:u,value:Nt,disabled:B,required:g&&!(_&&Vn),readOnly:m,ref:Yo,style:$?Vh:bd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Ms]})}var Ft,$d,c9=p(()=>{"use strict";"use client";Ft=l(H(),1);Hh();Hl();qn();f6();gk();yk();hh();Fe();ut();Va();Ed();$t();or();go();mo();hf();bf();jS();a9();Bt();Vt();$S();$s();Zb();gf();Ld();D_();Ox();Or();Aa();pd();$d=l(E(),1)});var d9,p9,u9=p(()=>{"use strict";"use client";d9=l(H(),1);Ke();mo();rr();fk();Z_();go();p9=d9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Ot(),c=Lt(),u=c.useState("triggerElement"),f=c.useState("id"),m=M6(f),g=mx({id:m,fallbackControlId:u?.id??f,setLabelId(h){let y=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",y)}});return we("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:un})})});var eNe,tNe,f9,Gk=p(()=>{"use strict";Ce();eNe=Ge.popupOpen,tNe=Ge.pressed,f9="data-popup-side"});var Gd,Wie,$ie,g9,h9=p(()=>{"use strict";"use client";Gd=l(H(),1);yn();Yn();Va();go();mo();nx();Lr();Ce();rr();Ke();N6();Us();Aa();Lu();Bt();Vt();bf();Z_();Gk();Wie=400,$ie={...rN,...un,popupSide:e=>e?{[f9]:e}:null,value:()=>null},g9=Gd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:u,validationMode:f,validation:m,state:g,disabled:h}=Ot(),{labelId:y}=Zt(),b=Lt(),x=b.useState("readOnly"),w=b.useState("required"),_=b.useState("disabled"),v=h||_||s,S=b.useState("open"),R=b.useState("mounted"),C=b.useState("value"),I=b.useState("triggerProps"),P=b.useState("positionerElement"),O=b.useState("listElement"),k=b.useState("popupSide"),N=b.useState("id"),M=b.useState("labelId"),L=b.useState("hasSelectedValue"),T=R&&P?k:null,A=i??N,F=A6(y,M);Ya({id:i});let D=St(P),V=Gd.useRef(null),B=Bd(v,V),{getButtonProps:$,buttonRef:U}=er({disabled:v,native:a}),q=b.useStateSetter("triggerElement"),z=Ct(),W=Ct(),X=Ct();Gd.useEffect(()=>{if(S)return X.start(Wie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{X.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[S,b,W,X]);let ee=Rt(I,{id:A,role:"combobox","aria-expanded":S,"aria-haspopup":"listbox","aria-controls":S?O?.id??Yl(P)?.id:void 0,"aria-labelledby":F,"aria-readonly":x||void 0,"aria-required":w||void 0,tabIndex:v?-1:0,onFocus(ye){B(!0),S&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,Re(xe.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){_e(P,ye.relatedTarget)||(u(!0),B(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ye){if(S)return;let ke=Le(ye.currentTarget);function le(Se){if(!V.current)return;let ie=Se.target;_e(V.current,ie)||_e(D.current,ie)||I6(Se,V.current)||b.context.setOpen(!1,Re(xe.cancelOpen,Se))}W.start(0,()=>{ke.addEventListener("mouseup",le,{once:!0})})}},c,$),he=m.getValidationProps(v,ee);he.role="combobox";let te={...g,open:S,disabled:v,value:C,readOnly:x,popupSide:T,placeholder:!L};return we("button",t,{ref:[n,V,U,q],state:te,stateAttributesMapping:$ie,props:he})})});var b9,Gie,x9,y9=p(()=>{"use strict";"use client";b9=l(H(),1);Ke();go();Zb();Gie={value:()=>null},x9=b9.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Lt(),u=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,y=c.useState("hasNullItemLabel",h),b={value:u,placeholder:!g},x=null;return typeof i=="function"?x=i(u):i!=null?x=i:h&&!y?x=s:Array.isArray(u)?x=k6(u,f,m):x=W_(u,f,m),we("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:Gie})})});var w9,v9,S9=p(()=>{"use strict";"use client";w9=l(H(),1);Ke();go();Ce();v9=w9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Lt().useState("open")};return we("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:gd})})});var _9,k9,R9,C9=p(()=>{"use strict";"use client";_9=l(H(),1);or();go();k9=l(E(),1),R9=_9.forwardRef(function(t,n){let o=Lt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,k9.jsx)(Xu,{ref:n,...t}):null})});var E9,qie,T9,P9=p(()=>{"use strict";"use client";E9=l(H(),1);go();Ce();an();Ke();qie={...ai,...To},T9=E9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("open"),c=a.useState("mounted"),u=a.useState("transitionStatus");return we("div",t,{state:{open:d,transitionStatus:u},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:qie})})});function Ja(){let e=Dx.useContext(qk);if(!e)throw new Error(rt(59));return e}var Dx,qk,qd=p(()=>{"use strict";"use client";hn();Dx=l(H(),1),qk=Dx.createContext(void 0)});function Yd(e,t){e&&Object.assign(e.style,t)}var Bx,Vx=p(()=>{"use strict";Bx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Vr,Rf,Yie,I9,N9=p(()=>{"use strict";"use client";Vr=l(H(),1);qb();Fe();ut();go();J0();ek();qd();O_();Ql();Vx();Bt();Vt();gf();tk();Q6();Rf=l(E(),1),Yie={position:"fixed"},I9=Vr.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:y,alignItemWithTrigger:b=!0,collisionAvoidance:x=ON,style:w,..._}=t,v=Lt(),S=Lx(),R=v.useState("open"),C=v.useState("mounted"),I=v.useState("modal"),P=v.useState("value"),O=v.useState("openMethod"),k=v.useState("positionerElement"),N=v.useState("triggerElement"),M=v.useState("isItemEqualToValue"),L=v.useState("transitionStatus"),T=Vr.useRef(null),A=Vr.useRef(null),[F,D]=Vr.useState(b),V=C&&F&&O!=="touch";!C&&F!==b&&D(b),Vr.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>V),J6((V||I)&&R,O==="touch",k,N);let B=sx({anchor:o,floatingRootContext:S,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:y??V,collisionAvoidance:x,keepMounted:!0}),$=V?"none":B.side,U=V?Yie:B.positionerStyles,q={open:R,side:$,align:B.align,anchorHidden:B.anchorHidden};K(()=>{v.set("popupSide",B.side)},[v,B.side]);let z=v.useStateSetter("positionerElement"),W=lx(t,q,{styles:U,transitionStatus:L,props:_,refs:[n,z],hidden:!C,inert:!R}),X=Vr.useRef(0),ee=ne(te=>{if(v.context.valuesRef.current.length===0)return;let ye=X.current;X.current=te.size;let ke=Re(xe.none);if(ye!==0&&!v.state.multiple&&P!==null&&mf(v.context.valuesRef.current,P,M)===-1){let Se=v.context.initialValueRef.current,pe=Se!=null&&mf(v.context.valuesRef.current,Se,M)!==-1?Se:null;v.context.setValue(pe,ke),pe===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(P)){let le=P.filter(Se=>mf(v.context.valuesRef.current,Se,M)!==-1);le.length!==P.length&&(v.context.setValue(le,ke),le.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(R&&V){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};Yd(k,le),Yd(v.context.popupRef.current,le)}}),he=Vr.useMemo(()=>({...B,side:$,alignItemWithTriggerActive:V,setControlledAlignItemWithTrigger:D,scrollUpArrowRef:T,scrollDownArrowRef:A}),[B,$,V,D]);return(0,Rf.jsx)(xh,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:ee,children:(0,Rf.jsxs)(qk.Provider,{value:he,children:[C&&I&&(0,Rf.jsx)(Yb,{inert:Od(!R),cutout:N}),W]})})})});var Yk,Kk=p(()=>{"use strict";Yk="--transform-origin"});function A9(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Hx(e){return zd(e.scrollHeight,e.clientHeight)}function O9(e){return sf.getScale(e)}function Cf(e,t,n){return e/n[t]}function Fx(e,t){return Vs({x:Cf(e.x,"x",t),y:Cf(e.y,"y",t),width:Cf(e.width,"x",t),height:Cf(e.height,"y",t)})}function Xie(e){let{style:t}=e,n={};for(let[o,r]of L9)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of L9){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Hr,jx,Kie,D9,L9,B9=p(()=>{"use strict";"use client";Hr=l(H(),1);Hs();Vi();Pr();ut();yn();Fe();Mi();Mk();or();go();Ce();qd();Uk();an();La();Ke();Vx();Bt();Vt();$8();cf();ax();Ox();A7();Dd();Kk();jx=l(E(),1),Kie={...ai,...To},D9=Hr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Lt(),c=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=Lx(),{side:g,align:h,alignItemWithTriggerActive:y,isPositioned:b,setControlledAlignItemWithTrigger:x}=Ja(),w=W8(!0)!=null,_=qi(),{nonce:v,disableStyleElements:S}=M7(),R=d.useState("id"),C=d.useState("open"),I=d.useState("openMethod"),P=d.useState("mounted"),O=d.useState("popupProps"),k=d.useState("transitionStatus"),N=d.useState("triggerElement"),M=d.useState("positionerElement"),L=d.useState("listElement"),T=Hr.useRef(!1),A=Hr.useRef(!1),F=Hr.useRef({}),D=co(),V=ne(q=>{if(!M||!d.context.popupRef.current||!A.current)return;let z=M.style.top==="0px",W=M.style.bottom==="0px";if(T.current||!y||!z&&!W){d.context.handleScrollArrowVisibility(q);return}let X=O9(M),ee=Cf(M.getBoundingClientRect().height,"y",X),he=Le(M),te=tt(M),ye=te.getComputedStyle(M),ke=parseFloat(ye.marginTop),le=parseFloat(ye.marginBottom),Se=A9(te.getComputedStyle(d.context.popupRef.current)),ie=Math.min(he.documentElement.clientHeight-ke-le,Se),pe=q.scrollTop,de=Hx(q),Y=null,fe=ue=>{M.style.height=`${ue}px`},Z=z?de-pe:pe,ve=Math.min(ee+Z,ie);if(Z<=sr){let ue=cc(Z,0,ie-ee);ue>0&&fe(ee+ue),q.scrollTop=z?de:0,ie-(ee+ue)<=sr&&(T.current=!0),d.context.handleScrollArrowVisibility(q);return}if(ie-ve>sr)Y=z?1/0:0;else if(W&&pe<de){let ue=ee+Z-ie;Y=pe-(Z-ue)}let Q=Math.ceil(ve);if(Q!==0&&fe(Q),Y!=null){let ue=cc(Y,0,Hx(q));Math.abs(q.scrollTop-ue)>sr&&(q.scrollTop=ue)}Q>=ie-sr&&(T.current=!0),d.context.handleScrollArrowVisibility(q)});Hr.useImperativeHandle(d.context.scrollHandlerRef,()=>V,[V]),Eo({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let B={open:C,transitionStatus:k,side:g,align:h};K(()=>{!M||!d.context.popupRef.current||Object.keys(F.current).length||(F.current={top:M.style.top||"0",left:M.style.left||"0",right:M.style.right,height:M.style.height,bottom:M.style.bottom,minHeight:M.style.minHeight,maxHeight:M.style.maxHeight,marginTop:M.style.marginTop,marginBottom:M.style.marginBottom})},[d,M]),K(()=>{C||y||(A.current=!1,T.current=!1,Yd(M,F.current))},[C,y,M]),K(()=>{let q=d.context.popupRef.current;if(!C||!N||!M||!q||y&&!b||d.state.transitionStatus==="ending")return;if(A.current=!0,q.style.removeProperty(Yk),!y){D.request(()=>d.context.handleScrollArrowVisibility(L||q));return}let z=Xie(q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let X=d.context.valueRef.current,ee=tt(M),he=ee.getComputedStyle(M),te=ee.getComputedStyle(q),ye=Le(N),ke=O9(N),le=Fx(N.getBoundingClientRect(),ke),Se=Fx(M.getBoundingClientRect(),ke),ie=le.height,pe=L||q,de=pe.scrollHeight,Y=parseFloat(te.borderBottomWidth),fe=parseFloat(he.marginTop)||10,Z=parseFloat(he.marginBottom)||10,ve=parseFloat(he.minHeight)||100,Q=A9(te),ue=5,Ae=5,$e=20,G=ye.documentElement.clientHeight-fe-Z,re=ye.documentElement.clientWidth,se=G-le.bottom+ie,oe,ge=_==="rtl"?le.right-Se.width:le.left,st=0;if(W&&X){let Kt=Fx(X.getBoundingClientRect(),ke);oe=Fx(W.getBoundingClientRect(),ke),ge=Se.left+(_==="rtl"?Kt.right-oe.right:Kt.left-oe.left);let Ro=Kt.top-le.top+Kt.height/2;st=oe.top-Se.top+oe.height/2-Ro}let at=se+st+Z+Y,ze=Math.min(G,at),Nt=G-fe-Z,Cn=at-ze,qo=re-Ae;M.style.left=`${cc(ge,ue,qo-Se.width)}px`,M.style.height=`${ze}px`,M.style.maxHeight="none",M.style.marginTop=`${fe}px`,M.style.marginBottom=`${Z}px`,q.style.height="100%";let $n=Hx(pe),Vn=Cn>=$n-sr;Vn&&(ze=Math.min(G,Se.height)-(Cn-$n));let mt=le.top<$e||le.bottom>G-$e||Math.ceil(ze)+sr<Math.min(de,ve),Gn=(ee.visualViewport?.scale??1)!==1&&_t.engine.webkit;if(mt||Gn){Yd(M,F.current),x(!1);return}let ko=Math.max(ve,ze);if(Vn){let Kt=Math.max(0,G-at);M.style.top=Se.height>=Nt?"0":`${Kt}px`,M.style.height=`${ze}px`,pe.scrollTop=Hx(pe)}else M.style.bottom="0",pe.scrollTop=Cn;if(oe){let Kt=Se.top,Ro=Se.height,_r=oe.top+oe.height/2,ao=cc(Ro>0?(_r-Kt)/Ro*100:50,0,100);q.style.setProperty(Yk,`50% ${ao}%`)}(ko===G||ze>=Q)&&(T.current=!0),d.context.handleScrollArrowVisibility(pe),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,M,N,y,x,D,L,f,_,b]),Hr.useEffect(()=>{if(!y||!M||!C)return;let q=tt(M);function z(W){d.context.setOpen(!1,Re(xe.windowResize,W))}return Be(q,"resize",z)},[d,y,M,C]);let $={...L?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(q){w&&Ad.has(q.key)&&q.stopPropagation()},onScroll(q){L||V(q.currentTarget)},...y&&{style:L?{height:"100%"}:Bx},className:!L&&y?kf.className:void 0},U=we("div",t,{ref:[n,d.context.popupRef],state:B,stateAttributesMapping:Kie,props:[O,$,Hd(k),a]});return(0,jx.jsxs)(Hr.Fragment,{children:[!S&&kf.getElement(v),(0,jx.jsx)(Ju,{context:m,modal:!1,disabled:!P,openInteractionType:I,returnFocus:s,restoreFocus:!0,children:U})]})});L9=[["transform","none"],["scale","1"],["translate","0 0"]]});var V9,H9,F9=p(()=>{"use strict";"use client";V9=l(H(),1);go();qd();Ke();Uk();Vx();H9=V9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:u}=Ja(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...u&&{style:Bx},className:f&&m!=="touch"?kf.className:void 0},y=a.useStateSetter("listElement");return we("div",t,{ref:[n,y],props:[h,s]})})});function Ux(){let e=zx.useContext(Xk);if(!e)throw new Error(rt(57));return e}var zx,Xk,Wx=p(()=>{"use strict";"use client";hn();zx=l(H(),1),Xk=zx.createContext(void 0)});var pi,j9,z9,U9=p(()=>{"use strict";"use client";pi=l(H(),1);Fe();go();S4();Ke();Wx();Lu();Bt();Vt();gf();Ir();j9=l(E(),1),z9=pi.memo(pi.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...u}=t,f=pi.useRef(null),m=v4({guess:!0,label:a,textRef:f}),g=Lt(),{props:h,multiple:y,disabled:b,readOnly:x,isItemEqualToValue:w}=g.useState("itemRoot"),_=b||d,v=g.useState("isActive",m.index),S=g.useState("open"),R=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),I=m.index,P=pi.useRef(null);K(()=>{let B=g.context.valuesRef.current;return B[I]=s,()=>{delete B[I]}},[I,s,g]),K(()=>{let B=g.state.value,$=g.state.selectedIndex,U=$,q;y&&Array.isArray(B)?(U=b6(I,s,g.context.valuesRef.current,B,w,$),q=U===I,I===$&&!q&&(g.context.selectedItemTextRef.current=null)):(q=B!==void 0&&Ws(s,B,w),q&&(U=I)),g.set("selectedIndex",U),q&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[I,y,w,g,s]);let O=pi.useRef("mouse"),k=pi.useRef(!1),{getButtonProps:N,buttonRef:M}=er({disabled:_,focusableWhenDisabled:!0,native:c,composite:!0}),L={disabled:_,selected:R,highlighted:v};function T(B){if(b||x)return;let $=g.state.value;if(y){let U=Array.isArray($)?$:[],q=R?x6(U,s,w):[...U,s];g.context.setValue(q,Re(xe.itemPress,B))}else g.context.setValue(s,Re(xe.itemPress,B)),g.context.setOpen(!1,Re(xe.itemPress,B))}function A(){g.context.selectionRef.current.dragY=0}let F={role:"option","aria-selected":R,tabIndex:S&&v?0:-1,onKeyDown(B){g.set("activeIndex",I),B.key===" "&&g.context.typingRef.current&&B.preventDefault()},onClick(B){let $=O.current!=="touch",U=B.nativeEvent.pointerType,q=$&&Hi(B.nativeEvent)&&(U!==void 0||v),z=$&&!q&&!k.current;k.current=!1,!(_||z)&&T(B.nativeEvent)},onPointerEnter(B){O.current=B.pointerType},onPointerMove(B){if(B.pointerType==="mouse"&&B.buttons===1){let $=g.context.selectionRef.current;$.dragY+=B.movementY,$.dragY**2>=64&&($.allowUnselectedMouseUp=!0)}},onPointerDown(B){O.current=B.pointerType,k.current=!0,A()},onMouseUp(){if(A(),_||O.current==="touch"||k.current)return;let B=!g.context.selectionRef.current.allowSelectedMouseUp&&R,$=!g.context.selectionRef.current.allowUnselectedMouseUp&&!R;B||$||(k.current=!0,P.current?.click(),k.current=!1)}},D=we("div",t,{ref:[M,n,m.ref,P],state:L,props:[h,F,u,N]}),V=pi.useMemo(()=>({selected:R,index:I,textRef:f,selectedByFocus:C}),[R,I,f,C]);return(0,j9.jsx)(Xk.Provider,{value:V,children:D})}))});var W9,$9,G9,q9=p(()=>{"use strict";"use client";W9=l(H(),1);Wx();B8();$9=l(E(),1),G9=W9.forwardRef(function(t,n){let{selected:o}=Ux();return t.keepMounted||o?(0,$9.jsx)(D8,{...t,selected:o,ref:n}):null})});var Kd,Y9,K9=p(()=>{"use strict";"use client";Kd=l(H(),1);go();Wx();Ke();Y9=Kd.memo(Kd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Ux(),s=Lt(),{render:a,className:d,style:c,...u}=t,f=Kd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return we("div",t,{ref:[f,n,r],props:u})}))});var X9,Z9,J9=p(()=>{"use strict";"use client";X9=l(H(),1);qd();go();Ce();Ke();Z9=X9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),{side:d,align:c,arrowRef:u,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=Ja(),y={open:a.useState("open"),side:d,align:c,uncentered:m},b=we("div",t,{state:y,ref:[u,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:hd});return g?null:b})});function Zie(e,t,n,o,r,i){if(t){let u=0,f=n+r-sr;for(let h=0;h<e.length;h+=1){let y=e[h];if(y&&y.offsetTop>=f){u=h;break}}let m=Math.max(0,u-1),g=e[m];return m<u&&g?Ud(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+sr;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?Ud(c.offsetTop+c.offsetHeight-o+r,i):i}var Q9,$x,Zk=p(()=>{"use strict";"use client";Q9=l(H(),1);Yn();Fe();go();qd();dd();La();Ke();an();Ox();$x=Q9.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",u=Lt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=Ja(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",y=u.useState(h),b=u.useState("openMethod"),x=y&&b!=="touch",w=Ct(),_=c?g:m,{mounted:v,transitionStatus:S,setMounted:R}=Ai(x);K(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),Eo({open:x,ref:_,onComplete(){x||R(!1)}});let P=we("div",t,{ref:[n,_],state:{direction:s,visible:x,side:f,transitionStatus:S},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(k){if(k.movementX===0&&k.movementY===0||w.isStarted())return;u.set("activeIndex",null);function N(){let M=u.state.listElement??u.context.popupRef.current;if(!M)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(M);let L=zd(M.scrollHeight,M.clientHeight),T=Ud(M.scrollTop,L),A=T===(c?0:L),F=u.context.listRef.current;if(T!==M.scrollTop&&(M.scrollTop=T),A){w.clear();return}if(F.length>0){let D=_.current?.offsetHeight||0;M.scrollTop=Zie(F,c,T,M.clientHeight,D,L)}w.start(40,N)}w.start(40,N)},onMouseLeave(){w.clear()}},d],stateAttributesMapping:To});return v||a?P:null})});var eD,tD,nD,oD=p(()=>{"use strict";"use client";eD=l(H(),1);Zk();tD=l(E(),1),nD=eD.forwardRef(function(t,n){return(0,tD.jsx)($x,{...t,ref:n,direction:"down"})})});var rD,iD,sD,aD=p(()=>{"use strict";"use client";rD=l(H(),1);Zk();iD=l(E(),1),sD=rD.forwardRef(function(t,n){return(0,iD.jsx)($x,{...t,ref:n,direction:"up"})})});function lD(){let e=Gx.useContext(Jk);if(e===void 0)throw new Error(rt(56));return e}var Gx,Jk,Qk=p(()=>{"use strict";"use client";hn();Gx=l(H(),1),Jk=Gx.createContext(void 0)});var Xd,cD,dD,pD=p(()=>{"use strict";"use client";Xd=l(H(),1);Qk();Ke();cD=l(E(),1),dD=Xd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Xd.useState(),c=Xd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),u=we("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,cD.jsx)(Jk.Provider,{value:c,children:u})})});var uD,fD,mD=p(()=>{"use strict";"use client";uD=l(H(),1);Fe();Po();Qk();Ke();fD=uD.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=lD(),c=Mt(s);return K(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),we("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var gD,hD=p(()=>{"use strict";"use client";n8();gD=t8});var it={};Wt(it,{Arrow:()=>Z9,Backdrop:()=>T9,Group:()=>dD,GroupLabel:()=>fD,Icon:()=>v9,Item:()=>z9,ItemIndicator:()=>G9,ItemText:()=>Y9,Label:()=>p9,List:()=>H9,Popup:()=>D9,Portal:()=>R9,Positioner:()=>I9,Root:()=>l9,ScrollDownArrow:()=>nD,ScrollUpArrow:()=>sD,Separator:()=>gD,Trigger:()=>g9,Value:()=>x9});var bD=p(()=>{"use strict";c9();u9();h9();y9();S9();C9();P9();N9();B9();F9();U9();q9();K9();J9();oD();aD();pD();mD();hD()});var xD=p(()=>{"use strict"});var ZAe,yD=p(()=>{"use strict";Ce();ZAe=Ge.popupOpen});var QAe,e6e,t6e,n6e,wD=p(()=>{"use strict";Ce();QAe=j.open,e6e=j.closed,t6e=j.startingStyle,n6e=j.endingStyle});var r6e,i6e,s6e,a6e,l6e,vD=p(()=>{"use strict";Ce();r6e=j.open,i6e=j.closed,s6e=j.anchorHidden,a6e=j.side,l6e=j.align});var d6e,p6e,u6e,f6e,m6e,g6e,SD=p(()=>{"use strict";Ce();d6e=j.open,p6e=j.closed,u6e=j.startingStyle,f6e=j.endingStyle,m6e=j.side,g6e=j.align});var _D=p(()=>{"use strict"});var b6e,x6e,kD=p(()=>{"use strict";an();b6e=We.startingStyle,x6e=We.endingStyle});var w6e,v6e,S6e,_6e,RD=p(()=>{"use strict";Ce();w6e=j.open,v6e=j.closed,S6e=j.side,_6e=j.align});var R6e,C6e,E6e,CD=p(()=>{"use strict";Ce();R6e=j.startingStyle,C6e=j.endingStyle,E6e=j.side});var P6e,I6e,N6e,ED=p(()=>{"use strict";Ce();P6e=j.startingStyle,I6e=j.endingStyle,N6e=j.side});var eo=p(()=>{"use strict";bD();Gk();xD();yD();wD();Kk();vD();SD();_D();kD();RD();CD();ED();Ka()});var TD=p(()=>{"use strict";Ka()});var PD=p(()=>{"use strict"});var ID=p(()=>{"use strict"});var ND=p(()=>{"use strict"});var MD=p(()=>{"use strict"});var AD=p(()=>{"use strict"});var OD=p(()=>{"use strict"});var LD=p(()=>{"use strict"});var DD=p(()=>{"use strict";ID();ND();MD();AD();OD();PD();LD()});function BD(){let e=qx.useContext(eR);if(e===void 0)throw new Error(rt(63));return e}var qx,eR,tR=p(()=>{"use strict";"use client";hn();qx=l(H(),1),eR=qx.createContext(void 0)});var VD,HD,nR=p(()=>{"use strict";VD="data-checked",HD="data-unchecked"});var Yx,oR=p(()=>{"use strict";rr();nR();Yx={...un,checked(e){return e?{[VD]:""}:{[HD]:""}}}});var uc,Ef,jD,zD=p(()=>{"use strict";"use client";uc=l(H(),1);hh();Hl();Fe();Hh();$t();Ke();Po();Lu();tR();oR();oS();mo();nx();hf();$s();Lr();v8();bf();Bt();Vt();Ld();Ef=l(E(),1),jD=uc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:u,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:y=!1,render:b,uncheckedValue:x,value:w,style:_,...v}=t,{clearErrors:S}=Jn(),{state:R,setTouched:C,setDirty:I,validityData:P,setFilled:O,validationMode:k,disabled:N,name:M,validation:L}=Ot(),{labelId:T}=Zt(),A=N||y,F=M??u,D=uc.useRef(null),V=Co(D,c,L.inputRef),B=uc.useRef(null),$=Bd(A,B),U=Mt(),q=Ya({id:d}),z=f?void 0:q,[W,X]=zl({controlled:o,default:!!i,name:"Switch",state:"checked"});qa(B,U,W,void 0,!A,u),K(()=>{O(W)},[W,O]),Gi(W,()=>{S(F),I(W!==P.initialValue),L.change(W)});let{getButtonProps:ee,buttonRef:he}=er({disabled:A,native:f}),te=w8(s,T,D,!f,z,v["aria-label"]),ye={id:f?q:U,role:"switch","aria-checked":W,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":te,onFocus(){$(!0)},onBlur(){let ie=D.current;!ie||A||(C(!0),$(!1),k==="onBlur"&&L.commit(ie.checked))},onClick(ie){if(g||A)return;ie.preventDefault();let pe=D.current;pe&&ud(pe,ie)}},ke={...L.getValidationProps(A),checked:W,disabled:A,form:a,id:z,name:F,required:h,style:F?Vh:bd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:V,onChange(ie){if(ie.nativeEvent.defaultPrevented)return;if(g){ie.preventDefault();return}let pe=ie.currentTarget.checked,de=Re(xe.none,ie.nativeEvent);m?.(pe,de),!de.isCanceled&&X(pe)},onClick(ie){ie.stopPropagation()},onFocus(){B.current?.focus()},...w!==void 0?{value:w}:et},le=uc.useMemo(()=>({...R,checked:W,disabled:A,readOnly:g,required:h}),[R,W,A,g,h]),Se=we("span",t,{state:le,ref:[n,B,he],props:[ye,v,ee,ie=>L.getValidationProps(A,ie)],stateAttributesMapping:Yx});return(0,Ef.jsxs)(eR.Provider,{value:le,children:[Se,!W&&F&&x!==void 0&&(0,Ef.jsx)("input",{type:"hidden",form:a,name:F,value:x,disabled:A}),(0,Ef.jsx)("input",{...ke,suppressHydrationWarning:!0})]})})});var UD,WD,$D=p(()=>{"use strict";"use client";UD=l(H(),1);tR();Ke();oR();WD=UD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=BD();return we("span",t,{state:a,ref:n,stateAttributesMapping:Yx,props:s})})});var Tf={};Wt(Tf,{Root:()=>jD,Thumb:()=>WD});var GD=p(()=>{"use strict";zD();$D()});var qD=p(()=>{"use strict"});var rR=p(()=>{"use strict";GD();nR();qD()});var YD=p(()=>{"use strict"});var KD=p(()=>{"use strict"});var g8e,h8e,XD=p(()=>{"use strict";an();g8e=We.startingStyle,h8e=We.endingStyle});var ZD=p(()=>{"use strict"});var JD=p(()=>{"use strict"});var QD=p(()=>{"use strict"});var e3=p(()=>{"use strict"});var t3=p(()=>{"use strict";ZD();YD();JD();KD();QD();XD();e3()});var n3=p(()=>{"use strict"});var o3=p(()=>{"use strict"});var y8e,w8e,r3=p(()=>{"use strict";an();y8e=We.startingStyle,w8e=We.endingStyle});var i3=p(()=>{"use strict"});var s3=p(()=>{"use strict"});var a3=p(()=>{"use strict"});var l3=p(()=>{"use strict"});var c3=p(()=>{"use strict"});var d3=p(()=>{"use strict"});var p3=p(()=>{"use strict"});var u3=p(()=>{"use strict"});var S8e,_8e,k8e,f3=p(()=>{"use strict";Ce();S8e=j.anchorHidden,_8e=j.side,k8e=j.align});var C8e,E8e,m3=p(()=>{"use strict";Ce();C8e=j.side,E8e=j.align});var g3=p(()=>{"use strict";i3();n3();s3();o3();r3();a3();l3();c3();d3();p3();u3();f3();m3()});var h3=p(()=>{"use strict"});var b3=p(()=>{"use strict";h3()});var x3=p(()=>{"use strict"});var y3=p(()=>{"use strict";x3()});var w3=p(()=>{"use strict"});var v3=p(()=>{"use strict"});var S3=p(()=>{"use strict"});var _3=p(()=>{"use strict"});var k3=p(()=>{"use strict"});var R3=p(()=>{"use strict"});var C3=p(()=>{"use strict"});var E3=p(()=>{"use strict";w3();v3();S3();_3();k3();R3();C3()});function Fr(e){let t=Kx.useContext(iR);if(t===void 0&&!e)throw new Error(rt(72));return t}var Kx,iR,Qa=p(()=>{"use strict";"use client";hn();Kx=l(H(),1),iR=Kx.createContext(void 0)});function I3(){let e=new Ui,t=new Md(Object.freeze(N3(void 0,e)),Object.freeze(M3(e)),P3);return Object.assign(t,{setOpen:Qe,cancelPendingOpen:Qe})}function N3(e,t,n,o=!1){return{...hb(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function M3(e){return{popupRef:T3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var T3,P3,Xx,sR=p(()=>{"use strict";T3=l(H(),1);Ed();$t();Bt();Vt();R_();Or();P3={...bb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Xx=class extends Ar{constructor(t,n,o){let r=new Ui;super(N3(t,r,n,o),M3(r),P3)}setOpen=(t,n)=>{tM(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,Re(xe.triggerPress,t))}}});function $se({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=nc(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=HS(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Zd.useMemo(()=>Rt(i.reference,r.reference),[i.reference,r.reference]);return ab(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??et}),null}var Zd,Pf,A3,O3=p(()=>{"use strict";"use client";Zd=l(H(),1);Cd();$t();Fe();Qa();or();Bt();Or();Aa();sR();Vt();Pf=l(E(),1),A3=of(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:u,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=nb((k,N)=>new Xx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},k,N));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let y=h.useState("open"),b=!n&&y,x=h.useState("activeTriggerId"),w=h.useState("mounted"),_=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),ib(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:S}=sb(b,h),R=h.useState("isInstantPhase"),C=h.useState("instantType"),I=h.useState("lastOpenChangeReason"),P=Zd.useRef(null);K(()=>{y&&n&&h.setOpen(!1,Re(xe.disabled))},[y,n,h]),K(()=>{S==="ending"&&I===xe.none||S!=="ending"&&R?(C!=="delay"&&(P.current=C),h.set("instantType","delay")):P.current!==null&&(h.set("instantType",P.current),P.current=null)},[S,R,I,C,h]),K(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),Zd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,Re(xe.imperativeAction))}),[v,h]);let O=b||w||!n&&s!=="none";return(0,Pf.jsxs)(iR.Provider,{value:h,children:[u&&(0,Pf.jsx)(ob,{handle:u,store:h}),O&&(0,Pf.jsx)($se,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:_}):g]})})});function L3(){return Zx.useContext(aR)}var Zx,aR,lR=p(()=>{"use strict";"use client";Zx=l(H(),1),aR=Zx.createContext(void 0)});function B3(e){let t=ht(e);return je(t)?t:null}var Jx,D3,V3,H3=p(()=>{"use strict";"use client";hn();Jx=l(H(),1);At();Cd();Yn();Va();Qa();Ce();Ke();Or();Po();lR();or();uo();Ir();Bt();Vt();vb();ju();Lh();D3="data-base-ui-tooltip-trigger";V3=db(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:u=!0,closeDelay:f,id:m,...g}=t,h=Fr(!0),b=xb(s)??h;if(!b)throw new Error(rt(82));let x=Mt(m),w=b.useState("isTriggerActive",x),_=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),S=Jx.useRef(null),R=f??0,{registerTrigger:C,isMountedByThisTrigger:I}=rb(x,S,b,{payload:a,closeOnClick:u,closeDelay:R}),P=L3(),{activeIdRef:O,delayRef:k,isInstantPhase:N,hasProvider:M}=CS(v,{open:_}),L=Id(v);b.useSyncedValue("isInstantPhase",N);let T=b.useState("disabled"),A=d??T,F=St(A),D=b.useState("trackCursorAxis"),V=b.useState("disableHoverablePopup"),B=Jx.useRef(!1),$=Ct(),U=Jx.useRef(void 0);function q(){return M&&O.current!=null?0:c??P??600}function z(le){let Se=S.current;if(!Se||!le)return!1;let ie=si(le,`[${D3}]`);return ie!==null&&ie!==Se&&_e(Se,ie)}function W(le){let Se=z(le);return B.current=Se,Se&&(L.openChangeTimeout.clear(),L.restTimeout.clear(),L.restTimeoutPending=!1,$.clear()),Se}let X=l_(v,{enabled:!A,mouseOnly:!0,move:!1,handleClose:!V&&D!=="both"?u_():null,restMs:q,delay(){return f==null&&M?{close:li(k.current,"close")}:{close:R}},triggerElementRef:S,isActiveTrigger:w,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!B.current}}),ee=r_(v,{enabled:!A}).reference,he=le=>{let Se=B.current,ie=B3(le),pe=W(ie),de=S.current,Y=de&&ie&&_e(de,ie);if(pe&&b.select("open")&&b.select("lastOpenChangeReason")===xe.triggerHover){b.setOpen(!1,Re(xe.triggerHover,le));return}if(Se&&!pe&&Y&&!F.current&&!b.select("open")&&de&&tr(U.current)){let fe=()=>{!B.current&&!F.current&&!b.select("open")&&b.setOpen(!0,Re(xe.triggerHover,le,de))},Z=q();Z===0?($.clear(),fe()):$.start(Z,fe)}},te=b.useState("appliedTriggerProps",I||D!=="none");return we("button",t,{state:{open:_},ref:[n,C,S],props:[X,ee,te,{onMouseOver(le){he(le.nativeEvent)},onFocus(le){z(B3(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){B.current=!1,$.clear(),U.current=void 0},onPointerEnter(le){U.current=le.pointerType},onPointerDown(le){U.current=le.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:x,[Hu]:A?"":void 0,[D3]:A?void 0:""},g],stateAttributesMapping:gd})})});function F3(){let e=Qx.useContext(cR);if(e===void 0)throw new Error(rt(70));return e}var Qx,cR,dR=p(()=>{"use strict";"use client";hn();Qx=l(H(),1),cR=Qx.createContext(void 0)});var j3,pR,z3,U3=p(()=>{"use strict";"use client";j3=l(H(),1);Qa();dR();_L();pR=l(E(),1),z3=j3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Fr().useState("mounted")||o?(0,pR.jsx)(cR.Provider,{value:o,children:(0,pR.jsx)(SL,{ref:n,...r})}):null})});function Jd(){let e=ey.useContext(uR);if(e===void 0)throw new Error(rt(71));return e}var ey,uR,If=p(()=>{"use strict";"use client";hn();ey=l(H(),1),uR=ey.createContext(void 0)});var ty,W3,$3,G3=p(()=>{"use strict";"use client";ty=l(H(),1);Qa();If();ek();dR();Ql();tk();W3=l(E(),1),$3=ty.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:y=!1,collisionAvoidance:b=LN,style:x,...w}=t,_=Fr(),v=F3(),S=_.useState("open"),R=_.useState("mounted"),C=_.useState("trackCursorAxis"),I=_.useState("disableHoverablePopup"),P=_.useState("floatingRootContext"),O=_.useState("instantType"),k=_.useState("transitionStatus"),N=_.useState("adaptiveOrigin"),M=sx({anchor:i,positionMethod:s,floatingRootContext:P,mounted:R,side:a,sideOffset:c,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:y,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:N}),L=ty.useMemo(()=>({open:S,side:M.side,align:M.align,anchorHidden:M.anchorHidden,instant:C!=="none"?"tracking-cursor":O}),[S,M.side,M.align,M.anchorHidden,C,O]),T=lx(t,L,{styles:M.positionerStyles,transitionStatus:k,props:w,refs:[n,_.useStateSetter("positionerElement")],hidden:!R,inert:!S||C==="both"||I});return(0,W3.jsx)(uR.Provider,{value:M,children:T})})});var q3,Y3,K3=p(()=>{"use strict";"use client";q3=l(H(),1);Qa();If();Ce();La();Ke();ax();or();Or();Y3=q3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Fr(),{side:d,align:c}=Jd(),u=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),y=a.useState("disabled"),b=a.useState("closeDelay");Eo({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),a_(h,{enabled:!y,closeDelay:b});let x=a.useStateSetter("popupElement");return we("div",t,{state:{open:u,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[kd,g,Hd(m),s],stateAttributesMapping:hd})})});var X3,Z3,J3=p(()=>{"use strict";"use client";X3=l(H(),1);If();Ce();Ke();Qa();Z3=X3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Fr(),{arrowRef:d,side:c,align:u,arrowUncentered:f,arrowStyles:m}=Jd(),g=a.useState("open"),h=a.useState("instantType");return we("div",t,{state:{open:g,side:c,align:u,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:ai})})});var Q3,fR,eB,tB=p(()=>{"use strict";"use client";Q3=l(H(),1);or();lR();fR=l(E(),1),eB=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=Q3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,fR.jsx)(aR.Provider,{value:n,children:(0,fR.jsx)(RS,{delay:i,timeoutMs:r,children:t.children})})}});var nB,oB,rB=p(()=>{"use strict";"use client";nB=l(H(),1);Qa();If();Ke();d7();oB=nB.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Fr(),c=Jd(),u=d.useState("instantType"),{children:f,state:m}=c7({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:u};return we("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:l7})})});function iB(){return new Nf}var Nf,sB=p(()=>{"use strict";sR();eb();Nf=class extends _d{constructor(){super(I3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Qt={};Wt(Qt,{Arrow:()=>Z3,Handle:()=>Nf,Popup:()=>Y3,Portal:()=>z3,Positioner:()=>$3,Provider:()=>eB,Root:()=>A3,Trigger:()=>V3,Viewport:()=>oB,createHandle:()=>iB});var aB=p(()=>{"use strict";O3();H3();U3();G3();K3();J3();tB();rB();sB()});var lB=p(()=>{"use strict"});var gOe,hOe,bOe,xOe,yOe,cB=p(()=>{"use strict";Ce();gOe=j.open,hOe=j.closed,bOe=j.anchorHidden,xOe=j.side,yOe=j.align});var vOe,SOe,_Oe,kOe,ROe,COe,dB=p(()=>{"use strict";Ce();vOe=j.open,SOe=j.closed,_Oe=j.startingStyle,kOe=j.endingStyle,ROe=j.side,COe=j.align});var TOe,POe,IOe,NOe,pB=p(()=>{"use strict";Ce();TOe=j.open,POe=j.closed,IOe=j.side,NOe=j.align});var uB=p(()=>{"use strict"});var fB=p(()=>{"use strict"});var ui=p(()=>{"use strict";aB();Lh();lB();cB();dB();pB();uB();fB()});function to(e){return we(e.defaultTagName??"div",e,e)}var mB=p(()=>{"use strict";Ke()});var gB=p(()=>{"use strict";mB()});var Yi=p(()=>{"use strict";H4();d6();m8();p4();cx();k8();P8();A8();z8();N7();O7();Xa();vx();q7();Br();SO();_O();Nx();T7();LO();Aa();BO();KO();rL();lL();yL();AL();FL();GL();zk();i9();eo();TD();DD();rR();t3();g3();b3();y3();E3();ui();gB();});var ar=yt((CLe,hB)=>{"use strict";hB.exports=window.wp.compose});function gR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Qse(document)),e.__wpStyleRuntime}function Jse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mR}]`))if(n.getAttribute(mR)===t)return!0;return!1}function bB(e,t,n){if(!e.head)return;let o=gR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Jse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Qse(e){let t=gR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function eae(e,t){let n=gR();n.styles.set(e,t);for(let o of n.documents.keys())bB(o,e,t)}var mR,hR,xB=p(()=>{"use strict";mR="data-wp-hash";typeof process>"u",eae("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");hR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var yB,bR,xR,wB=p(()=>{"use strict";Me();yB=l(Ne(),1);xB();bR=l(E(),1),xR=(0,yB.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,bR.jsx)("svg",{className:J(hR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,bR.jsx)("path",{className:hR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var yR=p(()=>{"use strict";wB()});function vR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nae(document)),e.__wpStyleRuntime}function tae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${wR}]`))if(n.getAttribute(wR)===t)return!0;return!1}function vB(e,t,n){if(!e.head)return;let o=vR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(tae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(wR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function nae(e){let t=vR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)vB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function oae(e,t){let n=vR();n.styles.set(e,t);for(let o of n.documents.keys())vB(o,e,t)}var wR,Ao,ny=p(()=>{"use strict";wR="data-wp-hash";typeof process>"u",oae("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');Ao={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function _R(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&iae(document)),e.__wpStyleRuntime}function rae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${SR}]`))if(n.getAttribute(SR)===t)return!0;return!1}function SB(e,t,n){if(!e.head)return;let o=_R(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(SR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function iae(e){let t=_R();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)SB(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sae(e,t){let n=_R();n.styles.set(e,t);for(let o of n.documents.keys())SB(o,e,t)}var SR,el,Mf=p(()=>{"use strict";SR="data-wp-hash";typeof process>"u",sae("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");el={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as aae}from"@wordpress/a11y";var oy,_B,ry,kB,RB=p(()=>{"use strict";cx();Me();oy=l(Ne(),1),_B=l(Pe(),1);yR();ny();Ls();Mf();Oi();ry=l(E(),1),kB=(0,oy.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,_B.__)("Loading"),children:c,...u},f){let m=J(bn.button,Kn["box-sizing"],el["outset-ring--focus-except-active"],n!=="unstyled"&&Ao.button,Ao[`is-${t}`],Ao[`is-${n}`],Ao[`is-${o}`],a&&Ao["is-loading"],r);return(0,oy.useEffect)(()=>{a&&d&&aae(d)},[a,d]),(0,ry.jsxs)(xf,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...u,children:[c,a&&n!=="unstyled"&&(0,ry.jsx)(xR,{className:Ao.spinner})]})})});var ae=yt((WLe,CB)=>{"use strict";CB.exports=window.wp.primitives});var EB,TB,PB,ft,IB=p(()=>{"use strict";EB=l(Ne(),1),TB=l(ae(),1),PB=l(E(),1),ft=(0,EB.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,PB.jsx)(TB.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var tl=p(()=>{"use strict";IB()});var NB,MB,Af,kR=p(()=>{"use strict";Me();NB=l(Ne(),1);tl();ny();MB=l(E(),1),Af=(0,NB.forwardRef)(function({className:t,icon:n,...o},r){return(0,MB.jsx)(ft,{ref:r,icon:n,className:J(Ao.icon,t),size:24,...o})})});var Oo,RR=p(()=>{"use strict";RB();kR();Af.displayName="Button.Icon";Oo=Object.assign(kB,{Icon:Af})});var iy,CR,AB=p(()=>{"use strict";iy=l(Ne(),1),CR=(0,iy.forwardRef)(({icon:e,size:t=24,style:n,...o},r)=>{let i=e.props.style,s=i||n?{...i,...n}:void 0;return(0,iy.cloneElement)(e,{width:t,height:t,...o,...s?{style:s}:{},ref:r})})});var sy,ER,TR,OB=p(()=>{"use strict";sy=l(ae(),1),ER=l(E(),1),TR=(0,ER.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(sy.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var ay,PR,IR,LB=p(()=>{"use strict";ay=l(ae(),1),PR=l(E(),1),IR=(0,PR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PR.jsx)(ay.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var ly,NR,MR,DB=p(()=>{"use strict";ly=l(ae(),1),NR=l(E(),1),MR=(0,NR.jsx)(ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NR.jsx)(ly.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var cy,AR,Of,BB=p(()=>{"use strict";cy=l(ae(),1),AR=l(E(),1),Of=(0,AR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(cy.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var dy,OR,Ki,VB=p(()=>{"use strict";dy=l(ae(),1),OR=l(E(),1),Ki=(0,OR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OR.jsx)(dy.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var py,LR,Xi,HB=p(()=>{"use strict";py=l(ae(),1),LR=l(E(),1),Xi=(0,LR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LR.jsx)(py.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var uy,DR,BR,FB=p(()=>{"use strict";uy=l(ae(),1),DR=l(E(),1),BR=(0,DR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(uy.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var fy,VR,jr,jB=p(()=>{"use strict";fy=l(ae(),1),VR=l(E(),1),jr=(0,VR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VR.jsx)(fy.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var my,HR,FR,zB=p(()=>{"use strict";my=l(ae(),1),HR=l(E(),1),FR=(0,HR.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(my.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Lf,Df,Bf,UB=p(()=>{"use strict";Lf=l(ae(),1),Df=l(E(),1),Bf=(0,Df.jsxs)(Lf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Df.jsx)(Lf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Df.jsx)(Lf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var gy,jR,zR,WB=p(()=>{"use strict";gy=l(ae(),1),jR=l(E(),1),zR=(0,jR.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jR.jsx)(gy.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var hy,UR,nl,$B=p(()=>{"use strict";hy=l(ae(),1),UR=l(E(),1),nl=(0,UR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(hy.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var by,WR,$R,GB=p(()=>{"use strict";by=l(ae(),1),WR=l(E(),1),$R=(0,WR.jsx)(by.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WR.jsx)(by.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Vf,Hf,GR,qB=p(()=>{"use strict";Vf=l(ae(),1),Hf=l(E(),1),GR=(0,Hf.jsxs)(Vf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Vf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Hf.jsx)(Vf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var fc,mc,xy,YB=p(()=>{"use strict";fc=l(ae(),1),mc=l(E(),1),xy=(0,mc.jsxs)(fc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mc.jsx)(fc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,mc.jsx)(fc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,mc.jsx)(fc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,mc.jsx)(fc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var yy,qR,YR,KB=p(()=>{"use strict";yy=l(ae(),1),qR=l(E(),1),YR=(0,qR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qR.jsx)(yy.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var wy,KR,ol,XB=p(()=>{"use strict";wy=l(ae(),1),KR=l(E(),1),ol=(0,KR.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KR.jsx)(wy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var vy,XR,Ff,ZB=p(()=>{"use strict";vy=l(ae(),1),XR=l(E(),1),Ff=(0,XR.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(vy.Path,{d:"M7 12L10 15L17 8"})})});var Sy,ZR,JR,JB=p(()=>{"use strict";Sy=l(ae(),1),ZR=l(E(),1),JR=(0,ZR.jsx)(Sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZR.jsx)(Sy.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var _y,QR,lr,QB=p(()=>{"use strict";_y=l(ae(),1),QR=l(E(),1),lr=(0,QR.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,QR.jsx)(_y.Path,{d:"M7 11L12 15L17 11"})})});var ky,eC,tC,eV=p(()=>{"use strict";ky=l(ae(),1),eC=l(E(),1),tC=(0,eC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eC.jsx)(ky.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var Ry,nC,gc,tV=p(()=>{"use strict";Ry=l(ae(),1),nC=l(E(),1),gc=(0,nC.jsx)(Ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nC.jsx)(Ry.Path,{d:"M14 6.5L9 12L14 17.5"})})});var Cy,oC,rC,nV=p(()=>{"use strict";Cy=l(ae(),1),oC=l(E(),1),rC=(0,oC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oC.jsx)(Cy.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Ey,iC,jf,oV=p(()=>{"use strict";Ey=l(ae(),1),iC=l(E(),1),jf=(0,iC.jsx)(Ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,iC.jsx)(Ey.Path,{d:"M10 6.5L15 12L10 17.5"})})});var Ty,sC,qs,rV=p(()=>{"use strict";Ty=l(ae(),1),sC=l(E(),1),qs=(0,sC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(Ty.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var Py,aC,lC,iV=p(()=>{"use strict";Py=l(ae(),1),aC=l(E(),1),lC=(0,aC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,aC.jsx)(Py.Path,{d:"M5 19L19 5M19 19L5 5"})})});var Iy,cC,dC,sV=p(()=>{"use strict";Iy=l(ae(),1),cC=l(E(),1),dC=(0,cC.jsx)(Iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cC.jsx)(Iy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var Ny,pC,My,aV=p(()=>{"use strict";Ny=l(ae(),1),pC=l(E(),1),My=(0,pC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pC.jsx)(Ny.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Qd,ep,uC,lV=p(()=>{"use strict";Qd=l(ae(),1),ep=l(E(),1),uC=(0,ep.jsxs)(Qd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ep.jsx)(Qd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,ep.jsx)(Qd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,ep.jsx)(Qd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var Ay,fC,Ys,cV=p(()=>{"use strict";Ay=l(ae(),1),fC=l(E(),1),Ys=(0,fC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,fC.jsx)(Ay.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Oy,mC,gC,dV=p(()=>{"use strict";Oy=l(ae(),1),mC=l(E(),1),gC=(0,mC.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mC.jsx)(Oy.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var zf,Uf,Ks,pV=p(()=>{"use strict";zf=l(ae(),1),Uf=l(E(),1),Ks=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Uf.jsx)(zf.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var ho,bo,hC,uV=p(()=>{"use strict";ho=l(ae(),1),bo=l(E(),1),hC=(0,bo.jsxs)(ho.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bo.jsx)(ho.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,bo.jsx)(ho.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,bo.jsx)(ho.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,bo.jsx)(ho.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,bo.jsx)(ho.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var Ly,bC,xC,fV=p(()=>{"use strict";Ly=l(ae(),1),bC=l(E(),1),xC=(0,bC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bC.jsx)(Ly.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var Dy,yC,By,mV=p(()=>{"use strict";Dy=l(ae(),1),yC=l(E(),1),By=(0,yC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(Dy.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Vy,wC,vC,gV=p(()=>{"use strict";Vy=l(ae(),1),wC=l(E(),1),vC=(0,wC.jsx)(Vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wC.jsx)(Vy.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Hy,SC,Zi,hV=p(()=>{"use strict";Hy=l(ae(),1),SC=l(E(),1),Zi=(0,SC.jsx)(Hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SC.jsx)(Hy.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Wf,$f,Fy,bV=p(()=>{"use strict";Wf=l(ae(),1),$f=l(E(),1),Fy=(0,$f.jsxs)(Wf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$f.jsx)(Wf.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,$f.jsx)(Wf.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Gf,qf,_C,xV=p(()=>{"use strict";Gf=l(ae(),1),qf=l(E(),1),_C=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,qf.jsx)(Gf.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var Yf,Kf,kC,yV=p(()=>{"use strict";Yf=l(ae(),1),Kf=l(E(),1),kC=(0,Kf.jsxs)(Yf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Kf.jsx)(Yf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Kf.jsx)(Yf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var jy,RC,CC,wV=p(()=>{"use strict";jy=l(ae(),1),RC=l(E(),1),CC=(0,RC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(jy.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var zy,EC,Xs,vV=p(()=>{"use strict";zy=l(ae(),1),EC=l(E(),1),Xs=(0,EC.jsx)(zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,EC.jsx)(zy.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Uy,TC,tp,SV=p(()=>{"use strict";Uy=l(ae(),1),TC=l(E(),1),tp=(0,TC.jsx)(Uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TC.jsx)(Uy.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Xf,Zf,PC,_V=p(()=>{"use strict";Xf=l(ae(),1),Zf=l(E(),1),PC=(0,Zf.jsxs)(Xf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zf.jsx)(Xf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,Zf.jsx)(Xf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Jf,Qf,em,kV=p(()=>{"use strict";Jf=l(ae(),1),Qf=l(E(),1),em=(0,Qf.jsxs)(Jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qf.jsx)(Jf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Qf.jsx)(Jf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Wy,IC,Ji,RV=p(()=>{"use strict";Wy=l(ae(),1),IC=l(E(),1),Ji=(0,IC.jsx)(Wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IC.jsx)(Wy.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var $y,NC,Zs,CV=p(()=>{"use strict";$y=l(ae(),1),NC=l(E(),1),Zs=(0,NC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)($y.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Gy,MC,AC,EV=p(()=>{"use strict";Gy=l(ae(),1),MC=l(E(),1),AC=(0,MC.jsx)(Gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MC.jsx)(Gy.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var qy,OC,LC,TV=p(()=>{"use strict";qy=l(ae(),1),OC=l(E(),1),LC=(0,OC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,OC.jsx)(qy.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var Yy,DC,BC,PV=p(()=>{"use strict";Yy=l(ae(),1),DC=l(E(),1),BC=(0,DC.jsx)(Yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DC.jsx)(Yy.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Ky,VC,HC,IV=p(()=>{"use strict";Ky=l(ae(),1),VC=l(E(),1),HC=(0,VC.jsx)(Ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,VC.jsx)(Ky.Path,{d:"M5 12H19"})})});var Xy,FC,tm,NV=p(()=>{"use strict";Xy=l(ae(),1),FC=l(E(),1),tm=(0,FC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FC.jsx)(Xy.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var Zy,jC,Jy,MV=p(()=>{"use strict";Zy=l(ae(),1),jC=l(E(),1),Jy=(0,jC.jsx)(Zy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(Zy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Qy,zC,UC,AV=p(()=>{"use strict";Qy=l(ae(),1),zC=l(E(),1),UC=(0,zC.jsx)(Qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zC.jsx)(Qy.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var nm,om,ew,OV=p(()=>{"use strict";nm=l(ae(),1),om=l(E(),1),ew=(0,om.jsxs)(nm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,om.jsx)(nm.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,om.jsx)(nm.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var tw,WC,$C,LV=p(()=>{"use strict";tw=l(ae(),1),WC=l(E(),1),$C=(0,WC.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(tw.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var nw,GC,qC,DV=p(()=>{"use strict";nw=l(ae(),1),GC=l(E(),1),qC=(0,GC.jsx)(nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GC.jsx)(nw.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Js,Qs,YC,BV=p(()=>{"use strict";Js=l(ae(),1),Qs=l(E(),1),YC=(0,Qs.jsxs)(Js.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qs.jsx)(Js.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,Qs.jsx)(Js.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,Qs.jsx)(Js.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,Qs.jsx)(Js.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,Qs.jsx)(Js.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,Qs.jsx)(Js.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var ow,KC,rw,VV=p(()=>{"use strict";ow=l(ae(),1),KC=l(E(),1),rw=(0,KC.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(ow.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var rm,im,iw,HV=p(()=>{"use strict";rm=l(ae(),1),im=l(E(),1),iw=(0,im.jsxs)(rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,im.jsx)(rm.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,im.jsx)(rm.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var sw,XC,rl,FV=p(()=>{"use strict";sw=l(ae(),1),XC=l(E(),1),rl=(0,XC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(sw.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var sm,am,lm,jV=p(()=>{"use strict";sm=l(ae(),1),am=l(E(),1),lm=(0,am.jsxs)(sm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,am.jsx)(sm.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,am.jsx)(sm.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var cm,dm,aw,zV=p(()=>{"use strict";cm=l(ae(),1),dm=l(E(),1),aw=(0,dm.jsxs)(cm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,dm.jsx)(cm.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,dm.jsx)(cm.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var pm,um,np,UV=p(()=>{"use strict";pm=l(ae(),1),um=l(E(),1),np=(0,um.jsxs)(pm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,um.jsx)(pm.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,um.jsx)(pm.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var lw,ZC,il,WV=p(()=>{"use strict";lw=l(ae(),1),ZC=l(E(),1),il=(0,ZC.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ZC.jsx)(lw.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var cw,JC,QC,$V=p(()=>{"use strict";cw=l(ae(),1),JC=l(E(),1),QC=(0,JC.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(cw.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var dw,e5,op,GV=p(()=>{"use strict";dw=l(ae(),1),e5=l(E(),1),op=(0,e5.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e5.jsx)(dw.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var pw,t5,rp,qV=p(()=>{"use strict";pw=l(ae(),1),t5=l(E(),1),rp=(0,t5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t5.jsx)(pw.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var fm,mm,n5,YV=p(()=>{"use strict";fm=l(ae(),1),mm=l(E(),1),n5=(0,mm.jsxs)(fm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,mm.jsx)(fm.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,mm.jsx)(fm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var uw,o5,hc,KV=p(()=>{"use strict";uw=l(ae(),1),o5=l(E(),1),hc=(0,o5.jsx)(uw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(uw.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var fw,r5,mw,XV=p(()=>{"use strict";fw=l(ae(),1),r5=l(E(),1),mw=(0,r5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(fw.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var gw,i5,ip,ZV=p(()=>{"use strict";gw=l(ae(),1),i5=l(E(),1),ip=(0,i5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i5.jsx)(gw.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var hw,s5,bw,JV=p(()=>{"use strict";hw=l(ae(),1),s5=l(E(),1),bw=(0,s5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(hw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var xw,a5,l5,QV=p(()=>{"use strict";xw=l(ae(),1),a5=l(E(),1),l5=(0,a5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a5.jsx)(xw.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var yw,c5,bc,eH=p(()=>{"use strict";yw=l(ae(),1),c5=l(E(),1),bc=(0,c5.jsx)(yw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c5.jsx)(yw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var sp,gm,d5,tH=p(()=>{"use strict";sp=l(ae(),1),gm=l(E(),1),d5=(0,gm.jsxs)(sp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gm.jsx)(sp.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,gm.jsx)(sp.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var ww,p5,cr,nH=p(()=>{"use strict";ww=l(ae(),1),p5=l(E(),1),cr=(0,p5.jsx)(ww.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p5.jsx)(ww.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var vw,u5,f5,oH=p(()=>{"use strict";vw=l(ae(),1),u5=l(E(),1),f5=(0,u5.jsx)(vw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u5.jsx)(vw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var Sw,m5,ap,rH=p(()=>{"use strict";Sw=l(ae(),1),m5=l(E(),1),ap=(0,m5.jsx)(Sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,m5.jsx)(Sw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var _w,g5,h5,iH=p(()=>{"use strict";_w=l(ae(),1),g5=l(E(),1),h5=(0,g5.jsx)(_w.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g5.jsx)(_w.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var kw,b5,lp,sH=p(()=>{"use strict";kw=l(ae(),1),b5=l(E(),1),lp=(0,b5.jsx)(kw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b5.jsx)(kw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var Rw,x5,y5,aH=p(()=>{"use strict";Rw=l(ae(),1),x5=l(E(),1),y5=(0,x5.jsx)(Rw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x5.jsx)(Rw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var Cw,w5,xc,lH=p(()=>{"use strict";Cw=l(ae(),1),w5=l(E(),1),xc=(0,w5.jsx)(Cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,w5.jsx)(Cw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var hm,bm,cp,cH=p(()=>{"use strict";hm=l(ae(),1),bm=l(E(),1),cp=(0,bm.jsxs)(hm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,bm.jsx)(hm.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,bm.jsx)(hm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var xm,ym,Ew,dH=p(()=>{"use strict";xm=l(ae(),1),ym=l(E(),1),Ew=(0,ym.jsxs)(xm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,ym.jsx)(xm.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,ym.jsx)(xm.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var Tw,v5,wm,pH=p(()=>{"use strict";Tw=l(ae(),1),v5=l(E(),1),wm=(0,v5.jsx)(Tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v5.jsx)(Tw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var vm,Sm,S5,uH=p(()=>{"use strict";vm=l(ae(),1),Sm=l(E(),1),S5=(0,Sm.jsxs)(vm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Sm.jsx)(vm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,Sm.jsx)(vm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var _m,km,Pw,fH=p(()=>{"use strict";_m=l(ae(),1),km=l(E(),1),Pw=(0,km.jsxs)(_m.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,km.jsx)(_m.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,km.jsx)(_m.Path,{d:"M15 15L11.75 12.25V8"})]})});var Iw,_5,sl,mH=p(()=>{"use strict";Iw=l(ae(),1),_5=l(E(),1),sl=(0,_5.jsx)(Iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_5.jsx)(Iw.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var Nw,k5,yc,gH=p(()=>{"use strict";Nw=l(ae(),1),k5=l(E(),1),yc=(0,k5.jsx)(Nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k5.jsx)(Nw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var Rm,Cm,R5,hH=p(()=>{"use strict";Rm=l(ae(),1),Cm=l(E(),1),R5=(0,Cm.jsxs)(Rm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Cm.jsx)(Rm.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,Cm.jsx)(Rm.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var Mw,C5,E5,bH=p(()=>{"use strict";Mw=l(ae(),1),C5=l(E(),1),E5=(0,C5.jsx)(Mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C5.jsx)(Mw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var Aw,T5,P5,xH=p(()=>{"use strict";Aw=l(ae(),1),T5=l(E(),1),P5=(0,T5.jsx)(Aw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T5.jsx)(Aw.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var dp,pp,up,yH=p(()=>{"use strict";dp=l(ae(),1),pp=l(E(),1),up=(0,pp.jsxs)(dp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pp.jsx)(dp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,pp.jsx)(dp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,pp.jsx)(dp.Path,{d:"M5 19.25H12"})]})});var Ow,I5,Em,wH=p(()=>{"use strict";Ow=l(ae(),1),I5=l(E(),1),Em=(0,I5.jsx)(Ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,I5.jsx)(Ow.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var vH=p(()=>{"use strict";OB();LB();DB();BB();VB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eV();tV();nV();oV();rV();iV();sV();aV();lV();cV();dV();pV();uV();fV();mV();gV();hV();bV();xV();yV();wV();vV();SV();_V();kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();BV();VV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eH();tH();nH();oH();rH();iH();sH();aH();lH();cH();dH();pH();uH();fH();mH();gH();hH();bH();xH();yH();wH()});var qe=p(()=>{"use strict";AB();vH()});function M5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cae(document)),e.__wpStyleRuntime}function lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${N5}]`))if(n.getAttribute(N5)===t)return!0;return!1}function SH(e,t,n){if(!e.head)return;let o=M5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(N5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cae(e){let t=M5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)SH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dae(e,t){let n=M5();n.styles.set(e,t);for(let o of n.documents.keys())SH(o,e,t)}var N5,_H,kH=p(()=>{"use strict";N5="data-wp-hash";typeof process>"u",dae("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");_H={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var RH,wc,CH=p(()=>{"use strict";Yi();RH=l(Ne(),1);kH();wc=(0,RH.forwardRef)(function({render:t,...n},o){return to({render:t,ref:o,props:Rt({className:_H["visually-hidden"]},n,{"data-visually-hidden":""})})})});var Tm=p(()=>{"use strict";CH()});function EH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,Pm.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var Pm,Dw,Lw,TH,PH,IH=p(()=>{"use strict";Pm=l(Ne(),1),Dw=l(Pe(),1);Tm();Lw=l(E(),1);TH=(0,Pm.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Lw.jsx)(wc,{id:t,"aria-hidden":"true",render:(0,Lw.jsx)("span",{ref:o}),children:(0,Dw.sprintf)((0,Dw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),PH=(0,Pm.forwardRef)(function({className:t,shortcut:n},o){return(0,Lw.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function NH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=dr.Children.toArray(e),s=(0,dr.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,dr.isValidElement)(d)&&d.type===n);if(pae&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function A5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,dr.useId)(),s=(0,dr.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=NH(e,t),u=d?c??i:void 0,f=a.map((x,w)=>x??`${s}-${w}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:y,descriptionValidationToken:b}=t;return{contentChildren:dr.Children.map(e,x=>{if(!(0,dr.isValidElement)(x))return x;if(x.type===h)return x.props.id===u?x:(0,dr.cloneElement)(x,{id:u});if(x.type!==y)return x;let w=f[g++];return!b&&x.props.id===w?x:(0,dr.cloneElement)(x,{id:w,...b&&{validationToken:b}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:u)}}}var dr,pae,MH=p(()=>{"use strict";dr=l(Ne(),1),pae=!1});var AH=p(()=>{"use strict";MH()});function L5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fae(document)),e.__wpStyleRuntime}function uae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${O5}]`))if(n.getAttribute(O5)===t)return!0;return!1}function OH(e,t,n){if(!e.head)return;let o=L5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fae(e){let t=L5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)OH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mae(e,t){let n=L5();n.styles.set(e,t);for(let o of n.documents.keys())OH(o,e,t)}var O5,D5,LH=p(()=>{"use strict";O5="data-wp-hash";typeof process>"u",mae("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');D5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var DH,ea,BH=p(()=>{"use strict";Yi();Me();DH=l(Ne(),1);LH();Oi();ea=(0,DH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return to({render:n,defaultTagName:"span",ref:i,props:Rt(r,{className:J(D5.text,bn.heading,bn.p,D5[t],o)})})})});var fp=p(()=>{"use strict";BH()});function mp(e,t,n){return(0,VH.cloneElement)(e??t,{children:n})}var VH,B5=p(()=>{"use strict";VH=l(Ne(),1)});function H5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hae(document)),e.__wpStyleRuntime}function gae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${V5}]`))if(n.getAttribute(V5)===t)return!0;return!1}function HH(e,t,n){if(!e.head)return;let o=H5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(V5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hae(e){let t=H5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)HH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bae(e,t){let n=H5();n.styles.set(e,t);for(let o of n.documents.keys())HH(o,e,t)}var V5,Et,Qi=p(()=>{"use strict";V5="data-wp-hash";typeof process>"u",bae("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Et={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function FH(e="anchor"){switch(e){case"available":return Et["is-width-available"];case"content":return Et["is-width-content"];case"lg":return Et["is-width-lg"];case"md":return Et["is-width-md"];case"sm":return Et["is-width-sm"];case"anchor":return Et["is-width-anchor"];default:return!1}}var jH=p(()=>{"use strict";Qi()});function j5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yae(document)),e.__wpStyleRuntime}function xae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${F5}]`))if(n.getAttribute(F5)===t)return!0;return!1}function zH(e,t,n){if(!e.head)return;let o=j5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(F5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yae(e){let t=j5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)zH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wae(e,t){let n=j5();n.styles.set(e,t);for(let o of n.documents.keys())zH(o,e,t)}var F5,z5,UH=p(()=>{"use strict";F5="data-wp-hash";typeof process>"u",wae("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");z5={slot:"_9e7887c25dedb459__slot"}});function vae(){return typeof document>"u"?null:document}function Sae(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function U5(e){return e.setAttribute("aria-hidden","false"),e}function _ae(e){let t=e.createElement("div");return t.setAttribute(WH,""),z5.slot&&t.classList.add(z5.slot),e.body.appendChild(t),t}function Bw(){if(typeof window>"u"||!Sae()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=vae();if(!e||!e.body)return;if(es&&es.ownerDocument===e&&es.isConnected)return U5(es);let t=e.querySelector(`[${WH}]`);return t instanceof HTMLDivElement?(es=U5(t),es):(es?.isConnected&&es.remove(),es=U5(_ae(e)),es)}var WH,es,W5=p(()=>{"use strict";UH();WH="data-wp-compat-overlay-slot";es=null});var $H,GH=p(()=>{"use strict";$H={align:"start",sideOffset:8,collisionPadding:12}});function Vw({children:e}){return(0,YH.jsx)(wx,{direction:(0,qH.isRTL)()?"rtl":"ltr",children:e})}var qH,YH,$5=p(()=>{"use strict";vx();qH=l(Pe(),1),YH=l(E(),1)});function KH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,gp.useRef)(null),i=e??r,[s,a]=(0,gp.useState)(t??!1),d=o??s;return(0,gp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,u){n?.(c,u),u.isCanceled||a(c)}}}var gp,XH=p(()=>{"use strict";gp=l(Ne(),1)});var ZH,JH,QH,eF=p(()=>{"use strict";ui();ZH=l(Ne(),1);W5();JH=l(E(),1),QH=(0,ZH.forwardRef)(function({container:t,...n},o){return(0,JH.jsx)(Qt.Portal,{container:t===void 0?Bw():t,...n,ref:o})})});function q5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rae(document)),e.__wpStyleRuntime}function kae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${G5}]`))if(n.getAttribute(G5)===t)return!0;return!1}function tF(e,t,n){if(!e.head)return;let o=q5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rae(e){let t=q5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)tF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cae(e,t){let n=q5();n.styles.set(e,t);for(let o of n.documents.keys())tF(o,e,t)}var G5,Hw,Y5=p(()=>{"use strict";G5="data-wp-hash";typeof process>"u",Cae("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Hw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var nF,oF,rF,iF=p(()=>{"use strict";Me();ui();nF=l(Ne(),1);Ls();Y5();oF=l(E(),1),rF=(0,nF.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,oF.jsx)(Qt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:J(Kn["box-sizing"],Hw.positioner,n)})})});var sF,Fw,K5,aF=p(()=>{"use strict";Me();ui();sF=l(Ne(),1);eF();iF();B5();Y5();Fw=l(E(),1),K5=(0,sF.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Fw.jsx)(Qt.Popup,{ref:s,className:J(Hw.popup,r),...i,children:o}),d=mp(n,(0,Fw.jsx)(rF,{}),a);return mp(t,(0,Fw.jsx)(QH,{}),d)})});var lF,cF,X5,dF=p(()=>{"use strict";ui();lF=l(Ne(),1),cF=l(E(),1),X5=(0,lF.forwardRef)(function(t,n){return(0,cF.jsx)(Qt.Trigger,{ref:n,...t})})});function J5(e){return(0,Z5.jsx)(Vw,{children:(0,Z5.jsx)(Qt.Root,{...e})})}var Z5,pF=p(()=>{"use strict";ui();$5();Z5=l(E(),1)});var uF=p(()=>{"use strict";aF();dF();pF()});function eE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Pae(document)),e.__wpStyleRuntime}function Tae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Q5}]`))if(n.getAttribute(Q5)===t)return!0;return!1}function fF(e,t,n){if(!e.head)return;let o=eE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Tae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Pae(e){let t=eE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)fF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Iae(e,t){let n=eE();n.styles.set(e,t);for(let o of n.documents.keys())fF(o,e,t)}var Q5,vc,mF=p(()=>{"use strict";Q5="data-wp-hash";typeof process>"u",Iae("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');vc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var gF,hF,Sc,Im,bF=p(()=>{"use strict";Yi();Me();gF=l(Ne(),1),hF=l(Pe(),1);Ls();Mf();mF();Oi();Sc=l(E(),1),Im=(0,gF.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let u=r||/^_blank$/i.test(i??"");return to({render:s,defaultTagName:"a",ref:c,props:Rt(d,{className:J(bn.a,Kn["box-sizing"],el["outset-ring--focus-except-active"],n!=="unstyled"&&vc.link,n!=="unstyled"&&u&&vc["link-with-icon"],n!=="unstyled"&&vc[`is-${o}`],n==="unstyled"&&vc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,Sc.jsxs)(Sc.Fragment,{children:[u&&n!=="unstyled"?(0,Sc.jsx)("span",{className:vc["link-contents"],children:t}):t,u&&(0,Sc.jsx)("span",{className:vc["link-icon"],role:"img","aria-label":(0,hF.__)("(opens in a new tab)")})]})})})})});var tE=p(()=>{"use strict";bF()});function oE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Mae(document)),e.__wpStyleRuntime}function Nae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${nE}]`))if(n.getAttribute(nE)===t)return!0;return!1}function xF(e,t,n){if(!e.head)return;let o=oE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Nae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(nE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Mae(e){let t=oE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Aae(e,t){let n=oE();n.styles.set(e,t);for(let o of n.documents.keys())xF(o,e,t)}var nE,yF,wF=p(()=>{"use strict";nE="data-wp-hash";typeof process>"u",Aae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");yF={stack:"_8e8e79c1a2eec43b__stack"}});var vF,Oae,zr,SF=p(()=>{"use strict";Yi();vF=l(Ne(),1);wF();Oae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},zr=(0,vF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&Oae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return to({render:s,ref:d,props:Rt(a,{style:c,className:yF.stack})})})});var jw=p(()=>{"use strict";SF()});function iE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dae(document)),e.__wpStyleRuntime}function Lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${rE}]`))if(n.getAttribute(rE)===t)return!0;return!1}function _F(e,t,n){if(!e.head)return;let o=iE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(rE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dae(e){let t=iE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)_F(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Bae(e,t){let n=iE();n.styles.set(e,t);for(let o of n.documents.keys())_F(o,e,t)}var rE,sE,kF=p(()=>{"use strict";rE="data-wp-hash";typeof process>"u",Bae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");sE={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var RF,Ur,ct,CF=p(()=>{"use strict";Me();RF=l(Ne(),1);RR();tl();uF();IH();kF();Ur=l(E(),1),ct=(0,RF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":u,"aria-keyshortcuts":f,...m},g){let h=J(sE["icon-button"],n),{descriptionId:y,targetProps:b}=EH({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,Ur.jsxs)(J5,{children:[(0,Ur.jsxs)(X5,{ref:g,...b,disabled:r&&!i,render:(0,Ur.jsx)(Oo,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Ur.jsx)(ft,{icon:s,size:24,className:sE.icon}),d&&y&&(0,Ur.jsx)(TH,{descriptionId:y,shortcut:d})]}),(0,Ur.jsxs)(K5,{positioner:c,children:[t,d&&(0,Ur.jsxs)(Ur.Fragment,{children:[" ",(0,Ur.jsx)(PH,{shortcut:d})]})]})]})})});var aE=p(()=>{"use strict";CF()});function cE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hae(document)),e.__wpStyleRuntime}function Vae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${lE}]`))if(n.getAttribute(lE)===t)return!0;return!1}function EF(e,t,n){if(!e.head)return;let o=cE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Vae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(lE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hae(e){let t=cE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)EF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fae(e,t){let n=cE();n.styles.set(e,t);for(let o of n.documents.keys())EF(o,e,t)}var lE,TF,PF=p(()=>{"use strict";lE="data-wp-hash";typeof process>"u",Fae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");TF={"button-link":"_536f317cc24e88ad__button-link"}});var IF,NF,MF,AF=p(()=>{"use strict";Me();IF=l(Ne(),1);tE();ny();PF();NF=l(E(),1),MF=(0,IF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,NF.jsx)(Im,{ref:a,variant:"unstyled",className:J(TF["button-link"],n!=="unstyled"&&Ao.button,Ao[`is-${t}`],Ao[`is-${n}`],Ao[`is-${o}`],r),...s,children:i})})});var OF,LF,dE,DF=p(()=>{"use strict";OF=l(Ne(),1);kR();LF=l(E(),1),dE=(0,OF.forwardRef)(function(t,n){return(0,LF.jsx)(Af,{ref:n,...t})})});var gHe,BF=p(()=>{"use strict";AF();DF();dE.displayName="ButtonLink.Icon";gHe=Object.assign(MF,{Icon:dE})});function uE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zae(document)),e.__wpStyleRuntime}function jae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pE}]`))if(n.getAttribute(pE)===t)return!0;return!1}function VF(e,t,n){if(!e.head)return;let o=uE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(jae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(pE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function zae(e){let t=uE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)VF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Uae(e,t){let n=uE();n.styles.set(e,t);for(let o of n.documents.keys())VF(o,e,t)}var pE,hp,HF=p(()=>{"use strict";pE="data-wp-hash";typeof process>"u",Uae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');hp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var FF,_c,fE,jF=p(()=>{"use strict";Me();FF=l(Ne(),1);qe();HF();fp();tl();Oi();_c=l(E(),1),fE=(0,FF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,_c.jsxs)(ea,{ref:a,className:J(hp.badge,hp[`is-${t}-intent`],n),...s,render:r?(0,_c.jsx)(r.popover.Trigger,{className:J(hp["infotip-trigger"],bn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,_c.jsx)("span",{className:hp.label,children:o}),r&&(0,_c.jsx)(ft,{icon:em,size:16,"aria-hidden":"true",className:hp["infotip-icon"]})]});return r?(0,_c.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var zF=p(()=>{"use strict";jF()});var UF=p(()=>{"use strict"});function gE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$ae(document)),e.__wpStyleRuntime}function Wae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${mE}]`))if(n.getAttribute(mE)===t)return!0;return!1}function WF(e,t,n){if(!e.head)return;let o=gE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Wae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function $ae(e){let t=gE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)WF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Gae(e,t){let n=gE();n.styles.set(e,t);for(let o of n.documents.keys())WF(o,e,t)}var mE,hE,$F=p(()=>{"use strict";mE="data-wp-hash";typeof process>"u",Gae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");hE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function xE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Yae(document)),e.__wpStyleRuntime}function qae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${bE}]`))if(n.getAttribute(bE)===t)return!0;return!1}function GF(e,t,n){if(!e.head)return;let o=xE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(qae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(bE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Yae(e){let t=xE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)GF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Kae(e,t){let n=xE();n.styles.set(e,t);for(let o of n.documents.keys())GF(o,e,t)}var bE,ts,yE=p(()=>{"use strict";bE="data-wp-hash";typeof process>"u",Kae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');ts={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Nm,Mm,qF,YF=p(()=>{"use strict";Me();Nm=l(Ne(),1);Oi();Ls();yE();Mm=l(E(),1),qF=(0,Nm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Mm.jsxs)("div",{ref:c,className:J(bn.div,Kn["box-sizing"],ts["input-layout"],ts[`is-size-${r}`],o&&ts["is-disabled"],i&&ts["is-borderless"],t),...d,children:[Nm.Children.count(s)>0&&(0,Mm.jsx)("div",{className:ts["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Nm.Children.count(a)>0&&(0,Mm.jsx)("div",{className:ts["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var KF,XF,wE,ZF=p(()=>{"use strict";Me();KF=l(Ne(),1);yE();XF=l(E(),1),wE=(0,KF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,XF.jsx)("div",{ref:r,className:J(ts["input-layout-slot"],ts[`is-padding-${t}`],n),...o})});wE.displayName="InputLayout.Slot"});var fi,bp=p(()=>{"use strict";YF();ZF();fi=Object.assign(qF,{Slot:wE})});function JF(e){return e==null?"":String(e)}function QF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,xp.useRef)(null),[c,u]=(0,xp.useState)(()=>JF(o));(0,xp.useEffect)(()=>{let g=d.current;if(!a||!g)return;u(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>u(g.value))},{ownerDocument:y}=g;return y.addEventListener("reset",h),()=>y.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&u(g),i?.(g,h)},m=a?c:JF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var xp,ej=p(()=>{"use strict";xp=l(Ne(),1)});var tj,nj,vE,al,oj=p(()=>{"use strict";Nx();Me();tj=l(ar(),1),nj=l(Ne(),1);Oi();Mf();$F();bp();ej();vE=l(E(),1),al=(0,nj.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:u,...f}=QF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,tj.useMergeRefs)([c,u]);return(0,vE.jsx)(fi,{className:J(hE.layout,el["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,vE.jsx)(_f,{ref:m,className:J(bn.input,hE.input),...f,...d})})})});var zw=p(()=>{"use strict";oj()});function _E(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zae(document)),e.__wpStyleRuntime}function Xae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${SE}]`))if(n.getAttribute(SE)===t)return!0;return!1}function rj(e,t,n){if(!e.head)return;let o=_E(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Xae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(SE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Zae(e){let t=_E();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jae(e,t){let n=_E();n.styles.set(e,t);for(let o of n.documents.keys())rj(o,e,t)}var SE,ij,sj=p(()=>{"use strict";SE="data-wp-hash";typeof process>"u",Jae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");ij={"search-icon":"c77daded24059704__search-icon"}});function RE(){return(0,kE.jsx)(fi.Slot,{padding:"minimal",children:(0,kE.jsx)(ft,{icon:bc,className:ij["search-icon"]})})}var kE,aj=p(()=>{"use strict";qe();tl();bp();sj();kE=l(E(),1)});var lj=p(()=>{"use strict";aj()});function EE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ele(document)),e.__wpStyleRuntime}function Qae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${CE}]`))if(n.getAttribute(CE)===t)return!0;return!1}function cj(e,t,n){if(!e.head)return;let o=EE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Qae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(CE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ele(e){let t=EE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)cj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function tle(e,t){let n=EE();n.styles.set(e,t);for(let o of n.documents.keys())cj(o,e,t)}var CE,kc,dj=p(()=>{"use strict";CE="data-wp-hash";typeof process>"u",tle("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");kc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var pj,TE,nle,uj,fj=p(()=>{"use strict";Me();Br();pj=l(Ne(),1);Ls();jw();TE=l(E(),1),nle=e=>(0,TE.jsx)(zr,{...e,direction:"column",gap:"sm"}),uj=(0,pj.forwardRef)(function({className:t,render:n=nle,...o},r){return(0,TE.jsx)(Jt.Root,{ref:r,className:J(Kn["box-sizing"],t),render:n,...o})})});var mj,gj,hj,bj=p(()=>{"use strict";Br();mj=l(Ne(),1),gj=l(E(),1),hj=(0,mj.forwardRef)(function(t,n){return(0,gj.jsx)(Jt.Item,{ref:n,...t})})});function IE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&rle(document)),e.__wpStyleRuntime}function ole(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${PE}]`))if(n.getAttribute(PE)===t)return!0;return!1}function xj(e,t,n){if(!e.head)return;let o=IE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ole(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(PE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function rle(e){let t=IE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)xj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ile(e,t){let n=IE();n.styles.set(e,t);for(let o of n.documents.keys())xj(o,e,t)}var PE,ns,Am=p(()=>{"use strict";PE="data-wp-hash";typeof process>"u",ile("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');ns={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var yj,NE,wj,vj=p(()=>{"use strict";Me();Br();yj=l(Ne(),1);Am();Tm();NE=l(E(),1),wj=(0,yj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,NE.jsx)(Jt.Label,{ref:i,className:J(ns.label,o&&ns[`is-${o}`],t),...r});return n?(0,NE.jsx)(wc,{render:s}):s})});var Sj,_j,kj,Rj=p(()=>{"use strict";Me();Br();Sj=l(Ne(),1);Oi();Am();_j=l(E(),1),kj=(0,Sj.forwardRef)(function({className:t,...n},o){return(0,_j.jsx)(Jt.Description,{ref:o,className:J(bn.p,ns.description,t),...n})})});var Cj,Ej,ll,Tj,Pj=p(()=>{"use strict";Me();Br();Cj=l(Ne(),1),Ej=l(Pe(),1);Am();Tm();ll=l(E(),1),Tj=(0,Cj.forwardRef)(function({className:t,...n},o){return(0,ll.jsxs)(ll.Fragment,{children:[(0,ll.jsx)(wc,{render:(0,ll.jsx)(Jt.Description,{}),children:(0,Ej.__)("More details follow the field.")}),(0,ll.jsx)("div",{ref:o,className:J(ns.description,t),...n})]})})});var Ij,Nj,Mj,Aj=p(()=>{"use strict";Br();Ij=l(Ne(),1),Nj=l(E(),1),Mj=(0,Ij.forwardRef)(function(t,n){return(0,Nj.jsx)(Jt.Control,{ref:n,...t})})});var Oj,ME,Lj=p(()=>{"use strict";Yi();Me();Oj=l(Ne(),1);Am();ME=(0,Oj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return to({defaultTagName:"span",render:n,ref:i,props:Rt(r,{className:J(ns.label,o&&ns[`is-${o}`],t)})})});ME.displayName="Field.VisualLabel"});var en={};Wt(en,{Control:()=>Mj,Description:()=>kj,Details:()=>Tj,Item:()=>hj,Label:()=>wj,Root:()=>uj,VisualLabel:()=>ME});var Dj=p(()=>{"use strict";fj();bj();vj();Rj();Pj();Aj();Lj()});var Bj,Vj,Om,AE=p(()=>{"use strict";eo();Me();Bj=l(Ne(),1);Qi();Vj=l(E(),1),Om=(0,Bj.forwardRef)(function({className:t,children:n,...o},r){return(0,Vj.jsx)(it.Group,{className:J(Et.group,t),ref:r,...o,children:n})})});var Hj,OE,Lm,LE=p(()=>{"use strict";eo();Me();Hj=l(Ne(),1);fp();Qi();OE=l(E(),1),Lm=(0,Hj.forwardRef)(function({className:t,children:n,...o},r){return(0,OE.jsx)(ea,{variant:"heading-sm",className:J(Et["group-label"],t),render:(0,OE.jsx)(it.GroupLabel,{ref:r,...o}),children:n})})});var Fj,jj,zj,Rc,Uw=p(()=>{"use strict";Me();Fj=l(Ne(),1);fp();Qi();jj=l(E(),1),zj=Symbol(),Rc=(0,Fj.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,jj.jsx)(ea,{ref:n,variant:"body-sm",className:J(Et["item-description"],o),...i})})});var Uj,DE,Cc,Ww=p(()=>{"use strict";eo();Me();Uj=l(Ne(),1);fp();Qi();DE=l(E(),1),Cc=(0,Uj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,DE.jsx)(ea,{ref:i,variant:"body-md",render:(0,DE.jsx)(it.ItemText,{render:o}),className:J(Et["item-label"],n),...r,children:t})})});var Wj,yp,sle,$j,Gj=p(()=>{"use strict";eo();Me();Wj=l(Ne(),1);qe();AH();Oi();Qi();Ls();tl();Uw();Ww();yp=l(E(),1),sle={Label:Cc,Description:Rc,descriptionValidationToken:zj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},$j=(0,Wj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:u,itemAriaProps:f}=A5(r,sle,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,yp.jsxs)(it.Item,{className:J(bn.div,Kn["box-sizing"],Et.item,o==="small"&&Et["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,yp.jsx)("span",{className:Et["item-icon"],children:(0,yp.jsx)(ft,{icon:Ff,className:Et["item-indicator-icon"],size:20})}),(0,yp.jsx)("div",{className:Et["item-text"],children:u})]})})});var qj,Yj,$w,BE=p(()=>{"use strict";eo();qj=l(Ne(),1);W5();Yj=l(E(),1),$w=(0,qj.forwardRef)(function({container:t,...n},o){return(0,Yj.jsx)(it.Portal,{container:t===void 0?Bw():t,...n,ref:o})})});function HE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&lle(document)),e.__wpStyleRuntime}function ale(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${VE}]`))if(n.getAttribute(VE)===t)return!0;return!1}function Kj(e,t,n){if(!e.head)return;let o=HE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ale(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(VE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function lle(e){let t=HE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Kj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function cle(e,t){let n=HE();n.styles.set(e,t);for(let o of n.documents.keys())Kj(o,e,t)}var VE,Gw,FE=p(()=>{"use strict";VE="data-wp-hash";typeof process>"u",cle("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Gw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Xj,Zj,qw,jE=p(()=>{"use strict";Me();eo();Xj=l(Ne(),1);Ls();Qi();FE();GH();Zj=l(E(),1),qw=(0,Xj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,Zj.jsx)(it.Positioner,{...$H,...o,alignItemWithTrigger:n,ref:r,className:J(Kn["box-sizing"],Gw.positioner,n&&Et["is-align-item-with-trigger"],t)})})});var Jj,Dm,Qj,ez=p(()=>{"use strict";eo();Me();Jj=l(Ne(),1);BE();jE();B5();Qi();jH();FE();Dm=l(E(),1),Qj=(0,Jj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Dm.jsx)(it.Popup,{ref:a,className:J(Et.popup,FH(r),t),...s,children:(0,Dm.jsx)(it.List,{className:J(Et["list-chrome"],Et["list-scroller"],Gw.list),children:i})}),c=mp(o,(0,Dm.jsx)(qw,{}),d);return mp(n,(0,Dm.jsx)($w,{}),c)})});function tz(e){let t=KH(e);return(0,zE.jsx)(Vw,{children:(0,zE.jsx)(it.Root,{...e,...t})})}var zE,nz=p(()=>{"use strict";eo();$5();XH();zE=l(E(),1)});var oz,rz,Yw,UE=p(()=>{"use strict";eo();Me();oz=l(Ne(),1);Qi();rz=l(E(),1),Yw=(0,oz.forwardRef)(function({className:t,orientation:n,...o},r){return(0,rz.jsx)(it.Separator,{ref:r,className:J(Et.separator,t),...o})})});var iz,sz,wp,az,lz=p(()=>{"use strict";eo();Me();iz=l(Ne(),1);qe();sz=l(Pe(),1);Mf();dj();bp();tl();wp=l(E(),1),az=(0,iz.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,sz.__)("Select"),...s},a){return(0,wp.jsx)(fi,{className:J(el["outset-ring--focus-within-except-active"],kc["trigger-wrapper"],o==="minimal"&&kc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,wp.jsxs)(it.Trigger,{...s,className:J(kc.trigger,o==="minimal"&&kc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,wp.jsx)(it.Value,{placeholder:i,className:kc["trigger-value"],children:r}),(0,wp.jsx)(ft,{className:kc["trigger-caret"],icon:lr,size:18})]})})})});var mi={};Wt(mi,{Group:()=>Om,GroupLabel:()=>Lm,Item:()=>$j,ItemDescription:()=>Rc,ItemLabel:()=>Cc,Popup:()=>Qj,Portal:()=>$w,Positioner:()=>qw,Root:()=>tz,Separator:()=>Yw,Trigger:()=>az});var cz=p(()=>{"use strict";AE();LE();Gj();Uw();Ww();ez();BE();jE();nz();UE();lz()});function $E(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ple(document)),e.__wpStyleRuntime}function dle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${WE}]`))if(n.getAttribute(WE)===t)return!0;return!1}function dz(e,t,n){if(!e.head)return;let o=$E(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(dle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(WE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ple(e){let t=$E();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)dz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function ule(e,t){let n=$E();n.styles.set(e,t);for(let o of n.documents.keys())dz(o,e,t)}var WE,GE,pz=p(()=>{"use strict";WE="data-wp-hash";typeof process>"u",ule("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");GE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function fle(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Xw,vp,Kw,Bm,Vm,uz=p(()=>{"use strict";Me();Xw=l(ar(),1),vp=l(Ne(),1),Kw=l(Pe(),1);qe();aE();zw();bp();lj();pz();Bm=l(E(),1);Vm=(0,vp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Kw.__)("Search"),autoComplete:r="off",...i},s){let a=(0,vp.useRef)(null),d=(0,Xw.useMergeRefs)([a,s]),[c,u]=(0,vp.useState)(!1);(0,Xw.useIsomorphicLayoutEffect)(()=>{u(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),fle(m))};return(0,Bm.jsx)(al,{ref:d,type:"search",className:J(GE["search-input"],t),"aria-label":n??(c?void 0:(0,Kw.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Bm.jsx)(RE,{}),suffix:(0,Bm.jsx)(fi.Slot,{padding:"minimal",className:GE["clear-slot"],children:(0,Bm.jsx)(ct,{icon:qs,label:(0,Kw.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var fz=p(()=>{"use strict";uz()});function YE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&gle(document)),e.__wpStyleRuntime}function mle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${qE}]`))if(n.getAttribute(qE)===t)return!0;return!1}function mz(e,t,n){if(!e.head)return;let o=YE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(mle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(qE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function gle(e){let t=YE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)mz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function hle(e,t){let n=YE();n.styles.set(e,t);for(let o of n.documents.keys())mz(o,e,t)}var qE,cl,gz=p(()=>{"use strict";qE="data-wp-hash";typeof process>"u",hle("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');cl={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var hz,Ec,ta,ble,xle,Zw,bz=p(()=>{"use strict";rR();Me();hz=l(Ne(),1),Ec=l(ae(),1);Ls();gz();ta=l(E(),1),ble=(0,ta.jsx)(Ec.SVG,{className:J(cl.label,cl["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ta.jsx)(Ec.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),xle=(0,ta.jsx)(Ec.SVG,{className:J(cl.label,cl["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,ta.jsx)(Ec.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),Zw=(0,hz.forwardRef)(function({className:t,...n},o){return(0,ta.jsxs)(Tf.Root,{ref:o,className:J(Kn["box-sizing"],cl.root,t),...n,children:[(0,ta.jsxs)("span",{className:cl.labels,children:[ble,xle]}),(0,ta.jsx)(Tf.Thumb,{className:cl.thumb})]})})});var xz=p(()=>{"use strict";bz()});function XE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&wle(document)),e.__wpStyleRuntime}function yle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${KE}]`))if(n.getAttribute(KE)===t)return!0;return!1}function yz(e,t,n){if(!e.head)return;let o=XE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(yle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(KE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function wle(e){let t=XE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)yz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function vle(e,t){let n=XE();n.styles.set(e,t);for(let o of n.documents.keys())yz(o,e,t)}var KE,ZE,wz=p(()=>{"use strict";KE="data-wp-hash";typeof process>"u",vle("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");ZE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var QE,JE,Sle,Jw,vz=p(()=>{"use strict";Yi();Me();QE=l(Ne(),1);wz();zw();Oi();JE=l(E(),1),Sle=(0,QE.forwardRef)(function({render:t,...n},o){return to({render:t,defaultTagName:"textarea",ref:o,props:n})}),Jw=(0,QE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,JE.jsx)(al,{ref:u,className:J(ZE.wrapper,t),style:a,render:(0,JE.jsx)(Sle,{className:J(bn.textarea,ZE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var Sz=p(()=>{"use strict";vz()});var dl=p(()=>{"use strict";Dj();zw();bp();cz();fz();xz();Sz()});var _z=p(()=>{"use strict"});function t2(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&kle(document)),e.__wpStyleRuntime}function _le(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${e2}]`))if(n.getAttribute(e2)===t)return!0;return!1}function kz(e,t,n){if(!e.head)return;let o=t2(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(_le(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(e2,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function kle(e){let t=t2();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Rle(e,t){let n=t2();n.styles.set(e,t);for(let o of n.documents.keys())kz(o,e,t)}var e2,Rz,Cz=p(()=>{"use strict";e2="data-wp-hash";typeof process>"u",Rle("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");Rz={root:"df5861c8fb684609__root"}});var Ez,Tc,Hm,Tz=p(()=>{"use strict";Me();Ez=l(Ne(),1);dl();Cz();Tc=l(E(),1),Hm=(0,Ez.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Tc.jsxs)(en.Root,{className:J(Rz.root,t),children:[(0,Tc.jsx)(en.Label,{hideFromVision:i,children:n}),(0,Tc.jsx)(al,{ref:a,...s}),o&&(0,Tc.jsx)(en.Description,{children:o}),r&&(0,Tc.jsx)(en.Details,{children:r})]})})});var Pz=p(()=>{"use strict";Tz()});var Iz=p(()=>{"use strict"});var Nz,Mz,Fm,n2=p(()=>{"use strict";Nz=l(Ne(),1);dl();Mz=l(E(),1),Fm=(0,Nz.forwardRef)(function(t,n){return(0,Mz.jsx)(mi.Item,{ref:n,...t})})});var Az,Oz,jm,o2=p(()=>{"use strict";Az=l(Ne(),1);dl();Oz=l(E(),1),jm=(0,Az.forwardRef)(function(t,n){return(0,Oz.jsx)(mi.Trigger,{ref:n,...t})})});var Lz,Wr,Cle,Dz,Bz=p(()=>{"use strict";Yi();Lz=l(Ne(),1);dl();n2();o2();Wr=l(E(),1),Cle=(0,Wr.jsx)(jm,{}),Dz=(0,Lz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:u="default",trigger:f,...m},g){let h=to({render:f??Cle,ref:g,props:{placeholder:d,size:u}});return(0,Wr.jsxs)(en.Root,{className:t,children:[(0,Wr.jsx)(en.Label,{hideFromVision:a,children:r}),(0,Wr.jsxs)(mi.Root,{items:o,...m,children:[h,(0,Wr.jsx)(mi.Popup,{width:c,children:n!==void 0?n:o?.map(y=>(0,Wr.jsxs)(Fm,{value:y,label:y.label,disabled:y.disabled,children:[(0,Wr.jsx)(mi.ItemLabel,{children:y.label}),y.description?(0,Wr.jsx)(mi.ItemDescription,{children:y.description}):null]},y.value??"null"))})]}),i&&(0,Wr.jsx)(en.Description,{children:i}),s&&(0,Wr.jsx)(en.Details,{children:s})]})})});var Vz,Hz=p(()=>{"use strict";Bz();AE();LE();Uw();Ww();UE();n2();o2();jm.displayName="SelectControl.Trigger";Om.displayName="SelectControl.Group";Lm.displayName="SelectControl.GroupLabel";Fm.displayName="SelectControl.Item";Cc.displayName="SelectControl.ItemLabel";Rc.displayName="SelectControl.ItemDescription";Vz=Object.assign(Dz,{Trigger:jm,Group:Om,GroupLabel:Lm,Item:Fm,ItemLabel:Cc,ItemDescription:Rc,Separator:Yw})});function i2(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tle(document)),e.__wpStyleRuntime}function Ele(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${r2}]`))if(n.getAttribute(r2)===t)return!0;return!1}function Fz(e,t,n){if(!e.head)return;let o=i2(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Ele(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(r2,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tle(e){let t=i2();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Fz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ple(e,t){let n=i2();n.styles.set(e,t);for(let o of n.documents.keys())Fz(o,e,t)}var r2,zm,jz=p(()=>{"use strict";r2="data-wp-hash";typeof process>"u",Ple("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");zm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Qw,$r,Ile,Nle,s2,zz=p(()=>{"use strict";Me();Qw=l(Ne(),1);dl();jw();jz();$r=l(E(),1),Ile=(0,$r.jsx)(zr,{gap:"sm",align:"start"}),Nle=({isStack:e,...t})=>e?(0,$r.jsx)(zr,{direction:"column",gap:"xs",...t}):(0,$r.jsx)(Qw.Fragment,{...t}),s2=(0,Qw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,$r.jsxs)(en.Root,{name:s,className:J(zm.root,i),render:Ile,children:[(0,$r.jsx)("div",{className:zm["switch-wrapper"],children:(0,$r.jsx)(Zw,{ref:d,className:zm.switch,...a})}),(0,$r.jsxs)(Nle,{isStack:c,children:[(0,$r.jsx)(en.Label,{variant:"plain",hideFromVision:r,className:zm.label,children:t}),n&&(0,$r.jsx)(en.Description,{children:n}),o&&(0,$r.jsx)(en.Details,{children:o})]})]})})});var Uz=p(()=>{"use strict";zz()});var Wz,Pc,a2,$z=p(()=>{"use strict";Wz=l(Ne(),1);dl();Pc=l(E(),1),a2=(0,Wz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Pc.jsxs)(en.Root,{className:t,children:[(0,Pc.jsx)(en.Label,{hideFromVision:i,children:n}),(0,Pc.jsx)(Jw,{ref:a,...s}),o&&(0,Pc.jsx)(en.Description,{children:o}),r&&(0,Pc.jsx)(en.Details,{children:r})]})})});var Gz=p(()=>{"use strict";$z()});var qz=p(()=>{"use strict"});var Yz=p(()=>{"use strict"});var Kz=p(()=>{"use strict";qz();Yz()});var Xz=p(()=>{"use strict";dl();_z();Pz();Iz();Hz();Uz();Gz();Kz()});var Zz=p(()=>{"use strict"});var cn=p(()=>{"use strict";zF();RR();BF();UF();Xz();tl();aE();tE();Zz();yR();jw();fp();Tm()});var nt=yt((iWe,Jz)=>{"use strict";Jz.exports=window.wp.components});var ev=yt((sWe,Qz)=>{"use strict";Qz.exports=window.wp.commands});var xo=yt((aWe,eU)=>{"use strict";eU.exports=window.wp.notices});var l2=yt((lWe,tU)=>{"use strict";tU.exports=window.wp.plugins});var nU,oU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3e28689c5a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3e28689c5a"),e.appendChild(document.createTextNode(`@layer wp-ui-components {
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
`)),document.head.appendChild(e)}nU={action:"co_nkW-action"}});var rU,sU,iU,ot,tv=p(()=>{"use strict";cx();Me();rU=l(H(),1);oU();sU=l(E(),1),iU=nU.action,ot=(0,rU.forwardRef)(function({variant:t="default",size:n="default",className:o,type:r="button",...i},s){return(0,sU.jsx)(xf,{...i,ref:s,type:r,className:J(iU,o),"data-variant":t,"data-size":n})})});var aU,Sp,nv=p(()=>{"use strict";aU=l(H(),1),Sp=(0,aU.createContext)({})});function cU({title:e,...t}){let n=(0,lU.useMemo)(()=>({title:e}),[e]);return(0,c2.jsx)(Qn.Root,{...t,children:(0,c2.jsx)(Sp.Provider,{value:n,children:t.children})})}var lU,c2,dU=p(()=>{"use strict";Xa();lU=l(H(),1);nv();c2=l(E(),1)});var pU,fU,uU,mU=p(()=>{"use strict";pU=l(H(),1);Xa();fU=l(E(),1),uU=(0,pU.forwardRef)(function(t,n){return(0,fU.jsx)(Qn.Trigger,{ref:n,...t})})});var os,Um=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d8fff8529e']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d8fff8529e"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}os={backdrop:"_17dHRq-backdrop",footer:"_17dHRq-footer",header:"_17dHRq-header",heading:"_17dHRq-heading","is-large":"_17dHRq-is-large","is-medium":"_17dHRq-is-medium","is-small":"_17dHRq-is-small",popup:"_17dHRq-popup"}});var ov,Wm,gU,hU=p(()=>{"use strict";ov=l(H(),1);Me();Xa();Um();nv();Wm=l(E(),1),gU=(0,ov.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,ov.useContext)(Sp);return(0,Wm.jsxs)(Qn.Portal,{children:[(0,Wm.jsx)(Qn.Backdrop,{className:os.backdrop}),(0,Wm.jsx)(Qn.Popup,{ref:i,className:J(os.popup,t,n&&os[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var bU,yU,xU,wU=p(()=>{"use strict";bU=l(H(),1);Me();Um();yU=l(E(),1),xU=(0,bU.forwardRef)(function({className:t,...n},o){return(0,yU.jsx)("div",{ref:o,className:J(os.header,t),...n})})});var rv,SU,vU,_U=p(()=>{"use strict";rv=l(H(),1);Xa();Um();nv();SU=l(E(),1),vU=(0,rv.forwardRef)(function(t,n){let{title:o}=(0,rv.useContext)(Sp);return(0,SU.jsx)(Qn.Title,{ref:n,className:os.heading,...t,children:o})})});var kU,RU,iv,CU,EU=p(()=>{"use strict";kU=l(H(),1);Xa();qe();RU=l(Pe(),1);tv();iv=l(E(),1),CU=(0,kU.forwardRef)(function({label:t,icon:n,...o},r){return(0,iv.jsx)(Qn.Close,{ref:r,render:(0,iv.jsx)(ot,{variant:"ghost",size:"icon","aria-label":t??(0,RU.__)("Close","spacepress-admin"),...o,children:(0,iv.jsx)(CR,{icon:n??lC,size:20})})})})});var TU,d2,PU,IU=p(()=>{"use strict";TU=l(H(),1);Xa();tv();d2=l(E(),1),PU=(0,TU.forwardRef)(function(t,n){return(0,d2.jsx)(Qn.Close,{ref:n,render:(0,d2.jsx)(ot,{...t})})})});var NU,AU,MU,OU=p(()=>{"use strict";NU=l(H(),1);Me();Um();AU=l(E(),1),MU=(0,NU.forwardRef)(function({className:t,children:n,...o},r){return(0,AU.jsx)("div",{ref:r,className:J(os.footer,t),...o,children:n})})});var yo={};Wt(yo,{Action:()=>PU,CloseIcon:()=>CU,Footer:()=>MU,Header:()=>xU,Heading:()=>vU,Popup:()=>gU,Root:()=>cU,Trigger:()=>uU});var LU=p(()=>{"use strict";dU();mU();hU();wU();_U();EU();IU();OU()});var DU=p(()=>{"use strict"});var rs,_p=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}rs={"box-sizing":"kgxacW-box-sizing"}});var sv,p2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}sv={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var BU=p(()=>{"use strict"});var na,u2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}na={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var VU,HU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}VU={input:"d-Zr1W-input"}});var oa,f2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}oa={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function jU(){return(0,av.useContext)(FU)}function m2({type:e,children:t}){return t==null?null:(0,zU.jsx)(FU.Provider,{value:e,children:t})}var av,zU,FU,g2=p(()=>{"use strict";av=l(H(),1),zU=l(E(),1),FU=(0,av.createContext)(null)});var UU,$m,WU,$U=p(()=>{"use strict";Me();UU=l(H(),1);_p();f2();g2();$m=l(E(),1),WU=(0,UU.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,$m.jsxs)("div",{ref:c,className:J(rs["box-sizing"],oa["input-layout"],oa[`is-size-${r}`],o&&oa["is-disabled"],i&&oa["is-borderless"],t),...d,children:[(0,$m.jsx)(m2,{type:"prefix",children:s}),n,(0,$m.jsx)(m2,{type:"suffix",children:a})]})})});var GU,qU,h2,YU=p(()=>{"use strict";Me();GU=l(H(),1);f2();g2();qU=l(E(),1),h2=(0,GU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=jU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,qU.jsx)("div",{ref:i,className:J(oa["input-layout-slot"],oa[`is-${a}`],n!=="default"&&oa[`is-padding-${n}`],o),...r})});h2.displayName="InputLayout.Slot"});var lv,cv=p(()=>{"use strict";$U();YU();lv=Object.assign(WU,{Slot:h2})});var KU,b2,x2,XU=p(()=>{"use strict";Nx();Me();KU=l(H(),1);p2();HU();cv();b2=l(E(),1),x2=(0,KU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,b2.jsx)(lv,{className:J(sv["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,b2.jsx)(_f,{ref:a,className:VU.input,...s})})})});var y2=p(()=>{"use strict";XU()});var ZU,JU=p(()=>{"use strict";ZU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var pl,QU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}pl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var eW=p(()=>{"use strict"});var dv,tW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}dv={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var nW,Ole,wo,oW=p(()=>{"use strict";nW=l(H(),1);Yi();Me();tW();Ole=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,wo=(0,nW.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=J(dv.stack,dv[`is-direction-${t}`],dv[`is-${i}`]),u={"--wp-ui-stack-gap":Ole(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return to({render:s,ref:d,props:Rt({style:u,className:c},a)})})});var w2=p(()=>{"use strict";oW()});var rW,v2,Lle,iW,sW=p(()=>{"use strict";Me();Br();rW=l(H(),1);_p();w2();v2=l(E(),1),Lle=e=>(0,v2.jsx)(wo,{...e,direction:"column",gap:2}),iW=(0,rW.forwardRef)(function({className:t,render:n=Lle,...o},r){return(0,v2.jsx)(Jt.Root,{ref:r,className:J(rs["box-sizing"],t),render:n,...o})})});var Gm,S2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Gm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var aW,cW,lW,dW=p(()=>{"use strict";Me();Br();aW=l(H(),1);S2();cW=l(E(),1),lW=(0,aW.forwardRef)(function({className:t,variant:n,...o},r){return(0,cW.jsx)(Jt.Label,{ref:r,className:J(Gm.label,n&&Gm[`is-${n}`],t),...o})})});var pW,fW,uW,mW=p(()=>{"use strict";Me();Br();pW=l(H(),1);S2();fW=l(E(),1),uW=(0,pW.forwardRef)(function({className:t,...n},o){return(0,fW.jsx)(Jt.Description,{ref:o,className:J(Gm.description,t),...n})})});var gW=p(()=>{"use strict"});var hW=p(()=>{"use strict"});var bW=p(()=>{"use strict"});var xW,yW,K$e,wW=p(()=>{"use strict";zk();xW=l(H(),1),yW=l(E(),1),K$e=(0,xW.forwardRef)(function(t,n){return(0,yW.jsx)(jk,{ref:n,...t})})});var vW,qm,SW,_W=p(()=>{"use strict";eo();Me();vW=l(H(),1);qe();cn();u2();_p();qm=l(E(),1),SW=(0,vW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,qm.jsxs)(it.Item,{className:J(rs["box-sizing"],na.item,na["is-default"],na[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,qm.jsx)(ft,{icon:Ff,className:J(na["item-indicator-icon"]),size:o==="small"?20:24}),(0,qm.jsx)(it.ItemText,{children:r})]})})});var kW,RW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}kW={positioner:"wLaC4W-positioner"}});var CW,EW,Ic,TW,PW=p(()=>{"use strict";eo();Me();CW=l(H(),1),EW=l(id(),1);u2();_p();RW();JU();Ic=l(E(),1),TW=(0,CW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Ic.jsx)(it.Portal,{children:(0,Ic.jsx)(it.Positioner,{...ZU,alignItemWithTrigger:!1,style:o,className:J(rs["box-sizing"],kW.positioner,t),children:(0,Ic.jsx)(EW.ThemeProvider,{children:(0,Ic.jsx)(it.Popup,{ref:i,className:na.popup,...r,children:(0,Ic.jsx)(it.List,{className:na.list,children:(0,Ic.jsx)("div",{className:na["list-scrollable-container"],children:n})})})})})})})});function IW(e){return(0,NW.jsx)(it.Root,{...e})}var NW,MW=p(()=>{"use strict";eo();NW=l(E(),1)});var AW,kp,OW,LW=p(()=>{"use strict";eo();Me();AW=l(H(),1);qe();cn();p2();QU();cv();kp=l(E(),1),OW=(0,AW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,kp.jsx)(lv,{className:J(sv["outset-ring--focus-within-except-active"],pl["trigger-wrapper"],o==="minimal"&&pl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,kp.jsxs)(it.Trigger,{...i,className:J(pl.trigger,o==="minimal"&&pl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,kp.jsx)(it.Value,{className:a=>J(pl["trigger-value"],a.value===""&&pl["is-placeholder"]),children:r}),(0,kp.jsx)(ft,{className:pl["trigger-caret"],icon:lr,size:18})]})})})});var ul={};Wt(ul,{Item:()=>SW,Popup:()=>TW,Root:()=>IW,Trigger:()=>OW});var DW=p(()=>{"use strict";_W();PW();MW();LW()});var _2,BW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}_2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var pv,k2,Vle,NGe,VW=p(()=>{"use strict";Me();pv=l(H(),1);Yi();BW();y2();k2=l(E(),1),Vle=(e,t)=>function(o){return typeof e=="function"?e(Rt(o,t)):(0,pv.cloneElement)(e,Rt(o,t))},NGe=(0,pv.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,k2.jsx)(x2,{className:J(_2.wrapper,t),style:a,render:Vle(i||(f=>(0,k2.jsx)("textarea",{...f})),{className:_2.textarea,ref:u,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var uv=p(()=>{"use strict";BU();eW();gW();hW();y2();cv();bW();wW();DW();VW()});var HW=p(()=>{"use strict"});function FW({className:e,label:t,description:n,children:o}){return(0,Ym.jsxs)(iW,{className:e,children:[(0,Ym.jsx)(lW,{children:t}),o,n&&(0,Ym.jsx)(uW,{children:n})]})}var Ym,jW=p(()=>{"use strict";sW();dW();mW();Ym=l(E(),1)});var zW=p(()=>{"use strict"});var UW=p(()=>{"use strict"});var fv,R2,WW,C2=p(()=>{"use strict";fv=l(H(),1),R2=(0,fv.createContext)(void 0),WW=()=>(0,fv.useContext)(R2)});var $W,GW,Km,E2=p(()=>{"use strict";$W=l(H(),1);uv();C2();GW=l(E(),1),Km=(0,$W.forwardRef)(function({size:t,...n},o){let r=WW(),i=t??r;return(0,GW.jsx)(ul.Item,{size:i,ref:o,...n})})});var qW,fl,YW,KW=p(()=>{"use strict";qW=l(H(),1);uv();jW();C2();E2();fl=l(E(),1),YW=(0,qW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,fl.jsx)(FW,{className:t,label:r,description:i,children:(0,fl.jsxs)(ul.Root,{items:o,inputRef:c,...d,children:[(0,fl.jsx)(ul.Trigger,{size:s,children:a}),(0,fl.jsx)(ul.Popup,{children:(0,fl.jsx)(R2.Provider,{value:s,children:n||o?.map(u=>(0,fl.jsx)(Km,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var rqe,XW=p(()=>{"use strict";KW();E2();Km.displayName="SelectControl.Item";rqe=Object.assign(YW,{Item:Km})});var ZW=p(()=>{"use strict"});var JW=p(()=>{"use strict";uv();HW();zW();UW();XW();ZW()});var QW=p(()=>{"use strict"});var T2,e$=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}T2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var t$,n$,Xm,o$,r$=p(()=>{"use strict";t$=l(H(),1);Me();ui();n$=l(id(),1);_p();e$();Xm=l(E(),1),o$=(0,t$.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Xm.jsx)(Qt.Portal,{children:(0,Xm.jsx)(Qt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:J(rs["box-sizing"],i,T2.positioner),children:(0,Xm.jsx)(n$.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Xm.jsx)(Qt.Popup,{ref:d,className:T2.popup,...a,children:r})})})})})});var i$,a$,s$,l$=p(()=>{"use strict";i$=l(H(),1);ui();a$=l(E(),1),s$=(0,i$.forwardRef)(function({children:t,...n},o){return(0,a$.jsx)(Qt.Trigger,{ref:o,...n,children:t})})});function c$(e){return(0,d$.jsx)(Qt.Root,{...e})}var d$,p$=p(()=>{"use strict";ui();d$=l(E(),1)});function u$({children:e,...t}){return(0,f$.jsx)(Qt.Provider,{...t,children:e})}var f$,m$=p(()=>{"use strict";ui();f$=l(E(),1)});var Nc={};Wt(Nc,{Popup:()=>o$,Provider:()=>u$,Root:()=>c$,Trigger:()=>s$});var g$=p(()=>{"use strict";r$();l$();p$();m$()});var no=p(()=>{"use strict";tv();LU();DU();JW();w2();QW();g$()});function Fle(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function jle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function zle(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function Ule(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Wle(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function $le(e=h$,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...h$,...t.context}}return e}function Gle(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function qle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Yle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var b$,h$,x$,y$=p(()=>{"use strict";b$=l(Te(),1);h$={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};x$=(0,b$.combineReducers)({routes:Fle,menuItems:jle,metaMenuItems:zle,dashboardWidgetTypes:Ule,dashboardDefaultLayout:Wle,dashboardContext:$le,nudges:Gle,dashboardNotices:qle,modals:Yle})});var P2={};Wt(P2,{registerDashboardNotice:()=>ice,registerMenuItem:()=>Zle,registerModal:()=>cce,registerRoute:()=>Kle,registerSiteHubHelpMenuItem:()=>Jle,setDashboardContext:()=>oce,setDashboardDefaultLayout:()=>lce,setDashboardWidgetTypes:()=>nce,setNudges:()=>rce,unregisterDashboardNotice:()=>sce,unregisterMenuItem:()=>ece,unregisterModal:()=>dce,unregisterRoute:()=>Xle,unregisterSiteHubHelpMenuItem:()=>Qle,updateDashboardNotice:()=>ace,updateMenuItem:()=>tce});function Kle(e){return{type:"REGISTER_ROUTE",route:e}}function Xle(e){return{type:"UNREGISTER_ROUTE",path:e}}function Zle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Jle(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function Qle(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function ece(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function tce(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function nce(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function oce(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function rce(e){return{type:"SET_NUDGES",nudges:e}}function ice(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function sce(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function ace(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function lce(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function cce(e){return{type:"REGISTER_MODAL",modal:e}}function dce(e){return{type:"UNREGISTER_MODAL",id:e}}var w$=p(()=>{"use strict"});function v$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var S$=p(()=>{"use strict"});var I2={};Wt(I2,{getCurrentNudge:()=>bce,getDashboardContext:()=>mce,getDashboardDefaultLayout:()=>gce,getDashboardNotices:()=>Sce,getDashboardWidgetTypes:()=>fce,getMenuItems:()=>uce,getMetaMenuItems:()=>wce,getModals:()=>_ce,getNudgeByType:()=>xce,getNudges:()=>hce,getRoutes:()=>pce,getSettingsRoute:()=>vce});function pce(e){return e.routes}function uce(e){return e.menuItems}function fce(e){return e.dashboardWidgetTypes}function mce(e){return e.dashboardContext}function gce(e){return e.dashboardDefaultLayout}function hce(e){return e.nudges}function bce(e){return e.nudges[0]??null}function xce(e,t){return e.nudges?.find(o=>o.type===t)??null}function vce(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function Sce(e){return e.dashboardNotices}function _ce(e){return e.modals}var _$,yce,wce,k$=p(()=>{"use strict";_$=l(Te(),1);S$();yce=[],wce=(0,_$.createSelector)((e,t)=>v$(e.metaMenuItems).find(({id:r})=>r===t)?.children??yce,e=>[e.metaMenuItems])});var mv,kce,Rce,Oe,oo=p(()=>{"use strict";mv=l(Te(),1);y$();w$();k$();kce="spacepress-admin",Rce={reducer:x$,actions:P2,selectors:I2},Oe=(0,mv.createReduxStore)(kce,Rce);(0,mv.register)(Oe)});var Sv=yt((AYe,q$)=>{"use strict";q$.exports=window.wp.htmlEntities});var K$=yt((OYe,Y$)=>{"use strict";Y$.exports=window.wp.keycodes});function B2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(X$);for(let o of Object.values(X$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function V2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function Z$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function ia(e,t,n=4.5){let o=Z$(V2(e,t)),r=Z$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function J$(e){let t=B2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!ia(m,g)||!ia(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?B2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=V2(f[m],g);return!ia(f.fg,h)||!ia(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>ia(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&ia(o.fg,f)&&ia(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=B2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return ia(g,m)&&ia(g,V2(o[f+"-soft"],m))}),u=!c("destructive");u&&e("destructive-text","destructive-soft"),(!d||!c("warning")||u&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var X$,Q$=p(()=>{"use strict";X$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as Fce,setHostThemeColorSettings as jce}from"@spacepress-admin/admin-toolkit";function gi(){return hl}function Tp(e){return`${e.pathname}${e.search}${e.hash}`}function tG(e){return e==="light"||e==="dark"?e:void 0}function Uce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function nG(e,t){F2=e,jce(e?Fce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;H2.delete(i)&&n.style.removeProperty(i)};for(let r of eG){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;Uce(s)?(n.style.setProperty(i,s),H2.add(i)):o(r)}H2.size&&J$((...r)=>{for(let i of r.length?r:eG)o(i)})}function j2(){let e=new URLSearchParams;return hl&&(e.set("embed","1"),F2&&e.set("theme",F2)),e}function rG(e){if(!hl)return e;let t=new URL(e,window.location.origin);for(let[n,o]of j2())t.searchParams.set(n,o);return Tp(t)}function z2(e){let t=new URL(e,window.location.origin);for(let n of zce)t.searchParams.delete(n);return Tp(t)}function U2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function iG(e){hl&&(U2({type:oG?"spacepress:route":"spacepress:ready",route:e}),oG=!0)}function sG(e){hl&&U2({type:"spacepress:title",title:e})}function aG(e){hl&&U2({type:"spacepress:dirty",dirty:e})}function lG(e){hl=e.embed===!0,hl&&(document.documentElement.classList.add("is-embedded"),nG(tG(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=tG(o);i&&nG(i,r)}))}var zce,eG,hl,F2,H2,oG,sa=p(()=>{"use strict";Q$();zce=["embed","theme"],eG=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],hl=!1,H2=new Set;oG=!1});function dG(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Wce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function pG(e){let t=dG();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Wce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}cG=t}function Ac(){return cG??dG()}var cG,Pp=p(()=>{"use strict"});function $2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function mG(e){try{return decodeURIComponent(e)}catch{return e}}function qce(e,t){let n=$2(mG(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function Yce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Ac();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function gG(e){return Yce().some(t=>qce(e,t))}function G2(e){return e&&typeof e=="object"?e:{}}function Qm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>$ce||!t.startsWith("/")||t.startsWith("//")||uG.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(Gce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return fG.test(n)||fG.test(o)||uG.test(o)||gG($2(o))?null:t}function Kce(e){let t=new URLSearchParams(e),n=Qm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return Qm(r.searchParams.get("return"))}catch{return null}return null}function Xce(){return Qm(G2(window.history.state)[W2])}function _v(e,t=Ip){return t?{...G2(e),[W2]:t}:e}function Zce(e=Ip){if(e)try{let t=window.history.state;if(G2(t)[W2]===e)return;window.history.replaceState(_v(t,e),"")}catch{}}function hG(e={}){if(gi()){Ip=null;return}let t=Qm(e.return_path)??Kce(window.location.search);if(t){Ip=t,Zce(t);return}Ip=Xce()}function bl(){return Ip}function q2(e,t){let n=e??"/",o=Qm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=$2(mG(i.pathname));return gG(s)?n:i.href}catch{return n}}function Y2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Tp(t)):e}var W2,$ce,uG,Gce,fG,Ip,eg=p(()=>{"use strict";sa();Pp();W2="spAdminReturnPath",$ce=1024,uG=/[\\\x00-\x20\x7f]/,Gce=/%(?![0-9a-fA-F]{2})/,fG=/(?:^|\/)\.\.(?:\/|$)/,Ip=null});function vde(e){return nT.add(e),()=>nT.delete(e)}function Ap(){return(0,DG.useSyncExternalStore)(vde,()=>vl)}function Dc(e){vl&&window.parent.postMessage({type:"spacepress:navigate",action:e},vl.origin)}function oT(e){vl&&window.parent.postMessage({type:"spacepress:editor",active:e},vl.origin)}function BG(e){if(!gi()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){vl={origin:n.origin,compact:o.compact};for(let r of nT)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&vl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),vl=void 0}}var DG,vl,nT,Iv=p(()=>{"use strict";DG=l(H(),1);sa();nT=new Set});function Ode(e){return uT.add(e),()=>uT.delete(e)}function WG(){return(0,UG.useSyncExternalStore)(Ode,()=>pT)}function mT(e){pT={...pT,...e};for(let t of uT)t()}function $G(...e){for(let t of e)Dp.add(t)}function qG(e,t){if(!Dp.has(e)||!Dp.has(t))return!1;for(let n of fT)n();return!0}function Dv(e){return fT.add(e),()=>{fT.delete(e)}}function YG(e){return Ov=e,()=>{Ov===e&&(Ov=void 0)}}function KG(){Sl.clear(),Dp.clear(),bi.clear(),ng.clear(),mT({canvas:!1})}function ZG(e,t){ng.get(e)?.edits!==t&&ng.delete(e)}function hT(e,t,n,o){let r=window.spReactBlocks?.[t]?.renderHtml;if(!r||!n||typeof n!="object"||Array.isArray(n))return;let i=e.createElement("template");try{i.innerHTML=r({...n},o)}catch{return}for(let s of i.content.querySelectorAll("script"))s.remove();if(i.content.childElementCount||i.content.textContent?.trim())return i.content}function JG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},u)=>{c?.disabled&&a[u].remove()});for(let c of i.querySelectorAll(Lde))c.remove();for(let c of Dde)for(let u of i.querySelectorAll("."+c))u.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let u=o(c.getAttribute("data-block")??""),f=c.querySelector(":scope > .sp-react-island-canvas"),m=c.getAttribute("data-type");if(f&&m&&!f.querySelector("sp-slot, [data-block]")){let b=hT(r,m,u,!1);b&&f.replaceChildren(b)}let g=typeof u?.url=="string"?u.url:void 0,h=g&&c.querySelector(".wp-block-button__link");if(!h)continue;let y=r.createElement("a");for(let{name:b,value:x}of Array.from(h.attributes))y.setAttribute(b,x);y.setAttribute("href",g),y.append(...Array.from(h.childNodes)),h.replaceWith(y)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let u of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(u);for(let c of i.querySelectorAll("*")){c.hasAttribute("data-sp-edit-record-title")&&c.removeAttribute("title");for(let{name:u}of Array.from(c.attributes))(u==="contenteditable"||u==="inert"||u==="data-studio-chosen"||u==="data-studio-noted"||u==="draggable"||u==="tabindex"||u==="role"&&c.getAttribute(u)==="textbox"||u==="data-sp-collection"||u==="data-sp-record"||u.startsWith("data-sp-edit")||u.startsWith("on"))&&c.removeAttribute(u)}i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),ng.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var UG,kt,pT,uT,Dp,fT,Lv,GG,Ov,gT,bi,Sl,ng,XG,Lde,Dde,Lo=p(()=>{"use strict";UG=l(H(),1),kt=(e,t)=>`${e}/${t}`,pT={canvas:!1},uT=new Set;Dp=new Set,fT=new Set;Lv=()=>Dp.size>1,GG=e=>Dp.has(e);gT=()=>Ov;bi=new Map,Sl=new Map;ng=new Map,XG=e=>ng.get(e)?.html;Lde="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",Dde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var Kr=yt((tXe,tq)=>{"use strict";tq.exports=window.wp.editor});var oq=yt((nXe,nq)=>{"use strict";nq.exports=window.wp.mediaUtils});var rq=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as Ude,viewToQuery as Wde}from"@spacepress-admin/admin-toolkit";function $de(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Kde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,Bv.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,pr.useState)(e),u=(0,Vv.useRegistry)(),{record:f,hasResolved:m}=(0,Fc.useEntityRecord)("root","postType",t),g=(0,Vv.useSelect)(O=>O(Fc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,y]=(0,pr.useState)();(0,pr.useEffect)(()=>{if(m&&!h){let O=f?.default_view??iq;y({...O,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,pr.useMemo)(()=>h?Wde(h,t):{},[t,h]),x=(0,pr.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:w,fields:_}=s({postType:t}),{records:v,totalItems:S,totalPages:R,hasResolved:C}=qde("postType",t,x,{enabled:m&&!!h}),I=(0,pr.useMemo)(()=>[{id:"select",label:(0,Bv.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let O={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},N=await u.resolveSelect(Fc.store).getEntityRecords("postType",t,O),M=r?N:N?.[0];M&&o(M)},supportsBulk:!!r}],[r,o,u,d,t,n]),P=(0,pr.useCallback)(O=>{m&&y(O)},[y,m]);return(0,_l.jsxs)(_l.Fragment,{children:[g&&f&&"import_handler"in f&&(0,_l.jsx)(sq.DropZone,{onFilesDrop:O=>{let k=O,N=n?.media_type;if(N){let M=Array.isArray(N)?N:N.split(",");k=O.filter(L=>M.some(T=>L.type===T||L.type.startsWith(T.replace("*",""))))}k.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(M=>{$de(M)&&M.default(u,k)}).catch(M=>{console.error("Error loading import handler:",M)})},label:(0,Bv.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,_l.jsx)(a,{data:v??[],fields:_,view:h??iq,actions:I,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!C||w,paginationInfo:{totalItems:S??0,totalPages:R??0},selection:d,onChangeSelection:c,getItemId:Yde,itemListLabel:i})]})}var pr,Fc,Bv,sq,Vv,_l,Gde,qde,Yde,iq,Xde,aq,lq=p(()=>{"use strict";pr=l(H(),1),Fc=l(vt(),1),Bv=l(Pe(),1),sq=l(nt(),1),Vv=l(Te(),1);rq();_l=l(E(),1);Gde=Ude(Fc.privateApis),qde=Gde.useEntityRecordsWithPermissions,Yde=e=>e.id.toString(),iq={type:"pickerGrid",page:1,search:""};Xde=(0,pr.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,_l.jsx)(Kde,{...o,usePostFields:e,DataViewsPicker:t})}}}),aq=Xde});var cq=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function yT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Hv.useState)(!1),a=(0,mq.useRegistry)(),d=(0,Hv.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,ls.jsxs)(ls.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,ls.jsx)(Bp.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,og.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,ls.jsx)(Bp.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let u=c.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,og.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(gq.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,ls.jsx)(Bp.Button,{icon:P5,onClick:c,children:(0,og.__)("Upload","spacepress-admin")})}),children:(0,ls.jsx)(pq.Suspense,{fallback:null,children:(0,ls.jsx)(aq,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(dq):dq(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,og.__)("Media list","spacepress-admin")})})})]})}var pq,uq,Bp,Hv,fq,og,mq,gq,ls,Zde,dq,Fv=p(()=>{"use strict";pq=l(H(),1),uq=l(Ia(),1),Bp=l(nt(),1),Hv=l(Ne(),1),fq=l(oq(),1),og=l(Pe(),1);qe();mq=l(Te(),1),gq=l(xo(),1);lq();cq();ls=l(E(),1),Zde=e=>({...(0,fq.transformAttachment)(e),type:e.media_type}),dq=e=>Zde(e);(0,uq.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>yT,10)});import{useEntityValidity as Jde}from"@spacepress-admin/admin-toolkit";import{useParams as hq}from"@wordpress/route";function Qde(){let e=hq({from:"/collections/$collection/$slug",shouldThrow:!1}),t=hq({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Vp.useSelect)(i=>{let s=i(rg.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,jc.jsx)(cs.Suspense,{fallback:null,children:(0,jc.jsx)(tpe,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function epe({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:u,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:y,object:b,map:x}=r,[w]=(0,cs.useState)(()=>new i),{setIsEntityValid:_}=Jde(),{lockPostSaving:v,unlockPostSaving:S,lockPostAutosaving:R,unlockPostAutosaving:C}=(0,Vp.useDispatch)(rg.store),I=y(()=>f(e),[e]),{base:P,edited:O,pending:k}=(0,Vp.useSelect)(D=>{let V=D(wT.store);return{base:V.getEntityRecord("postType",t,n),edited:V.getEditedEntityRecord("postType",t,n),pending:V.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:N}=(0,Vp.useDispatch)(wT.store),{record:M,values:L,omit:T}=(0,cs.useMemo)(()=>{let D=P&&O&&{...O,meta:{...x(b(P).meta??{}),...x(b(O).meta??{})}},V=I.kind==="ready"&&D?g(I.value,D):void 0;if(!o&&I.kind==="ready"&&V){let{role:$}=u(),U=m(I.value.columns,z=>c(z.create,$)),q=g(I.value,k??{});for(let[z,W]of Object.entries(U))V[z]==null&&!(z in q)&&(V[z]=W)}let B=I.kind==="ready"?[I.value.primaryKey,I.value.title??"",I.value.content??"",I.value.slug??"","status","publishedAt"]:[];return{record:D,values:V,omit:B}},[I,P,O,k,o,c,u,m,g,x,b]),A=a(I.kind==="ready"&&L?{fields:I.value.columns,values:L,objects:w,omit:T,editing:o}:void 0),F=A.valid;return(0,cs.useEffect)(()=>{let D=`spacepress-fields:${e}/${n}`;return _(F),F||(v(D),R(D)),()=>{S(D),C(D),_(!0)}},[F,e,n,_,v,S,R,C]),M?(0,jc.jsx)(rg.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:I.kind!=="ready"?(0,jc.jsx)(d,{state:I}):(0,jc.jsx)(s,{fields:I.value.columns,editing:o,values:L??{},objects:w,jsonDrafts:A,omit:T,onChange:(D,V)=>{let B=h(I.value,{[D]:V});N("postType",t,n,{...B,...B.meta?{meta:{...x(b(k??{}).meta??{}),...b(B.meta??{})}}:{}})}})}):null}var cs,bq,rg,Vp,wT,jc,tpe,xq=p(()=>{"use strict";cs=l(H(),1),bq=l(l2(),1),rg=l(Kr(),1),Vp=l(Te(),1),wT=l(vt(),1),jc=l(E(),1);tpe=(0,cs.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,jc.jsx)(epe,{...n,collection:o,schemaMod:e})}}});(0,bq.registerPlugin)("spacepress-admin-content-fields",{render:Qde})});import{unlock as npe}from"@spacepress-admin/admin-toolkit";var yq,wq=p(()=>{"use strict";yq=l(Ia(),1);(0,yq.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=npe(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as Sq}from"@spacepress-admin/admin-toolkit";function Cq({postId:e,current:t}){let n=(0,Hp.useSelect)(r=>{let i=r(jv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=Sq((0,Hp.useDispatch)(jv.store));return(0,vo.jsx)(Do.DropdownMenu,{icon:dC,label:(0,Nn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,vo.jsx)(Do.MenuGroup,{label:(0,Nn.sprintf)((0,Nn.__)("Current build %s","spacepress-admin"),t),children:(0,vo.jsx)(Pq,{path:ope(e),infoOf:Rq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function Eq(){return(0,Hp.useSelect)(t=>{let{getCurrentRevision:n}=Sq(t(jv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,vo.jsx)(Do.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Nn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function Tq({id:e,name:t}){let{createInfoNotice:n}=(0,Hp.useDispatch)(kq.store),o=i=>!vq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(vq(i))),n((0,Nn.sprintf)((0,Nn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,vo.jsx)(Do.DropdownMenu,{icon:FR,label:(0,Nn.sprintf)((0,Nn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,vo.jsx)(Do.MenuGroup,{label:(0,Nn.__)("Bring back text from","spacepress-admin"),children:(0,vo.jsx)(Pq,{path:rpe(e),isDisabled:o,infoOf:s=>s.textGone?(0,Nn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Nn.__)("Made for earlier code","spacepress-admin"):s.versionId?Rq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function Pq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,ig.useState)(null),[s,a]=(0,ig.useState)(!1);return(0,ig.useEffect)(()=>{let d=new AbortController;return(0,_q.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,vo.jsx)(Do.MenuItem,{disabled:!0,children:(0,Nn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,vo.jsx)(vo.Fragment,{children:r.map(d=>(0,vo.jsx)(Do.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,vo.jsx)(Do.MenuItem,{disabled:!0,children:(0,Nn.__)("No saved revisions yet.","spacepress-admin")}):(0,vo.jsx)(Do.Spinner,{})}var ig,_q,Do,Hp,jv,Nn,kq,vo,Rq,ope,rpe,vq,zv=p(()=>{"use strict";ig=l(H(),1),_q=l(lo(),1),Do=l(nt(),1),Hp=l(Te(),1),jv=l(Kr(),1),Nn=l(Pe(),1);qe();kq=l(xo(),1),vo=l(E(),1),Rq=({versionId:e})=>e?(0,Nn.sprintf)((0,Nn.__)("Build %s","spacepress-admin"),e):(0,Nn.__)("Build unknown","spacepress-admin"),ope=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",rpe=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",vq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var la=p(()=>{"use strict"});var spe,kXe,kl=p(()=>{"use strict";la();spe=new Map([["published","publish"],["scheduled","future"]]),kXe=new Map([...spe].map(([e,t])=>[t,e]))});var Mq,ape,Rl=p(()=>{"use strict";Mq=l(E(),1),ape=l(H(),1)});var Aq,Fp,PXe,zc=p(()=>{"use strict";Aq=l(E(),1),Fp=l(H(),1);kl();Rl();PXe=(0,Fp.createContext)(null)});function Sn(e,t="default",n){return{...lpe[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var lpe,xi=p(()=>{"use strict";lpe={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var Oq,Lq,AXe,_T=p(()=>{"use strict";Oq=l(E(),1),Lq=l(H(),1);xi();AXe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var RT,ca,UXe,CT=p(()=>{"use strict";RT=l(E(),1),ca=l(H(),1);xi();kl();la();zc();_T();Rl();UXe=(0,ca.createContext)(null)});function $v(e,t){return t?t.kind==="text"?ds(e).trim()?[ds(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>$v(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>$v(e[n],o)):[]:[]}function Gv(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>$v(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function fpe({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},u=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,y=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":y||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:jr,label:`Move ${h} up`,disabled:m===0,onClick:()=>u(m,m-1)}),(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:Ki,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>u(m,m+1)}),(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:Ks,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:yc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ee.jsx)(TT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(Oo,{...Sn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Ee.jsx)(Oo.Icon,{icon:hc})," Add"]})]})}function ET(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function TT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,u={label:c,onFocus:()=>i.onFocusField?.(e),hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(fpe,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ee.jsx)(TT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ee.jsx)(s2,{onFocus:u.onFocus,label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=ds(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(Vz,{...u,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:ds(n),label:c,onSelect:f=>s(e,f)}),(0,Ee.jsx)(Hm,{...u,label:`${c} address`,value:ds(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ee.jsx)(Hm,{...u,type:"number",value:ds(n),onValueChange:f=>s(e,ET(f))});case"url":return(0,Ee.jsx)(Hm,{...u,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ds(n),onValueChange:f=>s(e,f)});default:return(0,Ee.jsx)(a2,{...u,rows:1,value:ds(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function mpe({keys:e,label:t,values:n,onChange:o,activePath:r,onFocusField:i}){let s=(0,ro.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:s,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(fi,{role:"group","aria-labelledby":s,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((a,d)=>(0,Ee.jsx)("textarea",{rows:1,onFocus:()=>i?.(a),value:ds(n[a]),"data-active":r===a||void 0,"aria-label":`${t}, part ${d+1} of ${e.length}`,onChange:c=>o(a,c.target.value),onKeyDown:c=>{c.key==="Enter"&&!c.nativeEvent.isComposing&&c.preventDefault()}},a))})})]})}function gpe({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)(mpe,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(TT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function hpe(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function bpe({shared:e,actions:t,children:n}){let o=(0,ro.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(ft,{icon:Ew,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function qv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onFocusField:a,onReveal:d,createItem:c,renderMedia:u,renderShared:f}){let m=(0,ro.useMemo)(()=>{let T=(t??[]).map(D=>D.map(V=>V.filter(B=>e[B])).filter(V=>V.length)).filter(D=>D.length),A=new Set(T.flat(2)),F=Object.keys(e).filter(D=>!A.has(D)).map(D=>[D]);return F.length?[...T,F]:T},[e,t]),[g,h]=(0,ro.useState)(null),[y,b]=(0,ro.useState)(""),[x,w]=(0,ro.useState)(null),_=(0,ro.useRef)(null),v=(0,ro.useRef)(null),S=m.length<2,R=S?0:g;(0,ro.useEffect)(()=>{i?.path===null&&h(null);let T=i?.path;if(!T)return;let A=m.findIndex(F=>F.flat().includes(upe(T)));A>=0&&h(A)},[i,m]),(0,ro.useEffect)(()=>{let T=i&&_.current?.querySelector("[data-active]");T&&!T.contains(T.ownerDocument.activeElement)&&T.scrollIntoView?.({block:a?"center":"nearest"})},[i,R]),(0,ro.useEffect)(()=>{v.current&&(_.current?.querySelector(v.current)?.focus(),v.current=null)},[R]);let C=r?.map(T=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",T," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},T));if(!m.length)return C?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:C}):null;let I={onChange:s,onFocusField:a,createItem:c,renderMedia:u,activePath:i?.path??void 0},P=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function O(T){h(T),d?.(m[T].flat())}if(R===null||!m[R]){let T=y.trim().toLowerCase(),A=m.map((F,D)=>({index:D,shared:F.flat().every(V=>e[V]?.shared)&&F.flat().some(V=>!e[V].shared.alone),...Gv(F,e,o,D)})).filter(F=>F.search.includes(T));return(0,Ee.jsxs)("div",{ref:_,className:"sp-ui-content",children:[C,P,m.length>8&&(0,Ee.jsx)(Vm,{"aria-label":"Search page content",placeholder:"Search",value:y,onValueChange:b}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:A.map(F=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":F.index,onClick:()=>{v.current="h2",O(F.index)},children:[(0,Ee.jsx)("span",{children:F.title}),F.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(ft,{icon:Ew,size:20})}),F.summary&&(0,Ee.jsx)("small",{children:F.summary})]})},F.index))}),!A.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let k=m[R],N=S&&a&&k.length>8,M=N&&x?k.filter(([T])=>x.keys.has(T)):k;function L(T){let A=T.trim().toLowerCase(),F=k.filter(D=>D.some(V=>[e[V]?.label??V,...$v(o[V],e[V]),ds(o[V])].some(B=>B.toLowerCase().includes(A))));w(T?{term:T,keys:new Set(F.map(([D])=>D))}:null),_.current?.scrollIntoView?.({block:"start"})}return(0,Ee.jsxs)("div",{ref:_,className:"sp-ui-content",children:[C,P,N&&(0,Ee.jsx)("div",{className:"sp-ui-content-search",children:(0,Ee.jsx)(Vm,{"aria-label":"Find a field",placeholder:"Find a field or text",value:x?.term??"",onValueChange:L})}),!M.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching fields."}),!S&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:gc,label:"All sections",onClick:()=>{v.current=`[data-section="${R}"]`,h(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:Gv(M,e,o,R).title}),(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:jr,label:"Previous section",disabled:R===0,onClick:()=>O(R-1)}),(0,Ee.jsx)(ct,{...Sn("ghost","compact"),icon:Ki,label:"Next section",disabled:R===m.length-1,onClick:()=>O(R+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:hpe(M,e).map(T=>{let A=T.lines.map(F=>(0,Ee.jsx)(gpe,{...I,keys:F,fields:e,values:o,required:n},F[0]));return T.shared?(0,Ee.jsx)(bpe,{shared:T.shared,actions:f?.(T.shared),children:A},T.lines[0][0]):A})},R)]})}var Ee,ro,upe,ds,Bq=p(()=>{"use strict";Ee=l(E(),1);cn();qe();ro=l(H(),1);xi();upe=e=>e.split(".")[0],ds=e=>typeof e=="string"||typeof e=="number"?String(e):""});var PT,lg,Yv=p(()=>{"use strict";PT=l(E(),1),lg=l(H(),1);xi();kl();la();_T();CT();zc();Rl()});var IT=p(()=>{"use strict";la()});var NT,cg,wZe,Fq=p(()=>{"use strict";NT=l(E(),1),cg=l(H(),1);xi();IT();kl();la();zc();Rl();wZe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var MT,Epe,AT=p(()=>{"use strict";MT=l(E(),1),Epe=l(H(),1);kl();la();Yv();xi();IT();zc();Rl()});var OT,Kv,jq=p(()=>{"use strict";OT=l(E(),1),Kv=l(H(),1);xi();kl();la();Yv();AT();zc();Rl()});var zq,Uq=p(()=>{"use strict";zq=l(E(),1);xi();Rl()});var Wq,$q=p(()=>{"use strict";Wq=l(E(),1);xi()});var LT=p(()=>{"use strict";la();kl();zc();xi();CT();Bq();Yv();Fq();jq();AT();Uq();$q()});var nn=yt((cJe,Gq)=>{"use strict";Gq.exports=window.wp.blockEditor});var Xv,Tpe,DT,dn,Xr=p(()=>{"use strict";Xv=l(H(),1),Tpe={on:!1,available:!1,body:null,data:!1,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},DT=(0,Xv.createContext)(Tpe),dn=()=>(0,Xv.useContext)(DT)});function e1(e,t,n){if(!t.url)return t.alt||n.alt;if(da(t.url)===da(n.url))return t.alt;let o=Zq.get(da(t.url));return t.alt&&t.alt===o?n.alt:(Zv(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Jq({at:e,url:t,alt:n,describe:o}){let r=(0,yi.useSyncExternalStore)(s=>(VT.add(s),()=>VT.delete(s)),()=>BT.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,xt.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,on.__)("Description of the new picture","spacepress-admin"),children:[(0,xt.jsx)("p",{role:"status",children:n?(0,on.sprintf)((0,on.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,on.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,xt.jsxs)("div",{children:[i&&(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>{Zv(e),o(i)},children:(0,on.sprintf)((0,on.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>{Zv(e),o("")},children:(0,on.__)("Clear it","spacepress-admin")}),(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>Zv(e),children:n?(0,on.__)("Keep it","spacepress-admin"):(0,on.__)("Leave it empty","spacepress-admin")})]})]})}function qq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function Ipe(e){let[t,n]=(0,yi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>qq(r.contentDocument,window.location.origin))),[o]=(0,yi.useState)(e);return(0,yi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,Ppe).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?qq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function t1({value:e,of:t,choose:n,back:o}){let r=Ipe(dn().links),[i,s]=(0,yi.useState)(!1),{createErrorNotice:a}=(0,Qv.useDispatch)(Xq.store),{library:d,upload:c}=(0,Qv.useSelect)(g=>({library:g(Yq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Kq.store).getSettings().mediaUpload}),[]);(0,yi.useEffect)(()=>{for(let g of d??[])Zq.set(da(g.source_url),g.alt_text??"")},[d]);let u=(0,yi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(da(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[da(h.url),g.get(da(h.url))??h]),...g]).values())},[r,d]),f=e&&da(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,on.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,xt.jsxs)("div",{className:"studio-pictures",children:[(0,xt.jsxs)("header",{children:[(0,xt.jsx)(ot,{variant:"ghost",type:"button",className:"studio-tool","aria-label":(0,on.__)("Back","spacepress-admin"),onClick:o,children:(0,xt.jsx)(Jv.Icon,{icon:Xi,size:18})}),(0,xt.jsx)("h2",{children:(0,on.__)("Pictures","spacepress-admin")}),c&&(0,xt.jsx)(Jv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,on.__)("Uploading","spacepress-admin"):(0,on.__)("Upload","spacepress-admin")})]}),t&&(0,xt.jsx)(Jq,{...t,url:e}),(0,xt.jsx)("ul",{children:u.map(({thumb:g,...h})=>(0,xt.jsx)("li",{children:(0,xt.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":da(h.url)===f,onClick:()=>n(h),children:(0,xt.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!u.length&&d!==null&&(0,xt.jsx)("p",{className:"studio-hint",children:(0,on.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function dg({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,xt.jsxs)(xt.Fragment,{children:[t&&(0,xt.jsx)("div",{className:"studio-picture",children:(0,xt.jsx)("img",{src:t,alt:""})}),(0,xt.jsxs)("div",{className:"studio-pair",children:[(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:o,children:t?(0,on.__)("Replace","spacepress-admin"):(0,on.__)("Choose picture","spacepress-admin")}),t&&r&&(0,xt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:r,children:(0,on.__)("Remove","spacepress-admin")})]}),e&&i&&(0,xt.jsx)(Jq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,xt.jsxs)("label",{className:"studio-row",children:[(0,xt.jsx)("span",{children:(0,on.__)("Describe","spacepress-admin")}),(0,xt.jsx)("input",{type:"text",value:n??"",placeholder:(0,on.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var yi,Jv,Yq,Qv,Kq,on,Xq,xt,BT,VT,Zv,Zq,da,Ppe,HT=p(()=>{"use strict";no();yi=l(H(),1),Jv=l(nt(),1),Yq=l(vt(),1),Qv=l(Te(),1),Kq=l(nn(),1),on=l(Pe(),1);qe();Xq=l(xo(),1);Xr();xt=l(E(),1),BT=new Map,VT=new Set,Zv=(e,t)=>{t?BT.set(e,t):BT.delete(e);for(let n of VT)n()},Zq=new Map,da=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;Ppe=12});function jp({label:e,className:t,children:n}){return(0,Bo.jsx)("div",{role:"group","aria-label":e,className:J("studio-pill",t),children:n})}function pa({label:e,value:t,options:n,onChange:o,className:r}){return(0,Bo.jsx)("div",{role:"group","aria-label":e,className:J("studio-segments",r),children:n.map(i=>(0,Bo.jsx)(ot,{variant:"ghost",type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Qq,n1,Bo,eY,tY,nY,bt,ps=p(()=>{"use strict";no();Qq=l(H(),1);Me();n1=l(nt(),1),Bo=l(E(),1),eY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),tY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),nY=(0,Bo.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Bo.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),bt=(0,Qq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Bo.jsx)(n1.Tooltip,{text:n,delay:500,children:(0,Bo.jsxs)(ot,{variant:"ghost",size:"icon",ref:d,type:"button",...a,className:J("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Bo.jsx)(n1.Icon,{icon:t,size:o}),s]})})})});function oY({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(u=>u.includes(r))?.filter(u=>e[u]?.kind==="text"&&/ alt$/i.test(e[u].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,c=Object.entries(d??{}).filter(([u,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(u)&&typeof o.get(t,[a,u].filter(Boolean).join("."))!="object");return c.length===1?[a,c[0][0]].filter(Boolean).join("."):null}function rY({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,So.__)("On","spacepress-admin"),a=(0,So.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),u=f=>o(t.kind==="boolean"?!!f:f);return(0,Ye.jsxs)("div",{className:"studio-row",children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:r}),(0,Ye.jsx)("div",{children:d.length<=3?(0,Ye.jsx)(pa,{label:r,value:c,onChange:u,options:d.map(f=>({...f,content:f.label}))}):(0,Ye.jsx)("select",{"aria-label":r,value:c,onChange:f=>u(f.target.value),children:d.map(f=>(0,Ye.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Ye.jsxs)("label",{className:"studio-row is-tall",children:[(0,Ye.jsx)("span",{children:r}),(0,Ye.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Ye.jsxs)("label",{className:"studio-row",children:[(0,Ye.jsx)("span",{children:r}),(0,Ye.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?ET(s.target.value):s.target.value)})]})}function Npe({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Ye.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Ye.jsxs)("header",{children:[(0,Ye.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Ye.jsxs)("details",{children:[(0,Ye.jsx)("summary",{children:n}),(0,Ye.jsx)("ul",{children:o.map(r=>(0,Ye.jsx)("li",{children:r},r))})]}):(0,Ye.jsx)("p",{children:n})]})}function Mpe({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(u=>/^\d+$/.test(u));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,c=u=>t.onChange(r,u);return(0,Ye.jsxs)("div",{className:"studio-row",children:[(0,Ye.jsx)("span",{"aria-hidden":"true",children:(0,So.sprintf)((0,So.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,Ye.jsxs)("div",{role:"group","aria-label":(0,So.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Ye.jsx)(bt,{icon:jr,label:(0,So.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(s.move(a,i,-1))}),(0,Ye.jsx)(bt,{icon:Ki,label:(0,So.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>c(s.move(a,i,1))}),(0,Ye.jsx)(bt,{icon:Ks,label:(0,So.__)("Duplicate item","spacepress-admin"),onClick:()=>c(s.add(a,structuredClone(a[i]),i))}),(0,Ye.jsx)(bt,{icon:yc,label:(0,So.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>c(s.remove(a,i))})]})]})}function aY(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{data:d,setField:c,whole:u,setWhole:f}=dn(),m=(0,sY.useRegistry)(),g=u==="all"?null:o,[h,y]=(0,ua.useState)(null),[b,x]=(0,ua.useState)(!1),w=(0,ua.useRef)(o);(0,ua.useEffect)(()=>{w.current!==o&&(y(null),x(!1),f(null)),w.current=o},[o,f]);let _=g?.path??null,v=_?n.field(r,_):void 0,S=v&&v.kind!=="list"&&v.kind!=="object"?v:void 0,R=S&&u!=="section"?S.label??null:null,C=(e.sections?.length??0)>1?e.sections.findIndex(D=>D.flat().includes(_?.split(".")[0]??"")):-1,I=C<0?void 0:Gv(e.sections[C],r,i,C).title;(0,ua.useEffect)(()=>(c(R===null?null:{label:R,section:I}),()=>c(null)),[c,R,I]),(0,ua.useEffect)(()=>{if(!_||!t)return;let D=CSS.escape(_),V=m.select(iY.store).getSelectedBlockClientId();if(!V)return;let B=`[data-block="${CSS.escape(V)}"]`,$=()=>{let q=t.querySelectorAll(`${B} :is([data-sp-edit-media="${D}"], [data-sp-edit="${D}"], [data-sp-edit-url="${D}"])`),z=q.length===1?q[0]:null;z&&!z.hasAttribute("data-studio-chosen")&&z.setAttribute("data-studio-chosen","")};$();let U=new MutationObserver($);return U.observe(t,{childList:!0,subtree:!0}),()=>{U.disconnect();for(let q of t.querySelectorAll("[data-studio-chosen]"))q.removeAttribute("data-studio-chosen")}},[_,t,m]);let P=D=>window.location.search+D,O=D=>String(n.get(i,D)??""),k=h&&oY(e,h.path);if(h)return(0,Ye.jsx)(t1,{value:O(h.path)||h.value,back:()=>y(null),of:k?{at:P(h.path),alt:O(k),describe:D=>s(k,D)}:void 0,choose:({url:D,alt:V})=>{let B=k&&e1(P(h.path),{url:O(h.path),alt:O(k)},{url:D,alt:V});if(!k||B===O(k))return h.choose(D);let $=h.path.split(".").slice(0,-1).join("."),U=q=>q.split(".").at(-1);if($)return s($,{...n.get(i,$),[U(h.path)]:D,[U(k)]:B});m.batch(()=>{s(h.path,D),s(k,B)})}});let N=(D,V,B)=>y({path:B,choose:V,value:D}),M=(0,Ye.jsx)(qv,{...a,onFocusField:d?a.onFocusField:void 0,onReveal:d?void 0:a.onReveal,active:g,fields:r,values:i,onChange:s,renderMedia:({value:D,label:V,onSelect:B})=>(0,Ye.jsx)(dg,{url:D||void 0,replace:()=>N(D,B,V)})}),L=Object.entries(r).filter(([D,V])=>(V.kind==="choice"||V.kind==="boolean")&&D!==_),T=Object.keys(r).length-(S?1:L.length);if(d||u==="section"&&S||!S&&(g?.path===null||(e.sections?.length??0)>1))return M;let A=_&&S?.kind==="media"?oY(e,_):null,F=_&&S?.kind==="media"?String(n.get(i,_)??""):"";return(0,Ye.jsxs)(Ye.Fragment,{children:[e.held?.length?(0,Ye.jsx)("p",{className:"studio-hint",children:(0,So.sprintf)((0,So.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,_&&S&&(S.kind==="media"?(0,Ye.jsx)(dg,{at:P(_),url:F||void 0,alt:A?String(n.get(i,A)??""):void 0,replace:()=>N(F,D=>s(_,D),_),remove:()=>s(_,""),describe:A?D=>s(A,D):void 0}):(0,Ye.jsx)(rY,{path:_,field:S,value:n.get(i,_),change:D=>s(_,D)})),_&&(0,Ye.jsx)(Mpe,{path:_,props:e}),S?.shared&&!S.shared.alone&&(0,Ye.jsx)(Npe,{shared:S.shared,children:e.renderShared?.(S.shared)}),!S&&L.map(([D,V])=>(0,Ye.jsx)(rY,{path:D,field:V,value:i[D],change:B=>s(D,B)},D)),T>0&&(0,Ye.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":b,onClick:()=>x(!b),children:b?(0,So.__)("Hide other fields","spacepress-admin"):(0,So.__)("All fields of this section","spacepress-admin")}),b&&M]})}var ua,iY,sY,So,Ye,lY=p(()=>{"use strict";ua=l(H(),1);LT();iY=l(nn(),1),sY=l(Te(),1),So=l(Pe(),1);qe();Xr();HT();ps();Ye=l(E(),1)});function Lpe(e){let{on:t,body:n}=dn(),o={...e,renderMedia:Ape,renderShared:Ope};return t&&window.spInline?(0,ur.jsx)(aY,{...o,inline:window.spInline,body:n}):(0,ur.jsx)(qv,{...o})}var r1,FT,o1,cY,dY,ur,Ape,Ope,pY=p(()=>{"use strict";LT();r1=l(nn(),1),FT=l(Ia(),1),o1=l(Pe(),1),cY=l(Te(),1),dY=l(Kr(),1);cn();zv();lY();Xr();ur=l(E(),1),Ape=({value:e,onSelect:t})=>(0,ur.jsxs)(ur.Fragment,{children:[e&&(0,ur.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,ur.jsx)(r1.MediaUploadCheck,{children:(0,ur.jsx)(r1.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,ur.jsx)(Oo,{...Sn("secondary","compact"),onClick:n,children:e?(0,o1.__)("Replace image","spacepress-admin"):(0,o1.__)("Choose image","spacepress-admin")})})})]}),Ope=({id:e,name:t})=>e?(0,ur.jsx)(Tq,{id:e,name:t},e):null;(0,FT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,cY.select)(dY.store).getCurrentPostType()==="sp_tsx_page"?(0,o1.__)("Content","spacepress-admin"):e);(0,FT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,ur.jsx)(Lpe,{...t}))});function uY(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function Dpe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),uY(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),uY(r,i),o.append(i)}return o}function i1(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function hY(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return Dpe(e,n);if(!gY.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=i1(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=hY(e,a);d&&r.append(d)}return r}function bY(e){return Array.from(e.attributes).filter(({name:t})=>Bpe.test(t))}function fY(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:u}of bY(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,u);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function jT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function mY(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function zT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function Vpe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function Hpe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,u){for(let f of Array.from(c.childNodes))if(f===r[0])u.append(s);else if(a.has(f)){let m=f,g=e.createElement(gY.has(m.localName)?m.localName:"div");for(let{name:h,value:y}of bY(m))g.setAttribute(h,y);u.append(g),d(m,g)}else if(!n){let m=hY(e,f);m&&u.append(m)}}return d(o.content,i),{root:i,page:s}}function Fpe(e,t,n,o){let r=e.ownerDocument,i=Hpe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),u=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,u?u.replaceWith(f):a.before(f),d.push(f);let m=jT(f,s),g=jT(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let S=v.dataset.spImageField;if(!S||!Object.hasOwn(o.fields,S))continue;let R=r.createElement("span");R.style.display="contents",v.replaceWith(R),h.push({target:R,field:S,kind:o.fields[S],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(R)}let y=new Set([s]);for(let v of d){y.add(v);for(let S of jT(v,s))y.add(S)}for(let v of y)if(!d.includes(v))for(let S of Array.from(v.children))y.has(S)||S.setAttribute("inert",""),S!==a&&S.setAttribute(S.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=Vpe(e,b);function w(v,S,R){return mY(e,v,C=>{let I=r.createComment("");C.before(I),b.set(C,I),S===a?zT(C,a,null):zT(C,S.parentNode,S);let P=fY(C,R.slice(-1));return()=>{P(),b.delete(C),e.contains(C)&&zT(C,e,I),I.remove()}})}let _=[w(".is-root-container",a,g),w(".editor-visual-editor__post-title-wrapper",f,m)];return u&&_.push(mY(e,".editor-visual-editor__post-title-wrapper > h1",v=>fY(v,[u],!1))),o&&o.mount(h),()=>{_.forEach(v=>v()),x(),s.remove()}}function Upe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(zpe))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function s1(e,t,n,o=!1,r){let i=UT(e,n);return i?.render(t,o,r),i?.dispose}function UT(e,t){let n=e.ownerDocument;if(n===document)return;let o=n.defaultView?.frameElement,r=o instanceof HTMLIFrameElement?o.style:void 0,i=r?.backgroundColor;r&&!i&&(r.backgroundColor="Canvas");let s,a=t.length,d;function c(v,S=!1,R){d=()=>{s?.(),s=v?Fpe(e,v,S,R):void 0},f()}let u=!1;function f(){a||u||(d?.(),d=void 0)}function m(){a--,f()}function g(v){u=v.type==="compositionstart",u||setTimeout(f)}n.addEventListener("compositionstart",g),n.addEventListener("compositionend",g);let h=n.createElement("style");h.textContent=jpe+`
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
	`,t.length>0&&(h.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(h);let y,b=t.map(v=>{let S=n.createElement("link");return S.rel="stylesheet",S.href=v,S.onload=()=>{y??=Upe(n),m()},S.onerror=m,n.head.append(S),S}),x=t.length>0&&!e.classList.contains("spacepress-app");x&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",g),n.removeEventListener("compositionend",g),d=void 0,s?.(),h.remove(),r&&!i&&(r.backgroundColor=""),y?.(),x&&e.classList.remove("spacepress-app");for(let v of b)v.onload=v.onerror=null,v.remove()}function _(v,S){return v===e&&S.length===t.length&&S.every((R,C)=>R===t[C])}return{matches:_,render:c,dispose:w}}function a1(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var gY,Bpe,jpe,zpe,l1=p(()=>{"use strict";gY=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));Bpe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;jpe=`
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
`,zpe=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function $T(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function pg(e){return $T(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Wpe(e){return $T(e)?pg({...pg(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function yY({postType:e,postId:t,slot:n,interact:o}){let r=(0,u1.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:u,writable:f,loaded:m}=(0,u1.useSelect)(b=>{let x=b(c1.store),w=x.getEntityRecord("postType",e,t),_=x.getEntityRecordEdits("postType",e,t)?.meta,v=w&&"meta"in w&&$T(w.meta)?w.meta:void 0,S=_&&Object.hasOwn(_,i)?_[i]:v?.[i],R=s==="media"&&typeof S=="number"&&S>0?x.getEntityRecord("postType","attachment",S):null;return{loaded:!!v,value:S,attachment:R,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?Wpe(u):pg(c):pg(d),h=i1(g.src),y=h&&(0,p1.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,WT.createPortal)(y,a):(0,p1.jsx)(yT,{allowedTypes:["image"],render:({open:b})=>(0,WT.createPortal)((0,p1.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,d1.__)("Replace image","spacepress-admin"):(0,d1.__)("Add image","spacepress-admin"),children:y||(0,d1.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!i1(x.url))return;let w=r.select(xY.store),_=r.select(c1.store);if(!a.isConnected||w.getCurrentPostType()!==e||String(w.getCurrentPostId())!==t||_.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=_.getEntityRecordEdits("postType",e,t)?.meta,{width:S,height:R}=pg(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof S=="number"&&{width:S},...typeof R=="number"&&{height:R}};r.dispatch(c1.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var WT,u1,c1,xY,d1,p1,wY=p(()=>{"use strict";WT=l(Ne(),1),u1=l(Te(),1),c1=l(vt(),1),xY=l(Kr(),1),d1=l(Pe(),1);Fv();l1();p1=l(E(),1)});import{speak as SY}from"@wordpress/a11y";function GT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function ug(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!GT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function $pe({target:e,source:t,position:n,finish:o}){let r=(0,Zr.useSelect)(us.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Zr.useDispatch)(us.store),{setIsInserterOpened:c}=(0,Zr.useDispatch)(f1.store),u=(0,Zr.useSelect)(y=>ug(y(us.store),e,t,n),[e,t,n]);if(!u)return null;function f(){let y=ug(r,e,t,n);y&&(o(),t?(a([t],r.getBlockRootClientId(t),y.root,y.index),d(t),SY((0,Mn.__)("Block moved.","spacepress-admin"))):c({rootClientId:y.root,insertionIndex:y.index}))}let m=()=>void s(u.root,u.marker),g=()=>void i(),h={before:t?(0,Mn.__)("Move before","spacepress-admin"):(0,Mn.__)("Insert before","spacepress-admin"),inside:t?(0,Mn.__)("Move inside","spacepress-admin"):(0,Mn.__)("Insert inside","spacepress-admin"),after:t?(0,Mn.__)("Move after","spacepress-admin"):(0,Mn.__)("Insert after","spacepress-admin")};return(0,Un.jsx)(wi.MenuItem,{icon:{before:jr,inside:PC,after:Ki}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function vY({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Zr.useDispatch)(us.store),i=(0,Zr.useSelect)(d=>d(us.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,zp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Un.jsxs)(wi.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,Mn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Un.jsx)(us.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function _Y(){let[e,t]=(0,zp.useState)(null),[n,o]=(0,zp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Zr.useDispatch)(us.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Zr.useDispatch)(f1.store),d=(0,Zr.useSelect)(x=>x(f1.store).isInserterOpened(),[]),{target:c,parent:u,children:f,canMove:m,validSource:g}=(0,Zr.useSelect)(x=>{let w=x(us.store),_=w.getSelectedBlockClientId(),v=R=>w.getBlockEditingMode(R)!=="disabled",S=_&&v(_)?_:null;return{target:S,parent:S&&w.getBlockParents(S,!0).find(v),children:S&&n&&!w.areInnerBlocksControlled(S)?w.getBlockOrder(S):null,canMove:n&&S&&GT(w,S),validSource:!e||GT(w,e)}},[e,n]);(0,zp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function y(){t(null),h()}function b(x){h(),r(x)}return(0,Un.jsx)(wi.DropdownMenu,{label:e?(0,Mn.__)("Place block","spacepress-admin"):(0,Mn.__)("Block placement","spacepress-admin"),text:e?(0,Mn.__)("Place","spacepress-admin"):void 0,icon:rw,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Un.jsxs)(Un.Fragment,{children:[c&&c!==e&&(0,Un.jsxs)(wi.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Un.jsx)($pe,{target:c,source:e,position:x,finish:y},x)),!e&&m&&(0,Un.jsx)(wi.MenuItem,{icon:rw,info:(0,Mn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),SY((0,Mn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Mn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Un.jsx)(wi.MenuItem,{onClick:()=>{y(),r(e)},children:(0,Mn.__)("Cancel move","spacepress-admin")}),(0,Un.jsxs)(wi.MenuGroup,{label:(0,Mn.__)("Select","spacepress-admin"),children:[u&&(0,Un.jsx)(vY,{id:u,choose:b}),f?.map((x,w)=>(0,Un.jsx)(vY,{id:x,index:w,choose:b},x)),(0,Un.jsx)(wi.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,Mn.__)("Open List View","spacepress-admin")})]})]})})}var zp,us,wi,Zr,f1,Mn,Un,qT=p(()=>{"use strict";zp=l(H(),1),us=l(nn(),1),wi=l(nt(),1),Zr=l(Te(),1),f1=l(Kr(),1),Mn=l(Pe(),1);qe();Un=l(E(),1)});var vi=yt((DJe,kY)=>{"use strict";kY.exports=window.wp.blocks});function Gpe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function RY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,Up.useState)(null),[s,a]=(0,Up.useState)(null),d=(0,Wp.useSelect)(m1.store),{selectBlock:c,duplicateBlocks:u,mergeBlocks:f}=(0,Wp.useDispatch)(m1.store),{setIsListViewOpened:m}=(0,Wp.useDispatch)(YT.store),{order:g,current:h,multiple:y,canDuplicate:b,listOpen:x}=(0,Wp.useSelect)(v=>{let S=v(m1.store),R=S.getBlockOrder(),C=S.getSelectedBlockClientId(),P=[C&&S.getBlockHierarchyRootClientId(C),s,R[n??0],R[0]].find(k=>k!=null&&R.includes(k)),O=P&&S.getBlockName(P);return{order:R,current:P,multiple:S.hasMultiSelection(),canDuplicate:O&&S.getBlockEditingMode(P)==="default"&&(0,g1.hasBlockSupport)(O,"multiple",!0)&&S.canInsertBlockType(O,""),listOpen:v(YT.store).isListViewOpened()}},[s,n]),w=(r??t)&&!y;if((0,Up.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,Up.useLayoutEffect)(()=>{if(!w||!h)return;let v=e.ownerDocument,S=v.createElement("style"),R='[data-block="'+CSS.escape(h)+'"]';S.textContent=`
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
			`),v.head.append(S),e.dataset.spFocus=t?"deck":"section";let C=I=>{if(I.defaultPrevented||I.isComposing||I.key!=="Backspace"&&I.key!=="Delete")return;let P=I.key==="Backspace",O=P?-1:1;if(!d.getAdjacentBlockClientId(h,O))return;let k=Gpe(v,P);if(!k||k!==h&&d.getBlockRootClientId(k)!==h)return;let N=k!==h&&d.getAdjacentBlockClientId(k,O);if(N&&P)return;I.preventDefault();let M=d.getBlockName(k);N&&M&&d.canRemoveBlock(k)&&d.canRemoveBlock(N)&&(0,g1.getBlockType)(M)?.merge&&f(k,N)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),S.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,h,w,t,d,f]),!h||g.length<2&&!w&&!t)return null;let _=g.indexOf(h);return(0,Jr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,Jr.jsx)(ct,{variant:"minimal",tone:"neutral",icon:CC,label:t?(0,fs.__)("Focus slide","spacepress-admin"):(0,fs.__)("Focus section","spacepress-admin"),"aria-pressed":w,disabled:y,onClick:()=>i(!w)}),w&&(0,Jr.jsxs)(Jr.Fragment,{children:[(0,Jr.jsx)(ct,{variant:"minimal",tone:"neutral",icon:gc,label:t?(0,fs.__)("Previous slide","spacepress-admin"):(0,fs.__)("Previous section","spacepress-admin"),disabled:_===0,onClick:()=>void c(g[_-1],null)}),(0,Jr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,fs.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,Jr.jsxs)("span",{"aria-live":"polite",children:[_+1," / ",g.length]})}),(0,Jr.jsx)(ct,{variant:"minimal",tone:"neutral",icon:jf,label:t?(0,fs.__)("Next slide","spacepress-admin"):(0,fs.__)("Next section","spacepress-admin"),disabled:_===g.length-1,onClick:()=>void c(g[_+1],null)}),o&&b&&(0,Jr.jsx)(ct,{variant:"minimal",tone:"neutral",icon:n5,label:t?(0,fs.__)("Duplicate slide","spacepress-admin"):(0,fs.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([h])})]})]})}var Up,m1,g1,Wp,YT,fs,Jr,CY=p(()=>{"use strict";Up=l(H(),1),m1=l(nn(),1),g1=l(vi(),1),Wp=l(Te(),1),YT=l(Kr(),1),fs=l(Pe(),1);qe();cn();Jr=l(E(),1)});var fg=yt((FJe,EY)=>{"use strict";EY.exports=window.wp.preferences});function x1(e){return(0,b1.useSelect)(t=>!!t(KT.store).get(Gp,e),[e])}function IY(e,t,n,o){let[r,i]=(0,ma.useState)("design"),[s,a]=(0,ma.useState)(!1);(0,ma.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function u(m){m!=="interact"&&i(m),a(m==="interact")}(0,ma.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,ma.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=qpe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=x1("markFields");return(0,ma.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:u,exit:()=>a(!1)}}function NY({mode:e,choose:t}){let n={content:{icon:R5,title:(0,fa.__)("Content","spacepress-admin"),info:(0,fa.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:nl,title:(0,fa.__)("Design","spacepress-admin"),info:(0,fa.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:op,title:(0,fa.__)("Interact","spacepress-admin"),info:(0,fa.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,$p.jsx)(Cl.DropdownMenu,{label:(0,fa.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:lr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,$p.jsx)(Cl.MenuGroup,{children:["content","design","interact"].map(r=>(0,$p.jsx)(Cl.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function MY({body:e,exit:t}){return(0,ma.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,$p.jsx)("div",{className:"spacepress-interact-exit",children:(0,$p.jsx)(Cl.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,fa.__)("Back to editing","spacepress-admin")})})}var ma,Cl,fa,b1,KT,$p,Gp,Uc,TY,PY,h1,qpe,XT=p(()=>{"use strict";ma=l(H(),1),Cl=l(nt(),1),fa=l(Pe(),1);qe();b1=l(Te(),1),KT=l(fg(),1),$p=l(E(),1),Gp="spacepress-admin";(0,b1.dispatch)(KT.store).setDefaults(Gp,{markFields:!0,pageStyles:!0});Uc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",TY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",PY="[data-sp-shared][data-sp-shared]",h1=":not(:focus-visible, :hover, [data-sp-revealed])",qpe=`
	${Uc} [data-sp-edit] { cursor: text }
	${Uc} :is([data-sp-edit], [data-sp-edit-media], ${TY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${Uc} :is([data-sp-edit], [data-sp-edit-media])${h1},
	body[data-sp-mark-fields] ${Uc} ${TY}${h1} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${Uc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${h1} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${Uc} ${PY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${Uc} ${PY}${h1} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function ZT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function DY(e,t){return t.isValid&&ZT(e,t.clientId)&&(0,Vo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>DY(e,n))}function AY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>ZT(e,i)))return{};let o=new Set(t.filter(i=>(0,Vo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Vo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&DY(e,s)&&e.getBlockParents(i).every(a=>ZT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function OY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Vo.createBlock)(e,o)}function BY(e){let[t,n]=(0,Wc.useState)(!1),[o]=(0,Wc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(ct,{variant:"minimal",tone:"neutral",icon:tp,label:(0,ga.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,_n.jsx)(Ype,{names:o,...e,close:()=>n(!1)})]}):null}function Ype({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,Wc.useState)(""),[s,a]=(0,Wc.useState)(),d=(0,mg.useSelect)(qp.store),{insertBlocks:c}=(0,mg.useDispatch)(qp.store),u=(0,mg.useSelect)(b=>AY(b(qp.store),e),[e]),f=Object.entries(u).flatMap(([b,x])=>{let w=(0,Vo.getBlockType)(b);if(!w)return[];let _=x&&(Vo.getBlockLabel??Vo.__experimentalGetBlockLabel)(w,x.attributes,"list-view"),v=w.title;return[v,_].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:_,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,Wc.useMemo)(()=>m&&OY(m.name,m.block),[m?.name,m?.block]),h=(0,LY.useRefEffect)(b=>a1(b,".block-editor-block-preview__content iframe",x=>s1(x,t,n,!0)),[t,n]);function y(){let b=AY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:w}=d.getBlockInsertionPoint(),_=OY(m.name,b[m.name]);o(),c([(0,Vo.cloneSanitizedBlock)(_)],x,w,!0,null)}return(0,_n.jsx)(Yp.Modal,{title:(0,ga.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,_n.jsxs)("div",{className:"spacepress-components",children:[(0,_n.jsxs)("div",{className:"spacepress-components__browse",children:[(0,_n.jsx)(Yp.SearchControl,{label:(0,ga.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,_n.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:w})=>(0,_n.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,w&&w!==x&&(0,_n.jsx)("span",{children:w})]},b))})]}),g?(0,_n.jsxs)("div",{className:"spacepress-components__detail",children:[(0,_n.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,_n.jsx)(qp.BlockPreview,{blocks:g},m.name)}),(0,_n.jsx)(Yp.Button,{variant:"primary",onClick:y,children:(0,ga.sprintf)((0,ga.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,_n.jsx)("p",{role:"status",children:r?(0,ga.__)("No matching components.","spacepress-admin"):(0,ga.__)("No components can be inserted here.","spacepress-admin")})]})})}var Wc,qp,Vo,LY,Yp,mg,ga,_n,VY=p(()=>{"use strict";Wc=l(H(),1),qp=l(nn(),1),Vo=l(vi(),1),LY=l(ar(),1);l1();Yp=l(nt(),1),mg=l(Te(),1),ga=l(Pe(),1);qe();cn();_n=l(E(),1)});import{errorMessage as Kpe}from"@spacepress-admin/admin-toolkit";function FY({postId:e,postType:t}){let[n,o]=(0,$c.useState)(!1);return t!=="page"?null:(0,An.jsxs)(An.Fragment,{children:[(0,An.jsx)(ct,{variant:"minimal",tone:"neutral",icon:Ks,label:(0,Qr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,An.jsx)(Xpe,{postId:e,close:()=>o(!1)},e)]})}function Xpe({postId:e,close:t}){let[n,o]=(0,$c.useState)(""),[r,i]=(0,$c.useState)(""),[s,a]=(0,$c.useState)(!1),[d,c]=(0,$c.useState)(""),[u,f]=(0,$c.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,HY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(Kpe(g,(0,Qr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,An.jsx)(ms.Modal,{title:u?(0,Qr.__)("Draft created","spacepress-admin"):(0,Qr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,An.jsxs)(An.Fragment,{children:[(0,An.jsx)("p",{children:(0,Qr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,An.jsx)(ms.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Qr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,An.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,An.jsx)("p",{children:(0,Qr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,An.jsx)(ms.Notice,{status:"error",isDismissible:!1,children:d}),(0,An.jsx)(ms.TextControl,{label:(0,Qr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,An.jsx)(ms.TextControl,{label:(0,Qr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Qr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,An.jsx)(ms.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Qr.__)("Create draft","spacepress-admin")})]})})}var $c,HY,ms,Qr,An,jY=p(()=>{"use strict";$c=l(H(),1),HY=l(lo(),1),ms=l(nt(),1);qe();Qr=l(Pe(),1);cn();An=l(E(),1)});import{SiteIconBackButton as Zpe}from"@spacepress-admin/admin-toolkit";function QT(){if(gi()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(bl()??"/")}function UY({postType:e}){let t=Ap();return(0,zY.useSelect)(o=>!!o(Oe).getDashboardContext().inplace,[])?(0,y1.jsx)(bt,{icon:Xi,label:(0,JT.__)("Back to page","spacepress-admin"),onClick:QT}):t?t.compact?(0,y1.jsx)(bt,{icon:Xi,label:(0,JT.__)("Go back","spacepress-admin"),onClick:()=>Dc("admin")}):null:(0,y1.jsx)(Zpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!Lv()})}var zY,JT,y1,eP=p(()=>{"use strict";zY=l(Te(),1),JT=l(Pe(),1);qe();sa();Iv();eg();oo();Lo();ps();y1=l(E(),1)});import{unlock as YY}from"@spacepress-admin/admin-toolkit";function ZY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function $Y(e,t){return ZY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function JY(e,t,n){let o=(0,gs.useSelect)(A=>A(Oe).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,On.useState)(null),[a,d]=(0,On.useState)(null),c=x1("pageStyles"),[u,f]=(0,On.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,gs.useSelect)(A=>{let F=m&&A(KY.store).getEntityRecord("postType",e,t);return{status:F&&"status"in F?F.status:void 0,slug:F&&"slug"in F?F.slug:void 0}},[m,e,t]),y=m&&u?.postId===t&&u.postType===e?u:null,b=(0,On.useMemo)(()=>y?.styles.length?y.styles:r?.styles??eue,[y,r]);(0,On.useEffect)(()=>{if(!m)return;let A=new AbortController;return(0,GY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:A.signal}).then(F=>{A.signal.aborted||f(F)}).catch(()=>{A.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>A.abort()},[t,e,m,g,h]);let x=(0,On.useRef)(null),w=(0,gs.useSelect)(A=>{if(r?.block==null||x.current===r)return null;let F=A(Si.store);return F.getCurrentPostType()!==e||String(F.getCurrentPostId())!==t?null:A(w1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:_}=(0,gs.useDispatch)(w1.store),v=(0,gs.useSelect)(A=>{let F=A(w1.store);return!n&&e==="sp_tsx_page"&&!F.hasSelectedBlock()?F.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:S}=(0,gs.useDispatch)(Jpe),{on:R}=dn(),C=(0,On.useRef)(null);(0,On.useEffect)(()=>{!v||C.current===t||(C.current=t,_(v,null),!R&&window.matchMedia("(min-width: 782px)").matches&&S("core","edit-post/block"))},[v,t,_,S,R]);let[I,P]=(0,On.useState)([]),O=(0,On.useRef)(void 0);(0,On.useLayoutEffect)(()=>{if(P([]),!i||!c||!y&&!r){O.current?.dispose(),O.current=void 0;return}O.current?.matches(i,b)||(O.current?.dispose(),O.current=UT(i,b)),O.current?.render(y?.layout,!1,y?.imageFields?{fields:y.imageFields,mount:P}:void 0)},[i,r,y,c,b]);let k=(0,On.useRef)(null),N=(0,On.useRef)(null),M=(0,Kp.useRefEffect)(A=>()=>{O.current?.dispose(),O.current=void 0;let D=Array.from(A.querySelectorAll(".is-root-container > [data-block]")).findIndex(V=>V.matches(".is-selected, .has-child-selected"));N.current=D<0?null:D},[]),L=(0,Kp.useRefEffect)(A=>{if(!(!y&&!r))return a1(A,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',F=>{let D=c?s1(F,y?.layout,b):void 0,V=N.current??r?.block??null;k.current=V;let B=V===null?void 0:$Y(F,V);return()=>{B?.(),D?.()}})},[c,r,y,b]),T=(0,Kp.useRefEffect)(A=>{let F=k.current;if(F!=null)return k.current=null,$Y(A,F);if(r?.block==null||x.current===r)return;let D=()=>{x.current=r};return ZY(A,()=>y&&w?A.querySelector('[data-block="'+w+'"]'):null,V=>{V.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),D(),w&&_(w,null)},D)},[r,y,w,_]);return{page:r,site:y,pageStyles:b,images:I,body:i,setBody:s,deck:a===r,styleRef:M,focusRef:T,revisionsRef:L}}function QY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=dn(),d=(0,Kp.useViewportMatch)("medium"),c=(0,gs.useSelect)(g=>YY(g(Si.store)).isRevisionsMode(),[]),u=x1("pageStyles"),{toggle:f}=(0,gs.useDispatch)(XY.store),m=!!t?.layout||n.length>0;return(0,Gt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,El.__)("Page editing","spacepress-admin"),children:[e?(0,Gt.jsx)(ct,{variant:"minimal",tone:"neutral",icon:Xi,label:(0,El.__)("Back to page","spacepress-admin"),onClick:QT}):s,a.available&&!c&&(d?(0,Gt.jsx)(qY.Button,{size:"compact",onClick:a.showStudio,children:(0,El.__)("Back to Space Canvas","spacepress-admin")}):(0,Gt.jsx)(ct,{variant:"minimal",tone:"neutral",icon:qs,label:(0,El.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Gt.jsx)(NY,{...i}),!d&&!c&&(0,Gt.jsxs)(Gt.Fragment,{children:[(0,Gt.jsx)(Si.EditorHistoryUndo,{size:"compact"}),(0,Gt.jsx)(Si.EditorHistoryRedo,{size:"compact"})]}),(0,Gt.jsxs)(Qpe,{children:[i.mode==="content"&&(0,Gt.jsx)(WY,{scope:Gp,name:"markFields",label:(0,El.__)("Mark editable text","spacepress-admin")}),m&&(0,Gt.jsx)(WY,{scope:Gp,name:"pageStyles",label:(0,El.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Gt.jsx)(ct,{variant:"minimal",tone:"neutral",icon:cp,label:(0,El.__)("Use page styles","spacepress-admin"),"aria-pressed":u,onClick:()=>void f(Gp,"pageStyles")}),e&&o&&!i.fixed&&(0,Gt.jsx)(RY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Gt.jsxs)(Gt.Fragment,{children:[o&&(0,Gt.jsx)(BY,{layout:t?.layout,styles:n}),(0,Gt.jsx)(_Y,{})]}),t?.canCopyPage&&(0,Gt.jsx)(FY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Gt.jsx)(Cq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Gt.jsx)(Si.PostLastRevision,{})]})}var On,GY,qY,Si,w1,gs,KY,Kp,El,XY,Gt,Jpe,WY,Qpe,eue,eK=p(()=>{"use strict";On=l(H(),1),GY=l(lo(),1);l1();qT();CY();XT();VY();zv();jY();eP();Xr();qY=l(nt(),1);cn();qe();Si=l(Kr(),1),w1=l(nn(),1),gs=l(Te(),1),KY=l(vt(),1),Kp=l(ar(),1),El=l(Pe(),1),XY=l(fg(),1);oo();Gt=l(E(),1),{interfaceStore:Jpe,MoreMenuPreferenceItem:WY,ViewMoreMenuGroup:Qpe}=YY(Si.privateApis);eue=[]});var nK=yt((wQe,tK)=>{"use strict";tK.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function Gc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?ha.get(kt(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>Gc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&v1 in t.meta&&(o.meta={...t.meta,[v1]:n.document});for(let[i,s]of Object.entries(n.params))if(iK.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?qc(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function nue(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>iK.includes(i)||i.startsWith("c_"))?ha.set(kt(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):ha.delete(kt(e,t.id))}function R1(e,t){ha.clear();let n=e.select(Xp.store);for(let o of t){if(!o.params||o.stale)continue;let r=Ho(o);ha.set(kt(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Xp.store).receiveEntityRecords("postType",r,[Gc(r,i)])}}function hg(e){let t=gg();if(ha.clear(),!e)return;let n=e.select(Xp.store);for(let o of t){let r=Ho(o);n.hasEntityRecord("postType",r,o.id)&&(0,S1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Xp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Xp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var S1,_1,Xp,Zp,k1,tue,rK,v1,iK,ha,gg,Ho,Jp,qc,oK,tP,sK,C1=p(()=>{"use strict";S1=l(lo(),1),_1=l(vi(),1),Xp=l(vt(),1);Lo();Zp={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},k1=Object.fromEntries(Object.entries(Zp).map(([e,t])=>[t,e])),tue=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,rK=/"_rev":"(?:[^"\\]|\\.)*"/,v1="_crdt_document",iK=["title","content","excerpt"],ha=new Map,gg=()=>Array.from(ha.values()),Ho=e=>k1[e.rest],Jp=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,qc=(e,t)=>typeof t=="string"?e.replace(rK,()=>'"_rev":'+JSON.stringify(t)):e;oK=e=>(0,_1.serialize)((0,_1.parse)(e.replace(rK,'"_rev":""'))),tP=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||oK(e)===oK(t));S1.default.use((e,t)=>{let n=ha.size&&!e.bare?tue.exec(e.path??""):null;if(!n)return t(e);let o=k1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(u=>Gc(o,u)):Gc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(u=>Gc(o,u)):Gc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?ha.get(kt(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if(tP(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(nue(o,s,i,a),Gc(o,a)))});sK=({rest:e,id:t})=>(0,S1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function oue(e,t){let n=lK.get(e);if(n?.content===t)return n.text;let o=pK((0,bg.__unstableSerializeAndClean)((0,bg.parse)(t)));return lK.set(e,{content:t,text:o}),o}function Yc(e,t,n,o,r){let i=e.select(E1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,bg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function T1(e,t,n){let o=e.select(E1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=kt(t,n),{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=cK.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;cK.set(s,d);let u=Object.entries(i).filter(([f,m])=>{let g=Jp(r[f]);if(f!=="content")return(0,dK.default)(aK(g),aK(m));let h=Yc(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&pK(h)===oue(s,g)});u.length&&e.dispatch(E1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(u))}var bg,E1,dK,aK,pK,lK,cK,xg=p(()=>{"use strict";bg=l(vi(),1),E1=l(vt(),1),dK=l(nK(),1);Lo();C1();aK=e=>{if(!e||typeof e!="object")return e;let{[v1]:t,...n}=e;return n},pK=e=>qc(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),lK=new Map;cK=new Map});import{useNavigate as rue}from"@wordpress/route";import{errorMessage as iue}from"@spacepress-admin/admin-toolkit";function gK({close:e}){let t=(0,Kc.useRegistry)(),n=rue(),{createSuccessNotice:o}=(0,Kc.useDispatch)(mK.store),{clearEntityRecordEdits:r}=(0,Kc.useDispatch)(N1.store),i=(0,Kc.useSelect)(y=>y(N1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:y,name:b,key:x,title:w})=>y==="postType"&&x!==void 0&&Object.hasOwn(uK,b)?[{name:b,key:x,title:w||(0,fr.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,P1.useState)(""),[u,f]=(0,P1.useState)(!1),[m,g]=(0,P1.useState)("");async function h(){if(!(u||!s.length)){f(!0),g("");try{let y=t.select(N1.store),{id:b}=await(0,I1.default)({path:fK,method:"POST",data:{title:d.trim()}});for(let{name:x,key:w}of s){let _=y.getEntityRecordNonTransientEdits("postType",x,w),v="content"in _?{..._,content:Yc(t,x,w,_.content,Tn(x))}:_;await(0,I1.default)({path:`/wp/v2/${uK[x]}/${w}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,I1.default)({path:`${fK}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:w}of s)Tn(x)||(bi.delete(x+"/"+w),r("postType",x,w))}),e(),s.some(({name:x})=>Tn(x))){o((0,fr.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(y){g(iue(y,(0,fr.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,_i.jsx)(Tl.Modal,{title:(0,fr.__)("Share for review","spacepress-admin"),onRequestClose:()=>{u||e()},isDismissible:!u,children:(0,_i.jsxs)("form",{className:"spacepress-share-review",onSubmit:y=>{y.preventDefault(),h()},children:[(0,_i.jsx)("p",{children:(0,fr.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,_i.jsx)("ul",{children:s.map(y=>(0,_i.jsx)("li",{children:y.title},y.name+y.key))}),a>0&&(0,_i.jsx)("p",{children:(0,fr.sprintf)((0,fr._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,_i.jsx)(Tl.Notice,{status:"error",isDismissible:!1,children:m}),(0,_i.jsx)(Tl.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,fr.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,fr.__)("June programme","spacepress-admin"),disabled:u}),(0,_i.jsx)(Tl.Button,{type:"submit",variant:"primary",isBusy:u,disabled:u||!s.length,children:(0,fr.__)("Share","spacepress-admin")})]})})}var P1,I1,Tl,N1,Kc,fr,mK,_i,uK,fK,hK=p(()=>{"use strict";P1=l(H(),1),I1=l(lo(),1),Tl=l(nt(),1),N1=l(vt(),1),Kc=l(Te(),1),fr=l(Pe(),1),mK=l(xo(),1);Cr();xg();Lo();_i=l(E(),1),uK={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},fK="/spacepress-admin/v1/reviews"});import{unlock as sue}from"@spacepress-admin/admin-toolkit";function vK(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function bK(e){let t=String(e.id);return{key:kt("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,yK.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,wK.__)("(no title)","spacepress-admin"),path:vK(e.link,e.status),saved:e.modified_gmt??""}}function SK({postType:e,postId:t},n,o){let r=n&&Pl(e),i=(0,Qp.useRegistry)(),[s,a]=(0,mr.useState)(1),[d,c]=(0,mr.useState)(""),u=kt(e,t),[{react:f,unused:m},g]=(0,mr.useState)({react:[],unused:[]}),{records:h,more:y,loading:b}=(0,Qp.useSelect)(C=>{let I=[];if(!r)return{records:I,more:!1,loading:!1};let P=C(yg.store),O=T=>["postType","page",T],k=nP,N=!1;for(let T=1;T<=s;T++)k={...nP,page:T,...m.length&&{exclude:m},...d&&{search:d}},I.push(...P.getEntityRecords(...O(k))??[]),N||=!P.hasFinishedResolution("getEntityRecords",O(k));let M=new Set(I.map(({id:T})=>T));for(let T of[u,...o]){let A=T.startsWith("page/")?Number(T.slice(5)):0,F=A&&!M.has(A)&&P.getEntityRecord("postType","page",A);F&&I.push(F)}let L=sue(P).getEntityRecordsPermissions("postType","page",I.map(({id:T})=>T));return{records:I.filter((T,A)=>L[A]?.update),more:(P.getEntityRecordsTotalPages(...O(k))??1)>s,loading:N}},[r,s,d,u,o,m]),[x,w]=(0,mr.useState)(0);(0,mr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,oP.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:I,unused:P})=>g({react:I,unused:P}),()=>{}),()=>C.abort()},[r,x]);let _=(0,Qp.useSelect)(C=>{let I=Pl(e)&&C(yg.store).getEntityRecord("postType",e,t);return I&&"modified_gmt"in I?String(I.modified_gmt):""},[e,t]),v=(0,mr.useMemo)(()=>{let C=[];for(let I of h)m.includes(I.id)||C.push(bK(I));for(let{path:I,title:P,id:O,link:k}of f)C.push({key:O===null?"route:"+I:kt(M1,O),postType:M1,id:O===null?null:String(O),title:P,link:k,path:vK(k,"publish"),status:"publish",saved:""});return C.map(I=>I.key===u&&_?{...I,saved:_}:I).sort(lue)},[h,f,m,u,_]),S=(0,mr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let I=f.find(({link:O})=>O===C.link)?.path,P=await(0,oP.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:I}});return w(O=>O+1),{postType:P.postType,postId:String(P.id)}},[f]),R=(0,mr.useCallback)(async C=>{let I=N=>N.path!==null&&wg(N.path)===wg(C),P=v.find(I),O=C.split("/").filter(Boolean).pop();return P||!O?P:(await i.resolveSelect(yg.store).getEntityRecords("postType","page",{...nP,slug:O}))?.map(bK).find(I)},[v,i]);return{pages:v,resolve:S,find:R,loading:b,more:y,loadMore:()=>a(C=>C+1),search:(0,xK.useDebounce)(C=>{c(C),a(1)},250)}}function _K(){let e=(0,Qp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(yg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?kt(M1,s):kt(r,i))}return Array.from(n).sort().join("|")},[]);return(0,mr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var mr,oP,yg,Qp,xK,yK,wK,M1,Pl,aue,nP,wg,lue,A1=p(()=>{"use strict";mr=l(H(),1),oP=l(lo(),1),yg=l(vt(),1),Qp=l(Te(),1),xK=l(ar(),1),yK=l(Sv(),1),wK=l(Pe(),1);Lo();M1="sp_tsx_page",Pl=e=>e==="page"||e===M1,aue=50,nP={per_page:aue,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};wg=e=>e.replace(/\/*$/,"/"),lue=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as cue}from"@wordpress/route";import{errorMessage as due,useRouter as pue}from"@spacepress-admin/admin-toolkit";function uue(e,t,n){let o=(0,Xc.useRegistry)(),r=(0,gr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,gr.useEffect)(()=>{if(!e)return;let i=o.select(vg.store),s=(c,u)=>Object.keys({...c,...u}).every(f=>c[f]===u[f]||typeof c[f]=="function"&&typeof u[f]=="string"),a=({name:c,id:u})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,u)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,u)}};for(let c of bi.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:u,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||Tn(u)||bi.has(u+"/"+f))continue;let m={name:u,id:f},g=a(m);bi.set(u+"/"+f,{record:m,...g,base:kK(g.saved)})}for(let c of bi.values()){let{edits:u,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=kK(m.saved)),!(s(u,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,vg.store)},[e,o])}function TK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Pl(i),d=_K(),c=SK(e,a,d),{pages:u,resolve:f}=c,[m,g]=(0,gr.useState)(null),h=(0,Xc.useRegistry)(),y=pue(),b=cue(),{createErrorNotice:x,createInfoNotice:w}=(0,Xc.useDispatch)(EK.store),_=kt(i,s),v=(0,gr.useCallback)(async k=>{let N=r(k.postType,k.postId);$G(y.state.location.pathname,y.buildLocation({to:N}).pathname),await b({to:N,viewTransition:!1})},[r,b,y]),S=(0,gr.useCallback)(async k=>{if(k.key!==_){g(k.key);try{await v(await f(k))}catch(N){x(due(N,(0,Sg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[_,v,f,x]),R=(0,gr.useCallback)(()=>{let k=h.select(vg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return ZG(_,k);let N=h.select(CK.store);JG(_,t,k,M=>N.getBlockAttributes(M))},[t,_,i,s,n,h]);(0,gr.useEffect)(()=>a?Dv(R):void 0,[a,R]);let C=({name:k,id:N})=>{if(k!=="sp_tsx_text")return Pl(k)?{postType:k,postId:String(N)}:null;let M=window.spComponentText?.page?.(Number(N));return M?{postType:"sp_tsx_page",postId:String(M)}:null},I=(0,Xc.useSelect)(k=>{let N=a&&k(vg.store).getEntityRecord("postType",i,s);return N&&typeof N=="object"&&"tsxShared"in N&&Array.isArray(N.tsxShared)?N.tsxShared:void 0},[a,i,s]),P=k=>{let N=u.find(M=>M.key===kt(k.postType,k.postId))?.title;v(k).then(()=>{N&&w((0,Sg.sprintf)((0,Sg.__)("Showing the change on %s","spacepress-admin"),N),{type:"snackbar",id:"sp-undo-page"})})},O=(0,gr.useRef)(P);return O.current=P,(0,gr.useEffect)(()=>a?PI(k=>{let[N,M]=k.split("/");k!==_&&Pl(N)&&O.current({postType:N,postId:M})}):void 0,[a,_]),uue(a,k=>{if(k.name==="sp_tsx_text"&&I?.some(({id:M})=>M===Number(k.id)))return!0;let N=C(k);return!N||kt(N.postType,N.postId)===_},k=>{let N=C(k);N&&P(N)}),{...c,enabled:a,unsaved:d,key:_,opening:m,open:S,capture:R}}var gr,RK,CK,vg,Xc,Sg,EK,kK,PK=p(()=>{"use strict";gr=l(H(),1),RK=l(lo(),1),CK=l(nn(),1),vg=l(vt(),1),Xc=l(Te(),1),Sg=l(Pe(),1),EK=l(xo(),1);Cr();A1();Lo();kK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;RK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!Tn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&bi.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});import{unlock as fue}from"@spacepress-admin/admin-toolkit";var IK,NK,O1,eu,rP=p(()=>{"use strict";IK=l(Kr(),1),{interfaceStore:NK}=fue(IK.privateApis),O1=e=>e(NK).getActiveComplementaryArea("core"),eu=e=>e.dispatch(NK)});function bs(e){let t=e.getBoundingClientRect();return{outer:t,scale:t.width/(e.offsetWidth||1)}}function hue(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(gue,(c,u)=>Number(u)*L1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function bue(e){let t=e.contentDocument?.documentElement;if(!t)return L1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(mue,Math.max(120,Math.ceil(o)))}function iP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,hue(n,i),t(bue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,u=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(u);f.observe(n.body,{childList:!0,subtree:!0}),u();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function MK(e,t,n,o){let[r,i]=(0,_g.useState)(null),[s,a]=(0,_g.useState)(null);return(0,_g.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,u=c.createElement("style");u.dataset.studio="",u.textContent=xue,c.head.append(u);let f=iP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(y),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),y=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(y),f(),u.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var _g,L1,mue,gue,Il,hs,xue,Zc=p(()=>{"use strict";_g=l(H(),1),L1=640,mue=2e4,gue=/(-?\d*\.?\d+)[sld]?vh\b/g,Il=e=>e?.ownerDocument.defaultView?.frameElement;hs="var(--studio-line, 1.5px)",xue=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; touch-action: pan-x pan-y; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${hs} solid var(--studio-blue) !important; outline-offset: calc(${hs} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${hs} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${hs} * 2);
	}
	.is-root-container [data-sp-record] { cursor: pointer; }
	.is-root-container [data-sp-record]:is(:hover, :focus-visible) { outline: 2px solid var(--wp-admin-theme-color, #3858e9); outline-offset: 3px; }
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${hs} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${hs} * 2) !important;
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
	.is-root-container [data-studio-chosen] { outline: ${hs} solid var(--studio-blue) !important; outline-offset: calc(${hs} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	/* Notes have a panel of their own. The page keeps its width while they are open. */
	:root:root { padding-inline-end: 0 !important; min-height: 0 !important; }
	/* A name over a caret covers the line above it. The studio puts a face in the margin. */
	.collaborators-overlay-user-label, .collaborators-overlay-block-label-anchor { display: none !important; }
	.is-root-container [data-studio-noted] { outline: calc(${hs} * 1.3) dashed var(--studio-blue) !important; outline-offset: calc(${hs} * 2) !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function DK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(LK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(Rg)&&Cg(o))?n:[]}function sP(e,t){let n=DK(e);if(n.length)return n.flatMap((r,i)=>sP(r,`${t}.${i}`));let o=ei((Cg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function BK(e){if(e?.matches(".sp-react-island-canvas")){let o=Array.from(e.querySelectorAll(Rg)).filter(r=>{let i=r.getBoundingClientRect();return i.height>0&&i.bottom>0&&i.right>0});if(o.length)return o.map((r,i)=>({key:"heading"+i,element:r,name:r.innerText.replace(/\s+/g," ").trim()})).filter(r=>r.name)}for(;e?.children.length===1&&!e.children[0].matches(Rg);)e=e.children[0];let t=Array.from(e?.children??[]).filter(LK),n=t.filter(Cg);return e&&DK(e).length?sP(e,"drawn"):(n.length?n:t).flatMap((o,r)=>sP(o,"drawn"+r))}function vue(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&aP(o))?n:[]}function lP(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>wue.test(f)&&typeof m=="string"&&ei(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(ei(i));let a=vue(e);if(a.length)return a.flatMap(f=>lP(f,t));let d=ei(aP(e)?.attributes.content)||VK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),u=c&&Cg(c);return s(ei(u?.textContent)||ei(n.alt)||xs(r,!0))}var AK,kg,yue,xs,ei,Rg,wue,Cg,OK,LK,aP,VK,Eg=p(()=>{"use strict";AK=l(vi(),1),kg=l(Pe(),1),yue={"core/paragraph":()=>(0,kg.__)("Text","spacepress-admin"),"core/image":()=>(0,kg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,kg.__)("Buttons","spacepress-admin")},xs=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,kg.__)("Section","spacepress-admin"):yue[e]?.()??(0,AK.getBlockType)(e)?.title??e,ei=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},Rg="h1, h2, h3, h4",wue=/^(title|heading|headline|name)$/i,Cg=e=>e.matches(Rg)?e:e.querySelector(Rg),OK=e=>{let t=Cg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=ei(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},LK=e=>e.getBoundingClientRect().height>0;aP=e=>e.name==="core/heading"&&ei(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??aP(n),void 0),VK=e=>ei(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||VK(n),"")});function jK(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function D1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?ba(dP,o):[];return i.push(...[...ba(".studio-zoom",o),...ba(Sue)].filter(s=>s.left<t.right+tu&&s.right>t.left-tu)),{top:Math.max(r.top,...ba(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+tu,bottom:Math.min(r.bottom,jK(),...i.map(({top:s})=>s))-tu,left:Math.max(r.left,...(n?[]:ba(".studio-outline",o)).map(({right:s})=>s))+tu,right:Math.min(r.right,...(n?[]:ba(dP,o)).map(({left:s})=>s))-tu}}function cP(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function zK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,FK.useSelect)(m=>m(HK.store).getSelectedBlockClientId(),[]),s=(0,ki.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,ki.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,ki.useCallback)(()=>{let m=a.current,{clientId:g,narrow:h}=s.current,y=Il(n),b=g&&n?.querySelector(`[data-block="${g}"]`),x=b&&(b.querySelector("[data-studio-chosen]")??b);if(!n||!t||!y||!x||m.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let{outer:w,scale:_}=bs(y),v=({left:D,right:V,top:B,bottom:$})=>({left:w.left+D*_,right:w.left+V*_,top:w.top+B*_,bottom:w.top+$*_}),S=v(x.getBoundingClientRect()),R=_ue(n,b),{x:C,y:I}=m.point,P=R?v(R):m.mode==="pointer"?v({left:C-2,right:C+2,top:I-12,bottom:I+12}):null,O=ba(".studio-block-tools",t),k={left:Math.min(S.left,...O.map(({left:D})=>D)),right:S.right,top:Math.min(S.top,...O.filter(({bottom:D})=>D<=S.top+2).map(({top:D})=>D)),bottom:S.bottom},N=D1(t,k,h);if(N.bottom-N.top<24)return;let M=m.mode==="field"&&(S.top<N.top||S.bottom>N.bottom)?S.top-N.top-Math.max(0,(N.bottom-N.top-(S.bottom-S.top))/2):m.mode==="pointer"&&P?cP(P.top,P.bottom,N.top,N.bottom,[P.top,P.bottom]):cP(k.top,k.bottom,N.top,N.bottom,P?[P.top,P.bottom]:[k.top,k.top+N.bottom-N.top]),L=k.right-k.left>N.right-N.left?S:k,T=m.mode==="pointer"&&P?P:L,A=cP(T.left,T.right,N.left,N.right,P?[P.left,P.right]:[T.left,T.left+N.right-N.left]);if(A>1&&s.current.makeRoom()&&(A=0),Math.abs(M)<1&&Math.abs(A)<1)return;let F=m.mode==="caret"||h||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:M,left:A,behavior:F?"instant":"smooth"})},[n,t]),c=(0,ki.useCallback)((m,g)=>{let h=a.current;performance.now()<h.quiet||(h.mode=m,clearTimeout(h.timer),h.timer=window.setTimeout(d,g))},[d]);return(0,ki.useEffect)(()=>{let m=a.current;m.browsing=!1,m.follow=performance.now()+1500,!(!e||!i||m.down||performance.now()-m.pressed<nu)&&c("block",nu)},[e,i,c]),(0,ki.useEffect)(()=>{if(!e||!n||!t)return;let m=n.ownerDocument,g=a.current,h=()=>{g.down=!1,g.browsing=!0,g.follow=0,clearTimeout(g.timer)},y=S=>{S.target instanceof Element&&S.target.closest(".studio-drag")&&h()},b=S=>{Object.assign(g,{down:!0,browsing:!1,pressed:performance.now(),point:{x:S.clientX,y:S.clientY},follow:0}),clearTimeout(g.timer)},x=()=>{g.down&&(g.down=!1,c("pointer",nu))},w=()=>{g.browsing=!1,g.follow=performance.now()+1500,g.pressed=-1/0},_=()=>{g.down||performance.now()>g.follow||performance.now()-g.pressed<nu||c("caret",0)},v=()=>{w(),_()};window.addEventListener("pointerdown",y,!0),m.addEventListener("pointerdown",b,!0);for(let S of[m,window])S.addEventListener("pointerup",x,!0),S.addEventListener("pointercancel",h,!0);return m.addEventListener("keydown",w,!0),m.addEventListener("input",v,!0),m.addEventListener("selectionchange",_),m.addEventListener("touchmove",h,{passive:!0}),t.addEventListener("touchmove",h,{passive:!0}),m.addEventListener("wheel",h,{passive:!0}),t.addEventListener("wheel",h,{passive:!0}),()=>{clearTimeout(g.timer),window.removeEventListener("pointerdown",y,!0),m.removeEventListener("pointerdown",b,!0);for(let S of[m,window])S.removeEventListener("pointerup",x,!0),S.removeEventListener("pointercancel",h,!0);m.removeEventListener("keydown",w,!0),m.removeEventListener("input",v,!0),m.removeEventListener("selectionchange",_),m.removeEventListener("touchmove",h),t.removeEventListener("touchmove",h),m.removeEventListener("wheel",h),t.removeEventListener("wheel",h)}},[e,n,t,c]),(0,ki.useEffect)(()=>{let m=t?.parentElement;if(!e||!t||!m)return;let g=document.documentElement,h=a.current,y=()=>{let{narrow:S}=s.current,R=S?ba(dP,m)[0]:void 0,C=ba(".studio-zoom",m)[0],I=Math.max(0,window.innerHeight-jK());if(m.toggleAttribute("data-keyboard",I>80),g.style.setProperty("--studio-keyboard",I+"px"),g.style.setProperty("--studio-below",Math.round(I+(R?.height??(S&&C?C.height+10:0)))+"px"),h.down||h.browsing)return;let P=performance.now()-h.pressed<2*nu,O=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(P&&!S?"pointer":O&&!P?"caret":"block",P?nu:30)},b=new ResizeObserver(y),x=()=>{b.disconnect();for(let S of m.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))b.observe(S)},w=new MutationObserver(x);w.observe(m,{childList:!0}),x();let _=document.querySelector(".spacepress-admin-notices__snackbar"),v=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&y()});return _&&v.observe(_,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",y),window.visualViewport?.addEventListener("scroll",y),()=>{b.disconnect(),w.disconnect(),v.disconnect(),window.visualViewport?.removeEventListener("resize",y),window.visualViewport?.removeEventListener("scroll",y),g.style.removeProperty("--studio-keyboard"),g.style.removeProperty("--studio-below")}},[e,t,n,c]),{hush:(0,ki.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[]),revealField:()=>{n?.querySelector("[data-studio-chosen]")&&(Object.assign(a.current,{quiet:0,browsing:!1,pressed:-1/0}),c("field",0))}}}function _ue(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var ki,HK,FK,tu,nu,dP,Sue,ba,pP=p(()=>{"use strict";ki=l(H(),1),HK=l(nn(),1),FK=l(Te(),1);Zc();tu=8,nu=340,dP=".studio-inspector, .studio-notes",Sue=".spacepress-admin-notices__snackbar .components-snackbar",ba=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as uP}from"@wordpress/a11y";function UK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let u=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return u?.width&&u.height?u:null},a=[],d=c=>{let u=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=u.indexOf(n);if(c&&!u.length){let g=s(c),h=g&&ug(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}u.forEach((g,h)=>{let y=s(g),b=x=>{if(!y)return;let w=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),_=w?null:ug(e,g,n,x);if(!w&&!_)return;let v=x==="after";a.push({to:_,beside:g,position:x,line:f?{x:v?y.right+4:y.left-4,y:y.top,width:0,height:y.height}:{x:y.left,y:Math.max(2,v?y.bottom+6:y.top-6),width:y.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===u.length-1&&h!==m&&b("after")})};return d(""),a}function kue(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function Rue(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function $K({body:e,index:t,clientId:n,label:o}){let r=(0,B1.useSelect)(mP.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,B1.useDispatch)(mP.store),[c,u]=(0,ti.useState)(null),[f,m]=(0,ti.useState)(null),g=(0,ti.useRef)(null),h=(0,ti.useRef)(null),y=(0,ti.useRef)(null),b=(0,ti.useRef)(null),x=Il(e),w=k=>{b.current=k,m(k)},_=k=>{let N=k?b.current?.to:null;y.current=null,s(),u(null),w(null),N&&(a([n],r.getBlockRootClientId(n)??"",N.root,N.index),d(n,null),uP((0,Ri.__)("Block moved.","spacepress-admin")))},v=(0,ti.useRef)(_);v.current=_,(0,ti.useEffect)(()=>{if(!c)return;let k=document.querySelector(".studio");k?.setAttribute("data-dragging",c);let N=L=>{L.key==="Escape"&&(L.preventDefault(),L.stopImmediatePropagation(),v.current(!1),uP((0,Ri.__)("The block stays where it was.","spacepress-admin")))},M=e.ownerDocument;return window.addEventListener("keydown",N,!0),M.addEventListener("keydown",N,!0),()=>{k?.removeAttribute("data-dragging"),window.removeEventListener("keydown",N,!0),M.removeEventListener("keydown",N,!0)}},[c,e]),(0,ti.useEffect)(()=>{let k=document.querySelector(".studio-stage");if(c!=="pointer"||!k||!x)return;let N=!!k.closest("[data-narrow]"),M=[],L=-1/0,T=!N,A=requestAnimationFrame(function F(D){let V=y.current;if(!V)return;let{outer:B,scale:$}=bs(x);D-L>300&&(M=UK(r,e,n),L=D);let U=(V.y-B.top)/$,q=Rue(kue(r,e,n,U)?M.filter(({to:he})=>he):M,(V.x-B.left)/$,U);if((q?.beside!==b.current?.beside||q?.position!==b.current?.position||q?.line.y!==b.current?.line.y||q?.line.x!==b.current?.line.x)&&w(q),g.current){let{offsetWidth:he,offsetHeight:te}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(V.x,window.innerWidth-he-28))}px, ${Math.min(V.y,window.innerHeight-te-28)}px)`}let{top:z,bottom:W}=D1(k,{left:V.x,right:V.x},N),X=Math.min(90,(W-z)/6);(V.from.y<W-X||V.y<W-X)&&(T=!0);let ee=V.y<z+X?V.y-z-X:T&&V.y>W-X?V.y-W+X:0;ee&&k.scrollBy(0,Math.max(-14,Math.min(14,ee/4))),A=requestAnimationFrame(F)});return()=>cancelAnimationFrame(A)},[c,e,r,n,x]);function S(k){if(k.button!==0||!k.isPrimary)return;k.currentTarget.setPointerCapture(k.pointerId);let N={x:k.clientX,y:k.clientY};y.current={id:k.pointerId,...N,from:N}}function R(k){let N=y.current;N?.id===k.pointerId&&(Object.assign(N,{x:k.clientX,y:k.clientY}),!(c||Math.hypot(N.x-N.from.x,N.y-N.from.y)<4)&&(u("pointer"),i([n])))}function C(k,N){y.current?.id===k.pointerId&&(c?_(N):y.current=null)}function I(k){if(c==="pointer")return;let N={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[k.key];if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),c)return _(!0)}else if(!N||!c)return;k.preventDefault(),k.stopPropagation();let M=UK(r,e,n),L=b.current?M.findIndex(({beside:A,position:F})=>A===b.current.beside&&F===b.current.position):M.findIndex(({to:A})=>!A),T=M[Math.min(M.length-1,Math.max(0,L+(N??0)))];T&&(u("keys"),w(T),O(T),uP(T.to?P(T):(0,Ri.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function P({beside:k,position:N}){let M=e.querySelector(`[data-block="${k}"]`),L=M&&OK(M)||xs(r.getBlockName(k),!r.getBlockRootClientId(k));return(0,Ri.sprintf)({before:(0,Ri.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,Ri.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,Ri.__)("After \u201C%s\u201D","spacepress-admin")}[N],L)}function O({line:k}){let N=document.querySelector(".studio-stage");if(!N||!x)return;let{outer:M,scale:L}=bs(x),{top:T,bottom:A}=D1(N,{left:M.left,right:M.right},!!N.closest("[data-narrow]")),F=M.top+k.y*L;(F<T+20||F>A-20)&&N.scrollBy({top:F-(T+A)/2,behavior:"instant"})}return(0,ys.jsxs)(ys.Fragment,{children:[(0,ys.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,Ri.__)("Drag to move","spacepress-admin"),"aria-description":(0,Ri.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:S,onPointerMove:R,onPointerUp:k=>C(k,!0),onPointerCancel:k=>C(k,!1),onKeyDown:I,onBlur:()=>{c==="keys"&&_(!1)},children:(0,ys.jsx)(WK.Icon,{icon:hC,size:16})}),c==="pointer"&&(0,fP.createPortal)((0,ys.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,ys.jsx)("small",{children:P(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,fP.createPortal)((0,ys.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:gP(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var ti,fP,mP,WK,B1,Ri,ys,gP,GK=p(()=>{"use strict";ti=l(H(),1),fP=l(Rr(),1),mP=l(nn(),1),WK=l(nt(),1),B1=l(Te(),1),Ri=l(Pe(),1);qe();qT();Zc();Eg();pP();ys=l(E(),1),gP=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Eue(e,t,n){let[o,r]=(0,V1.useState)(null),i=(0,ou.useSelect)(s=>t?s(Tg.store).getBlocks():null,[t]);return(0,V1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:u,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===u&&h.y===f&&h.width===m&&h.height===g?h:{x:u,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function Tue(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function Pue({body:e,clientId:t,close:n}){let o=(0,ou.useSelect)(Tg.store),{insertBlock:r}=(0,ou.useDispatch)(Tg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,xa.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let u=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,xa.createBlock)("core/buttons",{},[(0,xa.createBlock)("core/button")]):c==="core/group"?(0,xa.createBlock)(c,{layout:{type:"default"}},[(0,xa.createBlock)("core/heading"),(0,xa.createBlock)("core/paragraph")]):(0,xa.createBlock)(c,u&&window.spInline?.empty({...u,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),Tue(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,hr.jsxs)(ni.NavigableMenu,{role:"menu","aria-label":(0,ws.__)("Add below","spacepress-admin"),children:[(0,hr.jsx)(ni.MenuGroup,{children:Cue.filter(({name:c,top:u})=>s(c)&&(!u||!i)).map(({name:c,label:u,icon:f})=>(0,hr.jsx)(ni.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:u()},c))}),a.length>0&&(0,hr.jsx)(ni.MenuGroup,{label:(0,ws.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,hr.jsx)(ni.MenuItem,{onClick:()=>d(c),children:xs(c)},c))})]})}function H1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,ou.useSelect)(f=>{let m=f(Tg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",y=g?m.getBlockRootClientId(g):null;return{clientId:g,root:y,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(y??void 0)}},[]),c=Eue(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let u=xs(s,i==="");return(0,hr.jsxs)("div",{role:"toolbar","aria-label":u,className:"studio-block-tools",style:c?gP(t,c):void 0,children:[d&&(0,hr.jsx)(ni.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,hr.jsx)("button",{type:"button","aria-label":(0,ws.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,hr.jsx)(ni.Icon,{icon:hc,size:16})}),renderContent:({onClose:f})=>(0,hr.jsx)(Pue,{body:e,clientId:r,close:f})}),a&&(0,hr.jsx)($K,{body:e,index:t,clientId:r,label:u},r)]})}var V1,Tg,xa,ni,ou,ws,hr,Cue,hP=p(()=>{"use strict";V1=l(H(),1),Tg=l(nn(),1),xa=l(vi(),1),ni=l(nt(),1),ou=l(Te(),1),ws=l(Pe(),1);qe();GK();Eg();ps();hr=l(E(),1),Cue=[{name:"core/heading",label:()=>(0,ws.__)("Heading","spacepress-admin"),icon:tY,top:!1},{name:"core/paragraph",label:()=>(0,ws.__)("Text","spacepress-admin"),icon:nY,top:!1},{name:"core/button",label:()=>(0,ws.__)("Button","spacepress-admin"),icon:$R,top:!1},{name:"core/image",label:()=>(0,ws.__)("Picture","spacepress-admin"),icon:Zs,top:!1},{name:"core/group",label:()=>(0,ws.__)("Section","spacepress-admin"),icon:h5,top:!0},{name:"core/icon",label:()=>(0,ws.__)("Icon","spacepress-admin"),icon:lp,top:!1}]});import{unlock as Iue}from"@spacepress-admin/admin-toolkit";function XK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&Ru(),i=`${t}/${n}`,s=(0,yP.useSelect)(R=>R(xP.store).getCurrentUser()?.id,[]),a=(0,yP.useSelect)(R=>r?wP(R(xP.store),t,n):void 0,[r,t,n]),[d,c]=(0,Ln.useState)([]),[u,f]=(0,Ln.useState)([]),[m,g]=(0,Ln.useState)(()=>!O0(i));(0,Ln.useEffect)(()=>{let R=()=>g(!O0(i));return R(),Os(R)},[i]);let h=(0,Ln.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||u.length>0,(0,Ln.useEffect)(()=>(N0(r&&m?i:null),()=>N0(null)),[r,m,i]);let y=(0,Ln.useRef)(null),b=(0,Ln.useRef)(()=>{});(0,Ln.useEffect)(()=>{if(!r||!Number(n))return c([]);let R=0,C=!0,I=async()=>{clearTimeout(R);let k=h.current.busy?YK:Nue;try{let{allowed:N,people:M,versions:L}=await bP(Number(n));if(!C)return;N||ah(i),c(M),AI(M.map(({tab:T})=>T)),M.length&&(k=YK),y.current!==null&&y.current!==L&&h.current.onVersions(),y.current=L}catch(N){if(!C)return;let M=Mue(N);if(M===404)return;(M===401||M===403)&&ah(i),c([])}document.visibilityState==="visible"&&(R=window.setTimeout(()=>void I(),k))},P=()=>{document.visibilityState==="visible"&&I()},O=()=>void bP(0,!0).catch(()=>{});return b.current=P,I(),document.addEventListener("visibilitychange",P),window.addEventListener("pagehide",O),()=>{C=!1,clearTimeout(R),document.removeEventListener("visibilitychange",P),window.removeEventListener("pagehide",O)}},[r,n,i]),(0,Ln.useEffect)(()=>r?()=>void bP(0).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",w=(0,Ln.useRef)(new Map),_=(0,Ln.useCallback)(()=>{let R=x?Ma(i,s):[],C=!1;for(let{client:P,shared:O}of R)C||=w.current.has(P)&&w.current.get(P)!==O?.versions,w.current.set(P,O?.versions);C&&h.current.onVersions();let I=new Map;for(let{client:P,info:O}of R){let k=O.id??P;I.set(k,{user:k,name:O.name,avatar:O.avatar_urls?.["48"]??"",color:F1(k),page:i,here:!0})}f(P=>{let O=Array.from(I.values());return JSON.stringify(P)===JSON.stringify(O)?P:O})},[x,i,s]);(0,Ln.useEffect)(()=>(_(),Os(_)),[_]);let v=u.length>0;(0,Ln.useEffect)(()=>{v&&b.current()},[v]);let S=[...u];if(r&&m)for(let{user:R,name:C,avatar:I,page:P}of d)R!==s&&!S.some(O=>O.user===R)&&S.push({user:R,name:C,avatar:I,color:F1(R),page:P,here:!1});return{enabled:r,access:m,connection:a,people:S,page:i}}var Ln,KK,xP,yP,qK,F1,ru,Nue,YK,wP,bP,Mue,Pg=p(()=>{"use strict";Ln=l(H(),1),KK=l(lo(),1),xP=l(vt(),1),yP=l(Te(),1);Cr();qK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],F1=e=>qK[e%qK.length],ru=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",Nue=12e3,YK=5e3,wP=(e,t,n)=>Iue(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,bP=(e,t=!1)=>(0,KK.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:Su,post:e},keepalive:t}),Mue=e=>e?.data?.status});function JK({person:e,size:t=22}){let[n,o]=(0,ZK.useState)(!1);return(0,io.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":ru(e.color)},children:e.avatar&&!n?(0,io.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function j1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,io.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,Dn.sprintf)((0,Dn.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,io.jsx)(JK,{person:o,size:16},o.user)),n.length>3&&(0,io.jsxs)("small",{children:["+",n.length-3]})]}):null}function QK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,Dn.__)("Another page","spacepress-admin");return(0,io.jsx)(ya.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,io.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,Dn.sprintf)((0,Dn._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,io.jsx)(JK,{person:d},d.user)),e.length>3&&(0,io.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,io.jsxs)(ya.NavigableMenu,{role:"menu","aria-label":(0,Dn.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,io.jsxs)(ya.MenuGroup,{label:(0,Dn.sprintf)((0,Dn.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,io.jsx)(ya.MenuItem,{onClick:()=>{s(),o(a)},children:(0,Dn.sprintf)((0,Dn.__)("Go to %s","spacepress-admin"),a.name)}),(0,io.jsx)(ya.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,Dn.sprintf)((0,Dn.__)("Stop following %s","spacepress-admin"),a.name):(0,Dn.sprintf)((0,Dn.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,io.jsx)("p",{className:"studio-hint",children:(0,Dn.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var ZK,ya,Dn,io,z1=p(()=>{"use strict";ZK=l(H(),1),ya=l(nt(),1),Dn=l(Pe(),1);Pg();io=l(E(),1)});function U1(){return(0,nX.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,tX.__)("Unsaved changes","spacepress-admin")})}function Aue(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function eX(e){let t=new Map(Object.entries(window.spContentBlocks??{}).map(([n,o])=>[o.reactIsland,n]));for(let n of e.querySelectorAll("[data-sp-react-island][data-sp-props]:not([data-sp-ssr])")){let o=t.get(n.dataset.spReactIsland);if(!o||!n.isConnected)continue;let r=n.querySelector(":scope > sp-slot");if(Array.from(n.childNodes).some(a=>a!==r&&(a.nodeType===Node.ELEMENT_NODE||a.textContent?.trim())))continue;let i;try{i=JSON.parse(n.dataset.spProps??"")}catch{continue}let s=hT(e,o,i,!!r);if(s){if(r){let a=s.querySelector("sp-slot[data-sp-children]");if(!a&&(r.childElementCount||r.textContent?.trim()))continue;a?.replaceWith(r)}n.replaceChildren(s),n.setAttribute("data-sp-ssr","1")}}}function W1({page:e,copy:t,editorBody:n,onLoad:o,...r}){let i=t&&"html"in t,s=(0,Ig.useRef)(null);return(0,Ig.useEffect)(()=>{let a=s.current;if(!a||!n)return;let d=n.ownerDocument.documentElement,c=[],u=()=>{let f=a.contentDocument;f?.body?.classList.contains("spacepress-app")&&(d.classList.remove(...c),c=Array.from(f.documentElement.classList).filter(m=>!d.classList.contains(m)),d.classList.add(...c))};return u(),a.addEventListener("load",u),()=>{a.removeEventListener("load",u),d.classList.remove(...c)}},[n,e.saved,i,t&&"version"in t?t.version:null]),(0,Ig.useEffect)(()=>{if(i)return;let a=()=>{let d=s.current?.contentDocument;d?.readyState==="complete"&&eX(d)};return window.addEventListener("sp:react-block-ready",a),()=>window.removeEventListener("sp:react-block-ready",a)},[i]),(0,oX.createElement)("iframe",{...r,ref:s,key:i?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...i?{srcDoc:t.html}:{src:Aue(e,t)},onLoad:a=>{let d=a.currentTarget;!i&&d.contentDocument&&eX(d.contentDocument),o?.(d)}})}var Ig,tX,nX,oX,$1=p(()=>{"use strict";Ig=l(H(),1),tX=l(Pe(),1);Lo();nX=l(E(),1),oX=l(H(),1)});function Lue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,iX.useDispatch)(sX.store),r=e.path===null?"":e.link,i=(0,rX.useCopyToClipboard)(r,()=>void o((0,so.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,jt.jsxs)("div",{className:"studio-board__tools",children:[(0,jt.jsx)(bt,{icon:op,size:16,label:(0,so.sprintf)((0,so.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,jt.jsx)(bt,{ref:i,icon:tm,size:16,label:(0,so.sprintf)((0,so.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,jt.jsx)(vs.DropdownMenu,{icon:YC,label:(0,so.sprintf)((0,so.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,jt.jsxs)(vs.MenuGroup,{children:[r&&(0,jt.jsx)(vs.MenuItem,{icon:Zi,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,so.__)("Open live page","spacepress-admin")}),(0,jt.jsx)(vs.MenuItem,{icon:op,iconPosition:"left",onClick:()=>{s(),t()},children:(0,so.__)("Preview","spacepress-admin")}),n&&(0,jt.jsx)(vs.MenuItem,{icon:cr,iconPosition:"left",onClick:()=>{s(),n()},children:(0,so.__)("Page settings","spacepress-admin")})]})})]})}function Due({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:u,open:f,preview:m,openTools:g}){let{body:h}=dn(),[y,b]=(0,Nl.useState)(L1),x=(0,Nl.useRef)(void 0);(0,Nl.useEffect)(()=>()=>x.current?.(),[]);let w=s??y;return(0,Nl.useEffect)(()=>u(e.key,w),[u,e.key,w]),(0,jt.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:Oue(t,w),"aria-label":e.title,children:[(0,jt.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,jt.jsx)(vs.Icon,{icon:Ji,size:15}),(0,jt.jsx)("span",{className:"studio-board__name",title:e.title,children:!a&&e.path&&!o?e.path:e.title}),d&&(0,jt.jsx)(U1,{}),(0,jt.jsx)(j1,{people:c,page:e.key}),e.path===null&&(0,jt.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,so.__)("Scheduled","spacepress-admin"):(0,so.__)("Draft","spacepress-admin")}),a&&(0,jt.jsx)(Lue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,jt.jsxs)("div",{className:"studio-board__sheet",children:[(0,jt.jsx)(W1,{page:e,copy:n,editorBody:i?h:null,inert:"true","aria-hidden":!0,style:{width:r,height:y},onLoad:_=>{x.current?.(),x.current=iP(_,b)}}),(!i||!a)&&(0,jt.jsx)("button",{type:"button",onClick:_=>{let v=_.currentTarget.getBoundingClientRect();f(_.detail?(_.clientY-v.top)/v.height*w:0)},"aria-label":(0,so.sprintf)((0,so.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function aX({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:u,preview:f,openTools:m}){let{pages:g,key:h,unsaved:y}=e,b=(0,Nl.useRef)(new Map),x=w=>((!i||w.key!==h||!b.current.has(w.key))&&b.current.set(w.key,a(w)),b.current.get(w.key)??null);return(0,jt.jsx)(jt.Fragment,{children:g.map((w,_)=>(o||w.key===h)&&(0,jt.jsx)(Due,{page:w,index:o?_:0,copy:x(w),home:w.path!==null&&w.path===t,width:r,active:w.key===h,editorHeight:w.key===h?s:void 0,editable:n.editable,unsaved:y.has(w.key),people:d,onHeight:c,open:v=>u(w,_,v),preview:()=>f(w),openTools:m},w.key))})}var Nl,vs,rX,iX,so,sX,jt,Oue,lX=p(()=>{"use strict";Nl=l(H(),1),vs=l(nt(),1),rX=l(ar(),1),iX=l(Te(),1),so=l(Pe(),1);qe();sX=l(xo(),1);z1();Xr();$1();Zc();ps();jt=l(E(),1),Oue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as Bue}from"@spacepress-admin/admin-toolkit";function dX({versions:e,close:t}){let[n]=(0,Ng.useState)(e.draft),[o,r]=(0,Ng.useState)(()=>e.versions.find(({id:u})=>u===n?.id)?.chat??[]),[i,s]=(0,Ng.useState)(!1),[a,d]=(0,Ng.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,cX.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(u){d(Bue(u,(0,wa.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,va.jsxs)(Sa.Modal,{title:(0,wa.sprintf)((0,wa.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,va.jsx)("p",{children:(0,wa.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,va.jsx)(Sa.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:u,title:f})=>(0,va.jsx)(Sa.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,wa.__)("(no title)","spacepress-admin"),checked:o.includes(u),disabled:i,onChange:m=>r(m?[...o,u]:o.filter(g=>g!==u))},u)),(0,va.jsxs)("footer",{children:[(0,va.jsx)(Sa.Button,{variant:"tertiary",onClick:t,children:(0,wa.__)("Cancel","spacepress-admin")}),(0,va.jsx)(Sa.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,wa.__)("Use these pages","spacepress-admin")})]})]})}var Ng,cX,Sa,wa,va,pX=p(()=>{"use strict";Ng=l(H(),1),cX=l(lo(),1),Sa=l(nt(),1),wa=l(Pe(),1),va=l(E(),1)});import{unlock as Vue}from"@spacepress-admin/admin-toolkit";function Hue(){let e=(0,gX.useSelect)(n=>n(G1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!uX)return null;let t=e.split(" ");return(0,Pt.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Pt.jsx)(uX.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function hX({notes:e}){return e.supported?(0,Pt.jsx)(bt,{icon:gC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,qt.sprintf)((0,qt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,qt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Pt.jsx)("small",{children:e.waiting})}):null}function bX({notes:e,comments:t,room:n}){let[o,r]=(0,fX.useState)("notes");return e.open?(0,Pt.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,qt.__)("Notes and comments","spacepress-admin"),children:[(0,Pt.jsxs)("header",{children:[t?(0,Pt.jsx)(pa,{label:(0,qt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,qt.__)("Editor notes","spacepress-admin"),content:(0,qt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,qt.__)("Page comments","spacepress-admin"),content:(0,qt.__)("Page comments","spacepress-admin")}]}):(0,Pt.jsx)("strong",{children:(0,qt.__)("Editor notes","spacepress-admin")}),(0,Pt.jsx)(bt,{icon:qs,label:(0,qt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Pt.jsxs)("div",{className:"studio-notes__comments",children:[(0,Pt.jsx)("p",{children:(0,qt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Pt.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Pt.jsx)(mX.Icon,{icon:Zi,size:16}),(0,qt.__)("Open page comments","spacepress-admin")]})]}):(0,Pt.jsxs)(Pt.Fragment,{children:[(0,Pt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Pt.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Pt.jsxs)("p",{children:[(0,qt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Pt.jsx)("div",{children:(0,Pt.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,qt.__)("Attach to what is selected","spacepress-admin"):(0,qt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Pt.jsx)("p",{className:"studio-hint",children:(0,qt.sprintf)((0,qt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Pt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("About the whole page.","spacepress-admin")}),(0,Pt.jsx)(Hue,{}),!e.total&&(0,Pt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Pt.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var fX,G1,mX,gX,qt,Pt,uX,vP=p(()=>{"use strict";no();fX=l(H(),1),G1=l(nn(),1),mX=l(nt(),1),gX=l(Te(),1),qt=l(Pe(),1);qe();ps();Pt=l(E(),1),{NoteIconSlotFill:uX}=Vue(G1.privateApis)});function iu(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function Fue(e,{doc:t,Y:n},o){let r=e.select(_P.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let u=s&&c<s.length?s.get(c):void 0;if(!s||!u)return null;if(d===a.length-1)return i&&u.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=u.get("innerBlocks")}return null}function wX(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!SP(a.get(0))){let m=s.type;for(;m&&!(SP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=xX(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!SP(m))break;a=m.parent,d=xX(a,m)}let u=e.select(_P.store),f="";for(let m of c){let g=u.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&u.getBlockName(f)!==o?null:f}function xX(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function kP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&Fue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(Mg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:Ag(d)},x:yX(o,c.left,c.width),y:yX(r,c.top,c.height)}}function Y1(e,t,n,{block:o,name:r,field:i}){let s=wX(e,t,o,r),a=s&&Og(n,s);return a?i===void 0?a:iu(a,i):null}function Lg(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?wX(e,t,o):n?.startEndpoint?Lg(e,t,n.startEndpoint):null}function EP(e,{field:t,words:n,length:o}){if(!t)return null;let r=iu(e,t),i=RP(t);if(!i||!n||q1(r)===n)return r;let[,s,,a=""]=i,d=CP(e,s),c=Array.from({length:d},(u,f)=>iu(e,`${s}.${f}${a}`)).filter(u=>q1(u)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var _P,Mg,Ag,Og,SP,yX,q1,RP,CP,Dg=p(()=>{"use strict";_P=l(nn(),1),Mg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",Ag=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";Og=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);SP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;yX=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;q1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),RP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),CP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>Ag(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function SX(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function $ue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let u of o.getClientRects())if(i>=u.left&&i<=u.right&&r>=u.top&&r<=u.bottom)return!0}}return!1}function kX({page:e,body:t,stage:n,me:o}){let r=(0,K1.useRef)(null),i=(0,_X.useRegistry)();return(0,K1.useEffect)(()=>{let s=r.current,a=Il(t);if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),u=0,f=0,m=(x,w)=>{let _=su("studio-pointer",s);_.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${jue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=su("studio-pointer__name",_),S=su("studio-beside",s),R=su("studio-face",S),C=su("studio-beside__name",S),I=su("studio-their-field",s);v.textContent=C.textContent=S.title=x,R.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let P of[_,S,I])P.style.setProperty("--person",w),P.style.setProperty("--person-ink",ru(w));return{pointer:_,flag:v,badge:S,label:C,field:I,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let w of[x.pointer,x.badge,x.field])w.remove()};function h(x){u=0;let w=Jo(e),_=w?Ma(e,o):[];for(let[T,A]of d)_.some(F=>F.client===T)||(g(A),d.delete(T));if(!w||!_.length)return;let v=Math.min(.05,f?(x-f)/1e3:.016);f=x;let S=s.getBoundingClientRect(),{outer:R,scale:C}=bs(a),I=n.getBoundingClientRect(),P=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],T=>T.getBoundingClientRect()).filter(T=>T.width&&T.top<I.top+200),O=Array.from(n.querySelectorAll(".studio-board"),T=>T.getBoundingClientRect()).filter(T=>T.left>R.right),k=Math.min(I.right,...[...P,...O].map(T=>T.left)),N=k-R.right,M=T=>{let F=(T&&Y1(i,w,t,T))?.getBoundingClientRect();return F&&F.width?{left:R.left+F.left*C,top:R.top+F.top*C,width:F.width*C,height:F.height*C}:null},L=new Map;for(let{client:T,info:A,shared:F,selection:D}of _){let V=F1(A.id??T),B=d.get(T);B||d.set(T,B=m(A.name,V));let $=M(F?.pointer);if($&&F?.pointer){let X=$.left+$.width*F.pointer.x-S.left,ee=$.top+$.height*F.pointer.y-S.top,he=JSON.stringify(F.pointer);if(he!==B.anchor){B.anchor=he,B.moved=x;let ye=B.flag.offsetWidth;B.side=zue.find(([ke,le,Se])=>{let ie=X+S.left+(ke.endsWith("left")?le-ye:le),pe=ee+S.top+Se;if(ie<I.left||ie+ye>k||pe<I.top)return!1;let de=(Q,ue)=>[(Q-R.left)/C,(ue-R.top)/C],[Y,fe]=de(ie,pe),[Z,ve]=de(ie+ye,pe+20);return!$ue(t.ownerDocument,{left:Y,top:fe,right:Z,bottom:ve},5/C)})?.[0]??null,B.pointer.dataset.side=B.side??""}!B.shown||c.matches?Object.assign(B,{x:X,y:ee,vx:0,vy:0,shown:!0}):([B.x,B.vx]=SX(B.x,B.vx,X,v),[B.y,B.vy]=SX(B.y,B.vy,ee,v));let te=B.y<I.top-S.top||B.y>I.bottom-S.top||B.x>I.right-S.left||B.x<0;B.pointer.hidden=te,B.pointer.style.transform=`translate(${B.x}px, ${B.y}px)`,B.pointer.dataset.kind=F.touch?"touch":"mouse",B.pointer.toggleAttribute("data-named",B.side!==null&&x-B.moved<vX),B.pointer.toggleAttribute("data-resting",x-B.moved>Uue)}else B.pointer.hidden=!0,B.shown=!1;let U=M(F?.focus);B.field.hidden=!U,U&&Object.assign(B.field.style,{transform:`translate(${U.left-S.left-4}px, ${U.top-S.top-4}px)`,width:U.width+8+"px",height:U.height+8+"px"});let q=Lg(i,w,D),z=q?Og(t,q)?.getBoundingClientRect():void 0,W=U??(z&&{left:0,top:R.top+z.top*C,width:0,height:z.height*C});if(q!==B.block&&(B.block=q,B.since=x),B.badge.hidden=!W,W){let X=Math.max(I.top+50,Math.min(W.top,I.bottom-30)),ee=W.top+W.height<I.top+50||W.top>I.bottom-20,he=Math.round(W.top),te=L.get(he)??0;L.set(he,te+1),B.badge.hidden=ee,B.badge.dataset.kind=N>=TP?"face":"bar",B.badge.toggleAttribute("data-named",N>=Wue&&x-B.since<vX),B.badge.style.transform=N>=TP?`translate(${R.right-S.left+5}px, ${X-S.top+te*24}px)`:`translate(${(N>=6?R.right+2+te*4:Math.max(I.left,R.left-5-te*4))-S.left}px, ${W.top-S.top}px)`,B.badge.style.height=N>=TP?"":W.height+"px"}}u=requestAnimationFrame(h)}let y=()=>{u||=requestAnimationFrame(h)};y();let b=Os(y);return()=>{b(),cancelAnimationFrame(u);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,RX.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var K1,_X,RX,jue,zue,vX,Uue,TP,Wue,su,CX=p(()=>{"use strict";K1=l(H(),1),_X=l(Te(),1);Zc();Dg();Cr();Pg();RX=l(E(),1),jue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",zue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],vX=1600,Uue=5e3,TP=28,Wue=92,su=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function TX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,X1.useRegistry)(),{createInfoNotice:d}=(0,X1.useDispatch)(EX.store),[c,u]=(0,Fo.useState)(null),{pages:f,key:m,open:g,loading:h}=n,y=c?e.find(({user:P})=>P===c.user):void 0,b=(0,Fo.useRef)({name:""});y&&(b.current.name=y.name);let x=(0,Fo.useCallback)(P=>{u(null),P&&d(P,{type:"snackbar",id:"studio-follow"})},[d]),w=(0,Fo.useCallback)((P,O)=>{let k=Jo(m),N=k&&Ma(m,t).find(({client:T,info:A})=>(A.id??T)===P);if(!k||!N||!o)return;let{view:M,pointer:L}=N.shared??{};for(let T of O?[M,L]:[L,M]){let A=T&&Y1(a,k,o,T)?.getBoundingClientRect();if(T&&A)return A.top+A.height*T.y;let F=Lg(a,k,N.selection),D=F?Og(o,F)?.getBoundingClientRect():void 0;if(D)return D.top}},[m,t,o,a]);(0,Fo.useEffect)(()=>{c&&!y&&x((0,Bg.sprintf)((0,Bg.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,y,x]);let _=y?.page,v=(0,Fo.useRef)(null);(0,Fo.useEffect)(()=>{if(!c||!_||_===m){v.current=null;return}if(v.current===_)return;let P=f.find(O=>O.key===_);P?(v.current=_,g(P)):h||x((0,Bg.__)("That page is not in this list.","spacepress-admin"))},[c,_,m,f,g,h,x]);let{show:S}=i,R=(0,Fo.useRef)(S);R.current=S,(0,Fo.useEffect)(()=>{if(!c||_!==m||!r)return;let P,O=()=>{let M=w(c.user,c.stay);M===void 0||P!==void 0&&Math.abs(M-P)<24||(P=M,R.current(s,M),c.stay||u(null))};O();let k=c.stay?0:window.setTimeout(()=>u(null),1500),N=Os(O);return()=>{clearTimeout(k),N()}},[c,_,m,r,s,w]);let C=c?.stay?c.user:null,I=i.stage;return(0,Fo.useEffect)(()=>{if(C===null)return;let P=N=>{N instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(N.key)||x()},O=o?.ownerDocument,k=[window,O].filter(N=>!!N);for(let N of k)N.addEventListener("keydown",P,!0);for(let N of[I,O])for(let M of["wheel","touchmove","pointerdown"])N?.addEventListener(M,P,{capture:!0,passive:!0});return()=>{for(let N of k)N.removeEventListener("keydown",P,!0);for(let N of[I,O])for(let M of["wheel","touchmove","pointerdown"])N?.removeEventListener(M,P,!0)}},[C,o,I,x]),{following:C!==null&&y?y:null,go:({user:P})=>u({user:P,stay:!1}),follow:P=>P?u({user:P.user,stay:!0}):x()}}var Fo,X1,Bg,EX,PX=p(()=>{"use strict";Fo=l(H(),1),X1=l(Te(),1),Bg=l(Pe(),1),EX=l(xo(),1);Dg();Cr()});import{errorMessage as Gue,unlock as que}from"@spacepress-admin/admin-toolkit";function LX({on:e,postType:t,postId:n,body:o}){let r=(0,br.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,br.useDispatch)(OX.store),a=t===IX,d=(0,br.useSelect)(k=>{let N=e&&k(Vg.store).getPostType(t)?.supports?.editor;return Array.isArray(N)&&N.some(M=>M.notes)},[e,t]),c=(0,br.useSelect)(k=>O1(k)===J1,[])&&e&&d,u=(0,br.useSelect)(k=>d&&Number(n)?k(Vg.store).getEntityRecords("root","comment",NX(n)):null,[d,n]);(0,Wn.useEffect)(()=>{if(!d||!Number(n))return;let k=`${t}/${n}`,N=new Map,M=!0,L=()=>{let T=!1;for(let{client:A,shared:F}of Ma(k,void 0))T||=!M&&F?.notes!==void 0&&N.get(A)!==F.notes,N.set(A,F?.notes);M=!1,T&&r.dispatch(Vg.store).invalidateResolution("getEntityRecords",["root","comment",NX(n)])};return L(),Os(L)},[d,t,n,r]);let f=(0,Wn.useMemo)(()=>(u??[]).filter(({parent:k,status:N})=>!k&&N!=="trash"),[u]),m=f.filter(({status:k})=>k==="hold").length,g=(0,br.useSelect)(k=>que(k(AX.store)).getSelectedNote?.(),[]),h=(0,Wn.useCallback)(k=>{let N=eu(r);k?N.enableComplementaryArea("core",J1):N.disableComplementaryArea("core")},[r]),y=(0,Wn.useCallback)((k,N,M=!1)=>{let L=r.dispatch(Ss.store);L.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),L.updateBlockAttributes(k,N),M||L.__unstableMarkLastChangeAsPersistent()},[r]);(0,Wn.useEffect)(()=>{if(!e||!d||a||!o)return;let k=r.select(Ss.store),N=()=>{let T=new Map,A=k.getClientIdsWithDescendants();for(let F of A)for(let D of au(k.getBlockAttributes(F)))T.set(D,[...T.get(D)??[],F]);return{ids:new Set(A),found:T}},M=N(),L=k.getBlocks();return r.subscribe(()=>{if(k.getBlocks()===L)return;L=k.getBlocks();let T=M;M=N();for(let[A,F]of M.found){let D=F.filter($=>T.ids.has($));if(!D.length||D.length===F.length)continue;let V=F.filter($=>MX(k.getBlockAttributes($),A)),B=V.some($=>D.includes($))||!V.length?D:V;for(let $ of F){if(B.includes($))continue;let U=k.getBlockAttributes($),q=Object.fromEntries(Object.entries(U).flatMap(([z,W])=>z!=="metadata"&&MX({value:W},A)?[[z,String(W).replace(new RegExp(`<mark[^>]*data-id="${A}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));y($,{...q,metadata:PP(U,au(U).filter(z=>z!==A))})}}},Ss.store)},[e,d,a,o,r,y]);let b=(0,br.useSelect)(k=>a?k(Ss.store).getBlockOrder()[0]??null:null,[a]),x=(0,br.useSelect)(k=>b?au(k(Ss.store).getBlockAttributes(b)).join():"",[b]);(0,Wn.useEffect)(()=>{if(!e||!b||!u||!o)return;let k=f.map(({id:M})=>M),N=r.select(Ss.store).getBlockAttributes(b);N&&au(N).join()!==k.join()&&y(b,{metadata:PP(N,k)},!0),T1(r,IX,n)},[e,b,u,o,f,x,r,y,n]);let[w,_]=(0,Wn.useState)(null);(0,Wn.useEffect)(()=>{let k=o?.ownerDocument;if(!e||!a||!k)return _(null);let N=M=>{let L=M.target.closest?.(Mg);_(L?Ag(L):null)};return k.addEventListener("click",N,!0),()=>k.removeEventListener("click",N,!0)},[e,a,o]),(0,Wn.useEffect)(()=>{if(!(!e||!a||!o))return Hg=()=>{let k=w?iu(o,w):null,N=k&&Ag(k);if(!N)return null;let M=RP(N);return{field:N,words:q1(k),label:k.getAttribute("aria-label")?.slice(0,200)||void 0,...M&&{length:CP(o,M[1])}}},()=>{Hg=null}},[e,a,o,w]);let v=f.find(({id:k})=>k===g),S=v?.meta?._sp_note_target,R=(0,br.useSelect)(k=>{let N=k(Ss.store);return v&&!a?N.getClientIdsWithDescendants().some(M=>au(N.getBlockAttributes(M)).includes(v.id)):!0},[v,a]),C=(0,Wn.useRef)(null),I=v?a?S?.field?o&&EP(o,S)?"here":"lost":"page":R?"here":"lost":null;(0,Wn.useEffect)(()=>{if(!c||!a||!o||!S&&!w)return;let k=()=>{let M=S?EP(o,S):iu(o,w);M!==C.current&&(C.current?.removeAttribute("data-studio-noted"),M?.setAttribute("data-studio-noted",""),C.current=M)};k();let N=new MutationObserver(k);return N.observe(o,{childList:!0,subtree:!0}),()=>{N.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,S,w]);let P=(0,br.useSelect)(k=>k(Ss.store).getSelectedBlockClientId(),[]),O=(0,Wn.useCallback)(async()=>{if(!(!v||!P))try{if(a){let k=Hg?.();if(!k?.field)throw new Error((0,Z1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Vg.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:k}},{throwOnError:!0})}else{let k=r.select(Ss.store).getBlockAttributes(P);y(P,{metadata:PP(k,[...au(k),v.id])})}s((0,Z1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(k){i(Gue(k,(0,Z1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,P,a,r,y,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:I,label:S?.label??S?.words,reattach:P&&(!a||w)?O:null}}var Wn,Q1,Ss,Vg,br,AX,Z1,OX,J1,IX,NX,au,PP,MX,Yue,Kue,Hg,DX=p(()=>{"use strict";Wn=l(H(),1),Q1=l(lo(),1),Ss=l(nn(),1),Vg=l(vt(),1),br=l(Te(),1),AX=l(Kr(),1),Z1=l(Pe(),1),OX=l(xo(),1);rP();Dg();Cr();xg();J1="edit-post/collab-history-sidebar",IX="sp_tsx_page",NX=e=>({post:Number(e),type:"note",status:"all",per_page:-1}),au=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},PP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},MX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),Yue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,Kue=e=>e.replace(Yue,"");Q1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:Kue(n.content)}}:e)});Hg=null;Q1.default.use((e,t)=>{let n=e.data,o=Hg&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Hg():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});Q1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(II,()=>{}),n})});function HX({on:e,page:t,body:n,stage:o}){let r=(0,VX.useRegistry)();(0,BX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=Il(n);if(!e||!i||!s||!a||!o)return;let d=null,c=0,u=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(O,k,N=!1)=>{let M=JSON.stringify(k);m[O]!==M&&(m[O]=M,M0({[O]:k,...O==="pointer"&&{touch:N||void 0}}))},h=(O,k)=>{let N=Jo(t),{outer:M,scale:L}=bs(a),T={x:(O-M.left)/L,y:(k-M.top)/L};return N?kP(r,N,i.elementFromPoint(T.x,T.y),T.x,T.y):null},y=(O,k)=>{for(let N of[0,16,-16,40,-40,90]){let M=h(O,k+N);if(M)return M}return null},b=()=>{u=0,g("pointer",d&&y(d.x,d.y),c>0)},x=()=>{u||=window.setTimeout(b,Xue)},w=O=>{let{outer:k,scale:N}=bs(a),M=O.pointerType==="touch";M&&O.type==="pointermove"||(d={x:k.left+O.clientX*N,y:k.top+O.clientY*N},clearTimeout(c),c=M?window.setTimeout(_,Jue):0,x())},_=()=>{d=null,c=0,clearTimeout(u),u=0,g("pointer",null)},v=O=>{!O.relatedTarget&&O.pointerType!=="touch"&&_()},S=()=>{document.visibilityState==="hidden"&&_()},R=()=>{let O=i.activeElement?.closest(Mg),k=Jo(t);g("focus",O&&k?kP(r,k,O,0,0):null)},C=()=>{f=0;let O=o.getBoundingClientRect(),k=a.getBoundingClientRect();g("view",y(k.left+k.width/2,O.top+O.height/3))},I=()=>{d&&x(),f||=window.setTimeout(C,Zue)};i.addEventListener("pointermove",w,{passive:!0}),i.addEventListener("pointerdown",w,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",S),i.addEventListener("focusin",R),i.addEventListener("focusout",R),o.addEventListener("scroll",I,{passive:!0}),s.addEventListener("blur",_);let P=new ResizeObserver(I);return P.observe(a),I(),R(),()=>{clearTimeout(u),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",w),i.removeEventListener("pointerdown",w),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",S),i.removeEventListener("focusin",R),i.removeEventListener("focusout",R),o.removeEventListener("scroll",I),s.removeEventListener("blur",_),P.disconnect(),M0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var BX,VX,Xue,Zue,Jue,FX=p(()=>{"use strict";BX=l(H(),1),VX=l(Te(),1);Zc();Dg();Cr();Xue=80,Zue=250,Jue=1500});import{ScreenBody as Que}from"@spacepress-admin/screens";import{useRouteHref as efe}from"@spacepress-admin/schema";function tfe({id:e,to:t}){return/^\/screens\/[a-z0-9][a-z0-9-]*$/.test(t)?e==="screen-"+t.slice(9):/^\/collections\/[a-zA-Z0-9_-]+$/.test(t)?e==="collection-"+t.slice(13):t==="/media"||/^\/types\/(post|product|shop_order)(\/list)?$/.test(t)}function UX({title:e,close:t,children:n}){return(0,jo.jsx)(yo.Root,{title:e,open:!0,onOpenChange:o=>{o||t()},children:(0,jo.jsxs)(yo.Popup,{size:"large",className:"studio-workspace",children:[(0,jo.jsxs)(yo.Header,{children:[(0,jo.jsx)(yo.Heading,{}),(0,jo.jsx)(yo.CloseIcon,{})]}),n]})})}function nfe({title:e,path:t,close:n}){let o=efe(),r=new URL(o(t),window.location.href);r.searchParams.set("embed","1");let i=(0,_s.useRef)(null),s=(0,_s.useRef)(!1);function a(){(!s.current||window.confirm((0,zX.__)("Discard unsaved changes to this record?","spacepress-admin")))&&n()}return(0,_s.useEffect)(()=>{function d(c){c.origin!==window.location.origin||c.source!==i.current?.contentWindow||(c.data?.type==="spacepress:dirty"&&typeof c.data.dirty=="boolean"&&(s.current=c.data.dirty),c.data?.type==="spacepress:close-editor"&&a())}return window.addEventListener("message",d),()=>window.removeEventListener("message",d)}),(0,jo.jsx)(UX,{title:e,close:a,children:r.origin===window.location.origin&&(0,jo.jsx)("iframe",{ref:i,title:e,src:r.href,style:{display:"block",width:"100%",height:"68dvh",border:0}})})}function WX(e){let{body:t}=dn(),n=(0,jX.useSelect)(c=>c(Oe).getMenuItems(),[]),o=(0,_s.useMemo)(()=>n.filter(tfe),[n]),[r,i]=(0,_s.useState)(null),s=o.find(c=>c.id===r?.id);(0,_s.useEffect)(()=>{if(!t||!e||r)return;function c(u){if("key"in u&&(u.isComposing||!["Enter"," "].includes(u.key)))return;let f=u.target;if(!f||!("closest"in f)||typeof f.closest!="function")return;let m=f.closest("[data-sp-collection][data-sp-record]");if(!m||f.closest("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable=true]"))return;let{spCollection:g,spRecord:h}=m.dataset;if(!/^[1-9][0-9]*$/.test(h))return;let y=o.find(b=>b.to==="/collections/"+g);y&&(u.preventDefault(),u.stopPropagation(),i({id:y.id,record:h}))}return t.addEventListener("click",c,!0),t.addEventListener("keydown",c,!0),()=>{t.removeEventListener("click",c,!0),t.removeEventListener("keydown",c,!0)}},[t,e,o,r]);function a(){i(null),window.dispatchEvent(new Event("sp:records-changed"))}let d=s&&(s.to.startsWith("/screens/")?(0,jo.jsx)(UX,{title:s.label,close:a,children:(0,jo.jsx)(Que,{id:s.to.slice(9),host:"spacepress-admin",placement:"canvas",frame:(c,u)=>(0,jo.jsxs)("div",{className:"spacepress-admin-screen-page",children:[c?.description&&(0,jo.jsx)("p",{children:c.description}),u]})},s.id)}):(0,jo.jsx)(nfe,{title:s.label,path:s.to+(r?.record?"/"+r.record:""),close:a}));return{items:o,open:c=>i({id:c.id}),dialog:d}}var _s,jX,zX,jo,$X=p(()=>{"use strict";_s=l(H(),1);no();jX=l(Te(),1),zX=l(Pe(),1);oo();Xr();jo=l(E(),1)});import{useNavigate as ofe}from"@wordpress/route";function YX({close:e}){let t=ofe(),[n,o]=(0,e0.useState)([]);return(0,e0.useEffect)(()=>{let r=new AbortController;return(0,GX.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,IP.jsx)(t0.MenuGroup,{label:(0,qX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,IP.jsx)(t0.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var e0,GX,t0,qX,IP,KX=p(()=>{"use strict";e0=l(H(),1),GX=l(lo(),1),t0=l(nt(),1),qX=l(Pe(),1),IP=l(E(),1)});import{useNavigate as rfe}from"@wordpress/route";function MP({label:e,children:t}){return(0,Ie.jsx)(Dt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function ife({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,me.__)("No access","spacepress-admin"),info:(0,me.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,me.__)("Reconnecting","spacepress-admin"),info:(0,me.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,me.__)("Saving paused","spacepress-admin"),info:(0,me.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,me.__)("Syncing\u2026","spacepress-admin"),info:(0,me.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,me.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,me.sprintf)((0,me.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,me.sprintf)((0,me.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(Tn)?(0,me.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,me.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,me.sprintf)((0,me.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,me.sprintf)((0,me.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,JX(s.createdAt)),(0,me.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,me.__)("Published","spacepress-admin"),info:t?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,me.__)("This is what visitors see.","spacepress-admin")}}function sfe(e=[]){let t=e.length-2;return t>1?(0,me.sprintf)((0,me.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function afe({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=rfe(),{draft:s,live:a,unsaved:d,versions:c}=e,u=s?.number??a,f=!!s&&c.find(({id:_})=>_===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,me.__)("Unsaved","spacepress-admin"),saved:(0,me.__)("Unpublished","spacepress-admin"),live:(0,me.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,me.sprintf)((0,me.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,me.__)("Only you see these changes.","spacepress-admin"),saved:(0,me.sprintf)((0,me.__)("Version %d has been saved. Visitors see the live pages.","spacepress-admin"),u??0),live:u?(0,me.sprintf)((0,me.__)("Version %d is what visitors see.","spacepress-admin"),u):(0,me.__)("This is what visitors see.","spacepress-admin")}[m],{state:y,label:b,info:x}=e.shared||e.hold==="access"?ife(e):{state:m,label:g,info:h},w=()=>window.open(t,"_blank","noopener");return(0,Ie.jsxs)(jp,{label:(0,me.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Ie.jsx)(Dt.Dropdown,{popoverProps:{...NP,placement:"bottom-end"},renderToggle:({isOpen:_,onToggle:v})=>(0,Ie.jsxs)(ot,{variant:"ghost",type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":_,"aria-label":`${b}. ${x}`,children:[(0,Ie.jsx)("i",{className:"studio-status","data-state":y}),(0,Ie.jsx)("span",{children:n&&y==="saved"?XX(u??0):b}),(0,Ie.jsx)(Dt.Icon,{icon:lr,size:16})]}),renderContent:({onClose:_})=>(0,Ie.jsx)(MP,{label:(0,me.__)("Page versions","spacepress-admin"),children:(0,Ie.jsxs)(Dt.MenuGroup,{label:x,children:[c.map(v=>(0,Ie.jsx)(Dt.MenuItem,{info:[v.number===a?(0,me.__)("Live","spacepress-admin"):v.state==="published"?(0,me.__)("Published earlier","spacepress-admin"):(0,me.__)("Not published","spacepress-admin"),v.author,JX(v.createdAt),e.shared&&sfe(v.pages)].filter(Boolean).join(", "),onClick:()=>{_(),i({to:"/reviews/"+v.id})},children:XX(v.number)},v.id)),f&&(0,Ie.jsx)(Dt.MenuItem,{onClick:()=>{_(),o()},children:(0,me.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Ie.jsx)(Dt.MenuItem,{icon:Zi,iconPosition:"left",onClick:()=>{_(),w()},children:(0,me.__)("View live page","spacepress-admin")}),!c.length&&(0,Ie.jsx)("p",{className:"studio-hint",children:(0,me.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Ie.jsx)(bt,{icon:d5,label:(0,me.__)("View live page","spacepress-admin"),onClick:w})]})}function lfe({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,zg.useDispatch)(Fg.store),{hasUndo:r,hasRedo:i}=(0,zg.useSelect)(w=>({hasUndo:w(Fg.store).hasUndo(),hasRedo:w(Fg.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:u,review:f,dismiss:m}=e,g=!!e.hold,h=(0,jg.useRef)(null),y=(0,jg.useRef)(null);(0,jg.useEffect)(()=>{c&&y.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,me.__)("Saving","spacepress-admin"):a==="publish"?(0,me.__)("Publishing","spacepress-admin"):s?(0,me.__)("Save Version","spacepress-admin"):d?(0,me.__)("Review & publish","spacepress-admin"):c?(0,me.__)("Live","spacepress-admin"):(0,me.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Ie.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Ie.jsxs)(jp,{label:(0,me.__)("Changes","spacepress-admin"),children:[(0,Ie.jsx)(bt,{icon:E5,label:(0,me.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Ie.jsx)(bt,{icon:l5,label:(0,me.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Ie.jsx)("span",{className:"studio-rule"}),(0,Ie.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Ie.jsx)(ot,{variant:s||d?"default":"tint",type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:w=>{w.detail<2&&(s?u():d?f():x())},children:b}),(0,Ie.jsx)(Dt.Dropdown,{popoverProps:{...NP,placement:"bottom-end"},renderToggle:({isOpen:w,onToggle:_})=>(0,Ie.jsx)(ot,{variant:"ghost",type:"button","aria-label":(0,me.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":w,disabled:!!a,onClick:_,children:(0,Ie.jsx)(Dt.Icon,{icon:lr,size:16})}),renderContent:({onClose:w})=>(0,Ie.jsxs)(MP,{label:(0,me.__)("More ways to save","spacepress-admin"),children:[(0,Ie.jsx)(Dt.MenuItem,{icon:jr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{w(),f()},children:s?(0,me.__)("Save and review to publish","spacepress-admin"):(0,me.__)("Review & publish","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:Zi,iconPosition:"left",disabled:!t,onClick:()=>{w(),x()},children:(0,me.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Ie.jsxs)(Dt.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Ie.jsxs)("div",{role:"status",children:[(0,Ie.jsx)("strong",{children:(0,me.sprintf)((0,me.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Ie.jsx)("p",{children:c.hidden.length?(0,me.sprintf)((0,me.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,me.__)("This is what visitors see.","spacepress-admin")})]}),(0,Ie.jsx)(ot,{variant:"ghost",ref:y,type:"button",className:"studio-action",onClick:x,children:(0,me.__)("Open","spacepress-admin")})]})]})}function QX({data:e,setData:t,back:n,previewing:o,setPreviewing:r,phone:i,setPhone:s,outline:a,setOutline:d,all:c,setAll:u,many:f,narrow:m,versions:g,liveUrl:h,shareable:y,share:b,openTools:x,people:w,pages:_,follow:v,notes:S,chat:R}){let C=(0,zg.useSelect)(N=>N(Fg.store).getEntityRecord("root","__unstableBase",void 0),[]),{items:I,open:P,dialog:O}=WX(!o&&!e&&!c),k=(0,ZX.decodeEntities)(C?.name??"")||(0,me.__)("Pages","spacepress-admin");return(0,Ie.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,me.__)("Space Canvas","spacepress-admin"),children:[(0,Ie.jsxs)(jp,{label:(0,me.__)("Space","spacepress-admin"),className:"studio-space",children:[n,(0,Ie.jsx)(Dt.Dropdown,{popoverProps:NP,renderToggle:({isOpen:N,onToggle:M})=>(0,Ie.jsxs)(ot,{variant:"ghost",type:"button",className:"studio-text",onClick:M,"aria-haspopup":"true","aria-expanded":N,"aria-label":k,children:[(0,Ie.jsx)("span",{children:k}),(0,Ie.jsx)(Dt.Icon,{icon:lr,size:16})]}),renderContent:({onClose:N})=>{let M=L=>()=>{N(),L()};return(0,Ie.jsxs)(MP,{label:k,children:[(0,Ie.jsxs)(Dt.MenuGroup,{label:(0,me.__)("Space Canvas","spacepress-admin"),children:[f&&(0,Ie.jsx)(Dt.MenuItem,{icon:lm,iconPosition:"left",onClick:M(()=>u(!c)),children:c?(0,me.__)("Edit one page","spacepress-admin"):(0,me.__)("Show all pages","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:f5,iconPosition:"left",disabled:!y,onClick:M(b),children:(0,me.__)("Share for review","spacepress-admin")}),(0,Ie.jsx)(Dt.MenuItem,{icon:cr,iconPosition:"left",onClick:M(x),children:(0,me.__)("Editing tools","spacepress-admin")})]}),I.length>0&&(0,Ie.jsx)(Dt.MenuGroup,{label:(0,me.__)("Data","spacepress-admin"),children:I.map(L=>(0,Ie.jsx)(Dt.MenuItem,{onClick:M(()=>P(L)),children:L.label},L.id))}),(0,Ie.jsx)(YX,{close:N})]})}}),(0,Ie.jsx)(bt,{icon:xC,label:(0,me.__)("Pages and sections","spacepress-admin"),pressed:a,"data-studio-outline":!0,disabled:o||e,onClick:()=>d(!a)}),t&&(0,Ie.jsx)(ot,{variant:"ghost",type:"button",className:"studio-text","data-studio-fields":!0,"aria-expanded":e,onClick:()=>t(!e),children:(0,me.__)("Fields","spacepress-admin")})]}),(0,Ie.jsxs)("div",{className:"studio-modes",children:[(0,Ie.jsx)(jp,{label:(0,me.__)("Mode","spacepress-admin"),children:(0,Ie.jsx)(pa,{label:(0,me.__)("Mode","spacepress-admin"),value:o?"preview":"edit",onChange:N=>{t?.(!1),r(N==="preview")},options:[{value:"edit",label:(0,me.__)("Edit","spacepress-admin"),content:(0,me.__)("Edit","spacepress-admin")},{value:"preview",label:(0,me.__)("Preview","spacepress-admin"),content:(0,me.__)("Preview","spacepress-admin")}]})}),(0,Ie.jsxs)(jp,{label:(0,me.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Ie.jsx)(bt,{icon:eY,label:(0,me.__)("Desktop","spacepress-admin"),pressed:!i,onClick:()=>s(!1)}),(0,Ie.jsx)(bt,{icon:qC,label:(0,me.__)("Phone","spacepress-admin"),pressed:i,onClick:()=>s(!0)})]})]}),(0,Ie.jsx)("span",{className:"studio-space-between"}),g.supported&&(0,Ie.jsxs)(afe,{versions:g,liveUrl:h,narrow:m,chat:R,children:[(0,Ie.jsx)(QK,{people:w,pages:_,following:v.following?.user??null,go:v.go,follow:v.follow}),!o&&!e&&(0,Ie.jsx)(hX,{notes:S})]}),O,(0,Ie.jsx)(lfe,{versions:g,homeUrl:C?.home})]})}var jg,Dt,Fg,zg,ZX,me,Ie,NP,XX,JX,eZ=p(()=>{"use strict";no();jg=l(H(),1),Dt=l(nt(),1),Fg=l(vt(),1),zg=l(Te(),1),ZX=l(Sv(),1),me=l(Pe(),1);qe();$X();KX();Cr();vP();z1();ps();Ie=l(E(),1),NP={placement:"bottom-start",offset:6,className:"studio-menu"};XX=e=>(0,me.sprintf)((0,me.__)("Version %d","spacepress-admin"),e);JX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function lu(e,t,n){let[o,...r]=t,i={...e},s=r.length?lu(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function tZ(e){let n=Object.values((0,xr.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,xr.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,xr.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,xr.hasBlockSupport)(e,"typography.textAlign"),color:(0,xr.hasBlockSupport)(e,"color")&&(0,xr.hasBlockSupport)(e,"color.text",!0),background:(0,xr.hasBlockSupport)(e,"color")&&(0,xr.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,xr.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,xr.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:AP(e,"spacing.padding","top"),sides:AP(e,"spacing.padding","left"),gap:AP(e,"spacing.margin","bottom")}}function nZ(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=LP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function DP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var xr,Ug,AP,OP,_a,LP,oZ=p(()=>{"use strict";xr=l(vi(),1);Ug=(e,t)=>t.reduce((n,o)=>n?.[o],e),AP=(e,t,n)=>{let o=(0,xr.hasBlockSupport)(e,t)&&Ug(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};OP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,_a={bold:"core/bold",italic:"core/italic",link:"core/link"},LP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Wg(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function iZ(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,cfe)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(dfe))continue;let c=t.getComputedStyle(a);o(Wg(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(u=>u.nodeType===Node.TEXT_NODE&&u.nodeValue?.trim())&&o(Wg(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Wg(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,rZ);return s.includes("#ffffff")||s.splice(rZ-1,1,"#ffffff"),s}function VP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Ml.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Ml.jsx)("button",{type:"button",className:"is-none","aria-label":(0,BP.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Ml.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Ml.jsx)(n0.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Ml.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,BP.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Ml.jsx)(n0.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var n0,BP,Ml,cfe,dfe,rZ,sZ=p(()=>{"use strict";n0=l(nt(),1),BP=l(Pe(),1),Ml=l(E(),1),cfe=400,dfe='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',rZ=5});function Al({label:e,children:t}){return(0,be.jsxs)("div",{className:"studio-row",children:[(0,be.jsx)("span",{"aria-hidden":"true",children:e}),(0,be.jsx)("div",{children:t})]})}function $g({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,kn.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,be.jsx)(Al,{label:e,children:(0,be.jsxs)("div",{className:"studio-length",children:[(0,be.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,be.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Ve.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function pfe({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Jc.useSelect)(g=>{let h=g(Ci.store).getSelectionStart(),y=g(Ci.store).getSelectionEnd();return h.clientId===e&&y.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&y.offset!==void 0?{start:Math.min(h.offset,y.offset),end:Math.max(h.offset,y.offset)}:null},[e,r]),[s,a]=(0,kn.useState)(null),d=String(n[r]??""),c=DP(d,i);if(!c||!lZ(t,r))return null;let u=t==="core/button",f=u?String(n.url??""):c.active(_a.link)?.attributes?.url??"",m=g=>{if(u)return o({url:g});let h=DP(d,s);g?o({[r]:h.toggle(_a.link,{url:g})}):h.active(_a.link)&&o({[r]:h.toggle(_a.link)})};return(0,be.jsx)(Al,{label:(0,Ve.__)("Words","spacepress-admin"),children:(0,be.jsxs)("div",{role:"group","aria-label":(0,Ve.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,be.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(_a.bold),onClick:()=>o({[r]:c.toggle(_a.bold)}),children:(0,be.jsx)(ks.Icon,{icon:_C,size:18})}),(0,be.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(_a.italic),onClick:()=>o({[r]:c.toggle(_a.italic)}),children:(0,be.jsx)(ks.Icon,{icon:kC,size:18})}),(0,be.jsx)(ks.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,be.jsx)("button",{type:"button","aria-label":(0,Ve.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,be.jsx)(ks.Icon,{icon:tm,size:17})}),renderContent:({onClose:g})=>(0,be.jsx)(Ci.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function ufe({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=lZ(e,o)&&nZ(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,be.jsx)(Al,{label:(0,Ve.__)("Icon","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)(ks.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-label":r.current?(0,Ve.__)("Change icon","spacepress-admin"):(0,Ve.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Ve.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,be.jsx)("div",{className:"studio-symbols",children:LP.map(a=>(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action","aria-label":(0,Ve.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Ve.__)("Remove","spacepress-admin")})]})})}function ffe({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Jc.useDispatch)(Ci.store),a=k=>void s(e,k),d=(0,kn.useMemo)(()=>tZ(t),[t]),[c,u]=(0,kn.useState)([]);(0,kn.useEffect)(()=>u(iZ(o)),[o,e]);let[f,m]=(0,kn.useState)({}),{style:g}=n;(0,kn.useEffect)(()=>{let k=()=>{let M=o.querySelector(`[data-block="${e}"]`),L=o.ownerDocument.defaultView;if(!M||!L)return;let T=L.getComputedStyle(OP(M,t)),A=L.getComputedStyle(t==="core/image"||t==="core/button"?M:OP(M,t));m({size:T.fontSize,weight:T.fontWeight,align:T.textAlign,color:T.color,background:T.backgroundColor,corners:T.borderTopLeftRadius,vertical:T.paddingTop,sides:T.paddingLeft,gap:A.marginBottom})};k();let N=setTimeout(k,120);return()=>clearTimeout(N)},[o,e,t,n,r]);let h=(...k)=>a({style:k.reduce((N,[M,L])=>lu(N,M,L),g)}),y=k=>Math.max(0,Math.round(parseFloat(k??"")||0)),b=(...k)=>N=>h(...k.map(M=>[M,N+"px"])),x=(k,N)=>{let M=Ug(g,k);return typeof M=="string"&&/^#[\da-f]{6}$/i.test(M)?M.toLowerCase():Wg(N??"")},w=(k,N,M)=>a({[N]:void 0,style:lu(g,["color",k],M)}),_=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",S=Ug(g,["background","backgroundImage"]),R=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,be.jsx)(Al,{label:(0,Ve.__)("Align","spacepress-admin"),children:(0,be.jsx)(pa,{label:(0,Ve.__)("Align","spacepress-admin"),value:v,onChange:k=>h([["typography","textAlign"],k]),options:[{value:"left",label:(0,Ve.__)("Left","spacepress-admin"),content:(0,be.jsx)(ks.Icon,{icon:IR,size:18})},{value:"center",label:(0,Ve.__)("Center","spacepress-admin"),content:(0,be.jsx)(ks.Icon,{icon:TR,size:18})},{value:"right",label:(0,Ve.__)("Right","spacepress-admin"),content:(0,be.jsx)(ks.Icon,{icon:MR,size:18})}]})}),I=d.color&&(0,be.jsx)(Al,{label:(0,Ve.__)("Color","spacepress-admin"),children:(0,be.jsx)(VP,{label:(0,Ve.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:c,onChange:k=>w("text","textColor",k)})}),{text:P}=d,O=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,be.jsxs)(be.Fragment,{children:[P&&(0,be.jsxs)("div",{className:"studio-group",children:[d.size&&(0,be.jsx)($g,{label:(0,Ve.__)("Size","spacepress-admin"),min:10,max:120,value:y(f.size),onChange:k=>a({fontSize:void 0,style:lu(g,["typography","fontSize"],k+"px")})}),d.weight&&(0,be.jsx)(Al,{label:(0,Ve.__)("Weight","spacepress-admin"),children:(0,be.jsx)(pa,{label:(0,Ve.__)("Weight","spacepress-admin"),value:_,onChange:k=>h([["typography","fontWeight"],k]),options:[{value:"400",label:(0,Ve.__)("Regular","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Ve.__)("Medium","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Ve.__)("Bold weight","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,be.jsx)(pfe,{clientId:e,name:t,attributes:n,update:a}),I,(0,be.jsx)(ufe,{name:t,attributes:n,update:a})]}),O&&(0,be.jsxs)("div",{className:"studio-group",children:[d.background&&(0,be.jsx)(Al,{label:(0,Ve.__)("Background","spacepress-admin"),children:(0,be.jsx)(VP,{none:!0,label:(0,Ve.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:c,onChange:k=>w("background","backgroundColor",k)})}),d.picture&&(0,be.jsx)(Al,{label:(0,Ve.__)("Picture","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:i,children:S?.url?(0,Ve.__)("Replace","spacepress-admin"):(0,Ve.__)("Add","spacepress-admin")}),S?.url&&(0,be.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Ve.__)("Remove","spacepress-admin")})]})}),!P&&I,!P&&C,d.corners&&(0,be.jsx)($g,{label:(0,Ve.__)("Corners","spacepress-admin"),max:60,value:y(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,be.jsx)($g,{label:(0,Ve.__)("Top, bottom","spacepress-admin"),max:160,value:y(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,be.jsx)($g,{label:(0,Ve.__)("Sides","spacepress-admin"),max:160,value:y(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)($g,{label:(0,Ve.__)("Gap below","spacepress-admin"),max:200,value:y(f.gap),onChange:b(["spacing","margin","bottom"])})}),R&&(P||O||d.gap)&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(ot,{variant:"ghost",type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Ve.__)("Reset Style","spacepress-admin")})})]})}function cZ({body:e,index:t,height:n,locked:o,field:r,narrow:i,closeFields:s}){let{selectBlock:a,clearSelectedBlock:d,moveBlocksUp:c,moveBlocksDown:u,duplicateBlocks:f,removeBlock:m,updateBlockAttributes:g}=(0,Jc.useDispatch)(Ci.store),h=(0,Jc.useSelect)(A=>{let F=A(Ci.store),D=F.getSelectedBlockClientId(),V=D&&F.getBlock(D);if(!V)return null;let B=F.getBlockRootClientId(D),$=F.getBlockOrder(B??""),U=$.indexOf(D),q=F.getBlockEditingMode(D)==="default";return{clientId:D,block:V,free:q,up:q&&U>0&&F.canMoveBlock(D),down:q&&U<$.length-1&&F.canMoveBlock(D),remove:q&&F.canRemoveBlock(D),duplicate:q&&(0,o0.hasBlockSupport)(V.name,"multiple",!0)&&F.canInsertBlockType(V.name,B??void 0)}},[]),y=h?.clientId,b=(0,Jc.useSelect)(A=>{let F=A(Ci.store);return y?F.getBlockParents(y).map(D=>D+"|"+F.getBlockName(D)).join(" "):""},[y]),[x,w]=(0,kn.useState)(!1),[_,v]=(0,kn.useState)(!i),{data:S,setWhole:R}=dn(),C=(0,kn.useRef)(null);if((0,kn.useEffect)(()=>{S&&C.current?.focus({preventScroll:!0})},[S]),(0,kn.useEffect)(()=>{let A=C.current;if(!A||!S||x)return;let F=D=>{D.key!=="Escape"||D.defaultPrevented||D.isComposing||D.target instanceof HTMLInputElement&&D.target.type==="search"&&D.target.value||(D.stopPropagation(),s())};return A.addEventListener("keydown",F),()=>A.removeEventListener("keydown",F)},[S,x,s]),(0,kn.useEffect)(()=>()=>R(null),[y,R]),(0,kn.useEffect)(()=>w(!1),[y]),(0,kn.useEffect)(()=>{r&&v(!0)},[r]),!h)return null;let{block:I}=h,{name:P}=I,O=I.attributes,k=b.split(" ").filter(Boolean).map(A=>A.split("|")),N=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,P),M=({id:A,url:F,alt:D})=>{g(I.clientId,P==="core/image"?{id:A,url:F,alt:e1(I.clientId,{url:O.url,alt:ei(O.alt)},{url:F,alt:D})}:{style:lu(O.style,["background","backgroundImage"],{id:A,url:F,source:"file"})})},L=A=>void g(I.clientId,{alt:A}),T=P==="core/image"?O.url:Ug(O.style,["background","backgroundImage"])?.url;return(0,be.jsx)("aside",{ref:C,className:"studio-panel studio-inspector","data-field":!!r||void 0,"data-open":S||_||void 0,"aria-label":S?(0,Ve.__)("Page fields","spacepress-admin"):(0,Ve.__)("Selected block","spacepress-admin"),tabIndex:S?-1:void 0,children:x?(0,be.jsx)(t1,{value:T,of:P==="core/image"?{at:I.clientId,alt:ei(O.alt),describe:L}:void 0,choose:M,back:()=>w(!1)}):(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"studio-trail",children:[(0,be.jsx)("nav",{"aria-label":(0,Ve.__)("Where the block is","spacepress-admin"),children:(0,be.jsx)("ol",{children:[...S?[]:[(0,be.jsx)("button",{type:"button",onClick:()=>void d(),children:(0,Ve.__)("Content","spacepress-admin")},"page")],...(S?[]:k).map(([A,F])=>(0,be.jsx)("button",{type:"button",onClick:()=>void a(A,null),children:xs(F,A===k[0][0])},A)),...r?[(0,be.jsx)("button",{type:"button",onClick:()=>R("all"),children:xs(P,!k.length)},"block"),...r.section?[(0,be.jsx)("button",{type:"button",title:r.section,onClick:()=>R("section"),children:r.section},"section")]:[],r.label]:[xs(P,!k.length)]].slice(-3).map((A,F,D)=>(0,be.jsx)("li",{"aria-current":F===D.length-1?"true":void 0,children:A},F))})}),(S||r)&&(0,be.jsx)(ot,{variant:"ghost",type:"button",className:"studio-text studio-done",onClick:S?s:()=>void d(),children:(0,Ve.__)("Done","spacepress-admin")}),i&&!S&&!r&&(0,be.jsx)(bt,{icon:lr,className:"studio-sheet-toggle",label:_?(0,Ve.__)("Hide settings","spacepress-admin"):(0,Ve.__)("Show settings","spacepress-admin"),"aria-expanded":_,onClick:()=>v(!_)})]}),!S&&!r&&!o&&(i||h.up||h.down||h.remove||h.duplicate)&&(0,be.jsxs)("div",{role:"group","aria-label":(0,Ve.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,be.jsx)(H1,{body:e,index:t,docked:!0}),(0,be.jsx)(bt,{icon:jr,label:(0,Ve.__)("Move up","spacepress-admin"),disabled:!h.up,onClick:()=>void c([I.clientId],aZ(k))}),(0,be.jsx)(bt,{icon:Ki,label:(0,Ve.__)("Move down","spacepress-admin"),disabled:!h.down,onClick:()=>void u([I.clientId],aZ(k))}),(0,be.jsx)(bt,{icon:Ks,label:(0,Ve.__)("Duplicate","spacepress-admin"),disabled:!h.duplicate,onClick:()=>void f([I.clientId])}),(0,be.jsx)(bt,{icon:yc,label:(0,Ve.__)("Remove","spacepress-admin"),disabled:!h.remove,onClick:()=>void m(I.clientId)})]}),(0,be.jsxs)("div",{className:"studio-settings",children:[P==="core/image"&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(dg,{at:I.clientId,url:O.url,alt:O.alt,replace:()=>w(!0),remove:()=>void g(I.clientId,{id:void 0,url:void 0,alt:""}),describe:L})}),N&&(0,be.jsx)("div",{className:"studio-group studio-fields",children:(0,be.jsx)(Ci.InspectorControls.Slot,{})}),!S&&h.free&&!o&&!r&&(0,be.jsx)(ffe,{clientId:I.clientId,name:P,attributes:O,body:e,height:n,choosePicture:()=>w(!0)},I.clientId)]})]})})}var kn,Ci,o0,ks,Jc,Ve,be,lZ,aZ,dZ=p(()=>{"use strict";no();kn=l(H(),1),Ci=l(nn(),1),o0=l(vi(),1),ks=l(nt(),1),Jc=l(Te(),1),Ve=l(Pe(),1);qe();oZ();hP();sZ();Xr();Eg();HT();ps();be=l(E(),1);lZ=(e,t)=>(0,o0.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";aZ=e=>e.at(-1)?.[0]??""});function uZ({versions:e}){let t=(0,du.useSelect)(c=>c(cu.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},u,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,du.useDispatch)(cu.store),o=(0,du.useRegistry)();(0,pZ.useLayoutEffect)(()=>{let c=()=>{for(let{id:u}of o.select(cu.store).getNotices())u.startsWith("collab-")&&o.dispatch(cu.store).removeNotice(u)};return c(),o.subscribe(c,cu.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,_o.jsxs)("div",{className:"studio-notices",children:[d&&(0,_o.jsx)("div",{role:"status","data-status":"warning",children:(0,_o.jsx)("p",{children:i==="access"?(0,Rs.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,Rs.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,_o.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,_o.jsx)("p",{children:(0,Rs.sprintf)((0,Rs.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,_o.jsx)("a",{className:"studio-action",href:Ac().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,Rs.__)("Compare","spacepress-admin")}),(0,_o.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,Rs.__)("Keep mine","spacepress-admin")}),(0,_o.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,Rs.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:u,content:f,actions:m,isDismissible:g})=>(0,_o.jsxs)("div",{role:u==="error"?"alert":"status","data-status":u,children:[(0,_o.jsx)("p",{children:f}),m?.map(({label:h,url:y,onClick:b})=>y?(0,_o.jsx)("a",{className:"studio-action",href:y,children:h},h):(0,_o.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,_o.jsx)(bt,{icon:qs,label:(0,Rs.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var pZ,du,Rs,cu,_o,fZ=p(()=>{"use strict";no();pZ=l(H(),1),du=l(Te(),1),Rs=l(Pe(),1);qe();cu=l(xo(),1);Pp();ps();_o=l(E(),1)});function mfe(e,t){let n=(0,qg.useSelect)(o=>o(r0.store).getBlocks(),[]);return(0,Gg.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>mZ(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > :is(.sp-inline-block, .sp-react-island-block):only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ol.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?BK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>lP(s,r))).map(s=>({...s,at:()=>mZ(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ol.__)("Footer","spacepress-admin"))]},[e,n,t])}function hZ({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:u,unsaved:f,opening:m,more:g,loading:h,loadMore:y}=t,{selectBlock:b,clearSelectedBlock:x}=(0,qg.useDispatch)(r0.store),w=(0,qg.useSelect)(L=>{let T=L(r0.store),A=T.getSelectedBlockClientId();return A?[A,...T.getBlockParents(A)].join(" "):""},[]).split(" "),[_,v]=(0,Gg.useState)(""),S=mfe(o,r),{setWhole:R}=dn(),[C,I]=(0,Gg.useState)(""),P=C.trim().toLocaleLowerCase(),O=L=>L.toLocaleLowerCase().includes(P),k=L=>O(L.title)||O(L.path??""),N=S.filter(L=>O(L.name)),M=c.map((L,T)=>({page:L,index:T})).filter(({page:L})=>k(L)||L.key===u&&N.length>0);return(0,Bn.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:L=>{L.key==="Escape"&&(L.stopPropagation(),a())},"aria-label":(0,Ol.__)("Pages and sections","spacepress-admin"),children:[(c.length+S.length>6||C||g)&&(0,Bn.jsx)("div",{className:"studio-find",children:(0,Bn.jsx)("input",{type:"search","aria-label":(0,Ol.__)("Find pages and sections","spacepress-admin"),placeholder:(0,Ol.__)("Find a page or section","spacepress-admin"),value:C,onChange:L=>I(L.target.value)})}),!M.length&&!h&&P&&(0,Bn.jsx)("p",{role:"status",children:(0,Ol.__)("No matches in these pages.","spacepress-admin")}),(0,Bn.jsx)("ul",{children:M.map(({page:L,index:T})=>(0,Bn.jsxs)("li",{children:[(0,Bn.jsxs)("button",{type:"button","aria-current":L.key===u?"page":void 0,"aria-busy":m===L.key,onClick:()=>i(L,T),children:[(0,Bn.jsx)(gZ.Icon,{icon:L.path!==null&&L.path===n?Ji:rl,size:16}),(0,Bn.jsxs)("span",{children:[L.title,L.path&&L.path!=="/"&&(0,Bn.jsx)("small",{"aria-hidden":"true",children:L.path})]}),(0,Bn.jsx)(j1,{people:e,page:L.key}),f.has(L.key)&&(0,Bn.jsx)(U1,{})]}),L.key===u&&S.length>0&&(0,Bn.jsx)("ul",{children:(k(L)?S:N).map(A=>(0,Bn.jsx)("li",{children:(0,Bn.jsx)("button",{type:"button","aria-current":(A.clientId?w.includes(A.clientId):A.key===_)?"true":void 0,onClick:()=>{R("all"),v(A.key),A.clientId?b(A.clientId,null):x(),s(A.at())},children:A.name})},A.key))})]},L.path??L.key))}),g&&(0,Bn.jsx)(ot,{variant:"tint",type:"button",className:"studio-action",disabled:h,onClick:y,children:(0,Ol.__)("Show more pages","spacepress-admin")})]})}var Gg,gZ,r0,qg,Ol,Bn,mZ,bZ=p(()=>{"use strict";no();Gg=l(H(),1),gZ=l(nt(),1),r0=l(nn(),1),qg=l(Te(),1),Ol=l(Pe(),1);qe();z1();Xr();Eg();$1();Bn=l(E(),1),mZ=e=>e?.getBoundingClientRect().top??0});function xZ(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Qc(e,t){let n=xZ(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??HP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function pu(e,t){let n=xZ(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,HP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??HP(e))-r)}var HP,i0=p(()=>{"use strict";HP=e=>e.documentElement.scrollHeight});function yZ({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,zo.useState)(t),[c,u]=(0,zo.useState)(""),f=(0,zo.useRef)(i);f.current=i;let m=(0,zo.useRef)(null),g=(0,zo.useRef)(n);(0,zo.useEffect)(()=>{s.current=()=>{let _=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:_?.defaultView&&_.readyState==="complete"?Qc(_,_.defaultView.scrollY):null}}},[s,a]),(0,zo.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(_,v){let S=_.getAttribute("href"),R=new URL(v.link,window.location.origin);if(!S||!URL.canParse(S,R))return;let C=new URL(S,R),I=C.origin===window.location.origin?await e.find(C.pathname):void 0;I?(u(""),g.current=null,d(I)):u((0,Yg.sprintf)((0,Yg.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function y(_){_.key==="Escape"&&!_.defaultPrevented&&f.current()}(0,zo.useEffect)(()=>(document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)),[]);let b=(0,zo.useRef)(a);b.current=a;let x=(0,zo.useRef)(new WeakSet);function w(_){!_||x.current.has(_)||(x.current.add(_),_.addEventListener("click",v=>{let S=v.target.closest("a[href], area[href]");!S||S.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(S,b.current))},!0),_.addEventListener("auxclick",v=>v.preventDefault(),!0),_.addEventListener("keydown",y))}return(0,zo.useEffect)(()=>{let _=requestAnimationFrame(function v(){let S=m.current?.querySelector("iframe")?.contentDocument;w(S),(!S||S.URL==="about:blank"||S.readyState!=="complete")&&(_=requestAnimationFrame(v))});return()=>cancelAnimationFrame(_)},[a]),(0,Kg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Yg.__)("Preview","spacepress-admin"),children:[(0,Kg.jsx)(W1,{page:a,copy:r(a),onLoad:({contentDocument:_})=>{w(_),_&&g.current&&_.defaultView?.scrollTo(0,pu(_,g.current))}},a.key),(0,Kg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var zo,Yg,Kg,wZ=p(()=>{"use strict";zo=l(H(),1),Yg=l(Pe(),1);$1();i0();Kg=l(E(),1)});import{ReviewItems as gfe,useReview as hfe}from"@spacepress-admin/admin-toolkit";function vZ({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:u}=hfe(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],y=r?(0,zt.sprintf)((0,zt.__)("Publish %s?","spacepress-admin"),r.title):(0,zt.__)("Review & publish","spacepress-admin");return(0,Rn.jsxs)(yr.Modal,{title:y,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,Rn.jsx)(yr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,zt.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,Rn.jsx)(yr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,zt.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,zt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,Rn.jsx)(yr.Notice,{status:"warning",isDismissible:!1,children:(0,zt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,Rn.jsx)("p",{children:f.state==="published"?(0,zt.__)("This version is already published.","spacepress-admin"):(0,zt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,Rn.jsx)(yr.Spinner,{}),r&&(m||a)&&(0,Rn.jsxs)(Rn.Fragment,{children:[(0,Rn.jsx)("p",{className:"studio-publish__lead",children:(0,zt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,Rn.jsx)("p",{className:"studio-publish__lead",children:(0,zt.sprintf)((0,zt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,Rn.jsx)(yr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,zt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,zt.sprintf)((0,zt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,zt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,Rn.jsxs)(yr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,zt.sprintf)((0,zt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,zt.__)("Visitors never see notes.","spacepress-admin")]}),(0,Rn.jsx)(gfe,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,Rn.jsxs)("footer",{children:[(0,Rn.jsx)(yr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,zt.__)("Keep editing","spacepress-admin")}),m&&(0,Rn.jsx)(yr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void u("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,zt.__)("Publishing","spacepress-admin"):(0,zt.__)("Publish","spacepress-admin")})]})]})}var yr,zt,Rn,SZ=p(()=>{"use strict";yr=l(nt(),1),zt=l(Pe(),1),Rn=l(E(),1)});function wfe(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function _Z(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function vfe(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(Ei.store).getEditedEntityRecord("postType",t,n);if(i&&EZ({...i,content:Yc(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function kZ(e,{records:t,build:n},o){let r=e.resolveSelect(Ei.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),u=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(u&&EZ(u,a.data))continue;if(Tn(a.name)){await vfe(e,a)||s.push(a);continue}(!!u&&a.build===void 0&&n===o.build&&a.version===o.versionOf(UP(a))&&a.base===(d?u._rev:u.sp_base)&&!e.select(Ei.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function Sfe(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,WP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([u,f])=>u.startsWith("_")||/^(style|className|url|id)$/.test(u)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function TZ({ready:e,build:t,draft:n,collect:o}){let r=(0,uu.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,uu.useDispatch)(CZ.store),c=(0,uu.useSelect)(h=>{let y=h(Ei.store).getCurrentUser()?.id,b=h(Ei.store).getEntityRecord("root","__unstableBase",void 0)?.home;return y&&b?[yfe,y,new URL(b).pathname].join("-"):null},[]),u=(0,Ll.useRef)({build:t,draft:n,collect:o});u.current={build:t,draft:n,collect:o};let f=(0,Ll.useCallback)(h=>{let{draft:y}=u.current;return y?.items.some(b=>kt(k1[b.rest],b.id)===h)?y.id:null},[]),m=(0,Ll.useCallback)(()=>{if(!c)return;if(zP)return _Z(c,null);let h=r.select(Ei.store),y=u.current.collect().flatMap(({name:_,id:v,data:S})=>{if(!Number(v))return[];let R=kt(_,v),C=_==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,I=h.getEditedEntityRecord("postType",_,v);return[{name:_,id:Number(v),title:String(Jp(I&&I.title)||(0,Uo.__)("(no title)","spacepress-admin")),version:f(R),data:S,base:(_==="sp_tsx_text"?C?.rev:bi.get(R)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(y.map(UP)),x=Xg.get(c),w=(x?.records??[]).filter(_=>!b.has(UP(_))).map(_=>x.build===u.current.build?_:{..._,build:x.build});_Z(c,{at:y.length||!x?Date.now():x.at,build:u.current.build,records:[...y,...w]})},[c,r,f]),g=(0,Ll.useCallback)(async h=>{if(!c)return;let y=R=>R.length?Xg.set(c,{...h,records:R}):Xg.delete(c),{fresh:b,old:x}=await kZ(r,h,{build:u.current.build,versionOf:f});if(!b.length&&!x.length){y([]),d(FP),m();return}y([...b,...x]);let w=R=>{y(R),d(FP),d(bfe),m(),R.length&&g({...h,records:R})},_=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let R=await kZ(r,h,{build:u.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(Ei.store),I=[...R.old],P=!0;for(let k of R.fresh){let N=P?{}:{isCached:!0};if(k.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(k.id,k.page,k.base,k.data,N)){I.push(k);continue}}else{let M=r.select(Ei.store).getRawEntityRecord("postType",k.name,k.id),{content:L,...T}=k.data,A=typeof L=="string"?qc(L,M?._rev):void 0;await C("postType",k.name,k.id,{...T,...A!==void 0&&{content:A,blocks:(0,WP.parse)(A)}},N)}P=!1}w(I);let O=R.fresh.filter(k=>!I.includes(k));O.length&&s((0,Uo.sprintf)((0,Uo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),jP(O)),{type:"snackbar",id:"studio-recovered"})},S=()=>navigator.clipboard.writeText(Sfe(x)).then(()=>void s((0,Uo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Uo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Uo.sprintf)((0,Uo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),jP(b),_),x.length>0&&(0,Uo.sprintf)((0,Uo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),jP(x),_)].filter(Boolean).join(" "),{id:FP,isDismissible:!1,actions:[...b.length?[{label:(0,Uo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,Uo.__)("Copy text","spacepress-admin"),onClick:()=>void S()}]:[],{label:(0,Uo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:R}of[...b,...x])window.sessionStorage.removeItem(xfe(R));w([])}}]})},[c,r,f,m,d,s,a,i]);(0,Ll.useEffect)(()=>{if(!e||!c)return;zP=!1;let h=Xg.get(c)??(r.select(Ei.store).__experimentalGetDirtyEntityRecords().length?null:wfe(c));h&&(Xg.set(c,h),g(h));let y=0,b=()=>{y||=window.setTimeout(()=>{y=0,m()},400)},x=()=>{clearTimeout(y),y=0,m()},w=r.subscribe(b,Ei.store);return window.addEventListener("pagehide",x),()=>{w(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Ll,WP,Ei,uu,RZ,Uo,CZ,FP,bfe,xfe,yfe,Xg,zP,UP,jP,EZ,PZ=p(()=>{"use strict";Ll=l(H(),1),WP=l(vi(),1),Ei=l(vt(),1),uu=l(Te(),1),RZ=l(Ia(),1),Uo=l(Pe(),1),CZ=l(xo(),1);Lo();Cr();xg();C1();FP="studio-recovery",bfe="wpEditorAutosaveRestore",xfe=e=>"wp-autosave-block-editor-post-"+e,yfe="wp-autosave-spacepress-pages",Xg=new Map,zP=!1;(0,RZ.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{zP=!0});UP=({name:e,id:t})=>kt(e,t),jP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),EZ=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?tP(Jp(e.content),o):JSON.stringify(Jp(e[n]))===JSON.stringify(o))});function IZ({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Zg.useRef)(null);(0,Zg.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let u=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!u||c.button!==0||c.target.closest("button"))return;let f=u.getBoundingClientRect(),m=f.width/(u.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let u=i.current;if(!u||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!kfe.includes(c.key))||(u.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Zg.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+_fe,u=a.getSelection(),f=()=>{let b=u?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let w=a.caretPositionFromPoint?.(s.x,s.y);w&&u?.collapse(w.offsetNode,w.offset)},y=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let w=(u?.anchorNode instanceof d.Element?u.anchorNode:u?.anchorNode?.parentElement)?.closest("[contenteditable]");w&&u?.selectAllChildren(w)}else if(x==="End"||x==="Home")u?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let w=x;for(;s.keys[0]?.length===1;)w+=s.keys.shift();a.execCommand("insertText",!1,w)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}y=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(y)},[t,n,r])}var Zg,_fe,kfe,NZ=p(()=>{"use strict";Zg=l(H(),1),_fe=2e3,kfe=["End","Home","Backspace"]});function Ife({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?Cfe:0,s=o?12:Rfe,a=e*t+(e-1)*a0;return{inset:i,edge:s,overview:Math.min(.5,Math.max(o?136/t:0,s0((r.width-i-s*2)/a))),focus:s0(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Jg,Math.min(1,(r.width-i-s-(o?s:BZ))/t))}}function VZ(e,t,n){let[o,r]=(0,mn.useState)(null),[i,s]=(0,mn.useState)({width:0,height:0}),[a,d]=(0,mn.useState)(null),c=(0,OZ.useReducedMotion)(),{width:u,all:f}=e,{inset:m,edge:g,overview:h,focus:y,single:b}=Ife(e,i),x=(0,mn.useRef)(u),w=x.current!==u,_=(w?null:a)??(f?h:b);(0,mn.useLayoutEffect)(()=>{w&&(x.current=u,d(null))},[w,u]);let v=f?0:i.width-m-g-(e.aside&&!e.narrow?BZ:g),S=(0,mn.useCallback)(T=>m+g+Math.max(0,(v-u*T)/2),[m,g,v,u]),R=S(_),C=(0,mn.useRef)({zoom:0,start:0}),I=(0,mn.useRef)(null),P=(0,mn.useRef)(0),[O,k]=(0,mn.useState)(0);(0,mn.useEffect)(()=>{if(!o)return;let T=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return T.observe(o),()=>T.disconnect()},[o]);let N=(0,mn.useCallback)((T,A)=>{C.current={zoom:T,start:A},o?.style.setProperty("--z",String(T)),o?.style.setProperty("--x",A+"px")},[o]);(0,mn.useLayoutEffect)(()=>{if(!o||!i.width)return;let T={...C.current,left:o.scrollLeft,top:o.scrollTop},A=I.current;cancelAnimationFrame(P.current);let F=T.zoom===0;if(!F&&!A&&T.zoom===_&&T.start===R)return;let D=($,U,q)=>{if(A&&"page"in A){let z=A.page*(u+a0)*_,W=A.at===void 0?0:Math.max(0,A.top?A.at*_+Ti-AZ:A.at*_-(i.height-Ti)/3);o.scrollTo(T.left+(z-T.left)*$,T.top+(W-T.top)*$)}else{let{x:z,y:W}=A?A.point:{x:R,y:Ti};o.scrollTo((T.left+z-T.start)/T.zoom*U+q-z,(T.top+W-Ti)/T.zoom*U+Ti-W)}};if(F||c||w||A?.now){N(_,R),(!F||A)&&D(1,_,R),w&&!f&&(o.scrollLeft=0),I.current=null;return}let V=performance.now(),B=$=>{let U=Math.min(1,Math.max(0,($-V)/Pfe)),q=1-(1-U)**3,z=T.zoom*(_/T.zoom)**q,W=T.start+(R-T.start)*q;N(z,W),D(q,z,W),U<1?P.current=requestAnimationFrame(B):I.current=null};return P.current=requestAnimationFrame(B),()=>cancelAnimationFrame(P.current)},[o,i.width,i.height,_,R,u,c,N,O,w,f]);let M=(0,mn.useCallback)((T,A)=>{I.current=A,d(T),k(F=>F+1)},[]),L={x:i.width/2,y:i.height/2};return(0,mn.useEffect)(()=>{if(!t||!o)return;let T=n?.ownerDocument.documentElement,A=n?.ownerDocument.defaultView?.frameElement,F=new AbortController,{signal:D}=F,V=()=>{I.current&&(cancelAnimationFrame(P.current),I.current=null,d(C.current.zoom))},B=(te,ye,ke)=>{let le=o.getBoundingClientRect(),Se=te===T?A?.getBoundingClientRect():null,ie=Se?C.current.zoom:1;return{x:(Se?.left??0)+ye*ie-le.left,y:(Se?.top??0)+ke*ie-le.top}},$=te=>{if(!te.ctrlKey&&!te.metaKey)return V();te.preventDefault(),M(s0(C.current.zoom*Math.exp(-te.deltaY/240)),{point:B(te.currentTarget,te.clientX,te.clientY),now:!0})},U,q=0,z,W=()=>{q=0,z?.(),z=void 0},X=te=>{if(V(),te.touches.length!==2||!C.current.zoom)return;let[ye,ke]=te.touches,le=Math.hypot(ye.screenX-ke.screenX,ye.screenY-ke.screenY);if(!le)return;te.preventDefault();let{zoom:Se,start:ie}=C.current,pe=B(te.currentTarget,(ye.clientX+ke.clientX)/2,(ye.clientY+ke.clientY)/2),de=(o.scrollLeft+pe.x-ie)/Se,Y=(o.scrollTop+pe.y-Ti)/Se;U=(fe,Z)=>{let ve=s0(Se*Math.hypot(fe.screenX-Z.screenX,fe.screenY-Z.screenY)/le),Q=(fe.screenX+Z.screenX-ye.screenX-ke.screenX)/2,ue=(fe.screenY+Z.screenY-ye.screenY-ke.screenY)/2,Ae=S(ve);N(ve,Ae),o.scrollTo(de*ve+Ae-pe.x-Q,Y*ve+Ti-pe.y-ue)}},ee=te=>{if(!U||te.touches.length!==2)return;let[ye,ke]=te.touches;z=()=>U?.(ye,ke),q||=requestAnimationFrame(W)},he=()=>{U&&(cancelAnimationFrame(q),W(),U=void 0,d(C.current.zoom))};for(let te of[o,T])te?.addEventListener("wheel",$,{passive:!1,signal:D}),te?.addEventListener("touchstart",X,{passive:!1,signal:D}),te?.addEventListener("touchmove",ee,{passive:!0,signal:D}),te?.addEventListener("touchend",he,{signal:D}),te?.addEventListener("touchcancel",he,{signal:D});return()=>{F.abort(),cancelAnimationFrame(q)}},[o,t,n,M,N,S]),{setStage:r,stage:o,room:i,zoom:_,narrow:e.narrow,tail:f&&_>=Jg?Math.max(g,i.width-R-u*_):g,editable:_>=Jg,inFit:a===null,fit:()=>M(null,f?{page:0}:{point:{x:R,y:Ti}}),at:()=>Math.max(0,((o?.scrollTop??0)+AZ-Ti)/(C.current.zoom||1)),step(T,A=L){let F=T>0?MZ.find(D=>D>_+.01):MZ.findLast(D=>D<_-.01);F&&M(F,{point:A})},show(T,A,F=!1){M(_>=Jg?a:f?Math.max(Jg,y):null,{page:f?T:0,at:A,top:F})},land:(T,A)=>M(a,{page:f?T:0,at:A,top:!0,now:!0}),reset:()=>M(null,{page:0,now:!0})}}var mn,OZ,LZ,DZ,a0,Ti,Rfe,Cfe,BZ,Jg,Efe,Tfe,MZ,Pfe,AZ,s0,HZ=p(()=>{"use strict";mn=l(H(),1),OZ=l(ar(),1),LZ=994,DZ=390,a0=94,Ti=87,Rfe=19,Cfe=199,BZ=247,Jg=.4,Efe=.1,Tfe=2,MZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],Pfe=280,AZ=52,s0=e=>Math.min(Tfe,Math.max(Efe,e))});import{unlock as Nfe}from"@spacepress-admin/admin-toolkit";function UZ(e,t){let n=Nfe(e.select(GP.store)).getUndoManager();if(!jZ.has(n)){jZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:u})=>{if(typeof u=="string")return!0;let f=`${u.name}/${u.recordId}`;return u.kind!==FZ?!$P.get(f):($P.set(f,($P.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(GP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:FZ,name:o,recordId:r},changes:{text:{from:zZ,to:++zZ}}}])}var GP,FZ,jZ,$P,zZ,WZ=p(()=>{"use strict";GP=l(vt(),1),FZ="spacepress/theirs",jZ=new WeakSet,$P=new Map,zZ=0});import{errorMessage as Mfe}from"@spacepress-admin/admin-toolkit";function $Z(e,t,n){typeof t?._rev!="string"||typeof n._rev!="string"||(Ho(e)==="sp_tsx_page"?window.spPageCopies?.became(t._rev,n._rev):window.spComponentText?.became?.(e.id,n._rev))}function KZ(e,{page:t,access:n,others:o}){let r=(0,td.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,td.useDispatch)(YZ.store),[u,f]=(0,dt.useState)(null),[m,g]=(0,dt.useState)(!0),[h,y]=(0,dt.useState)(null),[b,x]=(0,dt.useState)(null),w=(0,dt.useRef)(!1),_=(0,td.useSelect)(Y=>Y(Wo.store).__experimentalGetDirtyEntityRecords(),[]),v=_.filter(({kind:Y,name:fe,key:Z})=>Y==="postType"&&Z!==void 0&&Object.hasOwn(Zp,fe)),S=_.length-v.length,R=e&&Ru(),{postType:C,postId:I}=t,P=(0,dt.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let fe=Y(Wo.store),ve=(R?[{name:C,id:I},...fe.__experimentalGetDirtyEntityRecords().flatMap(({kind:Q,name:ue,key:Ae})=>Q==="postType"&&Ae!==void 0?[{name:ue,id:Ae}]:[]),...gg().map(Q=>({name:Ho(Q),id:Q.id}))]:[]).filter(({name:Q})=>Tn(Q)).map(({name:Q,id:ue})=>wP(fe,Q,ue));return ve.includes("disconnected")?"reconnecting":ve.includes("connecting")?"syncing":Y(qZ.store).isPostSavingLocked()?"locked":null},[e,n,R,C,I]),O=(0,td.useSelect)(P,[P]),[k,N]=(0,dt.useState)(!1);(0,dt.useEffect)(()=>{if(O!=="locked")return N(!1);let Y=setTimeout(()=>N(!0),4e3);return()=>clearTimeout(Y)},[O]);let M=O==="locked"&&R&&!k?"syncing":O,L=(0,dt.useRef)({holdOf:P,company:!1,found:u});L.current.holdOf=P,L.current.found=u,L.current.company||=o;let T=(0,dt.useCallback)(()=>{let Y=L.current.holdOf(r.select);if(Y==="access")throw new Error((0,wt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,wt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,wt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),A=(0,dt.useRef)(!1),F=(0,dt.useRef)(new Set),D=(0,dt.useCallback)(async()=>{let Y=await fu();return A.current&&(Y.draft?R1(r,Y.draft.items):hg(),f(Y)),Y},[r]);(0,dt.useEffect)(()=>{if(!e)return;let Y=!0;return A.current=!0,D().then(({draft:fe})=>{let Z=Y&&l0(fe);!fe||!Z||d((0,wt.sprintf)((0,wt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Z,fe.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(Afe))}),()=>{Y=!1,A.current=!1,hg(r)}},[e,D,r,d]);let V=(0,dt.useCallback)(()=>{let Y=r.select(Wo.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:fe,name:Z,key:ve})=>{if(fe!=="postType"||ve===void 0||!Object.hasOwn(Zp,Z))return[];let Q=Y.getEntityRecordNonTransientEdits("postType",Z,ve);if(!Object.keys(Q).length)return[];let ue="content"in Q?{...Q,content:Yc(r,Z,ve,Q.content,Tn(Z))}:Q;return[{name:Z,id:ve,edits:Q,data:ue}]})},[r]),B=(0,dt.useCallback)(()=>{for(let{kind:Y,name:fe,key:Z}of r.select(Wo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Z!==void 0&&Object.hasOwn(Zp,fe)&&Tn(fe)&&T1(r,fe,Z)},[r]);(0,dt.useEffect)(()=>{if(!R||!u)return;let Y=0,fe=()=>{Y||=window.setTimeout(()=>{Y=0,w.current||B()},250)};fe();let Z=r.subscribe(fe,Wo.store);return()=>{Z(),clearTimeout(Y)}},[R,u,r,B]);let[$,U]=(0,dt.useState)(null),q=(0,dt.useCallback)(async(Y,fe=null)=>{let Z=r.select(Wo.store),ve=L.current.found?.draft??null,Q=new Map(gg().map(se=>[kt(Ho(se),se.id),se])),ue=new Map((Y.draft?.items??[]).map(se=>[kt(Ho(se),se.id),se])),Ae=Array.from(ue).filter(([se,oe])=>!Tn(Ho(oe))&&c0(oe)!==c0(Q.get(se))&&Z.hasEditsForEntityRecord("postType",Ho(oe),oe.id));if(Ae.length&&!fe){let se=Y.versions.find(({id:oe})=>oe===Y.draft.id);return U({version:se,next:Y,pages:Ae.map(([,{title:oe}])=>`\u201C${oe}\u201D`).join(", ")}),!1}let $e=Array.from(Q).filter(([se,oe])=>ue.get(se)?.base!==oe.base&&Z.hasEntityRecord("postType",Ho(oe),oe.id)),G=await Promise.all($e.map(async([,se])=>({item:se,row:await sK(se)})));if(!A.current)return!1;let re=ve!==null&&Y.versions.find(({id:se})=>se===ve.id)?.state==="published";return r.batch(()=>{hg();for(let{item:se,row:oe}of G){let ge=Ho(se),st=Z.getEntityRecord("postType",ge,se.id);re&&$Z(se,st,oe),r.dispatch(Wo.store).receiveEntityRecords("postType",ge,[oe])}Y.draft&&R1(r,Y.draft.items);for(let se of new Set([...Q.keys(),...ue.keys()])){let[oe,ge]=se.split("/");Tn(oe)||c0(ue.get(se))===c0(Q.get(se))||!Z.hasEntityRecord("postType",oe,ge)||re&&!ue.has(se)||Z.hasEditsForEntityRecord("postType",oe,ge)&&!(fe==="theirs"&&Ae.some(([at])=>at===se))||(r.dispatch(Wo.store).clearEntityRecordEdits("postType",oe,ge),UZ(r,se))}}),L.current.found=Y,f(Y),U(null),B(),!0},[r,B]),z=(0,dt.useRef)(!1),W=(0,dt.useCallback)(async()=>{if(!R||!L.current.found)return!0;if(w.current)return z.current=!0,!0;let Y=await fu();if(!A.current||w.current)return!0;let fe=L.current.found,Z=({versions:Ae})=>Ae.map(({id:$e,state:G})=>$e+G).join();if(Z(Y)===Z(fe)&&Y.live===fe.live)return!0;let ve=new Map(fe.versions.map(({id:Ae,state:$e})=>[Ae,$e])),Q=Y.versions.find(({id:Ae,state:$e})=>ve.get(Ae)!==$e),ue=await q(Y);return ue&&Q&&!Q.mine&&!ve.has(Q.id)?s((0,wt.sprintf)((0,wt.__)("%1$s saved Version %2$d.","spacepress-admin"),Q.author,Q.number),{id:"studio-peer",type:"snackbar"}):ue&&Q?.state==="published"&&s((0,wt.sprintf)((0,wt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),Q.number),{id:"studio-peer",type:"snackbar"}),ue},[R,q,s]),X=(0,dt.useCallback)(async()=>{if(!R)return;let Y=await fu();if(Y.draft?.id!==L.current.found?.draft?.id&&!await q(Y))throw new Error((0,wt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[R,q]),ee=(0,dt.useCallback)(async()=>{let Y=r.select(Wo.store);if(T(),R&&!await NI())throw new Error((0,wt.__)("Others are typing. Try again in a moment.","spacepress-admin"));B(),r.dispatch(GZ.store).__unstableMarkLastChangeAsPersistent();let fe=!!L.current.found?.documents,Z=V().map(se=>{let oe=Tn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof oe?.sp_base=="string"&&{sp_base:oe.sp_base},...oe&&fe&&{sp_document:MI(kt(se.name,se.id))}}}}),ve=new Set(Z.map(({name:se,id:oe})=>kt(se,oe))),Q=gg(),{id:ue}=await(0,ed.default)({path:d0+"/reviews",method:"POST",data:{version:!0,...R&&{together:L.current.company}}}),Ae=(se,oe,ge)=>(0,ed.default)({path:`/wp/v2/${Zp[se]}/${oe}`,method:"POST",data:{...ge,sp_review:ue}}),$e=0;for(let se of Q){let oe=Ho(se);if(ve.has(kt(oe,se.id)))continue;let{content:ge,_rev:st,...at}=se.params;await Ae(oe,se.id,{...at,...oe==="page"&&{sp_base:se.base},...st!==void 0&&{_rev:st},...ge!==void 0&&{content:qc(String(ge),st)},...fe&&se.document&&{sp_document:se.document}}),$e++}for(let{name:se,id:oe,data:ge,extra:st}of Z){let at=Q.find(ze=>kt(Ho(ze),ze.id)===kt(se,oe))?.params;await Ae(se,oe,{...at,...ge,...st}),$e++}T(),await(0,ed.default)({path:`${d0}/reviews/${ue}/seal`,method:"POST",data:{count:$e,...R&&{after:L.current.found?.draft?.id??0}}}),R&&A0();let G=await fu(),{draft:re}=G;if(re?.id!==ue)throw new Error((0,wt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{R1(r,re.items);for(let{name:se,id:oe,edits:ge}of Z){let st=Y.getEntityRecord("postType",se,oe);st&&r.dispatch(Wo.store).receiveEntityRecords("postType",se,[st],void 0,!1,ge)}}),L.current.company=o,R?(L.current.found=G,f(G),B()):await D(),re},[r,V,D,T,R,B,o]),he=(0,dt.useCallback)(async()=>{await X();try{return await ee()}catch(Y){if(Y.code!=="version_moved")throw Y;return await X(),ee()}},[X,ee]),[te,ye]=(0,dt.useState)(null),ke=(0,dt.useCallback)(async Y=>{let fe=r.select(Wo.store);for(let Z of Y){let ve=Ho(Z),Q=fe.getEntityRecord("postType",ve,Z.id);if(!Q)continue;let ue=await(0,ed.default)({path:`/wp/v2/${Z.rest}/${Z.id}?context=edit`});$Z(Z,Q,ue),r.dispatch(Wo.store).receiveEntityRecords("postType",ve,[ue])}},[r]),le=(0,dt.useCallback)(async(Y,fe,Z)=>{if(w.current)return!1;w.current=!0,y(Y),c("studio-save");try{return await fe(),!0}catch(ve){return i(Mfe(ve,Z),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{w.current=!1,y(null),z.current&&(z.current=!1,W().catch(()=>{}))}},[i,c,W]),Se=(0,dt.useCallback)(()=>le("save",async()=>{if(T(),!V().length)return;let Y=u?.draft&&l0(u.draft),{number:fe}=await he();c("studio-stale"),a(Y?(0,wt.sprintf)((0,wt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),fe,Y,u.draft.number):(0,wt.sprintf)((0,wt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),fe),{id:"studio-save",type:"snackbar"})},(0,wt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,V,he,T,a,c]),ie=(0,dt.useCallback)(()=>le("save",async()=>{if(T(),R){await X(),B();let ue=L.current.found?.draft??null,Ae=l0(ue);if(Ae&&!V().length)throw new Error((0,wt.sprintf)((0,wt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,ue.number));if((V().length||ue?.outdated)&&(ue=await he()),!ue)throw new Error((0,wt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ye(ue);return}let Y=u?.draft??null,fe=await fu(),Z=fe.draft&&fe.draft.id!==Y?.id?fe.versions.find(({id:ue})=>ue===fe.draft.id):void 0;if(Z&&!F.current.has(Z.id))throw F.current.add(Z.id),f(ue=>ue&&{...ue,versions:fe.versions}),new Error((0,wt.sprintf)((0,wt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Z.number,Z.author));if(Y&&fe.draft?.id===Y.id&&(Y=fe.draft),Y&&fe.versions.find(({id:ue})=>ue===Y.id)?.state!=="ready"&&!V().length)throw await D(),new Error((0,wt.sprintf)((0,wt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let Q=l0(Y);if(Q)throw new Error((0,wt.sprintf)((0,wt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Q,Y.number));(!Y||Y.outdated||V().length)&&(Y=await he()),c("studio-stale"),ye(Y)},(0,wt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,D,V,he,c,T,R,X,B]),pe=(0,dt.useCallback)(async Y=>{let fe=R?te:u?.draft;if(T(),w.current||fe?.id!==Y)throw new Error((0,wt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));w.current=!0,y("publish");try{let Z;await(0,ed.default)({path:`${d0}/reviews/${Y}/publish`,method:"POST"}).catch(G=>{Z=G});let ve=await fu(),Q=ve.versions.find(G=>G.id===Y)?.state==="ready",ue={...ve,draft:Q?fe:null};if(R&&ve.versions.find(G=>G.id===Y)?.state==="published")A0(),await q(ve);else if(ve.live!==fe.number)throw R||f(ue),Z??new Error((0,wt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));R||(hg(),await ke(fe.items),f(ue));let Ae=r.select(Wo.store),$e=fe.items.flatMap(G=>(G.rest==="pages"?Ae.getEntityRecord("postType","page",G.id)?.status:"publish")==="publish"?[]:[G.title]);x({number:fe.number,hidden:$e})}finally{w.current=!1,y(null)}},[u,te,R,q,T,ke,r]),de=v.length>0;return(0,dt.useEffect)(()=>{de&&x(null)},[de]),{ready:u!==null,supported:m,busy:h,unsaved:de,others:S,save:Se,review:ie,reviewing:te,closeReview:()=>ye(null),publish:pe,announced:b,reload:D,collect:V,sync:W,hold:M,shared:R,open:v.map(({name:Y})=>Y),conflict:$,settleConflict:Y=>{$&&q($.next,Y)},build:u?.build??null,draft:u?.draft??null,live:u?.live??null,versions:u?.versions??[],dismiss:()=>x(null)}}var dt,ed,GZ,Wo,td,qZ,wt,YZ,d0,l0,c0,fu,Afe,XZ=p(()=>{"use strict";dt=l(H(),1),ed=l(lo(),1),GZ=l(nn(),1),Wo=l(vt(),1),td=l(Te(),1),qZ=l(Kr(),1),wt=l(Pe(),1),YZ=l(xo(),1);Lo();Cr();xg();WZ();Pg();C1();d0="/spacepress-admin/v1",l0=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",c0=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},fu=()=>(0,ed.default)({path:d0+"/versions"}),Afe={draft:null,live:null,versions:[]}});function JZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,ZZ.useRegistry)(),{at:s}=r,a=(0,Qg.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(p0.store),u=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Qc(o.ownerDocument,s())};u&&(g.block={name:c.getBlockName(u)??"",path:[...c.getBlockParents(u),u].map(h=>c.getBlockIndex(h)),...f.clientId===u&&m.clientId===u&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),Sl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,Qg.useEffect)(()=>e?Dv(a):void 0,[e,a]);let d=(0,Qg.useCallback)(({block:c})=>{let u=i.select(p0.store);if(!c||u.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=u.getBlockOrder(f)[h]??"gone";if(u.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(p0.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var Qg,p0,ZZ,QZ=p(()=>{"use strict";Qg=l(H(),1),p0=l(nn(),1),ZZ=l(Te(),1);Lo();i0()});var eJ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='51fcd9437d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","51fcd9437d"),e.appendChild(document.createTextNode(`.studio-off {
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
`)),document.head.appendChild(e)}});var tJ={};Wt(tJ,{Studio:()=>Ofe});function Ofe({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Cs.useRegistry)(),s=(0,f0.useViewportMatch)("medium","<"),a=(0,f0.useMediaQuery)("(max-width: 1000px)"),{canvas:d}=WG(),[c,u]=(0,De.useState)(null),f=c?.postType===e&&c.postId===t?c:null,m=f?.body??null,g=TK({postType:e,postId:t},m,!!f?.layout,n,o),h=(0,De.useRef)(()=>{}),y=XK({on:g.enabled,postType:e,postId:t,onVersions:(0,De.useCallback)(()=>h.current(),[])}),{people:b}=y,x=KZ(g.enabled,{page:{postType:e,postId:t},access:y.access,others:b.length>0}),{sync:w}=x;h.current=()=>void w().catch(()=>{});let _=(0,Cs.useSelect)(ce=>{let He=g.enabled&&ce(u0.store).getEntityRecord("postType",e,t);return!!He&&He.status==="auto-draft"},[g.enabled,e,t]),v=g.enabled&&x.supported&&!_,[S,R]=(0,De.useState)(null);(0,De.useEffect)(()=>{_&&R(!0)},[_]);let C=v&&!(S??!!f?.deck),{pages:I,key:P,capture:O}=g,k=I.findIndex(ce=>ce.key===P),N=Math.max(0,k),M=k>=0,L=I.find(ce=>ce.key===P),[T,A]=(0,De.useState)(!1),F=s||T,[D,V]=(0,De.useState)(!1),[B,$]=(0,De.useState)(null),[U,q]=(0,De.useState)(!1),[z,W]=(0,De.useState)(!1),[X,ee]=(0,De.useState)(null),[he,te]=(0,De.useState)(null),[ye,ke]=(0,De.useState)(null),[le,Se]=(0,De.useState)(!1),ie=F?DZ:LZ,pe=VZ({count:Math.max(1,I.length),width:ie,all:d,outline:D&&!B,narrow:a,aside:le},C&&!B,m),de=MK(m,P,!!f?.layout,C),[Y,fe]=(0,De.useState)({}),Z=(0,De.useCallback)((ce,He)=>fe(lt=>lt[ce]===He?lt:{...lt,[ce]:He}),[]),ve=Math.max(...(d?I:I.filter(ce=>ce.key===P)).map(ce=>Y[ce.key]??0),0),Q=(0,Cs.useSelect)(ce=>{let He=ce(u0.store).getEntityRecord("root","__unstableBase",void 0);return He?.home?new URL(He.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:ue}=x,Ae=ue&&!ue.outdated&&!ue.items.some(({stale:ce})=>ce)?ue.id:null,$e=ce=>{let He=g.unsaved.has(ce.key)?XG(ce.key):void 0;return He?{html:He}:Ae?{version:Ae}:null};(0,De.useLayoutEffect)(()=>{if(C)return(0,mu.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!a),(0,mu.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,mu.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,mu.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[C,a]);let G=(0,Cs.useSelect)(ce=>O1(ce),[]),re=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{!C||!G||G===J1||(re.current=G,eu(i).disableComplementaryArea("core"))},[C,G,i]),(0,De.useEffect)(()=>{if(C)return()=>{re.current&&eu(i).enableComplementaryArea("core",re.current),re.current=null}},[C,i]);let se=ce=>{$(null),R(!0),s||setTimeout(()=>eu(i).enableComplementaryArea("core",ce))},{reload:oe,save:ge}=x;TZ({ready:C&&x.ready,build:x.build,draft:x.draft,collect:x.collect});let st=(0,De.useCallback)(()=>{R(!1),oe()},[oe]);(0,De.useEffect)(()=>{if(!C)return;let ce=m?.ownerDocument,He=lt=>{lt.key.toLowerCase()!=="s"||!(lt.metaKey||lt.ctrlKey)||lt.shiftKey||lt.altKey||(lt.preventDefault(),lt.stopImmediatePropagation(),ge())};return window.addEventListener("keydown",He,!0),ce?.defaultView?.addEventListener("keydown",He,!0),()=>{window.removeEventListener("keydown",He,!0),ce?.defaultView?.removeEventListener("keydown",He,!0)}},[C,m,ge]),(0,De.useEffect)(()=>C?YG(ge):void 0,[C,ge]);let{zoom:at,stage:ze,show:Nt,land:Cn}=pe;(0,De.useEffect)(()=>{m?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/at+"px")},[m,at]);let qo=(0,De.useRef)(P),$n=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{qo.current===P||!M||(qo.current=P,C&&Nt(N,$n.current?.key===P||d?void 0:Sl.get(P)?.place.y,!0))},[P,N,M,C,Nt,d]);let Vn=(0,De.useRef)(null),mt=C&&de.ready&&de.height!==void 0&&(M||!d);(0,De.useLayoutEffect)(()=>{if(!mt||!("activeViewTransition"in document))return;let ce=document.activeViewTransition;ce instanceof ViewTransition&&ce.skipTransition()},[mt,P]),(0,De.useEffect)(()=>{if(!mt||!m||Vn.current)return;Vn.current=P;let ce=i.select(ka.store),He=ce.getSelectedBlockClientId(),lt=He&&ce.getBlockOrder().length>1?m.querySelector(`[data-block="${He}"]`):null;lt&&Nt(N,lt.getBoundingClientRect().top)},[mt,m,P,N,i,Nt]);let{remember:Gn,reselect:ko}=JZ({on:C,live:mt,page:P,body:m,stage:pe}),[Kt,Ro]=(0,De.useState)(!1),_r=(0,De.useCallback)(()=>d||a||le?!1:(Se(!0),!0),[d,a,le]),{hush:ao,revealField:Ns}=zK({on:mt&&pe.editable&&!B,stage:ze,body:m,narrow:a,makeRoom:_r}),Je=(0,Cs.useSelect)(ce=>!!ce(ka.store).getSelectedBlockClientId(),[]);(0,De.useEffect)(()=>{if(Je||!le)return;let ce=setTimeout(()=>Se(!1),600);return()=>clearTimeout(ce)},[Je,le]);let sn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{if(!mt||!m){sn.current=null;return}if(sn.current===P)return;sn.current=P;let ce=$n.current?.key===P?$n.current.place:void 0;$n.current=null;let He=Sl.get(P);if(ce){Vn.current??=P,ao(),Cn(N,pu(m.ownerDocument,ce));return}!He||d||(ao(),Cn(N,pu(m.ownerDocument,He.place)),ko(He))},[mt,m,P,N,d,Kt,Cn,ko,ao]),IZ({on:C&&pe.editable&&!B,live:mt,page:P,stage:ze,body:m});let Xt=mt&&pe.editable&&!B,Yt=(0,Cs.useSelect)(ce=>{let He=ce(ka.store),lt=He.getBlockOrder(),kr=He.getSelectedBlockClientId()??(lt.length===1?lt[0]:null),Ii=kr&&He.getBlockName(kr),ri=Ii&&window.spContentBlocks?.[Ii];return ri&&Object.keys(ri.fields).length?kr:null},[]),[Yo,En]=(0,De.useState)(null),Ms=(0,Cs.useSelect)(ce=>ce(u0.store).getCurrentUser()?.id,[]),Ue=LX({on:C&&!B,postType:e,postId:t,body:mt?m:null}),pt=!!Yo&&Yo===Yt&&Je&&Xt&&!Ue.open;(0,De.useEffect)(()=>{pt||En(null)},[pt]);let gn=ce=>{ce!==pt&&(i.dispatch(ka.store).__unstableMarkLastChangeAsPersistent(),ce&&Yt?(V(!1),ke(null),Je||i.dispatch(ka.store).selectBlock(Yt,null),En(Yt)):(En(null),Ns()))},Ko=()=>{gn(!1),document.querySelector("[data-studio-fields]")?.focus({preventScroll:!0})},Xo=(0,Cs.useSelect)(ce=>!!ce(Oe).getDashboardContext()?.page_comments,[]),oi=b.some(ce=>ce.here);HX({on:Xt&&oi,page:P,body:m,stage:ze});let Zo=TX({people:C&&!B?b:[],me:Ms,switcher:g,body:mt?m:null,live:mt,stage:pe,index:N}),Ta=(ce,He,lt)=>{Gn(),Nt(He,lt),a&&V(!1),ce.key!==P&&(qo.current=ce.id===null||!d?qo.current:ce.key,g.open(ce))},od=ce=>{O(),Gn();let He=mt&&m&&pe.editable?Qc(m.ownerDocument,pe.at()):Sl.get(P)?.place;pe.reset(),mT({canvas:ce}),!ce&&He&&($n.current={key:P,place:He},sn.current=null,Ro(lt=>!lt))},rd=ce=>{ce&&(O(),Gn(),cI.current=ce.key===P&&mt&&m?Qc(m.ownerDocument,pe.at()):Sl.get(ce.key)?.place??null,$(ce))},cI=(0,De.useRef)(null),dI=(0,De.useRef)(null),xQ=()=>{let ce=dI.current?.();if($(null),!ce)return;let{page:He,place:lt}=ce;if(He.key===P){lt&&m&&Cn(N,pu(m.ownerDocument,lt)),ao();return}lt&&($n.current={key:He.key,place:lt}),g.open(He)},yQ=ce=>{let He=new URL(ce,window.location.origin).pathname;rd(I.find(lt=>lt.path!==null&&wg(lt.path)===wg(He))??L)},pI=ce=>{let He=i.select(ka.store).getSelectedBlockClientId(),lt=mt&&m?.ownerDocument.defaultView?.frameElement,kr=He&&m?.querySelector(`[data-block="${He}"]`),Ii=kr&&(kr.querySelector("[data-studio-chosen]")??kr).getBoundingClientRect(),ri=ze?.getBoundingClientRect();if(!lt||!Ii||!ri)return pe.step(ce);let vu=lt.getBoundingClientRect(),Pa={x:vu.left-ri.left+(Ii.left+Ii.width/2)*at,y:vu.top-ri.top+(Ii.top+Math.min(Ii.height,80)/2)*at};pe.step(ce,Pa.x>0&&Pa.x<ri.width&&Pa.y>0&&Pa.y<ri.height?Pa:void 0)},S0=(0,De.useRef)(null),wQ=()=>{V(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,De.useEffect)(()=>{if(!D||!a)return;S0.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ce=lt=>{let kr=lt.target;!S0.current?.contains(kr)&&!kr.closest?.("[data-studio-outline]")&&V(!1)},He=m?.ownerDocument;return document.addEventListener("pointerdown",ce,!0),He?.addEventListener("pointerdown",ce,!0),()=>{document.removeEventListener("pointerdown",ce,!0),He?.removeEventListener("pointerdown",ce,!0)}},[D,a,m]);let vQ=ce=>{if(ce.button!==0||ce.pointerType==="touch"||!ze||ce.target!==ce.currentTarget&&ce.target!==ce.currentTarget.firstElementChild)return;i.dispatch(ka.store).clearSelectedBlock();let{clientX:He,clientY:lt}=ce,{scrollLeft:kr,scrollTop:Ii}=ze,ri=Pa=>ze.scrollTo(kr-Pa.clientX+He,Ii-Pa.clientY+lt),vu=()=>{ze.removeAttribute("data-panning"),window.removeEventListener("pointermove",ri),window.removeEventListener("pointerup",vu)};ze.setAttribute("data-panning",""),window.addEventListener("pointermove",ri),window.addEventListener("pointerup",vu)},uI=(0,De.useCallback)(ce=>u(ce),[]),fI=(0,De.useMemo)(()=>I.flatMap(ce=>ce.path===null?[]:[ce.link]),[I]),SQ=(0,De.useMemo)(()=>({on:C,available:v,body:m,data:pt,links:fI,report:uI,showStudio:st,setField:te,whole:ye,setWhole:ke,notesRoom:C?X:null}),[C,v,m,pt,fI,uI,st,ye,X]);return(0,It.jsx)(DT.Provider,{value:SQ,children:(0,It.jsxs)("div",{className:C?"studio":"studio-off","data-narrow":a||void 0,"data-fields":pt||void 0,"data-previewing":B?"":void 0,style:{"--top":Ti+"px","--w":ie,"--gap":a0,"--count":d?Math.max(1,I.length):1,"--tall":ve,"--tail":pe.tail+"px"},children:[C&&(0,It.jsx)(QX,{data:pt,setData:Xt&&Yt&&!Ue.open?gn:void 0,back:(0,It.jsx)(UY,{postType:e}),previewing:!!B,setPreviewing:ce=>{ce!==!!B&&(ce?rd(L):xQ())},phone:F,setPhone:A,outline:D,setOutline:V,all:d,setAll:od,many:I.length>1,narrow:a,versions:x,liveUrl:L&&L.path!==null?L.link:void 0,shareable:x.unsaved&&!x.hold,share:()=>q(!0),people:b,pages:I,follow:Zo,notes:Ue,chat:()=>W(!0),openTools:()=>se(i.select(ka.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,It.jsx)("div",{ref:pe.setStage,className:C?"studio-stage":"studio-off",inert:C&&(B||pt)?"true":void 0,onPointerDown:C?vQ:void 0,children:(0,It.jsxs)("div",{className:C?"studio-row-of-pages":"studio-off",children:[C&&(0,It.jsx)(aX,{switcher:g,homePath:Q,stage:pe,all:d,width:ie,live:mt,editorHeight:mt?de.height:void 0,copyOf:$e,people:b,onHeight:Z,open:Ta,preview:rd,openTools:()=>se("edit-post/document")}),(0,It.jsx)("div",{className:C?"studio-editor":"studio-off","data-live":mt||void 0,inert:C&&!Xt?"true":void 0,style:C?{"--i":d?N:0,"--h":de.height??640}:void 0,children:(!g.enabled||x.ready)&&r}),Xt&&m&&!a&&!he&&(0,It.jsx)(H1,{body:m,index:d?N:0,height:de.height})]})}),C&&D&&!B&&!pt&&(0,It.jsx)(hZ,{people:b,switcher:g,homePath:Q,body:mt?m:null,height:de.height,region:S0,close:wQ,open:Ta,reveal:ce=>{Nt(N,ce),a&&V(!1)}}),C&&!B&&mt&&m&&ze&&oi&&(0,It.jsx)(kX,{page:P,body:m,stage:ze,me:Ms}),C&&!B&&(0,It.jsx)(bX,{notes:Ue,room:ee,comments:Xo&&L&&L.path!==null?L.link+"#spacefastPanel=comments":null}),C&&Zo.following&&(0,It.jsx)("div",{className:"studio-following",role:"status",style:{"--person":Zo.following.color,"--person-ink":ru(Zo.following.color)},children:(0,It.jsx)("button",{type:"button",onClick:()=>Zo.follow(null),children:(0,Es.sprintf)((0,Es.__)("Following %s. Stop","spacepress-admin"),Zo.following.name)})}),Xt&&m&&!Ue.open&&(0,It.jsx)(cZ,{closeFields:Ko,index:d?N:0,body:m,height:de.height,locked:!!f?.locked,field:he,narrow:a}),C&&B&&(0,It.jsx)(yZ,{switcher:g,start:B,from:cI.current,shown:dI,phone:F,copyOf:$e,exit:()=>$(null)},B.key),C&&!B&&!pt&&(0,It.jsxs)("div",{role:"group","aria-label":(0,Es.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,It.jsx)(bt,{icon:HC,label:(0,Es.__)("Zoom out","spacepress-admin"),onClick:()=>pI(-1)}),(0,It.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,Es.__)("Fit to the window","spacepress-admin"),onClick:pe.fit,children:[Math.round(at*100),"%"]}),(0,It.jsx)(bt,{icon:hc,label:(0,Es.__)("Zoom in","spacepress-admin"),onClick:()=>pI(1)}),(!s||d)&&I.length>1&&(0,It.jsx)(bt,{icon:lm,label:d?(0,Es.__)("Edit one page","spacepress-admin"):(0,Es.__)("Show all pages","spacepress-admin"),pressed:d,onClick:()=>od(!d)})]}),C&&(0,It.jsx)(uZ,{versions:x}),C&&x.reviewing!==null&&(0,It.jsx)(vZ,{id:x.reviewing.id,versions:x,close:x.closeReview,look:yQ},x.reviewing.id),z&&(0,It.jsx)(dX,{versions:x,close:()=>W(!1)}),U&&(0,It.jsx)(gK,{close:()=>q(!1)})]})})}var De,ka,f0,u0,Cs,mu,Es,It,nJ=p(()=>{"use strict";De=l(H(),1),ka=l(nn(),1),f0=l(ar(),1),u0=l(vt(),1),Cs=l(Te(),1),mu=l(Ia(),1),Es=l(Pe(),1);qe();hK();A1();PK();Lo();rP();eP();hP();lX();Zc();pX();vP();CX();PX();DX();Pg();FX();oo();Xr();eZ();dZ();fZ();bZ();i0();wZ();SZ();PZ();ps();pP();NZ();HZ();XZ();QZ();eJ();It=l(E(),1)});function rJ(e){return(0,oJ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(nJ(),tJ)),import("@spacepress-admin/schema")]);return{default:o=>(0,qP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,qP.jsx)(e,{...o})})}})}var oJ,qP,iJ=p(()=>{"use strict";oJ=l(H(),1),qP=l(E(),1)});function pJ(){let{on:e,notesRoom:t,body:n}=dn(),[o]=(0,Dl.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Dl.useState)(!1);(0,Dl.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,cJ.useSelect)(a=>[a(lJ.store).getSettings().isPreviewMode,a(dJ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Dl.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Dl.useEffect)(()=>()=>o.remove(),[o]),r?(0,sJ.createPortal)((0,uJ.jsx)(aJ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Dl,sJ,aJ,lJ,cJ,dJ,uJ,fJ=p(()=>{"use strict";Dl=l(H(),1),sJ=l(Rr(),1),aJ=l(nt(),1),lJ=l(nn(),1),cJ=l(Te(),1),dJ=l(fg(),1);Xr();uJ=l(E(),1)});var mJ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as Lfe,privateApis as Dfe}from"@wordpress/route";import{unlock as Bfe,useRouter as Vfe}from"@spacepress-admin/admin-toolkit";function gJ(e,t,n){let o=Lfe(),r=Vfe(),i=Hfe(),s=(0,Bl.useRef)(t?null:e??null);(0,Bl.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Bl.useCallback)(u=>{o({to:n(u.postType,u.postId)})},[o,n]),d=e&&!Pl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Bl.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Bl,Hfe,hJ=p(()=>{"use strict";Bl=l(H(),1);A1();({useCanGoBack:Hfe}=Bfe(Dfe))});function Ffe(){let e=(0,xJ.useSelect)(t=>t(yJ.store).get("core","showIconLabels"),[]);(0,bJ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var bJ,xJ,yJ,wJ,vJ=p(()=>{"use strict";bJ=l(H(),1),xJ=l(Te(),1),yJ=l(fg(),1);wJ=Ffe});import{useNavigate as jfe}from"@wordpress/route";function kJ(e,t,n){let o=jfe(),r=(0,m0.useRef)(null),i=(0,SJ.useSelect)(s=>{let a=s(_J.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,m0.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var m0,SJ,_J,RJ=p(()=>{"use strict";m0=l(H(),1),SJ=l(Te(),1),_J=l(vt(),1)});function TJ(e,t){let n=(0,g0.useSelect)(r=>{let i=r(EJ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!zfe.includes(i.code))return null;let s=r(YP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,g0.useDispatch)(YP.store);(0,CJ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var CJ,g0,EJ,YP,zfe,PJ=p(()=>{"use strict";CJ=l(H(),1),g0=l(Te(),1),EJ=l(vt(),1),YP=l(xo(),1),zfe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as Ufe,useLinkProps as Wfe}from"@wordpress/route";import{unlock as $fe,SiteIconBackButton as Gfe}from"@spacepress-admin/admin-toolkit";function IJ(){let{permalink:e,label:t}=(0,eh.useSelect)(o=>{let r=o(Ra.store),i=r.getCurrentPostType(),s=i?o(NJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Ut.jsx)(Ra.PluginMoreMenuItem,{icon:Zi,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,gu.__)("View post","spacepress-admin")}):null}function Zfe({to:e}){let t=Ap(),n=(0,Vl.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,wr.useEffect)(()=>{if(t)return oT(!0),()=>oT(!1)},[t]),t?.compact?(0,Ut.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,gu.__)("Dashboard","spacepress-admin"),children:[(0,Ut.jsx)(ct,{variant:"minimal",tone:"neutral",icon:Xi,label:(0,gu.__)("Go back","spacepress-admin"),onClick:()=>Dc("admin")}),(0,Ut.jsx)(Ra.PluginMoreMenuItem,{icon:bc,onClick:()=>Dc("palette"),children:(0,gu.__)("Search","spacepress-admin")}),n&&(0,Ut.jsx)(IJ,{})]}):(0,Ut.jsxs)(Ut.Fragment,{children:[!t&&(0,Ut.jsx)(Gfe,{to:e,canRestore:()=>!Lv()}),n&&(0,Ut.jsx)(IJ,{})]})}function Jfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Qfe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);wJ(),kJ(t,n,i),TJ(t,n);let a=Ufe(),d=(0,wr.useRef)(),c=(0,Vl.useRefEffect)(L=>{L.inert=!0;function T(){r!==null&&a({to:s})}return L.parentElement?.addEventListener("click",T),()=>{L.parentElement?.removeEventListener("click",T),L.inert=!1}},[a,s,r]),{page:u,site:f,pageStyles:m,images:g,body:h,setBody:y,deck:b,styleRef:x,focusRef:w,revisionsRef:_}=JY(t,n,o),v=IY(h,t,n,o),{report:S}=dn();(0,wr.useEffect)(()=>S({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!u&&b}),[S,t,n,h,f,u,v.mode,b]);let R=(0,Vl.useMergeRefs)([x,w,o?c:null,d,y]),C=(0,wr.useRef)(null),I=Wfe({to:s}),P=(0,Vl.usePrevious)(o)??o;(0,wr.useEffect)(()=>{o!==P&&(o?C.current?.focus():d.current?.focus())},[o,P]);let O=gJ({postType:t,postId:n},o,i),k=(0,eh.useSelect)(L=>L(Ra.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:N}=(0,eh.useDispatch)(Ra.store);(0,wr.useLayoutEffect)(()=>{k&&N("post-only")},[k,N]);let M=(0,wr.useMemo)(()=>({...e,...O,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,O,v.mode]);return!t||!n?null:(0,Ut.jsxs)("div",{ref:_,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,Ut.jsxs)(qfe,{postType:t,postId:n,settings:M,styles:e.styles,forceDisableBlockTools:o,contentRef:R,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,Ut.jsx)(Kfe,{children:(0,Ut.jsx)(QY,{canvas:v,page:u,site:f,pageStyles:m,body:h,deck:b,children:(0,Ut.jsx)(Zfe,{to:Jfe(t,n,s)})})}),f&&g.map((L,T)=>(0,Ut.jsx)(yY,{postId:n,postType:t,slot:L,interact:v.mode==="interact"},n+":"+T)),(0,Ut.jsx)(Xfe,{}),!o&&(0,Ut.jsx)(pJ,{})]}),v.fixed&&(0,Ut.jsx)(Eq,{}),v.mode==="interact"&&(0,Ut.jsx)(MY,{body:h,exit:v.exit}),(0,Ut.jsx)(Yfe,{isActive:!o}),o&&r!==null&&(0,Ut.jsx)("a",{...I,className:J("spacepress-admin-site-editor__hyperlink",I.className),"aria-label":(0,gu.__)("Edit","spacepress-admin"),ref:C})]})}var wr,NJ,eh,Ra,gu,Vl,Ut,qfe,Yfe,Kfe,Xfe,eme,MJ,AJ=p(()=>{"use strict";Me();cn();qe();Iv();wr=l(H(),1),NJ=l(vt(),1),eh=l(Te(),1),Ra=l(Kr(),1),gu=l(Pe(),1),Vl=l(ar(),1);Fv();xq();wq();zv();pY();wY();eK();XT();Lo();iJ();Xr();fJ();mJ();hJ();vJ();RJ();PJ();Ut=l(E(),1),{Editor:qfe,FullscreenMode:Yfe,BackButton:Kfe,PreferencesModal:Xfe}=$fe(Ra.privateApis);eme=(0,wr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,Ut.jsx)(Qfe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),MJ=rJ(eme)});function th({children:e}){return(0,OJ.jsx)(wo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var OJ,KP=p(()=>{"use strict";no();OJ=l(E(),1)});import{unlock as tme}from"@spacepress-admin/admin-toolkit";function ome({settings:e,template:t,postType:n,postId:o}){let r=(0,h0.useRef)(null);return(0,Ca.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,Ca.jsx)(Ts.BlockContextProvider,{value:{postId:o,postType:n},children:(0,Ca.jsx)(nme,{value:t,settings:e,children:(0,Ca.jsx)(Ts.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,Ca.jsxs)(LJ.Disabled,{children:[(0,Ca.jsx)(Ts.__unstableEditorStyles,{styles:e.styles}),(0,Ca.jsx)(Ts.BlockList,{renderAppender:!1})]})})})})})}var h0,LJ,Ts,Ca,nme,rme,DJ,BJ=p(()=>{"use strict";h0=l(H(),1),LJ=l(nt(),1),Ts=l(nn(),1);Fv();Ca=l(E(),1),{ExperimentalBlockEditorProvider:nme}=tme(Ts.privateApis);rme=(0,h0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(ome))}}),DJ=rme});function XP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,HJ.jsx)("iframe",{src:t.toString(),title:(0,VJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var VJ,HJ,FJ=p(()=>{"use strict";VJ=l(Pe(),1),HJ=l(E(),1)});var zJ=yt((Pot,jJ)=>{"use strict";jJ.exports=window.wp.blockSerializationDefaultParser});function ime(e){let t=(0,Ea.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Ea.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Ea.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Ea.createBlock)("core/html",{content:e})]}function UJ(e,t,n){if(!rh(e))return;let o=(0,b0.select)(ZP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Ea.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?ime(s.originalContent):[s]);(0,b0.dispatch)(ZP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Ea,ZP,b0,WJ=p(()=>{"use strict";Ea=l(vi(),1),ZP=l(vt(),1),b0=l(Te(),1);C0()});import{unlock as sme}from"@spacepress-admin/admin-toolkit";function*GJ(e){for(let t of e)yield t,t.innerBlocks&&(yield*GJ(t.innerBlocks))}function JP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function $J(e){return e?qJ((0,QP.parse)(e)):void 0}async function qJ(e){let t=[];for(let n of GJ(e))if(n.blockName==="core/navigation"){t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,$o.resolveSelect)(Go.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>$J(JP(r)))):t.push(sme((0,$o.resolveSelect)(Go.store)).getNavigationFallbackId().then(r=>(0,$o.resolveSelect)(Go.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>$J(JP(i)))))}else n.blockName==="core/page-list"&&t.push((0,$o.resolveSelect)(Go.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function ame(e){if(e)return Promise.allSettled([(0,$o.resolveSelect)(Go.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,$o.resolveSelect)(Go.store).getEntityRecord("root","globalStyles",e)])}async function nh(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new hu("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,$o.resolveSelect)(Go.store).getEntityRecord("postType",t,n).then(o=>{let r=JP(o),i=r?(0,QP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&UJ(t,n,r),qJ(i)}),(0,$o.resolveSelect)(Go.store).canUser("update",{kind:"root",name:"site"}),(0,$o.resolveSelect)(Go.store).__experimentalGetCurrentGlobalStylesId().then(ame),(0,$o.resolveSelect)(Go.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var $o,Go,QP,hu,eI=p(()=>{"use strict";$o=l(Te(),1),Go=l(vt(),1),QP=l(zJ(),1);WJ();hu=class extends Error{}});var XJ={};Wt(XJ,{default:()=>KJ});import{privateApis as lme}from"@wordpress/route";import{unlock as cme}from"@spacepress-admin/admin-toolkit";function pme(e){return"url"in e?(0,nd.jsx)(XP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,nd.jsx)(DJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,nd.jsx)(MJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function KJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=dme({from:e})??{},[o,r]=(0,oh.useState)(),[i,s]=(0,oh.useState)({isLoaded:!1,template:[]});if((0,oh.useEffect)(()=>{let c=!1;return t&&ume(t,n).then(u=>{c||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof hu){c||r(u);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=pme,...d}=t;return i.isLoaded?(0,nd.jsx)(a,{...d,template:i.template??[]}):(0,nd.jsx)(th,{children:(0,nd.jsx)(YJ.ProgressBar,{})})}var oh,YJ,nd,dme,ume,ZJ=p(()=>{"use strict";oh=l(Ne(),1),YJ=l(nt(),1);AJ();KP();BJ();FJ();eI();nd=l(E(),1),{useLoaderData:dme}=cme(lme);ume=async(e,t)=>{try{await(t??nh(e))}catch(o){if(!t||!(o instanceof hu))throw o;await nh(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var hQ=l(hI(),1),bQ=l(lo(),1);var vI=l(vt(),1),SI=l(Te(),1),_I=l(R0(),1);C0();var kI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,SI.select)(vI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&rh(c));return t(a?{...e,path:(0,_I.addQueryArgs)(n,{_embed:"author"})}:e)};var v0=l(H(),1),Sr=l(Te(),1),Crt=l(id(),1);Cr();import{privateApis as jme}from"@wordpress/route";import{unlock as zme}from"@spacepress-admin/admin-toolkit";var lI=l(H(),1),aQ=l(id(),1);Me();var lQ=l(Pe(),1),iI=l(Te(),1),sI=l(vt(),1);import{privateApis as Cme}from"@wordpress/route";import{Page as Eme,useColorPreference as Tme,unlock as Pme}from"@spacepress-admin/admin-toolkit";Me();var rn=l(H(),1);cn();var x0=l(id(),1);qe();var Ps=l(nt(),1),QJ=l(vt(),1),bu=l(Pe(),1),y0=l(ar(),1),eQ=l(ev(),1),Pi=l(Te(),1),w0=l(xo(),1),tQ=l(l2(),1);import{NavigableRegion as fme,useColorPreference as mme,Page as gme,unlock as hme,EntityValidityProvider as bme,formatDocumentTitle as JJ,useRouterState as nI,useSiteName as xme}from"@spacepress-admin/admin-toolkit";import{speak as yme}from"@wordpress/a11y";import{privateApis as wme}from"@wordpress/route";var Lc=l(H(),1);no();var wl=l(Pe(),1),eT=l(Te(),1);qe();oo();Me();cn();var L$=l(nt(),1);qe();var R$=l(H(),1),C$=l(nt(),1),E$=l(E(),1);import{privateApis as Cce}from"@wordpress/route";import{unlock as Ece}from"@spacepress-admin/admin-toolkit";var{createLink:Tce}=Ece(Cce);function Pce(e,t){return(0,E$.jsx)(C$.__experimentalItem,{as:"a",ref:t,...e})}var Ice=(0,R$.forwardRef)(Pce),Nce=Tce(Ice),gv=Nce;var M$=l(H(),1);cn();no();var bv=l(nt(),1),A$=l(Pe(),1);qe();cn();var T$=l(E(),1);function N2({badge:e}){return e==null||e===""?null:(0,T$.jsx)(fE,{children:String(e)})}var O$=l(ae(),1);qe();var hv={home:Ji,dashboard:Ji,page:rl,pages:rl,post:up,verse:up,book:ip,docs:ip,postContent:ip,postList:bw,list:bw,listView:Jy,table:wm,database:wm,grid:tp,image:Zs,media:Zs,brush:nl,calendar:GR,design:nl,settings:cr,cog:cr,gear:cr,clock:Pw,location:ew,star:lp,person:mw,mail:By,people:il,pin:QC,users:il,plugins:rp,postAuthor:mw,comment:Ys,comments:Ys,commentContent:Ys,envelope:By,store:xc,commerce:xc,cart:xc,products:xc,globe:Xs,globals:Xs,shield:ap,starEmpty:lp,identity:ap,lock:UC,mapMarker:ew,key:LC,tool:sl,tools:sl,chartBar:ol,analytics:ol,layout:BC,box:zR,archive:Of,bell:Bf,tag:S5,time:Pw,category:xy,code:My,file:Fy,wordpress:Em,styles:cp,navigation:iw,payment:np,paragraph:aw,"admin-home":Ji,"admin-page":rl,"admin-post":up,"admin-media":Zs,"admin-comments":Ys,"admin-appearance":nl,"admin-plugins":rp,"admin-users":il,"admin-tools":sl,"admin-settings":cr,"admin-generic":cr,"admin-site":Xs,"admin-site-alt3":Xs,"admin-network":Xs,"admin-customizer":cp,"admin-links":iw,"book-alt":ip,"chart-bar":ol,"chart-area":ol,"chart-line":ol,"chart-pie":ol,"editor-code":My,"editor-table":wm,"grid-view":tp,"list-view":Jy,"media-document":Fy,"media-archive":Of,"shield-alt":ap,"wordpress-alt":Em,groups:il,networking:Xs,"products-alt":xc,money:np,"money-alt":np,art:nl,category_icon:xy};function P$(e){let t=e.trim();if(t){if(Object.hasOwn(hv,t))return hv[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(hv,n))return hv[n]}}}var Mce={dashboard:Ji,settings:cr,"settings-general":cr,"settings-users":il,"settings-reading":aw,"settings-discussion":Ys,"settings-plugins":rp,"settings-tools":sl,"settings-deployments":Of,"settings-experiments":sl,page:rl,post:up,plugins:rp,attachment:Zs,media:Zs,comment:Ys,comments:Ys,globals:Xs,tools:sl,users:il,"users-identity":ap,classic:Em,finance:np};function I$(e){for(let[t,n]of Object.entries(Mce))e(t,{icon:n})}var is=l(E(),1);function N$(e){return(0,M$.isValidElement)(e)&&(e.type===O$.SVG||e.type==="svg")}function M2(e){if(N$(e))return(0,is.jsx)(ft,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,is.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=P$(e);if(N$(t))return(0,is.jsx)(ft,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,is.jsx)(bv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function xv(){return(0,is.jsx)(ft,{icon:(0,A$.isRTL)()?tC:rC})}function ml({icon:e,badge:t,trailing:n,children:o}){return(0,is.jsxs)(wo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[M2(e),(0,is.jsx)(bv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,is.jsx)(N2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var Rp=l(E(),1);function Zm({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,Rp.jsx)(ml,{icon:t,badge:o,children:n});return s?(0,Rp.jsxs)(L$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:J("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,Rp.jsx)(ft,{icon:BR,size:20})]}):(0,Rp.jsx)(gv,{to:r,className:J("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var D$=l(nt(),1);var yv=l(E(),1);function A2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,yv.jsx)(D$.__experimentalItem,{className:J("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,yv.jsx)(ml,{icon:n,badge:r,trailing:(0,yv.jsx)(xv,{}),children:o})})}Me();var B$=l(H(),1);cn();var Cp=l(nt(),1);qe();var V$=l(ar(),1),H$=l(Te(),1);oo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ra=l(E(),1),Ace=.2;function O2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,H$.useSelect)(u=>u(Oe).getMenuItems(),[]),d=(0,B$.useMemo)(()=>a.filter(u=>u.parent===t),[a,t]),c=(0,V$.useReducedMotion)();return(0,ra.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ra.jsx)(Cp.__experimentalItem,{className:J("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,ra.jsx)(ml,{icon:n,badge:r,trailing:(0,ra.jsx)(ft,{icon:JR,className:J("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,ra.jsx)(Cp.__unstableAnimatePresence,{initial:!1,children:i&&(0,ra.jsx)(Cp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:Ace,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,ra.jsx)(Zm,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var wv=l(E(),1);function L2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,wv.jsx)(gv,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,wv.jsx)(ml,{icon:n,badge:r,trailing:(0,wv.jsx)(xv,{}),children:o})})}cn();no();var Ep=l(nt(),1),vv=l(Pe(),1);qe();var j$=l(ar(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var gl=l(E(),1);import{useNavigate as Oce}from"@wordpress/route";var Lce=.3,F$=e=>({x:e==="forward"?100:-100,opacity:0}),Dce={initial:F$,animate:{x:0,opacity:1},exit:F$};function D2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,vv.isRTL)()?jf:gc,c=(0,j$.useReducedMotion)(),u=Oce(),f=async m=>{m.preventDefault(),await u({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,gl.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,gl.jsx)(Ep.__unstableAnimatePresence,{initial:!1,children:(0,gl.jsxs)(Ep.__unstableMotion.div,{custom:o,variants:Dce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:Lce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,gl.jsxs)(wo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,gl.jsx)(ct,{icon:d,onClick:f,label:(0,vv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,gl.jsx)(Ep.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}cn();no();var z$=l(nt(),1);qe();var Jm=l(Pe(),1),U$=l(Ne(),1),W$=l(Te(),1),$$=l(vt(),1);oo();import{Link as Bce}from"@wordpress/route";import{unlock as Vce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var In=l(E(),1),{Menu:Mc}=Vce(z$.privateApis);function Hce(){let{currentUser:e,logoutUrl:t}=(0,W$.useSelect)(i=>{let{getCurrentUser:s}=i($$.store),{getDashboardContext:a}=i(Oe);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,U$.useState)();return(0,In.jsx)(Nc.Provider,{delay:0,children:(0,In.jsxs)(Nc.Root,{children:[(0,In.jsxs)(Mc,{onOpenChange:()=>{},children:[(0,In.jsx)(Mc.TriggerButton,{render:(0,In.jsx)(Nc.Trigger,{"aria-label":(0,Jm.__)("Account","spacepress-admin"),render:(0,In.jsx)(Oo,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,In.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,In.jsx)(ft,{size:22,icon:uC})})}),(0,In.jsxs)(Mc.Popover,{children:[(0,In.jsx)(Mc.Item,{render:(0,In.jsx)(Bce,{to:"/profile"}),children:(0,In.jsx)(Mc.ItemLabel,{children:(0,Jm.__)("Profile","spacepress-admin")})}),(0,In.jsx)(Mc.Item,{render:(0,In.jsx)("a",{href:t}),children:(0,In.jsx)(Mc.ItemLabel,{children:(0,Jm.__)("Log out","spacepress-admin")})})]})]}),(0,In.jsx)(Nc.Popup,{children:(0,Jm.__)("Account","spacepress-admin")})]})})}var G$=Hce;Me();cn();var kv=l(Te(),1),xl=l(Pe(),1),bG=l(vt(),1),xG=l(Sv(),1);qe();var Np=l(K$(),1),yG=l(ev(),1),K2=l(R0(),1);eg();import{SiteIconLink as Jce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var ss=l(E(),1),Qce={displayShortcut:Np.displayShortcut.primary("k"),ariaKeyShortcut:Np.rawShortcut.primary("k"),label:Np.shortcutAriaLabel.primary("k")};function ede(){let{homeUrl:e,siteTitle:t}=(0,kv.useSelect)(a=>{let{getEntityRecord:d}=a(bG.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,K2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,kv.useDispatch)(yG.store),o=(0,xl.__)("Open command palette","spacepress-admin"),r=bl(),i,s;return r?r==="/"?(i={href:q2(e,r),"aria-label":(0,xl.__)("Back to site","spacepress-admin")},s=(0,xl.__)("\u2190 Back to site","spacepress-admin")):(i={href:q2(e,r),"aria-label":(0,xl.sprintf)((0,xl.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,K2.filterURLForDisplay)(e):"/"),(0,ss.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,ss.jsx)(Jce,{to:"/","aria-label":(0,xl.__)("Go to the Dashboard","spacepress-admin")}),(0,ss.jsx)(Im,{...i,className:J("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,ss.jsxs)("span",{children:[(0,ss.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,xG.decodeEntities)(t)}),(0,ss.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,ss.jsx)(zr,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,ss.jsx)(ct,{variant:"minimal",tone:"neutral",icon:bc,onClick:()=>n(),size:"compact",label:o,shortcut:Qce})})]})}var wG=ede;var tg=l(H(),1),_G=l(Te(),1);oo();import{useMatches as nde}from"@spacepress-admin/admin-toolkit";var vG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},tde=(e,t,n)=>{if(!n||n===e)return!1;let o=vG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},Rv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=vG(e),r=null,i=0;for(let s of t)s.to&&tde(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Mp=(e,t)=>e?t.find(n=>n.id===e):void 0,X2=(e,t)=>{let n=Mp(Mp(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:X2(n.id,t)},SG=(e,t)=>{let n=Mp(Mp(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},Z2=(e,t)=>{let n=Mp(e,t);if(n)return n.parent_type==="submenu"?n.id:Z2(Mp(n.parent,t)?.id,t)};var ode=(e,t)=>{if(e)return e.parent_type==="drilldown"?X2(e.id,t):Z2(e.id,t)},J2=(e,t)=>{let n=Rv(e,t);return[ode(n,t),SG(n?.id,t)]};function kG(){let e=nde(),t=(0,_G.useSelect)(a=>a(Oe).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,tg.useState)(()=>J2(n,t)[0]),[i,s]=(0,tg.useState)(()=>J2(n,t)[1]);return(0,tg.useEffect)(()=>{let[a,d]=J2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}cn();var CG=l(nt(),1);qe();var yl=l(Pe(),1);import{Link as rde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var hi=l(E(),1),ide={info:AC,warning:YR,star:y5,bell:Bf},RG={primary:"solid",secondary:"outline",link:"minimal"},sde={info:(0,yl.__)("Information","spacepress-admin"),warning:(0,yl.__)("Warning","spacepress-admin"),urgent:(0,yl.__)("Urgent","spacepress-admin"),error:(0,yl.__)("Error","spacepress-admin")},ade={info:"info",warning:"warning",urgent:"error",error:"error"};function EG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?ide[e.icon]:void 0,n=e.action?.style&&RG[e.action.style]?RG[e.action.style]:"outline";return(0,hi.jsx)(CG.Notice,{status:ade[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,hi.jsxs)(zr,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,hi.jsx)(ft,{icon:t,size:24,"aria-label":(0,yl.sprintf)((0,yl.__)("%s notification","spacepress-admin"),sde[e.severity]||e.severity)}),(0,hi.jsxs)(zr,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,hi.jsxs)(zr,{direction:"column",children:[(0,hi.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,hi.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,hi.jsx)(Oo,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,hi.jsx)(rde,{to:e.action.url}),children:e.action.text})]})]})})}var TG=l(H(),1);no();var Cv=l(Pe(),1),Ev=l(nt(),1),Oc=l(E(),1);import{Page as lde}from"@spacepress-admin/admin-toolkit";var aa=class extends TG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Oc.jsx)(lde,{title:(0,Cv.__)("Something went wrong","spacepress-admin"),children:(0,Oc.jsxs)(wo,{direction:"column",gap:4,align:"flex-start",children:[(0,Oc.jsx)("div",{style:{width:"100%"},children:(0,Oc.jsx)(Ev.Notice,{status:"error",isDismissible:!1,children:(0,Cv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Oc.jsx)(Ev.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,Cv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var Tv=l(H(),1);cn();var PG=l(Te(),1),Pv=l(Pe(),1),IG=l(nt(),1);oo();var fn=l(E(),1);import{Link as cde,useNavigate as dde}from"@wordpress/route";import{unlock as pde}from"@spacepress-admin/admin-toolkit";var{Menu:Gr}=pde(IG.privateApis);function NG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function MG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!NG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function ude(e){if(!(e.callback||!e.to))return NG(e)?(0,fn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,fn.jsx)(cde,{to:e.to})}function fde(e,t){return(0,fn.jsx)(Gr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:MG(e,t),children:e.label?(0,fn.jsx)(Gr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function mde(e,t){return(0,fn.jsxs)(Tv.default.Fragment,{children:[(0,fn.jsx)(Gr.Separator,{}),(0,fn.jsxs)(Gr.Group,{children:[e.label&&(0,fn.jsx)(Gr.GroupLabel,{children:e.label}),Q2(e.children,t)]})]},`group-${e.id}`)}function gde(e,t){return(0,fn.jsxs)(Gr,{children:[(0,fn.jsx)(Gr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,fn.jsx)(Gr.ItemLabel,{children:e.label})}),(0,fn.jsx)(Gr.Popover,{children:Q2(e.children,t)})]},`submenu-${e.id}`)}function Q2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?mde({...n,children:o},t):gde({...n,children:o},t):fde(n,t)})}function hde({icon:e,item:t}){let[n,o]=(0,Tv.useState)(!1),r=MG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,fn.jsx)(ct,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,Pv.sprintf)((0,Pv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:ude(t)})}function bde({parent:e,icon:t,label:n}){let o=(0,PG.useSelect)(s=>s(Oe).getMetaMenuItems(e),[e]),r=o.length,i=dde();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,fn.jsx)(hde,{icon:t,item:o[0]}):(0,fn.jsxs)(Gr,{children:[(0,fn.jsx)(Gr.TriggerButton,{render:(0,fn.jsx)(ct,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,fn.jsx)(Gr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:Q2(o,i)})]})}var AG=bde;var tn=l(E(),1),OG=["home","content","commerce","data","site","extensions"],LG={content:(0,wl.__)("Content","spacepress-admin"),commerce:(0,wl.__)("Commerce","spacepress-admin"),data:(0,wl.__)("Data","spacepress-admin"),site:(0,wl.__)("Manage","spacepress-admin"),extensions:(0,wl.__)("Extensions","spacepress-admin"),system:(0,wl.__)("System","spacepress-admin")};function xde(e,t){return t||(e in LG?LG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function yde(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:xde(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!OG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...OG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function wde(){let e=(0,eT.useSelect)(b=>b(Oe).getCurrentNudge(),[]),[t,n]=(0,Lc.useState)(),[o,r,i,s]=kG(),a=(0,eT.useSelect)(b=>b(Oe).getMenuItems(),[]),d=(0,Lc.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",u=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Lc.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Lc.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,tn.jsx)(O2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,tn.jsx)(A2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:u,children:b.label},b.id):b.parent_type==="submenu"?(0,tn.jsx)(L2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,tn.jsx)(Zm,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),y=(0,Lc.useMemo)(()=>d?null:yde(m),[d,m]);return(0,tn.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,tn.jsx)(wG,{}),(0,tn.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,tn.jsx)(D2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:u,content:y?(0,tn.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:y.map(b=>(0,tn.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,tn.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,tn.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,tn.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,tn.jsx)(aa,{children:(0,tn.jsx)(EG,{nudge:e})}),(0,tn.jsx)(wo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,tn.jsxs)(wo,{direction:"row",align:"center",justify:"space-between",children:[(0,tn.jsx)(G$,{}),(0,tn.jsx)(wo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,tn.jsx)(AG,{parent:"wp-logo",icon:em,label:(0,wl.__)("Help","spacepress-admin")})})]})})]})}var tT=wde;var Bc=l(ev(),1),Vc=l(Ne(),1),Op=l(Pe(),1);Iv();var Nv=l(Te(),1);import{useNavigate as Sde}from"@wordpress/route";oo();function _de(){let e=Sde(),t=(0,Nv.useSelect)(o=>o(Oe).getMenuItems(),[]);return{commands:(0,Vc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Op._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Op.sprintf)((0,Op.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:M2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,u=c?c.to:a.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function VG(){return(0,Bc.useCommandLoader)({name:"spacepress-admin/navigate",hook:_de}),null}function HG(){let e=(0,Nv.useRegistry)(),t=Ap(),n=(0,Vc.useRef)(!1);(0,Vc.useLayoutEffect)(()=>BG(()=>{n.current=!0,e.dispatch(Bc.store).open()}),[e]),(0,Vc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Bc.store).isOpen()?n.current||(e.dispatch(Bc.store).close(),Dc("palette")):n.current=!1},Bc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var Mv=l(Te(),1),FG="core",rT=!1;async function iT(){if(!rT){rT=!0;try{await(0,Mv.resolveSelect)(FG).getPostTypes({per_page:-1})}catch{rT=!1}}}function kde(){try{let t=(0,Mv.select)(FG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var Rde=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function Cde(e,t){let n=t.filter(o=>o.slug!=="product");return Rde.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function Ede(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function Tde(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=Ede(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function sT(e,t){try{let n=kde(),o=e.flatMap(i=>Cde(i.path,n));return{menuItems:Tde(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}oo();var aT=l(Ne(),1);sa();var jG=l(Te(),1),zG=l(vt(),1);import{useEntityValidity as Pde}from"@spacepress-admin/admin-toolkit";function Av(){let{isEntityValid:e,documentChanges:t}=Pde(),n=(0,jG.useSelect)(i=>i(zG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function lT(){let{isDirty:e}=Av();return(0,aT.useEffect)(()=>{aG(e)},[e]),(0,aT.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Lp=l(H(),1);import{unlock as Ide}from"@spacepress-admin/admin-toolkit";import{privateApis as Nde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var cT=l(E(),1),{useRouterState:Mde}=Ide(Nde),Ade=150;function dT(){let{isLoading:e,isTransitioning:t}=Mde({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Lp.useState)(0),[r,i]=(0,Lp.useState)(!1);return(0,Lp.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},Ade);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Lp.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,cT.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,cT.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}sa();cn();no();var bT=l(vt(),1),Hc=l(Te(),1),QG=l(Ia(),1),qr=l(Pe(),1);qe();var eq=l(xo(),1),as=l(H(),1);import{errorMessage as Bde,getNoticeFromSettledResults as Vde,saveDirtyEntitiesSettled as Hde,useBlocker as Fde,useRouter as jde}from"@spacepress-admin/admin-toolkit";Lo();var Yr=l(E(),1),zde={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function xT(){let e=jde(),t=(0,Hc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=Av(),{clearEntityRecordEdits:s}=(0,Hc.useDispatch)(bT.store),{createErrorNotice:a}=(0,Hc.useDispatch)(eq.store),d=(0,Hc.useSelect)(I=>i.some(P=>I(bT.store).isSavingEntityRecord(P.kind,P.name,P.key)),[i]),[c,u]=(0,as.useState)(!1),f=(0,as.useRef)(!1),m=(0,as.useRef)(!1),g=(0,as.useRef)(i),h=(0,as.useRef)(o);h.current=o;let y=(0,as.useRef)(!1);y.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=Fde({shouldBlockFn:({current:I,next:P})=>h.current&&I.pathname!==P.pathname&&!(y.current&&qG(I.pathname,P.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,as.useEffect)(()=>e.subscribe("onResolved",({toLocation:I})=>{if(GG(I.pathname)||KG(),!!m.current){for(let P of g.current)P.key!==void 0&&s(P.kind,P.name,P.key);m.current=!1,g.current=[]}}),[s,e]);let w=n?(0,qr.__)("Save changes before leaving?","spacepress-admin"):(0,qr.__)("Fix errors before leaving?","spacepress-admin"),_=n?(0,qr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,qr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,qr.__)("Discard changes","spacepress-admin"),S=n?gT()?(0,qr.__)("Save Version","spacepress-admin"):(0,qr.__)("Save changes","spacepress-admin"):(0,qr.__)("Continue editing","spacepress-admin"),R=I=>void a(I,{...zde,icon:(0,Yr.jsx)(ft,{icon:vC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,Yr.jsx)(yo.Root,{open:!0,title:w,onOpenChange:I=>{I||C()},children:(0,Yr.jsxs)(yo.Popup,{children:[(0,Yr.jsxs)(yo.Header,{children:[(0,Yr.jsx)(yo.Heading,{}),(0,Yr.jsx)(yo.CloseIcon,{})]}),(0,Yr.jsx)("p",{children:_}),(0,Yr.jsxs)(yo.Footer,{children:[(0,Yr.jsx)(Oo,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,QG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,Yr.jsx)(Oo,{loading:n&&b,disabled:b,loadingAnnouncement:(0,qr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,u(!0),m.current=!1,g.current=[];try{let I=gT();if(I){await I()&&x.proceed();return}let P=await Hde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&P.push(...await Promise.allSettled([r.save()])),P.every(k=>k.status==="fulfilled")){x.proceed();return}let O=Vde({results:P,messages:{error:(0,qr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});O.kind==="error"&&R(O.message)}catch(I){R(Bde(I,(0,qr.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:S})]})]})}):null}var Ze=l(E(),1),vme=(0,rn.lazy)(()=>import("@spacepress-admin/ai-agent")),Sme=(0,rn.lazy)(()=>Promise.resolve().then(()=>(ZJ(),XJ))),{Outlet:tI,useLoaderData:nQ}=hme(wme),_me=.2,xu=(0,rn.createContext)("");function kme(e){let t=(0,rn.useRef)(!1),n=nI({select:m=>m.location.pathname}),o=nQ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=xme(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,Pi.useSelect)(m=>({labels:!a&&i?m(QJ.store).getPostType(i)?.labels:void 0,menuItems:m(Oe).getMenuItems()}),[a,i]),{fullTitle:u,leafTitle:f}=(0,rn.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=Rv(n,c);if(m){let y=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:JJ(m,y,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(y=>y.id===g.parent)?.label:void 0;return{fullTitle:JJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,rn.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,rn.useEffect)(()=>{f&&sG(f)},[f]),(0,rn.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&yme(f,"assertive")},[f])}function Rme(){let e=(0,Pi.useSelect)(b=>b(Oe).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=mme(),n=(0,y0.useViewportMatch)("medium","<"),[o,r]=(0,rn.useState)(!1),i=(0,Ps.__unstableUseNavigateRegions)(),s=(0,y0.useReducedMotion)(),a=nI({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=nI({select:b=>b.location.pathname});kme(a),VG(),HG();let{createErrorNotice:c}=(0,Pi.useDispatch)(w0.store);function u(b){c((0,bu.sprintf)((0,bu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=nQ({from:a})??{};(0,rn.useEffect)(()=>{r(!1)},[d,n]);let m=gi(),g=f?.isPreview&&n&&!m;(0,rn.useEffect)(()=>{iG(d)},[d]),(0,rn.useEffect)(()=>{if(!e)return;let b=!0,x;return iT(),import("@spacepress-admin/ai-agent").then(({store:w})=>{b&&(x=w,(0,Pi.dispatch)(w).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>sT((0,Pi.select)(Oe).getRoutes(),(0,Pi.select)(Oe).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,Pi.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Ze.jsx)(ct,{variant:"minimal",tone:"neutral",icon:$C,onClick:()=>r(!0),label:(0,bu.__)("Open sidebar","spacepress-admin"),size:"compact"}),y={type:"tween",duration:s?0:_me,ease:"easeOut"};return(0,Ze.jsx)(Ps.SlotFillProvider,{children:(0,Ze.jsxs)(bme,{children:[(0,Ze.jsxs)(x0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Ze.jsx)(dT,{}),(0,Ze.jsxs)(x0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Ze.jsx)(gme.SidebarToggleFill,{children:h}),(0,Ze.jsx)(lT,{}),(0,Ze.jsx)(xT,{}),(0,Ze.jsx)(eQ.CommandMenu,{}),(0,Ze.jsx)(w0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Ze.jsx)("div",{...i,ref:i.ref,className:J("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Ze.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Ze.jsx)(Ps.__unstableAnimatePresence,{children:n&&o&&(0,Ze.jsx)(Ps.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:y,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Ze.jsx)(Ps.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Ze.jsx)(Ps.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:y,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Ze.jsx)(tT,{})})}),!n&&!m&&(0,Ze.jsx)(fme,{ariaLabel:(0,bu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Ze.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Ze.jsx)(tT,{})})}),(0,Ze.jsx)(xu.Provider,{value:"base",children:(0,Ze.jsx)(tI,{})}),(0,Ze.jsx)(xu.Provider,{value:"stage",children:(0,Ze.jsx)(tI,{})}),(0,Ze.jsx)(xu.Provider,{value:"inspector",children:(0,Ze.jsx)(tI,{})}),f&&(0,Ze.jsx)(x0.ThemeProvider,{color:t.app,children:(0,Ze.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Ze.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Ze.jsx)("div",{className:J("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Ze.jsx)(aa,{children:(0,Ze.jsx)(rn.Suspense,{fallback:null,children:(0,Ze.jsx)(Sme,{currentRouteId:a})})})})]})})]})})]})]}),(0,Ze.jsx)(tQ.PluginArea,{onError:u}),e&&(0,Ze.jsx)(aa,{children:(0,Ze.jsx)(rn.Suspense,{fallback:null,children:(0,Ze.jsx)(vme,{})})})]})})}var oI=Rme;KP();eI();function oQ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Pp();sa();eg();var vr=l(E(),1),{createRootRoute:Ime,createRoute:rQ,createRouter:Nme,createLazyRoute:Mme,createBrowserHistory:cQ,useLoaderData:Ame,parseHref:dQ}=Pme(Cme),yu=e=>import(e);function aI({children:e,wrapperClassname:t}){let{themeColorSettings:n}=Tme();return(0,vr.jsx)(aQ.ThemeProvider,{color:n.app,children:(0,vr.jsx)("div",{className:J("spacepress-admin-layout__surface",t),children:(0,vr.jsx)(aa,{children:e})})})}function Ome(){let e=(0,lI.useContext)(xu);if(!e)return(0,vr.jsx)(oI,{});if(e==="stage")return(0,vr.jsx)(aI,{wrapperClassname:"is-stage",children:(0,vr.jsx)(Eme,{children:(0,vr.jsx)(th,{children:(0,vr.jsx)("h1",{children:(0,lQ.__)("Route not found","spacepress-admin")})})})})}var rI=Ime({component:oI,loader:async()=>{await Promise.all([(0,iI.resolveSelect)(sI.store).getEntityRecord("root","__unstableBase"),(0,iI.resolveSelect)(sI.store).getCurrentUser()])}});function iQ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=nh(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function Lme(e,t){return function(){let{inspector:o}=Ame({from:e})??{};switch((0,lI.useContext)(xu)){case"inspector":return t.inspector&&o?(0,vr.jsx)(aI,{wrapperClassname:"is-inspector",children:(0,vr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,vr.jsx)(aI,{wrapperClassname:"is-stage",children:(0,vr.jsx)(t.stage,{})}):null}return null}}var sQ=({search:e})=>({search:e});function Dme(e,t,n){return n?e.lazy(()=>yu(n).then(o=>Mme(t)({component:Lme(t,o)}))):e}var Bme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?rQ({getParentRoute:()=>rI,loaderDeps:sQ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await yu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await yu(o);if(s)return iQ({...n,...s})(i)}}):rQ({getParentRoute:()=>rI,loaderDeps:sQ,path:n.path,loader:iQ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return Dme(r,n.path,n.content_module)});return rI.addChildren(t)};function pQ(e){let t=bl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Tp(n)}function Vme(e){return cQ({parseLocation:()=>{let t=new URL(window.location.href),n=Y2(z2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return dQ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of j2())o.set(r,i);return pQ(`${window.location.pathname}?${o}`)}})}function Hme(){let e=gi();return cQ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=Y2(e?z2(t):t);return dQ(n,window.history.state)},createHref:e?rG:pQ})}function Fme(e){if(!bl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,_v(i),s),e.replace=(r,i,s)=>o(r,_v(i),s),e}var uQ=(e=[])=>{let t=Bme(e),{mountPath:n}=Ac(),o=oQ(window.location.pathname,n)==="browser"?Hme():Vme(n),r=Fme(o);return Nme({context:{returnPath:bl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:Ome,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Pp();sa();eg();oo();var fQ=l(Te(),1);oo();var gQ=l(E(),1);function mQ(){let t=(0,fQ.useSelect)(r=>r(Oe).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,gQ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var wu=l(E(),1),{RouterProvider:Ume}=zme(jme);bQ.default.use(kI);function Wme(){let e=(0,Sr.useSelect)(n=>n(Oe).getRoutes(),[]),t=(0,v0.useMemo)(()=>uQ(e),[e]);return(0,wu.jsx)(Ume,{router:t})}async function $me(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};pG(a),lG(a),hG(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:u}=await yu(c.route_module);return{...c,...u}}return c})),e.forEach((0,Sr.dispatch)(Oe).registerRoute),t.forEach(c=>{(0,Sr.dispatch)(Oe).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,Sr.dispatch)(Oe).registerSiteHubHelpMenuItem(c.id,c)}),I$((0,Sr.dispatch)(Oe).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let u=await yu(c);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${c}:`,u)}})),r?.dashboard_widget_types&&(0,Sr.dispatch)(Oe).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,Sr.dispatch)(Oe).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,Sr.dispatch)(Oe).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,hQ.createRoot)(s);return d.render((0,wu.jsxs)(v0.StrictMode,{children:[(0,wu.jsx)(Wme,{}),(0,wu.jsx)(mQ,{})]})),()=>{d.unmount();for(let c of e)(0,Sr.dispatch)(Oe).unregisterRoute(c.path);for(let c of t)(0,Sr.dispatch)(Oe).unregisterMenuItem(c.id);for(let c of n)(0,Sr.dispatch)(Oe).unregisterSiteHubHelpMenuItem(c.id)}}var Gme=$me;var Is=l(Te(),1);oo();function qme(e,t){(0,Is.dispatch)(Oe).updateMenuItem(e,t)}function Yme(e){(0,Is.dispatch)(Oe).unregisterSiteHubHelpMenuItem(e)}function Kme(e){(0,Is.dispatch)(Oe).setNudges(e)}function Xme(e){(0,Is.dispatch)(Oe).registerDashboardNotice(e)}function Zme(e){(0,Is.dispatch)(Oe).unregisterDashboardNotice(e)}function Jme(e,t){(0,Is.dispatch)(Oe).updateDashboardNotice(e,t)}function Qme(e){(0,Is.dispatch)(Oe).registerModal(e)}function ege(e){(0,Is.dispatch)(Oe).unregisterModal(e)}function tge(e){(0,Is.dispatch)(Oe).setDashboardContext(e)}oo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Pp();sa();export{sT as buildSitemapData,Gme as init,gi as isEmbedded,iT as preloadSitemapData,Xme as registerDashboardNotice,Qme as registerModal,tge as setDashboardContext,Kme as setNudges,Ac as siteConfig,Oe as store,Zme as unregisterDashboardNotice,ege as unregisterModal,Yme as unregisterSiteHubHelpMenuItem,Jme as updateDashboardNotice,qme as updateMenuItem};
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
