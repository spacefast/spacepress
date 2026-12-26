import '__i18n__';
var eQ=Object.create;var p0=Object.defineProperty;var tQ=Object.getOwnPropertyDescriptor;var nQ=Object.getOwnPropertyNames;var oQ=Object.getPrototypeOf,rQ=Object.prototype.hasOwnProperty;var p=(e,t)=>()=>(e&&(t=e(e=0)),t);var xt=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Wt=(e,t)=>{for(var n in t)p0(e,n,{get:t[n],enumerable:!0})},iQ=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of nQ(t))!rQ.call(e,r)&&r!==n&&p0(e,r,{get:()=>t[r],enumerable:!(o=tQ(t,r))||o.enumerable});return e};var l=(e,t,n)=>(n=e!=null?eQ(oQ(e)):{},iQ(t||!e||!e.__esModule?p0(n,"default",{value:e,enumerable:!0}):n,e));var vr=xt((Nme,iI)=>{"use strict";iI.exports=window.ReactDOM});var aI=xt(u0=>{"use strict";var sI=vr();u0.createRoot=sI.createRoot,u0.hydrateRoot=sI.hydrateRoot;var Mme});var so=xt((Ome,lI)=>{"use strict";lI.exports=window.wp.apiFetch});var wt=xt((Lme,cI)=>{"use strict";cI.exports=window.wp.coreData});var Pe=xt((Dme,dI)=>{"use strict";dI.exports=window.wp.data});var f0=xt((Vme,pI)=>{"use strict";pI.exports=window.wp.url});function Xg(e){return e!=="attachment"&&!e.startsWith("wp_")}var m0=p(()=>{"use strict"});var H=xt((jme,hI)=>{"use strict";hI.exports=window.React});var nd=xt((zme,bI)=>{"use strict";bI.exports=window.wp.theme});var Ta=xt((Ume,xI)=>{"use strict";xI.exports=window.wp.hooks});function Is(e){return g0.add(e),()=>{g0.delete(e)}}function wI(e){return h0.add(e),()=>{h0.delete(e)}}function rd(e){let t=e.key===Ps?{tab:od,...Ni}:{tab:od,away:!0,versions:Ni.versions};e.awareness.setLocalState({...e.awareness.getLocalState(),editorState:{selection:e.key===Ps?e.selection:Jg,spacepress:t}})}function sQ({objectType:e,objectId:t,ydoc:n,awareness:o,flushLocalUpdates:r,Y:i}){let s=/^postType\/(.+)$/.exec(e)?.[1];if(!s||t===null||!o)return;let a=`${s}/${t}`;if(Pa.get(a)?.doc===n)return Pa.get(a);let d={key:a,Y:i,doc:n,awareness:o,flush:r??(()=>{}),selection:Jg,changes:0,leave:()=>{}},c=o.setLocalStateField.bind(o);return o.setLocalStateField=(u,f)=>{if(u!=="editorState")return c(u,f);a===Ps&&(d.selection=f?.selection??Jg,rd(d))},o.on("change",xu),n.on("afterTransaction",({origin:u,changed:f})=>{if(f.size&&d.changes++,u instanceof i.UndoManager&&f.size)for(let m of h0)m(a)}),Pa.set(a,d),rd(d),xu(),d}function y0(e){if(e===Ps)return;let t=$o(Ps);Ps=e,Ni={versions:Ni.versions};for(let n of[t,$o(e)])n&&(n.selection=Jg,rd(n));xu()}function w0(e){Ni={...Ni,...e};let t=$o(Ps);t&&rd(t)}function v0(){Ni={...Ni,versions:Date.now()};for(let e of Pa.values())rd(e)}function vI(){Ni={...Ni,notes:Date.now()};let e=$o(Ps);e&&rd(e)}async function SI(){let e=()=>Array.from(Pa.values()).reduce((n,o)=>(o.flush(),n+o.changes),0),t=performance.now()+4e3;for(let n=e();performance.now()<t;){await new Promise(r=>setTimeout(r,30));let o=e();if(o===n)return!0;n=o}return!1}function _I(e){let t=Pa.get(e);if(!t)return;let{Y:n,doc:o}=t;t.flush();let r=new n.Doc;n.applyUpdateV2(r,n.encodeStateAsUpdateV2(o));let i=n.encodeStateAsUpdateV2(r);r.destroy();let s="";for(let a=0;a<i.length;a+=8192)s+=String.fromCharCode(...i.subarray(a,a+8192));return JSON.stringify({document:btoa(s),updateId:Math.floor(Math.random()*1e9)})}function kI(e){let t=Array.from($o(Ps)?.awareness.getStates().values()??[]).flatMap(({editorState:n})=>n?.spacepress?.tab??[]);for(let n of t)b0.set(n,n===od||e.includes(n)?0:(b0.get(n)??0)+1);xu()}function Qg(e){yu.has(e)||(yu.add(e),RI.has(e)||Pa.get(e)?.leave(),xu())}function Ia(e,t){let n=$o(e);return n?Array.from(n.awareness.getStates()).flatMap(([o,r])=>{let i=r.collaboratorInfo,s=r.editorState?.spacepress;return o===n.awareness.clientID||!i?.name||s?.away||s&&(b0.get(s.tab)??0)>1||i.id!==null&&i.id===t?[]:[{client:o,info:i,shared:s,selection:r.editorState?.selection}]}):[]}var yI,x0,Jg,Pa,g0,h0,Ps,Ni,od,wu,Rn,$o,xu,b0,yu,RI,S0,Zg,Sr=p(()=>{"use strict";yI=l(so(),1),x0=l(Ta(),1),Jg={type:"none"},Pa=new Map,g0=new Set,h0=new Set,Ps=null,Ni={},od=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>(e%36).toString(36)).join(""),wu=()=>!!window.__experimentalEnableRealTimeCollaboration,Rn=e=>{let t=window._wpCollaborationDisabledPostTypes;return wu()&&!(Array.isArray(t)&&t.includes(e))},$o=e=>e===null?void 0:Pa.get(e),xu=()=>{for(let e of g0)e()};(0,x0.addFilter)("sync.providers","spacepress/together",e=>e.map(t=>n=>{let o=sQ(n),r=t(n);return o&&r.then(i=>{o.leave=()=>i.destroy(),yu.has(o.key)&&o.leave()}),r}),100);(0,x0.addFilter)("sync.pollingProvider.maxClientsPerRoom","spacepress/together",(e,t)=>t.includes(":")?e:Math.max(e,50));b0=new Map;yu=new Set,RI=new Set,S0=e=>yu.has(e);Zg=e=>/^postType\/(page):(\d+)$/.exec(e)?.slice(1).join("/");yI.default.use((e,t)=>{let n=e.path?.startsWith("/wp-sync/v1/updates")?e.data?.rooms:void 0;if(!n)return t(e);for(let{room:i}of n){let s=Zg(i);s&&RI.add(s)}let o=({room:i})=>!yu.has(Zg(i)??""),r=async i=>{if(!i.length)return{rooms:[]};try{return await t({...e,data:{rooms:i}})}catch(s){let{status:a,rooms:d}=s?.data??{},c=(d??i.map(({room:u})=>u)).map(Zg);if(a!==403||!c.some(Boolean))throw s;for(let u of c)u&&Qg(u);if(!c.every(Boolean))throw s;return r(i.filter(o))}};return(async()=>{let i=await r(n.filter(o)),s=i.rooms.some(({room:a,awareness:d})=>Zg(a)&&Object.keys(d).length>1);return{...i,rooms:n.map(({room:a,client_id:d,after:c,awareness:u})=>{let f=i.rooms.find(m=>m.room===a)??{room:a,end_cursor:c,awareness:{[d]:u},updates:[],should_compact:!1,total_updates:0};return s&&Object.keys(f.awareness).length<2?{...f,awareness:{...f.awareness,0:null}}:f})}})()})});function CI(e){var t,n,o="";if(typeof e=="string"||typeof e=="number")o+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(n=CI(e[t]))&&(o&&(o+=" "),o+=n)}else for(n in e)e[n]&&(o&&(o+=" "),o+=n);return o}function aQ(){for(var e,t,n=0,o="",r=arguments.length;n<r;n++)(e=arguments[n])&&(t=CI(e))&&(o&&(o+=" "),o+=t);return o}var ee,Me=p(()=>{"use strict";ee=aQ});var Ie=xt((Gme,EI)=>{"use strict";EI.exports=window.wp.i18n});function ft(e,t){let n=PI.useRef(TI);return n.current===TI&&(n.current=e(t)),n}var PI,TI,Wn=p(()=>{"use strict";"use client";PI=l(H(),1),TI={}});function ko(e,t,n,o){let r=ft(NI).current;return lQ(r,e,t,n,o)&&MI(r,[e,t,n,o]),r.callback}function II(e){let t=ft(NI).current;return cQ(t,e)&&MI(t,e),t.callback}function NI(){return{callback:null,cleanup:null,refs:[]}}function lQ(e,t,n,o,r){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==o||e.refs[3]!==r}function cQ(e,t){return e.refs.length!==t.length||e.refs.some((n,o)=>n!==t[o])}function MI(e,t){if(e.refs=t,t.every(n=>n==null)){e.callback=null;return}e.callback=n=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),n!=null){let o=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(n);typeof s=="function"&&(o[r]=s);break}case"object":{i.current=n;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=o[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var Vl=p(()=>{"use strict";Wn()});function id(e){return dQ>=e}var AI,dQ,eh=p(()=>{"use strict";AI=l(H(),1),dQ=parseInt(AI.version,10)});function _0(e){if(!OI.isValidElement(e))return null;let t=e,n=t.props;return(id(19)?n?.ref:t.ref)??null}var OI,LI=p(()=>{"use strict";OI=l(H(),1);eh()});function vu(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var k0=p(()=>{"use strict"});function Je(){}var _r,Qe,$t=p(()=>{"use strict";_r=Object.freeze([]),Qe=Object.freeze({})});function DI(e,t){let n={};for(let o in e){let r=e[o];if(t?.hasOwnProperty(o)){let i=t[o](r);i!=null&&Object.assign(n,i);continue}r===!0?n[`data-${o.toLowerCase()}`]="":r&&(n[`data-${o.toLowerCase()}`]=r.toString())}return n}var VI=p(()=>{"use strict"});function BI(e,t){return typeof e=="function"?e(t):e}var HI=p(()=>{"use strict"});function FI(e,t){return typeof e=="function"?e(t):e}var jI=p(()=>{"use strict"});function kt(e,t,n,o,r){if(!n&&!o&&!r&&!e)return th(t);let i=th(e);return t&&(i=Su(i,t)),n&&(i=Su(i,n)),o&&(i=Su(i,o)),r&&(i=Su(i,r)),i}function UI(e){if(e.length===0)return zI;if(e.length===1)return th(e[0]);let t=th(e[0]);for(let n=1;n<e.length;n+=1)t=Su(t,e[n]);return t}function th(e){return $I(e)?{...e(zI)}:pQ(e)}function Su(e,t){return $I(t)?t(e):uQ(e,t)}function pQ(e){let t={...e};for(let n in t){let o=t[n];WI(n,o)&&(t[n]=GI(o))}return t}function uQ(e,t){if(!t)return e;for(let n in t){let o=t[n];switch(n){case"style":{e[n]=vu(e.style,o);break}case"className":{e[n]=R0(e.className,o);break}default:WI(n,o)?e[n]=fQ(e[n],o):e[n]=o}}return e}function WI(e,t){let n=e.charCodeAt(0),o=e.charCodeAt(1),r=e.charCodeAt(2);return n===111&&o===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function $I(e){return typeof e=="function"}function fQ(e,t){return t?e?(...n)=>{let o=n[0];if(qI(o)){let i=o;_u(i);let s=t(...n);return i.baseUIHandlerPrevented||e?.(...n),s}let r=t(...n);return e?.(...n),r}:GI(t):e}function GI(e){return e&&((...t)=>{let n=t[0];return qI(n)&&_u(n),e(...t)})}function _u(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function R0(e,t){return t?e?t+" "+e:t:e}function qI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var zI,YI=p(()=>{"use strict";k0();zI={}});var Na=p(()=>{"use strict";YI()});function ve(e,t,n={}){let o=t.render;n.enabled!==!1&&(o=bQ(o));let r=mQ(t,n,o);if(n.enabled===!1)return null;let i=n.state??Qe;return xQ(e,o,r,i)}function mQ(e,t,n){let{className:o,style:r}=e,{state:i=Qe,ref:s,props:a,stateAttributesMapping:d,enabled:c=!0}=t,u=c?BI(o,i):void 0,f=c?FI(r,i):void 0,m=c?DI(i,d):Qe,g=c&&a?gQ(a):void 0,h=c?vu(m,g)??{}:Qe;return typeof document<"u"&&(c?Array.isArray(s)?h.ref=II([h.ref,_0(n),...s]):h.ref=ko(h.ref,_0(n),s):ko(null,null)),c?(u!==void 0&&(h.className=R0(h.className,u)),f!==void 0&&(h.style=vu(h.style,f)),h):Qe}function gQ(e){return Array.isArray(e)?UI(e):kt(void 0,e)}function bQ(e){if(e?.$$typeof!==hQ)return e;let t=Ma.Children.toArray(e)[0];return Ma.isValidElement(t)?t:e}function xQ(e,t,n,o){if(t){if(typeof t=="function")return t(n,o);let r=kt(n,t.props);return r.ref=n.ref,Ma.cloneElement(t,r)}return yQ(e,n)}function yQ(e,t){return e==="button"?(0,C0.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,C0.createElement)("img",{alt:"",...t,key:t.key}):Ma.createElement(e,t)}var Ma,C0,hQ,Ye=p(()=>{"use strict";Ma=l(H(),1);Vl();LI();k0();$t();VI();HI();jI();Na();C0=l(H(),1);hQ=Symbol.for("react.lazy")});function wQ(e,t){return function(o,...r){let i=new URL(e);return i.searchParams.set("code",o.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${o}; visit ${i} for the full message.`}}var vQ,ot,gn=p(()=>{"use strict";vQ=wQ("https://base-ui.com/production-error","Base UI"),ot=vQ});var T=xt((xge,KI)=>{"use strict";KI.exports=window.ReactJSXRuntime});var SQ,ku,E0=p(()=>{"use strict";SQ=l(H(),1),ku={...SQ}});function oe(e){let t=ft(kQ).current;return t.next=e,_Q(t.effect),t.trampoline}function kQ(){let e={next:void 0,callback:RQ,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function RQ(){}var T0,_Q,dt=p(()=>{"use strict";"use client";E0();Wn();T0=ku.useInsertionEffect,_Q=T0&&T0!==ku.useLayoutEffect?T0:e=>e()});var XI,CQ,K,Fe=p(()=>{"use strict";"use client";XI=l(H(),1),CQ=()=>{},K=typeof document<"u"?XI.useLayoutEffect:CQ});function sd(e){ZI.useEffect(e,_r)}var ZI,nh=p(()=>{"use strict";"use client";ZI=l(H(),1);$t()});function ao(){let e=ft(kr.create).current;return sd(e.disposeEffect),e}var oh,Tge,P0,rh,kr,Mi=p(()=>{"use strict";"use client";Wn();nh();oh=null,Tge=globalThis.requestAnimationFrame,P0=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let n=this.callbacks,o=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,o>0)for(let r=0;r<n.length;r+=1)n[r]?.(t)};request(t){let n=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),n}cancel(t){let n=t-this.startId;n<0||n>=this.callbacks.length||this.callbacks[n]!==null&&(this.callbacks[n]=null,this.callbacksCount-=1)}},rh=new P0,kr=class e{static create(){return new e}static request(t){return rh.request(t)}static cancel(t){return rh.cancel(t)}currentId=oh;request(t){this.cancel(),this.currentId=rh.request(()=>{this.currentId=oh,t()})}cancel=()=>{this.currentId!==oh&&(rh.cancel(this.currentId),this.currentId=oh)};disposeEffect=()=>this.cancel}});function ni(e){return e==null?e:"current"in e?e.current:e}var I0=p(()=>{"use strict"});function N0(e,t){return e.getAnimations(t).filter(n=>{let o=n.effect?.getTiming();return o?.duration!==1/0&&o?.iterations!==1/0})}var JI=p(()=>{"use strict"});var ze={};Wt(ze,{endingStyle:()=>Ru,startingStyle:()=>Bl});var Bl,Ru,ih=p(()=>{"use strict";Bl="data-starting-style",Ru="data-ending-style"});function EQ(e){if(!sh){let t=[];sh=t,queueMicrotask(()=>{sh=null,M0.flushSync(()=>{for(let n of t)n()})})}sh.push(e)}function ad(e,t=!1,n=!1){let o=ao();return oe((r,i=null)=>{o.cancel();let s=ni(e);if(s==null)return;let a=s,d=()=>{if(!n){M0.flushSync(r);return}EQ(()=>{i?.aborted||r()})};if(typeof a.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function c(){Promise.all(N0(a).map(u=>u.finished.then(Je))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(N0(a).some(f=>f.pending||f.playState!=="finished")){c();return}d()})}if(t){let u=Bl;if(!a.hasAttribute(u)){o.request(c);return}let f=new MutationObserver(()=>{a.hasAttribute(u)||(f.disconnect(),c())});f.observe(a,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>f.disconnect(),{once:!0});return}o.request(c)})}var M0,sh,ah=p(()=>{"use strict";"use client";M0=l(vr(),1);Mi();dt();$t();I0();JI();ih();sh=null});function Ro(e){let{enabled:t=!0,open:n,ref:o,batch:r=!1,onComplete:i}=e,s=oe(i),a=ad(o,n,r);QI.useEffect(()=>{if(!t)return;let d=new AbortController;return a(s,d.signal),()=>{d.abort()}},[t,n,s,a])}var QI,Aa=p(()=>{"use strict";"use client";QI=l(H(),1);dt();ah()});var TQ,PQ,Co,sn=p(()=>{"use strict";ih();TQ={[Bl]:""},PQ={[Ru]:""},Co={transitionStatus(e){return e==="starting"?TQ:e==="ending"?PQ:null}}});function Ai(e,t=!1,n=!1,o=!1){let[r,i]=A0.useState(e&&t?"idle":void 0),[s,a]=A0.useState(e&&!o);return e&&!s&&(a(!0),i("starting")),!e&&s&&r!=="ending"&&!n&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),K(()=>{if(!e&&s&&r!=="ending"&&n){let d=kr.request(()=>{i("ending")});return()=>{kr.cancel(d)}}},[e,s,r,n]),K(()=>{if(!e||t||r===void 0)return;let d=kr.request(()=>{i(void 0)});return()=>{kr.cancel(d)}},[t,e,r]),K(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=kr.request(()=>{i("idle")});return()=>{kr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:a,transitionStatus:r}}var A0,ld=p(()=>{"use strict";"use client";A0=l(H(),1);Fe();Mi()});var cd=p(()=>{"use strict";$t()});function Rt(){let e=ft(lo.create).current;return sd(e.disposeEffect),e}var Cu,lo,$n=p(()=>{"use strict";"use client";Wn();nh();Cu=0,lo=class e{static create(){return new e}currentId=Cu;start(t,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Cu,n()},t)}isStarted(){return this.currentId!==Cu}clear=()=>{this.currentId!==Cu&&(clearTimeout(this.currentId),this.currentId=Cu)};disposeEffect=()=>this.clear}});var e4=p(()=>{"use strict"});var Zge,Jge,t4=p(()=>{"use strict";sn();Zge=ze.startingStyle,Jge=ze.endingStyle});var n4=p(()=>{"use strict";e4();t4()});var Ne=xt((ehe,o4)=>{"use strict";o4.exports=window.wp.element});function L0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&AQ(document)),e.__wpStyleRuntime}function MQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${O0}]`))if(n.getAttribute(O0)===t)return!0;return!1}function r4(e,t,n){if(!e.head)return;let o=L0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(MQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(O0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function AQ(e){let t=L0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)r4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function OQ(e,t){let n=L0();n.styles.set(e,t);for(let o of n.documents.keys())r4(o,e,t)}var O0,Gn,Ns=p(()=>{"use strict";O0="data-wp-hash";typeof process>"u",OQ("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");Gn={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function V0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&DQ(document)),e.__wpStyleRuntime}function LQ(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${D0}]`))if(n.getAttribute(D0)===t)return!0;return!1}function i4(e,t,n){if(!e.head)return;let o=V0(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(LQ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(D0,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function DQ(e){let t=V0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)i4(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function VQ(e,t){let n=V0();n.styles.set(e,t);for(let o of n.documents.keys())i4(o,e,t)}var D0,hn,Oi=p(()=>{"use strict";D0="data-wp-hash";typeof process>"u",VQ("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');hn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function Fl({controlled:e,default:t,name:n,state:o="value"}){let{current:r}=Hl.useRef(e!==void 0),[i,s]=Hl.useState(()=>t),a=r&&e!==void 0?e:i,d=Hl.useCallback(c=>{r||s(c)},[]);return[a,d]}var Hl,lh=p(()=>{"use strict";"use client";Hl=l(H(),1)});function s4(){return ch.useContext(B0)}var ch,B0,H0=p(()=>{"use strict";"use client";ch=l(H(),1),B0=ch.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function dh(e){let{children:t,elementsRef:n,labelsRef:o,onMapChange:r}=e,i=oe(r),[,s]=Ms.useState(0),a=ft(HQ).current,d=ft(BQ).current,c=Ms.useRef(0),u=Ms.useRef(!0),f=Ms.useRef(null),m=Ms.useRef(null),g=oe(()=>{u.current||(u.current=!0,s(_=>_+1))}),h=oe((_,R)=>{d.set(_,R),g()}),y=oe(_=>{d.delete(_),g()}),b=oe(_=>{let R=new Map;return n.current.length=0,o&&(o.current.length=0),_.forEach(C=>{R.set(C.element,{...C.registration.metadata??{},index:C.index}),n.current[C.index]=C.element,o&&(o.current[C.index]=C.registration.label!==void 0?C.registration.label:C.registration.textRef?.current?.textContent??C.element.textContent)}),c.current=n.current.length,R});function x(_){if(m.current?.disconnect(),m.current=null,typeof MutationObserver!="function"||_.length<2)return;let R=new MutationObserver(N=>{if(!zQ(N))return;let P=null;for(let L of _)if(L.isConnected){if(P&&l4(P,L)>0){R.disconnect(),g();return}P=L}});m.current=R;let C=new Set;for(let N=1;N<_.length;N+=1){let P=jQ(_[N-1],_[N]);P&&C.add(P)}C.forEach(N=>R.observe(N,{childList:!0}))}let w=oe(()=>{let[_,R]=FQ(d),C=b(_),N=f.current,P=!N||N.length!==_.length||_.some((L,k)=>{let I=N[k];return L.index!==I.index||L.element!==I.element||L.registration.index!==I.registration.index||L.registration.metadata!==I.registration.metadata});x(R),f.current=_,u.current=!1,P&&(a.forEach(L=>L(C)),i(C))});K(()=>(!u.current&&f.current&&b(f.current),()=>{n.current=[],o&&(o.current=[])}),[n,o,b]),K(()=>{u.current&&w()}),K(()=>()=>{m.current?.disconnect(),u.current=!0},[]);let S=oe(_=>(a.add(_),()=>{a.delete(_)})),v=Ms.useMemo(()=>({register:h,unregister:y,subscribeMapChange:S,nextIndexRef:c}),[h,y,S,c]);return(0,a4.jsx)(B0.Provider,{value:v,children:t})}function BQ(){return new Map}function HQ(){return new Set}function FQ(e){let t=new Set,n=[],o=[];e.forEach((i,s)=>{if(!s.isConnected)return;let a=i.index,d={index:a??-1,element:s,registration:i};a===null?o.push(d):a>=0&&(t.add(a),n.push(d))});let r=0;return o.sort((i,s)=>l4(i.element,s.element)),o.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,n.push(i),r+=1}),t.size>0&&n.sort((i,s)=>i.index-s.index),[n,o.map(i=>i.element)]}function jQ(e,t){let n=e.parentElement;for(;n&&!n.contains(t);)n=n.parentElement;return n}function zQ(e){for(let t of e)for(let n=0;n<t.removedNodes.length;n+=1)if(t.removedNodes[n].isConnected)return!0;return!1}function l4(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Ms,a4,F0=p(()=>{"use strict";"use client";Ms=l(H(),1);Wn();dt();Fe();H0();a4=l(T(),1)});function uh(){let[,e]=ph.useState({});return ph.useCallback(()=>{e({})},[])}var ph,j0=p(()=>{"use strict";"use client";ph=l(H(),1)});function UQ(e,t="mui"){let n=fh.useRef(void 0),o=uh(),r=e??n.current;return fh.useEffect(()=>{n.current==null&&(c4+=1,n.current=`${t}-${c4}`,e==null&&o())},[e,t,o]),r}function Oa(e,t){if(d4!==void 0){let n=d4();return e??(t?`${t}-${n}`:n)}return UQ(e,t)}var fh,c4,d4,Eu=p(()=>{"use strict";"use client";fh=l(H(),1);E0();j0();c4=0;d4=ku.useId});function Mt(e){return Oa(e,"base-ui")}var Eo=p(()=>{"use strict";"use client";Eu()});function Re(e,t,n,o){let r=!1,i=!1,s=o??Qe;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:n,...s}}var Dt=p(()=>{"use strict";$t()});var xe={};Wt(xe,{cancelOpen:()=>xee,chipRemovePress:()=>QQ,clearPress:()=>JQ,closePress:()=>XQ,closeWatcher:()=>dee,decrementPress:()=>nee,disabled:()=>wee,drag:()=>mee,escapeKey:()=>cee,focusOut:()=>lee,imperativeAction:()=>_ee,incrementPress:()=>tee,initial:()=>See,inputBlur:()=>iee,inputChange:()=>oee,inputClear:()=>ree,inputPaste:()=>see,inputPress:()=>aee,itemPress:()=>KQ,keyboard:()=>uee,linkPress:()=>ZQ,listNavigation:()=>pee,missing:()=>vee,none:()=>WQ,outsidePress:()=>YQ,pointer:()=>fee,popupClose:()=>bee,scrub:()=>hee,siblingOpen:()=>yee,swipe:()=>kee,trackPress:()=>eee,triggerFocus:()=>qQ,triggerHover:()=>GQ,triggerPress:()=>$Q,wheel:()=>gee,windowResize:()=>Ree});var WQ,$Q,GQ,qQ,YQ,KQ,XQ,ZQ,JQ,QQ,eee,tee,nee,oee,ree,iee,see,aee,lee,cee,dee,pee,uee,fee,mee,gee,hee,bee,xee,yee,wee,vee,See,_ee,kee,Ree,p4=p(()=>{"use strict";WQ="none",$Q="trigger-press",GQ="trigger-hover",qQ="trigger-focus",YQ="outside-press",KQ="item-press",XQ="close-press",ZQ="link-press",JQ="clear-press",QQ="chip-remove-press",eee="track-press",tee="increment-press",nee="decrement-press",oee="input-change",ree="input-clear",iee="input-blur",see="input-paste",aee="input-press",lee="focus-out",cee="escape-key",dee="close-watcher",pee="list-navigation",uee="keyboard",fee="pointer",mee="drag",gee="wheel",hee="scrub",bee="popup-close",xee="cancel-open",yee="sibling-open",wee="disabled",vee="missing",See="initial",_ee="imperative-action",kee="swipe",Ree="window-resize"});var Vt=p(()=>{"use strict";p4()});function u4(e={}){let{guess:t,label:n,metadata:o,textRef:r,index:i}=e,{register:s,unregister:a,subscribeMapChange:d,nextIndexRef:c}=s4(),u=jl.useRef(-1),[f,m]=jl.useState(i==null&&t?()=>{if(u.current===-1){let b=c.current;c.current+=1,u.current=b}return u.current}:-1),g=i??f,h=jl.useRef(null),y=jl.useCallback(b=>{let x=h.current;x&&a(x),h.current=b,b&&s(b,{metadata:o??null,index:i??null,label:n,textRef:r})},[i,s,a,o,n,r]);return K(()=>{if(i==null)return d(b=>{let x=h.current?b.get(h.current)?.index:null;x!=null&&m(x)})},[i,d]),{ref:y,index:g}}var jl,f4=p(()=>{"use strict";"use client";jl=l(H(),1);Fe();H0()});var _he,khe,m4=p(()=>{"use strict";sn();_he=ze.startingStyle,khe=ze.endingStyle});var g4=p(()=>{"use strict"});var h4=p(()=>{"use strict"});function mh(){return typeof window<"u"}function an(e){return gh(e)?(e.nodeName||"").toLowerCase():"#document"}function tt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Di(e){var t;return(t=(gh(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function gh(e){return mh()?e instanceof Node||e instanceof tt(e).Node:!1}function je(e){return mh()?e instanceof Element||e instanceof tt(e).Element:!1}function Ke(e){return mh()?e instanceof HTMLElement||e instanceof tt(e).HTMLElement:!1}function Go(e){return!mh()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof tt(e).ShadowRoot}function Ul(e){let{overflow:t,overflowX:n,overflowY:o,display:r}=bn(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+n)&&r!=="inline"&&r!=="contents"}function b4(e){return/^(table|td|th)$/.test(an(e))}function Tu(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function hh(e){let t=je(e)?bn(e):e;return zl(t.transform)||zl(t.translate)||zl(t.scale)||zl(t.rotate)||zl(t.perspective)||!bh()&&(zl(t.backdropFilter)||zl(t.filter))||Pee.test(t.willChange||"")||Iee.test(t.contain||"")}function x4(e){let t=Li(e);for(;Ke(t)&&!Vi(t);){if(hh(t))return t;if(Tu(t))return null;t=Li(t)}return null}function bh(){return z0==null&&(z0=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),z0}function Vi(e){return/^(html|body|#document)$/.test(an(e))}function bn(e){return tt(e).getComputedStyle(e)}function Pu(e){return je(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Li(e){if(an(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Go(e)&&e.host||Di(e);return Go(t)?t.host:t}function y4(e){let t=Li(e);return Vi(t)?(e.ownerDocument||e).body:Ke(t)&&Ul(t)?t:y4(t)}function La(e,t,n){var o;t===void 0&&(t=[]),n===void 0&&(n=!0);let r=y4(e),i=r===((o=e.ownerDocument)==null?void 0:o.body),s=tt(r);if(i){let a=xh(s);return t.concat(s,s.visualViewport||[],Ul(r)?r:[],a&&n?La(a):[])}else return t.concat(r,La(r,[],n))}function xh(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var Pee,Iee,zl,z0,At=p(()=>{"use strict";Pee=/transform|translate|scale|rotate|perspective|filter/,Iee=/paint|layout|strict|content/,zl=e=>!!e&&e!=="none"});function w4(e=!1){let t=yh.useContext(U0);if(t===void 0&&!e)throw new Error(ot(16));return t}var yh,U0,W0=p(()=>{"use strict";"use client";gn();yh=l(H(),1),U0=yh.createContext(void 0)});function S4(e){let{focusableWhenDisabled:t,disabled:n,composite:o=!1,tabIndex:r=0,isNativeButton:i}=e,s=o&&t!==!1,a=o&&t===!1;return{props:v4.useMemo(()=>{let c={onKeyDown(u){n&&t&&u.key!=="Tab"&&u.preventDefault()}};return o||(c.tabIndex=r,!i&&n&&(c.tabIndex=t?r:-1)),(i&&(t||s)||!i&&n)&&(c["aria-disabled"]=n),i&&(!t||a)&&(c.disabled=n),c},[o,n,t,s,a,i,r])}}var v4,_4=p(()=>{"use strict";"use client";v4=l(H(),1)});function Le(e){return e?.ownerDocument||document}var xn=p(()=>{"use strict";At()});function dd(e,t,{detail:n=0,pointerType:o=""}={}){e.dispatchEvent(new(tt(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:o,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var $0=p(()=>{"use strict";xn()});function qo(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:o=0,native:r=!0,composite:i}=e,s=pd.useRef(null),a=w4(!0),d=i??a!==void 0,{props:c}=S4({focusableWhenDisabled:n,disabled:t,composite:d,tabIndex:o,isNativeButton:r}),u=pd.useCallback(()=>{let g=s.current;G0(g)&&d&&t&&c.disabled===void 0&&g.disabled&&(g.disabled=!1)},[t,c.disabled,d]);K(u,[u]);let f=pd.useCallback((g={})=>{let{onClick:h,onMouseDown:y,onKeyUp:b,onKeyDown:x,onPointerDown:w,...S}=g;return kt({onClick(v){if(t){v.preventDefault();return}h?.(v)},onMouseDown(v){t||y?.(v)},onKeyDown(v){if(t||(_u(v),x?.(v),v.baseUIHandlerPrevented))return;let _=v.target===v.currentTarget,R=v.currentTarget,C=G0(R),N=!r&&Nee(R),P=_&&(r?C:!N),L=v.key==="Enter",k=v.key===" ",I=R.getAttribute("role"),A=I?.startsWith("menuitem")||I==="option"||I==="gridcell";if(_&&d&&k){if(v.defaultPrevented&&A)return;v.preventDefault(),(!r||C)&&(v.preventBaseUIHandler(),dd(R,v));return}if(!P||r||!k&&!L){_&&N&&k&&v.preventDefault();return}v.defaultPrevented||(v.preventDefault(),L&&(v.preventBaseUIHandler(),dd(R,v)))},onKeyUp(v){if(!t){if(_u(v),b?.(v),v.target===v.currentTarget&&r&&d&&G0(v.currentTarget)&&v.key===" "){v.preventDefault();return}v.baseUIHandlerPrevented||v.target===v.currentTarget&&!r&&!d&&!v.defaultPrevented&&v.key===" "&&(v.preventBaseUIHandler(),dd(v.currentTarget,v))}},onPointerDown(v){if(t){v.preventDefault();return}w?.(v)}},r?{type:"button"}:{role:"button"},c,S)},[t,c,d,r]),m=oe(g=>{s.current=g,u()});return{getButtonProps:f,buttonRef:m}}function G0(e){return Ke(e)&&e.tagName==="BUTTON"}function Nee(e){return Ke(e)&&e.tagName==="A"&&!!e.href}var pd,wh=p(()=>{"use strict";"use client";pd=l(H(),1);At();dt();Fe();Na();W0();_4();$0()});var Iu=p(()=>{"use strict";wh()});function Ve(e,t,n,o){return e.addEventListener(t,n,o),()=>{e.removeEventListener(t,n,o)}}var Bi=p(()=>{"use strict"});function vt(e){let t=ft(Mee,e).current;return t.next=e,K(t.effect),t}function Mee(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Da=p(()=>{"use strict";"use client";Fe();Wn()});var k4=p(()=>{"use strict"});var R4=p(()=>{"use strict"});var C4=p(()=>{"use strict"});var E4=p(()=>{"use strict"});var T4=p(()=>{"use strict"});var Yhe,Khe,P4=p(()=>{"use strict";sn();Yhe=ze.startingStyle,Khe=ze.endingStyle});var I4=p(()=>{"use strict";R4();C4();h4();E4();T4();k4();P4()});function Hee(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var Fee,jee,N4,Wl,$l,vh=p(()=>{"use strict";({userAgent:Fee,platform:jee,maxTouchPoints:N4}=Hee()),Wl=Fee.toLowerCase(),$l=jee.toLowerCase()});var K0={};Wt(K0,{android:()=>A4,apple:()=>Y0,ios:()=>q0,linux:()=>Uee,mac:()=>O4,windows:()=>zee});var q0,M4,A4,O4,zee,Uee,Y0,X0=p(()=>{"use strict";vh();q0=/^i(os$|p)/.test($l)||$l==="macintel"&&N4>1,M4="android",A4=$l===M4||Wl.includes(M4),O4=!q0&&$l.startsWith("mac"),zee=$l.startsWith("win"),Uee=!A4&&/^(linux|chrome os)/.test($l),Y0=O4||q0});var J0={};Wt(J0,{blink:()=>$ee,gecko:()=>Wee,webkit:()=>Z0});var Z0,Wee,$ee,L4=p(()=>{"use strict";vh();Z0=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Wee=!Z0&&Wl.includes("firefox"),$ee=!Z0&&Wl.includes("chrom")});var Q0={};Wt(Q0,{voiceOver:()=>Gee});var Gee,D4=p(()=>{"use strict";X0();Gee=Y0});var eS={};Wt(eS,{jsdom:()=>qee});var qee,V4=p(()=>{"use strict";vh();qee=/jsdom|happydom/.test(Wl)});var tS={};Wt(tS,{iOS:()=>Yee});var Yee,B4=p(()=>{"use strict";Yee="@supports (-webkit-touch-callout: none)"});var St={};Wt(St,{engine:()=>J0,env:()=>eS,mediaQuery:()=>tS,os:()=>K0,screenReader:()=>Q0});var H4=p(()=>{"use strict";X0();L4();D4();V4();B4()});var Rr=p(()=>{"use strict";H4()});function Sh(e,t){return Ul(e)?e:t}function U4(e,t,n){return/hidden|clip/.test(e.getComputedStyle(Sh(t,n)).overflowY)}function Kee(e){if(typeof document>"u")return!1;let t=Le(e);return tt(t).innerWidth-t.documentElement.clientWidth>0}function Xee(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let n=Le(e),o=n.documentElement,r=n.body,i=Sh(o,r),s=i.style.overflowY,a=o.style.scrollbarGutter;o.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let c=i.offsetWidth;return i.style.overflowY=s,o.style.scrollbarGutter=a,d===c}function Zee(e){let t=Le(e),n=t.documentElement,o=t.body,r=Sh(n,o),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function Jee(e){let t=Le(e),n=t.documentElement,o=t.body,r=tt(n),i=0,s=0,a=!1,d=kr.create();if(St.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function c(){let g=r.getComputedStyle(n),h=r.getComputedStyle(o),x=(g.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=n.scrollTop,s=n.scrollLeft,F4={scrollbarGutter:n.style.scrollbarGutter,overflowY:n.style.overflowY,overflowX:n.style.overflowX},z4=n.style.scrollBehavior,j4={position:o.style.position,height:o.style.height,width:o.style.width,boxSizing:o.style.boxSizing,overflowY:o.style.overflowY,overflowX:o.style.overflowX,scrollBehavior:o.style.scrollBehavior};let w=n.scrollHeight>n.clientHeight,S=n.scrollWidth>n.clientWidth,v=g.overflowY==="scroll"||h.overflowY==="scroll",_=g.overflowX==="scroll"||h.overflowX==="scroll",R=Math.max(0,r.innerWidth-o.clientWidth),C=Math.max(0,r.innerHeight-o.clientHeight),N=parseFloat(h.marginTop)+parseFloat(h.marginBottom),P=parseFloat(h.marginLeft)+parseFloat(h.marginRight),L=Sh(n,o);if(a=Xee(e),a){n.style.scrollbarGutter=x,L.style.overflowY="hidden",L.style.overflowX="hidden";return}Object.assign(n.style,{scrollbarGutter:x,overflowY:"hidden",overflowX:"hidden"}),(w||v)&&(n.style.overflowY="scroll"),(S||_)&&(n.style.overflowX="scroll"),Object.assign(o.style,{position:"relative",height:N||C?`calc(100dvh - ${N+C}px)`:"100dvh",width:P||R?`calc(100vw - ${P+R}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),o.scrollTop=i,o.scrollLeft=s,n.setAttribute("data-base-ui-scroll-locked",""),n.style.scrollBehavior="unset"}function u(){Object.assign(n.style,F4),Object.assign(o.style,j4),a||(n.scrollTop=i,n.scrollLeft=s,n.removeAttribute("data-base-ui-scroll-locked"),n.style.scrollBehavior=z4)}function f(){u(),d.request(c)}c();let m=Ve(r,"resize",f);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&m()}}function _h(e=!0,t=null){K(()=>{if(e)return Qee.acquire(t)},[e,t])}var F4,j4,z4,nS,Qee,oS=p(()=>{"use strict";"use client";At();Bi();Rr();xn();Fe();$n();Mi();F4={},j4={},z4="";nS=class{lockCount=0;restore=null;timeoutLock=lo.create();timeoutUnlock=lo.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let n=Le(t),o=n.documentElement,r=n.body,i=tt(o);if(U4(i,o,r)){let a=new i.MutationObserver(()=>{U4(i,o,r)||(a.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};a.observe(o,d),a.observe(r,d),this.restore=()=>a.disconnect();return}let s=St.os.ios||!Kee(t);this.restore=s?Zee(t):Jee(t)}},Qee=new nS});function To(e){e.preventDefault(),e.stopPropagation()}function W4(e){return"nativeEvent"in e}function Hi(e){return e.pointerType===""&&e.isTrusted?!0:St.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function ud(e){return St.env.jsdom?!1:!St.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(St.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Yo(e,t){let n=["mouse","pen"];return t||n.push("",void 0),n.includes(e)}function $4(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Cr=p(()=>{"use strict";Rr()});function yn(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function _e(e,t){if(!e||!t)return!1;let n=t.getRootNode?.();if(e.contains(t))return!0;if(n&&Go(n)){let o=t;for(;o;){if(e===o)return!0;o=o.parentNode||o.host}}return!1}function oi(e,t){let n=e;for(;n;){if(je(n)&&n.matches(t))return n;n=n.assignedSlot??n.parentNode??(Go(n)?n.host:null)}return null}function mt(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var G4=p(()=>{"use strict";At()});var Nu,rS,Mu,Au,iS,kh,Rh=p(()=>{"use strict";Nu="data-base-ui-focusable",rS="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Mu="ArrowLeft",Au="ArrowRight",iS="ArrowUp",kh="ArrowDown"});var j={};Wt(j,{align:()=>ote,anchorHidden:()=>lS,closed:()=>aS,endingStyle:()=>tte,open:()=>sS,side:()=>nte,startingStyle:()=>ete});var sS,aS,ete,tte,lS,nte,ote,q4=p(()=>{"use strict";ih();sS="data-open",aS="data-closed",ete=Bl,tte=Ru,lS="data-anchor-hidden",nte="data-side",ote="data-align"});var We={};Wt(We,{popupOpen:()=>Ch,pressed:()=>cS});var Ch,cS,Y4=p(()=>{"use strict";Ch="data-popup-open",cS="data-pressed"});var rte,ite,ste,ate,lte,fd,K4,ri,md,Ce=p(()=>{"use strict";sn();q4();Y4();rte={[Ch]:""},ite={[Ch]:"",[cS]:""},ste={[sS]:""},ate={[aS]:""},lte={[lS]:""},fd={open(e){return e?rte:null}},K4={open(e){return e?ite:null}},ri={open(e){return e?ste:ate},anchorHidden(e){return e?lte:null}},md={...ri,...Co}});var ybe,Ou,Eh=p(()=>{"use strict";Ce();ybe=We.popupOpen,Ou="data-trigger-disabled"});function Va(e,t){if(!je(e))return!1;let n=e;if(t.hasElement(n))return!n.hasAttribute(Ou);for(let[,o]of t.entries())if(_e(o,n))return!o.hasAttribute(Ou);return!1}function Th(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function X4(e){return e.matches("html,body")}function As(e){return Ke(e)&&e.matches(rS)}function pS(e){return oi(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${rS}`)!=null}function Lu(e){return e?e.getAttribute("role")==="combobox"&&As(e):!1}function Z4(e){if(!e||St.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Gl(e){return e?e.hasAttribute(Nu)?e:e.querySelector(`[${Nu}]`)||e:null}var co=p(()=>{"use strict";At();Rr();G4();Rh();Eh()});function cte(e,t){return t!=null&&!Yo(t)?0:typeof e=="function"?e():e}function ii(e,t,n){let o=cte(e,n);return typeof o=="number"?o:o?.[t]}function uS(e){return typeof e=="function"?e():e}function Ph(e,t){return t||e==="click"||e==="mousedown"}function J4(e){return e?.includes("mouse")&&e!=="mousedown"}var Du=p(()=>{"use strict";Cr();co()});function dte(e,t){e.current=t.current}function fS(e){let{children:t,delay:n,timeoutMs:o=0}=e,r=po.useRef(n),i=po.useRef(n),s=po.useRef(null),a=po.useRef(null),d=Rt();return K(()=>{if(i.current=n,!s.current){r.current=n;return}r.current={open:ii(r.current,"open"),close:ii(n,"close")}},[n,s,r,i]),(0,Q4.jsx)(eN.Provider,{value:po.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:o,currentContextRef:a,timeout:d}),[o,d]),children:t})}function mS(e,t={open:!1}){let{open:n}=t,o=e.useState("floatingId"),r=po.useContext(eN),{currentIdRef:i,delayRef:s,timeoutMs:a,initialDelayRef:d,currentContextRef:c,hasProvider:u,timeout:f}=r,[m,g]=po.useState(!1),h=po.useRef(n);return K(()=>{h.current=n},[n]),K(()=>{function y(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,s.current=d.current,f.clear()}if(i.current&&!n&&i.current===o){if(g(!1),a){let b=o;return f.start(a,()=>{e.select("open")||i.current&&i.current!==b||y()}),()=>{(h.current||i.current!==b)&&f.clear()}}y()}},[n,o,i,s,a,d,c,f,e]),K(()=>{if(!n)return;let y=c.current,b=i.current;f.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:g},i.current=o,s.current={open:0,close:ii(d.current,"close")},b!==null&&b!==o?(g(!0),y?.setIsInstantPhase(!0),y?.onOpenChange(!1,Re(xe.none))):(g(!1),y?.setIsInstantPhase(!1))},[n,o,e,i,s,d,c,f]),K(()=>()=>{if(i.current===o){if(c.current=null,!h.current)return;i.current=null,dte(s,d),f.clear()}},[c,i,s,o,d,f]),po.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:m}),[i,u,s,m])}var po,Q4,eN,tN=p(()=>{"use strict";"use client";po=l(H(),1);$n();Fe();Du();Dt();Vt();Q4=l(T(),1),eN=po.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new lo,currentIdRef:{current:null},currentContextRef:{current:null}})});function qn(...e){return()=>{for(let t=0;t<e.length;t+=1){let n=e[t];n&&n()}}}var ql=p(()=>{"use strict"});var nN,gd,Ih,Nh=p(()=>{"use strict";nN={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},gd={...nN,position:"fixed",margin:0,top:0,left:0},Ih={...nN,position:"absolute"}});var Mh,oN,hd,gS=p(()=>{"use strict";"use client";Mh=l(H(),1);Fe();Rr();Nh();oN=l(T(),1),hd=Mh.forwardRef(function(t,n){let[o,r]=Mh.useState();return K(()=>{St.screenReader.voiceOver&&St.engine.webkit&&r("button")},[]),(0,oN.jsx)("span",{...t,ref:n,style:gd,"aria-hidden":o?void 0:!0,...{tabIndex:0,role:o},"data-base-ui-focus-guard":""})})});function Oh(e,t,n){return si(e,Ba(t,n))}function ji(e,t){return typeof e=="function"?e(t):e}function Dn(e){return e.split("-")[0]}function Ko(e){return e.split("-")[1]}function Lh(e){return e==="x"?"y":"x"}function Hu(e){return e==="y"?"height":"width"}function Po(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Fu(e){return Lh(Po(e))}function sN(e,t,n){n===void 0&&(n=!1);let o=Ko(e),r=Fu(e),i=Hu(r),s=r==="x"?o===(n?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Vu(s)),[s,Vu(s)]}function aN(e){let t=Vu(e);return[Ah(e),t,Ah(t)]}function Ah(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function mte(e,t,n){switch(e){case"top":case"bottom":return n?t?iN:rN:t?rN:iN;case"left":case"right":return t?ute:fte;default:return[]}}function lN(e,t,n,o){let r=Ko(e),i=mte(Dn(e),n==="start",o);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(Ah)))),i}function Vu(e){let t=Dn(e);return pte[t]+e.slice(t.length)}function gte(e){var t,n,o,r;return{top:(t=e.top)!=null?t:0,right:(n=e.right)!=null?n:0,bottom:(o=e.bottom)!=null?o:0,left:(r=e.left)!=null?r:0}}function Dh(e){return typeof e!="number"?gte(e):{top:e,right:e,bottom:e,left:e}}function Os(e){let{x:t,y:n,width:o,height:r}=e;return{width:o,height:r,top:n,left:t,right:t+o,bottom:n+r,x:t,y:n}}var Ba,si,Ha,Bu,Fi,pte,rN,iN,ute,fte,Ls=p(()=>{"use strict";Ba=Math.min,si=Math.max,Ha=Math.round,Bu=Math.floor,Fi=e=>({x:e,y:e}),pte={left:"right",right:"left",bottom:"top",top:"bottom"};rN=["left","right"],iN=["right","left"],ute=["top","bottom"],fte=["bottom","top"]});function Ds(e,t){return t<0||t>=e.length}function Yl(e,t){return Fa(e.current,{disabledIndices:t})}function bd(e,t){return Fa(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function cN(e,t,n){let{decrement:o,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:a,maxIndex:d}=n,c=()=>Fa(e,{startingIndex:t,decrement:o,disabledIndices:s}),u,f=!1;if(!r)u=o?Math.max(a,c()):Math.min(d,c());else if(o?t<=a:t>=d){let m=o?-1:e.length;i&&t!==m?u=-1:(u=o?d:a,f=!0)}else u=c();return{index:Ds(e,u)?-1:u,wrapped:f}}function Fa(e,{startingIndex:t=-1,decrement:n=!1,disabledIndices:o,amount:r=1}={}){let i=t;do i+=n?-r:r;while(i>=0&&i<=e.length-1&&Vs(e,i,o));return i}function Vs(e,t,n){if(typeof n=="function"?n(t):n?.includes(t)??!1)return!0;let r=e[t];return r?!Kl(r)||r.matches(":disabled")?!0:!n&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function hte(e){return e.visibility==="hidden"||e.visibility==="collapse"}function Kl(e,t=e?bn(e):null){return!e||!e.isConnected||!t||hte(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var xd=p(()=>{"use strict";At()});function xte(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let n=e.getRootNode();return Go(n)?n.host:null}function bS(e){for(let t of Array.from(e.children))if(an(t)==="summary")return t;return null}function yte(e,t){let n=bS(t);return!!n&&(e===n||_e(n,e))}function dN(e){let t=e?an(e):"";return e!=null&&e.matches(bte)&&(t!=="summary"||e.parentElement!=null&&an(e.parentElement)==="details"&&bS(e.parentElement)===e)&&(t!=="details"||bS(e)==null)&&(t!=="input"||e.type!=="hidden")}function pN(e){if(!dN(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=xte(t)){let n=t!==e,o=an(t)==="slot";if(t.hasAttribute("inert")||n&&an(t)==="details"&&!t.open&&!yte(e,t)||t.hasAttribute("hidden")||!o&&!wte(t,n))return!1}return!0}function wte(e,t){let n=bn(e);return t?n.display!=="none":Kl(e,n)}function uN(e){let t=e.tabIndex;if(t<0){let n=an(e);if(n==="details"||n==="audio"||n==="video"||Ke(e)&&e.isContentEditable)return 0}return t}function hS(e){if(an(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function vte(e,t){let n=hS(e);if(!n)return!0;let o=t.find(r=>{let i=hS(r);return i?.name===n.name&&i.form===n.form&&i.checked});return o?o===n:t.find(r=>{let i=hS(r);return i?.name===n.name&&i.form===n.form})===n}function fN(e){if(Ke(e)&&an(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return Ke(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function mN(e,t){fN(e).forEach(n=>{dN(n)&&t.push(n),mN(n,t)})}function gN(e,t,n){fN(e).forEach(o=>{Ke(o)&&o.matches(t)&&n.push(o),gN(o,t,n)})}function Vh(e){return pN(e)&&uN(e)>=0}function xS(e){let t=[];return mN(e,t),t.filter(pN)}function ju(e){let t=xS(e);return t.filter(n=>uN(n)>=0&&vte(n,t))}function hN(e,t){let n=ju(e),o=n.length;if(o===0)return;let r=yn(Le(e)),i=n.indexOf(r),s=i===-1?t===1?0:o-1:i+t;return n[s]}function Bh(e){return hN(Le(e).body,1)||e}function Hh(e){return hN(Le(e).body,-1)||e}function Xl(e,t){let n=t||e.currentTarget,o=e.relatedTarget;return!o||!_e(n,o)}function bN(e){ju(e).forEach(n=>{n.dataset.tabindex=n.getAttribute("tabindex")||"",n.setAttribute("tabindex","-1")})}function yS(e){let t=[];gN(e,"[data-tabindex]",t),t.forEach(n=>{let o=n.dataset.tabindex;delete n.dataset.tabindex,o?n.setAttribute("tabindex",o):n.removeAttribute("tabindex")})}var bte,Fh=p(()=>{"use strict";At();xn();co();xd();bte='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function Er(e,t,n=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!n||r.context?.open?[r]:[],...Er(e,r.id,n)])}function wS(e,t){let n=[],o=e.find(r=>r.id===t)?.parentId;for(;o;){let r=e.find(i=>i.id===o);o=r?.parentId,r&&(n=n.concat(r))}return n}var yd=p(()=>{"use strict"});function zi(e){return`data-base-ui-${e}`}var zu=p(()=>{"use strict"});function wd(e,t={}){let{preventScroll:n=!1,sync:o=!1,shouldFocus:r}=t;cancelAnimationFrame(jh);function i(){r&&!r()||e?.focus({preventScroll:n})}if(o)return i(),Je;let s=requestAnimationFrame(i);return jh=s,()=>{jh===s&&(cancelAnimationFrame(s),jh=0)}}var jh,vS=p(()=>{"use strict";$t();jh=0});function SN(e){return e?Go(e)?e.host:SN(e.parentNode):null}function Ste(e,t,n,{mark:o=!0}){let r=yN(t,e),i=o?vN(t,wN(r),new Set(r)):[],s=[],a=[];if(n){let d=yN(t,Array.from(t.querySelectorAll("[aria-live]"))),c=r.concat(d);vN(t,wN(c),new Set(c)).forEach(f=>{let m=f.getAttribute("aria-hidden"),g=m!==null&&m!=="false",h=(Uu.get(f)||0)+1;Uu.set(f,h),s.push(f),h===1&&g&&zh.add(f),g||f.setAttribute("aria-hidden","true")})}return o&&i.forEach(d=>{let c=(Wu.get(d)||0)+1;Wu.set(d,c),a.push(d),c===1&&d.setAttribute(xN,"")}),SS+=1,()=>{s.forEach(d=>{let c=(Uu.get(d)||0)-1;Uu.set(d,c),c||(zh.has(d)||d.removeAttribute("aria-hidden"),zh.delete(d))}),o&&a.forEach(d=>{let c=(Wu.get(d)||0)-1;Wu.set(d,c),c||d.removeAttribute(xN)}),SS-=1,SS||(Uu=new WeakMap,zh=new WeakSet,Wu=new WeakMap)}}function _S(e,t={}){let{ariaHidden:n=!1,mark:o=!0}=t,r=Le(e[0]).body;return Ste(e,r,n,{mark:o})}var xN,Uu,zh,Wu,SS,yN,wN,vN,_N=p(()=>{"use strict";At();xn();xN="data-base-ui-inert",Uu=new WeakMap,zh=new WeakSet,Wu=new WeakMap,SS=0;yN=(e,t)=>t.map(n=>{if(e.contains(n))return n;let o=SN(n);return e.contains(o)?o:null}).filter(n=>n!=null),wN=e=>{let t=new Set;return e.forEach(n=>{let o=n;for(;o&&!t.has(o);)t.add(o),o=o.parentNode}),t},vN=(e,t,n)=>{let o=[],r=i=>{!i||n.has(i)||Array.from(i.children).forEach(s=>{an(s)!=="script"&&(t.has(s)?r(s):o.push(s))})};return r(e),o}});var kN,Uh,_te,kte,txe,nxe,RN,CN,EN,Zl=p(()=>{"use strict";kN={style:{transition:"none"}},Uh="data-base-ui-click-trigger",_te="data-base-ui-swipe-ignore",kte="data-swipe-ignore",txe=`[${_te}]`,nxe=`[${kte}]`,RN={fallbackAxisSide:"none"},CN={fallbackAxisSide:"end"},EN={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Wh(e={}){let{ref:t,container:n,componentProps:o=Qe,elementProps:r}=e,i=Oa(),a=RS()?.portalNode,[d,c]=Bt.useState(null),[u,f]=Bt.useState(null),m=oe(b=>{b!==null&&f(b)}),g=Bt.useRef(null);K(()=>{if(n===null){g.current&&(g.current=null,f(null),c(null));return}let b=(n&&(gh(n)?n:n.current))??a??document.body;if(b==null){g.current&&(g.current=null,f(null),c(null));return}g.current!==b&&(g.current=b,f(null),c(b))},[n,a]);let h=ve("div",o,{ref:[t,m],props:[{id:i,[Rte]:""},r]}),y=d&&h?kS.createPortal(h,d):null;return{node:u,nodeId:Bt.isValidElement(h)?h.props.id:void 0,subtree:y}}var Bt,kS,Jl,TN,RS,Rte,$u,$h=p(()=>{"use strict";"use client";Bt=l(H(),1),kS=l(vr(),1);At();Bi();ql();Eu();Fe();dt();$t();gS();Fh();Dt();Vt();zu();Ye();Zl();Jl=l(T(),1),TN=Bt.createContext(null),RS=()=>Bt.useContext(TN),Rte=zi("portal");$u=Bt.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,container:a,portalOwnerRole:d,...c}=t,{node:u,nodeId:f,subtree:m}=Wh({container:a,ref:n,componentProps:t,elementProps:c}),g=Bt.useRef(null),h=Bt.useRef(null),y=Bt.useRef(null),b=Bt.useRef(null),[x,w]=Bt.useState(null),S=Bt.useRef(!1),v=x?.modal,_=x?.open,R=!!x&&!x.modal&&x.open&&!!u;Bt.useEffect(()=>{if(!u||v)return;function N(P){u&&P.relatedTarget&&Xl(P)&&(P.type==="focusin"?S.current&&(yS(u),S.current=!1):(bN(u),S.current=!0))}return qn(Ve(u,"focusin",N,!0),Ve(u,"focusout",N,!0))},[u,v]),K(()=>{!u||_!==!0||!S.current||(yS(u),S.current=!1)},[_,u]);let C=Bt.useMemo(()=>({beforeOutsideRef:g,afterOutsideRef:h,beforeInsideRef:y,afterInsideRef:b,portalNode:u,setFocusManagerState:w}),[u]);return(0,Jl.jsxs)(Bt.Fragment,{children:[m,(0,Jl.jsxs)(TN.Provider,{value:C,children:[R&&u&&(0,Jl.jsx)(hd,{"data-type":"outside",ref:g,onFocus:N=>{if(Xl(N,u))y.current?.focus();else{let P=x?x.domReference:null;Hh(P)?.focus()}}}),R&&u&&(0,Jl.jsx)("span",{role:d,"aria-owns":f,style:EN}),u&&kS.createPortal(s,u),R&&u&&(0,Jl.jsx)(hd,{"data-type":"outside",ref:h,onFocus:N=>{if(Xl(N,u))b.current?.focus();else{let P=x?x.domReference:null;Bh(P)?.focus(),x?.closeOnFocusOut&&x?.onOpenChange(!1,Re(xe.focusOut,N.nativeEvent))}}})]})]})})});function PN(){let e=new Map;return{emit(t,n){e.get(t)?.forEach(o=>o(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){e.get(t)?.delete(n)}}}var IN=p(()=>{"use strict"});var Ql,Cte,Ete,Tte,ja,Tr,Bs=p(()=>{"use strict";"use client";Ql=l(H(),1),Cte=l(T(),1),Ete=Ql.createContext(null),Tte=Ql.createContext(null),ja=()=>Ql.useContext(Ete)?.id||null,Tr=e=>{let t=Ql.useContext(Tte);return e??t}});function Pte(e,t){let n=tt(mt(e));return e instanceof n.KeyboardEvent?"keyboard":e instanceof n.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Hi(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof n.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function CS(){za=za.filter(e=>e.deref()?.isConnected)}function MN(e){CS(),e&&an(e)!=="body"&&(za.push(new WeakRef(e)),za.length>NN&&(za=za.slice(-NN)))}function AN(){return CS(),za[za.length-1]?.deref()}function Ite(e){return e?Vh(e)?e:ju(e)[0]||e:null}function ON(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let n=xS(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Vh(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),o=e.getAttribute("tabindex");n.length===0?o!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(o!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function qu(e){let{context:t,children:n,disabled:o=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:a=!1,modal:d=!0,closeOnFocusOut:c=!0,openInteractionType:u="",nextFocusableElement:f,previousFocusableElement:m,beforeContentFocusGuardRef:g,externalTree:h,getInsideElements:y}=e,b=t.useState("open"),x=t.useState("domReferenceElement"),w=t.useState("floatingElement"),{events:S,dataRef:v}=t.context,_=oe(()=>v.current.floatingContext?.nodeId),R=r===!1,C=Lu(x)&&R,N=vt(r),P=vt(i),L=vt(s),k=vt(u),I=vt(b),A=Tr(h),M=RS(),E=Vn.useRef(!1),O=Vn.useRef(!1),F=Vn.useRef(!1),V=Vn.useRef(null),B=Vn.useRef(""),D=Vn.useRef(""),U=Vn.useRef(null),$=Vn.useRef(null),q=ko(U,g,M?.beforeInsideRef),z=ko($,M?.afterInsideRef),W=Rt(),X=Rt(),Q=ao(),he=M!=null,te=Gl(w),ye=oe((ie=te)=>ie?ju(ie):[]),ke=oe(()=>y?.().filter(ie=>ie!=null)??[]);Vn.useEffect(()=>{if(o||!d)return;function ie(de){de.key==="Tab"&&_e(te,yn(Le(te)))&&ye().length===0&&!C&&To(de)}let ue=Le(te);return Ve(ue,"keydown",ie)},[o,te,d,C,ye]),Vn.useEffect(()=>{if(o||!b)return;let ie=Le(te);function ue(){F.current=!1}function de(me){let Z=mt(me),we=ke(),J=_e(w,Z)||_e(x,Z)||_e(M?.portalNode,Z)||we.some(pe=>pe===Z||_e(pe,Z));F.current=!J,D.current=me.pointerType||"keyboard",oi(Z,`[${Uh}]`)&&(O.current=!0,X.start(0,()=>{O.current=!1}))}function Y(){D.current="keyboard"}return qn(Ve(ie,"pointerdown",de,!0),Ve(ie,"pointerup",ue,!0),Ve(ie,"pointercancel",ue,!0),Ve(ie,"keydown",Y,!0),ue)},[o,w,x,te,b,M,X,ke]),Vn.useEffect(()=>{if(o||!c)return;let ie=Le(te);function ue(){O.current=!0,X.start(0,()=>{O.current=!1})}function de(we){let J=mt(we);Vh(J)&&(V.current=J)}function Y(we){let J=we.relatedTarget,pe=we.currentTarget,Ae=mt(we);d&&J==null&&Ae!=null&&_e(w,Ae)&&MN(Ae),queueMicrotask(()=>{let Ue=_(),G=t.context.triggerElements,re=ke(),se=J?.hasAttribute(zi("focus-guard"))&&[U.current,$.current,M?.beforeInsideRef.current,M?.afterInsideRef.current,M?.beforeOutsideRef.current,M?.afterOutsideRef.current,ni(m),ni(f)].includes(J),ne=!(_e(x,J)||_e(w,J)||_e(J,w)||_e(M?.portalNode,J)||re.some(ge=>ge===J||_e(ge,J))||G.hasMatchingElement(ge=>_e(ge,J))||se||A&&(Er(A.nodesRef.current,Ue).find(ge=>_e(ge.context?.elements.floating,J)||_e(ge.context?.elements.domReference,J))||wS(A.nodesRef.current,Ue).find(ge=>[ge.context?.elements.floating,Gl(ge.context?.elements.floating)].includes(J)||ge.context?.elements.domReference===J)));if(pe===x&&te&&ON(te),a&&pe!==x&&!Kl(Ae)&&yn(ie)===ie.body){if(Ke(te)&&(te.focus(),a==="popup")){Q.request(()=>{te.focus()});return}let ge=ye(),Ze=V.current,ut=(Ze&&ge.includes(Ze)?Ze:null)||ge[ge.length-1]||te;Ke(ut)&&ut.focus()}if(v.current.insideReactTree){v.current.insideReactTree=!1;return}(C||!d)&&J&&ne&&!O.current&&(C||J!==AN())&&(E.current=!0,t.setOpen(!1,Re(xe.focusOut,we)))})}function me(){F.current||(v.current.insideReactTree=!0,W.start(0,()=>{v.current.insideReactTree=!1}))}let Z=Ke(x)?x:null;if(!(!w&&!Z))return qn(Z&&Ve(Z,"focusout",Y),Z&&Ve(Z,"pointerdown",ue),w&&Ve(w,"focusin",de),w&&Ve(w,"focusout",Y),w&&M&&Ve(w,"focusout",me,!0))},[o,x,w,te,d,A,M,t,c,a,ye,C,_,v,W,X,Q,f,m,ke]),Vn.useEffect(()=>{if(o||!w||!b)return;let ie=Array.from(M?.portalNode?.querySelectorAll(`[${zi("portal")}]`)||[]),de=(A?wS(A.nodesRef.current,_()):[]).find(pe=>Lu(pe.context?.elements.domReference||null))?.context?.elements.domReference,me=[...[w,...ie,U.current,$.current,M?.beforeOutsideRef.current,M?.afterOutsideRef.current,...ke()],de,ni(m),ni(f),C?x:null].filter(pe=>pe!=null),Z=_S(me,{ariaHidden:d||C,mark:!1}),we=[w,...ie].filter(pe=>pe!=null),J=_S(we);return()=>{J(),Z()}},[b,o,x,w,d,M,C,A,_,f,m,ke]),K(()=>{if(!b||o||!Ke(te))return;B.current="",D.current="";let ie=Le(te),ue=yn(ie);queueMicrotask(()=>{let de=N.current,Y=typeof de=="function"?de(k.current||""):de;if(Y===void 0||Y===!1||_e(te,ue))return;let Z=null,we=()=>(Z==null&&(Z=ye(te)),Z[0]||te),J;Y===!0||Y===null?J=we():J=ni(Y),J=J||we();let pe=_e(te,yn(ie)),Ae=v.current.openEvent,Ue=Ae?.type==="mousedown"&&Hi(Ae);wd(J,{sync:Ue,preventScroll:J===te,shouldFocus(){if(!I.current)return!1;if(pe)return!0;let G=yn(ie);return!(G!==J&&_e(te,G))}})})},[o,b,te,ye,N,k,I,v]);let le=Vn.useRef(null);K(()=>{if(o||!te){le.current=null;return}le.current&&(le.current.cancelled=!0,le.current=null);let ie=Le(te),ue=yn(ie),de=k.current==null;MN(ue);function Y(Z){if(Z.open||(B.current=Pte(Z.nativeEvent,D.current)),(Z.reason===xe.focusOut&&Z.triggerElement?.hasAttribute(zi("focus-guard"))||Z.reason===xe.triggerHover&&Z.nativeEvent.type==="mouseleave")&&(E.current=!0),Z.reason===xe.outsidePress)if(Z.nested)E.current=!1;else if(Hi(Z.nativeEvent)||ud(Z.nativeEvent))E.current=!1;else{let we=!1;Le(te).createElement("div").focus({get preventScroll(){return we=!0,!1}}),we?E.current=!1:E.current=!0}}S.on("openchange",Y);function me(Z){let we=P.current,J=typeof we=="function"?we(Z):we;if(J===void 0||J===!1)return null;J===null&&(J=!0);let pe=x?.isConnected?x:null,Ae=ue?.isConnected&&an(ue)!=="body"?ue:null,Ue=de?Ae||pe:pe||Ae;return Ue||(Ue=AN()||null),typeof J=="boolean"?Ue:ni(J)||Ue||null}return()=>{S.off("openchange",Y);let Z=yn(ie),we=ke(),J=_e(w,Z)||we.some(re=>re===Z||_e(re,Z))||A&&Er(A.nodesRef.current,_(),!1).some(re=>_e(re.context?.elements.floating,Z)),pe=P.current,Ae=B.current,Ue=me(Ae),G={cancelled:!1};le.current=G,queueMicrotask(()=>{le.current===G&&(le.current=null);let re=Ite(Ue),se=L.current??typeof pe!="boolean";if(!G.cancelled&&pe&&!E.current&&Ke(re)&&(!(!se&&re!==Z&&Z!==ie.body)||J)){let ne={preventScroll:!0};Ae==="keyboard"&&(ne.focusVisible=!0),re.focus(ne)}E.current=!1})}},[o,w,te,P,L,k,S,A,x,_,ke]),K(()=>{if(!St.engine.webkit||b||!w)return;let ie=yn(Le(w));!Ke(ie)||!As(ie)||_e(w,ie)&&ie.blur()},[b,w]),K(()=>{if(!(o||!M))return M.setFocusManagerState({modal:d,closeOnFocusOut:c,open:b,onOpenChange:t.setOpen,domReference:x}),()=>{M.setFocusManagerState(null)}},[o,M,d,b,t,c,x]),K(()=>{if(!(o||!te))return ON(te),()=>{queueMicrotask(CS)}},[o,te]);let Se=!o&&(d?!C:!0)&&(he||d);return(0,Gu.jsxs)(Vn.Fragment,{children:[Se&&(0,Gu.jsx)(hd,{"data-type":"inside",ref:q,onFocus:ie=>{if(d){let ue=ye();wd(ue[ue.length-1])}else M?.portalNode&&(E.current=!1,Xl(ie,M.portalNode)?Bh(x)?.focus():ni(m??M.beforeOutsideRef)?.focus())}}),n,Se&&(0,Gu.jsx)(hd,{"data-type":"inside",ref:z,onFocus:ie=>{d?wd(ye()[0]):M?.portalNode&&(c&&(E.current=!0),Xl(ie,M.portalNode)?Hh(x)?.focus():ni(f??M.afterOutsideRef)?.focus())}})]})}var Vn,Gu,NN,za,LN=p(()=>{"use strict";"use client";Vn=l(H(),1);At();Bi();ql();Vl();Da();dt();Fe();$n();Rr();Mi();xn();gS();co();Cr();Fh();yd();xd();Dt();Vt();zu();vS();_N();$h();Bs();Zl();I0();Gu=l(T(),1);NN=20,za=[]});function Ku(e,t={}){let{enabled:n=!0,event:o="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:a=0,reason:d=xe.triggerPress}=t,c=e.context.dataRef,u=Yu.useRef(void 0),f=ao(),m=Rt(),g=Yu.useMemo(()=>{function h(b,x,w,S){let v=Re(d,x,w);b&&S==="touch"&&a>0?m.start(a,()=>{e.setOpen(!0,v)}):e.setOpen(b,v)}function y(b,x,w){let S=c.current.openEvent,v=e.select("domReferenceElement")!==x;return b&&v||!b||!r?!0:S&&(typeof s=="function"?s():s)?!w(S.type):!1}return{onPointerDown(b){u.current=Yo(b.pointerType,!0)&&ud(b.nativeEvent)?"virtual":b.pointerType},onMouseDown(b){let x=u.current,w=b.nativeEvent,S=e.select("open");if(b.button!==0||o==="click"||Yo(x,!0)&&i)return;let v=y(S,b.currentTarget,N=>N==="click"||N==="mousedown"),_=mt(w),R=As(_);if(R||x==="virtual"){h(v,w,R?_:b.currentTarget,x);return}let C=b.currentTarget;f.request(()=>{h(v,w,C,x)})},onClick(b){if(o==="mousedown-only")return;let x=u.current;if(o==="mousedown"&&x){u.current=void 0;return}if(Yo(x,!0)&&i)return;let w=e.select("open"),S=y(w,b.currentTarget,v=>v==="click"||v==="mousedown"||v==="keydown"||v==="keyup");h(S,b.nativeEvent,b.currentTarget,x)},onKeyDown(){u.current=void 0}}},[c,o,i,d,e,s,r,f,m,a]);return Yu.useMemo(()=>n?{reference:g}:Qe,[n,g])}var Yu,DN=p(()=>{"use strict";"use client";Yu=l(H(),1);Mi();$n();$t();co();Cr();Dt();Vt()});function Nte(e,t){let n=null,o=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",a=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",c=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,f=i.x,m=i.y;return n==null&&t.x&&s&&(n=i.x-t.x),o==null&&t.y&&a&&(o=i.y-t.y),f-=n||0,m-=o||0,(!r||d)&&(f=s&&t.x!=null?t.x:f,m=a&&t.y!=null?t.y:m),r=!0,{width:c,height:u,x:f,y:m,top:m,right:f+c,bottom:m+u,left:f}}}}function VN(e){return e!=null&&e.clientX!=null}function ES(e,t={}){let{enabled:n=!0,axis:o="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),a=e.context.dataRef,d=Io.useRef(!1),c=Io.useRef(null),[u,f]=Io.useState(),[m,g]=Io.useState([]),h=oe(S=>{e.set("positionReference",S)}),y=oe((S,v,_)=>{d.current||a.current.openEvent&&!VN(a.current.openEvent)||e.set("positionReference",Nte(_??s,{x:S,y:v,axis:o,dataRef:a,pointerType:u}))}),b=oe(S=>{r?c.current||(y(S.clientX,S.clientY,S.currentTarget),g([])):y(S.clientX,S.clientY,S.currentTarget)}),x=Yo(u)?i:r;Io.useEffect(()=>{if(!n){h(s);return}if(!x)return;function S(){c.current?.(),c.current=null}let v=tt(i);function _(R){let C=mt(R);_e(i,C)?S():y(R.clientX,R.clientY)}return!a.current.openEvent||VN(a.current.openEvent)?c.current=Ve(v,"mousemove",_):h(s),S},[x,n,i,a,s,e,y,h,m]),Io.useEffect(()=>()=>{e.set("positionReference",null)},[e]),Io.useEffect(()=>{n&&!i&&(d.current=!1)},[n,i]),Io.useEffect(()=>{!n&&r&&(d.current=!0)},[n,r]);let w=Io.useMemo(()=>{function S(v){f(v.pointerType)}return{onPointerDown:S,onPointerEnter:S,onMouseMove:b,onMouseEnter:b}},[b]);return Io.useMemo(()=>n?{reference:w,trigger:w}:{},[n,w])}var Io,BN=p(()=>{"use strict";"use client";Io=l(H(),1);Bi();dt();At();co();Cr()});function Mte(){return!1}function Ate(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function ec(e,t={}){let{enabled:n=!0,escapeKey:o=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=Mte,bubbles:a,externalTree:d}=t,c=e.useState("open"),u=e.useState("floatingElement"),{dataRef:f,events:m}=e.context,g=Tr(d),h=oe(typeof r=="function"?r:()=>!1),y=typeof r=="function"?h:r,b=y!==!1,x=oe(()=>i),{escapeKey:w,outsidePress:S}=Ate(a),v=Yn.useRef(!1),_=Yn.useRef(!1),R=Yn.useRef(!1),C=Yn.useRef(!1),N=Yn.useRef(!1),P=Yn.useRef(""),L=Yn.useRef(null),k=Rt(),I=Rt(),A=Rt(),M=oe(()=>{I.clear(),f.current.insideReactTree=!1}),E=oe(z=>{let W=f.current.floatingContext?.nodeId;return(g?Er(g.nodesRef.current,W):[]).some(Q=>Q.context?.open&&!Q.context.dataRef.current[z])}),O=oe(z=>Th(z,e.select("floatingElement"))||Th(z,e.select("domReferenceElement"))),F=oe(z=>{s()&&e.setOpen(!1,Re(xe.triggerPress,z.nativeEvent))}),V=oe(z=>{if(!c||!n||!o||z.key!=="Escape")return;let W=W4(z)?z.nativeEvent:z;if(N.current||W.isComposing||!w&&E("__escapeKeyBubbles"))return;let X=Re(xe.escapeKey,W);e.setOpen(!1,X),X.isCanceled||z.preventDefault(),!w&&!X.isPropagationAllowed&&z.stopPropagation()}),B=oe(()=>{f.current.insideReactTree=!0,I.start(0,M)}),D=oe(z=>{if(!c||!n||z.button!==0)return;let W=mt(z.nativeEvent);_e(e.select("floatingElement"),W)&&(v.current||(v.current=!0,_.current=!1))}),U=oe(z=>{!c||!n||(z.defaultPrevented||z.nativeEvent.defaultPrevented)&&v.current&&(_.current=!0)});Yn.useEffect(()=>{function z(W){W.open||(C.current=!1)}return m.on("openchange",z),()=>{m.off("openchange",z)}},[m]),Yn.useEffect(()=>M,[M]),Yn.useEffect(()=>{if(!c||!n)return c||(C.current=!1,N.current=!1,P.current="",L.current=null),M;f.current.__escapeKeyBubbles=w,f.current.__outsidePressBubbles=S;let z=new lo,W=Le(u);function X(){A.clear(),N.current=!0}function Q(){N.current=!0,A.start(St.engine.webkit?5:0,()=>{N.current=!1})}function he(){R.current=!0,z.start(0,()=>{R.current=!1})}function te(){v.current=!1,_.current=!1}function ye(){let G=P.current,re=G==="pen"||!G?"mouse":G,se=x(),ne=typeof se=="function"?se():se;return typeof ne=="string"?ne:ne[re]}function ke(G){let re=ye();return re==="intentional"&&G.type!=="click"||re==="sloppy"&&G.type==="click"}function le(G){let re=f.current.floatingContext?.nodeId,se=g&&Er(g.nodesRef.current,re).some(ne=>Th(G,ne.context?.elements.floating));return O(G)||se}function Se(G){if(ke(G)){G.type!=="click"&&!O(G)&&(z.clear(),R.current=!1),M();return}if(f.current.insideReactTree){M();return}let re=mt(G),se=`[${zi("inert")}]`,ne=je(re)?re.getRootNode():null,ge=Array.from((Go(ne)?ne:Le(e.select("floatingElement"))).querySelectorAll(se)),Ze=e.context.triggerElements;if(re&&(Ze.hasElement(re)||Ze.hasMatchingElement(et=>_e(et,re))))return;let ut=je(re)?re:null;for(;ut&&!Vi(ut);){let et=Li(ut);if(Vi(et)||!je(et))break;ut=et}if(!(ge.length&&je(re)&&!X4(re)&&!_e(re,e.select("floatingElement"))&&ge.every(et=>!_e(ut,et)))){if(Ke(re)&&!("touches"in G)){let et=Vi(re),bt=bn(re),ln=/auto|scroll/,jo=et||ln.test(bt.overflowX),So=et||ln.test(bt.overflowY),cn=jo&&re.clientWidth>0&&re.scrollWidth>re.clientWidth,ro=So&&re.clientHeight>0&&re.scrollHeight>re.clientHeight,ct=bt.direction==="rtl",io=ro&&(ct?G.offsetX<=re.offsetWidth-re.clientWidth:G.offsetX>re.clientWidth),Yt=cn&&G.offsetY>re.clientHeight;if(io||Yt)return}if(!le(G)){if(ye()==="intentional"){if(G.detail!==0&&!Hi(G)&&!C.current)return;if(R.current){z.clear(),R.current=!1;return}}typeof y=="function"&&!y(G)||E("__outsidePressBubbles")||(e.setOpen(!1,Re(xe.outsidePress,G)),M())}}}function ie(G){ye()!=="sloppy"||G.pointerType==="touch"||!e.select("open")||!n||O(G)||Se(G)}function ue(G){if(ye()!=="sloppy"||!e.select("open")||!n||O(G))return;let re=G.touches[0];re&&(L.current={startTime:Date.now(),startX:re.clientX,startY:re.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},k.start(1e3,()=>{L.current&&(L.current.dismissOnTouchEnd=!1,L.current.dismissOnMouseDown=!1)}))}function de(G,re){let se=mt(G);if(!se)return;let ne=Ve(se,G.type,()=>{re(G),ne()})}function Y(G){P.current="touch",de(G,ue)}function me(G){k.clear(),G.type==="pointerdown"&&(G.button===0&&(C.current=!0),P.current=G.pointerType),!(G.type==="mousedown"&&L.current&&!L.current.dismissOnMouseDown)&&de(G,re=>{re.type==="pointerdown"?ie(re):Se(re)})}function Z(G){if(G.type==="pointercancel"&&(C.current=!1),!v.current)return;let re=_.current;if(te(),ye()==="intentional"){if(G.type==="pointercancel"){re&&he();return}if(!le(G)){if(re){he();return}typeof y=="function"&&!y(G)||(z.clear(),R.current=!0,M())}}}function we(G){if(ye()!=="sloppy"||!L.current||O(G))return;let re=G.touches[0];if(!re)return;let se=Math.abs(re.clientX-L.current.startX),ne=Math.abs(re.clientY-L.current.startY),ge=Math.sqrt(se*se+ne*ne);ge>5&&(L.current.dismissOnTouchEnd=!0),ge>10&&(Se(G),k.clear(),L.current=null)}function J(G){de(G,we)}function pe(G){ye()!=="sloppy"||!L.current||O(G)||(L.current.dismissOnTouchEnd&&Se(G),k.clear(),L.current=null)}function Ae(G){de(G,pe)}let Ue=qn(o&&qn(Ve(W,"keydown",V),Ve(W,"compositionstart",X),Ve(W,"compositionend",Q)),b&&qn(Ve(W,"click",me,!0),Ve(W,"pointerdown",me,!0),Ve(W,"pointerup",Z,!0),Ve(W,"pointercancel",Z,!0),Ve(W,"mousedown",me,!0),Ve(W,"mouseup",Z,!0),Ve(W,"touchstart",Y,{capture:!0,passive:!0}),Ve(W,"touchmove",J,{capture:!0,passive:!0}),Ve(W,"touchend",Ae,{capture:!0,passive:!0})));return()=>{Ue(),z.clear(),te(),R.current=!1}},[f,u,o,b,y,c,n,w,S,V,M,x,E,O,g,e,k,A]);let $=Yn.useMemo(()=>({onKeyDown:V,onPointerDown:F,onClick:F}),[V,F]),q=Yn.useMemo(()=>({onKeyDown:V,onPointerDown:U,onMouseDown:U,onClickCapture:B,onMouseDownCapture(z){B(),D(z)},onPointerDownCapture(z){B(),D(z)},onMouseUpCapture:B,onTouchEndCapture:B,onTouchMoveCapture:B}),[V,B,D,U]);return Yn.useMemo(()=>n?{reference:$,floating:q,trigger:$}:{},[n,$,q])}var Yn,HN=p(()=>{"use strict";"use client";Yn=l(H(),1);Bi();ql();xn();dt();$n();At();Rr();Bs();Dt();Vt();zu();co();Cr();yd()});var FN=p(()=>{"use strict"});var vd,Gh=p(()=>{"use strict";gn();Dt();Vt();vd=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,n,o=!0){this.fallbackStore=t,this.componentName=n,this.throwOnMissingTrigger=o}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let n=this.attachedStores.lastIndexOf(t);n!==-1&&this.attachedStores.splice(n,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(n=>{n()}))}openByTrigger(t){let n=this.attachedStore;if(n===null)return;let o;if(t){for(let r=this.attachedStores.length-1;r>=0&&!o;r-=1)o=this.attachedStores[r].context.triggerElements.getById(t);o??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!o&&this.throwOnMissingTrigger)throw new Error(ot(99,this.componentName,t,this.componentName));n.setOpen(!0,Re(xe.imperativeAction,void 0,o))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,Re(xe.imperativeAction))}}});function jN(e){let{popupStore:t,treatPopupAsFloatingElement:n=!1,floatingRootContext:o,floatingId:r,nested:i,onOpenChange:s}=e,a=t.useState("open"),d=t.useState("activeTriggerElement"),c=t.useState(n?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),K(()=>{let f={open:a,floatingId:r,referenceElement:d,floatingElement:c};je(d)&&(f.domReferenceElement=d),o.state.positionReference===o.state.referenceElement&&(f.positionReference=d),o.update(f)},[a,r,d,c,o]),o.context.onOpenChange=u,o.context.nested=i,o}var zN=p(()=>{"use strict";"use client";Fe();At()});function qh(e){let{open:t,ref:n,preventUnmountOnClose:o,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,a=oe(r),{mounted:d,setMounted:c,transitionStatus:u}=Ai(t,!1,!1,s),f=t?!1:o;K(()=>{t&&a(!1)},[t,a]);let m=TS.useRef(d),g=TS.useRef(!1),h=uh(),y=()=>{m.current=!1,c(!1),i()};K(()=>{m.current=d,g.current&&(g.current=!1,!t&&d&&y())});let b=oe(()=>{if(m.current){if(t){g.current=!0,h();return}y()}});return Ro({enabled:d&&!t&&!f,open:t,ref:n,onComplete(){t||b()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:f,forceUnmount:b}}var TS,PS=p(()=>{"use strict";"use client";TS=l(H(),1);dt();Fe();j0();ld();Aa()});function $N(e){return t=>t==="touch"?e.current:!0}function Yh(e,t=!1){let n=Oa(),o=ja()!=null,r=ft(()=>e(n,o)).current;return jN({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:n,nested:o,onOpenChange:r.setOpen}),r}function Kh({handle:e,store:t}){return K(()=>e.attachStore(t),[e,t]),null}function UN(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function Ote(e,t){let n=IS.useRef(null);return oe(o=>{let r=n.current;if(r!==null){if(r.element===o&&r.store===t&&r.id===e)return;n.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),UN(i))}o!==null&&e!==void 0&&(n.current={store:t,id:e,element:o},t.context.triggerElements.add(e,o),UN(t))})}function NS(e,t,n,o=!1){let r=e.preventUnmountingOnClose;t?r=!1:o&&(r=!0);let i=n?.id??null,s=e.activeTriggerId,a=e.activeTriggerElement;return(i||t)&&(s=i,a=n??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:a,openedWithoutTrigger:t?n==null:e.openedWithoutTrigger}}function MS(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function GN(e,t,n,o={}){let r=n.reason,i=r===xe.triggerHover,s=t&&r===xe.triggerFocus,a=!t&&(r===xe.triggerPress||r===xe.escapeKey),d=MS(n);if(e.context.onOpenChange?.(t,n),n.isCanceled)return;o.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,n);let c=()=>{let u=NS(e.state,t,n.trigger,d()),f={...o.extraState,...u};s?f.instantType="focus":a?f.instantType="dismiss":i&&(f.instantType=void 0),e.update(f)};i?WN.flushSync(c):c()}function Xh(e,t,n,o){let r=n.useState("isMountedByTrigger",e),i=Ote(e,n),s=oe(d=>{let c=n.select("open"),u=n.select("activeTriggerId");if(u===e){let f={activeTriggerElement:d,...c?o:null};n.update(f);return}if(u==null&&c&&!n.state.openedWithoutTrigger){let f={activeTriggerId:e??null,activeTriggerElement:d,...o};n.update(f)}}),a=oe(d=>{i(d),d&&s(d)});return K(()=>(a(t.current),()=>a(null)),[a,t,n,e]),K(()=>{if(r){let d={activeTriggerElement:t.current,...o};n.update(d)}},[r,n,t,...Object.values(o)]),{registerTrigger:a,isMountedByThisTrigger:r}}function Zh(e,t={}){let{closeOnActiveTriggerUnmount:n=!1}=t,o=IS.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),a=e.useState("activeTriggerElement");K(()=>{if(!r){o.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,c={};e.state.triggerCount!==d&&(c.triggerCount=d);let u=e.select("activeTriggerId"),f=null;if(u){let m=e.context.triggerElements.getById(u);if(m)o.current=u,m!==e.state.activeTriggerElement&&(c.activeTriggerElement=m);else{for(let[g,h]of e.context.triggerElements.entries())if(h===e.state.activeTriggerElement){c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g;break}c.activeTriggerId===void 0&&(o.current===u?f=u:o.current=null)}}else o.current=null;if(!f&&!u&&!e.state.openedWithoutTrigger&&d===1){let m=e.context.triggerElements.entries().next();if(!m.done){let[g,h]=m.value;c.activeTriggerId=g,c.activeTriggerElement=h,o.current=g}}(c.triggerCount!==void 0||c.activeTriggerId!==void 0||c.activeTriggerElement!==void 0)&&e.update(c),f&&n&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===f&&!e.context.triggerElements.getById(f)){let m=Re(xe.none);e.setOpen(!1,m),m.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,a,n])}function Jh(e,t,n,o){let{mounted:r,transitionStatus:i,forceUnmount:s}=qh({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:a=>t.set("preventUnmountingOnClose",a),animateInitialOpen:o,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),n?.(),t.context.onOpenChangeComplete?.(!1)}});return ft(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Qh(e,t){e.useSyncedValues(t),K(()=>()=>{e.update({activeTriggerProps:Qe,inactiveTriggerProps:Qe,popupProps:Qe})},[e])}function qN(e,t){K(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),K(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var IS,WN,Sd,AS=p(()=>{"use strict";"use client";IS=l(H(),1),WN=l(vr(),1);$t();Eu();dt();Fe();Wn();Rh();Bs();zN();PS();Dt();Vt();Sd={tabIndex:-1,[Nu]:""}});var Ui,YN=p(()=>{"use strict";Ui=class{idMap=new Map;add(t,n){this.idMap.set(t,n)}delete(t){this.idMap.delete(t)}hasElement(t){for(let n of this.idMap.values())if(n===t)return!0;return!1}hasMatchingElement(t){for(let n of this.idMap.values())if(t(n))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var KN=p(()=>{"use strict"});function Xu(){return{s:Vte,v:void 0,o:null,p:null}}function Bte(e){return e instanceof ZN?e.deref():e}function Hte(e,t={}){let n=Xu(),{resultEqualityCheck:o,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,a=0,d,c=0,u=!1;function f(){a>=r&&(s=n,n=Xu(),a=0)}function m(){let g=n,{length:h}=arguments;for(let x=0,w=h;x<w;x++){let S=arguments[x];if(typeof S=="function"||typeof S=="object"&&S!==null){let v=g.o;v===null&&(g.o=v=new WeakMap);let _=v.get(S);_===void 0?(g=Xu(),v.set(S,g)):g=_}else{let v=g.p;v===null&&(g.p=v=new Map);let _=v.get(S);_===void 0?(g=Xu(),v.set(S,g),a++):g=_}}if(g.s===eb)return g.v;if(s!==null){let x=s;for(let w=0,S=h;w<S;w++){let v=arguments[w],_;if(typeof v=="function"||typeof v=="object"&&v!==null){let R=x.o;_=R!==null?R.get(v):void 0}else{let R=x.p;_=R!==null?R.get(v):void 0}if(_===void 0){x=null;break}x=_}if(x!==null&&x.s===eb){let w=g;return w.s=eb,w.v=x.v,f(),x.v}}let y=g,b=e.apply(null,arguments);if(c++,o){let x=Bte(d);x!=null&&o(x,b)&&(b=x,c!==0&&c--),d=typeof b=="object"&&b!==null||typeof b=="function"?new ZN(b):b}return y.s=eb,y.v=b,i&&f(),b}return m.clearCache=()=>{n=Xu(),s=null,a=0,m.resetResultsCount()},m.resultsCount=()=>c,m.resetResultsCount=()=>{c=0},m}function Fte(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function jte(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(n=>typeof n=="function")){let n=e.map(o=>typeof o=="function"?`function ${o.name||"unnamed"}()`:typeof o).join(", ");throw new TypeError(`${t}[${n}]`)}}function zte(e){let t=Array.isArray(e[0])?e[0]:e;return jte(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function JN(e,...t){let n=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,o=(...r)=>{let i=0,s=0,a,d={},c=r.pop();typeof c=="object"&&(d=c,c=r.pop()),Fte(c,`createSelector expects an output function after the inputs, but received: [${typeof c}]`);let u={...n,...d},{memoize:f,memoizeOptions:m=[],argsMemoize:g=Hte,argsMemoizeOptions:h=[]}=u,y=XN(m),b=XN(h),x=zte(r),w=f(function(){return i++,c.apply(null,arguments)},...y),S=!0,v=g(function(){s++;let{length:R}=x,C=new Array(R);for(let N=0;N<R;N++)C[N]=x[N].apply(null,arguments);return a=w.apply(null,C),a},...b);return Object.assign(v,{resultFunc:c,memoizedResultFunc:w,dependencies:x,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>a,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:f,argsMemoize:g})};return Object.assign(o,{withTypes:()=>o}),o}function Ute(e){let t;return{get(n){return t&&e(t.key,n)?t.value:OS},put(n,o){t={key:n,value:o}},findMatchingEntry(n,o){let r=t;return r!==void 0&&o(r.value,n)?r:void 0},clear(){t=void 0}}}function Wte(e,t){let n=[];function o(a){let d=n.findIndex(c=>t(c.key,a));if(d>-1){let c=n[d];return d>0&&(n.splice(d,1),n.unshift(c)),c.value}return OS}function r(a,d){n.unshift({key:a,value:d}),n.length>e&&n.pop()}function i(a,d){let c=n,{length:u}=c;for(let f=0;f<u;f++){let m=c[f];if(d(m.value,a))return m}}function s(){n=[]}return{get:o,put:r,findMatchingEntry:i,clear:s}}function Gte(e){return function(n,o){if(n===null||o===null||n.length!==o.length)return!1;let{length:r}=n;for(let i=0;i<r;i++)if(!e(n[i],o[i]))return!1;return!0}}function LS(e,t){let n=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:o=$te,maxSize:r=1,resultEqualityCheck:i}=n,s=Gte(o),a=0,d=r<=1?Ute(s):Wte(r,s);function c(){let u=d.get(arguments);if(u===OS){if(u=e.apply(null,arguments),a++,i){let f=d.findMatchingEntry(u,i);f&&(u=f.value,a!==0&&a--)}d.put(arguments,u)}return u}return c.clearCache=()=>{d.clear(),c.resetResultsCount()},c.resultsCount=()=>a,c.resetResultsCount=()=>{a=0},c}var Lte,Dte,ZN,Vte,eb,OS,XN,$te,DS=p(()=>{"use strict";Lte=class{constructor(e){this.value=e}deref(){return this.value}},Dte=()=>typeof WeakRef>"u"?Lte:WeakRef,ZN=Dte(),Vte=0,eb=1;OS=Symbol("NOT_FOUND");XN=e=>Array.isArray(e)?e:[e];$te=(e,t)=>e===t});var QN=p(()=>{"use strict";DS()});var eM,qte,Yte,rwe,tM=p(()=>{"use strict";gn();DS();QN();eM={maxSize:1,equalityCheck:Object.is},qte=JN({memoize:LS,memoizeOptions:eM}),Yte=e=>{let t=e?.memoizeOptions,n=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(n={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(n={...e,memoizeOptions:{...eM,...t}})),(...o)=>{let r=new WeakMap,i=1,s=o[o.length-1],a=o.length===1?[f=>f,s]:o,d=a.length-1,c=s.length===0?0:s.length-d;if(c<0||c>3)throw new Error(ot(2));return(f,m,g,h)=>{let y=f.__cacheKey__;y||(y={id:i},f.__cacheKey__=y,i+=1);let b=r.get(y);if(!b){let x=a,w=[void 0,void 0,void 0];switch(c){case 0:break;case 1:{x=[...a.slice(0,-1),()=>w[0],s];break}case 2:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],s];break}default:{x=[...a.slice(0,-1),()=>w[0],()=>w[1],()=>w[2],s];break}}n&&(x=[...x,n]),b=qte(...x),b.selectorArgs=w,r.set(y,b)}switch(c){case 3:b.selectorArgs[2]=h;case 2:b.selectorArgs[1]=g;case 1:b.selectorArgs[0]=m;case 0:default:}switch(c){case 0:return b(f);case 1:return b(f,m);case 2:return b(f,m,g);default:return b(f,m,g,h)}}}},rwe=Yte()});var oM=xt(nM=>{"use strict";var _d=H();function Kte(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xte=typeof Object.is=="function"?Object.is:Kte,Zte=_d.useState,Jte=_d.useEffect,Qte=_d.useLayoutEffect,ene=_d.useDebugValue;function tne(e,t){var n=t(),o=Zte({inst:{value:n,getSnapshot:t}}),r=o[0].inst,i=o[1];return Qte(function(){r.value=n,r.getSnapshot=t,VS(r)&&i({inst:r})},[e,n,t]),Jte(function(){return VS(r)&&i({inst:r}),e(function(){VS(r)&&i({inst:r})})},[e]),ene(n),n}function VS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xte(e,n)}catch{return!0}}function nne(e,t){return t()}var one=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?nne:tne;nM.useSyncExternalStore=_d.useSyncExternalStore!==void 0?_d.useSyncExternalStore:one});var Zu=xt((awe,rM)=>{"use strict";rM.exports=oM()});var sM=xt(iM=>{"use strict";var tb=H(),rne=Zu();function ine(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var sne=typeof Object.is=="function"?Object.is:ine,ane=rne.useSyncExternalStore,lne=tb.useRef,cne=tb.useEffect,dne=tb.useMemo,pne=tb.useDebugValue;iM.useSyncExternalStoreWithSelector=function(e,t,n,o,r){var i=lne(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=dne(function(){function d(g){if(!c){if(c=!0,u=g,g=o(g),r!==void 0&&s.hasValue){var h=s.value;if(r(h,g))return f=h}return f=g}if(h=f,sne(u,g))return h;var y=o(g);return r!==void 0&&r(h,y)?(u=g,h):(u=g,f=y)}var c=!1,u,f,m=n===void 0?null:n;return[function(){return d(t())},m===null?void 0:function(){return d(m())}]},[t,n,o,r]);var a=ane(e,i[0],i[1]);return cne(function(){s.hasValue=!0,s.value=a},[a]),pne(a),a}});var lM=xt((cwe,aM)=>{"use strict";aM.exports=sM()});function dM(){return HS}function pM(e){BS.push(e)}function Ju(e){let t=(n,o)=>{let r=ft(une).current,i;try{HS=r;for(let s of BS)s.before(r);i=e(n,o);for(let s of BS)s.after(r);r.didInitialize=!0}finally{HS=void 0}return i};return t.displayName=e.displayName||e.name,t}function nb(e){return cM.forwardRef(Ju(e))}function une(){return{didInitialize:!1}}var cM,BS,HS,kd=p(()=>{"use strict";cM=l(H(),1);Wn();BS=[]});function ob(e,t,n,o,r){return mne(e,t,n,o,r)}function gne(e,t,n,o,r){let i=uM.useCallback(()=>t(e.getSnapshot(),n,o,r),[e,t,n,o,r]);return(0,FS.useSyncExternalStore)(e.subscribe,i,i)}function hne(e,t,n,o,r){let i=dM();if(!i)return gne(e,t,n,o,r);let s=i.syncIndex;i.syncIndex+=1;let a;return i.didInitialize?(a=i.syncHooks[s],(a.store!==e||a.selector!==t||!Object.is(a.a1,n)||!Object.is(a.a2,o)||!Object.is(a.a3,r))&&(a.store!==e&&(i.didChangeStore=!0),a.store=e,a.selector=t,a.a1=n,a.a2=o,a.a3=r,a.value=t(e.getSnapshot(),n,o,r))):(a={store:e,selector:t,a1:n,a2:o,a3:r,value:t(e.getSnapshot(),n,o,r)},i.syncHooks.push(a)),a.value}function bne(e,t,n,o,r){return(0,fM.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,n,o,r))}var uM,FS,fM,fne,mne,rb=p(()=>{"use strict";uM=l(H(),1),FS=l(Zu(),1),fM=l(lM(),1);eh();kd();fne=id(19),mne=fne?hne:bne;pM({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let n=0;n<e.syncHooks.length;n+=1){let o=e.syncHooks[n],r=o.selector(o.store.state,o.a1,o.a2,o.a3);Object.is(o.value,r)||(t=!0,o.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let n=new Set;for(let r of e.syncHooks)n.add(r.store);let o=[];for(let r of n)o.push(r.subscribe(t));return()=>{for(let r of o)r()}}),(0,FS.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var ib,jS=p(()=>{"use strict";rb();ib=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let n=this.updateTick;for(let o of this.listeners){if(n!==this.updateTick)return;o(t)}}update(t){for(let n in t)if(!Object.is(this.state[n],t[n])){this.setState({...this.state,...t});return}}set(t,n){Object.is(this.state[t],n)||this.setState({...this.state,[t]:n})}notifyAll(){let t={...this.state};this.setState(t)}use(t,n,o,r){return ob(this,t,n,o,r)}}});var tc,Pr,mM=p(()=>{"use strict";"use client";tc=l(H(),1);jS();rb();dt();Fe();$t();Pr=class extends ib{constructor(t,n={},o){super(t),this.context=n,this.selectors=o}useSyncedValue(t,n){tc.useDebugValue(t);let o=this;K(()=>{o.state[t]!==n&&o.set(t,n)},[o,t,n])}useSyncedValueWithCleanup(t,n){let o=this;K(()=>(o.state[t]!==n&&o.set(t,n),()=>{o.set(t,void 0)}),[o,t,n])}useSyncedValues(t){let n=this,o=Object.values(t);K(()=>{n.update(t)},[n,...o])}useControlledProp(t,n){tc.useDebugValue(t);let o=this,r=n!==void 0;K(()=>{r&&!Object.is(o.state[t],n)&&o.setState({...o.state,[t]:n})},[o,t,n,r])}select(t,n,o,r){let i=this.selectors[t];return i(this.state,n,o,r)}useState(t,n,o,r){return tc.useDebugValue(t),ob(this,this.selectors[t],n,o,r)}useContextCallback(t,n){tc.useDebugValue(t);let o=oe(n??Je);this.context[t]=o}useStateSetter(t){let n=tc.useRef(void 0);return n.current===void 0&&(n.current=o=>{this.set(t,o)}),n.current}observe(t,n){let o;typeof t=="function"?o=t:o=this.selectors[t];let r=o(this.state);return n(r,r,this),this.subscribe(i=>{let s=o(i);if(!Object.is(r,s)){let a=r;r=s,n(s,a,this)}})}}});var sb,xne,yne,gM,hM=p(()=>{"use strict";"use client";sb=l(H(),1),xne=l(vr(),1),yne=l(Zu(),1),gM=l(T(),1)});var Rd=p(()=>{"use strict";KN();tM();rb();jS();mM();hM()});var Hs=p(()=>{"use strict";co();yd();Cr();xd();Fh()});var wne,Cd,zS=p(()=>{"use strict";Rd();IN();Hs();wne={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},Cd=class extends Pr{constructor(t){let{syncOnly:n,nested:o,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:PN(),nested:o,triggerElements:i},wne),this.syncOnly=n}syncOpenEvent=(t,n)=>{(!t||!this.state.open||n!=null&&$4(n))&&(this.context.dataRef.current.openEvent=t?n:void 0)};dispatchOpenChange=(t,n)=>{this.syncOpenEvent(t,n.event);let o={open:t,reason:n.reason,nativeEvent:n.event,nested:this.context.nested,triggerElement:n.trigger};this.context.events.emit("openchange",o)};setOpen=(t,n)=>{if(this.syncOnly){this.context.onOpenChange?.(t,n);return}this.dispatchOpenChange(t,n),this.context.onOpenChange?.(t,n)}}});function lb(e,t,n=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new Cd({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:n,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Qe,inactiveTriggerProps:Qe,popupProps:Qe}}function xM(e,t){return t!==void 0&&ab(e)&&Qu(e)===t}function vne(e,t){return xM(e,t)?!0:t!==void 0&&ab(e)&&Qu(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var Qu,ab,bM,cb,yM=p(()=>{"use strict";$t();zS();Qu=e=>e.triggerIdProp??e.activeTriggerId,ab=e=>e.openProp??e.open,bM=e=>(e.popupElement?.id??e.floatingId)||void 0;cb={open:ab,mounted:e=>e.mounted,transitionStatus:e=>ab(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:Qu,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:bM,isTriggerActive:(e,t)=>t!==void 0&&Qu(e)===t,isOpenedByTrigger:(e,t)=>xM(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&Qu(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>vne(e,t)?bM(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function db(e){let t=US.useCallback(o=>e===void 0?Je:e.subscribeStore(o),[e]),n=US.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,wM.useSyncExternalStore)(t,n,()=>e?.serverStore)}var US,wM,vM=p(()=>{"use strict";"use client";US=l(H(),1),wM=l(Zu(),1);$t()});var Ir=p(()=>{"use strict";FN();Gh();AS();YN();yM();vM()});function WS(e){let{open:t=!1,onOpenChange:n,elements:o={}}=e,r=Oa(),i=ja()!=null,s=ft(()=>new Cd({open:t,transitionStatus:void 0,onOpenChange:n,referenceElement:o.reference??null,floatingElement:o.floating??null,triggerElements:new Ui,floatingId:r,syncOnly:!1,nested:i})).current;return K(()=>{let a={open:t,floatingId:r};o.reference!==void 0&&(a.referenceElement=o.reference,a.domReferenceElement=je(o.reference)?o.reference:null),o.floating!==void 0&&(a.floatingElement=o.floating),s.update(a)},[t,r,o.reference,o.floating,s]),s.context.onOpenChange=n,s.context.nested=i,s}var SM=p(()=>{"use strict";"use client";At();Eu();Fe();Wn();Ir();Bs();zS()});function GS(e,t={}){let{enabled:n=!0,delay:o}=t,{events:r,dataRef:i}=e.context,s=Wi.useRef(!1),a=Wi.useRef(null),d=Wi.useRef(!0),c=Rt();Wi.useEffect(()=>{let f=e.select("domReferenceElement");if(!n)return;let m=tt(f);function g(){let b=e.select("domReferenceElement");!e.select("open")&&Ke(b)&&b===yn(Le(b))&&(s.current=!0,a.current=b)}function h(){d.current=!0}function y(){d.current=!1}return qn(Ve(m,"blur",g),$S&&Ve(m,"keydown",h,!0),$S&&Ve(m,"pointerdown",y,!0))},[e,n]),Wi.useEffect(()=>{if(!n)return;function f(m){if(m.reason===xe.triggerPress||m.reason===xe.escapeKey){let g=e.select("domReferenceElement");je(g)&&(a.current=g,s.current=!0)}}return r.on("openchange",f),()=>{r.off("openchange",f)}},[r,n,e]);let u=Wi.useMemo(()=>{function f(){s.current=!1,a.current=null}return{onMouseLeave(){f()},onFocus(m){let g=m.currentTarget;if(s.current){if(a.current===g)return;f()}let h=mt(m.nativeEvent);if(je(h)){if($S&&!m.relatedTarget){if(!d.current&&!As(h))return}else if(!Z4(h))return}let y=Va(m.relatedTarget,e.context.triggerElements),{nativeEvent:b,currentTarget:x}=m;if(e.select("open")&&y||!o){e.setOpen(!0,Re(xe.triggerFocus,b,x));return}c.start(o,()=>{s.current||e.setOpen(!0,Re(xe.triggerFocus,b,x))})},onBlur(m){f();let g=m.relatedTarget,h=m.nativeEvent,y=je(g)&&g.hasAttribute(zi("focus-guard"))&&g.getAttribute("data-type")==="outside";c.start(0,()=>{let b=e.select("domReferenceElement"),x=yn(Le(b));!g&&x===b||_e(i.current.floatingContext?.refs.floating.current,x)||_e(b,x)||y||Va(g??x,e.context.triggerElements)||e.setOpen(!1,Re(xe.triggerFocus,h))})}}},[i,o,e,c]);return Wi.useMemo(()=>n?{reference:u,trigger:u}:{},[n,u])}var Wi,$S,_M=p(()=>{"use strict";"use client";Wi=l(H(),1);Bi();Rr();ql();xn();$n();At();zu();co();Dt();Vt();$S=St.os.mac&&St.engine.webkit});function Ed(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&pb.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),pb.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function ub(e,t){let{scopeElement:n,referenceElement:o,floatingElement:r}=t,i=pb.get(n);i&&i!==e&&Ed(i),Ed(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=n,e.pointerEventsReferenceElement=o,e.pointerEventsFloatingElement=r,pb.set(n,e),n.style.pointerEvents="none",o.style.pointerEvents="auto",r.style.pointerEvents="auto"}function Td(e){let t=e.context.dataRef.current,n=ft(()=>t.hoverInteractionState??qS.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=n),sd(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var qS,pb,fb=p(()=>{"use strict";"use client";nh();Wn();$n();Hs();qS=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new lo;restTimeout=new lo;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},pb=new WeakMap});function KS(e,t={}){let{enabled:n=!0,closeDelay:o=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),a=e.useState("domReferenceElement"),{dataRef:d}=e.context,c=Tr(),u=ja(),f=Td(e),m=Rt(),g=oe(()=>Ph(d.current.openEvent?.type,f.interactedInside)),h=oe(()=>J4(d.current.openEvent?.type)),y=oe(()=>{Ed(f)});K(()=>{i||(f.pointerType=void 0,f.restTimeoutPending=!1,f.interactedInside=!1,y())},[i,f,y]),YS.useEffect(()=>y,[y]),K(()=>{if(n&&i&&f.handleCloseOptions?.blockPointerEvents&&h()&&je(a)&&s){let b=a,x=s,w=Le(s),S=c?.nodesRef.current.find(C=>C.id===u)?.context?.elements.floating;S&&(S.style.pointerEvents="");let v=f.pointerEventsScopeElement!==x?f.pointerEventsScopeElement:null,_=S!==x?S:null,R=f.handleCloseOptions?.getScope?.()??v??_??oi(b,"[data-rootownerid]")??w.body;return ub(f,{scopeElement:R,referenceElement:b,floatingElement:x}),()=>{y()}}},[n,i,a,s,f,h,c,u,y]),YS.useEffect(()=>{if(!n)return;function b(){return!!(c&&u&&Er(c.nodesRef.current,u).length>0)}function x(C){let N=ii(o,"close",f.pointerType),P=()=>{e.setOpen(!1,Re(xe.triggerHover,C)),c?.events.emit("floating.closed",C)};N?f.openChangeTimeout.start(N,P):(f.openChangeTimeout.clear(),P())}function w(C){let N=mt(C);if(!pS(N)){f.interactedInside=!1;return}f.interactedInside=oi(N,"[aria-haspopup]")!=null}function S(){f.openChangeTimeout.clear(),m.clear(),c?.events.off("floating.closed",_),y()}function v(C){if(b()&&c){c.events.on("floating.closed",_);return}if(Va(C.relatedTarget,e.context.triggerElements))return;let N=d.current.floatingContext?.nodeId??r,P=C.relatedTarget;if(!(c&&N&&je(P)&&Er(c.nodesRef.current,N,!1).some(k=>_e(k.context?.elements.floating,P)))){if(f.handler){f.handler(C);return}y(),h()&&!g()&&x(C)}}function _(C){!c||!u||b()||m.start(0,()=>{c.events.off("floating.closed",_),e.setOpen(!1,Re(xe.triggerHover,C)),c.events.emit("floating.closed",C)})}let R=s;return qn(R&&Ve(R,"mouseenter",S),R&&Ve(R,"mouseleave",v),R&&Ve(R,"pointerdown",w,!0),()=>{c?.events.off("floating.closed",_)})},[n,s,e,d,o,r,h,g,y,f,c,u,m])}var YS,kM=p(()=>{"use strict";"use client";YS=l(H(),1);Bi();ql();Fe();xn();dt();$n();At();Dt();Vt();Bs();co();yd();fb();Du()});function XS(e,t={}){let{enabled:n=!0,delay:o=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:a=!0,triggerElementRef:d=Sne,externalTree:c,isActiveTrigger:u=!0,getHandleCloseContext:f,isClosing:m,shouldOpen:g,guardStaleOpen:h=!1}=t,{dataRef:y,events:b}=e.context,x=Tr(c),w=Td(e),S=Ua.useRef(!1),v=vt(r),_=vt(o),R=vt(s),C=vt(n),N=vt(g),P=vt(m),L=oe(()=>Ph(y.current.openEvent?.type,w.interactedInside)),k=oe(()=>N.current?.()!==!1),I=oe((E,O,F)=>{let V=e.context.triggerElements;if(V.hasElement(O))return!E||!_e(E,O);if(!je(F))return!1;let B=F;return V.hasMatchingElement(D=>_e(D,B))&&(!E||!_e(E,B))}),A=oe(()=>{if(!w.handler)return;Le(e.select("domReferenceElement")).removeEventListener("mousemove",w.handler),w.handler=void 0}),M=oe(()=>{Ed(w)});return u&&(w.handleCloseOptions=r?.__options),Ua.useEffect(()=>A,[A]),Ua.useEffect(()=>{if(!n)return;function E(O){O.open?S.current=!1:(S.current=O.reason===xe.triggerHover,A(),w.openChangeTimeout.clear(),w.restTimeout.clear(),w.blockMouseMove=!0,w.restTimeoutPending=!1)}return b.on("openchange",E),()=>{b.off("openchange",E)}},[n,b,w,A]),Ua.useEffect(()=>{if(!n)return;function E(U,$=!0){let q=ii(_.current,"close",w.pointerType);q?w.openChangeTimeout.start(q,()=>{e.setOpen(!1,Re(xe.triggerHover,U)),x?.events.emit("floating.closed",U)}):$&&(w.openChangeTimeout.clear(),e.setOpen(!1,Re(xe.triggerHover,U)),x?.events.emit("floating.closed",U))}let O=d.current??(u?e.select("domReferenceElement"):null);if(!je(O))return;function F(U){if(w.openChangeTimeout.clear(),w.blockMouseMove=!1,i&&!Yo(w.pointerType))return;let $=uS(R.current),q=ii(_.current,"open",w.pointerType),z=mt(U),W=U.currentTarget??null,X=e.select("domReferenceElement"),Q=W;if(je(z)&&!e.context.triggerElements.hasElement(z)){for(let de of e.context.triggerElements.elements())if(_e(de,z)){Q=de;break}}je(W)&&je(X)&&!e.context.triggerElements.hasElement(W)&&_e(W,X)&&(Q=X);let he=Q==null?!1:I(X,Q,z),te=e.select("open"),ye=P.current?.()??e.select("transitionStatus")==="ending",ke=!te&&ye&&S.current,le=!he&&je(Q)&&je(X)&&_e(X,Q)&&ke,Se=$>0&&!q,ie=he&&(te||ke)||le,ue=!te||he;if(ie){k()&&e.setOpen(!0,Re(xe.triggerHover,U,Q));return}Se||(q?w.openChangeTimeout.start(q,()=>{ue&&k()&&e.setOpen(!0,Re(xe.triggerHover,U,Q))}):ue&&k()&&e.setOpen(!0,Re(xe.triggerHover,U,Q)))}function V(U){if(L()){M();return}A();let $=e.select("domReferenceElement"),q=Le($);w.restTimeout.clear(),w.restTimeoutPending=!1;let z=y.current.floatingContext??f?.();if(Va(U.relatedTarget,e.context.triggerElements))return;if(v.current&&z){e.select("open")||w.openChangeTimeout.clear();let X=d.current;w.handler=v.current({...z,tree:x,x:U.clientX,y:U.clientY,onClose(){M(),A(),C.current&&!L()&&X===e.select("domReferenceElement")&&E(U,!0)}}),q.addEventListener("mousemove",w.handler),w.handler(U);return}(w.pointerType==="touch"?!_e(e.select("floatingElement"),U.relatedTarget):!0)&&E(U)}function B(U){_e(O,U.relatedTarget)||(w.openChangeTimeout.clear(),w.restTimeout.clear(),w.restTimeoutPending=!1)}let D=h?Ve(O,"mouseout",B):void 0;return a?qn(Ve(O,"mousemove",F,{once:!0}),Ve(O,"mouseenter",F),Ve(O,"mouseleave",V),D):qn(Ve(O,"mouseenter",F),Ve(O,"mouseleave",V),D)},[A,M,y,_,e,n,v,w,u,I,L,i,a,R,d,x,C,f,P,k,h]),Ua.useMemo(()=>{if(!n)return;function E(O){w.pointerType=O.pointerType}return{onPointerDown:E,onPointerEnter:E,onMouseMove(O){let{nativeEvent:F}=O,V=O.currentTarget,B=e.select("domReferenceElement"),D=e.select("open"),U=I(B,V,O.target);if(i&&!Yo(w.pointerType))return;if(D&&U&&w.handleCloseOptions?.blockPointerEvents){let z=e.select("floatingElement");if(z){let W=w.handleCloseOptions?.getScope?.()??V.ownerDocument.body;ub(w,{scopeElement:W,referenceElement:V,floatingElement:z})}}let $=uS(R.current);if(D&&!U||$===0||!U&&w.restTimeoutPending&&O.movementX**2+O.movementY**2<2)return;w.restTimeout.clear();function q(){if(w.restTimeoutPending=!1,L())return;let z=e.select("open");!w.blockMouseMove&&(!z||U)&&k()&&e.setOpen(!0,Re(xe.triggerHover,F,V))}w.pointerType==="touch"?RM.flushSync(()=>{q()}):U&&D?q():(w.restTimeoutPending=!0,w.restTimeout.start($,q))}}},[n,w,L,I,i,e,R,k])}var Ua,RM,Sne,CM=p(()=>{"use strict";"use client";Ua=l(H(),1),RM=l(vr(),1);Bi();ql();xn();dt();Da();At();Dt();Vt();Bs();co();Cr();fb();Du();Sne={current:null}});function EM(e){return St.engine.webkit&&e.movementX===0&&e.movementY===0}function gb(e,t,n){switch(e){case"vertical":return t;case"horizontal":return n;default:return t||n}}function mb(e,t){return gb(t,e===iS||e===kh,e===Mu||e===Au)}function ZS(e,t,n){return gb(t,e===kh,n?e===Mu:e===Au)||e==="Enter"||e===" "||e===""}function _ne(e,t,n){return gb(t,n?e===Mu:e===Au,e===kh)}function kne(e,t,n,o){let r=n?e===Au:e===Mu,i=e===iS;return t==="both"||t==="horizontal"&&o?e==="Escape":gb(t,r,i)}function JS(e,t){let{listRef:n,activeIndex:o,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:a=!1,loopFocus:d=!1,nested:c=!1,rtl:u=!1,virtual:f=!1,focusItemOnOpen:m="auto",focusItemOnHover:g=!0,openOnArrowKeyDown:h=!0,disabledIndices:y=void 0,orientation:b="vertical",triggerOrientation:x=b,parentOrientation:w,id:S,resetOnPointerLeave:v=!0,externalTree:_,nestedReturnFocusRef:R,grid:C}=t,N=C!=null,P=e.useState("open"),L=e.useState("floatingElement"),k=e.useState("domReferenceElement"),I=e.context.dataRef,A=Gl(L),M=Lu(k),E=vt(A),O=ja(),F=Tr(_),V=Bn.useRef(m),B=Bn.useRef(s??-1),D=Bn.useRef(null),U=Bn.useRef(!0),$=oe(G=>{r(B.current===-1?null:B.current,G)}),q=Bn.useRef(!!L),z=Bn.useRef(P),W=Bn.useRef(!1),X=Bn.useRef(!1),Q=Bn.useRef(null),he=vt(y),te=vt(P),ye=vt(s),ke=vt(v),le=ao(),Se=ao(),ie=oe(()=>{le.cancel();function G(ge){f||(Q.current=wd(ge,{sync:W.current,preventScroll:!0}))}let re=n.current[B.current],se=X.current;re&&G(re),(W.current?ge=>ge():ge=>le.request(ge))(()=>{let ge=n.current[B.current]||re;if(!ge)return;re||G(ge),we&&(se||!U.current)&&ge.scrollIntoView?.({block:"nearest",inline:"nearest"})})});K(()=>{I.current.orientation=b},[I,b]),K(()=>{P||(D.current=null),(!P||m!=="auto")&&(V.current=m)},[P,m]),K(()=>{i&&(P&&L?(B.current=s??-1,V.current&&s!=null&&(X.current=!0,$())):q.current&&(B.current=-1,$()))},[i,P,L,s,$]),K(()=>{if(i){if(!P){W.current=!1;return}if(L)if(o==null){if(W.current=!1,ye.current!=null)return;if(q.current&&(B.current=-1,ie()),(!z.current||!q.current)&&V.current&&(D.current!=null||V.current===!0&&D.current==null)){let G=0,re=()=>{n.current[0]==null?(G<2&&(G?ne=>Se.request(ne):queueMicrotask)(re),G+=1):(B.current=D.current==null||ZS(D.current,x,u)||c?Yl(n):bd(n),D.current=null,$())};re()}}else Ds(n.current,o)||(B.current=o,ie(),X.current=!1)}},[i,P,L,o,ye,c,n,x,u,$,ie,Se]),K(()=>{if(!i||L||!F||f||!q.current)return;let G=F.nodesRef.current,re=G.find(ge=>ge.id===O)?.context?.elements.floating,se=yn(Le(k??re??null)),ne=G.some(ge=>ge.context&&_e(ge.context.elements.floating,se));re&&!ne&&U.current&&re.focus({preventScroll:!0})},[i,L,k,F,O,f]),K(()=>{z.current=P,q.current=!!L});let ue=o!=null,de=oe(G=>{if(!te.current)return;let re=n.current.indexOf(G.currentTarget);re!==-1&&(B.current!==re||o!==re)&&(B.current=re,$(G))}),Y=oe(()=>w??F?.nodesRef.current.find(G=>G.id===O)?.context?.dataRef?.current.orientation),me=oe(()=>Yl(n,he.current)),Z=oe(G=>{if(U.current=!1,W.current=!0,G.which===229||!te.current&&G.currentTarget===E.current)return;if(c&&kne(G.key,b,u,N)){mb(G.key,Y())||To(G),e.setOpen(!1,Re(xe.listNavigation,G.nativeEvent));let ge=R?.current??k;Ke(ge)&&ge.focus();return}o!=null&&o!==B.current&&!Ds(n.current,o)&&(B.current=o);let re=B.current,se=Yl(n,y),ne=bd(n,y);if(M||(G.key==="Home"&&(To(G),B.current=se,$(G)),G.key==="End"&&(To(G),B.current=ne,$(G))),C!=null){let ge=C(G,B.current,n,b,d,u,y,se,ne);if(ge!=null&&ge!==B.current&&(B.current=ge,$(G)),b==="both")return}if(mb(G.key,b)){To(G);let ge=yn(G.currentTarget.ownerDocument);if(P&&!f&&_e(G.currentTarget,ge)&&!n.current.some(et=>et!=null&&_e(et,ge))){B.current=ZS(G.key,b,u)?se:ne,$(G),o===B.current&&ie();return}let{index:Ze,wrapped:ut}=cN(n.current,re,{decrement:!ZS(G.key,b,u),loopFocus:d,allowEscape:a,disabledIndices:y,minIndex:se,maxIndex:ne});ut&&(W.current=!1),B.current=Ze,$(G)}}),we=Bn.useMemo(()=>({onFocus(re){W.current=!0,de(re)},onClick({currentTarget:re}){f||re.focus({preventScroll:!0})},onMouseMove(re){EM(re)||(W.current=!0,X.current=!1,g&&de(re))},onPointerLeave(re){if(!te.current||!U.current||re.pointerType==="touch")return;W.current=!0;let se=re.relatedTarget;if(!(!g||n.current.includes(se))&&ke.current&&(Q.current?.(),Q.current=null,B.current=-1,$(re),!f)){let ne=E.current,ge=yn(Le(ne));ne&&_e(ne,ge)&&ne.focus({preventScroll:!0})}}}),[de,te,E,g,n,$,ke,f]),J=Bn.useMemo(()=>f&&P&&ue&&{"aria-activedescendant":`${S}-${o}`},[f,P,ue,S,o]),pe=Bn.useMemo(()=>({...M?{}:J,onKeyDown(G){if(G.key==="Tab"&&G.shiftKey&&P&&!f){let re=mt(G.nativeEvent);if(re&&!_e(E.current,re))return;To(G);let se=Re(xe.focusOut,G.nativeEvent);e.setOpen(!1,se);let ne=R?.current??k;!se.isCanceled&&Ke(ne)&&ne.focus();return}Z(G)},onPointerMove(G){EM(G)||(U.current=!0)}}),[J,Z,E,M,e,P,f,k,R]),Ae=Bn.useMemo(()=>{function G(ne){e.setOpen(!0,Re(xe.listNavigation,ne.nativeEvent,ne.currentTarget))}function re(ne){m==="auto"&&Hi(ne.nativeEvent)&&(V.current=!f)}function se(ne){V.current=m,m==="auto"&&ud(ne.nativeEvent)&&(V.current=!0)}return{onKeyDown(ne){let ge=e.select("open");U.current=!1;let Ze=ne.key.startsWith("Arrow"),ut=_ne(ne.key,Y(),u),et=mb(ne.key,ge?b:x),bt=(c?ut:et)||ne.key==="Enter"||ne.key.trim()==="";if(f&&ge&&(!c||As(ne.currentTarget)))return Z(ne);if(!(!ge&&!h&&Ze)){if(bt){let ln=mb(ne.key,Y());D.current=c&&ln?null:ne.key}if(c){ut&&(To(ne),ge?(B.current=me(),$(ne),f&&E.current?.focus()):G(ne));return}et&&(ye.current!=null&&(B.current=ye.current),To(ne),!ge&&h?G(ne):Z(ne),ge&&$(ne))}},onFocus(ne){ne.target===ne.currentTarget&&e.select("open")&&!f&&(B.current=-1,$(ne))},onPointerDown:se,onPointerEnter:se,onMouseDown:re,onClick:re}},[Z,m,me,c,$,e,h,b,x,Y,u,ye,f,E]),Ue=Bn.useMemo(()=>({...J,...Ae}),[J,Ae]);return Bn.useMemo(()=>i?{reference:Ue,floating:pe,item:we,trigger:Ae}:{},[i,Ue,pe,Ae,we])}var Bn,TM=p(()=>{"use strict";"use client";Bn=l(H(),1);Mi();Fe();xn();dt();Da();Rr();At();Dt();Vt();Bs();xd();Rh();co();vS();Cr()});function QS(e,t){let{listRef:n,elementsRef:o,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:a,enabled:d=!0,resetMs:c=750,selectedIndex:u=null}=t,f=oe(a),m=e.useState("open"),g=Rt(),h=nc.useRef(""),y=nc.useRef(u??r??-1),b=nc.useRef(null),x=oe(v=>{function _(M){return o?.current[M]}function R(M){let E=_(M);return E&&!Kl(E)||E?.matches(":disabled")?!1:s==null||!Vs(_r,M,s)}function C(M,E,O=0){if(M.length===0)return-1;let F=(O%M.length+M.length)%M.length,V=E.toLowerCase();for(let B=0;B<M.length;B+=1){let D=(F+B)%M.length;if(!(!M[D]?.toLowerCase().startsWith(V)||!R(D)))return D}return-1}let N=n.current;if(h.current.length>0&&v.key===" "&&(To(v),f?.(!0)),h.current.length>0&&h.current[0]!==" "&&C(N,h.current)===-1&&v.key!==" "&&f?.(!1),N==null||v.key.length!==1||v.ctrlKey||v.metaKey||v.altKey)return;m&&v.key!==" "&&(To(v),f?.(!0));let P=h.current==="";P&&(y.current=u??r??-1),N.every((M,E)=>M&&R(E)?M[0]?.toLowerCase()!==M[1]?.toLowerCase():!0)&&h.current===v.key&&(h.current="",y.current=b.current),h.current+=v.key,g.start(c,()=>{h.current="",y.current=b.current,f?.(!1)});let I=((P?u??r??-1:y.current)??0)+1,A=C(N,h.current,I);A!==-1?(i?.(A,v),b.current=A):v.key!==" "&&(h.current="",f?.(!1))}),w=oe(v=>{let _=v.relatedTarget,R=e.select("domReferenceElement"),C=e.select("floatingElement");_e(R,_)||_e(C,_)||(g.clear(),h.current="",y.current=b.current,f?.(!1))});K(()=>{!m&&u!==null||(g.clear(),b.current=null,h.current!==""&&(h.current="",f?.(!1)))},[m,u,g,f]);let S=nc.useMemo(()=>({onKeyDown:x,onBlur:w}),[x,w]);return nc.useMemo(()=>d?{reference:S,floating:S}:{},[d,S])}var nc,PM=p(()=>{"use strict";"use client";nc=l(H(),1);Fe();dt();$n();$t();xd();co();Cr()});function hb(e,t,n,o,r,i){return o>=t!=i>=t&&e<=(r-n)*(t-o)/(i-o)+n}function bb(e,t,n,o,r,i,s,a,d,c){let u=!1;return hb(e,t,n,o,r,i)&&(u=!u),hb(e,t,r,i,s,a)&&(u=!u),hb(e,t,s,a,d,c)&&(u=!u),hb(e,t,d,c,n,o)&&(u=!u),u}function Cne(e,t,n){return e>=n.x&&e<=n.x+n.width&&t>=n.y&&t<=n.y+n.height}function xb(e,t,n,o,r,i){let s=Math.min(n,r),a=Math.max(n,r),d=Math.min(o,i),c=Math.max(o,i);return e>=s&&e<=a&&t>=d&&t<=c}function e_(e={}){let{blockPointerEvents:t=!1}=e,n=new lo,o=({x:r,y:i,placement:s,elements:a,onClose:d,nodeId:c,tree:u})=>{let f=s?.split("-")[0],m=!1,g=null,h=null,y=typeof performance<"u"?performance.now():0;function b(w,S){let v=performance.now(),_=v-y;if(g===null||h===null||_===0)return g=w,h=S,y=v,!1;let R=w-g,C=S-h,N=R*R+C*C,P=_*_*Rne;return g=w,h=S,y=v,N<P}function x(){n.clear(),d()}return function(S){n.clear();let v=a.domReference,_=a.floating;if(!v||!_||f==null||r==null||i==null)return;let{clientX:R,clientY:C}=S,N=mt(S),P=S.type==="mouseleave",L=_e(_,N),k=_e(v,N);if(L&&(m=!0,!P))return;if(k&&(m=!1,!P)){m=!0;return}if(P&&je(S.relatedTarget)&&_e(_,S.relatedTarget))return;function I(){return!!(u&&Er(u.nodesRef.current,c).length>0)}function A(){I()||x()}if(I())return;let M=v.getBoundingClientRect(),E=_.getBoundingClientRect(),O=r>E.right-E.width/2,F=i>E.bottom-E.height/2,V=E.width>M.width,B=E.height>M.height,D=(V?M:E).left,U=(V?M:E).right,$=(B?M:E).top,q=(B?M:E).bottom;if(f==="top"&&i>=M.bottom-1||f==="bottom"&&i<=M.top+1||f==="left"&&r>=M.right-1||f==="right"&&r<=M.left+1){A();return}let z=!1;switch(f){case"top":z=xb(R,C,D,M.top+1,U,E.bottom-1);break;case"bottom":z=xb(R,C,D,E.top+1,U,M.bottom-1);break;case"left":z=xb(R,C,E.right-1,q,M.left+1,$);break;case"right":z=xb(R,C,M.right-1,q,E.left+1,$);break;default:}if(z)return;if(m&&!Cne(R,C,M)){A();return}if(!P&&b(R,C)){A();return}let W=!1;switch(f){case"top":{let X=V?Et/2:Et*4,Q=V||O?r+X:r-X,he=V?r-X:O?r+X:r-X,te=i+Et+1,ye=O||V?E.bottom-Et:E.top,ke=O?V?E.bottom-Et:E.top:E.bottom-Et;W=bb(R,C,Q,te,he,te,E.left,ye,E.right,ke);break}case"bottom":{let X=V?Et/2:Et*4,Q=V||O?r+X:r-X,he=V?r-X:O?r+X:r-X,te=i-Et,ye=O||V?E.top+Et:E.bottom,ke=O?V?E.top+Et:E.bottom:E.top+Et;W=bb(R,C,Q,te,he,te,E.left,ye,E.right,ke);break}case"left":{let X=B?Et/2:Et*4,Q=B||F?i+X:i-X,he=B?i-X:F?i+X:i-X,te=r+Et+1,ye=F||B?E.right-Et:E.left,ke=F?B?E.right-Et:E.left:E.right-Et;W=bb(R,C,ye,E.top,ke,E.bottom,te,Q,te,he);break}case"right":{let X=B?Et/2:Et*4,Q=B||F?i+X:i-X,he=B?i-X:F?i+X:i-X,te=r-Et,ye=F||B?E.left+Et:E.right,ke=F?B?E.left+Et:E.right:E.left+Et;W=bb(R,C,te,Q,te,he,ye,E.top,ke,E.bottom);break}default:}W?m||n.start(40,A):A()}};return o.__options={...e,blockPointerEvents:t},o}var IM,Rne,Et,NM=p(()=>{"use strict";At();$n();co();yd();IM=.1,Rne=IM*IM,Et=.5});function MM(e,t,n){let{reference:o,floating:r}=e,i=Po(t),s=Fu(t),a=Hu(s),d=Dn(t),c=i==="y",u=o.x+o.width/2-r.width/2,f=o.y+o.height/2-r.height/2,m=o[a]/2-r[a]/2,g;switch(d){case"top":g={x:u,y:o.y-r.height};break;case"bottom":g={x:u,y:o.y+o.height};break;case"right":g={x:o.x+o.width,y:f};break;case"left":g={x:o.x-r.width,y:f};break;default:g={x:o.x,y:o.y}}let h=Ko(t);return h&&(g[s]+=m*(h==="end"?1:-1)*(n&&c?-1:1)),g}async function AM(e,t){var n;t===void 0&&(t={});let{x:o,y:r,platform:i,rects:s,elements:a,strategy:d}=e,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:f="floating",altBoundary:m=!1,padding:g=0}=ji(t,e),h=Dh(g),b=a[m?f==="floating"?"reference":"floating":f],x=Os(await i.getClippingRect({element:(n=await(i.isElement==null?void 0:i.isElement(b)))==null||n?b:b.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:d})),w=f==="floating"?{x:o,y:r,width:s.floating.width,height:s.floating.height}:s.reference,S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),v=await(i.isElement==null?void 0:i.isElement(S))&&await(i.getScale==null?void 0:i.getScale(S))||{x:1,y:1},_=Os(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:w,offsetParent:S,strategy:d}):w);return{top:(x.top-_.top+h.top)/v.y,bottom:(_.bottom-x.bottom+h.bottom)/v.y,left:(x.left-_.left+h.left)/v.x,right:(_.right-x.right+h.right)/v.x}}async function Tne(e,t){let{placement:n,platform:o,elements:r}=e,i=await(o.isRTL==null?void 0:o.isRTL(r.floating)),s=Dn(n),a=Ko(n),d=Po(n)==="y",c=DM.has(s)?-1:1,u=i&&d?-1:1,f=ji(t,e),{mainAxis:m,crossAxis:g,alignmentAxis:h}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return a&&typeof h=="number"&&(g=a==="end"?h*-1:h),d?{x:g*u,y:m*c}:{x:m*c,y:g*u}}var Ene,OM,LM,DM,VM,BM,HM,FM,jM=p(()=>{"use strict";Ls();Ls();Ene=50,OM=async(e,t,n)=>{let{placement:o="bottom",strategy:r="absolute",middleware:i=[],platform:s}=n,a=s.detectOverflow?s:{...s,detectOverflow:AM},d=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:f}=MM(c,o,d),m=o,g=0,h={};for(let y=0;y<i.length;y++){let b=i[y];if(!b)continue;let{name:x,fn:w}=b,{x:S,y:v,data:_,reset:R}=await w({x:u,y:f,initialPlacement:o,placement:m,strategy:r,middlewareData:h,rects:c,platform:a,elements:{reference:e,floating:t}});u=S??u,f=v??f,h[x]={...h[x],..._},R&&g<Ene&&(g++,typeof R=="object"&&(R.placement&&(m=R.placement),R.rects&&(c=R.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):R.rects),{x:u,y:f}=MM(c,m,d)),y=-1)}return{x:u,y:f,placement:m,strategy:r,middlewareData:h}},LM=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var n,o;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:d,elements:c}=t,{mainAxis:u=!0,crossAxis:f=!0,fallbackPlacements:m,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:h="none",flipAlignment:y=!0,...b}=ji(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let x=Dn(r),w=Po(a),S=Dn(a)===a,v=await(d.isRTL==null?void 0:d.isRTL(c.floating)),_=m||(S||!y?[Vu(a)]:aN(a)),R=h!=="none";!m&&R&&_.push(...lN(a,y,h,v));let C=[a,..._],N=await d.detectOverflow(t,b),P=[],L=((o=i.flip)==null?void 0:o.overflows)||[];if(u&&P.push(N[x]),f){let M=sN(r,s,v);P.push(N[M[0]],N[M[1]])}if(L=[...L,{placement:r,overflows:P}],!P.every(M=>M<=0)){var k,I;let M=(((k=i.flip)==null?void 0:k.index)||0)+1,E=C[M];if(E&&(!(f==="alignment"?w!==Po(E):!1)||L.every(V=>Po(V.placement)===w?V.overflows[0]>0:!0)))return{data:{index:M,overflows:L},reset:{placement:E}};let O=(I=L.filter(F=>F.overflows[0]<=0).sort((F,V)=>F.overflows[1]-V.overflows[1])[0])==null?void 0:I.placement;if(!O)switch(g){case"bestFit":{var A;let F=(A=L.filter(V=>{if(R){let B=Po(V.placement);return B===w||B==="y"}return!0}).map(V=>[V.placement,V.overflows.filter(B=>B>0).reduce((B,D)=>B+D,0)]).sort((V,B)=>V[1]-B[1])[0])==null?void 0:A[0];F&&(O=F);break}case"initialPlacement":O=a;break}if(r!==O)return{reset:{placement:O}}}return{}}}},DM=new Set(["left","top"]);VM=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var n,o;let{x:r,y:i,placement:s,middlewareData:a}=t,d=await Tne(t,e);return s===((n=a.offset)==null?void 0:n.placement)&&(o=a.arrow)!=null&&o.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},BM=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:n,y:o,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:d={fn:w=>{let{x:S,y:v}=w;return{x:S,y:v}}},...c}=ji(e,t),u={x:n,y:o},f=await i.detectOverflow(t,c),m=Po(r),g=Lh(m),h=u[g],y=u[m],b=(w,S)=>Oh(S+f[w==="y"?"top":"left"],S,S-f[w==="y"?"bottom":"right"]);s&&(h=b(g,h)),a&&(y=b(m,y));let x=d.fn({...t,[g]:h,[m]:y});return{...x,data:{x:x.x-n,y:x.y-o,enabled:{[g]:s,[m]:a}}}}}},HM=function(e){return e===void 0&&(e={}),{options:e,fn(t){var n,o;let{x:r,y:i,placement:s,rects:a,middlewareData:d}=t,{offset:c=0,mainAxis:u=!0,crossAxis:f=!0}=ji(e,t),m={x:r,y:i},g=Po(s),h=Lh(g),y=m[h],b=m[g],x=ji(c,t),w=typeof x=="number"?{mainAxis:x,crossAxis:0}:{mainAxis:(n=x.mainAxis)!=null?n:0,crossAxis:(o=x.crossAxis)!=null?o:0};if(u){let _=h==="y"?"height":"width",R=a.reference[h]-a.floating[_]+w.mainAxis,C=a.reference[h]+a.reference[_]-w.mainAxis;y<R?y=R:y>C&&(y=C)}if(f){var S,v;let _=h==="y"?"width":"height",R=DM.has(Dn(s)),C=a.reference[g]-a.floating[_]+(R&&((S=d.offset)==null?void 0:S[g])||0)+(R?0:w.crossAxis),N=a.reference[g]+a.reference[_]+(R?0:((v=d.offset)==null?void 0:v[g])||0)-(R?w.crossAxis:0);b<C?b=C:b>N&&(b=N)}return{[h]:y,[g]:b}}}},FM=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:n,rects:o,platform:r,elements:i}=t,{apply:s=()=>{},...a}=ji(e,t),d=await r.detectOverflow(t,a),c=Dn(n),u=Ko(n),f=Po(n)==="y",{width:m,height:g}=o.floating,h,y;c==="top"||c==="bottom"?(h=c,y=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(y=c,h=u==="end"?"top":"bottom");let b=g-d.top-d.bottom,x=m-d.left-d.right,w=Ba(g-d[h],b),S=Ba(m-d[y],x),v=t.middlewareData.shift,_=!v,R=w,C=S;v!=null&&v.enabled.x&&(C=x),v!=null&&v.enabled.y&&(R=b),_&&!u&&(f?C=m-2*si(d.left,d.right):R=g-2*si(d.top,d.bottom)),await s({...t,availableWidth:C,availableHeight:R});let N=await r.getDimensions(i.floating);return m!==N.width||g!==N.height?{reset:{rects:!0}}:{}}}}});function WM(e){let t=bn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o,a=Ha(n)!==i||Ha(o)!==s;return a&&(n=i,o=s),{width:n,height:o,$:a}}function n_(e){return je(e)?e:e.contextElement}function Pd(e){let t=n_(e);if(!Ke(t))return Fi(1);let n=t.getBoundingClientRect(),{width:o,height:r,$:i}=WM(t),s=(i?Ha(n.width):n.width)/o,a=(i?Ha(n.height):n.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}function $M(e){let t=tt(e);return!bh()||!t.visualViewport?Pne:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Ine(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===tt(e)}function oc(e,t,n,o){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=e.getBoundingClientRect(),i=n_(e),s=Fi(1);t&&(o?je(o)&&(s=Pd(o)):s=Pd(e));let a=Ine(i,n,o)?$M(i):Fi(0),d=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,u=r.width/s.x,f=r.height/s.y;if(i&&o){let m=tt(i),g=je(o)?tt(o):o,h=m,y=xh(h);for(;y&&g!==h;){let b=Pd(y),x=y.getBoundingClientRect(),w=bn(y),S=x.left+(y.clientLeft+parseFloat(w.paddingLeft))*b.x,v=x.top+(y.clientTop+parseFloat(w.paddingTop))*b.y;d*=b.x,c*=b.y,u*=b.x,f*=b.y,d+=S,c+=v,h=tt(y),y=xh(h)}}return Os({width:u,height:f,x:d,y:c})}function yb(e,t){let n=Pu(e).scrollLeft;return t?t.left+n:oc(Di(e)).left+n}function GM(e,t){let n=e.getBoundingClientRect(),o=n.left+t.scrollLeft-yb(e,n),r=n.top+t.scrollTop;return{x:o,y:r}}function Nne(e){let{elements:t,rect:n,offsetParent:o,strategy:r}=e,i=r==="fixed",s=Di(o),a=t?Tu(t.floating):!1;if(o===s||a&&i)return n;let d={scrollLeft:0,scrollTop:0},c=Fi(1),u=Fi(0),f=Ke(o);if((f||!i)&&((an(o)!=="body"||Ul(s))&&(d=Pu(o)),f)){let g=oc(o);c=Pd(o),u.x=g.x+o.clientLeft,u.y=g.y+o.clientTop}let m=s&&!f&&!i?GM(s,d):Fi(0);return{width:n.width*c.x,height:n.height*c.y,x:n.x*c.x-d.scrollLeft*c.x+u.x+m.x,y:n.y*c.y-d.scrollTop*c.y+u.y+m.y}}function Mne(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Ane(e){let t=Pu(e),n=e.ownerDocument.body,o=si(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),r=si(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),i=-t.scrollLeft+yb(e),s=-t.scrollTop;return bn(n).direction==="rtl"&&(i+=si(e.clientWidth,n.clientWidth)-o),{width:o,height:r,x:i,y:s}}function Lne(e,t,n){n===void 0&&(n="viewport");let o=n==="layoutViewport",r=tt(e),i=Di(e),s=r.visualViewport,a=i.clientWidth,d=i.clientHeight,c=0,u=0;if(s){let m=!bh()||t==="fixed";o?m||(c=-s.offsetLeft,u=-s.offsetTop):(a=s.width,d=s.height,m&&(c=s.offsetLeft,u=s.offsetTop))}if(yb(i)<=0){let m=i.ownerDocument,g=m.body,h=getComputedStyle(g),y=m.compatMode==="CSS1Compat"&&parseFloat(h.marginLeft)+parseFloat(h.marginRight)||0,b=Math.abs(i.clientWidth-g.clientWidth-y),x=getComputedStyle(i).scrollbarGutter==="stable both-edges"?b/2:b;x<=One&&(a-=x)}return{width:a,height:d,x:c,y:u}}function Dne(e,t){let n=oc(e,!0,t==="fixed"),o=n.top+e.clientTop,r=n.left+e.clientLeft,i=Pd(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,d=r*i.x,c=o*i.y;return{width:s,height:a,x:d,y:c}}function zM(e,t,n){let o;if(t==="viewport"||t==="layoutViewport")o=Lne(e,n,t);else if(t==="document")o=Ane(Di(e));else if(je(t))o=Dne(t,n);else{let r=$M(e);o={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Os(o)}function Vne(e,t){let n=t.get(e);if(n)return n;let o=La(e,[],!1).filter(a=>je(a)&&an(a)!=="body"),r=null,i=bn(e).position==="fixed",s=i?Li(e):e;for(;je(s)&&!Vi(s);){let a=bn(s),d=hh(s),c=r?r.position:i?"fixed":"";!d&&(c==="fixed"||c==="absolute"&&a.position==="static")?o=o.filter(f=>f!==s):r=a,s=Li(s)}return t.set(e,o),o}function Bne(e){let{element:t,boundary:n,rootBoundary:o,strategy:r}=e,s=[...n==="clippingAncestors"?Tu(t)?[]:Vne(t,this._c):[].concat(n),o],a=zM(t,s[0],r),d=a.top,c=a.right,u=a.bottom,f=a.left;for(let m=1;m<s.length;m++){let g=zM(t,s[m],r);d=si(g.top,d),c=Ba(g.right,c),u=Ba(g.bottom,u),f=si(g.left,f)}return{width:c-f,height:u-d,x:f,y:d}}function Hne(e){let{width:t,height:n}=WM(e);return{width:t,height:n}}function Fne(e,t,n){let o=Ke(t),r=Di(t),i=n==="fixed",s=oc(e,!0,i,t),a={scrollLeft:0,scrollTop:0},d=Fi(0);if((o||!i)&&((an(t)!=="body"||Ul(r))&&(a=Pu(t)),o)){let m=oc(t,!0,i,t);d.x=m.x+t.clientLeft,d.y=m.y+t.clientTop}!o&&r&&(d.x=yb(r));let c=r&&!o&&!i?GM(r,a):Fi(0),u=s.left+a.scrollLeft-d.x-c.x,f=s.top+a.scrollTop-d.y-c.y;return{x:u,y:f,width:s.width,height:s.height}}function t_(e){return bn(e).position==="static"}function UM(e,t){if(!Ke(e)||bn(e).position==="fixed")return null;if(t)return t(e);let n=e.offsetParent;return Di(e)===n&&(n=n.ownerDocument.body),n}function qM(e,t){let n=tt(e);if(Tu(e))return n;if(!Ke(e)){let r=Li(e);for(;r&&!Vi(r);){if(je(r)&&!t_(r))return r;r=Li(r)}return n}let o=UM(e,t);for(;o&&b4(o)&&t_(o);)o=UM(o,t);return o&&Vi(o)&&t_(o)&&!hh(o)?n:o||x4(e)||n}function zne(e){return bn(e).direction==="rtl"}function YM(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Une(e,t,n){let o=null,r,i=Di(e);function s(){var u;clearTimeout(r),(u=o)==null||u.disconnect(),o=null}function a(u,f){u===void 0&&(u=!1),f===void 0&&(f=1),s();let m=e.getBoundingClientRect(),{left:g,top:h,width:y,height:b}=m;if(u||t(),!y||!b)return;let x=Bu(h),w=Bu(i.clientWidth-(g+y)),S=Bu(i.clientHeight-(h+b)),v=Bu(g),R={rootMargin:-x+"px "+-w+"px "+-S+"px "+-v+"px",threshold:si(0,Ba(1,f))||1},C=!0;function N(P){let L=P[0].intersectionRatio;if(!YM(m,e.getBoundingClientRect()))return a();if(L!==f){if(!C)return a();L?a(!1,L):r=setTimeout(()=>{a(!1,1e-7)},1e3)}C=!1}try{o=new IntersectionObserver(N,{...R,root:i.ownerDocument})}catch{o=new IntersectionObserver(N,R)}o.observe(e)}let d=tt(e),c=()=>a(n);return d.addEventListener("resize",c),a(!0),()=>{d.removeEventListener("resize",c),s()}}function tf(e,t,n,o){o===void 0&&(o={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,c=n_(e),u=r||i?[...c?La(c):[],...t?La(t):[]]:[];u.forEach(x=>{r&&x.addEventListener("scroll",n),i&&x.addEventListener("resize",n)});let f=c&&a?Une(c,n,i):null,m=-1,g=null;s&&(g=new ResizeObserver(x=>{let[w]=x;w&&w.target===c&&g&&t&&(g.unobserve(t),cancelAnimationFrame(m),m=requestAnimationFrame(()=>{var S;(S=g)==null||S.observe(t)})),n()}),c&&!d&&g.observe(c),t&&g.observe(t));let h,y=d?oc(e):null;d&&b();function b(){let x=oc(e);y&&!YM(y,x)&&n(),y=x,h=requestAnimationFrame(b)}return n(),()=>{var x;u.forEach(w=>{r&&w.removeEventListener("scroll",n),i&&w.removeEventListener("resize",n)}),f?.(),(x=g)==null||x.disconnect(),g=null,d&&cancelAnimationFrame(h)}}var Pne,One,jne,ef,KM,XM,ZM,JM,QM,wb,o_=p(()=>{"use strict";jM();Ls();At();Pne=Fi(0);One=25;jne=async function(e){let t=this.getOffsetParent||qM,n=this.getDimensions,o=await n(e.floating);return{reference:Fne(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};ef={convertOffsetParentRelativeRectToViewportRelativeRect:Nne,getDocumentElement:Di,getClippingRect:Bne,getOffsetParent:qM,getElementRects:jne,getClientRects:Mne,getDimensions:Hne,getScale:Pd,isElement:je,isRTL:zne};KM=VM,XM=BM,ZM=LM,JM=FM,QM=HM,wb=(e,t,n)=>{let o=new Map,r=n??{},i={...ef,...r.platform,_c:o};return OM(e,t,{...r,platform:i})}});function Sb(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let n,o,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(n=e.length,n!==t.length)return!1;for(o=n;o--!==0;)if(!Sb(e[o],t[o]))return!1;return!0}if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(o=n;o--!==0;)if(!{}.hasOwnProperty.call(t,r[o]))return!1;for(o=n;o--!==0;){let i=r[o];if(!(i==="_owner"&&e.$$typeof)&&!Sb(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function oA(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function eA(e,t){let n=oA(e);return Math.round(t*n)/n}function r_(e){let t=pn.useRef(e);return vb(()=>{t.current=e}),t}function rA(e){e===void 0&&(e={});let{placement:t="bottom",strategy:n="absolute",middleware:o=[],platform:r,elements:{reference:i,floating:s}={},transform:a=!0,whileElementsMounted:d,open:c}=e,[u,f]=pn.useState({x:0,y:0,strategy:n,placement:t,middlewareData:{},isPositioned:!1}),[m,g]=pn.useState(o);Sb(m,o)||g(o);let[h,y]=pn.useState(null),[b,x]=pn.useState(null),w=pn.useCallback(V=>{V!==R.current&&(R.current=V,y(V))},[]),S=pn.useCallback(V=>{V!==C.current&&(C.current=V,x(V))},[]),v=i||h,_=s||b,R=pn.useRef(null),C=pn.useRef(null),N=pn.useRef(u),P=d!=null,L=r_(d),k=r_(r),I=r_(c),A=pn.useCallback(()=>{if(!R.current||!C.current)return;let V={placement:t,strategy:n,middleware:m};k.current&&(V.platform=k.current),wb(R.current,C.current,V).then(B=>{let D={...B,isPositioned:I.current!==!1};M.current&&!Sb(N.current,D)&&(N.current=D,nA.flushSync(()=>{f(D)}))})},[m,t,n,k,I]);vb(()=>{c===!1&&N.current.isPositioned&&(N.current.isPositioned=!1,f(V=>({...V,isPositioned:!1})))},[c]);let M=pn.useRef(!1);vb(()=>(M.current=!0,()=>{M.current=!1}),[]),vb(()=>{if(v&&(R.current=v),_&&(C.current=_),v&&_){if(L.current)return L.current(v,_,A);A()}},[v,_,A,L,P]);let E=pn.useMemo(()=>({reference:R,floating:C,setReference:w,setFloating:S}),[w,S]),O=pn.useMemo(()=>({reference:v,floating:_}),[v,_]),F=pn.useMemo(()=>{let V={position:n,left:0,top:0};if(!O.floating)return V;let B=eA(O.floating,u.x),D=eA(O.floating,u.y);return a?{...V,transform:"translate("+B+"px, "+D+"px)",...oA(O.floating)>=1.5&&{willChange:"transform"}}:{position:n,left:B,top:D}},[n,a,O.floating,u.x,u.y]);return pn.useMemo(()=>({...u,update:A,refs:E,elements:O,floatingStyles:F}),[u,A,E,O,F])}var pn,tA,nA,$ne,Gne,vb,i_,s_,a_,l_,c_,d_=p(()=>{"use strict";o_();o_();pn=l(H(),1),tA=l(H(),1),nA=l(vr(),1),$ne=typeof document<"u",Gne=function(){},vb=$ne?tA.useLayoutEffect:Gne;i_=(e,t)=>{let n=KM(e);return{name:n.name,fn:n.fn,options:[e,t]}},s_=(e,t)=>{let n=XM(e);return{name:n.name,fn:n.fn,options:[e,t]}},a_=(e,t)=>({fn:QM(e).fn,options:[e,t]}),l_=(e,t)=>{let n=ZM(e);return{name:n.name,fn:n.fn,options:[e,t]}},c_=(e,t)=>{let n=JM(e);return{name:n.name,fn:n.fn,options:[e,t]}}});var Xo=p(()=>{"use strict";tN();LN();$h();DN();BN();HN();SM();_M();kM();CM();TM();PM();NM();d_()});function iA({store:e,parentContext:t,isDrawer:n}){let o=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),a=e.useState("popupElement"),d=e.useState("floatingRootContext"),[c,u]=p_.useState(0),[f,m]=p_.useState(0),g=c===0,h=ec(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(y){if(!e.context.outsidePressEnabledRef.current||"button"in y&&y.button!==0)return!1;if("touches"in y){if(y.type==="touchend"){if(y.changedTouches.length!==1||y.touches.length!==0)return!1}else if(y.touches.length!==1)return!1}let b=mt(y);if(g&&!i){if(s){let x=e.context.internalBackdropRef.current,w=e.context.backdropRef.current;return x||w?x===b||w===b||_e(b,a)&&!b?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:g});return _h(o&&s===!0,a),e.useContextCallback("onNestedDialogOpen",(y,b)=>{!e.select("open")&&!e.select("mounted")||(u(y),m(b))}),K(()=>{!o&&!r&&(u(0),m(0))},[o,r]),K(()=>(t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(c+1,f+(n?1:0)),()=>{t?.onNestedDialogOpen&&o&&t.onNestedDialogOpen(0,0)}),[n,o,c,f,t]),Qh(e,{activeTriggerProps:h.reference,inactiveTriggerProps:h.trigger,popupProps:h.floating,nestedOpenDialogCount:c,nestedOpenDrawerCount:f}),null}var p_,sA=p(()=>{"use strict";"use client";p_=l(H(),1);Fe();oS();Xo();Hs();Ir()});function Cn(e){let t=_b.useContext(u_);if(!e&&t===void 0)throw new Error(ot(27));return t}var _b,u_,$i=p(()=>{"use strict";"use client";gn();_b=l(H(),1),u_=_b.createContext(void 0)});var Id,f_=p(()=>{"use strict";Rd();Id=class extends Pr{setState(t){}update(t){}set(t,n){}notifyAll(){}}});function lA(){let e=new Ui;return new Id(Object.freeze(cA(void 0,e)),Object.freeze(dA(e)),aA)}function cA(e,t,n,o=!1){return{...lb(t,n,o),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function dA(e){return{popupRef:kb.createRef(),backdropRef:kb.createRef(),internalBackdropRef:kb.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var kb,aA,Rb,m_=p(()=>{"use strict";kb=l(H(),1);Rd();f_();Ir();aA={...cb,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Rb=class extends Pr{constructor(t,n,o){let r=new Ui,i=cA(t,r,n,o);super(i,dA(r),aA)}setOpen=(t,n)=>{n.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&n.trigger==null&&this.state.activeTriggerId!=null&&(n.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,n),!n.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,n),this.update(NS(this.state,t,n.trigger)))}}});function uA(e,t){let{children:n,open:o,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:a=!1,modal:d=!0,actionsRef:c,handle:u,triggerId:f,defaultTriggerId:m=null}=t,g=e==="drawer",h=e==="alert-dialog",y=h?!0:d,b=h||a,x=h?"alertdialog":"dialog",w=Cn(!0),S=w!=null,v={modal:y,disablePointerDismissal:b,nested:S,role:x},_=Yh((k,I)=>new Rb({open:r,openProp:o,activeTriggerId:m,triggerIdProp:f,...v},k,I),!0);_.useControlledProp("openProp",o),_.useControlledProp("triggerIdProp",f),_.useSyncedValues(v),_.useContextCallback("onOpenChange",i),_.useContextCallback("onOpenChangeComplete",s);let R=_.useState("open"),C=_.useState("mounted"),N=_.useState("payload");qN(_,R),Zh(_);let{forceUnmount:P}=Jh(R,_);pA.useImperativeHandle(c,()=>({unmount:P,close:()=>_.setOpen(!1,Re(xe.imperativeAction))}),[P,_]);let L=R||C||u!=null;return(0,nf.jsxs)(u_.Provider,{value:_,children:[u&&(0,nf.jsx)(Kh,{handle:u,store:_}),L&&(0,nf.jsx)(iA,{store:_,parentContext:w?.context,isDrawer:g}),typeof n=="function"?n({payload:N}):n]})}var pA,nf,fA=p(()=>{"use strict";"use client";pA=l(H(),1);sA();$i();m_();Dt();Vt();Ir();nf=l(T(),1)});var mA,gA,hA=p(()=>{"use strict";"use client";mA=l(H(),1);$i();Ye();Ce();gA=mA.forwardRef(function(t,n){let{render:o,className:r,style:i,forceRender:s=!1,...a}=t,d=Cn(),c=d.useState("open"),u=d.useState("nested"),f=d.useState("mounted"),m=d.useState("transitionStatus");return ve("div",t,{state:{open:c,transitionStatus:m},ref:[d.context.backdropRef,n],stateAttributesMapping:md,props:[{role:"presentation",hidden:!f,style:{userSelect:"none",WebkitUserSelect:"none"}},a],enabled:s||!u})})});var bA,xA,yA=p(()=>{"use strict";"use client";bA=l(H(),1);$i();Ye();Iu();Dt();Vt();xA=bA.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,...d}=t,c=Cn(),u=c.useState("open"),{getButtonProps:f,buttonRef:m}=qo({disabled:s,native:a}),g={disabled:s};function h(y){u&&c.setOpen(!1,Re(xe.closePress,y.nativeEvent))}return ve("button",t,{state:g,ref:[n,m],props:[{onClick:h},d,f]})})});var wA,vA,SA=p(()=>{"use strict";"use client";wA=l(H(),1);$i();Ye();Eo();vA=wA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Cn(),c=Mt(s);return d.useSyncedValueWithCleanup("descriptionElementId",c),ve("p",t,{ref:n,props:[{id:c},a]})})});function Eb(){let e=Cb.useContext(g_);if(e===void 0)throw new Error(ot(26));return e}var Cb,g_,Tb=p(()=>{"use strict";"use client";gn();Cb=l(H(),1),g_=Cb.createContext(void 0)});function qne(e){return Ke(e)&&e.tagName==="INPUT"}function b_(e){return!!(qne(e)&&e.selectionStart!=null||Ke(e)&&e.tagName==="TEXTAREA")}function x_(e,t,n,o){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,a=e.clientHeight<e.scrollHeight;if(s&&o!=="vertical"){let d=_A(e,t,"left"),c=Pb(e),u=Pb(t);n==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-c.scrollPaddingLeft)),n==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+c.scrollPaddingLeft?r=d-u.scrollMarginLeft-c.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-c.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+c.scrollPaddingRight))}if(a&&o!=="horizontal"){let d=_A(e,t,"top"),c=Pb(e),u=Pb(t);d-u.scrollMarginTop<e.scrollTop+c.scrollPaddingTop?i=d-u.scrollMarginTop-c.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-c.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+c.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function _A(e,t,n){let o=n==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[o],t.offsetParent!==e);)t=t.offsetParent;return r}function Pb(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var Ib,Nb,Mb,Ab,Ob,Lb,Nd,h_,kA,of=p(()=>{"use strict";At();Hs();Ib="ArrowUp",Nb="ArrowDown",Mb="ArrowLeft",Ab="ArrowRight",Ob="Home",Lb="End",Nd=new Set([Ib,Nb,Mb,Ab,Ob,Lb]),h_="Shift",kA=[h_,"Control","Alt","Meta"]});var RA,Db=p(()=>{"use strict";RA="--nested-dialogs"});var Q0e,eSe,tSe,nSe,CA,Vb=p(()=>{"use strict";Ce();Q0e=j.open,eSe=j.closed,tSe=j.startingStyle,nSe=j.endingStyle,CA="data-nested-dialog-open"});var Bb,v_=p(()=>{"use strict";sn();Ce();Vb();Bb={...ri,...Co,nestedDialogOpen(e){return e?{[CA]:""}:null}}});var EA,TA,PA,IA=p(()=>{"use strict";"use client";EA=l(H(),1);Xo();$i();Ye();Tb();Aa();of();Ir();Db();v_();TA=l(T(),1),PA=EA.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,initialFocus:a,...d}=t,c=Cn(),u=c.useState("descriptionElementId"),f=c.useState("disablePointerDismissal"),m=c.useState("floatingRootContext"),g=c.useState("popupProps"),h=c.useState("modal"),y=c.useState("mounted"),b=c.useState("nested"),x=c.useState("nestedOpenDialogCount"),w=c.useState("open"),S=c.useState("openMethod"),v=c.useState("titleElementId"),_=c.useState("transitionStatus"),R=c.useState("role"),C=m.useState("floatingId");Eb(),Ro({open:w,ref:c.context.popupRef,onComplete(){w&&c.context.onOpenChangeComplete?.(!0)}});let N=a===void 0?$N(c.context.popupRef):a,P=x>0,L=c.useStateSetter("popupElement"),I=ve("div",t,{state:{open:w,nested:b,transitionStatus:_,nestedDialogOpen:P},props:[g,{id:C,"aria-labelledby":v,"aria-describedby":u,role:R,...Sd,hidden:!y,onKeyDown(A){Nd.has(A.key)&&A.stopPropagation()},style:{[RA]:x}},d],ref:[n,c.context.popupRef,L],stateAttributesMapping:Bb});return(0,TA.jsx)(qu,{context:m,openInteractionType:S,disabled:!y,closeOnFocusOut:!f,initialFocus:N,returnFocus:s,modal:h!==!1,restoreFocus:"popup",children:I})})});function Md(e){return id(19)?e:e?"true":void 0}var Hb=p(()=>{"use strict";eh()});var NA,MA,Fb,S_=p(()=>{"use strict";NA=l(H(),1),MA=l(T(),1),Fb=NA.forwardRef(function(t,n){let{cutout:o,...r}=t,i;if(o){let s=o.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,MA.jsx)("div",{ref:n,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var AA,rf,OA,LA=p(()=>{"use strict";"use client";AA=l(H(),1);Hb();Xo();$i();Tb();S_();rf=l(T(),1),OA=AA.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t,i=Cn(),s=i.useState("mounted"),a=i.useState("modal"),d=i.useState("open");return s||o?(0,rf.jsx)(g_.Provider,{value:o,children:(0,rf.jsxs)($u,{ref:n,...r,children:[s&&a===!0&&(0,rf.jsx)(Fb,{ref:i.context.internalBackdropRef,inert:Md(!d)}),t.children]})}):null})});var DA,VA,BA=p(()=>{"use strict";"use client";DA=l(H(),1);$i();Ye();Eo();VA=DA.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,d=Cn(),c=Mt(s);return d.useSyncedValueWithCleanup("titleElementId",c),ve("h2",t,{ref:n,props:[{id:c},a]})})});function HA(e){let t=sf.useRef(""),n=sf.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:sf.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:n}}var sf,FA=p(()=>{"use strict";"use client";sf=l(H(),1)});function Gi(e,t){let n=jA.useRef(e),o=oe(t);K(()=>{n.current!==e&&o(n.current),n.current=e},[e,o])}var jA,Ad=p(()=>{"use strict";"use client";jA=l(H(),1);Fe();dt()});function __(e,t){let n=oe((i,s)=>{(typeof e=="function"?e():e)||t(s||(St.os.ios?"touch":""))}),{onClick:o,onPointerDown:r}=HA(n);return af.useMemo(()=>({onClick:o,onPointerDown:r}),[o,r])}function zA(e){let[t,n]=af.useState(null),o=__(e,n);return Gi(e,r=>{r&&!e&&n(null)}),af.useMemo(()=>({openMethod:t,triggerProps:o}),[t,o])}var af,k_=p(()=>{"use strict";"use client";af=l(H(),1);dt();FA();Rr();Ad()});var UA,WA,$A=p(()=>{"use strict";"use client";gn();UA=l(H(),1);kd();$i();wh();Ye();Ce();Zl();Ir();Eo();Xo();k_();WA=nb(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,nativeButton:a=!0,id:d,payload:c,handle:u,...f}=t,m=Cn(!0),h=db(u)??m;if(!h)throw new Error(ot(79));let y=Mt(d),b=h.useState("floatingRootContext"),x=h.useState("isOpenedByTrigger",y),w=h.useState("triggerPopupId",y),S=UA.useRef(null),{registerTrigger:v,isMountedByThisTrigger:_}=Xh(y,S,h,{payload:c}),{getButtonProps:R,buttonRef:C}=qo({disabled:s,native:a}),N=Ku(b),P=__(()=>h.select("open"),I=>{h.set("openMethod",I)}),L={disabled:s,open:x},k=h.useState("triggerProps",_);return ve("button",t,{state:L,ref:[C,n,v,S],props:[N.reference,k,P,{[Uh]:"",id:y,"aria-haspopup":"dialog","aria-expanded":x,"aria-controls":w},f,R],stateAttributesMapping:fd})})});var GA,qA,YA=p(()=>{"use strict";"use client";GA=l(H(),1);Ye();$i();Tb();v_();qA=GA.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Eb(),c=Cn(),u=c.useState("open"),f=c.useState("nested"),m=c.useState("transitionStatus"),g=c.useState("nestedOpenDialogCount"),h=c.useState("mounted"),y=c.useStateSetter("viewportElement"),b=g>0;return ve("div",t,{enabled:d||h,state:{open:u,nested:f,transitionStatus:m,nestedDialogOpen:b},ref:[n,y],stateAttributesMapping:Bb,props:[{role:"presentation",hidden:!h,style:{pointerEvents:u?void 0:"none"},children:s},a]})})});function KA(){return new lf}var lf,XA=p(()=>{"use strict";m_();Dt();Vt();Gh();lf=class extends vd{constructor(){super(lA(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let n=this.attachedStore;n!==null&&(n.set("payload",t),n.setOpen(!0,Re(xe.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var ZA=p(()=>{"use strict"});var s_e,a_e,l_e,c_e,R_=p(()=>{"use strict";Ce();s_e=j.open,a_e=j.closed,l_e=j.startingStyle,c_e=j.endingStyle});var jb=p(()=>{"use strict"});var p_e,QA=p(()=>{"use strict";Ce();p_e=We.popupOpen});var f_e,m_e,g_e,h_e,E_=p(()=>{"use strict";Ce();f_e=j.open,m_e=j.closed,g_e=j.startingStyle,h_e=j.endingStyle});var t6=p(()=>{"use strict";ZA();R_();jb();Db();Vb();QA();E_()});function o6(e){let t=n6.useRef(!0);t.current&&(t.current=!1,e())}var n6,r6=p(()=>{"use strict";"use client";n6=l(H(),1)});function i6(e,t,n=Object.is){let{length:o}=e;if(o!==t.length)return!1;for(let r=0;r<o;r+=1)if(!n(e[r],t[r]))return!1;return!0}var s6=p(()=>{"use strict"});function Fs(e,t,n){return e==null||t==null?Object.is(e,t):n(e,t)}function a6(e,t,n){return Array.isArray(e)&&Array.isArray(t)?!i6(e,t,(o,r)=>Fs(o,r,n)):e!==t}function T_(e,t,n){return e?e.some(o=>o===void 0?!1:Fs(t,o,n)):!1}function cf(e,t,n){return e?e.findIndex(o=>o===void 0?!1:Fs(o,t,n)):-1}function Xne(e,t){if(t!==P_)return o=>T_(e,o,t);let n=new Set(e);return n.delete(void 0),o=>n.has(o)&&(o!==0||e.some(r=>Object.is(o,r)))}function I_(e,t,n,o){let r=o&&Array.isArray(t)?e.findIndex(Xne(t,n)):cf(e,t,n);return r===-1?null:r}function l6(e,t,n,o,r,i){return T_(o,t,r)?i!=null&&e>i&&T_(o,n[i],r)?i:e:e===i?I_(n,o,r,!0):i}function c6(e,t,n){return e.filter(o=>!Fs(t,o,n))}var P_,df=p(()=>{"use strict";s6();P_=(e,t)=>Object.is(e,t)});function zb(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var d6=p(()=>{"use strict"});function Zne(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function f6(e){return Zne(e?.[0])}function Jne(e){return f6(e)?e.flatMap(t=>t.items):e}function m6(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(f6(t)){for(let n of t)for(let o of n.items)if(o&&o.value==null&&o.label!=null)return!0;return!1}for(let n of t)if(n&&n.value==null&&n.label!=null)return!0;return!1}function N_(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return zb(e)}function Wa(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?zb(e.value):zb(e)}function M_(e,t,n){function o(){return N_(e,n)}if(n&&e!=null)return n(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??o();if(Array.isArray(t)){let i=Jne(t);if(e==null||typeof e!="object"){let s=i.find(a=>a.value===e);return s&&s.label!=null?s.label:o()}if("value"in e){let s=i.find(a=>a&&a.value===e.value);if(s&&s.label!=null)return s.label}}return o()}function g6(e,t,n){return e.reduce((o,r,i)=>(i>0&&o.push(", "),o.push((0,u6.jsx)(p6.Fragment,{children:M_(r,t,n)},i)),o),[])}var p6,u6,Ub=p(()=>{"use strict";"use client";p6=l(H(),1);d6();u6=l(T(),1)});var h6,b6,A_=p(()=>{"use strict";h6="data-valid",b6="data-invalid"});var rc,Qne,y6,un,Zo=p(()=>{"use strict";A_();rc={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},Qne={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},y6={disabled:!1,...Qne},un={valid(e){return e===null?null:e?{[h6]:""}:{[b6]:""}}}});function Ot(e=!0){let t=Wb.useContext(O_);if(t.setValidityData===Je&&!e)throw new Error(ot(28));return t}var Wb,eoe,O_,uo=p(()=>{"use strict";"use client";gn();Wb=l(H(),1);$t();cd();Zo();eoe={invalid:void 0,name:void 0,validityData:{state:rc,errors:[],error:"",value:"",initialValue:null},setValidityData:Je,disabled:void 0,setTouched:Je,setDirty:Je,setFilled:Je,setFocused:Je,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:y6,registerFieldControl:Je,validation:{getValidationProps:(e,t=Qe)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Je,getInputControl:()=>null,commit:async()=>{},change:Je}},O_=Wb.createContext(eoe)});function $a(e,t,n,o,r=!0,i){let{registerFieldControl:s}=Ot(),a=ft(()=>Symbol());K(()=>{let d=a.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:o,id:t,name:i,value:n})},[e,r,o,t,i,s,a,n]),K(()=>{let d=a.current;return()=>{s(d,void 0)}},[s,a])}var pf=p(()=>{"use strict";"use client";Fe();Wn();uo()});function Kn(){return $b.useContext(toe)}var $b,toe,js=p(()=>{"use strict";"use client";$b=l(H(),1);cd();toe=$b.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Je,validationMode:"onSubmit",submitCountRef:{current:0}})});function Xt(){return Gb.useContext(L_)}var Gb,L_,Nr=p(()=>{"use strict";"use client";Gb=l(H(),1);cd();L_=Gb.createContext({controlId:void 0,registerControlId:Je,resetControlId:Je,labelId:void 0,setLabelId:Je,messageIds:[],setMessageIds:Je,getDescriptionProps:e=>e})});function Ga(e={}){let{id:t,enabled:n=!0}=e,{controlId:o,registerControlId:r,resetControlId:i}=Xt(),s=Mt(),a=ft(()=>Symbol()),d=D_.useRef(!1),c=D_.useRef(!1),u=oe(()=>{!d.current||r===Je||(d.current=!1,r(a.current,void 0))});return K(()=>{if(!n||r===Je){u();return}let f;if(t!==void 0)c.current=!0,f=t;else if(c.current)f=s;else{i();return}if(f===void 0){u();return}d.current=!0,r(a.current,f)},[t,n,r,i,s,a,u]),K(()=>u,[u]),(n?o:void 0)??t??s}var D_,uf=p(()=>{"use strict";"use client";D_=l(H(),1);Fe();dt();Wn();cd();Eo();Nr()});function qi(){return qb.useContext(V_)?.direction??"ltr"}var qb,V_,Od=p(()=>{"use strict";"use client";qb=l(H(),1),V_=qb.createContext(void 0)});var Y_e,K_e,B_=p(()=>{"use strict";Ce();Y_e=We.popupOpen,K_e=We.pressed});function Ld(e,t,n){let{setFocused:o,focusOwnerRef:r}=Ot(),i=oe(s=>{(s?!e:r.current===i)&&(r.current=s&&i,n?.(s),o(s))});return K(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Yb=p(()=>{"use strict";"use client";Fe();dt();uo()});function v6(e,t){let n=noe(t);return e.clientX>=n.left-Kb&&e.clientX<=n.right+Kb&&e.clientY>=n.top-Kb&&e.clientY<=n.bottom+Kb}function noe(e){let t=e.getBoundingClientRect(),n=tt(e);if(St.env.jsdom)return t;let o=n.getComputedStyle(e,"::before"),r=n.getComputedStyle(e,"::after");if(!(o.content!=="none"||r.content!=="none"))return t;let s=parseFloat(o.width)||0,a=parseFloat(o.height)||0,d=parseFloat(r.width)||0,c=parseFloat(r.height)||0,u=Math.max(t.width,s,d),f=Math.max(t.height,a,c),m=u-t.width,g=f-t.height;return{left:t.left-m/2,right:t.right+m/2,top:t.top-g/2,bottom:t.bottom+g/2}}var Kb,S6=p(()=>{"use strict";xn();Rr();Kb=5});function _6(e){return e==null?void 0:`${e}-label`}function k6(e,t){return e??t}var H_=p(()=>{"use strict";"use client"});function R6(e){let{nodeId:t,externalTree:n,rootContext:o}=e,r=o.useState("referenceElement"),i=o.useState("floatingElement"),s=o.useState("domReferenceElement"),a=o.useState("open"),d=o.useState("floatingId"),[c,u]=Mr.useState(null),f=Mr.useRef(null),m=Tr(n),g=Mr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),h=rA({...e,elements:{...g,...c&&{reference:c}}}),y=Mr.useCallback(S=>{let v=je(S)?{getBoundingClientRect:()=>S.getBoundingClientRect(),getClientRects:()=>S.getClientRects(),contextElement:S}:S;u(v),h.refs.setReference(v)},[h.refs]),b=Mr.useMemo(()=>({...h.refs,setPositionReference:y,domReference:f}),[h.refs,y]),x=Mr.useMemo(()=>({...h.elements,domReference:s}),[h.elements,s]),w=Mr.useMemo(()=>({...h,dataRef:o.context.dataRef,open:a,onOpenChange:o.setOpen,events:o.context.events,floatingId:d,refs:b,elements:x,nodeId:t,rootStore:o}),[h,b,x,t,o,a,d]);return K(()=>{s&&(f.current=s)},[s]),K(()=>{o.context.dataRef.current.floatingContext=w;let S=m?.nodesRef.current.find(v=>v.id===t);S&&(S.context=w)}),Mr.useMemo(()=>({...h,context:w,refs:b,elements:x,rootStore:o}),[h,b,x,w,o])}var Mr,C6=p(()=>{"use strict";"use client";Mr=l(H(),1);Fe();d_();At();Bs()});var ooe,E6,T6=p(()=>{"use strict";Ls();ooe=e=>({name:"arrow",options:e,async fn(t){let{x:n,y:o,placement:r,rects:i,platform:s,elements:a,middlewareData:d}=t,{element:c,padding:u=0}=ji(e,t)||{};if(c==null)return{};let f=Dh(u),m={x:n,y:o},g=Fu(r),h=Hu(g),y=await s.getDimensions(c),b=g==="y",x=b?"top":"left",w=b?"bottom":"right",S=b?"clientHeight":"clientWidth",v=i.reference[h]+i.reference[g]-m[g]-i.floating[h],_=m[g]-i.reference[g],R=a.floating[S]||i.floating[h],C=v/2-_/2,N=R/2-y[h]/2-1,P=Math.min(f[x],N),L=Math.min(f[w],N),k=P,I=R-y[h]-L,A=R/2-y[h]/2+C,M=Oh(k,A,I),E=!d.arrow&&Ko(r)!=null&&A!==M&&i.reference[h]/2-(A<k?P:L)-y[h]/2<0,O=E?A<k?A-k:A-I:0;return{[g]:m[g]+O,data:{[g]:M,centerOffset:A-M-O,...E&&{alignmentOffset:O}},reset:E}}}),E6=(e,t)=>{let{name:n,fn:o}=ooe(e);return{name:n,fn:o,options:[e,t]}}});var P6,I6=p(()=>{"use strict";P6={name:"hide",async fn(e){let{width:t,height:n,x:o,y:r}=e.rects.reference,i=t===0&&n===0&&o===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-n>=0||s.right-t>=0||s.bottom-n>=0||s.left-t>=0||i}}}}});var Dd,F_=p(()=>{"use strict";Dd={sideX:"left",sideY:"top"}});var Xb,Zb,N6,M6,A6,O6,L6,j_=p(()=>{"use strict";Xb="--available-width",Zb="--available-height",N6="--anchor-width",M6="--anchor-height",A6="--transform-origin",O6="--positioner-width",L6="--positioner-height"});function j6(e,t,n){let o=e==="inline-start"||e==="inline-end";return{top:"top",right:o?n?"inline-start":"inline-end":"right",bottom:"bottom",left:o?n?"inline-end":"inline-start":"left"}[t]}function H6(e,t,n){let{rects:o,placement:r}=e;return{side:j6(t,Dn(r),n),align:Ko(r)||"center",anchor:{width:o.reference.width,height:o.reference.height},positioner:{width:o.floating.width,height:o.floating.height}}}function Jb(e){return roe(e,R6)}function roe(e,t){let{anchor:n,positionMethod:o="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:a=0,collisionBoundary:d,collisionPadding:c=5,sticky:u=!1,arrowPadding:f=5,disableAnchorTracking:m=!1,inline:g,keepMounted:h=!1,floatingRootContext:y,mounted:b,collisionAvoidance:x,shift:w,nodeId:S,adaptiveOrigin:v,lazyFlip:_=!1,externalTree:R}=e,C=x.side||"flip",N=x.align||"flip",P=x.fallbackAxisSide||"end",L=w?.crossAxis??!1,k=w?.rootBoundary,I=typeof n=="function"?n:void 0,A=oe(I),M=I?A:n,E=vt(n),O=vt(b),V=qi()==="rtl",[B,D]=Jo.useState(null);!b&&B!==null&&D(null);let U=_==="placement",$=B?Dn(B):null,q=B&&U?Ko(B)||"center":null,z=$||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":V?"left":"right","inline-start":V?"right":"left"}[r],W=q||s,X=W==="center"?z:`${z}-${W}`,Q=c;typeof Q=="number"?Q={top:Q,right:Q,bottom:Q,left:Q}:Q&&(Q={top:Q.top||0,right:Q.right||0,bottom:Q.bottom||0,left:Q.left||0});let he=1,te=r==="bottom"?he:0,ye=r==="top"?he:0,ke=r==="right"?he:0,le=r==="left"?he:0,Se={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:Q},ie=Jo.useRef(null),ue=vt(i),de=vt(a),Y=typeof i!="function"?i:0,me=typeof a!="function"?a:0,Z=[];g&&Z.push(g),Z.push(i_(st=>{let rn=H6(st,r,V),dn=typeof ue.current=="function"?ue.current(rn):ue.current,Ut=typeof de.current=="function"?de.current(rn):de.current;return{mainAxis:dn,crossAxis:Ut,alignmentAxis:Ut}},[Y,me,V,r]));let we=N==="none"&&C!=="shift",J=!we&&(u||L||C==="shift"),pe=C==="none"?null:l_({...Se,padding:{top:Q.top+he+te,right:Q.right+he+le,bottom:Q.bottom+he+ye,left:Q.left+he+ke},mainAxis:!L&&C==="flip",crossAxis:N==="flip"?"alignment":!1,fallbackAxisSideDirection:P}),Ae=we?null:s_({...Se,rootBoundary:k,mainAxis:N!=="none",crossAxis:J,limiter:u||L?void 0:a_(st=>{if(!ie.current)return{};let{width:rn,height:dn}=ie.current.getBoundingClientRect(),Ut=Po(Dn(st.placement)),Un=Ut==="y"?rn:dn,Ln=Ut==="y"?Q.left+Q.right:Q.top+Q.bottom;return{offset:Un/2+Ln/2}})},[Se,u,L,k,Q,N]);C==="shift"||N==="shift"||W==="center"?Z.push(Ae,pe):Z.push(pe,Ae),Z.push(c_({...Se,apply({elements:{floating:st},availableWidth:rn,availableHeight:dn,rects:Ut}){if(!O.current)return;let Un=st.style;Un.setProperty(V6,`${rn}px`),Un.setProperty(B6,`${dn}px`);let Ln=tt(st).devicePixelRatio||1,{x:Pi,y:qe,width:_t,height:It}=Ut.reference,zo=(Math.round((Pi+_t)*Ln)-Math.round(Pi*Ln))/Ln,Uo=(Math.round((qe+It)*Ln)-Math.round(qe*Ln))/Ln;Un.setProperty(N6,`${zo}px`),Un.setProperty(M6,`${Uo}px`)}}),E6(st=>({element:ie.current||Le(st.elements.floating).createElement("div"),padding:ie.current?f:0}),[f]),{name:"transformOrigin",fn(st){let{elements:{floating:rn},middlewareData:dn,placement:Ut,platform:Un,rects:Ln,y:Pi}=st,qe=Dn(Ut),_t=Ko(Ut),It=Po(qe)==="y",zo=ie.current,Uo=typeof i=="function"?i(H6(st,r,V)):i,ei;if(!zo&&_t&&Math.abs(It?dn.shift?.x||0:dn.shift?.y||0)<=1)ei=_t==="start"===(It&&Un.isRTL?.(rn)===!0)?"100%":"0%";else{let Ca=It?dn.arrow?.x||0:dn.arrow?.y||0,ed=It?zo?.clientWidth||0:zo?.clientHeight||0;ei=`${Ca+ed/2}px`}let Wo=qe==="top"||qe==="left"?`calc(100% + ${Uo}px)`:`${-Uo}px`;return J&&It&&Math.abs(dn.shift?.y||0)>Uo&&(Wo=`${Ln.reference.y+Ln.reference.height/2-Pi}px`),rn.style.setProperty(A6,It?`${ei} ${Wo}`:`${Wo} ${ei}`),{}}},P6,v),K(()=>{!b&&y&&y.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[b,y]);let Ue=Jo.useMemo(()=>({ancestorScroll:!m,elementResize:!m&&typeof ResizeObserver<"u",layoutShift:!m&&typeof IntersectionObserver<"u"}),[m]),{refs:G,elements:re,x:se,y:ne,middlewareData:ge,update:Ze,placement:ut,context:et,isPositioned:bt,floatingStyles:ln}=t({rootContext:y,open:h?b:void 0,placement:X,middleware:Z,strategy:o,whileElementsMounted:h?void 0:(...st)=>tf(...st,Ue),nodeId:S,externalTree:R}),{sideX:jo,sideY:So}=ge.adaptiveOrigin||Dd,cn=bt?o:"fixed",ro=Jo.useMemo(()=>{let st;return bt?v?st={position:cn,[jo]:se,[So]:ne}:st={...ln,position:cn}:st={position:cn,top:0,left:0},st[V6]="100vw",st[B6]="100vh",bt||(st.opacity=0),st},[v,cn,jo,se,So,ne,ln,bt]),ct=Jo.useRef(null);K(()=>{if(!b)return;let st=E.current,rn=typeof st=="function"?st():st,Ut=(F6(rn)?rn.current:rn)||null||null;Ut!==ct.current&&(G.setPositionReference(Ut),ct.current=Ut)},[b,G,M,E]),Jo.useEffect(()=>{if(!b)return;let st=E.current;typeof st!="function"&&F6(st)&&st.current!==ct.current&&(G.setPositionReference(st.current),ct.current=st.current)},[b,G,M,E]),Jo.useEffect(()=>{if(h&&b&&re.reference&&re.floating)return tf(re.reference,re.floating,Ze,Ue)},[h,b,re,Ze,Ue]);let io=Dn(ut),Yt=j6(r,io,V),_o=Ko(ut)||"center",br=!!ge.hide?.referenceHidden;K(()=>{_&&b&&bt&&(io!==z||U&&_o!==W)&&D(ut)},[_,U,b,bt,ut,io,_o,z,W]);let xr=Jo.useMemo(()=>({position:"absolute",top:ge.arrow?.y,left:ge.arrow?.x}),[ge.arrow]),yr=ge.arrow?.centerOffset!==0;return Jo.useMemo(()=>({positionerStyles:ro,arrowStyles:xr,arrowRef:ie,arrowUncentered:yr,side:Yt,align:_o,physicalSide:io,anchorHidden:br,refs:G,context:et,isPositioned:bt,update:Ze}),[ro,xr,ie,yr,Yt,_o,io,br,G,et,bt,Ze])}function F6(e){return e!=null&&"current"in e}var Jo,V6,B6,z_=p(()=>{"use strict";"use client";Jo=l(H(),1);Ls();xn();Fe();Da();dt();Xo();C6();Od();T6();I6();F_();j_();V6=Xb,B6=Zb});function Vd(e){return e==="starting"?kN:Qe}var Qb=p(()=>{"use strict";$t();Zl()});function ex(e,t,{styles:n,transitionStatus:o,props:r,refs:i,hidden:s,inert:a=!1}){let d={...n};return a&&(d.pointerEvents="none"),ve("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},Vd(o),r],stateAttributesMapping:ri})}var U_=p(()=>{"use strict";"use client";Ce();Ye();Qb()});function U6(e,t,n,o){let[r,i]=z6.useState(!1);K(()=>{if(!e||!t||n==null){i(!1);return}let s=Le(n).documentElement.clientWidth,a=n.offsetWidth;i(s>0&&a>0&&a>=s-ioe)},[e,t,n]),_h(e&&(!t||r),o)}var z6,ioe,W6=p(()=>{"use strict";"use client";z6=l(H(),1);xn();oS();Fe();ioe=20});var $6,G6,q6=p(()=>{"use strict";"use client";$6=l(H(),1);Ye();G6=$6.forwardRef(function(t,n){let{className:o,render:r,orientation:i="horizontal",style:s,...a}=t;return ve("div",t,{state:{orientation:i},ref:n,props:[{role:"presentation"},a]})})});var Y6=p(()=>{"use strict"});var Hke,Fke,K6=p(()=>{"use strict";Ce();Hke=We.popupOpen,Fke=We.pressed});var X6=p(()=>{"use strict"});var zke,Uke,Wke,W_=p(()=>{"use strict";Ce();zke=We.popupOpen,Uke=j.startingStyle,Wke=j.endingStyle});var Z6=p(()=>{"use strict";W_()});var qke,Yke,Kke,Xke,$_=p(()=>{"use strict";Ce();qke=j.open,Yke=j.closed,Kke=j.startingStyle,Xke=j.endingStyle});var G_=p(()=>{"use strict"});var Jke,Qke,eRe,tRe,nRe,q_=p(()=>{"use strict";Ce();Jke=j.open,Qke=j.closed,eRe=j.anchorHidden,tRe=j.side,nRe=j.align});var rRe,iRe,sRe,aRe,lRe,cRe,dRe,Y_=p(()=>{"use strict";Ce();rRe=j.open,iRe=j.closed,sRe=j.startingStyle,aRe=j.endingStyle,lRe=j.side,cRe=j.align,dRe=j.anchorHidden});var uRe,fRe,mRe,gRe,K_=p(()=>{"use strict";Ce();uRe=j.open,fRe=j.closed,mRe=j.side,gRe=j.align});var o8=p(()=>{"use strict"});var r8=p(()=>{"use strict"});var qa=p(()=>{"use strict"});var i8=p(()=>{"use strict";Y6();K6();B_();X6();Z6();$_();G_();q_();Y_();K_();r8();qa()});var s8,X_,a8=p(()=>{"use strict";"use client";s8=l(H(),1);wh();Ye();X_=s8.forwardRef(function(t,n){let{render:o,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{getButtonProps:u,buttonRef:f}=qo({disabled:i,focusableWhenDisabled:s,native:a});return ve("button",t,{state:{disabled:i},ref:[n,f],props:[c,u]})})});var l8=p(()=>{"use strict"});var Z_=p(()=>{"use strict";a8();l8()});var c8=p(()=>{"use strict"});function nx(){return tx.useContext(J_)}var tx,J_,ox=p(()=>{"use strict";"use client";tx=l(H(),1),J_=tx.createContext({disabled:!1})});function p8(e,t,n,o=!0,r,i){let[s,a]=d8.useState(),d=Mt(r?`${r}-label`:void 0),c=!!i?.trim(),f=e??(c?void 0:t)??s;return K(()=>{let m=e||t||c||!o?void 0:goe(n.current,d);s!==m&&a(m)}),f}function goe(e,t){let n=hoe(e);if(n)return!n.id&&t&&(n.id=t),n.id||void 0}function hoe(e){if(!e)return;let t=e.parentElement;if(t&&t.tagName==="LABEL")return t;let n=e.id;if(n){let r=e.nextElementSibling;if(r&&r.htmlFor===n)return r}let o=e.labels;return o&&o[0]}var d8,u8=p(()=>{"use strict";"use client";d8=l(H(),1);Fe();Eo()});var f8=p(()=>{"use strict"});var ERe,TRe,m8=p(()=>{"use strict";sn();ERe=ze.startingStyle,TRe=ze.endingStyle});var g8=p(()=>{"use strict";f8();c8();m8()});function sc(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var rx=p(()=>{"use strict"});function tk(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function h8(e,t){let n=null;for(let o of e.keys())if(tk(o,t)){if(!o.validity.valid)return o;n??=o}return n}function b8(e){return{...rc,valid:!e,customError:e}}function ek(e){return e&&e.validationMessage?[e.validationMessage]:[]}function x8(e){let{elementRef:t,formRef:n}=Kn(),{setValidityData:o,validate:r,validityData:i,validationDebounceTime:s,invalid:a,markedDirtyRef:d,state:c,shouldValidateOnChange:u,validationMode:f,registeredFieldIdRef:m}=e,{controlId:g,getDescriptionProps:h}=Xt(),y=Rt(),b=zs.useRef(null),x=ft(()=>new Map).current,w=zs.useRef(0),S=zs.useRef(null),v=zs.useCallback((P,L)=>(x.set(P,L),()=>{x.delete(P)}),[x]),_=oe(()=>{let P=h8(x,t.current);return P&&x.get(P)?.controlRef.current||null}),R=oe(async(P,L=!1)=>{w.current+=1;let k=w.current;function I(z,W=a){let X=m.current??g;if(X==null)return;let Q=n.current.fields.get(X);if(!Q)return;let he=sc(z,W);n.current.fields.set(X,{...Q,validityData:he})}function A(z,W){let X=z.valid===!1?W:[];return{value:P,state:z,error:X[0]??"",errors:X,initialValue:i.initialValue}}function M(z,W){let X=z.validity.customError?z.validationMessage:"",Q=W.replace(/\r\n?/g,`
`);z.setCustomValidity(Q),S.current=[z,Q,X]}function E(){let z=S.current;S.current=null,z&&(!z[0].willValidate||z[0].validationMessage===z[1])&&z[0].setCustomValidity(z[2])}function O(z,W,X){let Q=A(z,W);I(Q,X),o(Q)}function F(z){let W=Q_.reduce((Q,he)=>(Q[he]=z.validity[he],Q),{}),X=!1;for(let Q of Q_)if(Q!=="valid"){if(Q==="valueMissing"&&W[Q])X=!0;else if(W[Q])return W}return X&&!d.current&&(W.valid=!0,W.valueMissing=!1),W}function V(){return x.size>0?h8(x,t.current):b.current}let B=V();function D(){return B=V(),B?.willValidate?F(B):b8(!1)}if(L){if(c.valid!==!1||!B)return;if(!B.validity.valueMissing){E();let z=V(),W=z?.validity.customError?ek(z):[];O(b8(W.length>0),W,!1);return}for(let z of Q_)if(z!=="valid"&&z!=="valueMissing"&&z!=="customError"&&B.validity[z])return}y.clear(),E();let U=D(),$=ek(B),q=u();if($.length===0||q){let z=Array.from(n.current.fields.values()).reduce((Q,he)=>(he.name&&(Q[he.name]=he.getValue()),Q),{}),W=r(P,z),X;if(typeof W=="object"&&W!==null&&"then"in W){if(U.valid===!1?O(U,$):(f==="onSubmit"||!i.state.customError)&&(U.valid=null,O(U,$)),X=await W,k!==w.current)return;U=D()}else X=W;$=X?[].concat(X).filter(Boolean):[],$.length>0?(U.valid=!1,U.customError=!0,B?.willValidate&&M(B,$.join(`
`))):$=ek(B)}O(U,$)}),C=oe((P,L=!1)=>{if(y.clear(),w.current+=1,L)return;let k=u();k&&P!==""&&s?y.start(s,()=>{R(P)}):R(P,!k)}),N=zs.useCallback((P,L={})=>kt(h(L),c.valid===!1&&!c.disabled&&!P?{"aria-invalid":!0}:Qe),[h,c.disabled,c.valid]);return zs.useMemo(()=>({getValidationProps:N,inputRef:b,registeredInputs:x,registerInput:v,getInputControl:_,commit:R,change:C}),[N,x,v,_,R,C])}var zs,Q_,nk=p(()=>{"use strict";"use client";zs=l(H(),1);$t();$n();dt();Wn();Nr();Na();Zo();js();rx();Q_=Object.keys(rc)});var y8=p(()=>{"use strict"});var w8=p(()=>{"use strict";y8()});var v8=p(()=>{"use strict"});var S8=p(()=>{"use strict"});var URe,WRe,_8=p(()=>{"use strict";sn();URe=ze.startingStyle,WRe=ze.endingStyle});var k8=p(()=>{"use strict";S8();_8();g4();v8();m4()});function R8(e,t){let n=Mt(e);return K(()=>(t(n),()=>{t(o=>o===n?void 0:o)}),[n,t]),n}var C8=p(()=>{"use strict";"use client";Fe();Eo()});function ix(e={}){let{id:t,fallbackControlId:n,native:o=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:a}=Xt(),d=oe(g=>{a(g),r?.(g)}),c=R8(t,d),u=s??n;function f(g){if(i){i(g,u);return}if(!u)return;let h=_oe(g.currentTarget,u);Ke(h)&&koe(h)}function m(g){let h=mt(g.nativeEvent);oi(h,"button,input,select,textarea")||(!g.defaultPrevented&&g.detail>1&&g.preventDefault(),!o&&f(g))}return o?{id:c,htmlFor:u,onMouseDown:m}:{id:c,onClick:m,onPointerDown(g){g.preventDefault()}}}function _oe(e,t){let n=e.getRootNode();for(;Go(n);){let o=n.getElementById(t);if(o)return o;n=n.host.getRootNode()}return Le(e).getElementById(t)}function koe(e){e.focus({focusVisible:!0})}var ok=p(()=>{"use strict";"use client";At();xn();dt();Hs();C8();Nr()});var Bd,E8,T8=p(()=>{"use strict";"use client";Bd=l(H(),1);ld();Aa();Ye();sn();E8=Bd.memo(Bd.forwardRef(function(t,n){let{render:o,className:r,style:i,keepMounted:s,selected:a,...d}=t,c=Bd.useRef(null),{transitionStatus:u,setMounted:f}=Ai(a),g=ve("span",t,{ref:[n,c],state:{selected:a,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:Co});return Ro({batch:!0,enabled:!a,open:a,ref:c,onComplete(){a||f(!1)}}),g}))});var P8=p(()=>{"use strict"});var I8=p(()=>{"use strict"});var lCe,cCe,N8=p(()=>{"use strict";Ce();lCe=We.popupOpen,cCe=We.pressed});var pCe,uCe,M8=p(()=>{"use strict";sn();pCe=ze.startingStyle,uCe=ze.endingStyle});var A8=p(()=>{"use strict";P8();B_();I8();N8();$_();G_();q_();Y_();K_();o8();M8();W_();qa()});var rk=p(()=>{"use strict"});function L8(e){let t=sx.useContext(Poe);if(t===void 0&&!e)throw new Error(ot(69));return t}var sx,Poe,D8=p(()=>{"use strict";"use client";gn();sx=l(H(),1),Poe=sx.createContext(void 0)});function ax(e){let[t,n]=V8.useState({current:e,previous:null});return Object.is(e,t.current)||n({current:e,previous:t.current}),t.previous}var V8,ik=p(()=>{"use strict";"use client";V8=l(H(),1)});function sk(e){let t=bn(e),n=parseFloat(t.width)||0,o=parseFloat(t.height)||0,r=Ke(e),i=r?e.offsetWidth:n,s=r?e.offsetHeight:o;return(Ha(n)!==i||Ha(o)!==s)&&(n=i,o=s),{width:n,height:o}}var B8=p(()=>{"use strict";Ls();At()});var ff,mf,ak=p(()=>{"use strict";ff="--popup-width",mf="--popup-height"});function j8(e){let{popupElement:t,positionerElement:n,content:o,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:a,direction:d}=e,c=ad(t,!0),u=ao(),f=dx.useRef(null),m=oe(i),g=oe(s),h=dx.useMemo(()=>Ioe(a,d),[a,d]);K(()=>{if(!r){f.current=null;return}if(!t||!n)return;let y=F8(t,h);lk(t,"auto");let b=cx(t,"position","static"),x=cx(t,"transform","none"),w=cx(t,"scale","1"),S=F8(n,{[Xb]:"max-content",[Zb]:"max-content"});function v(){b(),x(),S(),w()}if(m?.(),f.current===null){lx(n,"max-content");let N=sk(t);return f.current=N,lx(n,N),v(),g?.(null,N),y}lx(n,"max-content");let _=f.current,R=sk(t);f.current=R,lk(t,_),v(),g?.(_,R),lx(n,R);let C=new AbortController;return u.request(()=>{lk(t,R),c(()=>{t.style.setProperty(ff,"auto"),t.style.setProperty(mf,"auto")},C.signal)}),()=>{C.abort(),u.cancel(),y()}},[o,t,n,c,u,r,m,g,h])}function Ioe(e,t){let n=e==="top",o=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!n&&!o?Qe:{position:"absolute",[n?"bottom":"top"]:"0",[o?"right":"left"]:"0"}}function cx(e,t,n){let o=e.style.getPropertyValue(t);return e.style.setProperty(t,n),()=>{e.style.setProperty(t,o)}}function F8(e,t){let n=[];for(let[o,r]of Object.entries(t))n.push(cx(e,o,r));return n.length?()=>{n.forEach(o=>o())}:Je}function lk(e,t){let n=t==="auto"?"auto":`${t.width}px`,o=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(ff,n),e.style.setProperty(mf,o)}function lx(e,t){let n=t==="max-content"?"max-content":`${t.width}px`,o=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(O6,n),e.style.setProperty(L6,o)}var dx,z8=p(()=>{"use strict";"use client";dx=l(H(),1);Mi();Fe();dt();$t();ah();B8();ak();j_()});var U8,W8,px,$8=p(()=>{"use strict";"use client";U8=l(H(),1);Od();W8=l(T(),1),px=function(t){let{direction:n="ltr"}=t,o=U8.useMemo(()=>({direction:n}),[n]);return(0,W8.jsx)(V_.Provider,{value:o,children:t.children})}});var G8=p(()=>{"use strict";$8();Od()});var ux=p(()=>{"use strict";G8()});var q8,Y8=p(()=>{"use strict";xn();Ls();F_();q8={name:"adaptiveOrigin",async fn(e){let{x:t,y:n,rects:{floating:o},elements:{floating:r},platform:i,strategy:s,placement:a}=e,d=tt(r),c=d.getComputedStyle(r);if(!(c.transitionDuration!=="0s"&&c.transitionDuration!==""))return{x:t,y:n,data:Dd};let f=await i.getOffsetParent?.(r),m={width:0,height:0};if(s==="fixed"&&d?.visualViewport)m={width:d.visualViewport.width,height:d.visualViewport.height};else if(f===d){let w=Le(r);m={width:w.documentElement.clientWidth,height:w.documentElement.clientHeight}}else await i.isElement?.(f)&&(m=await i.getDimensions(f));let g=Dn(a),h=t,y=n;g==="left"&&(h=m.width-(t+o.width)),g==="top"&&(y=m.height-(n+o.height));let b=g==="left"?"right":Dd.sideX,x=g==="top"?"bottom":Dd.sideY;return{x:h,y,data:{sideX:b,sideY:x}}}}});var K8,X8=p(()=>{"use strict";K8="data-activation-direction"});function e7(e){let{store:t,side:n,children:o}=e,r=qi(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),a=t.useState("open"),d=t.useState("payload"),c=t.useState("mounted"),u=t.useState("popupElement"),f=t.useState("positionerElement"),m=ax(a?i:null),g=Ooe(s,d),h=Hn.useRef(null),[y,b]=Hn.useState(null),[x,w]=Hn.useState(null),S=Hn.useRef(null),v=Hn.useRef(null),_=ad(S,!0),R=ao(),C=Hn.useRef(null),[N,P]=Hn.useState(null),[L,k]=Hn.useState(!1);K(()=>(t.set("adaptiveOrigin",q8),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let I=oe(()=>{S.current?.style.setProperty("animation","none"),S.current?.style.setProperty("transition","none"),v.current?.style.setProperty("display","none")}),A=oe(B=>{S.current?.style.removeProperty("animation"),S.current?.style.removeProperty("transition"),v.current?.style.removeProperty("display"),B&&P(B)}),M=oe(()=>{C.current?.abort();let B=new AbortController;C.current=B,_(()=>{b(null),P(null),h.current=null},B.signal)}),E=Hn.useRef(null);K(()=>{(!a||!c)&&(E.current=null)},[a,c]),K(()=>{if(a&&i&&m&&i!==m&&E.current!==i&&h.current){b(h.current),k(!0);let B=Aoe(m,i);w(B),E.current=i}},[a,i,m]),K(()=>{y!=null&&(C.current?.abort(),k(!0),R.request(()=>{J8.flushSync(()=>{k(!1)}),M()}))},[g,y,M,R]),K(()=>{let B=S.current;if(!B)return;let D=Le(B).createElement("div");for(let U of Array.from(B.childNodes))D.appendChild(U.cloneNode(!0));h.current=D});let O=y!=null,F;O?F=(0,Hd.jsxs)(Hn.Fragment,{children:[(0,Hd.jsx)("div",{"data-previous":!0,inert:Md(!0),ref:v,style:{...N?{[ff]:`${N.width}px`,[mf]:`${N.height}px`}:null,position:"absolute"},"data-ending-style":L?void 0:""},"previous"),(0,Hd.jsx)("div",{"data-current":!0,ref:S,"data-starting-style":L?"":void 0,children:o},g)]}):F=(0,Hd.jsx)("div",{"data-current":!0,ref:S,children:o},g),K(()=>{let B=v.current;!B||!y||B.replaceChildren(...Array.from(y.childNodes))},[y]),j8({popupElement:u,positionerElement:f,mounted:c,content:d,onMeasureLayout:I,onMeasureLayoutComplete:A,side:n,direction:r});let V={activationDirection:Moe(x),transitioning:O};return{children:F,state:V}}function Moe(e){if(e)return`${Z8(e.horizontal,5,"right","left")} ${Z8(e.vertical,5,"down","up")}`}function Z8(e,t,n,o){return e>t?n:e<-t?o:""}function Aoe(e,t){let n=e.getBoundingClientRect(),o=t.getBoundingClientRect(),r={x:n.left+n.width/2,y:n.top+n.height/2},i={x:o.left+o.width/2,y:o.top+o.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function Ooe(e,t){let[n,o]=Hn.useState(0),r=Hn.useRef(e),i=Hn.useRef(t),s=Hn.useRef(!1);return K(()=>{let a=r.current,d=i.current,c=e!==a,u=t!==d;c?(o(f=>f+1),s.current=!u):s.current&&u&&(o(f=>f+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${n}`}var Hn,J8,Hd,Q8,t7=p(()=>{"use strict";"use client";Hn=l(H(),1),J8=l(vr(),1);Hb();Mi();ik();Fe();dt();xn();ah();z8();ux();Y8();ak();X8();Hd=l(T(),1),Q8={activationDirection:e=>e?{[K8]:e}:null}});function fx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var ck=p(()=>{"use strict"});var n7=p(()=>{"use strict"});var ZCe,JCe,QCe,e5e,dk=p(()=>{"use strict";Ce();ZCe=j.open,JCe=j.closed,QCe=j.side,e5e=j.align});var n5e,o5e,r5e,i5e,pk=p(()=>{"use strict";Ce();n5e=j.open,o5e=j.closed,r5e=j.startingStyle,i5e=j.endingStyle});var a5e,l5e,uk=p(()=>{"use strict";sn();a5e=ze.startingStyle,l5e=ze.endingStyle});var fk=p(()=>{"use strict"});var mk=p(()=>{"use strict"});var d5e,p5e,u5e,f5e,m5e,g5e,gk=p(()=>{"use strict";Ce();d5e=j.open,p5e=j.closed,u5e=j.startingStyle,f5e=j.endingStyle,m5e=j.side,g5e=j.align});var hk=p(()=>{"use strict"});var b5e,x5e,y5e,w5e,v5e,bk=p(()=>{"use strict";Ce();b5e=j.open,x5e=j.closed,y5e=j.anchorHidden,w5e=j.side,v5e=j.align});var xk=p(()=>{"use strict"});var _5e,k5e,yk=p(()=>{"use strict";sn();_5e=ze.startingStyle,k5e=ze.endingStyle});var C5e,E5e,f7=p(()=>{"use strict";Ce();C5e=We.popupOpen,E5e=We.pressed});var m7=p(()=>{"use strict"});var g7=p(()=>{"use strict"});var P5e,wk=p(()=>{"use strict";Ce();P5e=We.popupOpen});var b7=p(()=>{"use strict"});var x7=p(()=>{"use strict"});var y7=p(()=>{"use strict";n7();dk();pk();rk();uk();fk();mk();gk();hk();bk();xk();yk();f7();m7();g7();qa();wk();b7();x7()});var w7=p(()=>{"use strict"});var M5e,A5e,v7=p(()=>{"use strict";Ce();M5e=We.popupOpen,A5e=We.pressed});var S7=p(()=>{"use strict";w7();v7();pk();hk();bk();gk();dk();fk();rk();uk();mk();xk();yk();wk();qa()});function _7(){return mx.useContext(Uoe)??Woe}var mx,Uoe,Woe,k7=p(()=>{"use strict";"use client";mx=l(H(),1),Uoe=mx.createContext(void 0),Woe={disableStyleElements:!1}});var R7=p(()=>{"use strict"});var C7,E7=p(()=>{"use strict";"use client";kd();fA();C7=Ju(function(t){return uA("dialog",t)})});var Xn={};Wt(Xn,{Backdrop:()=>gA,Close:()=>xA,Description:()=>vA,Handle:()=>lf,Popup:()=>PA,Portal:()=>OA,Root:()=>C7,Title:()=>VA,Trigger:()=>WA,Viewport:()=>qA,createHandle:()=>KA});var T7=p(()=>{"use strict";hA();yA();SA();IA();LA();E7();YA();BA();$A();XA()});var Z5e,vk=p(()=>{"use strict";Ce();Z5e=We.popupOpen});var Ya=p(()=>{"use strict";T7();R_();jb();Db();Vb();E_();vk()});var I7=p(()=>{"use strict"});var N7=p(()=>{"use strict"});var eEe,tEe,nEe,oEe,M7=p(()=>{"use strict";Ce();eEe=j.open,tEe=j.closed,nEe=j.startingStyle,oEe=j.endingStyle});function ac(e,t=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,n))}var Sk=p(()=>{"use strict"});var sEe,aEe,A7=p(()=>{"use strict";Ce();sEe=j.open,aEe=j.closed});var O7=p(()=>{"use strict"});var L7=p(()=>{"use strict"});var cEe,dEe,pEe,uEe,D7=p(()=>{"use strict";Ce();cEe=j.open,dEe=j.closed,pEe=j.startingStyle,uEe=j.endingStyle});var mEe,gEe,hEe,bEe,V7=p(()=>{"use strict";Ce();mEe=j.open,gEe=j.closed,hEe=j.startingStyle,bEe=j.endingStyle});var B7=p(()=>{"use strict";L7();N7();D7();I7();M7();A7();O7();V7();vk();jb()});function hx(e=!1){let t=gx.useContext(Qoe);if(!t&&!e)throw new Error(ot(86));return t}var gx,Qoe,_k=p(()=>{"use strict";"use client";gn();gx=l(H(),1),Qoe=gx.createContext(void 0)});var Ka,H7,bx,F7=p(()=>{"use strict";"use client";Ka=l(H(),1);dt();Wn();Eo();Nr();H7=l(T(),1),bx=function(t){let n=Mt(),[o,r]=Ka.useState(n),[i,s]=Ka.useState(),[a,d]=Ka.useState([]),c=o===void 0?n:o,u=ft(()=>new Map),{messageIds:f}=Xt(),m=oe((b,x)=>{let w=u.current;x===void 0?w.delete(b):w.set(b,x),r(S=>{if(w.size===0)return S;let v;for(let _ of w.values()){if(_===S)return S;v===void 0&&(v=_)}return v})}),g=oe(()=>{u.current.size===0&&r(n)}),h=Ka.useCallback(b=>{let x=b["aria-describedby"]?b["aria-describedby"].split(" "):[];return x.push(...f,...a),{...b,"aria-describedby":Array.from(new Set(x)).join(" ")||void 0}},[f,a]),y=Ka.useMemo(()=>({controlId:c,registerControlId:m,resetControlId:g,labelId:i,setLabelId:s,messageIds:a,setMessageIds:d,getDescriptionProps:h}),[c,m,g,i,s,a,d,h]);return(0,H7.jsx)(L_.Provider,{value:y,children:t.children})}});var kk=p(()=>{"use strict";F7()});function j7(e){let{change:t,commit:n,invalid:o,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:a,setValidityData:d,validityData:c}=e,{formRef:u}=Kn(),f=xx.useRef(null),m=xx.useRef(null),g=xx.useRef(!1),h=oe(()=>{let _=m.current;if(_)return _.getValue?_.getValue():_.value});function y(_){return _.value===void 0?h():_.value}let b=oe(()=>{let _=m.current;if(r.current=!0,!_){n(c.value);return}n(y(_))});function x(){let _=m.current;!_||!_.id||u.current.fields.set(_.id,{getValue:h,name:i??_.name,controlRef:_.controlRef,validityData:sc(c,o),validate:b})}function w(_=m.current?.id){_&&u.current.fields.delete(_)}function S(_){if(g.current)return;g.current=!0;let R=y(_);d(C=>C.initialValue===R?C:{...C,initialValue:R})}K(()=>{let _=m.current;!_||!_.id||(s(i?void 0:_.name),u.current.fields.set(_.id,{getValue:h,name:i??_.name,controlRef:_.controlRef,validityData:sc(c,o),validate:b}))},[u,h,o,i,s,b,c]),K(()=>{let _=u.current.fields;return()=>{let R=m.current?.id;R&&_.delete(R)}},[u]);let v=oe((_,R)=>{if(!R){f.current===_&&(f.current=null,t(void 0,!0),w(),m.current=null,s(void 0),a.current=void 0);return}let C=m.current?.id,N=f.current;N&&N!==_&&t(void 0,!0),f.current=_,m.current=R,i||s(R.name),a.current=R.id,C&&C!==R.id&&w(C),S(R),x()});return[b,v]}var xx,z7=p(()=>{"use strict";"use client";xx=l(H(),1);Fe();dt();rx();js()});var wn,yx,ere,U7,W7=p(()=>{"use strict";"use client";wn=l(H(),1);Fe();dt();uo();Zo();_k();js();kk();Ye();nk();z7();yx=l(T(),1),ere=wn.forwardRef(function(t,n){let{errors:o,validationMode:r,submitCountRef:i}=Kn(),{render:s,className:a,validate:d,validationDebounceTime:c=0,validationMode:u=r,name:f,disabled:m=!1,invalid:g,dirty:h,touched:y,actionsRef:b,style:x,...w}=t,S=hx(!0)?.disabled,v=oe(d||(()=>null)),_=S||m,[R,C]=wn.useState(!1),[N,P]=wn.useState(!1),[L,k]=wn.useState(!1),[I,A]=wn.useState(!1),M=wn.useRef(void 0),E=h??N,O=y??R,F=wn.useRef(E),V=wn.useRef(void 0),[B,D]=wn.useState(),U=f??B;K(()=>{h!==void 0&&(F.current=h)},[h]);let $=oe(Y=>{h===void 0&&(Y&&(F.current=!0),P(Y))}),q=oe(Y=>{y===void 0&&C(Y)}),z=oe(()=>u==="onChange"||u==="onSubmit"&&i.current>0),W=U&&Object.hasOwn(o,U)?o[U]:null,X=!!(Array.isArray(W)?W.length:W),Q=g===!0||X,[he,te]=wn.useState({state:rc,error:"",errors:[],value:null,initialValue:null}),ye=!Q&&(_?null:he.state.valid),ke=wn.useMemo(()=>({disabled:_,touched:O,dirty:E,valid:ye,filled:L,focused:I}),[_,O,E,ye,L,I]),le=x8({setValidityData:te,validate:v,validityData:he,validationDebounceTime:c,invalid:Q,markedDirtyRef:F,state:ke,shouldValidateOnChange:z,validationMode:u,registeredFieldIdRef:V}),[Se,ie]=j7({change:le.change,commit:le.commit,invalid:Q,markedDirtyRef:F,name:f,setRegisteredFieldName:D,registeredFieldIdRef:V,setValidityData:te,validityData:he});wn.useImperativeHandle(b,()=>({validate:Se}),[Se]);let ue=wn.useMemo(()=>({invalid:Q,name:U,validityData:he,setValidityData:te,disabled:_,setTouched:q,setDirty:$,setFilled:k,setFocused:A,focusOwnerRef:M,validationMode:u,shouldValidateOnChange:z,state:ke,registerFieldControl:ie,validation:le}),[Q,U,he,_,q,$,k,A,u,z,ke,ie,le]),de=ve("div",t,{ref:n,state:ke,props:w,stateAttributesMapping:un});return(0,yx.jsx)(O_.Provider,{value:ue,children:de})}),U7=wn.forwardRef(function(t,n){return(0,yx.jsx)(bx,{children:(0,yx.jsx)(ere,{...t,ref:n})})})});var gf,$7,G7=p(()=>{"use strict";"use client";gf=l(H(),1);uo();Zo();Ye();Nr();ok();ox();$7=gf.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,nativeLabel:a=!0,...d}=t,c=Ot(!1),u=nx(),{labelId:f}=Xt(),m={...c.state,disabled:c.disabled||u.disabled},g=gf.useRef(null),h=ix({id:f??s,native:a});return ve("label",t,{ref:[n,g],state:m,props:[h,d],stateAttributesMapping:un})})});var lc,Rk,tre,q7,Y7=p(()=>{"use strict";"use client";lc=l(H(),1);Fe();uo();Nr();Zo();js();Ye();Eo();Aa();sn();ld();Rk=l(T(),1),tre={...un,...Co},q7=lc.forwardRef(function(t,n){let{render:o,id:r,className:i,match:s,style:a,...d}=t,c=Mt(r),{validityData:u,state:f,name:m}=Ot(!1),{setMessageIds:g}=Xt(),{errors:h}=Kn(),y=m&&Object.hasOwn(h,m)?h[m]:null,b=!!(Array.isArray(y)?y.length:y),x=typeof s=="string",w=!1;s===!0?w=!0:f.disabled?w=!1:x?w=!!u.state[s]:w=b||u.state.valid===!1;let{mounted:S,transitionStatus:v,setMounted:_}=Ai(w);K(()=>{if(!(!w||!c))return g(O=>O.concat(c)),()=>{g(O=>O.filter(F=>F!==c))}},[w,c,g]);let R=lc.useRef(null),[C,N]=lc.useState(null),[P,L]=lc.useState(null),k=u.error;!x&&b?k=y:u.errors.length>1&&(k=u.errors);let I=k;Array.isArray(k)&&(I=k.length>1?(0,Rk.jsx)("ul",{children:k.map(O=>(0,Rk.jsx)("li",{children:O},O))}):k[0]);let A=Array.isArray(k)?JSON.stringify(k):k;w&&A!==P&&(L(A),N(I)),Ro({open:w,ref:R,onComplete(){w||_(!1)}});let M={...f,transitionStatus:v},E=ve("div",t,{ref:[n,R],state:M,props:[{id:c,children:w?I:C},d],stateAttributesMapping:tre,enabled:S});return S?E:null})});var K7,X7,Z7=p(()=>{"use strict";"use client";K7=l(H(),1);Fe();uo();Nr();Zo();Eo();Ye();ox();X7=K7.forwardRef(function(t,n){let{render:o,id:r,className:i,style:s,...a}=t,d=Mt(r),c=Ot(!1),u=nx(),{setMessageIds:f}=Xt(),m={...c.state,disabled:c.disabled||u.disabled};return K(()=>{if(d)return f(h=>h.concat(d)),()=>{f(h=>h.filter(y=>y!==d))}},[d,f]),ve("p",t,{ref:n,state:m,props:[{id:d},a],stateAttributesMapping:un})})});var wx,J7,Q7=p(()=>{"use strict";"use client";wx=l(H(),1);Fe();dt();$n();uo();Yb();pf();js();Nr();uf();Zo();Ye();Ad();Dt();Vt();J7=wx.forwardRef(function(t,n){let{render:o,className:r,id:i,name:s,value:a,disabled:d=!1,onValueChange:c,defaultValue:u,autoFocus:f=!1,style:m,...g}=t,{state:h,name:y,disabled:b,setTouched:x,setDirty:w,validityData:S,setFilled:v,validationMode:_,validation:R}=Ot(),{clearErrors:C,elementRef:N,submitCountRef:P}=Kn(),L=b||d,k=y??s,I={...h,disabled:L},{labelId:A}=Xt(),M=Ga({id:i}),E=a!==void 0,O=a==null?void 0:String(a),F=oe(()=>R.inputRef.current?.value);$a(R.inputRef,M,O,F,!L,s),K(()=>{let $=O??R.inputRef.current?.value;$!==void 0&&v($!=="")},[O,u,R.inputRef,v]),Gi(O,()=>{O!==void 0&&(C(k),w(O!==(S.initialValue??"")),R.change(O))});let V=wx.useRef(null),B=Ld(L,V),D=Rt();return ve("input",t,{ref:[n,V],state:I,props:[{id:M,disabled:L,name:k,ref:R.inputRef,"aria-labelledby":A,autoFocus:f,...E?{value:a}:{defaultValue:u},onChange($){let q=$.currentTarget.value,z=Re(xe.none,$.nativeEvent);c?.(q,z),!E&&(w(q!==(S.initialValue??"")),v(q!==""),!$.nativeEvent.defaultPrevented&&!z.isCanceled&&(C(k),R.change(q)))},onFocus(){B(!0)},onBlur($){if(x(!0),B(!1),_==="onBlur"){let q=$.currentTarget.value;R.commit(q),E&&queueMicrotask(()=>{let z=R.inputRef.current?.value;z!==void 0&&z!==q&&z!==(S.initialValue??"")&&R.commit(z)})}},onKeyDown($){if($.currentTarget.tagName==="INPUT"&&$.key==="Enter"){x(!0);let q=$.currentTarget.value,z=$.currentTarget.form;if(z&&z===N.current&&!$.defaultPrevented){let W=$.currentTarget,X=P.current;D.start(0,()=>{P.current===X&&R.commit(W.value)})}else R.commit(q)}}},g,$=>R.getValidationProps(L,$)],stateAttributesMapping:un})})});var hf,eO,tO,nO=p(()=>{"use strict";"use client";hf=l(H(),1);uo();rx();ld();eO=l(T(),1),tO=function(t){let{children:n}=t,{validityData:o,invalid:r}=Ot(!1),i=hf.useMemo(()=>sc(o,r),[o,r]),s=i.state.valid===!1,{transitionStatus:a}=Ai(s),d=hf.useMemo(()=>({...i,validity:i.state,transitionStatus:a}),[i,a]);return(0,eO.jsx)(hf.Fragment,{children:n(d)})}});var vx,Ck,oO,rO=p(()=>{"use strict";"use client";vx=l(H(),1);uo();Zo();Ye();ox();kk();Ck=l(T(),1),oO=vx.forwardRef(function(t,n){let{render:o,className:r,style:i,disabled:s=!1,...a}=t,{state:d,disabled:c}=Ot(!1),u=c||s,f={...d,disabled:u},m=vx.useMemo(()=>({disabled:u}),[u]),g=ve("div",t,{ref:n,state:f,props:a,stateAttributesMapping:un});return(0,Ck.jsx)(bx,{children:(0,Ck.jsx)(J_.Provider,{value:m,children:g})})})});var Zt={};Wt(Zt,{Control:()=>J7,Description:()=>X7,Error:()=>q7,Item:()=>oO,Label:()=>$7,Root:()=>U7,Validity:()=>tO});var iO=p(()=>{"use strict";W7();G7();Y7();Z7();Q7();nO();rO()});var sO=p(()=>{"use strict"});var aO=p(()=>{"use strict"});var K2e,X2e,lO=p(()=>{"use strict";sn();K2e=ze.startingStyle,X2e=ze.endingStyle});var cO=p(()=>{"use strict"});var dO=p(()=>{"use strict"});var Ar=p(()=>{"use strict";iO();sO();aO();lO();cO();A_();dO()});var pO=p(()=>{"use strict"});var uO=p(()=>{"use strict"});var fO=p(()=>{"use strict";pO();uO()});var mO=p(()=>{"use strict"});var gO,hO,bf,bO=p(()=>{"use strict";"use client";gO=l(H(),1);Ar();hO=l(T(),1),bf=gO.forwardRef(function(t,n){return(0,hO.jsx)(Zt.Control,{ref:n,...t})})});var xO=p(()=>{"use strict"});var Sx=p(()=>{"use strict";bO();xO()});var Ek,yO=p(()=>{"use strict";Ek="data-composite-item-active"});function wO(e){let{loopFocus:t=!0,orientation:n="both",grid:o,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:a,rootRef:d,enableHomeAndEndKeys:c=!1,stopEventPropagation:u,disabledIndices:f,modifierKeys:m=_r}=e,[g,h]=cc.useState(0),y=o!=null,b=cc.useRef(null),x=ko(b,d),w=cc.useRef([]),S=cc.useRef(!1),v=cc.useRef(null),_=s??g,R=oe((k,I=!1)=>{if(v.current=w.current[k]??null,(a??h)(k),I){let A=w.current[k];x_(b.current,A,i,n)}}),C=oe(k=>{if(k.size===0)return;if(S.current){let E=w.current,O=E.indexOf(v.current);if(O===-1){let F=E[_];!F||Vs(E,_,f)?R(dre(E,f)):v.current=F}else O!==_&&R(O);return}S.current=!0;let I=Array.from(k.keys()),A=I.find(E=>E?.hasAttribute(Ek))??null,M=A?k.get(A)?.index??-1:-1;if(M!==-1)R(M);else if(Vs(I,_,f)){let E=Fa(I,{disabledIndices:f});Ds(I,E)||R(E)}x_(b.current,A,i,n)});K(()=>{if(f==null||s!=null||!S.current)return;let k=w.current;if(Vs(k,_,f)){let I=Fa(k,{disabledIndices:f});Ds(k,I)||R(I)}},[f,s,_,w,R]);let N=oe((k,I,A)=>r?r(k,I,A,w):A),P=oe(k=>{let I=k.key===Ob||k.key===Lb;if(!Nd.has(k.key)||!c&&I||pre(k,m)||!b.current)return;let M=i==="rtl",E=M?Mb:Ab,O=M?Ab:Mb,F=n==="vertical"?Nb:E,V=n==="vertical"?Ib:O,B=mt(k.nativeEvent);if(B!=null&&b_(B)&&!fx(B)){let W=B.selectionStart,X=B.selectionEnd,Q=B.value;if(W==null||k.shiftKey||W!==X||k.key!==V&&W<Q.length||k.key!==F&&W>0)return}let D=_,U=Yl(w,f),$=bd(w,f);o!=null&&(D=o({disabledIndices:f,elementsRef:w,event:k,highlightedIndex:_,loopFocus:t,maxIndex:$,minIndex:U,onLoop:N,orientation:n,rtl:M}));let q=n!=="vertical"&&k.key===E||n!=="horizontal"&&k.key===Nb,z=n!=="vertical"&&k.key===O||n!=="horizontal"&&k.key===Ib;c&&(k.key===Ob?D=U:k.key===Lb&&(D=$)),D===_&&(q||z)&&(t&&D===$&&q?(D=U,r&&(D=r(k,_,D,w))):t&&D===U&&z?(D=$,r&&(D=r(k,_,D,w))):D=Fa(w.current,{startingIndex:D,decrement:z,disabledIndices:f})),D!==_&&!Ds(w.current,D)&&(u&&k.stopPropagation(),(y||I||q||z)&&k.preventDefault(),R(D,!0),queueMicrotask(()=>{w.current[D]?.focus()}))});return{props:{ref:x,onFocus(k){let I=b.current,A=mt(k.nativeEvent);!I||A==null||!b_(A)||A.setSelectionRange(0,A.value.length)},onKeyDown:P},highlightedIndex:_,onHighlightedIndexChange:R,elementsRef:w,onMapChange:C,relayKeyboardEvent:P}}function dre(e,t){let n=-1;for(let o=0;o<e.length;o+=1){let r=e[o];if(!(!r||Vs(e,o,t))){if(r.hasAttribute(Ek))return o;n===-1&&(n=o)}}return Math.max(n,0)}function pre(e,t){for(let n of kA)if(!t.includes(n)&&e.getModifierState(n))return!0;return!1}var cc,vO=p(()=>{"use strict";"use client";cc=l(H(),1);ck();dt();Vl();Fe();$t();of();yO();Hs()});function _O(e){let{render:t,className:n,style:o,refs:r=_r,props:i=_r,state:s=Qe,stateAttributesMapping:a,highlightedIndex:d,onHighlightedIndexChange:c,orientation:u,grid:f,loopFocus:m,onLoop:g,enableHomeAndEndKeys:h,onMapChange:y,stopEventPropagation:b=!0,rootRef:x,disabledIndices:w,modifierKeys:S,highlightItemOnHover:v=!1,tag:_="div",...R}=e,C=qi(),{props:N,highlightedIndex:P,onHighlightedIndexChange:L,elementsRef:k,onMapChange:I,relayKeyboardEvent:A}=wO({grid:f,loopFocus:m,onLoop:g,orientation:u,highlightedIndex:d,onHighlightedIndexChange:c,rootRef:x,stopEventPropagation:b,enableHomeAndEndKeys:h,direction:C,disabledIndices:w,modifierKeys:S}),M=ve(_,e,{state:s,ref:r,props:[N,...i,R],stateAttributesMapping:a}),E=SO.useMemo(()=>({highlightedIndex:P,onHighlightedIndexChange:L,highlightItemOnHover:v,relayKeyboardEvent:A}),[P,L,v,A]);return(0,Tk.jsx)(U0.Provider,{value:E,children:(0,Tk.jsx)(dh,{elementsRef:k,onMapChange:O=>{y?.(O),I(O)},children:M})})}var SO,Tk,kO=p(()=>{"use strict";"use client";SO=l(H(),1);$t();F0();vO();W0();Ye();Od();Tk=l(T(),1)});var RO=p(()=>{"use strict"});var CO=p(()=>{"use strict";RO()});var EO=p(()=>{"use strict"});var TO=p(()=>{"use strict";EO()});var PO=p(()=>{"use strict"});var IO=p(()=>{"use strict"});var kTe,RTe,CTe,ETe,NO=p(()=>{"use strict";Ce();kTe=j.open,RTe=j.closed,CTe=j.startingStyle,ETe=j.endingStyle});var MO=p(()=>{"use strict"});var PTe,ITe,AO=p(()=>{"use strict";Ce();PTe=We.popupOpen,ITe=We.pressed});var MTe,ATe,OTe,LTe,DTe,OO=p(()=>{"use strict";Ce();MTe=j.open,ATe=j.closed,OTe=j.anchorHidden,LTe=j.side,DTe=j.align});var BTe,HTe,FTe,jTe,LO=p(()=>{"use strict";Ce();BTe=j.open,HTe=j.closed,FTe=j.startingStyle,jTe=j.endingStyle});var UTe,WTe,$Te,GTe,qTe,YTe,KTe,DO=p(()=>{"use strict";Ce();UTe=j.open,WTe=j.closed,$Te=j.startingStyle,GTe=j.endingStyle,qTe=j.anchorHidden,YTe=j.side,KTe=j.align});var ZTe,JTe,QTe,ePe,VO=p(()=>{"use strict";Ce();ZTe=j.open,JTe=j.closed,QTe=j.side,ePe=j.align});var BO=p(()=>{"use strict"});var nPe,HO=p(()=>{"use strict";Ce();nPe=We.popupOpen});var FO=p(()=>{"use strict";MO();NO();AO();PO();OO();LO();IO();DO();VO();BO();HO()});var jO=p(()=>{"use strict"});var zO=p(()=>{"use strict"});var UO=p(()=>{"use strict"});var WO=p(()=>{"use strict"});var $O=p(()=>{"use strict"});var GO=p(()=>{"use strict"});var qO=p(()=>{"use strict"});var YO=p(()=>{"use strict"});var KO=p(()=>{"use strict";jO();zO();UO();WO();$O();GO();qO();YO()});var XO=p(()=>{"use strict"});var ZO=p(()=>{"use strict"});var JO=p(()=>{"use strict"});var QO=p(()=>{"use strict";XO();ZO();JO();qa()});var eL=p(()=>{"use strict"});var aPe,lPe,tL=p(()=>{"use strict";Ce();aPe=We.popupOpen,lPe=We.pressed});var nL=p(()=>{"use strict"});var dPe,pPe,uPe,fPe,mPe,oL=p(()=>{"use strict";Ce();dPe=j.open,pPe=j.closed,uPe=j.anchorHidden,fPe=j.side,mPe=j.align});var rL=p(()=>{"use strict"});var hPe,bPe,xPe,yPe,wPe,vPe,iL=p(()=>{"use strict";Ce();hPe=j.open,bPe=j.closed,xPe=j.startingStyle,yPe=j.endingStyle,wPe=j.side,vPe=j.align});var _Pe,kPe,RPe,CPe,sL=p(()=>{"use strict";Ce();_Pe=j.open,kPe=j.closed,RPe=j.side,CPe=j.align});var TPe,PPe,IPe,NPe,aL=p(()=>{"use strict";Ce();TPe=j.open,PPe=j.closed,IPe=j.startingStyle,NPe=j.endingStyle});var lL=p(()=>{"use strict"});var cL=p(()=>{"use strict"});var dL=p(()=>{"use strict";eL();tL();nL();oL();rL();iL();sL();aL();lL();cL()});var _x,pL,uL,fL,mL=p(()=>{"use strict";"use client";_x=l(H(),1),pL=l(vr(),1);$h();uL=l(T(),1),fL=_x.forwardRef(function(t,n){let{children:o,container:r,className:i,render:s,style:a,...d}=t,{node:c,subtree:u}=Wh({container:r,ref:n,componentProps:t,elementProps:d});return!u&&!c?null:(0,uL.jsxs)(_x.Fragment,{children:[u,c&&pL.createPortal(o,c)]})})});var gL=p(()=>{"use strict"});var DPe,hL=p(()=>{"use strict";Ce();DPe=We.popupOpen});var bL=p(()=>{"use strict"});var BPe,HPe,FPe,jPe,zPe,xL=p(()=>{"use strict";Ce();BPe=j.open,HPe=j.closed,FPe=j.anchorHidden,jPe=j.side,zPe=j.align});var WPe,$Pe,GPe,qPe,YPe,KPe,yL=p(()=>{"use strict";Ce();WPe=j.open,$Pe=j.closed,GPe=j.startingStyle,qPe=j.endingStyle,YPe=j.side,KPe=j.align});var ZPe,JPe,QPe,eIe,wL=p(()=>{"use strict";Ce();ZPe=j.open,JPe=j.closed,QPe=j.side,eIe=j.align});var nIe,oIe,rIe,iIe,vL=p(()=>{"use strict";Ce();nIe=j.open,oIe=j.closed,rIe=j.startingStyle,iIe=j.endingStyle});var SL=p(()=>{"use strict"});var _L=p(()=>{"use strict"});var kL=p(()=>{"use strict";gL();hL();bL();xL();yL();wL();vL();SL();_L()});var RL=p(()=>{"use strict"});var CL=p(()=>{"use strict"});var EL=p(()=>{"use strict"});var TL=p(()=>{"use strict"});var PL=p(()=>{"use strict"});var IL=p(()=>{"use strict"});var NL=p(()=>{"use strict";CL();RL();EL();TL();PL();IL()});var ML=p(()=>{"use strict"});var Pk,AL,OL=p(()=>{"use strict";"use client";Pk=l(H(),1),AL=Pk.createContext(void 0)});var LL=p(()=>{"use strict"});var dIe,pIe,DL=p(()=>{"use strict";sn();dIe=ze.startingStyle,pIe=ze.endingStyle});var VL=p(()=>{"use strict";LL();ML();DL()});var ai,Ik,die,Nk,BL=p(()=>{"use strict";"use client";ai=l(H(),1);lh();Fe();Vl();dt();Eo();Hs();of();kO();uo();pf();Zo();nk();_k();js();Nr();Ad();OL();Ik=l(T(),1),die=[h_],Nk=ai.forwardRef(function(t,n){let{render:o,className:r,disabled:i,readOnly:s,required:a,onValueChange:d,value:c,defaultValue:u,form:f,name:m,inputRef:g,id:h,style:y,...b}=t,{setTouched:x,setFocused:w,validationMode:S,name:v,disabled:_,state:R,validation:C,setDirty:N,setFilled:P,validityData:L}=Ot(),{labelId:k}=Xt(),{clearErrors:I,elementRef:A}=Kn(),M=hx(!0),E=_||i,O=v??m,F=Mt(h),[V,B]=Fl({controlled:c,default:u,name:"RadioGroup",state:"value"}),[D,U]=ai.useState(!1),$=oe((de,Y)=>{d?.(de,Y),!Y.isCanceled&&B(de)}),q=C.getInputControl,z=ai.useMemo(()=>({get current(){return q()}}),[q]),W=ai.useRef(null),X=ai.useRef(null),Q=ko(W,g),he=ai.useRef(Q),te=oe(de=>{W.current===de&&he.current===Q||(he.current=Q,Q?.(de))});K(()=>{te(W.current)},[Q,te]);let ye=oe(de=>{if(de){if(!de.disabled){X.current||(X.current=de);let Y=W.current;(de.checked||Y==null||Y.disabled)&&te(de)}return()=>{X.current===de&&(X.current=null),W.current===de&&te(null)}}}),ke=oe(()=>{let de=A.current;if(!de)return V??null;for(let Y of C.registeredInputs.keys())if(Y.checked&&tk(Y,de))return V??null;return null});$a(z,F,V??null,ke,!E,m),Gi(V,()=>{I(O),N(V!==L.initialValue),P(V!=null),C.change(V);let de=X.current;V==null&&de&&!de.disabled&&te(de)});let le=k??M?.legendId,Se={...R,disabled:E??!1,required:a??!1,readOnly:s??!1},ie=ai.useMemo(()=>({checkedValue:V,disabled:E,form:f,validation:C,name:O,readOnly:s,registerInputRef:ye,required:a,setCheckedValue:$,setTouched:U,touched:D}),[V,E,f,C,O,s,ye,a,$,U,D]),ue={id:h,role:"radiogroup","aria-required":a||void 0,"aria-disabled":E||void 0,"aria-readonly":s||void 0,"aria-labelledby":le,onBlur(de){_e(de.currentTarget,de.relatedTarget)||(U(!1),x(!0),w(!1),S==="onBlur"&&C.commit(V))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&U(!0)}};return(0,Ik.jsx)(AL.Provider,{value:ie,children:(0,Ik.jsx)(_O,{render:o,className:r,style:y,state:Se,props:[ue,b,de=>C.getValidationProps(E??!1,de)],refs:[n],stateAttributesMapping:un,enableHomeAndEndKeys:!1,modifierKeys:die})})})});var HL=p(()=>{"use strict"});var Mk=p(()=>{"use strict";BL();HL()});var FL,kx,xf,Ak=p(()=>{"use strict";FL=l(T(),1),kx="base-ui-disable-scrollbar",xf={className:kx,getElement(e){return(0,FL.jsx)("style",{nonce:e,href:kx,precedence:"base-ui:low",children:`.${kx}{scrollbar-width:none}.${kx}::-webkit-scrollbar{display:none}`})}}});var jL=p(()=>{"use strict"});var zL=p(()=>{"use strict"});var UL=p(()=>{"use strict"});function Fd(e,t){return Math.max(0,e-t)}function jd(e,t){if(t<=0)return 0;let n=ac(e,0,t),o=n,r=t-n,i=o<=Qo,s=r<=Qo;return i&&s?o<=r?0:t:i?0:s?t:n}var Qo,Rx=p(()=>{"use strict";Sk();Qo=1});var WL=p(()=>{"use strict"});var $L=p(()=>{"use strict"});var GL=p(()=>{"use strict"});var qL=p(()=>{"use strict"});var YL=p(()=>{"use strict"});var KL=p(()=>{"use strict"});var XL=p(()=>{"use strict";GL();zL();jL();WL();qL();$L();UL();YL();KL()});function Lt(){let e=zd.useContext(Ok);if(e===void 0)throw new Error(ot(60));return e}function Cx(){let e=zd.useContext(Lk);if(e===void 0)throw new Error(ot(61));return e}var zd,Ok,Lk,fo=p(()=>{"use strict";"use client";gn();zd=l(H(),1),Ok=zd.createContext(void 0),Lk=zd.createContext(void 0)});var ZL,JL=p(()=>{"use strict";df();Ub();ZL={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:n,itemToStringValue:o}=e;return t==null?!1:n&&Array.isArray(t)?t.length>0:Wa(t,o)!==""},hasNullItemLabel:(e,t)=>t?m6(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let n=e.isItemEqualToValue,o=e.value;return e.multiple?Array.isArray(o)&&o.some(r=>Fs(t,r,n)):Fs(t,o,n)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function QL(e){let{id:t,value:n,defaultValue:o=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:a,name:d,form:c,autoComplete:u,disabled:f=!1,readOnly:m=!1,required:g=!1,modal:h=!0,actionsRef:y,inputRef:b,onOpenChangeComplete:x,items:w,multiple:S=!1,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R=P_,highlightItemOnHover:C=!0,children:N}=e,{clearErrors:P}=Kn(),{setDirty:L,setTouched:k,setFocused:I,validityData:A,setFilled:M,name:E,disabled:O,validation:F,validationMode:V}=Ot(),B=Ga({id:t}),D=O||f,U=E??d,[$,q]=Fl({controlled:n,default:S?o??_r:o,name:"Select",state:"value"}),[z,W]=Fl({controlled:i,default:s,name:"Select",state:"open"}),X=Ht.useRef([]),Q=Ht.useRef([]),he=Ht.useRef(null),te=Ht.useRef(null),ye=Ht.useRef(0),ke=Ht.useRef(null),le=Ht.useRef([]),Se=Ht.useRef(!1),ie=Ht.useRef(null),ue=Ht.useRef(null),de=Ht.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),Y=Ht.useRef(!1),me=Ht.useRef($),{openMethod:Z,triggerProps:we}=zA(z),J=ft(()=>new Pr({id:B,labelId:void 0,modal:h,multiple:S,disabled:D,readOnly:m,required:g,highlightItemOnHover:C,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R,value:$,open:z,mounted:z,transitionStatus:void 0,items:w,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Qe,triggerProps:Qe,itemRoot:{props:Qe,multiple:S,disabled:D,readOnly:m,isItemEqualToValue:R},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Je,setOpen:Je,handleScrollArrowVisibility:Je,onOpenChangeComplete:Je,listRef:X,popupRef:he,scrollHandlerRef:te,scrollArrowsMountedCountRef:ye,valueRef:ke,valuesRef:le,labelsRef:Q,typingRef:Se,selectionRef:de,firstItemTextRef:ie,selectedItemTextRef:ue,alignItemWithTriggerActiveRef:Y,initialValueRef:me},ZL)).current,[pe,Ae]=Ht.useState(!1),{mounted:Ue,transitionStatus:G,forceUnmount:re}=qh({open:z,ref:he,preventUnmountOnClose:pe,setPreventUnmountOnClose:Ae,onUnmount(){J.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),x?.(!1)}}),se=J.useState("activeIndex"),ne=J.useState("selectedIndex"),ge=J.useState("triggerElement"),Ze=J.useState("positionerElement"),ut=ax(Z),et=Z??ut,bt=Ht.useMemo(()=>S?"":Wa($,_),[S,$,_]),ln=Ht.useMemo(()=>S&&Array.isArray($)?$.map(qe=>Wa(qe,_)):Wa($,_),[S,$,_]),jo=vt(ge),So=oe(()=>ln);$a(jo,B,$,So,!D,d);let cn=S?Array.isArray($)&&$.length>0:$!=null&&bt!=="";K(()=>{M(cn)},[cn,M]),K(function(){let _t=I_(le.current,$,R,S);_t===null&&(ue.current=null),!z&&J.set("selectedIndex",_t)},[S,z,$,R,J]),Gi($,()=>{P(U),L(a6($,A.initialValue,R)),F.change($)});let ro=oe((qe,_t)=>{let It=_t,zo=MS(It);a?.(qe,It),!_t.isCanceled&&(qe||Ae(zo()),W(qe),!qe&&(_t.reason===xe.focusOut||_t.reason===xe.outsidePress)&&(k(!0),I(!1),V==="onBlur"&&F.commit($)))});Ht.useImperativeHandle(y,()=>({unmount:re,close:()=>{J.state.open&&ro(!1,Re(xe.imperativeAction))}}),[re,ro,J]);let ct=oe((qe,_t)=>{r?.(qe,_t),!_t.isCanceled&&q(qe)}),io=oe(qe=>{let _t=Fd(qe.scrollHeight,qe.clientHeight),It=jd(qe.scrollTop,_t),zo=It>0,Uo=It<_t;J.set("scrollUpArrowVisible",zo),J.set("scrollDownArrowVisible",Uo)}),Yt=WS({open:z,onOpenChange:ro,elements:{reference:ge,floating:Ze}}),_o=Ku(Yt,{enabled:!D,event:"mousedown"}),br=ec(Yt),xr=JS(Yt,{enabled:!D,listRef:X,activeIndex:se,selectedIndex:ne,disabledIndices:_r,onNavigate(qe){qe===null&&!z||J.set("activeIndex",qe)},focusItemOnHover:C}),yr=QS(Yt,{enabled:!D&&(z||!m&&!S),listRef:Q,activeIndex:se,selectedIndex:ne,disabledIndices:qe=>fx(X.current[qe]),onMatch(qe){z?J.set("activeIndex",qe):ct(le.current[qe],Re(xe.none))},onTyping(qe){Se.current=qe}}),st=Ht.useMemo(()=>kt(yr.reference,xr.reference,br.reference,_o.reference,we),[_o.reference,yr.reference,xr.reference,br.reference,we]),rn=Ht.useMemo(()=>kt(Sd,yr.floating,xr.floating,br.floating),[yr.floating,xr.floating,br.floating]),dn=xr.item??Qe,Ut=Ht.useMemo(()=>({props:dn,multiple:S,disabled:D,readOnly:m,isItemEqualToValue:R}),[dn,S,D,m,R]);J.useContextCallback("setValue",ct),J.useContextCallback("setOpen",ro),J.useContextCallback("handleScrollArrowVisibility",io),J.useContextCallback("onOpenChangeComplete",x),o6(()=>{J.update({popupProps:rn,triggerProps:st,itemRoot:Ut})}),J.useSyncedValues({id:B,modal:h,multiple:S,disabled:D,readOnly:m,required:g,highlightItemOnHover:C,value:$,open:z,mounted:Ue,transitionStatus:G,popupProps:rn,triggerProps:st,itemRoot:Ut,items:w,itemToStringLabel:v,itemToStringValue:_,isItemEqualToValue:R,openMethod:et});let Un=ko(b,F.inputRef),Ln=S?void 0:U,Pi=Ht.useMemo(()=>!S||!Array.isArray($)||!U?null:$.map(qe=>{let _t=Wa(qe,_);return(0,Ud.jsx)("input",{type:"hidden",form:c,name:U,value:_t,disabled:D},_t)}),[S,$,c,U,_,D]);return(0,Ud.jsxs)(Ok.Provider,{value:J,children:[(0,Ud.jsx)(Lk.Provider,{value:Yt,children:N}),(0,Ud.jsx)("input",{...F.getValidationProps(D,{onFocus(){J.state.triggerElement?.focus({focusVisible:!0})},onChange(qe){if(qe.nativeEvent.defaultPrevented||D||m)return;let _t=qe.currentTarget.value,It=Re(xe.none,qe.nativeEvent);function zo(){if(S)return;let Uo=_t.toLowerCase(),ei=le.current.findIndex(Ca=>Wa(Ca,_).toLowerCase()===Uo||N_(Ca,v).toLowerCase()===Uo);ei===-1&&(ei=le.current.findIndex((Ca,ed)=>{let td=Q.current[ed];return td!=null&&td.toLowerCase()===Uo}));let Wo=le.current[ei];Wo!=null&&ct(Wo,It)}J.set("forceMount",!0),queueMicrotask(zo)}}),id:B&&Ln==null?`${B}-hidden-input`:void 0,form:c,name:Ln,autoComplete:u,value:bt,disabled:D,required:g&&!(S&&cn),readOnly:m,ref:Un,style:U?Ih:gd,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Pi]})}var Ht,Ud,e9=p(()=>{"use strict";"use client";Ht=l(H(),1);Nh();Vl();Wn();r6();ik();ck();lh();Fe();dt();Da();Rd();$t();Xo();fo();uo();pf();uf();PS();JL();Dt();Vt();AS();js();Ub();df();Ad();k_();Rx();Ir();Na();cd();Ud=l(T(),1)});var t9,n9,o9=p(()=>{"use strict";"use client";t9=l(H(),1);Ye();uo();Zo();ok();H_();fo();n9=t9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=s;delete a.id;let d=Ot(),c=Lt(),u=c.useState("triggerElement"),f=c.useState("id"),m=_6(f),g=ix({id:m,fallbackControlId:u?.id??f,setLabelId(h){let y=typeof h=="function"?h(c.state.labelId):h;c.set("labelId",y)}});return ve("div",t,{ref:n,state:d.state,props:[g,s],stateAttributesMapping:un})})});var T4e,P4e,r9,Dk=p(()=>{"use strict";Ce();T4e=We.popupOpen,P4e=We.pressed,r9="data-popup-side"});var Wd,vie,Sie,s9,a9=p(()=>{"use strict";"use client";Wd=l(H(),1);xn();$n();Da();fo();uo();Yb();Nr();Ce();Zo();Ye();S6();Hs();Na();Iu();Dt();Vt();uf();H_();Dk();vie=400,Sie={...K4,...un,popupSide:e=>e?{[r9]:e}:null,value:()=>null},s9=Wd.forwardRef(function(t,n){let{render:o,className:r,id:i,disabled:s=!1,nativeButton:a=!0,style:d,...c}=t,{setTouched:u,validationMode:f,validation:m,state:g,disabled:h}=Ot(),{labelId:y}=Xt(),b=Lt(),x=b.useState("readOnly"),w=b.useState("required"),S=b.useState("disabled"),v=h||S||s,_=b.useState("open"),R=b.useState("mounted"),C=b.useState("value"),N=b.useState("triggerProps"),P=b.useState("positionerElement"),L=b.useState("listElement"),k=b.useState("popupSide"),I=b.useState("id"),A=b.useState("labelId"),M=b.useState("hasSelectedValue"),E=R&&P?k:null,O=i??I,F=k6(y,A);Ga({id:i});let V=vt(P),B=Wd.useRef(null),D=Ld(v,B),{getButtonProps:U,buttonRef:$}=qo({disabled:v,native:a}),q=b.useStateSetter("triggerElement"),z=Rt(),W=Rt(),X=Rt();Wd.useEffect(()=>{if(_)return X.start(vie,()=>{b.context.selectionRef.current.allowUnselectedMouseUp=!0,b.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{X.clear()};b.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},W.clear()},[_,b,W,X]);let Q=kt(N,{id:O,role:"combobox","aria-expanded":_,"aria-haspopup":"listbox","aria-controls":_?L?.id??Gl(P)?.id:void 0,"aria-labelledby":F,"aria-readonly":x||void 0,"aria-required":w||void 0,tabIndex:v?-1:0,onFocus(ye){D(!0),_&&b.context.alignItemWithTriggerActiveRef.current&&b.context.setOpen(!1,Re(xe.none,ye.nativeEvent)),z.start(0,()=>{b.set("forceMount",!0)})},onBlur(ye){_e(P,ye.relatedTarget)||(u(!0),D(!1),f==="onBlur"&&m.commit(C))},onMouseDown(ye){if(_)return;let ke=Le(ye.currentTarget);function le(Se){if(!B.current)return;let ie=Se.target;_e(B.current,ie)||_e(V.current,ie)||v6(Se,B.current)||b.context.setOpen(!1,Re(xe.cancelOpen,Se))}W.start(0,()=>{ke.addEventListener("mouseup",le,{once:!0})})}},c,U),he=m.getValidationProps(v,Q);he.role="combobox";let te={...g,open:_,disabled:v,value:C,readOnly:x,popupSide:E,placeholder:!M};return ve("button",t,{ref:[n,B,$,q],state:te,stateAttributesMapping:Sie,props:he})})});var l9,_ie,c9,d9=p(()=>{"use strict";"use client";l9=l(H(),1);Ye();fo();Ub();_ie={value:()=>null},c9=l9.forwardRef(function(t,n){let{className:o,render:r,children:i,placeholder:s,style:a,...d}=t,c=Lt(),u=c.useState("value"),f=c.useState("items"),m=c.useState("itemToStringLabel"),g=c.useState("hasSelectedValue"),h=!g&&s!=null&&i==null,y=c.useState("hasNullItemLabel",h),b={value:u,placeholder:!g},x=null;return typeof i=="function"?x=i(u):i!=null?x=i:h&&!y?x=s:Array.isArray(u)?x=g6(u,f,m):x=M_(u,f,m),ve("span",t,{state:b,ref:[n,c.context.valueRef],props:[{children:x},d],stateAttributesMapping:_ie})})});var p9,u9,f9=p(()=>{"use strict";"use client";p9=l(H(),1);Ye();fo();Ce();u9=p9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,c={open:Lt().useState("open")};return ve("span",t,{state:c,ref:n,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:fd})})});var m9,g9,h9,b9=p(()=>{"use strict";"use client";m9=l(H(),1);Xo();fo();g9=l(T(),1),h9=m9.forwardRef(function(t,n){let o=Lt(),r=o.useState("mounted"),i=o.useState("forceMount");return r||i?(0,g9.jsx)($u,{ref:n,...t}):null})});var x9,kie,y9,w9=p(()=>{"use strict";"use client";x9=l(H(),1);fo();Ce();sn();Ye();kie={...ri,...Co},y9=x9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("open"),c=a.useState("mounted"),u=a.useState("transitionStatus");return ve("div",t,{state:{open:d,transitionStatus:u},ref:n,props:[{role:"presentation",hidden:!c,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:kie})})});function Xa(){let e=Ex.useContext(Vk);if(!e)throw new Error(ot(59));return e}var Ex,Vk,$d=p(()=>{"use strict";"use client";gn();Ex=l(H(),1),Vk=Ex.createContext(void 0)});function Gd(e,t){e&&Object.assign(e.style,t)}var Tx,Px=p(()=>{"use strict";Tx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var Or,yf,Rie,v9,S9=p(()=>{"use strict";"use client";Or=l(H(),1);Hb();Fe();dt();fo();F0();z_();$d();S_();Zl();Px();Dt();Vt();df();U_();W6();yf=l(T(),1),Rie={position:"fixed"},v9=Or.forwardRef(function(t,n){let{anchor:o,className:r,render:i,positionMethod:s,side:a,align:d,sideOffset:c,alignOffset:u,collisionBoundary:f="clipping-ancestors",collisionPadding:m,arrowPadding:g,sticky:h,disableAnchorTracking:y,alignItemWithTrigger:b=!0,collisionAvoidance:x=RN,style:w,...S}=t,v=Lt(),_=Cx(),R=v.useState("open"),C=v.useState("mounted"),N=v.useState("modal"),P=v.useState("value"),L=v.useState("openMethod"),k=v.useState("positionerElement"),I=v.useState("triggerElement"),A=v.useState("isItemEqualToValue"),M=v.useState("transitionStatus"),E=Or.useRef(null),O=Or.useRef(null),[F,V]=Or.useState(b),B=C&&F&&L!=="touch";!C&&F!==b&&V(b),Or.useImperativeHandle(v.context.alignItemWithTriggerActiveRef,()=>B),U6((B||N)&&R,L==="touch",k,I);let D=Jb({anchor:o,floatingRootContext:_,positionMethod:s,mounted:C,side:a,sideOffset:c,align:d,alignOffset:u,arrowPadding:g,collisionBoundary:f,collisionPadding:m,sticky:h,disableAnchorTracking:y??B,collisionAvoidance:x,keepMounted:!0}),U=B?"none":D.side,$=B?Rie:D.positionerStyles,q={open:R,side:U,align:D.align,anchorHidden:D.anchorHidden};K(()=>{v.set("popupSide",D.side)},[v,D.side]);let z=v.useStateSetter("positionerElement"),W=ex(t,q,{styles:$,transitionStatus:M,props:S,refs:[n,z],hidden:!C,inert:!R}),X=Or.useRef(0),Q=oe(te=>{if(v.context.valuesRef.current.length===0)return;let ye=X.current;X.current=te.size;let ke=Re(xe.none);if(ye!==0&&!v.state.multiple&&P!==null&&cf(v.context.valuesRef.current,P,A)===-1){let Se=v.context.initialValueRef.current,ue=Se!=null&&cf(v.context.valuesRef.current,Se,A)!==-1?Se:null;v.context.setValue(ue,ke),ue===null&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null)}if(ye!==0&&v.state.multiple&&Array.isArray(P)){let le=P.filter(Se=>cf(v.context.valuesRef.current,Se,A)!==-1);le.length!==P.length&&(v.context.setValue(le,ke),le.length===0&&(v.set("selectedIndex",null),v.context.selectedItemTextRef.current=null))}if(R&&B){v.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let le={height:""};Gd(k,le),Gd(v.context.popupRef.current,le)}}),he=Or.useMemo(()=>({...D,side:U,alignItemWithTriggerActive:B,setControlledAlignItemWithTrigger:V,scrollUpArrowRef:E,scrollDownArrowRef:O}),[D,U,B,V]);return(0,yf.jsx)(dh,{elementsRef:v.context.listRef,labelsRef:v.context.labelsRef,onMapChange:Q,children:(0,yf.jsxs)(Vk.Provider,{value:he,children:[C&&N&&(0,yf.jsx)(Fb,{inert:Md(!R),cutout:I}),W]})})})});var Bk,Hk=p(()=>{"use strict";Bk="--transform-origin"});function k9(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function Ix(e){return Fd(e.scrollHeight,e.clientHeight)}function R9(e){return ef.getScale(e)}function wf(e,t,n){return e/n[t]}function Nx(e,t){return Os({x:wf(e.x,"x",t),y:wf(e.y,"y",t),width:wf(e.width,"x",t),height:wf(e.height,"y",t)})}function Eie(e){let{style:t}=e,n={};for(let[o,r]of C9)n[o]=t.getPropertyValue(o),t.setProperty(o,r,"important");return()=>{for(let[o]of C9){let r=n[o];r?t.setProperty(o,r):t.removeProperty(o)}}}var Lr,Mx,Cie,E9,C9,T9=p(()=>{"use strict";"use client";Lr=l(H(),1);Ls();Bi();Rr();dt();xn();Fe();Mi();Sk();Xo();fo();Ce();$d();Ak();sn();Aa();Ye();Px();Dt();Vt();D8();of();Qb();Rx();k7();Od();Hk();Mx=l(T(),1),Cie={...ri,...Co},E9=Lr.forwardRef(function(t,n){let{render:o,className:r,style:i,finalFocus:s,...a}=t,d=Lt(),c=d.useState("multiple"),u=d.useState("readOnly"),f=d.useState("highlightItemOnHover"),m=Cx(),{side:g,align:h,alignItemWithTriggerActive:y,isPositioned:b,setControlledAlignItemWithTrigger:x}=Xa(),w=L8(!0)!=null,S=qi(),{nonce:v,disableStyleElements:_}=_7(),R=d.useState("id"),C=d.useState("open"),N=d.useState("openMethod"),P=d.useState("mounted"),L=d.useState("popupProps"),k=d.useState("transitionStatus"),I=d.useState("triggerElement"),A=d.useState("positionerElement"),M=d.useState("listElement"),E=Lr.useRef(!1),O=Lr.useRef(!1),F=Lr.useRef({}),V=ao(),B=oe(q=>{if(!A||!d.context.popupRef.current||!O.current)return;let z=A.style.top==="0px",W=A.style.bottom==="0px";if(E.current||!y||!z&&!W){d.context.handleScrollArrowVisibility(q);return}let X=R9(A),Q=wf(A.getBoundingClientRect().height,"y",X),he=Le(A),te=tt(A),ye=te.getComputedStyle(A),ke=parseFloat(ye.marginTop),le=parseFloat(ye.marginBottom),Se=k9(te.getComputedStyle(d.context.popupRef.current)),ie=Math.min(he.documentElement.clientHeight-ke-le,Se),ue=q.scrollTop,de=Ix(q),Y=null,me=pe=>{A.style.height=`${pe}px`},Z=z?de-ue:ue,we=Math.min(Q+Z,ie);if(Z<=Qo){let pe=ac(Z,0,ie-Q);pe>0&&me(Q+pe),q.scrollTop=z?de:0,ie-(Q+pe)<=Qo&&(E.current=!0),d.context.handleScrollArrowVisibility(q);return}if(ie-we>Qo)Y=z?1/0:0;else if(W&&ue<de){let pe=Q+Z-ie;Y=ue-(Z-pe)}let J=Math.ceil(we);if(J!==0&&me(J),Y!=null){let pe=ac(Y,0,Ix(q));Math.abs(q.scrollTop-pe)>Qo&&(q.scrollTop=pe)}J>=ie-Qo&&(E.current=!0),d.context.handleScrollArrowVisibility(q)});Lr.useImperativeHandle(d.context.scrollHandlerRef,()=>B,[B]),Ro({open:C,ref:d.context.popupRef,onComplete(){C&&d.context.onOpenChangeComplete(!0)}});let D={open:C,transitionStatus:k,side:g,align:h};K(()=>{!A||!d.context.popupRef.current||Object.keys(F.current).length||(F.current={top:A.style.top||"0",left:A.style.left||"0",right:A.style.right,height:A.style.height,bottom:A.style.bottom,minHeight:A.style.minHeight,maxHeight:A.style.maxHeight,marginTop:A.style.marginTop,marginBottom:A.style.marginBottom})},[d,A]),K(()=>{C||y||(O.current=!1,E.current=!1,Gd(A,F.current))},[C,y,A]),K(()=>{let q=d.context.popupRef.current;if(!C||!I||!A||!q||y&&!b||d.state.transitionStatus==="ending")return;if(O.current=!0,q.style.removeProperty(Bk),!y){V.request(()=>d.context.handleScrollArrowVisibility(M||q));return}let z=Eie(q);try{let W=d.context.selectedItemTextRef.current;W?.isConnected||(W=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let X=d.context.valueRef.current,Q=tt(A),he=Q.getComputedStyle(A),te=Q.getComputedStyle(q),ye=Le(I),ke=R9(I),le=Nx(I.getBoundingClientRect(),ke),Se=Nx(A.getBoundingClientRect(),ke),ie=le.height,ue=M||q,de=ue.scrollHeight,Y=parseFloat(te.borderBottomWidth),me=parseFloat(he.marginTop)||10,Z=parseFloat(he.marginBottom)||10,we=parseFloat(he.minHeight)||100,J=k9(te),pe=5,Ae=5,Ue=20,G=ye.documentElement.clientHeight-me-Z,re=ye.documentElement.clientWidth,se=G-le.bottom+ie,ne,ge=S==="rtl"?le.right-Se.width:le.left,Ze=0;if(W&&X){let Yt=Nx(X.getBoundingClientRect(),ke);ne=Nx(W.getBoundingClientRect(),ke),ge=Se.left+(S==="rtl"?Yt.right-ne.right:Yt.left-ne.left);let _o=Yt.top-le.top+Yt.height/2;Ze=ne.top-Se.top+ne.height/2-_o}let ut=se+Ze+Z+Y,et=Math.min(G,ut),bt=G-me-Z,ln=ut-et,jo=re-Ae;A.style.left=`${ac(ge,pe,jo-Se.width)}px`,A.style.height=`${et}px`,A.style.maxHeight="none",A.style.marginTop=`${me}px`,A.style.marginBottom=`${Z}px`,q.style.height="100%";let So=Ix(ue),cn=ln>=So-Qo;cn&&(et=Math.min(G,Se.height)-(ln-So));let ro=le.top<Ue||le.bottom>G-Ue||Math.ceil(et)+Qo<Math.min(de,we),ct=(Q.visualViewport?.scale??1)!==1&&St.engine.webkit;if(ro||ct){Gd(A,F.current),x(!1);return}let io=Math.max(we,et);if(cn){let Yt=Math.max(0,G-ut);A.style.top=Se.height>=bt?"0":`${Yt}px`,A.style.height=`${et}px`,ue.scrollTop=Ix(ue)}else A.style.bottom="0",ue.scrollTop=ln;if(ne){let Yt=Se.top,_o=Se.height,br=ne.top+ne.height/2,xr=ac(_o>0?(br-Yt)/_o*100:50,0,100);q.style.setProperty(Bk,`50% ${xr}%`)}(io===G||et>=J)&&(E.current=!0),d.context.handleScrollArrowVisibility(ue),f&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{z()}},[d,C,A,I,y,x,V,M,f,S,b]),Lr.useEffect(()=>{if(!y||!A||!C)return;let q=tt(A);function z(W){d.context.setOpen(!1,Re(xe.windowResize,W))}return Ve(q,"resize",z)},[d,y,A,C]);let U={...M?{role:"presentation"}:{role:"listbox","aria-multiselectable":c||void 0,"aria-readonly":u||void 0,id:`${R}-list`},onKeyDown(q){w&&Nd.has(q.key)&&q.stopPropagation()},onScroll(q){M||B(q.currentTarget)},...y&&{style:M?{height:"100%"}:Tx},className:!M&&y?xf.className:void 0},$=ve("div",t,{ref:[n,d.context.popupRef],state:D,stateAttributesMapping:Cie,props:[L,U,Vd(k),a]});return(0,Mx.jsxs)(Lr.Fragment,{children:[!_&&xf.getElement(v),(0,Mx.jsx)(qu,{context:m,modal:!1,disabled:!P,openInteractionType:N,returnFocus:s,restoreFocus:!0,children:$})]})});C9=[["transform","none"],["scale","1"],["translate","0 0"]]});var P9,I9,N9=p(()=>{"use strict";"use client";P9=l(H(),1);fo();$d();Ye();Ak();Px();I9=P9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),d=a.useState("multiple"),c=a.useState("readOnly"),{alignItemWithTriggerActive:u}=Xa(),f=a.useState("hasScrollArrows"),m=a.useState("openMethod"),h={id:`${a.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":c||void 0,onScroll(b){a.context.scrollHandlerRef.current?.(b.currentTarget)},...u&&{style:Tx},className:f&&m!=="touch"?xf.className:void 0},y=a.useStateSetter("listElement");return ve("div",t,{ref:[n,y],props:[h,s]})})});function Ox(){let e=Ax.useContext(Fk);if(!e)throw new Error(ot(57));return e}var Ax,Fk,Lx=p(()=>{"use strict";"use client";gn();Ax=l(H(),1),Fk=Ax.createContext(void 0)});var li,M9,A9,O9=p(()=>{"use strict";"use client";li=l(H(),1);Fe();fo();f4();Ye();Lx();Iu();Dt();Vt();df();Cr();M9=l(T(),1),A9=li.memo(li.forwardRef(function(t,n){let{render:o,className:r,style:i,value:s=null,label:a,disabled:d=!1,nativeButton:c=!1,...u}=t,f=li.useRef(null),m=u4({guess:!0,label:a,textRef:f}),g=Lt(),{props:h,multiple:y,disabled:b,readOnly:x,isItemEqualToValue:w}=g.useState("itemRoot"),S=b||d,v=g.useState("isActive",m.index),_=g.useState("open"),R=g.useState("isSelected",s),C=g.useState("isSelectedByFocus",m.index),N=m.index,P=li.useRef(null);K(()=>{let D=g.context.valuesRef.current;return D[N]=s,()=>{delete D[N]}},[N,s,g]),K(()=>{let D=g.state.value,U=g.state.selectedIndex,$=U,q;y&&Array.isArray(D)?($=l6(N,s,g.context.valuesRef.current,D,w,U),q=$===N,N===U&&!q&&(g.context.selectedItemTextRef.current=null)):(q=D!==void 0&&Fs(s,D,w),q&&($=N)),g.set("selectedIndex",$),q&&f.current&&(g.context.selectedItemTextRef.current=f.current)},[N,y,w,g,s]);let L=li.useRef("mouse"),k=li.useRef(!1),{getButtonProps:I,buttonRef:A}=qo({disabled:S,focusableWhenDisabled:!0,native:c,composite:!0}),M={disabled:S,selected:R,highlighted:v};function E(D){if(b||x)return;let U=g.state.value;if(y){let $=Array.isArray(U)?U:[],q=R?c6($,s,w):[...$,s];g.context.setValue(q,Re(xe.itemPress,D))}else g.context.setValue(s,Re(xe.itemPress,D)),g.context.setOpen(!1,Re(xe.itemPress,D))}function O(){g.context.selectionRef.current.dragY=0}let F={role:"option","aria-selected":R,tabIndex:_&&v?0:-1,onKeyDown(D){g.set("activeIndex",N),D.key===" "&&g.context.typingRef.current&&D.preventDefault()},onClick(D){let U=L.current!=="touch",$=D.nativeEvent.pointerType,q=U&&Hi(D.nativeEvent)&&($!==void 0||v),z=U&&!q&&!k.current;k.current=!1,!(S||z)&&E(D.nativeEvent)},onPointerEnter(D){L.current=D.pointerType},onPointerMove(D){if(D.pointerType==="mouse"&&D.buttons===1){let U=g.context.selectionRef.current;U.dragY+=D.movementY,U.dragY**2>=64&&(U.allowUnselectedMouseUp=!0)}},onPointerDown(D){L.current=D.pointerType,k.current=!0,O()},onMouseUp(){if(O(),S||L.current==="touch"||k.current)return;let D=!g.context.selectionRef.current.allowSelectedMouseUp&&R,U=!g.context.selectionRef.current.allowUnselectedMouseUp&&!R;D||U||(k.current=!0,P.current?.click(),k.current=!1)}},V=ve("div",t,{ref:[A,n,m.ref,P],state:M,props:[h,F,u,I]}),B=li.useMemo(()=>({selected:R,index:N,textRef:f,selectedByFocus:C}),[R,N,f,C]);return(0,M9.jsx)(Fk.Provider,{value:B,children:V})}))});var L9,D9,V9,B9=p(()=>{"use strict";"use client";L9=l(H(),1);Lx();T8();D9=l(T(),1),V9=L9.forwardRef(function(t,n){let{selected:o}=Ox();return t.keepMounted||o?(0,D9.jsx)(E8,{...t,selected:o,ref:n}):null})});var qd,H9,F9=p(()=>{"use strict";"use client";qd=l(H(),1);fo();Lx();Ye();H9=qd.memo(qd.forwardRef(function(t,n){let{index:o,textRef:r,selectedByFocus:i}=Ox(),s=Lt(),{render:a,className:d,style:c,...u}=t,f=qd.useCallback(g=>{g&&(o===0&&(s.context.firstItemTextRef.current=g),i&&(s.context.selectedItemTextRef.current=g))},[s,o,i]);return ve("div",t,{ref:[f,n,r],props:u})}))});var j9,z9,U9=p(()=>{"use strict";"use client";j9=l(H(),1);$d();fo();Ce();Ye();z9=j9.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Lt(),{side:d,align:c,arrowRef:u,arrowStyles:f,arrowUncentered:m,alignItemWithTriggerActive:g}=Xa(),y={open:a.useState("open"),side:d,align:c,uncentered:m},b=ve("div",t,{state:y,ref:[u,n],props:[{style:f,"aria-hidden":!0},s],stateAttributesMapping:md});return g?null:b})});function Tie(e,t,n,o,r,i){if(t){let u=0,f=n+r-Qo;for(let h=0;h<e.length;h+=1){let y=e[h];if(y&&y.offsetTop>=f){u=h;break}}let m=Math.max(0,u-1),g=e[m];return m<u&&g?jd(g.offsetTop-r,i):0}let s=e.length-1,a=n+o-r+Qo;for(let u=0;u<e.length;u+=1){let f=e[u];if(f&&f.offsetTop+f.offsetHeight>a){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),c=e[d];return d>s&&c?jd(c.offsetTop+c.offsetHeight-o+r,i):i}var W9,Dx,jk=p(()=>{"use strict";"use client";W9=l(H(),1);$n();Fe();fo();$d();ld();Aa();Ye();sn();Rx();Dx=W9.forwardRef(function(t,n){let{render:o,className:r,style:i,direction:s,keepMounted:a,...d}=t,c=s==="up",u=Lt(),{side:f,scrollDownArrowRef:m,scrollUpArrowRef:g}=Xa(),h=c?"scrollUpArrowVisible":"scrollDownArrowVisible",y=u.useState(h),b=u.useState("openMethod"),x=y&&b!=="touch",w=Rt(),S=c?g:m,{mounted:v,transitionStatus:_,setMounted:R}=Ai(x);K(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),Ro({open:x,ref:S,onComplete(){x||R(!1)}});let P=ve("div",t,{ref:[n,S],state:{direction:s,visible:x,side:f,transitionStatus:_},props:[{"aria-hidden":!0,children:c?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(k){if(k.movementX===0&&k.movementY===0||w.isStarted())return;u.set("activeIndex",null);function I(){let A=u.state.listElement??u.context.popupRef.current;if(!A)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(A);let M=Fd(A.scrollHeight,A.clientHeight),E=jd(A.scrollTop,M),O=E===(c?0:M),F=u.context.listRef.current;if(E!==A.scrollTop&&(A.scrollTop=E),O){w.clear();return}if(F.length>0){let V=S.current?.offsetHeight||0;A.scrollTop=Tie(F,c,E,A.clientHeight,V,M)}w.start(40,I)}w.start(40,I)},onMouseLeave(){w.clear()}},d],stateAttributesMapping:Co});return v||a?P:null})});var $9,G9,q9,Y9=p(()=>{"use strict";"use client";$9=l(H(),1);jk();G9=l(T(),1),q9=$9.forwardRef(function(t,n){return(0,G9.jsx)(Dx,{...t,ref:n,direction:"down"})})});var K9,X9,Z9,J9=p(()=>{"use strict";"use client";K9=l(H(),1);jk();X9=l(T(),1),Z9=K9.forwardRef(function(t,n){return(0,X9.jsx)(Dx,{...t,ref:n,direction:"up"})})});function Q9(){let e=Vx.useContext(zk);if(e===void 0)throw new Error(ot(56));return e}var Vx,zk,Uk=p(()=>{"use strict";"use client";gn();Vx=l(H(),1),zk=Vx.createContext(void 0)});var Yd,eD,tD,nD=p(()=>{"use strict";"use client";Yd=l(H(),1);Uk();Ye();eD=l(T(),1),tD=Yd.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,[a,d]=Yd.useState(),c=Yd.useMemo(()=>({labelId:a,setLabelId:d}),[a,d]),u=ve("div",t,{ref:n,props:[{role:"group","aria-labelledby":a},s]});return(0,eD.jsx)(zk.Provider,{value:c,children:u})})});var oD,rD,iD=p(()=>{"use strict";"use client";oD=l(H(),1);Fe();Eo();Uk();Ye();rD=oD.forwardRef(function(t,n){let{render:o,className:r,style:i,id:s,...a}=t,{setLabelId:d}=Q9(),c=Mt(s);return K(()=>(d(c),()=>{d(f=>f===c?void 0:f)}),[c,d]),ve("div",t,{ref:n,props:[{id:c,"aria-hidden":!0},a]})})});var sD,aD=p(()=>{"use strict";"use client";q6();sD=G6});var rt={};Wt(rt,{Arrow:()=>z9,Backdrop:()=>y9,Group:()=>tD,GroupLabel:()=>rD,Icon:()=>u9,Item:()=>A9,ItemIndicator:()=>V9,ItemText:()=>H9,Label:()=>n9,List:()=>I9,Popup:()=>E9,Portal:()=>h9,Positioner:()=>v9,Root:()=>QL,ScrollDownArrow:()=>q9,ScrollUpArrow:()=>Z9,Separator:()=>sD,Trigger:()=>s9,Value:()=>c9});var lD=p(()=>{"use strict";e9();o9();a9();d9();f9();b9();w9();S9();T9();N9();O9();B9();F9();U9();Y9();J9();nD();iD();aD()});var cD=p(()=>{"use strict"});var RAe,dD=p(()=>{"use strict";Ce();RAe=We.popupOpen});var EAe,TAe,PAe,IAe,pD=p(()=>{"use strict";Ce();EAe=j.open,TAe=j.closed,PAe=j.startingStyle,IAe=j.endingStyle});var MAe,AAe,OAe,LAe,DAe,uD=p(()=>{"use strict";Ce();MAe=j.open,AAe=j.closed,OAe=j.anchorHidden,LAe=j.side,DAe=j.align});var BAe,HAe,FAe,jAe,zAe,UAe,fD=p(()=>{"use strict";Ce();BAe=j.open,HAe=j.closed,FAe=j.startingStyle,jAe=j.endingStyle,zAe=j.side,UAe=j.align});var mD=p(()=>{"use strict"});var $Ae,GAe,gD=p(()=>{"use strict";sn();$Ae=ze.startingStyle,GAe=ze.endingStyle});var YAe,KAe,XAe,ZAe,hD=p(()=>{"use strict";Ce();YAe=j.open,KAe=j.closed,XAe=j.side,ZAe=j.align});var QAe,e6e,t6e,bD=p(()=>{"use strict";Ce();QAe=j.startingStyle,e6e=j.endingStyle,t6e=j.side});var o6e,r6e,i6e,xD=p(()=>{"use strict";Ce();o6e=j.startingStyle,r6e=j.endingStyle,i6e=j.side});var Zn=p(()=>{"use strict";lD();Dk();cD();dD();pD();Hk();uD();fD();mD();gD();hD();bD();xD();qa()});var yD=p(()=>{"use strict";qa()});var wD=p(()=>{"use strict"});var vD=p(()=>{"use strict"});var SD=p(()=>{"use strict"});var _D=p(()=>{"use strict"});var kD=p(()=>{"use strict"});var RD=p(()=>{"use strict"});var CD=p(()=>{"use strict"});var ED=p(()=>{"use strict";vD();SD();_D();kD();RD();wD();CD()});function TD(){let e=Bx.useContext(Wk);if(e===void 0)throw new Error(ot(63));return e}var Bx,Wk,$k=p(()=>{"use strict";"use client";gn();Bx=l(H(),1),Wk=Bx.createContext(void 0)});var PD,ID,Gk=p(()=>{"use strict";PD="data-checked",ID="data-unchecked"});var Hx,qk=p(()=>{"use strict";Zo();Gk();Hx={...un,checked(e){return e?{[PD]:""}:{[ID]:""}}}});var dc,vf,MD,AD=p(()=>{"use strict";"use client";dc=l(H(),1);lh();Vl();Fe();Nh();$t();Ye();Eo();Iu();$k();qk();$0();uo();Yb();pf();js();Nr();u8();uf();Dt();Vt();Ad();vf=l(T(),1),MD=dc.forwardRef(function(t,n){let{checked:o,className:r,defaultChecked:i,"aria-labelledby":s,form:a,id:d,inputRef:c,name:u,nativeButton:f=!1,onCheckedChange:m,readOnly:g=!1,required:h=!1,disabled:y=!1,render:b,uncheckedValue:x,value:w,style:S,...v}=t,{clearErrors:_}=Kn(),{state:R,setTouched:C,setDirty:N,validityData:P,setFilled:L,validationMode:k,disabled:I,name:A,validation:M}=Ot(),{labelId:E}=Xt(),O=I||y,F=A??u,V=dc.useRef(null),B=ko(V,c,M.inputRef),D=dc.useRef(null),U=Ld(O,D),$=Mt(),q=Ga({id:d}),z=f?void 0:q,[W,X]=Fl({controlled:o,default:!!i,name:"Switch",state:"checked"});$a(D,$,W,void 0,!O,u),K(()=>{L(W)},[W,L]),Gi(W,()=>{_(F),N(W!==P.initialValue),M.change(W)});let{getButtonProps:Q,buttonRef:he}=qo({disabled:O,native:f}),te=p8(s,E,V,!f,z,v["aria-label"]),ye={id:f?q:$,role:"switch","aria-checked":W,"aria-readonly":g||void 0,"aria-required":h||void 0,"aria-labelledby":te,onFocus(){U(!0)},onBlur(){let ie=V.current;!ie||O||(C(!0),U(!1),k==="onBlur"&&M.commit(ie.checked))},onClick(ie){if(g||O)return;ie.preventDefault();let ue=V.current;ue&&dd(ue,ie)}},ke={...M.getValidationProps(O),checked:W,disabled:O,form:a,id:z,name:F,required:h,style:F?Ih:gd,tabIndex:-1,type:"checkbox","aria-hidden":!0,ref:B,onChange(ie){if(ie.nativeEvent.defaultPrevented)return;if(g){ie.preventDefault();return}let ue=ie.currentTarget.checked,de=Re(xe.none,ie.nativeEvent);m?.(ue,de),!de.isCanceled&&X(ue)},onClick(ie){ie.stopPropagation()},onFocus(){D.current?.focus()},...w!==void 0?{value:w}:Qe},le=dc.useMemo(()=>({...R,checked:W,disabled:O,readOnly:g,required:h}),[R,W,O,g,h]),Se=ve("span",t,{state:le,ref:[n,D,he],props:[ye,v,Q,ie=>M.getValidationProps(O,ie)],stateAttributesMapping:Hx});return(0,vf.jsxs)(Wk.Provider,{value:le,children:[Se,!W&&F&&x!==void 0&&(0,vf.jsx)("input",{type:"hidden",form:a,name:F,value:x,disabled:O}),(0,vf.jsx)("input",{...ke,suppressHydrationWarning:!0})]})})});var OD,LD,DD=p(()=>{"use strict";"use client";OD=l(H(),1);$k();Ye();qk();LD=OD.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=TD();return ve("span",t,{state:a,ref:n,stateAttributesMapping:Hx,props:s})})});var Sf={};Wt(Sf,{Root:()=>MD,Thumb:()=>LD});var VD=p(()=>{"use strict";AD();DD()});var BD=p(()=>{"use strict"});var Yk=p(()=>{"use strict";VD();Gk();BD()});var HD=p(()=>{"use strict"});var FD=p(()=>{"use strict"});var U6e,W6e,jD=p(()=>{"use strict";sn();U6e=ze.startingStyle,W6e=ze.endingStyle});var zD=p(()=>{"use strict"});var UD=p(()=>{"use strict"});var WD=p(()=>{"use strict"});var $D=p(()=>{"use strict"});var GD=p(()=>{"use strict";zD();HD();UD();FD();WD();jD();$D()});var qD=p(()=>{"use strict"});var YD=p(()=>{"use strict"});var q6e,Y6e,KD=p(()=>{"use strict";sn();q6e=ze.startingStyle,Y6e=ze.endingStyle});var XD=p(()=>{"use strict"});var ZD=p(()=>{"use strict"});var JD=p(()=>{"use strict"});var QD=p(()=>{"use strict"});var e3=p(()=>{"use strict"});var t3=p(()=>{"use strict"});var n3=p(()=>{"use strict"});var o3=p(()=>{"use strict"});var X6e,Z6e,J6e,r3=p(()=>{"use strict";Ce();X6e=j.anchorHidden,Z6e=j.side,J6e=j.align});var e8e,t8e,i3=p(()=>{"use strict";Ce();e8e=j.side,t8e=j.align});var s3=p(()=>{"use strict";XD();qD();ZD();YD();KD();JD();QD();e3();t3();n3();o3();r3();i3()});var a3=p(()=>{"use strict"});var l3=p(()=>{"use strict";a3()});var c3=p(()=>{"use strict"});var d3=p(()=>{"use strict";c3()});var p3=p(()=>{"use strict"});var u3=p(()=>{"use strict"});var f3=p(()=>{"use strict"});var m3=p(()=>{"use strict"});var g3=p(()=>{"use strict"});var h3=p(()=>{"use strict"});var b3=p(()=>{"use strict"});var x3=p(()=>{"use strict";p3();u3();f3();m3();g3();h3();b3()});function Dr(e){let t=Fx.useContext(Kk);if(t===void 0&&!e)throw new Error(ot(72));return t}var Fx,Kk,Za=p(()=>{"use strict";"use client";gn();Fx=l(H(),1),Kk=Fx.createContext(void 0)});function v3(){let e=new Ui,t=new Id(Object.freeze(S3(void 0,e)),Object.freeze(_3(e)),w3);return Object.assign(t,{setOpen:Je,cancelPendingOpen:Je})}function S3(e,t,n,o=!1){return{...lb(t,n,o),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function _3(e){return{popupRef:y3.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var y3,w3,jx,Xk=p(()=>{"use strict";y3=l(H(),1);Rd();$t();Dt();Vt();f_();Ir();w3={...cb,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},jx=class extends Pr{constructor(t,n,o){let r=new Ui;super(S3(t,r,n,o),_3(r),w3)}setOpen=(t,n)=>{GN(this,t,n,{extraState:{openChangeReason:n.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,Re(xe.triggerPress,t))}}});function Sse({store:e,disabled:t,trackCursorAxis:n}){let o=e.useState("floatingRootContext"),r=ec(o,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=ES(o,{enabled:!t&&n!=="none",axis:n==="none"?void 0:n}),s=Kd.useMemo(()=>kt(i.reference,r.reference),[i.reference,r.reference]);return Qh(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Qe}),null}var Kd,_f,k3,R3=p(()=>{"use strict";"use client";Kd=l(H(),1);kd();$t();Fe();Za();Xo();Dt();Ir();Na();Xk();Vt();_f=l(T(),1),k3=Ju(function(t){let{disabled:n=!1,defaultOpen:o=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:a,onOpenChange:d,onOpenChangeComplete:c,handle:u,triggerId:f,defaultTriggerId:m=null,children:g}=t,h=Yh((k,I)=>new jx({open:o,openProp:r,activeTriggerId:m,triggerIdProp:f},k,I));h.useControlledProp("openProp",r),h.useControlledProp("triggerIdProp",f),h.useContextCallback("onOpenChange",d),h.useContextCallback("onOpenChangeComplete",c);let y=h.useState("open"),b=!n&&y,x=h.useState("activeTriggerId"),w=h.useState("mounted"),S=h.useState("payload");h.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:n}),Zh(h,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:v,transitionStatus:_}=Jh(b,h),R=h.useState("isInstantPhase"),C=h.useState("instantType"),N=h.useState("lastOpenChangeReason"),P=Kd.useRef(null);K(()=>{y&&n&&h.setOpen(!1,Re(xe.disabled))},[y,n,h]),K(()=>{_==="ending"&&N===xe.none||_!=="ending"&&R?(C!=="delay"&&(P.current=C),h.set("instantType","delay")):P.current!==null&&(h.set("instantType",P.current),P.current=null)},[_,R,N,C,h]),K(()=>{b&&x==null&&h.set("payload",void 0)},[h,x,b]),Kd.useImperativeHandle(a,()=>({unmount:v,close:()=>h.setOpen(!1,Re(xe.imperativeAction))}),[v,h]);let L=b||w||!n&&s!=="none";return(0,_f.jsxs)(Kk.Provider,{value:h,children:[u&&(0,_f.jsx)(Kh,{handle:u,store:h}),L&&(0,_f.jsx)(Sse,{store:h,disabled:n,trackCursorAxis:s}),typeof g=="function"?g({payload:S}):g]})})});function C3(){return zx.useContext(Zk)}var zx,Zk,Jk=p(()=>{"use strict";"use client";zx=l(H(),1),Zk=zx.createContext(void 0)});function T3(e){let t=mt(e);return je(t)?t:null}var Ux,E3,P3,I3=p(()=>{"use strict";"use client";gn();Ux=l(H(),1);At();kd();$n();Da();Za();Ce();Ye();Ir();Eo();Jk();Xo();co();Cr();Dt();Vt();fb();Du();Eh();E3="data-base-ui-tooltip-trigger";P3=nb(function(t,n){let{render:o,className:r,style:i,handle:s,payload:a,disabled:d,delay:c,closeOnClick:u=!0,closeDelay:f,id:m,...g}=t,h=Dr(!0),b=db(s)??h;if(!b)throw new Error(ot(82));let x=Mt(m),w=b.useState("isTriggerActive",x),S=b.useState("isOpenedByTrigger",x),v=b.useState("floatingRootContext"),_=Ux.useRef(null),R=f??0,{registerTrigger:C,isMountedByThisTrigger:N}=Xh(x,_,b,{payload:a,closeOnClick:u,closeDelay:R}),P=C3(),{activeIdRef:L,delayRef:k,isInstantPhase:I,hasProvider:A}=mS(v,{open:S}),M=Td(v);b.useSyncedValue("isInstantPhase",I);let E=b.useState("disabled"),O=d??E,F=vt(O),V=b.useState("trackCursorAxis"),B=b.useState("disableHoverablePopup"),D=Ux.useRef(!1),U=Rt(),$=Ux.useRef(void 0);function q(){return A&&L.current!=null?0:c??P??600}function z(le){let Se=_.current;if(!Se||!le)return!1;let ie=oi(le,`[${E3}]`);return ie!==null&&ie!==Se&&_e(Se,ie)}function W(le){let Se=z(le);return D.current=Se,Se&&(M.openChangeTimeout.clear(),M.restTimeout.clear(),M.restTimeoutPending=!1,U.clear()),Se}let X=XS(v,{enabled:!O,mouseOnly:!0,move:!1,handleClose:!B&&V!=="both"?e_():null,restMs:q,delay(){return f==null&&A?{close:ii(k.current,"close")}:{close:R}},triggerElementRef:_,isActiveTrigger:w,isClosing:()=>b.select("transitionStatus")==="ending",shouldOpen(){return!D.current}}),Q=GS(v,{enabled:!O}).reference,he=le=>{let Se=D.current,ie=T3(le),ue=W(ie),de=_.current,Y=de&&ie&&_e(de,ie);if(ue&&b.select("open")&&b.select("lastOpenChangeReason")===xe.triggerHover){b.setOpen(!1,Re(xe.triggerHover,le));return}if(Se&&!ue&&Y&&!F.current&&!b.select("open")&&de&&Yo($.current)){let me=()=>{!D.current&&!F.current&&!b.select("open")&&b.setOpen(!0,Re(xe.triggerHover,le,de))},Z=q();Z===0?(U.clear(),me()):U.start(Z,me)}},te=b.useState("appliedTriggerProps",N||V!=="none");return ve("button",t,{state:{open:S},ref:[n,C,_],props:[X,Q,te,{onMouseOver(le){he(le.nativeEvent)},onFocus(le){z(T3(le.nativeEvent))&&le.preventBaseUIHandler()},onMouseLeave(){D.current=!1,U.clear(),$.current=void 0},onPointerEnter(le){$.current=le.pointerType},onPointerDown(le){$.current=le.pointerType,b.set("closeOnClick",u),u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},onClick(le){u&&!b.select("open")&&b.cancelPendingOpen(le.nativeEvent)},id:x,[Ou]:O?"":void 0,[E3]:O?void 0:""},g],stateAttributesMapping:fd})})});function N3(){let e=Wx.useContext(Qk);if(e===void 0)throw new Error(ot(70));return e}var Wx,Qk,eR=p(()=>{"use strict";"use client";gn();Wx=l(H(),1),Qk=Wx.createContext(void 0)});var M3,tR,A3,O3=p(()=>{"use strict";"use client";M3=l(H(),1);Za();eR();mL();tR=l(T(),1),A3=M3.forwardRef(function(t,n){let{keepMounted:o=!1,...r}=t;return Dr().useState("mounted")||o?(0,tR.jsx)(Qk.Provider,{value:o,children:(0,tR.jsx)(fL,{ref:n,...r})}):null})});function Xd(){let e=$x.useContext(nR);if(e===void 0)throw new Error(ot(71));return e}var $x,nR,kf=p(()=>{"use strict";"use client";gn();$x=l(H(),1),nR=$x.createContext(void 0)});var Gx,L3,D3,V3=p(()=>{"use strict";"use client";Gx=l(H(),1);Za();kf();z_();eR();Zl();U_();L3=l(T(),1),D3=Gx.forwardRef(function(t,n){let{render:o,className:r,anchor:i,positionMethod:s="absolute",side:a="top",align:d="center",sideOffset:c=0,alignOffset:u=0,collisionBoundary:f="clipping-ancestors",collisionPadding:m=5,arrowPadding:g=5,sticky:h=!1,disableAnchorTracking:y=!1,collisionAvoidance:b=CN,style:x,...w}=t,S=Dr(),v=N3(),_=S.useState("open"),R=S.useState("mounted"),C=S.useState("trackCursorAxis"),N=S.useState("disableHoverablePopup"),P=S.useState("floatingRootContext"),L=S.useState("instantType"),k=S.useState("transitionStatus"),I=S.useState("adaptiveOrigin"),A=Jb({anchor:i,positionMethod:s,floatingRootContext:P,mounted:R,side:a,sideOffset:c,align:d,alignOffset:u,collisionBoundary:f,collisionPadding:m,sticky:h,arrowPadding:g,disableAnchorTracking:y,keepMounted:v,collisionAvoidance:b,adaptiveOrigin:I}),M=Gx.useMemo(()=>({open:_,side:A.side,align:A.align,anchorHidden:A.anchorHidden,instant:C!=="none"?"tracking-cursor":L}),[_,A.side,A.align,A.anchorHidden,C,L]),E=ex(t,M,{styles:A.positionerStyles,transitionStatus:k,props:w,refs:[n,S.useStateSetter("positionerElement")],hidden:!R,inert:!_||C==="both"||N});return(0,L3.jsx)(nR.Provider,{value:A,children:E})})});var B3,H3,F3=p(()=>{"use strict";"use client";B3=l(H(),1);Za();kf();Ce();Aa();Ye();Qb();Xo();Ir();H3=B3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Dr(),{side:d,align:c}=Xd(),u=a.useState("open"),f=a.useState("instantType"),m=a.useState("transitionStatus"),g=a.useState("popupProps"),h=a.useState("floatingRootContext"),y=a.useState("disabled"),b=a.useState("closeDelay");Ro({open:u,ref:a.context.popupRef,onComplete(){u&&a.context.onOpenChangeComplete?.(!0)}}),KS(h,{enabled:!y,closeDelay:b});let x=a.useStateSetter("popupElement");return ve("div",t,{state:{open:u,side:d,align:c,instant:f,transitionStatus:m},ref:[n,a.context.popupRef,x],props:[Sd,g,Vd(m),s],stateAttributesMapping:md})})});var j3,z3,U3=p(()=>{"use strict";"use client";j3=l(H(),1);kf();Ce();Ye();Za();z3=j3.forwardRef(function(t,n){let{render:o,className:r,style:i,...s}=t,a=Dr(),{arrowRef:d,side:c,align:u,arrowUncentered:f,arrowStyles:m}=Xd(),g=a.useState("open"),h=a.useState("instantType");return ve("div",t,{state:{open:g,side:c,align:u,uncentered:f,instant:h},ref:[n,d],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:ri})})});var W3,oR,$3,G3=p(()=>{"use strict";"use client";W3=l(H(),1);Xo();Jk();oR=l(T(),1),$3=function(t){let{delay:n,closeDelay:o,timeout:r=400}=t,i=W3.useMemo(()=>({open:n,close:o}),[n,o]);return(0,oR.jsx)(Zk.Provider,{value:n,children:(0,oR.jsx)(fS,{delay:i,timeoutMs:r,children:t.children})})}});var q3,Y3,K3=p(()=>{"use strict";"use client";q3=l(H(),1);Za();kf();Ye();t7();Y3=q3.forwardRef(function(t,n){let{render:o,className:r,style:i,children:s,...a}=t,d=Dr(),c=Xd(),u=d.useState("instantType"),{children:f,state:m}=e7({store:d,side:c.side,children:s}),g={activationDirection:m.activationDirection,transitioning:m.transitioning,instant:u};return ve("div",t,{state:g,ref:n,props:[a,{children:f}],stateAttributesMapping:Q8})})});function X3(){return new Rf}var Rf,Z3=p(()=>{"use strict";Xk();Gh();Rf=class extends vd{constructor(){super(v3(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var Jt={};Wt(Jt,{Arrow:()=>z3,Handle:()=>Rf,Popup:()=>H3,Portal:()=>A3,Positioner:()=>D3,Provider:()=>$3,Root:()=>k3,Trigger:()=>P3,Viewport:()=>Y3,createHandle:()=>X3});var J3=p(()=>{"use strict";R3();I3();O3();V3();F3();U3();G3();K3();Z3()});var Q3=p(()=>{"use strict"});var U7e,W7e,$7e,G7e,q7e,eV=p(()=>{"use strict";Ce();U7e=j.open,W7e=j.closed,$7e=j.anchorHidden,G7e=j.side,q7e=j.align});var K7e,X7e,Z7e,J7e,Q7e,eOe,tV=p(()=>{"use strict";Ce();K7e=j.open,X7e=j.closed,Z7e=j.startingStyle,J7e=j.endingStyle,Q7e=j.side,eOe=j.align});var nOe,oOe,rOe,iOe,nV=p(()=>{"use strict";Ce();nOe=j.open,oOe=j.closed,rOe=j.side,iOe=j.align});var oV=p(()=>{"use strict"});var rV=p(()=>{"use strict"});var ci=p(()=>{"use strict";J3();Eh();Q3();eV();tV();nV();oV();rV()});function Jn(e){return ve(e.defaultTagName??"div",e,e)}var iV=p(()=>{"use strict";Ye()});var sV=p(()=>{"use strict";iV()});var Yi=p(()=>{"use strict";I4();t6();i8();n4();Z_();g8();w8();k8();A8();S7();R7();Ya();ux();B7();Ar();fO();mO();Sx();y7();CO();Na();TO();FO();KO();QO();dL();kL();NL();VL();Mk();XL();Zn();yD();ED();Yk();GD();s3();l3();d3();x3();ci();sV();});var er=xt((eLe,aV)=>{"use strict";aV.exports=window.wp.compose});function iR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ise(document)),e.__wpStyleRuntime}function Pse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${rR}]`))if(n.getAttribute(rR)===t)return!0;return!1}function lV(e,t,n){if(!e.head)return;let o=iR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Pse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(rR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ise(e){let t=iR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Nse(e,t){let n=iR();n.styles.set(e,t);for(let o of n.documents.keys())lV(o,e,t)}var rR,sR,cV=p(()=>{"use strict";rR="data-wp-hash";typeof process>"u",Nse("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");sR={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var dV,aR,lR,pV=p(()=>{"use strict";Me();dV=l(Ne(),1);cV();aR=l(T(),1),lR=(0,dV.forwardRef)(function({className:t,color:n,style:o,...r},i){return(0,aR.jsx)("svg",{className:ee(sR.spinner,t),style:n===void 0?o:{...o,color:n},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,aR.jsx)("path",{className:sR.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var cR=p(()=>{"use strict";pV()});function pR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Ase(document)),e.__wpStyleRuntime}function Mse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${dR}]`))if(n.getAttribute(dR)===t)return!0;return!1}function uV(e,t,n){if(!e.head)return;let o=pR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Mse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(dR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Ase(e){let t=pR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Ose(e,t){let n=pR();n.styles.set(e,t);for(let o of n.documents.keys())uV(o,e,t)}var dR,No,qx=p(()=>{"use strict";dR="data-wp-hash";typeof process>"u",Ose("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');No={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function fR(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Dse(document)),e.__wpStyleRuntime}function Lse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${uR}]`))if(n.getAttribute(uR)===t)return!0;return!1}function fV(e,t,n){if(!e.head)return;let o=fR(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Lse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(uR,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Dse(e){let t=fR();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)fV(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Vse(e,t){let n=fR();n.styles.set(e,t);for(let o of n.documents.keys())fV(o,e,t)}var uR,Ja,Cf=p(()=>{"use strict";uR="data-wp-hash";typeof process>"u",Vse("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");Ja={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as Bse}from"@wordpress/a11y";var Yx,mV,Kx,gV,hV=p(()=>{"use strict";Z_();Me();Yx=l(Ne(),1),mV=l(Ie(),1);cR();qx();Ns();Cf();Oi();Kx=l(T(),1),gV=(0,Yx.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:a,loadingAnnouncement:d=(0,mV.__)("Loading"),children:c,...u},f){let m=ee(hn.button,Gn["box-sizing"],Ja["outset-ring--focus-except-active"],n!=="unstyled"&&No.button,No[`is-${t}`],No[`is-${n}`],No[`is-${o}`],a&&No["is-loading"],r);return(0,Yx.useEffect)(()=>{a&&d&&Bse(d)},[a,d]),(0,Kx.jsxs)(X_,{ref:f,className:m,focusableWhenDisabled:i,disabled:s??a,...u,children:[c,a&&n!=="unstyled"&&(0,Kx.jsx)(lR,{className:No.spinner})]})})});var ae=xt((xLe,bV)=>{"use strict";bV.exports=window.wp.primitives});var xV,yV,wV,pt,vV=p(()=>{"use strict";xV=l(Ne(),1),yV=l(ae(),1),wV=l(T(),1),pt=(0,xV.forwardRef)(function({icon:t,size:n=24,style:o,...r},i){let s=t.props.style||o?{...t.props.style,...o}:void 0;return(0,wV.jsx)(yV.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:n,height:n})})});var Qa=p(()=>{"use strict";vV()});var SV,_V,Ef,mR=p(()=>{"use strict";Me();SV=l(Ne(),1);Qa();qx();_V=l(T(),1),Ef=(0,SV.forwardRef)(function({className:t,icon:n,...o},r){return(0,_V.jsx)(pt,{ref:r,icon:n,className:ee(No.icon,t),size:24,...o})})});var Qn,gR=p(()=>{"use strict";hV();mR();Ef.displayName="Button.Icon";Qn=Object.assign(gV,{Icon:Ef})});var Xx,hR,bR,kV=p(()=>{"use strict";Xx=l(ae(),1),hR=l(T(),1),bR=(0,hR.jsx)(Xx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hR.jsx)(Xx.Path,{d:"M7.5 5H16.5M4 12H20M7.5 19H16.5"})})});var Zx,xR,yR,RV=p(()=>{"use strict";Zx=l(ae(),1),xR=l(T(),1),yR=(0,xR.jsx)(Zx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,xR.jsx)(Zx.Path,{d:"M4 5H13M4 12H20M4 19H13"})})});var Jx,wR,vR,CV=p(()=>{"use strict";Jx=l(ae(),1),wR=l(T(),1),vR=(0,wR.jsx)(Jx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wR.jsx)(Jx.Path,{d:"M11 5H20M4 12H20M11 19H20"})})});var Qx,SR,Tf,EV=p(()=>{"use strict";Qx=l(ae(),1),SR=l(T(),1),Tf=(0,SR.jsx)(Qx.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,SR.jsx)(Qx.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var ey,_R,Ki,TV=p(()=>{"use strict";ey=l(ae(),1),_R=l(T(),1),Ki=(0,_R.jsx)(ey.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_R.jsx)(ey.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var ty,kR,Xi,PV=p(()=>{"use strict";ty=l(ae(),1),kR=l(T(),1),Xi=(0,kR.jsx)(ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,kR.jsx)(ty.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var ny,RR,CR,IV=p(()=>{"use strict";ny=l(ae(),1),RR=l(T(),1),CR=(0,RR.jsx)(ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RR.jsx)(ny.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var oy,ER,Vr,NV=p(()=>{"use strict";oy=l(ae(),1),ER=l(T(),1),Vr=(0,ER.jsx)(oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,ER.jsx)(oy.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var ry,TR,PR,MV=p(()=>{"use strict";ry=l(ae(),1),TR=l(T(),1),PR=(0,TR.jsx)(ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,TR.jsx)(ry.Path,{d:"M5.18723 9.52035C6.39058 6.21416 9.79402 4.24918 13.25895 4.86014C16.72388 5.4711 19.25 8.48162 19.25 12C19.25 15.51838 16.72388 18.5289 13.25895 19.13986C9.79402 19.75082 6.39058 17.78584 5.18723 14.47965M4.5 6V9.5H8M14.5 14.5L12 12V7.75"})})});var Pf,If,Nf,AV=p(()=>{"use strict";Pf=l(ae(),1),If=l(T(),1),Nf=(0,If.jsxs)(Pf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,If.jsx)(Pf.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,If.jsx)(Pf.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var iy,IR,NR,OV=p(()=>{"use strict";iy=l(ae(),1),IR=l(T(),1),NR=(0,IR.jsx)(iy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IR.jsx)(iy.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var sy,MR,el,LV=p(()=>{"use strict";sy=l(ae(),1),MR=l(T(),1),el=(0,MR.jsx)(sy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,MR.jsx)(sy.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var ay,AR,OR,DV=p(()=>{"use strict";ay=l(ae(),1),AR=l(T(),1),OR=(0,AR.jsx)(ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AR.jsx)(ay.Path,{d:"M8 11.75H16M5 16.25H19C19.6904 16.25 20.25 15.6904 20.25 15V8.5C20.25 7.80964 19.6904 7.25 19 7.25H5C4.30964 7.25 3.75 7.80964 3.75 8.5V15C3.75 15.6904 4.30964 16.25 5 16.25Z"})})});var Mf,Af,LR,VV=p(()=>{"use strict";Mf=l(ae(),1),Af=l(T(),1),LR=(0,Af.jsxs)(Mf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Af.jsx)(Mf.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Af.jsx)(Mf.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var pc,uc,ly,BV=p(()=>{"use strict";pc=l(ae(),1),uc=l(T(),1),ly=(0,uc.jsxs)(pc.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uc.jsx)(pc.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,uc.jsx)(pc.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,uc.jsx)(pc.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,uc.jsx)(pc.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var cy,DR,VR,HV=p(()=>{"use strict";cy=l(ae(),1),DR=l(T(),1),VR=(0,DR.jsx)(cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,DR.jsx)(cy.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var dy,BR,tl,FV=p(()=>{"use strict";dy=l(ae(),1),BR=l(T(),1),tl=(0,BR.jsx)(dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BR.jsx)(dy.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var py,HR,Of,jV=p(()=>{"use strict";py=l(ae(),1),HR=l(T(),1),Of=(0,HR.jsx)(py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HR.jsx)(py.Path,{d:"M7 12L10 15L17 8"})})});var uy,FR,jR,zV=p(()=>{"use strict";uy=l(ae(),1),FR=l(T(),1),jR=(0,FR.jsx)(uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FR.jsx)(uy.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var fy,zR,tr,UV=p(()=>{"use strict";fy=l(ae(),1),zR=l(T(),1),tr=(0,zR.jsx)(fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,zR.jsx)(fy.Path,{d:"M7 11L12 15L17 11"})})});var my,UR,WR,WV=p(()=>{"use strict";my=l(ae(),1),UR=l(T(),1),WR=(0,UR.jsx)(my.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UR.jsx)(my.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var gy,$R,fc,$V=p(()=>{"use strict";gy=l(ae(),1),$R=l(T(),1),fc=(0,$R.jsx)(gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$R.jsx)(gy.Path,{d:"M14 6.5L9 12L14 17.5"})})});var hy,GR,qR,GV=p(()=>{"use strict";hy=l(ae(),1),GR=l(T(),1),qR=(0,GR.jsx)(hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GR.jsx)(hy.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var by,YR,Lf,qV=p(()=>{"use strict";by=l(ae(),1),YR=l(T(),1),Lf=(0,YR.jsx)(by.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YR.jsx)(by.Path,{d:"M10 6.5L15 12L10 17.5"})})});var xy,KR,Us,YV=p(()=>{"use strict";xy=l(ae(),1),KR=l(T(),1),Us=(0,KR.jsx)(xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KR.jsx)(xy.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var yy,XR,ZR,KV=p(()=>{"use strict";yy=l(ae(),1),XR=l(T(),1),ZR=(0,XR.jsx)(yy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XR.jsx)(yy.Path,{d:"M5 19L19 5M19 19L5 5"})})});var wy,JR,QR,XV=p(()=>{"use strict";wy=l(ae(),1),JR=l(T(),1),QR=(0,JR.jsx)(wy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JR.jsx)(wy.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var vy,eC,Sy,ZV=p(()=>{"use strict";vy=l(ae(),1),eC=l(T(),1),Sy=(0,eC.jsx)(vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,eC.jsx)(vy.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var Zd,Jd,tC,JV=p(()=>{"use strict";Zd=l(ae(),1),Jd=l(T(),1),tC=(0,Jd.jsxs)(Zd.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jd.jsx)(Zd.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,Jd.jsx)(Zd.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,Jd.jsx)(Zd.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var _y,nC,Ws,QV=p(()=>{"use strict";_y=l(ae(),1),nC=l(T(),1),Ws=(0,nC.jsx)(_y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,nC.jsx)(_y.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var ky,oC,rC,eB=p(()=>{"use strict";ky=l(ae(),1),oC=l(T(),1),rC=(0,oC.jsx)(ky.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,oC.jsx)(ky.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})})});var Df,Vf,$s,tB=p(()=>{"use strict";Df=l(ae(),1),Vf=l(T(),1),$s=(0,Vf.jsxs)(Df.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Vf.jsx)(Df.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Vf.jsx)(Df.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var mo,go,iC,nB=p(()=>{"use strict";mo=l(ae(),1),go=l(T(),1),iC=(0,go.jsxs)(mo.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,go.jsx)(mo.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,go.jsx)(mo.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,go.jsx)(mo.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,go.jsx)(mo.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z",fill:"currentColor",stroke:"none"}),(0,go.jsx)(mo.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z",fill:"currentColor",stroke:"none"}),(0,go.jsx)(mo.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z",fill:"currentColor",stroke:"none"}),(0,go.jsx)(mo.Path,{d:"M9.25 5.75H8.75V6.25H9.25V5.75Z"}),(0,go.jsx)(mo.Path,{d:"M9.25 11.75H8.75V12.25H9.25V11.75Z"}),(0,go.jsx)(mo.Path,{d:"M9.25 17.75H8.75V18.25H9.25V17.75Z"}),(0,go.jsx)(mo.Path,{d:"M15.25 5.75H14.75V6.25H15.25V5.75Z"}),(0,go.jsx)(mo.Path,{d:"M15.25 11.75H14.75V12.25H15.25V11.75Z"}),(0,go.jsx)(mo.Path,{d:"M15.25 17.75H14.75V18.25H15.25V17.75Z"})]})});var Ry,sC,aC,oB=p(()=>{"use strict";Ry=l(ae(),1),sC=l(T(),1),aC=(0,sC.jsx)(Ry.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,sC.jsx)(Ry.Path,{d:"M9.75 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25H9.75M9.75 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V18C19.25 18.6904 18.6904 19.25 18 19.25H9.75M9.75 4.75V19.25"})})});var Cy,lC,Ey,rB=p(()=>{"use strict";Cy=l(ae(),1),lC=l(T(),1),Ey=(0,lC.jsx)(Cy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,lC.jsx)(Cy.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var Ty,cC,dC,iB=p(()=>{"use strict";Ty=l(ae(),1),cC=l(T(),1),dC=(0,cC.jsx)(Ty.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,cC.jsx)(Ty.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var Py,pC,Zi,sB=p(()=>{"use strict";Py=l(ae(),1),pC=l(T(),1),Zi=(0,pC.jsx)(Py.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,pC.jsx)(Py.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Bf,Hf,Iy,aB=p(()=>{"use strict";Bf=l(ae(),1),Hf=l(T(),1),Iy=(0,Hf.jsxs)(Bf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hf.jsx)(Bf.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,Hf.jsx)(Bf.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var Ff,jf,uC,lB=p(()=>{"use strict";Ff=l(ae(),1),jf=l(T(),1),uC=(0,jf.jsxs)(Ff.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jf.jsx)(Ff.Path,{d:"M7.75 11.5V18H13.25C15.0449 18 16.5 16.5449 16.5 14.75C16.5 12.9551 15.0449 11.5 13.25 11.5H13M7.75 11.5V6H12.7441C14.2661 6 15.5 7.23387 15.5 8.75592C15.5 10.1718 14.4088 11.3591 13 11.5M7.75 11.5H13"}),(0,jf.jsx)(Ff.Path,{d:"M8.25 11.75V17.5H12.8642C14.5503 17.5 15.8744 16.0557 15.7283 14.3759C15.5992 12.8903 14.3554 11.75 12.8642 11.75H8.25ZM8.25 11.75V11.25M8.25 11.25V6.5H12.625C13.9367 6.5 15 7.56332 15 8.875C15 10.1867 13.9367 11.25 12.625 11.25H8.25Z"})]})});var zf,Uf,fC,cB=p(()=>{"use strict";zf=l(ae(),1),Uf=l(T(),1),fC=(0,Uf.jsxs)(zf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Uf.jsx)(zf.Path,{d:"M15.25 6H13.5L11 18H9.25",strokeLinecap:"square"}),(0,Uf.jsx)(zf.Path,{d:"M13.5 6H11.5M11 18H13",strokeLinecap:"square"})]})});var Ny,mC,gC,dB=p(()=>{"use strict";Ny=l(ae(),1),mC=l(T(),1),gC=(0,mC.jsx)(Ny.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,mC.jsx)(Ny.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var My,hC,Gs,pB=p(()=>{"use strict";My=l(ae(),1),hC=l(T(),1),Gs=(0,hC.jsx)(My.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,hC.jsx)(My.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var Ay,bC,Qd,uB=p(()=>{"use strict";Ay=l(ae(),1),bC=l(T(),1),Qd=(0,bC.jsx)(Ay.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,bC.jsx)(Ay.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Wf,$f,xC,fB=p(()=>{"use strict";Wf=l(ae(),1),$f=l(T(),1),xC=(0,$f.jsxs)(Wf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,$f.jsx)(Wf.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,$f.jsx)(Wf.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Gf,qf,Yf,mB=p(()=>{"use strict";Gf=l(ae(),1),qf=l(T(),1),Yf=(0,qf.jsxs)(Gf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,qf.jsx)(Gf.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,qf.jsx)(Gf.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var Oy,yC,Ji,gB=p(()=>{"use strict";Oy=l(ae(),1),yC=l(T(),1),Ji=(0,yC.jsx)(Oy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,yC.jsx)(Oy.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var Ly,wC,qs,hB=p(()=>{"use strict";Ly=l(ae(),1),wC=l(T(),1),qs=(0,wC.jsx)(Ly.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,wC.jsx)(Ly.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var Dy,vC,SC,bB=p(()=>{"use strict";Dy=l(ae(),1),vC=l(T(),1),SC=(0,vC.jsx)(Dy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,vC.jsx)(Dy.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var Vy,_C,kC,xB=p(()=>{"use strict";Vy=l(ae(),1),_C=l(T(),1),kC=(0,_C.jsx)(Vy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,_C.jsx)(Vy.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var By,RC,CC,yB=p(()=>{"use strict";By=l(ae(),1),RC=l(T(),1),CC=(0,RC.jsx)(By.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,RC.jsx)(By.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var Hy,EC,TC,wB=p(()=>{"use strict";Hy=l(ae(),1),EC=l(T(),1),TC=(0,EC.jsx)(Hy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,EC.jsx)(Hy.Path,{d:"M5 12H19"})})});var Fy,PC,Kf,vB=p(()=>{"use strict";Fy=l(ae(),1),PC=l(T(),1),Kf=(0,PC.jsx)(Fy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,PC.jsx)(Fy.Path,{d:"M9.5 12L14.5 12M10 7.75H8.25C5.90279 7.75 4 9.65279 4 12C4 14.3472 5.90279 16.25 8.25 16.25H10M14 16.25H15.75C18.0972 16.25 20 14.3472 20 12C20 9.65279 18.0972 7.75 15.75 7.75L14 7.75"})})});var jy,IC,zy,SB=p(()=>{"use strict";jy=l(ae(),1),IC=l(T(),1),zy=(0,IC.jsx)(jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,IC.jsx)(jy.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Uy,NC,MC,_B=p(()=>{"use strict";Uy=l(ae(),1),NC=l(T(),1),MC=(0,NC.jsx)(Uy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,NC.jsx)(Uy.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var Xf,Zf,Wy,kB=p(()=>{"use strict";Xf=l(ae(),1),Zf=l(T(),1),Wy=(0,Zf.jsxs)(Xf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Zf.jsx)(Xf.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Zf.jsx)(Xf.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var $y,AC,OC,RB=p(()=>{"use strict";$y=l(ae(),1),AC=l(T(),1),OC=(0,AC.jsx)($y.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,AC.jsx)($y.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Gy,LC,DC,CB=p(()=>{"use strict";Gy=l(ae(),1),LC=l(T(),1),DC=(0,LC.jsx)(Gy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,LC.jsx)(Gy.Path,{d:"M11 16.5H13M16.25 18V6C16.25 5.30964 15.6904 4.75 15 4.75H9C8.30964 4.75 7.75 5.30964 7.75 6L7.75 18C7.75 18.6904 8.30964 19.25 9 19.25H15C15.6904 19.25 16.25 18.6904 16.25 18Z"})})});var Ys,Ks,VC,EB=p(()=>{"use strict";Ys=l(ae(),1),Ks=l(T(),1),VC=(0,Ks.jsxs)(Ys.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Ks.jsx)(Ys.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z",fill:"currentColor",stroke:"none"}),(0,Ks.jsx)(Ys.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z",fill:"currentColor",stroke:"none"}),(0,Ks.jsx)(Ys.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z",fill:"currentColor",stroke:"none"}),(0,Ks.jsx)(Ys.Path,{d:"M11.75 18.25L12.25 18.25L12.25 17.75L11.75 17.75L11.75 18.25Z"}),(0,Ks.jsx)(Ys.Path,{d:"M11.75 12.25L12.25 12.25L12.25 11.75L11.75 11.75L11.75 12.25Z"}),(0,Ks.jsx)(Ys.Path,{d:"M11.75 6.25L12.25 6.25L12.25 5.75L11.75 5.75L11.75 6.25Z"})]})});var qy,BC,Yy,TB=p(()=>{"use strict";qy=l(ae(),1),BC=l(T(),1),Yy=(0,BC.jsx)(qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,BC.jsx)(qy.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Jf,Qf,Ky,PB=p(()=>{"use strict";Jf=l(ae(),1),Qf=l(T(),1),Ky=(0,Qf.jsxs)(Jf.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Qf.jsx)(Jf.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Qf.jsx)(Jf.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Xy,HC,nl,IB=p(()=>{"use strict";Xy=l(ae(),1),HC=l(T(),1),nl=(0,HC.jsx)(Xy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,HC.jsx)(Xy.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var em,tm,nm,NB=p(()=>{"use strict";em=l(ae(),1),tm=l(T(),1),nm=(0,tm.jsxs)(em.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tm.jsx)(em.Path,{d:"M7.75 20.25H19C19.6904 20.25 20.25 19.6904 20.25 19V5.75"}),(0,tm.jsx)(em.Path,{d:"M7.5 6.25H14.5M7.5 9.75H14.5M7.5 13.25H14.5M17.25 16V4C17.25 3.30964 16.6904 2.75 16 2.75H6C5.30964 2.75 4.75 3.30964 4.75 4L4.75 16C4.75 16.6904 5.30964 17.25 6 17.25H16C16.6904 17.25 17.25 16.6904 17.25 16Z"})]})});var om,rm,Zy,MB=p(()=>{"use strict";om=l(ae(),1),rm=l(T(),1),Zy=(0,rm.jsxs)(om.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,rm.jsx)(om.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,rm.jsx)(om.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var im,sm,ep,AB=p(()=>{"use strict";im=l(ae(),1),sm=l(T(),1),ep=(0,sm.jsxs)(im.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,sm.jsx)(im.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,sm.jsx)(im.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Jy,FC,ol,OB=p(()=>{"use strict";Jy=l(ae(),1),FC=l(T(),1),ol=(0,FC.jsx)(Jy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,FC.jsx)(Jy.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Qy,jC,zC,LB=p(()=>{"use strict";Qy=l(ae(),1),jC=l(T(),1),zC=(0,jC.jsx)(Qy.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,jC.jsx)(Qy.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var ew,UC,tp,DB=p(()=>{"use strict";ew=l(ae(),1),UC=l(T(),1),tp=(0,UC.jsx)(ew.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,UC.jsx)(ew.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var tw,WC,np,VB=p(()=>{"use strict";tw=l(ae(),1),WC=l(T(),1),np=(0,WC.jsx)(tw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,WC.jsx)(tw.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var am,lm,$C,BB=p(()=>{"use strict";am=l(ae(),1),lm=l(T(),1),$C=(0,lm.jsxs)(am.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,lm.jsx)(am.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,lm.jsx)(am.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var nw,GC,mc,HB=p(()=>{"use strict";nw=l(ae(),1),GC=l(T(),1),mc=(0,GC.jsx)(nw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,GC.jsx)(nw.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var ow,qC,rw,FB=p(()=>{"use strict";ow=l(ae(),1),qC=l(T(),1),rw=(0,qC.jsx)(ow.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,qC.jsx)(ow.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var iw,YC,op,jB=p(()=>{"use strict";iw=l(ae(),1),YC=l(T(),1),op=(0,YC.jsx)(iw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,YC.jsx)(iw.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var sw,KC,aw,zB=p(()=>{"use strict";sw=l(ae(),1),KC=l(T(),1),aw=(0,KC.jsx)(sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,KC.jsx)(sw.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var lw,XC,ZC,UB=p(()=>{"use strict";lw=l(ae(),1),XC=l(T(),1),ZC=(0,XC.jsx)(lw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,XC.jsx)(lw.Path,{d:"M15 15L18.5 11L15 7M18.5 11H8C5 11 4.75 13.8 4.75 17"})})});var cw,JC,gc,WB=p(()=>{"use strict";cw=l(ae(),1),JC=l(T(),1),gc=(0,JC.jsx)(cw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,JC.jsx)(cw.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var rp,cm,QC,$B=p(()=>{"use strict";rp=l(ae(),1),cm=l(T(),1),QC=(0,cm.jsxs)(rp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cm.jsx)(rp.Path,{d:"M20.0645 13C18.5918 10.0366 15.5337 8 12 8C8.46631 8 5.40825 10.0366 3.93555 13"}),(0,cm.jsx)(rp.Circle,{cx:"12",cy:"12.5",r:"3",fill:"currentColor"})]})});var dw,e5,nr,GB=p(()=>{"use strict";dw=l(ae(),1),e5=l(T(),1),nr=(0,e5.jsx)(dw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e5.jsx)(dw.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var pw,t5,n5,qB=p(()=>{"use strict";pw=l(ae(),1),t5=l(T(),1),n5=(0,t5.jsx)(pw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t5.jsx)(pw.Path,{d:"M15.75 5.69118V7C15.75 7.13807 15.8619 7.25 16 7.25H18C18.1381 7.25 18.25 7.13807 18.25 7V5C18.25 4.86193 18.1381 4.75 18 4.75H16C15.8619 4.75 15.75 4.86193 15.75 5V5.69118ZM15.75 5.69118L8.25 11.4265M15.75 18.3088V19C15.75 19.1381 15.8619 19.25 16 19.25H18C18.1381 19.25 18.25 19.1381 18.25 19V17C18.25 16.8619 18.1381 16.75 18 16.75H16C15.8619 16.75 15.75 16.8619 15.75 17V18.3088ZM15.75 18.3088L8.25 12.5735M8.25 11.4265V11C8.25 10.8619 8.13807 10.75 8 10.75H6C5.86193 10.75 5.75 10.8619 5.75 11V13C5.75 13.1381 5.86193 13.25 6 13.25H8C8.13807 13.25 8.25 13.1381 8.25 13V12.5735M8.25 11.4265V12.5735"})})});var uw,o5,ip,YB=p(()=>{"use strict";uw=l(ae(),1),o5=l(T(),1),ip=(0,o5.jsx)(uw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,o5.jsx)(uw.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var fw,r5,i5,KB=p(()=>{"use strict";fw=l(ae(),1),r5=l(T(),1),i5=(0,r5.jsx)(fw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r5.jsx)(fw.Path,{d:"M5.75 12V18.25H12M12 5.75H18.25V12"})})});var mw,s5,sp,XB=p(()=>{"use strict";mw=l(ae(),1),s5=l(T(),1),sp=(0,s5.jsx)(mw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,s5.jsx)(mw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var gw,a5,l5,ZB=p(()=>{"use strict";gw=l(ae(),1),a5=l(T(),1),l5=(0,a5.jsx)(gw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a5.jsx)(gw.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var hw,c5,hc,JB=p(()=>{"use strict";hw=l(ae(),1),c5=l(T(),1),hc=(0,c5.jsx)(hw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,c5.jsx)(hw.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var dm,pm,ap,QB=p(()=>{"use strict";dm=l(ae(),1),pm=l(T(),1),ap=(0,pm.jsxs)(dm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,pm.jsx)(dm.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,pm.jsx)(dm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var um,fm,bw,eH=p(()=>{"use strict";um=l(ae(),1),fm=l(T(),1),bw=(0,fm.jsxs)(um.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,fm.jsx)(um.Path,{d:"M15.2071 6.20711L20.2929 11.2929C20.6834 11.6834 20.6834 12.3166 20.2929 12.7071L15.2071 17.7929C14.8166 18.1834 14.1834 18.1834 13.7929 17.7929L8.70711 12.7071C8.31658 12.3166 8.31658 11.6834 8.70711 11.2929L13.7929 6.20711C14.1834 5.81658 14.8166 5.81658 15.2071 6.20711Z"}),(0,fm.jsx)(um.Path,{d:"M9.5 5.5L3.70711 11.2929C3.31658 11.6834 3.31658 12.3166 3.70711 12.7071L9.5 18.5"})]})});var xw,d5,mm,tH=p(()=>{"use strict";xw=l(ae(),1),d5=l(T(),1),mm=(0,d5.jsx)(xw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,d5.jsx)(xw.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var gm,hm,p5,nH=p(()=>{"use strict";gm=l(ae(),1),hm=l(T(),1),p5=(0,hm.jsxs)(gm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,hm.jsx)(gm.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,hm.jsx)(gm.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var bm,xm,yw,oH=p(()=>{"use strict";bm=l(ae(),1),xm=l(T(),1),yw=(0,xm.jsxs)(bm.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,xm.jsx)(bm.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,xm.jsx)(bm.Path,{d:"M15 15L11.75 12.25V8"})]})});var ww,u5,rl,rH=p(()=>{"use strict";ww=l(ae(),1),u5=l(T(),1),rl=(0,u5.jsx)(ww.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u5.jsx)(ww.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var vw,f5,bc,iH=p(()=>{"use strict";vw=l(ae(),1),f5=l(T(),1),bc=(0,f5.jsx)(vw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f5.jsx)(vw.Path,{d:"M5 7.5H7M19 7.5H17M17 7.5L16.1588 17.1733C16.069 18.2068 15.2038 19 14.1664 19H9.83363C8.79622 19 7.93102 18.2068 7.84115 17.1733L7 7.5M17 7.5H14.9897M7 7.5H9.01027M14.9897 7.5C14.8627 5.96012 13.5727 4.75 12 4.75C10.4273 4.75 9.13731 5.96012 9.01027 7.5M14.9897 7.5H9.01027"})})});var ym,wm,m5,sH=p(()=>{"use strict";ym=l(ae(),1),wm=l(T(),1),m5=(0,wm.jsxs)(ym.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,wm.jsx)(ym.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,wm.jsx)(ym.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var Sw,g5,h5,aH=p(()=>{"use strict";Sw=l(ae(),1),g5=l(T(),1),h5=(0,g5.jsx)(Sw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g5.jsx)(Sw.Path,{d:"M8.25 15L4.75 11L8.25 7M4.75 11H15.25C18.25 11 18.5 13.8 18.5 17"})})});var _w,b5,x5,lH=p(()=>{"use strict";_w=l(ae(),1),b5=l(T(),1),x5=(0,b5.jsx)(_w.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b5.jsx)(_w.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var lp,cp,dp,cH=p(()=>{"use strict";lp=l(ae(),1),cp=l(T(),1),dp=(0,cp.jsxs)(lp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cp.jsx)(lp.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,cp.jsx)(lp.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,cp.jsx)(lp.Path,{d:"M5 19.25H12"})]})});var kw,y5,vm,dH=p(()=>{"use strict";kw=l(ae(),1),y5=l(T(),1),vm=(0,y5.jsx)(kw.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,y5.jsx)(kw.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var pH=p(()=>{"use strict";kV();RV();CV();EV();TV();PV();IV();NV();MV();AV();OV();LV();DV();VV();BV();HV();FV();jV();zV();UV();WV();$V();GV();qV();YV();KV();XV();ZV();JV();QV();eB();tB();nB();oB();rB();iB();sB();aB();lB();cB();dB();pB();uB();fB();mB();gB();hB();bB();xB();yB();wB();vB();SB();_B();kB();RB();CB();EB();TB();PB();IB();NB();MB();AB();OB();LB();DB();VB();BB();HB();FB();jB();zB();UB();WB();$B();GB();qB();YB();KB();XB();ZB();JB();QB();eH();tH();nH();oH();rH();iH();sH();aH();lH();cH();dH()});var $e=p(()=>{"use strict";pH()});function v5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Fse(document)),e.__wpStyleRuntime}function Hse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${w5}]`))if(n.getAttribute(w5)===t)return!0;return!1}function uH(e,t,n){if(!e.head)return;let o=v5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Hse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(w5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Fse(e){let t=v5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)uH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function jse(e,t){let n=v5();n.styles.set(e,t);for(let o of n.documents.keys())uH(o,e,t)}var w5,fH,mH=p(()=>{"use strict";w5="data-wp-hash";typeof process>"u",jse("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");fH={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var gH,xc,hH=p(()=>{"use strict";Yi();gH=l(Ne(),1);mH();xc=(0,gH.forwardRef)(function({render:t,...n},o){return Jn({render:t,ref:o,props:kt({className:fH["visually-hidden"]},n,{"data-visually-hidden":""})})})});var Sm=p(()=>{"use strict";hH()});function bH({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:n}){let o=(0,_m.useId)(),r=n?o:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":n?.ariaKeyShortcut??t}}}var _m,Cw,Rw,xH,yH,wH=p(()=>{"use strict";_m=l(Ne(),1),Cw=l(Ie(),1);Sm();Rw=l(T(),1);xH=(0,_m.forwardRef)(function({descriptionId:t,shortcut:n},o){return(0,Rw.jsx)(xc,{id:t,"aria-hidden":"true",render:(0,Rw.jsx)("span",{ref:o}),children:(0,Cw.sprintf)((0,Cw.__)("Keyboard shortcut: %s"),n.label??n.ariaKeyShortcut)})}),yH=(0,_m.forwardRef)(function({className:t,shortcut:n},o){return(0,Rw.jsx)("span",{ref:o,"aria-hidden":"true",className:t,dir:"ltr",children:n.displayShortcut})})});function vH(e,{Label:t,Description:n,validationMessage:o}){let[r,...i]=or.Children.toArray(e),s=(0,or.isValidElement)(r)&&r.type===t,a=i.filter(d=>(0,or.isValidElement)(d)&&d.type===n);if(zse&&(!s||a.length!==i.length))throw new Error(o);return{descriptionIds:a.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function S5(e,t,{"aria-describedby":n,"aria-label":o,"aria-labelledby":r}={}){let i=(0,or.useId)(),s=(0,or.useId)(),{descriptionIds:a,hasLabel:d,labelId:c}=vH(e,t),u=d?c??i:void 0,f=a.map((x,w)=>x??`${s}-${w}`),m=Array.from(new Set([...n?.split(/\s+/).filter(Boolean)??[],...f])).join(" "),g=0,{Label:h,Description:y,descriptionValidationToken:b}=t;return{contentChildren:or.Children.map(e,x=>{if(!(0,or.isValidElement)(x))return x;if(x.type===h)return x.props.id===u?x:(0,or.cloneElement)(x,{id:u});if(x.type!==y)return x;let w=f[g++];return!b&&x.props.id===w?x:(0,or.cloneElement)(x,{id:w,...b&&{validationToken:b}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":m||void 0,"aria-label":o,"aria-labelledby":r??(o?void 0:u)}}}var or,zse,SH=p(()=>{"use strict";or=l(Ne(),1),zse=!1});var _H=p(()=>{"use strict";SH()});function k5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Wse(document)),e.__wpStyleRuntime}function Use(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${_5}]`))if(n.getAttribute(_5)===t)return!0;return!1}function kH(e,t,n){if(!e.head)return;let o=k5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Use(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Wse(e){let t=k5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)kH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function $se(e,t){let n=k5();n.styles.set(e,t);for(let o of n.documents.keys())kH(o,e,t)}var _5,R5,RH=p(()=>{"use strict";_5="data-wp-hash";typeof process>"u",$se("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');R5={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var CH,Xs,EH=p(()=>{"use strict";Yi();Me();CH=l(Ne(),1);RH();Oi();Xs=(0,CH.forwardRef)(function({variant:t="body-md",render:n,className:o,...r},i){return Jn({render:n,defaultTagName:"span",ref:i,props:kt(r,{className:ee(R5.text,hn.heading,hn.p,R5[t],o)})})})});var pp=p(()=>{"use strict";EH()});function up(e,t,n){return(0,TH.cloneElement)(e??t,{children:n})}var TH,C5=p(()=>{"use strict";TH=l(Ne(),1)});function T5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&qse(document)),e.__wpStyleRuntime}function Gse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${E5}]`))if(n.getAttribute(E5)===t)return!0;return!1}function PH(e,t,n){if(!e.head)return;let o=T5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Gse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(E5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function qse(e){let t=T5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)PH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Yse(e,t){let n=T5();n.styles.set(e,t);for(let o of n.documents.keys())PH(o,e,t)}var E5,Ct,Qi=p(()=>{"use strict";E5="data-wp-hash";typeof process>"u",Yse("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Ct={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function IH(e="anchor"){switch(e){case"available":return Ct["is-width-available"];case"content":return Ct["is-width-content"];case"lg":return Ct["is-width-lg"];case"md":return Ct["is-width-md"];case"sm":return Ct["is-width-sm"];case"anchor":return Ct["is-width-anchor"];default:return!1}}var NH=p(()=>{"use strict";Qi()});function I5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Xse(document)),e.__wpStyleRuntime}function Kse(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${P5}]`))if(n.getAttribute(P5)===t)return!0;return!1}function MH(e,t,n){if(!e.head)return;let o=I5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Kse(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(P5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Xse(e){let t=I5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)MH(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Zse(e,t){let n=I5();n.styles.set(e,t);for(let o of n.documents.keys())MH(o,e,t)}var P5,N5,AH=p(()=>{"use strict";P5="data-wp-hash";typeof process>"u",Zse("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");N5={slot:"_9e7887c25dedb459__slot"}});function Jse(){return typeof document>"u"?null:document}function Qse(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function M5(e){return e.setAttribute("aria-hidden","false"),e}function eae(e){let t=e.createElement("div");return t.setAttribute(OH,""),N5.slot&&t.classList.add(N5.slot),e.body.appendChild(t),t}function Ew(){if(typeof window>"u"||!Qse()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Jse();if(!e||!e.body)return;if(es&&es.ownerDocument===e&&es.isConnected)return M5(es);let t=e.querySelector(`[${OH}]`);return t instanceof HTMLDivElement?(es=M5(t),es):(es?.isConnected&&es.remove(),es=M5(eae(e)),es)}var OH,es,A5=p(()=>{"use strict";AH();OH="data-wp-compat-overlay-slot";es=null});var LH,DH=p(()=>{"use strict";LH={align:"start",sideOffset:8,collisionPadding:12}});function Tw({children:e}){return(0,BH.jsx)(px,{direction:(0,VH.isRTL)()?"rtl":"ltr",children:e})}var VH,BH,O5=p(()=>{"use strict";ux();VH=l(Ie(),1),BH=l(T(),1)});function HH({actionsRef:e,defaultOpen:t,onOpenChange:n,open:o}){let r=(0,fp.useRef)(null),i=e??r,[s,a]=(0,fp.useState)(t??!1),d=o??s;return(0,fp.useEffect)(()=>{if(!d)return;function c(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",c),()=>window.removeEventListener("blur",c)},[d,i]),{actionsRef:i,onOpenChange(c,u){n?.(c,u),u.isCanceled||a(c)}}}var fp,FH=p(()=>{"use strict";fp=l(Ne(),1)});var jH,zH,UH,WH=p(()=>{"use strict";ci();jH=l(Ne(),1);A5();zH=l(T(),1),UH=(0,jH.forwardRef)(function({container:t,...n},o){return(0,zH.jsx)(Jt.Portal,{container:t===void 0?Ew():t,...n,ref:o})})});function D5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nae(document)),e.__wpStyleRuntime}function tae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${L5}]`))if(n.getAttribute(L5)===t)return!0;return!1}function $H(e,t,n){if(!e.head)return;let o=D5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(tae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(L5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function nae(e){let t=D5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)$H(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function oae(e,t){let n=D5();n.styles.set(e,t);for(let o of n.documents.keys())$H(o,e,t)}var L5,Pw,V5=p(()=>{"use strict";L5="data-wp-hash";typeof process>"u",oae("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');Pw={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var GH,qH,YH,KH=p(()=>{"use strict";Me();ci();GH=l(Ne(),1);Ns();V5();qH=l(T(),1),YH=(0,GH.forwardRef)(function({align:t="center",className:n,side:o="top",sideOffset:r=4,...i},s){return(0,qH.jsx)(Jt.Positioner,{ref:s,align:t,side:o,sideOffset:r,...i,className:ee(Gn["box-sizing"],Pw.positioner,n)})})});var XH,Iw,B5,ZH=p(()=>{"use strict";Me();ci();XH=l(Ne(),1);WH();KH();C5();V5();Iw=l(T(),1),B5=(0,XH.forwardRef)(function({portal:t,positioner:n,children:o,className:r,...i},s){let a=(0,Iw.jsx)(Jt.Popup,{ref:s,className:ee(Pw.popup,r),...i,children:o}),d=up(n,(0,Iw.jsx)(YH,{}),a);return up(t,(0,Iw.jsx)(UH,{}),d)})});var JH,QH,H5,eF=p(()=>{"use strict";ci();JH=l(Ne(),1),QH=l(T(),1),H5=(0,JH.forwardRef)(function(t,n){return(0,QH.jsx)(Jt.Trigger,{ref:n,...t})})});function j5(e){return(0,F5.jsx)(Tw,{children:(0,F5.jsx)(Jt.Root,{...e})})}var F5,tF=p(()=>{"use strict";ci();O5();F5=l(T(),1)});var nF=p(()=>{"use strict";ZH();eF();tF()});function U5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&sae(document)),e.__wpStyleRuntime}function iae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${z5}]`))if(n.getAttribute(z5)===t)return!0;return!1}function oF(e,t,n){if(!e.head)return;let o=U5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(iae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(z5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function sae(e){let t=U5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)oF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function aae(e,t){let n=U5();n.styles.set(e,t);for(let o of n.documents.keys())oF(o,e,t)}var z5,yc,rF=p(()=>{"use strict";z5="data-wp-hash";typeof process>"u",aae("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');yc={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var iF,sF,wc,km,aF=p(()=>{"use strict";Yi();Me();iF=l(Ne(),1),sF=l(Ie(),1);Ns();Cf();rF();Oi();wc=l(T(),1),km=(0,iF.forwardRef)(function({children:t,variant:n="default",tone:o="brand",openInNewTab:r=!1,target:i,render:s,className:a,...d},c){let u=r||/^_blank$/i.test(i??"");return Jn({render:s,defaultTagName:"a",ref:c,props:kt(d,{className:ee(hn.a,Gn["box-sizing"],Ja["outset-ring--focus-except-active"],n!=="unstyled"&&yc.link,n!=="unstyled"&&u&&yc["link-with-icon"],n!=="unstyled"&&yc[`is-${o}`],n==="unstyled"&&yc["is-unstyled"],a),target:i??(r?"_blank":void 0),children:(0,wc.jsxs)(wc.Fragment,{children:[u&&n!=="unstyled"?(0,wc.jsx)("span",{className:yc["link-contents"],children:t}):t,u&&(0,wc.jsx)("span",{className:yc["link-icon"],role:"img","aria-label":(0,sF.__)("(opens in a new tab)")})]})})})})});var W5=p(()=>{"use strict";aF()});function G5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&cae(document)),e.__wpStyleRuntime}function lae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${$5}]`))if(n.getAttribute($5)===t)return!0;return!1}function lF(e,t,n){if(!e.head)return;let o=G5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(lae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute($5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function cae(e){let t=G5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function dae(e,t){let n=G5();n.styles.set(e,t);for(let o of n.documents.keys())lF(o,e,t)}var $5,cF,dF=p(()=>{"use strict";$5="data-wp-hash";typeof process>"u",dae("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");cF={stack:"_8e8e79c1a2eec43b__stack"}});var pF,pae,Br,uF=p(()=>{"use strict";Yi();pF=l(Ne(),1);dF();pae={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},Br=(0,pF.forwardRef)(function({direction:t,gap:n,align:o,justify:r,wrap:i,render:s,...a},d){let c={gap:n&&pae[n],alignItems:o,justifyContent:r,flexDirection:t,flexWrap:i};return Jn({render:s,ref:d,props:kt(a,{style:c,className:cF.stack})})})});var Nw=p(()=>{"use strict";uF()});function Y5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fae(document)),e.__wpStyleRuntime}function uae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${q5}]`))if(n.getAttribute(q5)===t)return!0;return!1}function fF(e,t,n){if(!e.head)return;let o=Y5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(uae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(q5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function fae(e){let t=Y5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)fF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function mae(e,t){let n=Y5();n.styles.set(e,t);for(let o of n.documents.keys())fF(o,e,t)}var q5,K5,mF=p(()=>{"use strict";q5="data-wp-hash";typeof process>"u",mae("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");K5={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var gF,Hr,it,hF=p(()=>{"use strict";Me();gF=l(Ne(),1);gR();Qa();nF();wH();mF();Hr=l(T(),1),it=(0,gF.forwardRef)(function({label:t,className:n,children:o,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:a,shortcut:d,positioner:c,"aria-describedby":u,"aria-keyshortcuts":f,...m},g){let h=ee(K5["icon-button"],n),{descriptionId:y,targetProps:b}=bH({"aria-describedby":u,"aria-keyshortcuts":f,shortcut:d});return(0,Hr.jsxs)(j5,{children:[(0,Hr.jsxs)(H5,{ref:g,...b,disabled:r&&!i,render:(0,Hr.jsx)(Qn,{...m,size:a,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:h,children:[(0,Hr.jsx)(pt,{icon:s,size:24,className:K5.icon}),d&&y&&(0,Hr.jsx)(xH,{descriptionId:y,shortcut:d})]}),(0,Hr.jsxs)(B5,{positioner:c,children:[t,d&&(0,Hr.jsxs)(Hr.Fragment,{children:[" ",(0,Hr.jsx)(yH,{shortcut:d})]})]})]})})});var X5=p(()=>{"use strict";hF()});function J5(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&hae(document)),e.__wpStyleRuntime}function gae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${Z5}]`))if(n.getAttribute(Z5)===t)return!0;return!1}function bF(e,t,n){if(!e.head)return;let o=J5(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(gae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(Z5,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function hae(e){let t=J5();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)bF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function bae(e,t){let n=J5();n.styles.set(e,t);for(let o of n.documents.keys())bF(o,e,t)}var Z5,xF,yF=p(()=>{"use strict";Z5="data-wp-hash";typeof process>"u",bae("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");xF={"button-link":"_536f317cc24e88ad__button-link"}});var wF,vF,SF,_F=p(()=>{"use strict";Me();wF=l(Ne(),1);W5();qx();yF();vF=l(T(),1),SF=(0,wF.forwardRef)(function({tone:t="brand",variant:n="solid",size:o="default",className:r,children:i,...s},a){return(0,vF.jsx)(km,{ref:a,variant:"unstyled",className:ee(xF["button-link"],n!=="unstyled"&&No.button,No[`is-${t}`],No[`is-${n}`],No[`is-${o}`],r),...s,children:i})})});var kF,RF,Q5,CF=p(()=>{"use strict";kF=l(Ne(),1);mR();RF=l(T(),1),Q5=(0,kF.forwardRef)(function(t,n){return(0,RF.jsx)(Ef,{ref:n,...t})})});var jBe,EF=p(()=>{"use strict";_F();CF();Q5.displayName="ButtonLink.Icon";jBe=Object.assign(SF,{Icon:Q5})});function tE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&yae(document)),e.__wpStyleRuntime}function xae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${eE}]`))if(n.getAttribute(eE)===t)return!0;return!1}function TF(e,t,n){if(!e.head)return;let o=tE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(xae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(eE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function yae(e){let t=tE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)TF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function wae(e,t){let n=tE();n.styles.set(e,t);for(let o of n.documents.keys())TF(o,e,t)}var eE,mp,PF=p(()=>{"use strict";eE="data-wp-hash";typeof process>"u",wae("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');mp={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var IF,vc,nE,NF=p(()=>{"use strict";Me();IF=l(Ne(),1);$e();PF();pp();Qa();Oi();vc=l(T(),1),nE=(0,IF.forwardRef)(function({intent:t="none",className:n,children:o,infotip:r,render:i,...s},a){let d=(0,vc.jsxs)(Xs,{ref:a,className:ee(mp.badge,mp[`is-${t}-intent`],n),...s,render:r?(0,vc.jsx)(r.popover.Trigger,{className:ee(mp["infotip-trigger"],hn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,vc.jsx)("span",{className:mp.label,children:o}),r&&(0,vc.jsx)(pt,{icon:Yf,size:16,"aria-hidden":"true",className:mp["infotip-icon"]})]});return r?(0,vc.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var MF=p(()=>{"use strict";NF()});var AF=p(()=>{"use strict"});function rE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Sae(document)),e.__wpStyleRuntime}function vae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${oE}]`))if(n.getAttribute(oE)===t)return!0;return!1}function OF(e,t,n){if(!e.head)return;let o=rE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(vae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(oE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Sae(e){let t=rE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)OF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function _ae(e,t){let n=rE();n.styles.set(e,t);for(let o of n.documents.keys())OF(o,e,t)}var oE,iE,LF=p(()=>{"use strict";oE="data-wp-hash";typeof process>"u",_ae("d7d53eff00","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._988bfd47f50e01b7__input{--_input-padding-prefix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-suffix-side:var(--wp-ui-input-layout-padding-inline,0px);--_input-padding-left:var(--_input-padding-prefix-side);--_input-padding-right:var(--_input-padding-suffix-side);--_gcd-input-padding:var(--wp-ui-input-padding-block,0px) var(--_input-padding-right) var(--wp-ui-input-padding-block,0px) var(--_input-padding-left);--_gcd-input-font-size:max(var(--wpds-typography-font-size-md,13px),16px);background:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:inherit;font-size:inherit;line-height:inherit;outline:none;padding:var(--_gcd-input-padding);width:100%;@media (min-width:600px){--_gcd-input-font-size:inherit}&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}&:disabled,&[aria-disabled=true]{--_gcd-input-placeholder-color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);&::placeholder{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){--_gcd-input-color-disabled:GrayText;color:GrayText}}:dir(rtl)>&{--_input-padding-left:var(--_input-padding-suffix-side);--_input-padding-right:var(--_input-padding-prefix-side)}[data-slot-type=prefix]:not(:empty)+&{--_input-padding-prefix-side:max(0px,calc(var(--wp-ui-input-layout-padding-inline, 0px) - var(--wpds-dimension-padding-xs, 4px)))}&[type=email],&[type=url]{direction:ltr}&[type=number]{appearance:textfield;&::-webkit-inner-spin-button,&::-webkit-outer-spin-button{appearance:none;margin:0}}}}@layer compositions{.d8ab025eccdf2d49__layout{font-size:max(var(--wpds-typography-font-size-md,13px),16px);@media (min-width:600px){font-size:var(--wpds-typography-font-size-md,13px)}&:has(>._988bfd47f50e01b7__input[readonly]){border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}}}");iE={input:"_988bfd47f50e01b7__input",layout:"d8ab025eccdf2d49__layout"}});function aE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Rae(document)),e.__wpStyleRuntime}function kae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${sE}]`))if(n.getAttribute(sE)===t)return!0;return!1}function DF(e,t,n){if(!e.head)return;let o=aE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(kae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(sE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Rae(e){let t=aE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)DF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Cae(e,t){let n=aE();n.styles.set(e,t);for(let o of n.documents.keys())DF(o,e,t)}var sE,ts,lE=p(()=>{"use strict";sE="data-wp-hash";typeof process>"u",Cae("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');ts={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Rm,Cm,VF,BF=p(()=>{"use strict";Me();Rm=l(Ne(),1);Oi();Ns();lE();Cm=l(T(),1),VF=(0,Rm.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Cm.jsxs)("div",{ref:c,className:ee(hn.div,Gn["box-sizing"],ts["input-layout"],ts[`is-size-${r}`],o&&ts["is-disabled"],i&&ts["is-borderless"],t),...d,children:[Rm.Children.count(s)>0&&(0,Cm.jsx)("div",{className:ts["slot-wrapper"],"data-slot-type":"prefix",children:s}),n,Rm.Children.count(a)>0&&(0,Cm.jsx)("div",{className:ts["slot-wrapper"],"data-slot-type":"suffix",children:a})]})})});var HF,FF,cE,jF=p(()=>{"use strict";Me();HF=l(Ne(),1);lE();FF=l(T(),1),cE=(0,HF.forwardRef)(function({padding:t="default",className:n,...o},r){return(0,FF.jsx)("div",{ref:r,className:ee(ts["input-layout-slot"],ts[`is-padding-${t}`],n),...o})});cE.displayName="InputLayout.Slot"});var di,gp=p(()=>{"use strict";BF();jF();di=Object.assign(VF,{Slot:cE})});function zF(e){return e==null?"":String(e)}function UF(e){let{type:t,value:n,defaultValue:o,"aria-valuetext":r,onValueChange:i}=e,s=t==="number"&&r===void 0,a=s&&n===void 0,d=(0,hp.useRef)(null),[c,u]=(0,hp.useState)(()=>zF(o));(0,hp.useEffect)(()=>{let g=d.current;if(!a||!g)return;u(g.value);let h=b=>{b.target===g.form&&setTimeout(()=>u(g.value))},{ownerDocument:y}=g;return y.addEventListener("reset",h),()=>y.removeEventListener("reset",h)},[a]);let f=(g,h)=>{a&&u(g),i?.(g,h)},m=a?c:zF(n);return{ref:d,"aria-valuetext":s?m||void 0:r,onValueChange:f}}var hp,WF=p(()=>{"use strict";hp=l(Ne(),1)});var $F,GF,dE,il,qF=p(()=>{"use strict";Sx();Me();$F=l(er(),1),GF=l(Ne(),1);Oi();Cf();LF();gp();WF();dE=l(T(),1),il=(0,GF.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,"aria-valuetext":s,onValueChange:a,...d},c){let{ref:u,...f}=UF({type:d.type,value:d.value,defaultValue:d.defaultValue,"aria-valuetext":s,onValueChange:a}),m=(0,$F.useMergeRefs)([c,u]);return(0,dE.jsx)(di,{className:ee(iE.layout,Ja["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:d.disabled,prefix:o,suffix:r,children:(0,dE.jsx)(bf,{ref:m,className:ee(hn.input,iE.input),...f,...d})})})});var Mw=p(()=>{"use strict";qF()});function uE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tae(document)),e.__wpStyleRuntime}function Eae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${pE}]`))if(n.getAttribute(pE)===t)return!0;return!1}function YF(e,t,n){if(!e.head)return;let o=uE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Eae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(pE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Tae(e){let t=uE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)YF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Pae(e,t){let n=uE();n.styles.set(e,t);for(let o of n.documents.keys())YF(o,e,t)}var pE,KF,XF=p(()=>{"use strict";pE="data-wp-hash";typeof process>"u",Pae("09946bf673","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.c77daded24059704__search-icon:dir(ltr){transform:scaleX(-1)}}}");KF={"search-icon":"c77daded24059704__search-icon"}});function mE(){return(0,fE.jsx)(di.Slot,{padding:"minimal",children:(0,fE.jsx)(pt,{icon:gc,className:KF["search-icon"]})})}var fE,ZF=p(()=>{"use strict";$e();Qa();gp();XF();fE=l(T(),1)});var JF=p(()=>{"use strict";ZF()});function hE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Nae(document)),e.__wpStyleRuntime}function Iae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${gE}]`))if(n.getAttribute(gE)===t)return!0;return!1}function QF(e,t,n){if(!e.head)return;let o=hE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Iae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(gE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Nae(e){let t=hE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)QF(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Mae(e,t){let n=hE();n.styles.set(e,t);for(let o of n.documents.keys())QF(o,e,t)}var gE,Sc,ej=p(()=>{"use strict";gE="data-wp-hash";typeof process>"u",Mae("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");Sc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var tj,bE,Aae,nj,oj=p(()=>{"use strict";Me();Ar();tj=l(Ne(),1);Ns();Nw();bE=l(T(),1),Aae=e=>(0,bE.jsx)(Br,{...e,direction:"column",gap:"sm"}),nj=(0,tj.forwardRef)(function({className:t,render:n=Aae,...o},r){return(0,bE.jsx)(Zt.Root,{ref:r,className:ee(Gn["box-sizing"],t),render:n,...o})})});var rj,ij,sj,aj=p(()=>{"use strict";Ar();rj=l(Ne(),1),ij=l(T(),1),sj=(0,rj.forwardRef)(function(t,n){return(0,ij.jsx)(Zt.Item,{ref:n,...t})})});function yE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Lae(document)),e.__wpStyleRuntime}function Oae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${xE}]`))if(n.getAttribute(xE)===t)return!0;return!1}function lj(e,t,n){if(!e.head)return;let o=yE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Oae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(xE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Lae(e){let t=yE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)lj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Dae(e,t){let n=yE();n.styles.set(e,t);for(let o of n.documents.keys())lj(o,e,t)}var xE,ns,Em=p(()=>{"use strict";xE="data-wp-hash";typeof process>"u",Dae("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');ns={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var cj,wE,dj,pj=p(()=>{"use strict";Me();Ar();cj=l(Ne(),1);Em();Sm();wE=l(T(),1),dj=(0,cj.forwardRef)(function({className:t,hideFromVision:n,variant:o,...r},i){let s=(0,wE.jsx)(Zt.Label,{ref:i,className:ee(ns.label,o&&ns[`is-${o}`],t),...r});return n?(0,wE.jsx)(xc,{render:s}):s})});var uj,fj,mj,gj=p(()=>{"use strict";Me();Ar();uj=l(Ne(),1);Oi();Em();fj=l(T(),1),mj=(0,uj.forwardRef)(function({className:t,...n},o){return(0,fj.jsx)(Zt.Description,{ref:o,className:ee(hn.p,ns.description,t),...n})})});var hj,bj,sl,xj,yj=p(()=>{"use strict";Me();Ar();hj=l(Ne(),1),bj=l(Ie(),1);Em();Sm();sl=l(T(),1),xj=(0,hj.forwardRef)(function({className:t,...n},o){return(0,sl.jsxs)(sl.Fragment,{children:[(0,sl.jsx)(xc,{render:(0,sl.jsx)(Zt.Description,{}),children:(0,bj.__)("More details follow the field.")}),(0,sl.jsx)("div",{ref:o,className:ee(ns.description,t),...n})]})})});var wj,vj,Sj,_j=p(()=>{"use strict";Ar();wj=l(Ne(),1),vj=l(T(),1),Sj=(0,wj.forwardRef)(function(t,n){return(0,vj.jsx)(Zt.Control,{ref:n,...t})})});var kj,vE,Rj=p(()=>{"use strict";Yi();Me();kj=l(Ne(),1);Em();vE=(0,kj.forwardRef)(function({className:t,render:n,variant:o,...r},i){return Jn({defaultTagName:"span",render:n,ref:i,props:kt(r,{className:ee(ns.label,o&&ns[`is-${o}`],t)})})});vE.displayName="Field.VisualLabel"});var Qt={};Wt(Qt,{Control:()=>Sj,Description:()=>mj,Details:()=>xj,Item:()=>sj,Label:()=>dj,Root:()=>nj,VisualLabel:()=>vE});var Cj=p(()=>{"use strict";oj();aj();pj();gj();yj();_j();Rj()});var Ej,Tj,Tm,SE=p(()=>{"use strict";Zn();Me();Ej=l(Ne(),1);Qi();Tj=l(T(),1),Tm=(0,Ej.forwardRef)(function({className:t,children:n,...o},r){return(0,Tj.jsx)(rt.Group,{className:ee(Ct.group,t),ref:r,...o,children:n})})});var Pj,_E,Pm,kE=p(()=>{"use strict";Zn();Me();Pj=l(Ne(),1);pp();Qi();_E=l(T(),1),Pm=(0,Pj.forwardRef)(function({className:t,children:n,...o},r){return(0,_E.jsx)(Xs,{variant:"heading-sm",className:ee(Ct["group-label"],t),render:(0,_E.jsx)(rt.GroupLabel,{ref:r,...o}),children:n})})});var Ij,Nj,Mj,_c,Aw=p(()=>{"use strict";Me();Ij=l(Ne(),1);pp();Qi();Nj=l(T(),1),Mj=Symbol(),_c=(0,Ij.forwardRef)(function(t,n){let{className:o,validationToken:r,...i}=t;return(0,Nj.jsx)(Xs,{ref:n,variant:"body-sm",className:ee(Ct["item-description"],o),...i})})});var Aj,RE,kc,Ow=p(()=>{"use strict";Zn();Me();Aj=l(Ne(),1);pp();Qi();RE=l(T(),1),kc=(0,Aj.forwardRef)(function({children:t,className:n,render:o,...r},i){return(0,RE.jsx)(Xs,{ref:i,variant:"body-md",render:(0,RE.jsx)(rt.ItemText,{render:o}),className:ee(Ct["item-label"],n),...r,children:t})})});var Oj,bp,Vae,Lj,Dj=p(()=>{"use strict";Zn();Me();Oj=l(Ne(),1);$e();_H();Oi();Qi();Ns();Qa();Aw();Ow();bp=l(T(),1),Vae={Label:kc,Description:_c,descriptionValidationToken:Mj,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},Lj=(0,Oj.forwardRef)(function({className:t,value:n,size:o="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":a,...d},c){let{contentChildren:u,itemAriaProps:f}=S5(r,Vae,{"aria-describedby":i,"aria-label":s,"aria-labelledby":a});return(0,bp.jsxs)(rt.Item,{className:ee(hn.div,Gn["box-sizing"],Ct.item,o==="small"&&Ct["is-size-small"],t),value:n,ref:c,...f,...d,children:[(0,bp.jsx)("span",{className:Ct["item-icon"],children:(0,bp.jsx)(pt,{icon:Of,className:Ct["item-indicator-icon"],size:20})}),(0,bp.jsx)("div",{className:Ct["item-text"],children:u})]})})});var Vj,Bj,Lw,CE=p(()=>{"use strict";Zn();Vj=l(Ne(),1);A5();Bj=l(T(),1),Lw=(0,Vj.forwardRef)(function({container:t,...n},o){return(0,Bj.jsx)(rt.Portal,{container:t===void 0?Ew():t,...n,ref:o})})});function TE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Hae(document)),e.__wpStyleRuntime}function Bae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${EE}]`))if(n.getAttribute(EE)===t)return!0;return!1}function Hj(e,t,n){if(!e.head)return;let o=TE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Bae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(EE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Hae(e){let t=TE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Hj(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Fae(e,t){let n=TE();n.styles.set(e,t);for(let o of n.documents.keys())Hj(o,e,t)}var EE,Dw,PE=p(()=>{"use strict";EE="data-wp-hash";typeof process>"u",Fae("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");Dw={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var Fj,jj,Vw,IE=p(()=>{"use strict";Me();Zn();Fj=l(Ne(),1);Ns();Qi();PE();DH();jj=l(T(),1),Vw=(0,Fj.forwardRef)(function({className:t,alignItemWithTrigger:n=!0,...o},r){return(0,jj.jsx)(rt.Positioner,{...LH,...o,alignItemWithTrigger:n,ref:r,className:ee(Gn["box-sizing"],Dw.positioner,n&&Ct["is-align-item-with-trigger"],t)})})});var zj,Im,Uj,Wj=p(()=>{"use strict";Zn();Me();zj=l(Ne(),1);CE();IE();C5();Qi();NH();PE();Im=l(T(),1),Uj=(0,zj.forwardRef)(function({className:t,portal:n,positioner:o,width:r,children:i,...s},a){let d=(0,Im.jsx)(rt.Popup,{ref:a,className:ee(Ct.popup,IH(r),t),...s,children:(0,Im.jsx)(rt.List,{className:ee(Ct["list-chrome"],Ct["list-scroller"],Dw.list),children:i})}),c=up(o,(0,Im.jsx)(Vw,{}),d);return up(n,(0,Im.jsx)(Lw,{}),c)})});function $j(e){let t=HH(e);return(0,NE.jsx)(Tw,{children:(0,NE.jsx)(rt.Root,{...e,...t})})}var NE,Gj=p(()=>{"use strict";Zn();O5();FH();NE=l(T(),1)});var qj,Yj,Bw,ME=p(()=>{"use strict";Zn();Me();qj=l(Ne(),1);Qi();Yj=l(T(),1),Bw=(0,qj.forwardRef)(function({className:t,orientation:n,...o},r){return(0,Yj.jsx)(rt.Separator,{ref:r,className:ee(Ct.separator,t),...o})})});var Kj,Xj,xp,Zj,Jj=p(()=>{"use strict";Zn();Me();Kj=l(Ne(),1);$e();Xj=l(Ie(),1);Cf();ej();gp();Qa();xp=l(T(),1),Zj=(0,Kj.forwardRef)(function({className:t,size:n,variant:o,children:r,placeholder:i=(0,Xj.__)("Select"),...s},a){return(0,xp.jsx)(di,{className:ee(Ja["outset-ring--focus-within-except-active"],Sc["trigger-wrapper"],o==="minimal"&&Sc["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,xp.jsxs)(rt.Trigger,{...s,className:ee(Sc.trigger,o==="minimal"&&Sc["is-minimal"]),"data-can-disable-input-layout":!0,ref:a,children:[(0,xp.jsx)(rt.Value,{placeholder:i,className:Sc["trigger-value"],children:r}),(0,xp.jsx)(pt,{className:Sc["trigger-caret"],icon:tr,size:18})]})})})});var pi={};Wt(pi,{Group:()=>Tm,GroupLabel:()=>Pm,Item:()=>Lj,ItemDescription:()=>_c,ItemLabel:()=>kc,Popup:()=>Uj,Portal:()=>Lw,Positioner:()=>Vw,Root:()=>$j,Separator:()=>Bw,Trigger:()=>Zj});var Qj=p(()=>{"use strict";SE();kE();Dj();Aw();Ow();Wj();CE();IE();Gj();ME();Jj()});function OE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&zae(document)),e.__wpStyleRuntime}function jae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${AE}]`))if(n.getAttribute(AE)===t)return!0;return!1}function ez(e,t,n){if(!e.head)return;let o=OE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(jae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(AE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function zae(e){let t=OE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)ez(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Uae(e,t){let n=OE();n.styles.set(e,t);for(let o of n.documents.keys())ez(o,e,t)}var AE,LE,tz=p(()=>{"use strict";AE="data-wp-hash";typeof process>"u",Uae("ba41641661","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._4306824a105dc02c__search-input input{&::-webkit-search-cancel-button,&::-webkit-search-decoration{appearance:none}}._4306824a105dc02c__search-input:has(input:is(:placeholder-shown,:disabled,:read-only)){.ecdc0f1c10a5d927__clear-slot{display:none}}}}");LE={"search-input":"_4306824a105dc02c__search-input","clear-slot":"ecdc0f1c10a5d927__clear-slot"}});function Wae(e){e.setRangeText("",0,e.value.length),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}var Fw,yp,Hw,Nm,Mm,nz=p(()=>{"use strict";Me();Fw=l(er(),1),yp=l(Ne(),1),Hw=l(Ie(),1);$e();X5();Mw();gp();JF();tz();Nm=l(T(),1);Mm=(0,yp.forwardRef)(function({className:t,"aria-label":n,placeholder:o=(0,Hw.__)("Search"),autoComplete:r="off",...i},s){let a=(0,yp.useRef)(null),d=(0,Fw.useMergeRefs)([a,s]),[c,u]=(0,yp.useState)(!1);(0,Fw.useIsomorphicLayoutEffect)(()=>{u(!!a.current?.labels?.length)});let f=()=>{let m=a.current;m&&(m.focus(),Wae(m))};return(0,Nm.jsx)(il,{ref:d,type:"search",className:ee(LE["search-input"],t),"aria-label":n??(c?void 0:(0,Hw.__)("Search")),placeholder:o,autoComplete:r,prefix:(0,Nm.jsx)(mE,{}),suffix:(0,Nm.jsx)(di.Slot,{padding:"minimal",className:LE["clear-slot"],children:(0,Nm.jsx)(it,{icon:Us,label:(0,Hw.__)("Clear search"),onClick:f,size:"small",variant:"minimal",tone:"neutral"})}),...i})})});var oz=p(()=>{"use strict";nz()});function VE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Gae(document)),e.__wpStyleRuntime}function $ae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${DE}]`))if(n.getAttribute(DE)===t)return!0;return!1}function rz(e,t,n){if(!e.head)return;let o=VE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if($ae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(DE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Gae(e){let t=VE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)rz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function qae(e,t){let n=VE();n.styles.set(e,t);for(let o of n.documents.keys())rz(o,e,t)}var DE,al,iz=p(()=>{"use strict";DE="data-wp-hash";typeof process>"u",qae("dd8e0ec84e",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc1f76f5398e04e__root{--_wp-ui-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-thumb-width:var(--wpds-dimension-size-xs,20px);--_wp-ui-switch-border-width:var(--wpds-border-width-xs,1px);--_wp-ui-switch-label-size:var(--wpds-dimension-size-4xs,8px);--_wp-ui-switch-travel:calc(var(--_wp-ui-switch-height)*2 - var(--_wp-ui-switch-thumb-width));--_wp-ui-switch-label-offset:calc((var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-label-size))/2 + var(--_wp-ui-switch-border-width));--_wp-ui-switch-panel-offset:calc(var(--_wp-ui-switch-thumb-width)/2 - var(--_wp-ui-switch-height)*2);appearance:none;background-color:var(--wpds-color-background-track-neutral,#dbdbdb);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;display:inline-block;flex-shrink:0;height:var(--_wp-ui-switch-height);padding:0;position:relative;width:calc(var(--_wp-ui-switch-height)*2)}._8bc1f76f5398e04e__root:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._8bc1f76f5398e04e__root:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}@media not (prefers-reduced-motion){._8bc1f76f5398e04e__root:not(:hover):not(:active){transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1))}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked]),[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked]){border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}._8bc1f76f5398e04e__root[data-checked]{border-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9))}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-checked]{border-color:Highlight}}._8bc1f76f5398e04e__root[data-disabled]{background-color:var(--wpds-color-background-track-neutral-disabled,#e5e5e5);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}@media (forced-colors:active){._8bc1f76f5398e04e__root[data-disabled]{border-color:GrayText}}.d38bc39f0d5e4bfd__thumb{background-color:var(--wpds-color-background-thumb-neutral,#f0f0f0);border:var(--_wp-ui-switch-border-width) solid var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:999px;box-shadow:var(--wpds-shadow-outer-xs,0 1px 1px #00000008,0 1px 2px #00000005,0 3px 3px #00000005,0 4px 4px #00000003);display:block;height:var(--_wp-ui-switch-height);inset-block-start:calc(var(--_wp-ui-switch-border-width)*-1);inset-inline-start:calc(var(--_wp-ui-switch-border-width)*-1);position:absolute;width:var(--_wp-ui-switch-thumb-width)}@media not (prefers-reduced-motion){.d38bc39f0d5e4bfd__thumb{transition:border-color var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-subtle,cubic-bezier(.15,0,.15,1)),inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb{background-color:Canvas;border-color:CanvasText;transition:none}}._8bc1f76f5398e04e__root:hover:not([data-disabled],[data-checked])>.d38bc39f0d5e4bfd__thumb,[data-highlighted] ._8bc1f76f5398e04e__root:not([data-checked])>.d38bc39f0d5e4bfd__thumb{border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}.d38bc39f0d5e4bfd__thumb[data-checked]{background-color:var(--wpds-color-background-thumb-brand-strong,#fff);border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));inset-inline-start:calc(var(--_wp-ui-switch-travel) - var(--_wp-ui-switch-border-width))}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-checked]{border-color:Highlight}}.d38bc39f0d5e4bfd__thumb[data-disabled]{background-color:var(--wpds-color-background-thumb-neutral-disabled,#f0f0f0);border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);box-shadow:none}@media (forced-colors:active){.d38bc39f0d5e4bfd__thumb[data-disabled]{border-color:GrayText}}.eec6195616e098c8__labels{border-radius:inherit;inset:calc(var(--_wp-ui-switch-border-width)*-1);overflow:hidden;pointer-events:none;position:absolute}.eec6195616e098c8__labels:before{background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));content:"";inset-block:0;inset-inline-start:var(--_wp-ui-switch-panel-offset);position:absolute;width:calc(var(--_wp-ui-switch-height)*2)}@media not (prefers-reduced-motion){.eec6195616e098c8__labels:before{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){.eec6195616e098c8__labels:before{background-color:Highlight;transition:none}}[data-checked]>.eec6195616e098c8__labels:before{inset-inline-start:calc(var(--_wp-ui-switch-panel-offset) + var(--_wp-ui-switch-travel))}[data-disabled]>.eec6195616e098c8__labels:before{display:none}._43cc64e1dea63760__label{height:var(--_wp-ui-switch-label-size);inset-block:0;margin-block:auto;position:absolute;width:var(--_wp-ui-switch-label-size)}@media not (prefers-reduced-motion){._43cc64e1dea63760__label{transition:inset-inline-start var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1)),inset-inline-end var(--wpds-motion-duration-md,.2s) var(--wpds-motion-easing-balanced,cubic-bezier(.4,0,.2,1))}}@media (forced-colors:active){._43cc64e1dea63760__label{transition:none}}[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}@media (forced-colors:active){[data-disabled]>.eec6195616e098c8__labels>._43cc64e1dea63760__label{color:GrayText}}._8dc5d3e1a38a38b7__on-label{color:var(--wpds-color-foreground-interactive-brand-strong,#fff);inset-inline-start:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}@media (forced-colors:active){._8dc5d3e1a38a38b7__on-label{color:HighlightText}}[data-checked]>.eec6195616e098c8__labels>._8dc5d3e1a38a38b7__on-label{inset-inline-start:var(--_wp-ui-switch-label-offset)}._339d92b70423821a__off-label{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e);inset-inline-end:var(--_wp-ui-switch-label-offset)}@media (forced-colors:active){._339d92b70423821a__off-label{color:CanvasText}}[data-checked]>.eec6195616e098c8__labels>._339d92b70423821a__off-label{inset-inline-end:calc(var(--_wp-ui-switch-label-offset) - var(--_wp-ui-switch-travel))}}}');al={root:"_8bc1f76f5398e04e__root",thumb:"d38bc39f0d5e4bfd__thumb",labels:"eec6195616e098c8__labels",label:"_43cc64e1dea63760__label","on-label":"_8dc5d3e1a38a38b7__on-label","off-label":"_339d92b70423821a__off-label"}});var sz,Rc,Zs,Yae,Kae,jw,az=p(()=>{"use strict";Yk();Me();sz=l(Ne(),1),Rc=l(ae(),1);Ns();iz();Zs=l(T(),1),Yae=(0,Zs.jsx)(Rc.SVG,{className:ee(al.label,al["on-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Zs.jsx)(Rc.Path,{d:"M4 1.5v5",fill:"none",stroke:"currentColor",strokeLinecap:"round"})}),Kae=(0,Zs.jsx)(Rc.SVG,{className:ee(al.label,al["off-label"]),xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 8 8",children:(0,Zs.jsx)(Rc.Circle,{cx:4,cy:4,r:2.5,fill:"none",stroke:"currentColor"})}),jw=(0,sz.forwardRef)(function({className:t,...n},o){return(0,Zs.jsxs)(Sf.Root,{ref:o,className:ee(Gn["box-sizing"],al.root,t),...n,children:[(0,Zs.jsxs)("span",{className:al.labels,children:[Yae,Kae]}),(0,Zs.jsx)(Sf.Thumb,{className:al.thumb})]})})});var lz=p(()=>{"use strict";az()});function HE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Zae(document)),e.__wpStyleRuntime}function Xae(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${BE}]`))if(n.getAttribute(BE)===t)return!0;return!1}function cz(e,t,n){if(!e.head)return;let o=HE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(Xae(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function Zae(e){let t=HE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)cz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function Jae(e,t){let n=HE();n.styles.set(e,t);for(let o of n.documents.keys())cz(o,e,t)}var BE,FE,dz=p(()=>{"use strict";BE="data-wp-hash";typeof process>"u",Jae("69f6fc6479","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.a862312bac001711__wrapper{--wp-ui-textarea-min-height:var(--wpds-dimension-size-lg,40px)}.e399341d589660ad__textarea{min-height:calc(var(--wp-ui-textarea-min-height) - 2px);resize:block}}@layer compositions{.a862312bac001711__wrapper{--wp-ui-input-padding-block:9.9px;height:auto;line-height:1.4}}}");FE={wrapper:"a862312bac001711__wrapper",textarea:"e399341d589660ad__textarea"}});var zE,jE,Qae,zw,pz=p(()=>{"use strict";Yi();Me();zE=l(Ne(),1);dz();Mw();Oi();jE=l(T(),1),Qae=(0,zE.forwardRef)(function({render:t,...n},o){return Jn({render:t,defaultTagName:"textarea",ref:o,props:n})}),zw=(0,zE.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,jE.jsx)(il,{ref:u,className:ee(FE.wrapper,t),style:a,render:(0,jE.jsx)(Qae,{className:ee(hn.textarea,FE.textarea),rows:s,...c,render:i}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var uz=p(()=>{"use strict";pz()});var ll=p(()=>{"use strict";Cj();Mw();gp();Qj();oz();lz();uz()});var fz=p(()=>{"use strict"});function WE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&tle(document)),e.__wpStyleRuntime}function ele(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${UE}]`))if(n.getAttribute(UE)===t)return!0;return!1}function mz(e,t,n){if(!e.head)return;let o=WE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(ele(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(UE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function tle(e){let t=WE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)mz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function nle(e,t){let n=WE();n.styles.set(e,t);for(let o of n.documents.keys())mz(o,e,t)}var UE,gz,hz=p(()=>{"use strict";UE="data-wp-hash";typeof process>"u",nle("1122fa5d0a","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{@supports (-webkit-hyphens:none) and (not (-moz-appearance:none)){.df5861c8fb684609__root input[type=date]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=datetime-local]:not([data-filled]):not(:focus),.df5861c8fb684609__root input[type=time]:not([data-filled]):not(:focus){--_gcd-input-color:transparent;--_gcd-input-color-disabled:transparent;color:transparent;&:disabled::-webkit-datetime-edit-text{color:transparent}}}}}");gz={root:"df5861c8fb684609__root"}});var bz,Cc,Am,xz=p(()=>{"use strict";Me();bz=l(Ne(),1);ll();hz();Cc=l(T(),1),Am=(0,bz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Cc.jsxs)(Qt.Root,{className:ee(gz.root,t),children:[(0,Cc.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Cc.jsx)(il,{ref:a,...s}),o&&(0,Cc.jsx)(Qt.Description,{children:o}),r&&(0,Cc.jsx)(Qt.Details,{children:r})]})})});var yz=p(()=>{"use strict";xz()});var wz=p(()=>{"use strict"});var vz,Sz,Om,$E=p(()=>{"use strict";vz=l(Ne(),1);ll();Sz=l(T(),1),Om=(0,vz.forwardRef)(function(t,n){return(0,Sz.jsx)(pi.Item,{ref:n,...t})})});var _z,kz,Lm,GE=p(()=>{"use strict";_z=l(Ne(),1);ll();kz=l(T(),1),Lm=(0,_z.forwardRef)(function(t,n){return(0,kz.jsx)(pi.Trigger,{ref:n,...t})})});var Rz,Fr,ole,Cz,Ez=p(()=>{"use strict";Yi();Rz=l(Ne(),1);ll();$E();GE();Fr=l(T(),1),ole=(0,Fr.jsx)(Lm,{}),Cz=(0,Rz.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,details:s,hideLabelFromVision:a,placeholder:d,popupWidth:c="content",size:u="default",trigger:f,...m},g){let h=Jn({render:f??ole,ref:g,props:{placeholder:d,size:u}});return(0,Fr.jsxs)(Qt.Root,{className:t,children:[(0,Fr.jsx)(Qt.Label,{hideFromVision:a,children:r}),(0,Fr.jsxs)(pi.Root,{items:o,...m,children:[h,(0,Fr.jsx)(pi.Popup,{width:c,children:n!==void 0?n:o?.map(y=>(0,Fr.jsxs)(Om,{value:y,label:y.label,disabled:y.disabled,children:[(0,Fr.jsx)(pi.ItemLabel,{children:y.label}),y.description?(0,Fr.jsx)(pi.ItemDescription,{children:y.description}):null]},y.value??"null"))})]}),i&&(0,Fr.jsx)(Qt.Description,{children:i}),s&&(0,Fr.jsx)(Qt.Details,{children:s})]})})});var Tz,Pz=p(()=>{"use strict";Ez();SE();kE();Aw();Ow();ME();$E();GE();Lm.displayName="SelectControl.Trigger";Tm.displayName="SelectControl.Group";Pm.displayName="SelectControl.GroupLabel";Om.displayName="SelectControl.Item";kc.displayName="SelectControl.ItemLabel";_c.displayName="SelectControl.ItemDescription";Tz=Object.assign(Cz,{Trigger:Lm,Group:Tm,GroupLabel:Pm,Item:Om,ItemLabel:kc,ItemDescription:_c,Separator:Bw})});function YE(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ile(document)),e.__wpStyleRuntime}function rle(e,t){if(!e.head)return!1;for(let n of e.head.querySelectorAll(`style[${qE}]`))if(n.getAttribute(qE)===t)return!0;return!1}function Iz(e,t,n){if(!e.head)return;let o=YE(),r=o.injectedStyles.get(e);if(r||(r=new Set,o.injectedStyles.set(e,r)),r.has(t))return;if(rle(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(qE,t),i.appendChild(e.createTextNode(n)),e.head.appendChild(i),r.add(t)}function ile(e){let t=YE();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[n,o]of t.styles)Iz(e,n,o);return()=>{let n=t.documents.get(e);if(n!==void 0){if(n<=1){t.documents.delete(e);return}t.documents.set(e,n-1)}}}function sle(e,t){let n=YE();n.styles.set(e,t);for(let o of n.documents.keys())Iz(o,e,t)}var qE,Dm,Nz=p(()=>{"use strict";qE="data-wp-hash";typeof process>"u",sle("ce64f189ce","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f9c75f28770f9bd4__root{--_wp-ui-switch-control-switch-height:var(--wpds-dimension-size-2xs,16px);--_wp-ui-switch-control-label-line-height:max(var(--_wp-ui-switch-control-switch-height),var(--wpds-typography-line-height-xs,16px))}._55ac632934d2cfab__switch-wrapper{align-items:center;display:flex;height:1lh;line-height:var(--_wp-ui-switch-control-label-line-height);overflow:visible}.bc00283ed1134f33__label{--wp-ui-field-label-line-height:var(--_wp-ui-switch-control-label-line-height)}.f9c75f28770f9bd4__root:not(:has(.ef43529af3203b1d__switch[data-disabled])) .bc00283ed1134f33__label{cursor:var(--wpds-cursor-control,pointer)}}}");Dm={root:"f9c75f28770f9bd4__root","switch-wrapper":"_55ac632934d2cfab__switch-wrapper",label:"bc00283ed1134f33__label",switch:"ef43529af3203b1d__switch"}});var Uw,jr,ale,lle,KE,Mz=p(()=>{"use strict";Me();Uw=l(Ne(),1);ll();Nw();Nz();jr=l(T(),1),ale=(0,jr.jsx)(Br,{gap:"sm",align:"start"}),lle=({isStack:e,...t})=>e?(0,jr.jsx)(Br,{direction:"column",gap:"xs",...t}):(0,jr.jsx)(Uw.Fragment,{...t}),KE=(0,Uw.forwardRef)(function({label:t,description:n,details:o,hideLabelFromVision:r,className:i,name:s,...a},d){let c=!!n||!!o;return(0,jr.jsxs)(Qt.Root,{name:s,className:ee(Dm.root,i),render:ale,children:[(0,jr.jsx)("div",{className:Dm["switch-wrapper"],children:(0,jr.jsx)(jw,{ref:d,className:Dm.switch,...a})}),(0,jr.jsxs)(lle,{isStack:c,children:[(0,jr.jsx)(Qt.Label,{variant:"plain",hideFromVision:r,className:Dm.label,children:t}),n&&(0,jr.jsx)(Qt.Description,{children:n}),o&&(0,jr.jsx)(Qt.Details,{children:o})]})]})})});var Az=p(()=>{"use strict";Mz()});var Oz,Ec,XE,Lz=p(()=>{"use strict";Oz=l(Ne(),1);ll();Ec=l(T(),1),XE=(0,Oz.forwardRef)(function({className:t,label:n,description:o,details:r,hideLabelFromVision:i,...s},a){return(0,Ec.jsxs)(Qt.Root,{className:t,children:[(0,Ec.jsx)(Qt.Label,{hideFromVision:i,children:n}),(0,Ec.jsx)(zw,{ref:a,...s}),o&&(0,Ec.jsx)(Qt.Description,{children:o}),r&&(0,Ec.jsx)(Qt.Details,{children:r})]})})});var Dz=p(()=>{"use strict";Lz()});var Vz=p(()=>{"use strict"});var Bz=p(()=>{"use strict"});var Hz=p(()=>{"use strict";Vz();Bz()});var Fz=p(()=>{"use strict";ll();fz();yz();wz();Pz();Az();Dz();Hz()});var jz=p(()=>{"use strict"});var Kt=p(()=>{"use strict";MF();gR();EF();AF();Fz();Qa();X5();W5();jz();cR();Nw();pp();Sm()});var nt=xt((NUe,zz)=>{"use strict";zz.exports=window.wp.components});var Ww=xt((MUe,Uz)=>{"use strict";Uz.exports=window.wp.commands});var ho=xt((AUe,Wz)=>{"use strict";Wz.exports=window.wp.notices});var ZE=xt((OUe,$z)=>{"use strict";$z.exports=window.wp.plugins});var Gz,wp,$w=p(()=>{"use strict";Gz=l(H(),1),wp=(0,Gz.createContext)({})});function Yz({title:e,...t}){let n=(0,qz.useMemo)(()=>({title:e}),[e]);return(0,JE.jsx)(Xn.Root,{...t,children:(0,JE.jsx)(wp.Provider,{value:n,children:t.children})})}var qz,JE,Kz=p(()=>{"use strict";Ya();qz=l(H(),1);$w();JE=l(T(),1)});var Xz,Jz,Zz,Qz=p(()=>{"use strict";Xz=l(H(),1);Ya();Jz=l(T(),1),Zz=(0,Xz.forwardRef)(function(t,n){return(0,Jz.jsx)(Xn.Trigger,{ref:n,...t})})});var os,Vm=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}os={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Gw,Bm,eU,tU=p(()=>{"use strict";Gw=l(H(),1);Me();Ya();Vm();$w();Bm=l(T(),1),eU=(0,Gw.forwardRef)(function({className:t,size:n,children:o,...r},i){let{title:s}=(0,Gw.useContext)(wp);return(0,Bm.jsxs)(Xn.Portal,{children:[(0,Bm.jsx)(Xn.Backdrop,{className:os.backdrop}),(0,Bm.jsx)(Xn.Popup,{ref:i,className:ee(os.popup,t,n&&os[`is-${n}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:o})]})})});var nU,rU,oU,iU=p(()=>{"use strict";nU=l(H(),1);Me();Vm();rU=l(T(),1),oU=(0,nU.forwardRef)(function({className:t,...n},o){return(0,rU.jsx)("div",{ref:o,className:ee(os.header,t),...n})})});var qw,aU,sU,lU=p(()=>{"use strict";qw=l(H(),1);Ya();Vm();$w();aU=l(T(),1),sU=(0,qw.forwardRef)(function(t,n){let{title:o}=(0,qw.useContext)(wp);return(0,aU.jsx)(Xn.Title,{ref:n,className:os.heading,...t,children:o})})});var cU,dU,QE,pU,uU=p(()=>{"use strict";cU=l(H(),1);Ya();$e();dU=l(Ie(),1);Kt();QE=l(T(),1),pU=(0,cU.forwardRef)(function(t,n){return(0,QE.jsx)(Xn.Close,{ref:n,render:(0,QE.jsx)(it,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:ZR,label:(0,dU.__)("Close","wpds")})})})});var fU,e2,mU,gU=p(()=>{"use strict";fU=l(H(),1);Ya();Kt();e2=l(T(),1),mU=(0,fU.forwardRef)(function({render:t,...n},o){return(0,e2.jsx)(Xn.Close,{ref:o,render:(0,e2.jsx)(Qn,{render:t}),...n})})});var hU,xU,bU,yU=p(()=>{"use strict";hU=l(H(),1);Me();Vm();xU=l(T(),1),bU=(0,hU.forwardRef)(function({className:t,children:n,...o},r){return(0,xU.jsx)("div",{ref:r,className:ee(os.footer,t),...o,children:n})})});var Js={};Wt(Js,{Action:()=>mU,CloseIcon:()=>pU,Footer:()=>bU,Header:()=>oU,Heading:()=>sU,Popup:()=>eU,Root:()=>Yz,Trigger:()=>Zz});var wU=p(()=>{"use strict";Kz();Qz();tU();iU();lU();uU();gU();yU()});var vU=p(()=>{"use strict"});var rs,vp=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}rs={"box-sizing":"kgxacW-box-sizing"}});var Yw,t2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='c8ae3c360a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c8ae3c360a"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Yw={"outset-ring--focus":"qZCmiG-outset-ring--focus","outset-ring--focus-within":"qZCmiG-outset-ring--focus-within","outset-ring--focus-within-except-active":"qZCmiG-outset-ring--focus-within-except-active"}});var SU=p(()=>{"use strict"});var Qs,n2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Qs={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var _U,kU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}_U={input:"d-Zr1W-input"}});var ea,o2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}ea={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function CU(){return(0,Kw.useContext)(RU)}function r2({type:e,children:t}){return t==null?null:(0,EU.jsx)(RU.Provider,{value:e,children:t})}var Kw,EU,RU,i2=p(()=>{"use strict";Kw=l(H(),1),EU=l(T(),1),RU=(0,Kw.createContext)(null)});var TU,Hm,PU,IU=p(()=>{"use strict";Me();TU=l(H(),1);vp();o2();i2();Hm=l(T(),1),PU=(0,TU.forwardRef)(function({className:t,children:n,visuallyDisabled:o,size:r="default",isBorderless:i,prefix:s,suffix:a,...d},c){return(0,Hm.jsxs)("div",{ref:c,className:ee(rs["box-sizing"],ea["input-layout"],ea[`is-size-${r}`],o&&ea["is-disabled"],i&&ea["is-borderless"],t),...d,children:[(0,Hm.jsx)(r2,{type:"prefix",children:s}),n,(0,Hm.jsx)(r2,{type:"suffix",children:a})]})})});var NU,MU,s2,AU=p(()=>{"use strict";Me();NU=l(H(),1);o2();i2();MU=l(T(),1),s2=(0,NU.forwardRef)(function({type:t,padding:n="default",className:o,...r},i){let s=CU(),a=t??s;if(!a)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,MU.jsx)("div",{ref:i,className:ee(ea["input-layout-slot"],ea[`is-${a}`],n!=="default"&&ea[`is-padding-${n}`],o),...r})});s2.displayName="InputLayout.Slot"});var Xw,Zw=p(()=>{"use strict";IU();AU();Xw=Object.assign(PU,{Slot:s2})});var OU,a2,l2,LU=p(()=>{"use strict";Sx();Me();OU=l(H(),1);t2();kU();Zw();a2=l(T(),1),l2=(0,OU.forwardRef)(function({className:t,size:n="default",prefix:o,suffix:r,style:i,...s},a){return(0,a2.jsx)(Xw,{className:ee(Yw["outset-ring--focus-within"],t),style:i,size:n,visuallyDisabled:s.disabled,prefix:o,suffix:r,children:(0,a2.jsx)(bf,{ref:a,className:_U.input,...s})})})});var c2=p(()=>{"use strict";LU()});var DU,VU=p(()=>{"use strict";DU=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var cl,BU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}cl={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var HU=p(()=>{"use strict"});var Jw,FU=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}Jw={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var jU,ple,bo,zU=p(()=>{"use strict";jU=l(H(),1);Yi();Me();FU();ple=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,bo=(0,jU.forwardRef)(function({direction:t,gap:n="initial",align:o="initial",justify:r="initial",wrap:i,render:s,...a},d){let c=ee(Jw.stack,Jw[`is-direction-${t}`],Jw[`is-${i}`]),u={"--wp-ui-stack-gap":ple(n),"--wp-ui-stack-align":o,"--wp-ui-stack-justify":r};return Jn({render:s,ref:d,props:kt({style:u,className:c},a)})})});var d2=p(()=>{"use strict";zU()});var UU,p2,ule,WU,$U=p(()=>{"use strict";Me();Ar();UU=l(H(),1);vp();d2();p2=l(T(),1),ule=e=>(0,p2.jsx)(bo,{...e,direction:"column",gap:2}),WU=(0,UU.forwardRef)(function({className:t,render:n=ule,...o},r){return(0,p2.jsx)(Zt.Root,{ref:r,className:ee(rs["box-sizing"],t),render:n,...o})})});var Fm,u2=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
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
`)),document.head.appendChild(e)}Fm={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var GU,YU,qU,KU=p(()=>{"use strict";Me();Ar();GU=l(H(),1);u2();YU=l(T(),1),qU=(0,GU.forwardRef)(function({className:t,variant:n,...o},r){return(0,YU.jsx)(Zt.Label,{ref:r,className:ee(Fm.label,n&&Fm[`is-${n}`],t),...o})})});var XU,JU,ZU,QU=p(()=>{"use strict";Me();Ar();XU=l(H(),1);u2();JU=l(T(),1),ZU=(0,XU.forwardRef)(function({className:t,...n},o){return(0,JU.jsx)(Zt.Description,{ref:o,className:ee(Fm.description,t),...n})})});var eW=p(()=>{"use strict"});var tW=p(()=>{"use strict"});var nW=p(()=>{"use strict"});var oW,rW,h$e,iW=p(()=>{"use strict";Mk();oW=l(H(),1),rW=l(T(),1),h$e=(0,oW.forwardRef)(function(t,n){return(0,rW.jsx)(Nk,{ref:n,...t})})});var sW,jm,aW,lW=p(()=>{"use strict";Zn();Me();sW=l(H(),1);$e();Kt();n2();vp();jm=l(T(),1),aW=(0,sW.forwardRef)(function({className:t,value:n,size:o,children:r=n,...i},s){return(0,jm.jsxs)(rt.Item,{className:ee(rs["box-sizing"],Qs.item,Qs["is-default"],Qs[`is-size-${o}`],t),value:n,ref:s,...i,children:[(0,jm.jsx)(pt,{icon:Of,className:ee(Qs["item-indicator-icon"]),size:o==="small"?20:24}),(0,jm.jsx)(rt.ItemText,{children:r})]})})});var cW,dW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}cW={positioner:"wLaC4W-positioner"}});var pW,uW,Tc,fW,mW=p(()=>{"use strict";Zn();Me();pW=l(H(),1),uW=l(nd(),1);n2();vp();dW();VU();Tc=l(T(),1),fW=(0,pW.forwardRef)(function({className:t,children:n,style:o,...r},i){return(0,Tc.jsx)(rt.Portal,{children:(0,Tc.jsx)(rt.Positioner,{...DU,alignItemWithTrigger:!1,style:o,className:ee(rs["box-sizing"],cW.positioner,t),children:(0,Tc.jsx)(uW.ThemeProvider,{children:(0,Tc.jsx)(rt.Popup,{ref:i,className:Qs.popup,...r,children:(0,Tc.jsx)(rt.List,{className:Qs.list,children:(0,Tc.jsx)("div",{className:Qs["list-scrollable-container"],children:n})})})})})})})});function gW(e){return(0,hW.jsx)(rt.Root,{...e})}var hW,bW=p(()=>{"use strict";Zn();hW=l(T(),1)});var xW,Sp,yW,wW=p(()=>{"use strict";Zn();Me();xW=l(H(),1);$e();Kt();t2();BU();Zw();Sp=l(T(),1),yW=(0,xW.forwardRef)(function({className:t,size:n,variant:o,children:r,...i},s){return(0,Sp.jsx)(Xw,{className:ee(Yw["outset-ring--focus-within-except-active"],cl["trigger-wrapper"],o==="minimal"&&cl["is-minimal"],t),size:n,isBorderless:o==="minimal",children:(0,Sp.jsxs)(rt.Trigger,{...i,className:ee(cl.trigger,o==="minimal"&&cl["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,Sp.jsx)(rt.Value,{className:a=>ee(cl["trigger-value"],a.value===""&&cl["is-placeholder"]),children:r}),(0,Sp.jsx)(pt,{className:cl["trigger-caret"],icon:tr,size:18})]})})})});var dl={};Wt(dl,{Item:()=>aW,Popup:()=>fW,Root:()=>gW,Trigger:()=>yW});var vW=p(()=>{"use strict";lW();mW();bW();wW()});var f2,SW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}f2={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Qw,m2,gle,J$e,_W=p(()=>{"use strict";Me();Qw=l(H(),1);Yi();SW();c2();m2=l(T(),1),gle=(e,t)=>function(o){return typeof e=="function"?e(kt(o,t)):(0,Qw.cloneElement)(e,kt(o,t))},J$e=(0,Qw.forwardRef)(function({className:t,defaultValue:n,disabled:o,onValueChange:r,render:i,rows:s=4,style:a,value:d,...c},u){return(0,m2.jsx)(l2,{className:ee(f2.wrapper,t),style:a,render:gle(i||(f=>(0,m2.jsx)("textarea",{...f})),{className:f2.textarea,ref:u,rows:s,...c}),value:d,defaultValue:n,onValueChange:r,disabled:o})})});var ev=p(()=>{"use strict";SU();HU();eW();tW();c2();Zw();nW();iW();vW();_W()});var kW=p(()=>{"use strict"});function RW({className:e,label:t,description:n,children:o}){return(0,zm.jsxs)(WU,{className:e,children:[(0,zm.jsx)(qU,{children:t}),o,n&&(0,zm.jsx)(ZU,{children:n})]})}var zm,CW=p(()=>{"use strict";$U();KU();QU();zm=l(T(),1)});var EW=p(()=>{"use strict"});var TW=p(()=>{"use strict"});var tv,g2,PW,h2=p(()=>{"use strict";tv=l(H(),1),g2=(0,tv.createContext)(void 0),PW=()=>(0,tv.useContext)(g2)});var IW,NW,Um,b2=p(()=>{"use strict";IW=l(H(),1);ev();h2();NW=l(T(),1),Um=(0,IW.forwardRef)(function({size:t,...n},o){let r=PW(),i=t??r;return(0,NW.jsx)(dl.Item,{size:i,ref:o,...n})})});var MW,pl,AW,OW=p(()=>{"use strict";MW=l(H(),1);ev();CW();h2();b2();pl=l(T(),1),AW=(0,MW.forwardRef)(function({className:t,children:n,items:o,label:r,description:i,size:s="default",triggerContent:a,...d},c){return(0,pl.jsx)(RW,{className:t,label:r,description:i,children:(0,pl.jsxs)(dl.Root,{items:o,inputRef:c,...d,children:[(0,pl.jsx)(dl.Trigger,{size:s,children:a}),(0,pl.jsx)(dl.Popup,{children:(0,pl.jsx)(g2.Provider,{value:s,children:n||o?.map(u=>(0,pl.jsx)(Um,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]})})})});var RGe,LW=p(()=>{"use strict";OW();b2();Um.displayName="SelectControl.Item";RGe=Object.assign(AW,{Item:Um})});var DW=p(()=>{"use strict"});var VW=p(()=>{"use strict";ev();kW();EW();TW();LW();DW()});var BW=p(()=>{"use strict"});var x2,HW=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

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
`)),document.head.appendChild(e)}x2={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var FW,jW,Wm,zW,UW=p(()=>{"use strict";FW=l(H(),1);Me();ci();jW=l(nd(),1);vp();HW();Wm=l(T(),1),zW=(0,FW.forwardRef)(function({align:t="center",side:n="bottom",sideOffset:o=4,children:r,className:i,style:s,...a},d){return(0,Wm.jsx)(Jt.Portal,{children:(0,Wm.jsx)(Jt.Positioner,{align:t,side:n,sideOffset:o,style:s,className:ee(rs["box-sizing"],i,x2.positioner),children:(0,Wm.jsx)(jW.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,Wm.jsx)(Jt.Popup,{ref:d,className:x2.popup,...a,children:r})})})})})});var WW,GW,$W,qW=p(()=>{"use strict";WW=l(H(),1);ci();GW=l(T(),1),$W=(0,WW.forwardRef)(function({children:t,...n},o){return(0,GW.jsx)(Jt.Trigger,{ref:o,...n,children:t})})});function YW(e){return(0,KW.jsx)(Jt.Root,{...e})}var KW,XW=p(()=>{"use strict";ci();KW=l(T(),1)});function ZW({children:e,...t}){return(0,JW.jsx)(Jt.Provider,{...t,children:e})}var JW,QW=p(()=>{"use strict";ci();JW=l(T(),1)});var Pc={};Wt(Pc,{Popup:()=>zW,Provider:()=>ZW,Root:()=>YW,Trigger:()=>$W});var e$=p(()=>{"use strict";UW();qW();XW();QW()});var ul=p(()=>{"use strict";wU();vU();VW();d2();BW();e$()});function ble(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(n=>n.path!==t.path)}return e}function xle(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(n=>n.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function yle(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(n=>n.id!==t.id)}return e}function wle(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function vle(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function Sle(e=t$,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...t$,...t.context}}return e}function _le(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function kle(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(o=>o.id===t.notice.id)?e.map(o=>o.id===t.notice.id?t.notice:o):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(n=>n.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(n=>n.id===t.id?{...n,...t.changes}:n)}return e}function Rle(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(n=>n.id!==t.id)}return e}var n$,t$,o$,r$=p(()=>{"use strict";n$=l(Pe(),1);t$={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};o$=(0,n$.combineReducers)({routes:ble,menuItems:xle,metaMenuItems:yle,dashboardWidgetTypes:wle,dashboardDefaultLayout:vle,dashboardContext:Sle,nudges:_le,dashboardNotices:kle,modals:Rle})});var y2={};Wt(y2,{registerDashboardNotice:()=>Dle,registerMenuItem:()=>Tle,registerModal:()=>Fle,registerRoute:()=>Cle,registerSiteHubHelpMenuItem:()=>Ple,setDashboardContext:()=>Ole,setDashboardDefaultLayout:()=>Hle,setDashboardWidgetTypes:()=>Ale,setNudges:()=>Lle,unregisterDashboardNotice:()=>Vle,unregisterMenuItem:()=>Nle,unregisterModal:()=>jle,unregisterRoute:()=>Ele,unregisterSiteHubHelpMenuItem:()=>Ile,updateDashboardNotice:()=>Ble,updateMenuItem:()=>Mle});function Cle(e){return{type:"REGISTER_ROUTE",route:e}}function Ele(e){return{type:"UNREGISTER_ROUTE",path:e}}function Tle(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Ple(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function Ile(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Nle(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function Mle(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Ale(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Ole(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Lle(e){return{type:"SET_NUDGES",nudges:e}}function Dle(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Vle(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function Ble(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Hle(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function Fle(e){return{type:"REGISTER_MODAL",modal:e}}function jle(e){return{type:"UNREGISTER_MODAL",id:e}}var i$=p(()=>{"use strict"});function s$(e){let t=new Map,n=[];return e.forEach(o=>{t.set(o.id,{id:o.id,to:o.to,icon:o.icon,label:o.label,badge:o.badge,parent_type:o.parent_type,section:o.section,sectionLabel:o.sectionLabel,callback:o.callback})}),e.forEach(o=>{let r=t.get(o.id);if(r)if(o.parent){let i=t.get(o.parent);i&&(i.children??=[]).push(r)}else n.push(r)}),n}var a$=p(()=>{"use strict"});var w2={};Wt(w2,{getCurrentNudge:()=>Yle,getDashboardContext:()=>$le,getDashboardDefaultLayout:()=>Gle,getDashboardNotices:()=>Qle,getDashboardWidgetTypes:()=>Wle,getMenuItems:()=>Ule,getMetaMenuItems:()=>Zle,getModals:()=>ece,getNudgeByType:()=>Kle,getNudges:()=>qle,getRoutes:()=>zle,getSettingsRoute:()=>Jle});function zle(e){return e.routes}function Ule(e){return e.menuItems}function Wle(e){return e.dashboardWidgetTypes}function $le(e){return e.dashboardContext}function Gle(e){return e.dashboardDefaultLayout}function qle(e){return e.nudges}function Yle(e){return e.nudges[0]??null}function Kle(e,t){return e.nudges?.find(o=>o.type===t)??null}function Jle(e){return e.metaMenuItems.find(n=>n.id==="settings")?.to}function Qle(e){return e.dashboardNotices}function ece(e){return e.modals}var l$,Xle,Zle,c$=p(()=>{"use strict";l$=l(Pe(),1);a$();Xle=[],Zle=(0,l$.createSelector)((e,t)=>s$(e.metaMenuItems).find(({id:r})=>r===t)?.children??Xle,e=>[e.metaMenuItems])});var nv,tce,nce,Oe,eo=p(()=>{"use strict";nv=l(Pe(),1);r$();i$();c$();tce="spacepress-admin",nce={reducer:o$,actions:y2,selectors:w2},Oe=(0,nv.createReduxStore)(tce,nce);(0,nv.register)(Oe)});var dv=xt((Qqe,M$)=>{"use strict";M$.exports=window.wp.htmlEntities});var O$=xt((eYe,A$)=>{"use strict";A$.exports=window.wp.keycodes});function E2(){let e=document.createElement("div");e.hidden=!0;let t=Object.keys(L$);for(let o of Object.values(L$)){let r=document.createElement("span");r.style.color=`color(from ${o} srgb r g b)`,e.append(r)}document.body.append(e);let n={};for(let[o,r]of t.entries()){let{color:i}=getComputedStyle(e.children[o]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(n[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(o=>n[o]?.every(Number.isFinite))?n:null}function T2(e,t){let n=e[3]??1;return e.slice(0,3).map((o,r)=>o*n+t[r]*(1-n))}function D$(e){let[t,n,o]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*o}function na(e,t,n=4.5){let o=D$(T2(e,t)),r=D$(t);return(Math.max(o,r)+.05)/(Math.min(o,r)+.05)>=n}function V$(e){let t=E2();if(!t){e();return}let n=!1;for(let f of["primary","destructive"]){let m=t[f+"-fg"],g=t[f];((g[3]??1)<1||!na(m,g)||!na(m,t[f+"-hover"]))&&(e(f,f+"-foreground"),f==="destructive"&&(n=!0))}let o=n?E2():t;if(!o){e();return}let r=[o.bg,o.card,o.popover],i=f=>["field","muted","muted-hover"].filter(m=>r.some(g=>{let h=T2(f[m],g);return!na(f.fg,h)||!na(f["muted-fg"],h)})),s=i(o),a=f=>r.every(m=>na(f["muted-fg"],m)),d=r.every(f=>(f[3]??1)===1&&na(o.fg,f)&&na(o.ring,f,3));if(d&&(s.length||!a(o))){e("muted-foreground",...s);let f=E2();d=!!f&&a(f)&&!i(f).length}let c=f=>r.every(m=>{let g=o[f+"-text"];return na(g,m)&&na(g,T2(o[f+"-soft"],m))}),u=!c("destructive");u&&e("destructive-text","destructive-soft"),(!d||!c("warning")||u&&!c("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var L$,B$=p(()=>{"use strict";L$={...Object.fromEntries(["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","error-text","error-soft"].map(e=>[e,`var(--sp-${e})`])),"destructive-hover":"var(--wpds-color-background-interactive-error-strong-active)"}});import{HOST_THEME_PRESETS as bce,setHostThemeColorSettings as xce}from"@spacepress-admin/admin-toolkit";function ui(){return gl}function Cp(e){return`${e.pathname}${e.search}${e.hash}`}function F$(e){return e==="light"||e==="dark"?e:void 0}function wce(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function j$(e,t){I2=e,xce(e?bce[e]:void 0);let n=document.documentElement;n.classList.toggle("sp-admin-theme-dark",e==="dark"),n.classList.toggle("sp-admin-theme-light",e==="light"),n.style.colorScheme=e??"";let o=r=>{let i=`--sp-admin-${r}`;P2.delete(i)&&n.style.removeProperty(i)};for(let r of H$){let i=`--sp-admin-${r}`,s=t&&typeof t=="object"&&Object.hasOwn(t,r)?Reflect.get(t,r):void 0;wce(s)?(n.style.setProperty(i,s),P2.add(i)):o(r)}P2.size&&V$((...r)=>{for(let i of r.length?r:H$)o(i)})}function N2(){let e=new URLSearchParams;return gl&&(e.set("embed","1"),I2&&e.set("theme",I2)),e}function U$(e){if(!gl)return e;let t=new URL(e,window.location.origin);for(let[n,o]of N2())t.searchParams.set(n,o);return Cp(t)}function M2(e){let t=new URL(e,window.location.origin);for(let n of yce)t.searchParams.delete(n);return Cp(t)}function A2(e){window.parent!==window&&window.parent.postMessage(e,"*")}function W$(e){gl&&(A2({type:z$?"spacepress:route":"spacepress:ready",route:e}),z$=!0)}function $$(e){gl&&A2({type:"spacepress:title",title:e})}function G$(e){gl&&A2({type:"spacepress:dirty",dirty:e})}function q$(e){gl=e.embed===!0,gl&&(document.documentElement.classList.add("is-embedded"),j$(F$(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let n=t.data;if(!n||typeof n!="object"||n.type!=="spacepress:theme")return;let{theme:o,colors:r}=n,i=F$(o);i&&j$(i,r)}))}var yce,H$,gl,I2,P2,z$,oa=p(()=>{"use strict";B$();yce=["embed","theme"],H$=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],gl=!1,P2=new Set;z$=!1});function K$(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function vce(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function X$(e){let t=K$();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=vce(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let n=new URL(e.admin_url,window.location.origin);t.adminUrl=n.href.endsWith("/")?n.href:`${n.href}/`}Y$=t}function Nc(){return Y$??K$()}var Y$,Ep=p(()=>{"use strict"});function L2(e){let t=[];for(let n of e.split("/"))if(!(!n||n===".")){if(n===".."){t.pop();continue}t.push(n)}return`/${t.join("/")}`}function Q$(e){try{return decodeURIComponent(e)}catch{return e}}function kce(e,t){let n=L2(Q$(t)).toLowerCase().replace(/\/+$/,"");if(!n)return!1;let o=e.toLowerCase();return o===n||o.startsWith(`${n}/`)}function Rce(){let e=["/wp-admin"],{mountPath:t,adminUrl:n}=Nc();t&&e.push(t);try{let o=new URL(n,window.location.origin).pathname;o&&e.push(o)}catch{}return e}function eG(e){return Rce().some(t=>kce(e,t))}function D2(e){return e&&typeof e=="object"?e:{}}function qm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Sce||!t.startsWith("/")||t.startsWith("//")||Z$.test(t))return null;let n=t.split(/[?#]/,1)[0]??"";if(_ce.test(n))return null;let o;try{o=decodeURIComponent(n)}catch{return null}return J$.test(n)||J$.test(o)||Z$.test(o)||eG(L2(o))?null:t}function Cce(e){let t=new URLSearchParams(e),n=qm(t.get("return"));if(n)return n;let o=t.get("p");if(o)try{let r=new URL(o,"http://localhost");return qm(r.searchParams.get("return"))}catch{return null}return null}function Ece(){return qm(D2(window.history.state)[O2])}function pv(e,t=Tp){return t?{...D2(e),[O2]:t}:e}function Tce(e=Tp){if(e)try{let t=window.history.state;if(D2(t)[O2]===e)return;window.history.replaceState(pv(t,e),"")}catch{}}function tG(e={}){if(ui()){Tp=null;return}let t=qm(e.return_path)??Cce(window.location.search);if(t){Tp=t,Tce(t);return}Tp=Ece()}function hl(){return Tp}function V2(e,t){let n=e??"/",o=qm(t);if(!o)return n;try{let r=new URL(n,window.location.origin),i=new URL(o,r.origin);if(i.origin!==r.origin)return n;let s=L2(Q$(i.pathname));return eG(s)?n:i.href}catch{return n}}function B2(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),Cp(t)):e}var O2,Sce,Z$,_ce,J$,Tp,Ym=p(()=>{"use strict";oa();Ep();O2="spAdminReturnPath",Sce=1024,Z$=/[\\\x00-\x20\x7f]/,_ce=/%(?![0-9a-fA-F]{2})/,J$=/(?:^|\/)\.\.(?:\/|$)/,Tp=null});function Jce(e){return G2.add(e),()=>G2.delete(e)}function Np(){return(0,vG.useSyncExternalStore)(Jce,()=>wl)}function Oc(e){wl&&window.parent.postMessage({type:"spacepress:navigate",action:e},wl.origin)}function q2(e){wl&&window.parent.postMessage({type:"spacepress:editor",active:e},wl.origin)}function SG(e){if(!ui()||window.parent===window)return;let t=n=>{if(n.source!==window.parent||!n.origin||n.origin==="null")return;let o=n.data;if(!(!o||typeof o!="object"||!("type"in o)))if(o.type==="spacepress:shell"&&"compact"in o&&typeof o.compact=="boolean"){wl={origin:n.origin,compact:o.compact};for(let r of G2)r();window.parent.postMessage({type:"spacepress:shell-ready"},n.origin)}else o.type==="spacepress:editor-commands"&&wl?.origin===n.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),wl=void 0}}var vG,wl,G2,xv=p(()=>{"use strict";vG=l(H(),1);oa();G2=new Set});function pde(e){return nT.add(e),()=>nT.delete(e)}function PG(){return(0,TG.useSyncExternalStore)(pde,()=>tT)}function rT(e){tT={...tT,...e};for(let t of nT)t()}function IG(...e){for(let t of e)Op.add(t)}function MG(e,t){if(!Op.has(e)||!Op.has(t))return!1;for(let n of oT)n();return!0}function kv(e){return oT.add(e),()=>{oT.delete(e)}}function AG(e){return Sv=e,()=>{Sv===e&&(Sv=void 0)}}function OG(){vl.clear(),Op.clear(),mi.clear(),Xm.clear(),rT({canvas:!1})}function DG(e,t){Xm.get(e)?.edits!==t&&Xm.delete(e)}function sT(e,t,n,o){let r=window.spReactBlocks?.[t]?.renderHtml;if(!r||!n||typeof n!="object"||Array.isArray(n))return;let i=e.createElement("template");try{i.innerHTML=r({...n},o)}catch{return}for(let s of i.content.querySelectorAll("script"))s.remove();if(i.content.childElementCount||i.content.textContent?.trim())return i.content}function VG(e,t,n,o){let r=t.ownerDocument,i=r.documentElement.cloneNode(!0),s=c=>Array.from(c.querySelectorAll('link[rel="stylesheet"], style')),a=s(i);s(r).forEach(({sheet:c},u)=>{c?.disabled&&a[u].remove()});for(let c of i.querySelectorAll(ude))c.remove();for(let c of fde)for(let u of i.querySelectorAll("."+c))u.classList.remove(c);for(let c of i.querySelectorAll("[data-block]")){let u=o(c.getAttribute("data-block")??""),f=c.querySelector(":scope > .sp-react-island-canvas"),m=c.getAttribute("data-type");if(f&&m&&!f.querySelector("sp-slot, [data-block]")){let b=sT(r,m,u,!1);b&&f.replaceChildren(b)}let g=typeof u?.url=="string"?u.url:void 0,h=g&&c.querySelector(".wp-block-button__link");if(!h)continue;let y=r.createElement("a");for(let{name:b,value:x}of Array.from(h.attributes))y.setAttribute(b,x);y.setAttribute("href",g),y.append(...Array.from(h.childNodes)),h.replaceWith(y)}for(let c of i.querySelectorAll("mark.wp-note"))c.replaceWith(...Array.from(c.childNodes));for(let c of i.querySelectorAll("a[data-sp-href]"))c.setAttribute("href",c.getAttribute("data-sp-href")??"");for(let c of i.querySelectorAll("[data-sp-edit], [data-sp-edit-url], [data-sp-edit-media], [contenteditable]"))for(let u of["aria-label","aria-multiline","aria-haspopup","aria-readonly"])c.removeAttribute(u);for(let c of i.querySelectorAll("*"))for(let{name:u}of Array.from(c.attributes))(u==="contenteditable"||u==="inert"||u==="data-studio-chosen"||u==="data-studio-noted"||u==="draggable"||u==="tabindex"||u==="role"&&c.getAttribute(u)==="textbox"||u.startsWith("data-sp-edit")||u.startsWith("on"))&&c.removeAttribute(u);i.querySelector("body")?.removeAttribute("data-sp-mark-fields");let d=r.createElement("style");d.textContent="[data-sp-wrapper] { pointer-events: auto !important } body.editor-styles-wrapper::after { content: none !important }",i.querySelector("head")?.append(d),Xm.set(e,{html:"<!doctype html>"+i.outerHTML,edits:n})}var TG,as,tT,nT,Op,oT,_v,NG,Sv,iT,mi,vl,Xm,LG,ude,fde,gi=p(()=>{"use strict";TG=l(H(),1),as=(e,t)=>`${e}/${t}`,tT={canvas:!1},nT=new Set;Op=new Set,oT=new Set;_v=()=>Op.size>1,NG=e=>Op.has(e);iT=()=>Sv;mi=new Map,vl=new Map;Xm=new Map,LG=e=>Xm.get(e)?.html;ude="script, style[data-studio], .block-list-appender, .block-editor-block-list__insertion-point, .components-placeholder, .components-spinner, [data-rich-text-placeholder], .collaborators-overlay-full",fde=["is-selected","has-child-selected","is-highlighted","is-hovered","is-focused","is-typing","is-collaborator-selected"]});var $r=xt((vKe,FG)=>{"use strict";FG.exports=window.wp.editor});var zG=xt((SKe,jG)=>{"use strict";jG.exports=window.wp.mediaUtils});var UG=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as wde,viewToQuery as vde}from"@spacepress-admin/admin-toolkit";function Sde(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function Cde({currentSelection:e,postType:t,queryParams:n,onSelect:o,multiple:r,itemListLabel:i=(0,Rv.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:a}){let[d,c]=(0,rr.useState)(e),u=(0,Cv.useRegistry)(),{record:f,hasResolved:m}=(0,Bc.useEntityRecord)("root","postType",t),g=(0,Cv.useSelect)(L=>L(Bc.store).canUser("create",{kind:"postType",name:t}),[t]),[h,y]=(0,rr.useState)();(0,rr.useEffect)(()=>{if(m&&!h){let L=f?.default_view??WG;y({...L,type:"pickerGrid",layout:{}})}},[f?.default_view,m,h]);let b=(0,rr.useMemo)(()=>h?vde(h,t):{},[t,h]),x=(0,rr.useMemo)(()=>({...b,...n}),[b,n]),{isLoading:w,fields:S}=s({postType:t}),{records:v,totalItems:_,totalPages:R,hasResolved:C}=kde("postType",t,x,{enabled:m&&!!h}),N=(0,rr.useMemo)(()=>[{id:"select",label:(0,Rv.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let L={...n,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},I=await u.resolveSelect(Bc.store).getEntityRecords("postType",t,L),A=r?I:I?.[0];A&&o(A)},supportsBulk:!!r}],[r,o,u,d,t,n]),P=(0,rr.useCallback)(L=>{m&&y(L)},[y,m]);return(0,Sl.jsxs)(Sl.Fragment,{children:[g&&f&&"import_handler"in f&&(0,Sl.jsx)($G.DropZone,{onFilesDrop:L=>{let k=L,I=n?.media_type;if(I){let A=Array.isArray(I)?I:I.split(",");k=L.filter(M=>A.some(E=>M.type===E||M.type.startsWith(E.replace("*",""))))}k.length>0&&typeof f.import_handler=="string"&&import(f.import_handler).then(A=>{Sde(A)&&A.default(u,k)}).catch(A=>{console.error("Error loading import handler:",A)})},label:(0,Rv.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,Sl.jsx)(a,{data:v??[],fields:S,view:h??WG,actions:N,defaultLayouts:{pickerGrid:{}},onChangeView:P,isLoading:!m||!C||w,paginationInfo:{totalItems:_??0,totalPages:R??0},selection:d,onChangeSelection:c,getItemId:Rde,itemListLabel:i})]})}var rr,Bc,Rv,$G,Cv,Sl,_de,kde,Rde,WG,Ede,GG,qG=p(()=>{"use strict";rr=l(H(),1),Bc=l(wt(),1),Rv=l(Ie(),1),$G=l(nt(),1),Cv=l(Pe(),1);UG();Sl=l(T(),1);_de=wde(Bc.privateApis),kde=_de.useEntityRecordsWithPermissions,Rde=e=>e.id.toString(),WG={type:"pickerGrid",page:1,search:""};Ede=(0,rr.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(o){return(0,Sl.jsx)(Cde,{...o,usePostFields:e,DataViewsPicker:t})}}}),GG=Ede});var YG=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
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
`)),document.head.appendChild(e)}});function cT({render:e,onSelect:t,allowedTypes:n,multiple:o,value:r}){let[i,s]=(0,Ev.useState)(!1),a=(0,QG.useRegistry)(),d=(0,Ev.useMemo)(()=>r?Array.isArray(r)?r.map(c=>c.toString()):[r.toString()]:[],[r]);return(0,cs.jsxs)(cs.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,cs.jsx)(Lp.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Zm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,cs.jsx)(Lp.FormFileUpload,{accept:n?n.map(c=>`${c}/*`).join(","):"*",onChange:c=>{let u=c.target.files;if(u){let f=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:m})=>m(a,f)).catch(m=>{let g=m instanceof Error&&m.message?m.message:(0,Zm.__)("Failed to load media uploader.","spacepress-admin");a.dispatch(eq.store).createErrorNotice(g,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:c})=>(0,cs.jsx)(Lp.Button,{icon:x5,onClick:c,children:(0,Zm.__)("Upload","spacepress-admin")})}),children:(0,cs.jsx)(XG.Suspense,{fallback:null,children:(0,cs.jsx)(GG,{currentSelection:d,onSelect:c=>{t(Array.isArray(c)?c.map(KG):KG(c)),s(!1)},multiple:o,postType:"attachment",queryParams:{media_type:n},itemListLabel:(0,Zm.__)("Media list","spacepress-admin")})})})]})}var XG,ZG,Lp,Ev,JG,Zm,QG,eq,cs,Tde,KG,Tv=p(()=>{"use strict";XG=l(H(),1),ZG=l(Ta(),1),Lp=l(nt(),1),Ev=l(Ne(),1),JG=l(zG(),1),Zm=l(Ie(),1);$e();QG=l(Pe(),1),eq=l(ho(),1);qG();YG();cs=l(T(),1),Tde=e=>({...(0,JG.transformAttachment)(e),type:e.media_type}),KG=e=>Tde(e);(0,ZG.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>cT,10)});import{useEntityValidity as Pde}from"@spacepress-admin/admin-toolkit";import{useParams as tq}from"@wordpress/route";function Ide(){let e=tq({from:"/collections/$collection/$slug",shouldThrow:!1}),t=tq({from:"/types/$type/new",shouldThrow:!1}),{postId:n,postType:o,creating:r}=(0,Dp.useSelect)(i=>{let s=i(Jm.store),a=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:a,postType:d,creating:!!a&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!n||!o||!r&&(!e?.collection||String(n)!==e.slug)?null:(0,Hc.jsx)(ds.Suspense,{fallback:null,children:(0,Hc.jsx)(Mde,{collection:e?.collection,postType:o,id:String(n),editing:!r},`${o}/${n}`)})}function Nde({collection:e,postType:t,id:n,editing:o,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:a,Loading:d,allowed:c,bootstrap:u,collectionSpec:f,defaults:m,fromNative:g,toNative:h,useLoad:y,object:b,map:x}=r,[w]=(0,ds.useState)(()=>new i),{setIsEntityValid:S}=Pde(),{lockPostSaving:v,unlockPostSaving:_,lockPostAutosaving:R,unlockPostAutosaving:C}=(0,Dp.useDispatch)(Jm.store),N=y(()=>f(e),[e]),{base:P,edited:L,pending:k}=(0,Dp.useSelect)(V=>{let B=V(dT.store);return{base:B.getEntityRecord("postType",t,n),edited:B.getEditedEntityRecord("postType",t,n),pending:B.getEntityRecordEdits("postType",t,n)}},[t,n]),{editEntityRecord:I}=(0,Dp.useDispatch)(dT.store),{record:A,values:M,omit:E}=(0,ds.useMemo)(()=>{let V=P&&L&&{...L,meta:{...x(b(P).meta??{}),...x(b(L).meta??{})}},B=N.kind==="ready"&&V?g(N.value,V):void 0;if(!o&&N.kind==="ready"&&B){let{role:U}=u(),$=m(N.value.columns,z=>c(z.create,U)),q=g(N.value,k??{});for(let[z,W]of Object.entries($))B[z]==null&&!(z in q)&&(B[z]=W)}let D=N.kind==="ready"?[N.value.primaryKey,N.value.title??"",N.value.content??"",N.value.slug??"","status","publishedAt"]:[];return{record:V,values:B,omit:D}},[N,P,L,k,o,c,u,m,g,x,b]),O=a(N.kind==="ready"&&M?{fields:N.value.columns,values:M,objects:w,omit:E,editing:o}:void 0),F=O.valid;return(0,ds.useEffect)(()=>{let V=`spacepress-fields:${e}/${n}`;return S(F),F||(v(V),R(V)),()=>{_(V),C(V),S(!0)}},[F,e,n,S,v,_,R,C]),A?(0,Hc.jsx)(Jm.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:N.kind!=="ready"?(0,Hc.jsx)(d,{state:N}):(0,Hc.jsx)(s,{fields:N.value.columns,editing:o,values:M??{},objects:w,jsonDrafts:O,omit:E,onChange:(V,B)=>{let D=h(N.value,{[V]:B});I("postType",t,n,{...D,...D.meta?{meta:{...x(b(k??{}).meta??{}),...b(D.meta??{})}}:{}})}})}):null}var ds,nq,Jm,Dp,dT,Hc,Mde,oq=p(()=>{"use strict";ds=l(H(),1),nq=l(ZE(),1),Jm=l($r(),1),Dp=l(Pe(),1),dT=l(wt(),1),Hc=l(T(),1);Mde=(0,ds.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(n){let o=n.collection??e.collectionForPostType(n.postType);return e.native(o)?.postType!==n.postType?null:(0,Hc.jsx)(Nde,{...n,collection:o,schemaMod:e})}}});(0,nq.registerPlugin)("spacepress-admin-content-fields",{render:Ide})});import{unlock as Ade}from"@spacepress-admin/admin-toolkit";var rq,iq=p(()=>{"use strict";rq=l(Ta(),1);(0,rq.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let n=Ade(t);return n.isRevisionsMode()?(n.getShownVersion??n.getCurrentRevision)()??null:void 0})});import{unlock as aq}from"@spacepress-admin/admin-toolkit";function pq({postId:e,current:t}){let n=(0,Vp.useSelect)(r=>{let i=r(Pv.store).getEditorSettings();return"disableVisualRevisions"in i&&!!i.disableVisualRevisions},[]),{setCurrentRevisionId:o}=aq((0,Vp.useDispatch)(Pv.store));return(0,xo.jsx)(Mo.DropdownMenu,{icon:QR,label:(0,Tn.__)("Spacefast version history","spacepress-admin"),children:({onClose:r})=>(0,xo.jsx)(Mo.MenuGroup,{label:(0,Tn.sprintf)((0,Tn.__)("Current build %s","spacepress-admin"),t),children:(0,xo.jsx)(mq,{path:Ode(e),infoOf:dq,isDisabled:()=>n,onChoose:({id:i})=>{r(),o(i)}})})})}function uq(){return(0,Vp.useSelect)(t=>{let{getCurrentRevision:n}=aq(t(Pv.store));return n()?.content?.raw?.includes('"_spGone":true')??!1},[])&&(0,xo.jsx)(Mo.Notice,{className:"spacepress-admin-revision-text",status:"warning",isDismissible:!1,children:(0,Tn.__)("Some text of this revision is no longer stored. The page keeps its current text there, also if you restore the revision.","spacepress-admin")})}function fq({id:e,name:t}){let{createInfoNotice:n}=(0,Vp.useDispatch)(cq.store),o=i=>!sq(i).length;function r(i){window.spComponentText.edit(e,Object.fromEntries(sq(i))),n((0,Tn.sprintf)((0,Tn.__)("%1$s now has its text from %2$s. Save to keep it.","spacepress-admin"),t,new Date(i.date).toLocaleString()),{id:"sp-shared-version",type:"snackbar"})}return(0,xo.jsx)(Mo.DropdownMenu,{icon:PR,label:(0,Tn.sprintf)((0,Tn.__)("History of %s","spacepress-admin"),t),toggleProps:{size:"small"},children:({onClose:i})=>(0,xo.jsx)(Mo.MenuGroup,{label:(0,Tn.__)("Bring back text from","spacepress-admin"),children:(0,xo.jsx)(mq,{path:Lde(e),isDisabled:o,infoOf:s=>s.textGone?(0,Tn.__)("Its text is no longer stored","spacepress-admin"):o(s)?(0,Tn.__)("Made for earlier code","spacepress-admin"):s.versionId?dq(s):void 0,onChoose:s=>{i(),r(s)}})})})}function mq({path:e,infoOf:t,isDisabled:n,onChoose:o}){let[r,i]=(0,Qm.useState)(null),[s,a]=(0,Qm.useState)(!1);return(0,Qm.useEffect)(()=>{let d=new AbortController;return(0,lq.default)({path:e,signal:d.signal}).then(c=>{d.signal.aborted||(Array.isArray(c)?i(c):a(!0))}).catch(()=>{d.signal.aborted||a(!0)}),()=>d.abort()},[e]),s?(0,xo.jsx)(Mo.MenuItem,{disabled:!0,children:(0,Tn.__)("Could not load revisions.","spacepress-admin")}):r?r.length?(0,xo.jsx)(xo.Fragment,{children:r.map(d=>(0,xo.jsx)(Mo.MenuItem,{disabled:n(d),info:t(d),onClick:()=>o(d),children:new Date(d.date).toLocaleString()},d.id))}):(0,xo.jsx)(Mo.MenuItem,{disabled:!0,children:(0,Tn.__)("No saved revisions yet.","spacepress-admin")}):(0,xo.jsx)(Mo.Spinner,{})}var Qm,lq,Mo,Vp,Pv,Tn,cq,xo,dq,Ode,Lde,sq,Iv=p(()=>{"use strict";Qm=l(H(),1),lq=l(so(),1),Mo=l(nt(),1),Vp=l(Pe(),1),Pv=l($r(),1),Tn=l(Ie(),1);$e();cq=l(ho(),1),xo=l(T(),1),dq=({versionId:e})=>e?(0,Tn.sprintf)((0,Tn.__)("Build %s","spacepress-admin"),e):(0,Tn.__)("Build unknown","spacepress-admin"),Ode=e=>"/spacepress-admin/v1/page-canvas/"+e+"?history=1",Lde=e=>"/wp/v2/sp-tsx-text/"+e+"/revisions?context=edit&per_page=10",sq=e=>Object.entries(e).filter(([t])=>t.startsWith("c_"))});var ia=p(()=>{"use strict"});var Vde,WKe,_l=p(()=>{"use strict";ia();Vde=new Map([["published","publish"],["scheduled","future"]]),WKe=new Map([...Vde].map(([e,t])=>[t,e]))});var bq,Bde,kl=p(()=>{"use strict";bq=l(T(),1),Bde=l(H(),1)});var xq,Bp,KKe,Fc=p(()=>{"use strict";xq=l(T(),1),Bp=l(H(),1);_l();kl();KKe=(0,Bp.createContext)(null)});function vn(e,t="default",n){return{...Hde[e],size:t,className:["sp-ui-btn",`sp-ui-btn-${e}`,t==="compact"&&"sp-ui-btn-sm",n].filter(Boolean).join(" ")}}var Hde,hi=p(()=>{"use strict";Hde={primary:{variant:"solid",tone:"brand"},secondary:{variant:"solid",tone:"neutral"},ghost:{variant:"minimal",tone:"neutral"},danger:{variant:"minimal",tone:"neutral"}}});var yq,wq,QKe,fT=p(()=>{"use strict";yq=l(T(),1),wq=l(H(),1);hi();QKe=new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"})});var gT,sa,cXe,hT=p(()=>{"use strict";gT=l(T(),1),sa=l(H(),1);hi();_l();ia();Fc();fT();kl();cXe=(0,sa.createContext)(null)});function Av(e,t){return t?t.kind==="text"?ps(e).trim()?[ps(e).trim()]:[]:t.kind==="list"&&Array.isArray(e)?e.flatMap(n=>Av(n,t.item)):t.kind==="object"&&e&&typeof e=="object"?Object.entries(t.fields??{}).flatMap(([n,o])=>Av(e[n],o)):[]:[]}function Ov(e,t,n,o){let r=e.map(s=>({title:s.some(a=>/^(heading|title|headline)\b|\b(heading|title|headline)$/i.test(t[a]?.label??"")),alt:s.every(a=>t[a]?.kind==="media"||/ alt$/i.test(t[a]?.label??"")),text:s.flatMap(a=>Av(n[a],t[a])).join(" ")})).filter(({text:s})=>s),i=r.find(s=>s.title)??r.find(s=>!s.alt)??r[0];return{title:i?.text??`Section ${o+1}`,summary:r.find(s=>s!==i&&!s.alt&&s.text!==i?.text)?.text??"",search:r.map(({text:s})=>s).join(" ").toLowerCase()}}function Wde({path:e,field:t,value:n,...o}){let{onChange:r,createItem:i,activePath:s}=o,a=Array.isArray(n)?n:[],d=t.item??{kind:"text"},c=f=>{let m=a.slice();f(m),r(e,m)},u=(f,m)=>c(g=>g.splice(m,0,...g.splice(f,1)));return(0,Ee.jsxs)("fieldset",{className:"sp-ui-content-list",children:[(0,Ee.jsx)("legend",{children:t.label}),a.map((f,m)=>{let g=`${e}.${m}`,h=`${t.label??"Item"} ${m+1}`,y=s===g||s?.startsWith(g+".");return(0,Ee.jsxs)("div",{className:"sp-ui-content-item","data-active":y||void 0,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-item-head",children:[(0,Ee.jsx)("span",{children:m+1}),(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:Vr,label:`Move ${h} up`,disabled:m===0,onClick:()=>u(m,m-1)}),(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:Ki,label:`Move ${h} down`,disabled:m===a.length-1,onClick:()=>u(m,m+1)}),(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:$s,label:`Duplicate ${h}`,onClick:()=>c(b=>b.splice(m+1,0,structuredClone(f)))}),(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:bc,label:`Remove ${h}`,disabled:a.length<=(t.minItems??0),onClick:()=>c(b=>b.splice(m,1))})]}),(0,Ee.jsx)(xT,{...o,path:g,field:{...d,label:d.label||h},value:f,hideLabel:d.kind!=="object",required:!0})]},m)}),(0,Ee.jsxs)(Qn,{...vn("secondary","compact"),onClick:()=>c(f=>f.push(i(d))),children:[(0,Ee.jsx)(Qn.Icon,{icon:mc})," Add"]})]})}function bT(e){if(!e.trim())return;let t=Number(e);return Number.isFinite(t)?t:void 0}function xT({path:e,field:t,value:n,required:o,hideLabel:r=!1,...i}){let{onChange:s,renderMedia:a,activePath:d}=i,c=t.label||e,u={label:c,onFocus:()=>i.onFocusField?.(e),hideLabelFromVision:r,className:"sp-ui-field","data-active":d===e||void 0};switch(t.kind){case"list":return(0,Ee.jsx)(Wde,{...i,path:e,field:t,value:n});case"object":return(0,Ee.jsx)("div",{className:"sp-ui-content-fields",role:"group","aria-label":c,children:Object.entries(t.fields??{}).map(([f,m])=>(0,Ee.jsx)(xT,{...i,path:`${e}.${f}`,field:{...m,label:m.label||f},value:n?.[f],required:t.required?.includes(f)},f))});case"boolean":return(0,Ee.jsx)(KE,{onFocus:u.onFocus,label:c,checked:!!n,onCheckedChange:f=>s(e,f)});case"choice":{let f=(t.options??[]).map(h=>({label:h,value:h})),m=o?f:[{label:"Not set",value:null},...f],g=ps(n)||(o?t.options?.[0]:null)||null;return(0,Ee.jsx)(Tz,{...u,items:m,value:m.find(h=>h.value===g)??null,onValueChange:h=>s(e,h?.value??void 0)})}case"media":return(0,Ee.jsxs)("div",{className:"sp-ui-content-media",children:[a({value:ps(n),label:c,onSelect:f=>s(e,f)}),(0,Ee.jsx)(Am,{...u,label:`${c} address`,value:ps(n),onValueChange:f=>s(e,f)})]});case"number":return(0,Ee.jsx)(Am,{...u,type:"number",value:ps(n),onValueChange:f=>s(e,bT(f))});case"url":return(0,Ee.jsx)(Am,{...u,type:"text",inputMode:"url",spellCheck:!1,autoCapitalize:"none",value:ps(n),onValueChange:f=>s(e,f)});default:return(0,Ee.jsx)(XE,{...u,rows:1,value:ps(n),onValueChange:f=>s(e,f),onKeyDown:f=>{f.key==="Enter"&&!f.nativeEvent.isComposing&&f.preventDefault()}})}}function $de({keys:e,label:t,values:n,onChange:o,activePath:r,onFocusField:i}){let s=(0,to.useId)();return(0,Ee.jsxs)("div",{className:"sp-ui-content-sentence",children:[(0,Ee.jsx)("span",{id:s,className:"sp-ui-content-label",children:t}),(0,Ee.jsx)(di,{role:"group","aria-labelledby":s,children:(0,Ee.jsx)("span",{className:"sp-ui-content-parts",children:e.map((a,d)=>(0,Ee.jsx)("textarea",{rows:1,onFocus:()=>i?.(a),value:ps(n[a]),"data-active":r===a||void 0,"aria-label":`${t}, part ${d+1} of ${e.length}`,onChange:c=>o(a,c.target.value),onKeyDown:c=>{c.key==="Enter"&&!c.nativeEvent.isComposing&&c.preventDefault()}},a))})})]})}function Gde({keys:e,fields:t,values:n,required:o,...r}){let i=e.filter(a=>t[a]?.kind==="text"&&!/ alt$/i.test(t[a]?.label??"")),s=i.length>1;return(0,Ee.jsxs)("div",{className:"sp-ui-content-line",children:[s&&(0,Ee.jsx)($de,{...r,keys:i,values:n,label:t[i[0]]?.label??"Text"}),e.filter(a=>t[a]&&!(s&&i.includes(a))).map(a=>(0,Ee.jsx)(xT,{...r,path:a,field:t[a],value:n[a],required:o?.includes(a)},a))]})}function qde(e,t){let n=[];for(let o of e){let r=!1;for(let i of o){let s=t[i]?.shared,a=n.at(-1);a&&a.shared?.id===s?.id&&a.shared?.name===s?.name?r?a.lines.at(-1).push(i):a.lines.push([i]):n.push({shared:s,lines:[[i]]}),r=!0}}return n}function Yde({shared:e,actions:t,children:n}){let o=(0,to.useId)(),{where:r,pages:i}=e.all??e;return(0,Ee.jsxs)("section",{className:"sp-ui-content-shared","aria-labelledby":o,children:[(0,Ee.jsxs)("div",{className:"sp-ui-content-shared-head",children:[(0,Ee.jsx)(pt,{icon:bw,size:20}),(0,Ee.jsx)("h3",{id:o,children:e.name}),t,i.length>1?(0,Ee.jsxs)("details",{children:[(0,Ee.jsx)("summary",{children:r}),(0,Ee.jsx)("ul",{children:i.map(s=>(0,Ee.jsx)("li",{children:s},s))})]}):(0,Ee.jsx)("p",{children:r})]}),n]})}function Lv({fields:e,sections:t,required:n,values:o,held:r,active:i,onChange:s,onFocusField:a,onReveal:d,createItem:c,renderMedia:u,renderShared:f}){let m=(0,to.useMemo)(()=>{let E=(t??[]).map(V=>V.map(B=>B.filter(D=>e[D])).filter(B=>B.length)).filter(V=>V.length),O=new Set(E.flat(2)),F=Object.keys(e).filter(V=>!O.has(V)).map(V=>[V]);return F.length?[...E,F]:E},[e,t]),[g,h]=(0,to.useState)(null),[y,b]=(0,to.useState)(""),[x,w]=(0,to.useState)(null),S=(0,to.useRef)(null),v=(0,to.useRef)(null),_=m.length<2,R=_?0:g;(0,to.useEffect)(()=>{i?.path===null&&h(null);let E=i?.path;if(!E)return;let O=m.findIndex(F=>F.flat().includes(Ude(E)));O>=0&&h(O)},[i,m]),(0,to.useEffect)(()=>{let E=i&&S.current?.querySelector("[data-active]");E&&!E.contains(E.ownerDocument.activeElement)&&E.scrollIntoView?.({block:a?"center":"nearest"})},[i,R]),(0,to.useEffect)(()=>{v.current&&(S.current?.querySelector(v.current)?.focus(),v.current=null)},[R]);let C=r?.map(E=>(0,Ee.jsxs)("p",{className:"sp-ui-content-locked",children:["Saved edits to ",E," aren't shown, because its code changed before they were synced. Run spacepress sync to review them."]},E));if(!m.length)return C?.length?(0,Ee.jsx)("div",{className:"sp-ui-content",children:C}):null;let N={onChange:s,onFocusField:a,createItem:c,renderMedia:u,activePath:i?.path??void 0},P=(0,Ee.jsx)("p",{role:"status",className:"sp-ui-content-locked",children:i?.path===null&&"The text you selected is set in the page's code."});function L(E){h(E),d?.(m[E].flat())}if(R===null||!m[R]){let E=y.trim().toLowerCase(),O=m.map((F,V)=>({index:V,shared:F.flat().every(B=>e[B]?.shared)&&F.flat().some(B=>!e[B].shared.alone),...Ov(F,e,o,V)})).filter(F=>F.search.includes(E));return(0,Ee.jsxs)("div",{ref:S,className:"sp-ui-content",children:[C,P,m.length>8&&(0,Ee.jsx)(Mm,{"aria-label":"Search page content",placeholder:"Search",value:y,onValueChange:b}),(0,Ee.jsx)("ul",{className:"sp-ui-content-outline","aria-label":"Page sections",children:O.map(F=>(0,Ee.jsx)("li",{children:(0,Ee.jsxs)("button",{type:"button","data-section":F.index,onClick:()=>{v.current="h2",L(F.index)},children:[(0,Ee.jsx)("span",{children:F.title}),F.shared&&(0,Ee.jsx)("i",{role:"img","aria-label":"Shared content",children:(0,Ee.jsx)(pt,{icon:bw,size:20})}),F.summary&&(0,Ee.jsx)("small",{children:F.summary})]})},F.index))}),!O.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching content."})]})}let k=m[R],I=_&&a&&k.length>8,A=I&&x?k.filter(([E])=>x.keys.has(E)):k;function M(E){let O=E.trim().toLowerCase(),F=k.filter(V=>V.some(B=>[e[B]?.label??B,...Av(o[B],e[B]),ps(o[B])].some(D=>D.toLowerCase().includes(O))));w(E?{term:E,keys:new Set(F.map(([V])=>V))}:null),S.current?.scrollIntoView?.({block:"start"})}return(0,Ee.jsxs)("div",{ref:S,className:"sp-ui-content",children:[C,P,I&&(0,Ee.jsx)("div",{className:"sp-ui-content-search",children:(0,Ee.jsx)(Mm,{"aria-label":"Find a field",placeholder:"Find a field or text",value:x?.term??"",onValueChange:M})}),!A.length&&(0,Ee.jsx)("p",{role:"status",className:"sp-ui-empty",children:"No matching fields."}),!_&&(0,Ee.jsxs)("div",{className:"sp-ui-content-head",children:[(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:fc,label:"All sections",onClick:()=>{v.current=`[data-section="${R}"]`,h(null)}}),(0,Ee.jsx)("h2",{tabIndex:-1,children:Ov(A,e,o,R).title}),(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:Vr,label:"Previous section",disabled:R===0,onClick:()=>L(R-1)}),(0,Ee.jsx)(it,{...vn("ghost","compact"),icon:Ki,label:"Next section",disabled:R===m.length-1,onClick:()=>L(R+1)})]}),(0,Ee.jsx)("div",{className:"sp-ui-content-fields",children:qde(A,e).map(E=>{let O=E.lines.map(F=>(0,Ee.jsx)(Gde,{...N,keys:F,fields:e,values:o,required:n},F[0]));return E.shared?(0,Ee.jsx)(Yde,{shared:E.shared,actions:f?.(E.shared),children:O},E.lines[0][0]):O})},R)]})}var Ee,to,Ude,ps,Sq=p(()=>{"use strict";Ee=l(T(),1);Kt();$e();to=l(H(),1);hi();Ude=e=>e.split(".")[0],ps=e=>typeof e=="string"||typeof e=="number"?String(e):""});var yT,ng,Dv=p(()=>{"use strict";yT=l(T(),1),ng=l(H(),1);hi();_l();ia();fT();hT();Fc();kl()});var wT=p(()=>{"use strict";ia()});var vT,og,FXe,Rq=p(()=>{"use strict";vT=l(T(),1),og=l(H(),1);hi();wT();_l();ia();Fc();kl();FXe=new Intl.DateTimeFormat(void 0,{year:"numeric",month:"short",day:"numeric"})});var ST,rpe,_T=p(()=>{"use strict";ST=l(T(),1),rpe=l(H(),1);_l();ia();Dv();hi();wT();Fc();kl()});var kT,Vv,Cq=p(()=>{"use strict";kT=l(T(),1),Vv=l(H(),1);hi();_l();ia();Dv();_T();Fc();kl()});var Eq,Tq=p(()=>{"use strict";Eq=l(T(),1);hi();kl()});var Pq,Iq=p(()=>{"use strict";Pq=l(T(),1);hi()});var RT=p(()=>{"use strict";ia();_l();Fc();hi();hT();Sq();Dv();Rq();Cq();_T();Tq();Iq()});var tn=xt((PZe,Nq)=>{"use strict";Nq.exports=window.wp.blockEditor});var Bv,ipe,CT,Sn,bi=p(()=>{"use strict";Bv=l(H(),1),ipe={on:!1,available:!1,body:null,data:!1,links:[],report:()=>{},showStudio:()=>{},setField:()=>{},whole:null,setWhole:()=>{},notesRoom:null},CT=(0,Bv.createContext)(ipe),Sn=()=>(0,Bv.useContext)(CT)});function zv(e,t,n){if(!t.url)return t.alt||n.alt;if(aa(t.url)===aa(n.url))return t.alt;let o=Dq.get(aa(t.url));return t.alt&&t.alt===o?n.alt:(Hv(e,t.alt===n.alt?void 0:{url:n.url,alt:t.alt,suggestion:n.alt}),t.alt)}function Vq({at:e,url:t,alt:n,describe:o}){let r=(0,xi.useSyncExternalStore)(s=>(TT.add(s),()=>TT.delete(s)),()=>ET.get(e));if(!r||r.url!==t||r.alt!==n)return null;let{suggestion:i}=r;return(0,ht.jsxs)("div",{className:"studio-ask",role:"group","aria-label":(0,nn.__)("Description of the new picture","spacepress-admin"),children:[(0,ht.jsx)("p",{role:"status",children:n?(0,nn.sprintf)((0,nn.__)("\u201C%s\u201D was written for the picture before this one.","spacepress-admin"),n):(0,nn.__)("The picture before this one had no description, as decoration has none.","spacepress-admin")}),(0,ht.jsxs)("div",{children:[i&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Hv(e),o(i)},children:(0,nn.sprintf)((0,nn.__)("Use \u201C%s\u201D","spacepress-admin"),i)}),n&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>{Hv(e),o("")},children:(0,nn.__)("Clear it","spacepress-admin")}),(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:()=>Hv(e),children:n?(0,nn.__)("Keep it","spacepress-admin"):(0,nn.__)("Leave it empty","spacepress-admin")})]})]})}function Mq(e,t){let n=[];for(let o of e?.images??[]){let r=o.getAttribute("src");if(!r||/^(data|blob):/.test(r)||!URL.canParse(r,t))continue;let i=new URL(r,t);i.origin===window.location.origin&&n.push({url:r.startsWith("/")?r:i.href,alt:o.alt,thumb:i.href})}return n}function ape(e){let[t,n]=(0,xi.useState)(()=>Array.from(document.querySelectorAll(".studio iframe")).flatMap(r=>Mq(r.contentDocument,window.location.origin))),[o]=(0,xi.useState)(e);return(0,xi.useEffect)(()=>{let r=new AbortController;return Promise.all(o.slice(0,spe).map(async i=>{let s=await fetch(i,{signal:r.signal});return s.ok?Mq(new DOMParser().parseFromString(await s.text(),"text/html"),i):[]})).then(i=>n(s=>[...s,...i.flat()]),()=>{}),()=>r.abort()},[o]),t}function Uv({value:e,of:t,choose:n,back:o}){let r=ape(Sn().links),[i,s]=(0,xi.useState)(!1),{createErrorNotice:a}=(0,jv.useDispatch)(Lq.store),{library:d,upload:c}=(0,jv.useSelect)(g=>({library:g(Aq.store).getEntityRecords("postType","attachment",{media_type:"image",per_page:30,orderby:"date",order:"desc"}),upload:g(Oq.store).getSettings().mediaUpload}),[]);(0,xi.useEffect)(()=>{for(let g of d??[])Dq.set(aa(g.source_url),g.alt_text??"")},[d]);let u=(0,xi.useMemo)(()=>{let g=new Map;for(let h of d??[])g.set(aa(h.source_url),{id:h.id,url:h.source_url,alt:h.alt_text??"",thumb:h.media_details?.sizes?.thumbnail?.source_url??h.source_url});return Array.from(new Map([...r.map(h=>[aa(h.url),g.get(aa(h.url))??h]),...g]).values())},[r,d]),f=e&&aa(e);function m(g){!g?.length||!c||(s(!0),c({allowedTypes:["image"],filesList:g,onFileChange:([h])=>{!h?.id||!h.url||h.url.startsWith("blob:")||(s(!1),n({id:h.id,url:h.url,alt:h.alt??""}))},onError:h=>{s(!1),a((typeof h=="string"?h:h.message)||(0,nn.__)("The picture could not be uploaded.","spacepress-admin"),{type:"snackbar"})}}))}return(0,ht.jsxs)("div",{className:"studio-pictures",children:[(0,ht.jsxs)("header",{children:[(0,ht.jsx)("button",{type:"button",className:"studio-tool","aria-label":(0,nn.__)("Back","spacepress-admin"),onClick:o,children:(0,ht.jsx)(Fv.Icon,{icon:Xi,size:18})}),(0,ht.jsx)("h2",{children:(0,nn.__)("Pictures","spacepress-admin")}),c&&(0,ht.jsx)(Fv.FormFileUpload,{className:"studio-action",accept:"image/*",disabled:i,onChange:g=>m(g.currentTarget.files),children:i?(0,nn.__)("Uploading","spacepress-admin"):(0,nn.__)("Upload","spacepress-admin")})]}),t&&(0,ht.jsx)(Vq,{...t,url:e}),(0,ht.jsx)("ul",{children:u.map(({thumb:g,...h})=>(0,ht.jsx)("li",{children:(0,ht.jsx)("button",{type:"button","aria-label":h.alt||h.url.split("/").pop(),"aria-pressed":aa(h.url)===f,onClick:()=>n(h),children:(0,ht.jsx)("img",{src:g,alt:"",loading:"lazy"})})},h.url))}),!u.length&&d!==null&&(0,ht.jsx)("p",{className:"studio-hint",children:(0,nn.__)("No pictures yet. Upload one.","spacepress-admin")})]})}function rg({at:e,url:t,alt:n,replace:o,remove:r,describe:i}){return(0,ht.jsxs)(ht.Fragment,{children:[t&&(0,ht.jsx)("div",{className:"studio-picture",children:(0,ht.jsx)("img",{src:t,alt:""})}),(0,ht.jsxs)("div",{className:"studio-pair",children:[(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:o,children:t?(0,nn.__)("Replace","spacepress-admin"):(0,nn.__)("Choose picture","spacepress-admin")}),t&&r&&(0,ht.jsx)("button",{type:"button",className:"studio-action",onClick:r,children:(0,nn.__)("Remove","spacepress-admin")})]}),e&&i&&(0,ht.jsx)(Vq,{at:e,url:t,alt:n??"",describe:i}),t&&i&&(0,ht.jsxs)("label",{className:"studio-row",children:[(0,ht.jsx)("span",{children:(0,nn.__)("Describe","spacepress-admin")}),(0,ht.jsx)("input",{type:"text",value:n??"",placeholder:(0,nn.__)("What it shows","spacepress-admin"),onChange:s=>i(s.target.value)})]})]})}var xi,Fv,Aq,jv,Oq,nn,Lq,ht,ET,TT,Hv,Dq,aa,spe,PT=p(()=>{"use strict";xi=l(H(),1),Fv=l(nt(),1),Aq=l(wt(),1),jv=l(Pe(),1),Oq=l(tn(),1),nn=l(Ie(),1);$e();Lq=l(ho(),1);bi();ht=l(T(),1),ET=new Map,TT=new Set,Hv=(e,t)=>{t?ET.set(e,t):ET.delete(e);for(let n of TT)n()},Dq=new Map,aa=e=>URL.canParse(e,window.location.origin)?new URL(e,window.location.origin).pathname:e;spe=12});function Hp({label:e,className:t,children:n}){return(0,Ao.jsx)("div",{role:"group","aria-label":e,className:ee("studio-pill",t),children:n})}function la({label:e,value:t,options:n,onChange:o,className:r}){return(0,Ao.jsx)("div",{role:"group","aria-label":e,className:ee("studio-segments",r),children:n.map(i=>(0,Ao.jsx)("button",{type:"button","aria-label":i.label,"aria-pressed":i.value===t,onClick:()=>o(i.value),children:i.content},i.value))})}var Bq,Wv,Ao,Hq,Fq,jq,gt,us=p(()=>{"use strict";Bq=l(H(),1);Me();Wv=l(nt(),1),Ao=l(T(),1),Hq=(0,Ao.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Ao.jsx)("path",{fillRule:"evenodd",d:"M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16h-6.25v2H16v1.5H8V18h3.25v-2H5a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 5 5Zm0 1.5h14v8H5v-8Z"})}),Fq=(0,Ao.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Ao.jsx)("path",{d:"M7 6v12M17 6v12M7 12h10",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),jq=(0,Ao.jsx)("svg",{viewBox:"0 0 24 24",children:(0,Ao.jsx)("path",{d:"M6 8.5V6.5h12v2M12 6.5v11M9.5 17.5h5",fill:"none",stroke:"currentColor",strokeWidth:"1.6"})}),gt=(0,Bq.forwardRef)(function({icon:t,label:n,size:o=18,pressed:r,className:i,children:s,...a},d){return(0,Ao.jsx)(Wv.Tooltip,{text:n,delay:500,children:(0,Ao.jsxs)("button",{ref:d,type:"button",...a,className:ee("studio-tool",i),"aria-label":n,"aria-pressed":r,children:[t&&(0,Ao.jsx)(Wv.Icon,{icon:t,size:o}),s]})})})});function zq({fields:e,values:t,sections:n,inline:o},r){let i=o.alt?.(e,r);if(i)return i;let s=n?.flat().find(u=>u.includes(r))?.filter(u=>e[u]?.kind==="text"&&/ alt$/i.test(e[u].label??""))??[];if(s.length===1)return s[0];let a=r.split(".").slice(0,-1).join("."),d=a?o.field(e,a)?.fields:e,c=Object.entries(d??{}).filter(([u,f])=>f.kind==="text"&&/^(alt|description|describe)$/i.test(u)&&typeof o.get(t,[a,u].filter(Boolean).join("."))!="object");return c.length===1?[a,c[0][0]].filter(Boolean).join("."):null}function Uq({path:e,field:t,value:n,change:o}){let r=t.label||e;if(t.kind==="boolean"||t.kind==="choice"){let s=(0,yo.__)("On","spacepress-admin"),a=(0,yo.__)("Off","spacepress-admin"),d=t.kind==="boolean"?[{value:"true",label:s},{value:"",label:a}]:(t.options??[]).map(f=>({value:f,label:f})),c=t.kind==="boolean"?n?"true":"":String(n||d[0]?.value),u=f=>o(t.kind==="boolean"?!!f:f);return(0,Ge.jsxs)("div",{className:"studio-row",children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:r}),(0,Ge.jsx)("div",{children:d.length<=3?(0,Ge.jsx)(la,{label:r,value:c,onChange:u,options:d.map(f=>({...f,content:f.label}))}):(0,Ge.jsx)("select",{"aria-label":r,value:c,onChange:f=>u(f.target.value),children:d.map(f=>(0,Ge.jsx)("option",{value:f.value,children:f.label},f.value))})})]})}let i=String(n??"");return t.kind==="text"?(0,Ge.jsxs)("label",{className:"studio-row is-tall",children:[(0,Ge.jsx)("span",{children:r}),(0,Ge.jsx)("textarea",{rows:1,value:i,onChange:s=>o(s.target.value),onKeyDown:s=>{s.key==="Enter"&&!s.nativeEvent.isComposing&&s.preventDefault()}})]}):(0,Ge.jsxs)("label",{className:"studio-row",children:[(0,Ge.jsx)("span",{children:r}),(0,Ge.jsx)("input",{type:"text",inputMode:t.kind==="number"?"numeric":"url",value:i,onChange:s=>o(t.kind==="number"?bT(s.target.value):s.target.value)})]})}function lpe({shared:e,children:t}){let{where:n,pages:o}=e.all??e;return(0,Ge.jsxs)("section",{className:"studio-shared","aria-label":e.name,children:[(0,Ge.jsxs)("header",{children:[(0,Ge.jsx)("strong",{children:e.name}),t]}),o.length>1?(0,Ge.jsxs)("details",{children:[(0,Ge.jsx)("summary",{children:n}),(0,Ge.jsx)("ul",{children:o.map(r=>(0,Ge.jsx)("li",{children:r},r))})]}):(0,Ge.jsx)("p",{children:n})]})}function cpe({path:e,props:t}){let n=e.split("."),o=n.findLastIndex(u=>/^\d+$/.test(u));if(o<1)return null;let r=n.slice(0,o).join("."),i=Number(n[o]),{inline:s}=t,a=s.get(t.values,r);if(!Array.isArray(a)||!(i in a))return null;let d=s.field(t.fields,r)?.minItems??0,c=u=>t.onChange(r,u);return(0,Ge.jsxs)("div",{className:"studio-row",children:[(0,Ge.jsx)("span",{"aria-hidden":"true",children:(0,yo.sprintf)((0,yo.__)("Item %1$d of %2$d","spacepress-admin"),i+1,a.length)}),(0,Ge.jsxs)("div",{role:"group","aria-label":(0,yo.__)("List item","spacepress-admin"),className:"studio-segments is-free",children:[(0,Ge.jsx)(gt,{icon:Vr,label:(0,yo.__)("Move item up","spacepress-admin"),disabled:i===0,onClick:()=>c(s.move(a,i,-1))}),(0,Ge.jsx)(gt,{icon:Ki,label:(0,yo.__)("Move item down","spacepress-admin"),disabled:i===a.length-1,onClick:()=>c(s.move(a,i,1))}),(0,Ge.jsx)(gt,{icon:$s,label:(0,yo.__)("Duplicate item","spacepress-admin"),onClick:()=>c(s.add(a,structuredClone(a[i]),i))}),(0,Ge.jsx)(gt,{icon:bc,label:(0,yo.__)("Remove item","spacepress-admin"),disabled:a.length<=d,onClick:()=>c(s.remove(a,i))})]})]})}function Gq(e){let{body:t,inline:n,active:o,fields:r,values:i,onChange:s,...a}=e,{data:d,setField:c,whole:u,setWhole:f}=Sn(),m=(0,$q.useRegistry)(),g=u==="all"?null:o,[h,y]=(0,ca.useState)(null),[b,x]=(0,ca.useState)(!1),w=(0,ca.useRef)(o);(0,ca.useEffect)(()=>{w.current!==o&&(y(null),x(!1),f(null)),w.current=o},[o,f]);let S=g?.path??null,v=S?n.field(r,S):void 0,_=v&&v.kind!=="list"&&v.kind!=="object"?v:void 0,R=_&&u!=="section"?_.label??null:null,C=(e.sections?.length??0)>1?e.sections.findIndex(V=>V.flat().includes(S?.split(".")[0]??"")):-1,N=C<0?void 0:Ov(e.sections[C],r,i,C).title;(0,ca.useEffect)(()=>(c(R===null?null:{label:R,section:N}),()=>c(null)),[c,R,N]),(0,ca.useEffect)(()=>{if(!S||!t)return;let V=CSS.escape(S),B=m.select(Wq.store).getSelectedBlockClientId();if(!B)return;let D=`[data-block="${CSS.escape(B)}"]`,U=()=>{let q=t.querySelectorAll(`${D} :is([data-sp-edit-media="${V}"], [data-sp-edit="${V}"], [data-sp-edit-url="${V}"])`),z=q.length===1?q[0]:null;z&&!z.hasAttribute("data-studio-chosen")&&z.setAttribute("data-studio-chosen","")};U();let $=new MutationObserver(U);return $.observe(t,{childList:!0,subtree:!0}),()=>{$.disconnect();for(let q of t.querySelectorAll("[data-studio-chosen]"))q.removeAttribute("data-studio-chosen")}},[S,t,m]);let P=V=>window.location.search+V,L=V=>String(n.get(i,V)??""),k=h&&zq(e,h.path);if(h)return(0,Ge.jsx)(Uv,{value:L(h.path)||h.value,back:()=>y(null),of:k?{at:P(h.path),alt:L(k),describe:V=>s(k,V)}:void 0,choose:({url:V,alt:B})=>{let D=k&&zv(P(h.path),{url:L(h.path),alt:L(k)},{url:V,alt:B});if(!k||D===L(k))return h.choose(V);let U=h.path.split(".").slice(0,-1).join("."),$=q=>q.split(".").at(-1);if(U)return s(U,{...n.get(i,U),[$(h.path)]:V,[$(k)]:D});m.batch(()=>{s(h.path,V),s(k,D)})}});let I=(V,B,D)=>y({path:D,choose:B,value:V}),A=(0,Ge.jsx)(Lv,{...a,onFocusField:d?a.onFocusField:void 0,onReveal:d?void 0:a.onReveal,active:g,fields:r,values:i,onChange:s,renderMedia:({value:V,label:B,onSelect:D})=>(0,Ge.jsx)(rg,{url:V||void 0,replace:()=>I(V,D,B)})}),M=Object.entries(r).filter(([V,B])=>(B.kind==="choice"||B.kind==="boolean")&&V!==S),E=Object.keys(r).length-(_?1:M.length);if(d||u==="section"&&_||!_&&(g?.path===null||(e.sections?.length??0)>1))return A;let O=S&&_?.kind==="media"?zq(e,S):null,F=S&&_?.kind==="media"?String(n.get(i,S)??""):"";return(0,Ge.jsxs)(Ge.Fragment,{children:[e.held?.length?(0,Ge.jsx)("p",{className:"studio-hint",children:(0,yo.sprintf)((0,yo.__)("Saved edits to %s wait, because its code changed before they were synced.","spacepress-admin"),e.held.join(", "))}):null,S&&_&&(_.kind==="media"?(0,Ge.jsx)(rg,{at:P(S),url:F||void 0,alt:O?String(n.get(i,O)??""):void 0,replace:()=>I(F,V=>s(S,V),S),remove:()=>s(S,""),describe:O?V=>s(O,V):void 0}):(0,Ge.jsx)(Uq,{path:S,field:_,value:n.get(i,S),change:V=>s(S,V)})),S&&(0,Ge.jsx)(cpe,{path:S,props:e}),_?.shared&&!_.shared.alone&&(0,Ge.jsx)(lpe,{shared:_.shared,children:e.renderShared?.(_.shared)}),!_&&M.map(([V,B])=>(0,Ge.jsx)(Uq,{path:V,field:B,value:i[V],change:D=>s(V,D)},V)),E>0&&(0,Ge.jsx)("button",{type:"button",className:"studio-reset","aria-expanded":b,onClick:()=>x(!b),children:b?(0,yo.__)("Hide other fields","spacepress-admin"):(0,yo.__)("All fields of this section","spacepress-admin")}),b&&A]})}var ca,Wq,$q,yo,Ge,qq=p(()=>{"use strict";ca=l(H(),1);RT();Wq=l(tn(),1),$q=l(Pe(),1),yo=l(Ie(),1);$e();bi();PT();us();Ge=l(T(),1)});function upe(e){let{on:t,body:n}=Sn(),o={...e,renderMedia:dpe,renderShared:ppe};return t&&window.spInline?(0,ir.jsx)(Gq,{...o,inline:window.spInline,body:n}):(0,ir.jsx)(Lv,{...o})}var Gv,IT,$v,Yq,Kq,ir,dpe,ppe,Xq=p(()=>{"use strict";RT();Gv=l(tn(),1),IT=l(Ta(),1),$v=l(Ie(),1),Yq=l(Pe(),1),Kq=l($r(),1);Kt();Iv();qq();bi();ir=l(T(),1),dpe=({value:e,onSelect:t})=>(0,ir.jsxs)(ir.Fragment,{children:[e&&(0,ir.jsx)("img",{className:"sp-ui-content-thumb",src:e,alt:""}),(0,ir.jsx)(Gv.MediaUploadCheck,{children:(0,ir.jsx)(Gv.MediaUpload,{allowedTypes:["image"],onSelect:n=>t(n.url),render:({open:n})=>(0,ir.jsx)(Qn,{...vn("secondary","compact"),onClick:n,children:e?(0,$v.__)("Replace image","spacepress-admin"):(0,$v.__)("Choose image","spacepress-admin")})})})]}),ppe=({id:e,name:t})=>e?(0,ir.jsx)(fq,{id:e,name:t},e):null;(0,IT.addFilter)("i18n.gettext_default","spacepress/editor",(e,t)=>t==="Block"&&(0,Yq.select)(Kq.store).getCurrentPostType()==="sp_tsx_page"?(0,$v.__)("Content","spacepress-admin"):e);(0,IT.addFilter)("spacepress.blockFields","spacepress/editor",(e,t)=>(0,ir.jsx)(upe,{...t}))});function Zq(e,t){for(let n of["fill","stroke"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o==="none"?"none":"currentColor")}for(let n of["stroke-width","stroke-linecap","stroke-linejoin"]){let o=e.getAttribute(n);o&&t.setAttribute(n,o)}}function fpe(e,t){let n="http://www.w3.org/2000/svg",o=e.createElementNS(n,"svg");o.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&o.setAttribute(r,i)}o.setAttribute("fill","currentColor"),Zq(t,o);for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(n,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),Zq(r,i),o.append(i)}return o}function qv(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function tY(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let n=t,o=n.localName;if(o==="svg")return fpe(e,n);if(!eY.has(o))return null;let r=e.createElement(o);if(r.className=n.getAttribute("class")??"",o==="img"){let a=qv(n.getAttribute("src"));if(!a&&!n.hasAttribute("data-sp-image-field"))return null;a?r.setAttribute("src",a):r.hidden=!0;for(let d of["alt","width","height"]){let c=n.getAttribute(d);c&&r.setAttribute(d,c)}}let i=o==="a"&&n.getAttribute("href");i&&(r.dataset.spHref=i),o==="h1"&&n.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let s=n.getAttribute("data-sp-image-field");s&&(o==="img"||o==="div"&&n.hasAttribute("hidden"))&&(r.dataset.spImageField=s,o==="div"&&(r.hidden=!0));for(let a of Array.from(n.childNodes)){let d=tY(e,a);d&&r.append(d)}return r}function nY(e){return Array.from(e.attributes).filter(({name:t})=>mpe.test(t))}function Jq(e,t,n=!0){let o=new Set,r=new Map;for(let d of t)for(let{name:c,value:u}of nY(d))c==="class"?d.classList.forEach(f=>o.add(f)):c.startsWith("data-")&&!e.hasAttribute(c)&&r.set(c,u);let i=Array.from(o).filter(d=>!e.classList.contains(d));function s(){for(let d of i)e.classList.contains(d)||e.classList.add(d)}s(),r.forEach((d,c)=>e.setAttribute(c,d)),n&&(e.dataset.spNested="");let a=new MutationObserver(s);return a.observe(e,{attributeFilter:["class"]}),()=>{a.disconnect(),e.classList.remove(...i),r.forEach((d,c)=>e.removeAttribute(c)),delete e.dataset.spNested}}function NT(e,t){let n=[];for(let o=e.parentElement;o&&o!==t;o=o.parentElement)n.unshift(o);return n}function Qq(e,t,n){let o=null,r;function i(){if(o&&e.contains(o))return;let a=e.querySelector(t);a&&(r?.(),o=a,r=n(a))}let s=new MutationObserver(i);return s.observe(e,{childList:!0,subtree:!0}),i(),()=>{s.disconnect(),r?.()}}function MT(e,t,n){let o=e.ownerDocument,r=e.contains(o.activeElement)?o.activeElement:null,i=o.getSelection(),{anchorNode:s,anchorOffset:a=0,focusNode:d,focusOffset:c=0}=i??{};t.moveBefore&&e.isConnected&&t.isConnected?t.moveBefore(e,n):t.insertBefore(e,n),r&&o.hasFocus()&&o.activeElement!==r&&r.focus({preventScroll:!0}),s&&d&&e.contains(s)&&e.contains(d)&&i?.setBaseAndExtent(s,a,d,c)}function gpe(e,t){let{removeChild:n,insertBefore:o}=e;return e.removeChild=function(r){let i=r.parentNode;return i&&i!==this&&t.has(r)?i.removeChild(r):n.call(this,r)},e.insertBefore=function(r,i){return o.call(this,r,i&&t.get(i)||i)},()=>{Reflect.deleteProperty(e,"removeChild"),Reflect.deleteProperty(e,"insertBefore")}}function hpe(e,t,n){let o=e.createElement("template");o.innerHTML=t;let r=o.content.querySelectorAll("[data-sp-page-slot]");if(r.length!==1)return;let i=e.createElement("div");i.dataset.spLayout="",i.style.display="contents";let s=e.createElement("div"),a=new Set;for(let c=r[0].parentElement;c;c=c.parentElement)a.add(c);function d(c,u){for(let f of Array.from(c.childNodes))if(f===r[0])u.append(s);else if(a.has(f)){let m=f,g=e.createElement(eY.has(m.localName)?m.localName:"div");for(let{name:h,value:y}of nY(m))g.setAttribute(h,y);u.append(g),d(m,g)}else if(!n){let m=tY(e,f);m&&u.append(m)}}return d(o.content,i),{root:i,page:s}}function bpe(e,t,n,o){let r=e.ownerDocument,i=hpe(r,t,n);if(!i)return;let{root:s,page:a}=i,d=[a],c=s.querySelectorAll("h1[data-sp-title]"),u=c.length===1?c[0]:null,f=r.createElement("div");f.hidden=!0,u?u.replaceWith(f):a.before(f),d.push(f);let m=NT(f,s),g=NT(a,s),h=[];if(o)for(let v of s.querySelectorAll("[data-sp-image-field]")){let _=v.dataset.spImageField;if(!_||!Object.hasOwn(o.fields,_))continue;let R=r.createElement("span");R.style.display="contents",v.replaceWith(R),h.push({target:R,field:_,kind:o.fields[_],original:{src:v.getAttribute("src"),alt:v.getAttribute("alt")??"",className:v.className}}),d.push(R)}let y=new Set([s]);for(let v of d){y.add(v);for(let _ of NT(v,s))y.add(_)}for(let v of y)if(!d.includes(v))for(let _ of Array.from(v.children))y.has(_)||_.setAttribute("inert",""),_!==a&&_.setAttribute(_.contains(a)?"data-sp-wrapper":"data-sp-part","");e.prepend(s);let b=new Map,x=gpe(e,b);function w(v,_,R){return Qq(e,v,C=>{let N=r.createComment("");C.before(N),b.set(C,N),_===a?MT(C,a,null):MT(C,_.parentNode,_);let P=Jq(C,R.slice(-1));return()=>{P(),b.delete(C),e.contains(C)&&MT(C,e,N),N.remove()}})}let S=[w(".is-root-container",a,g),w(".editor-visual-editor__post-title-wrapper",f,m)];return u&&S.push(Qq(e,".editor-visual-editor__post-title-wrapper > h1",v=>Jq(v,[u],!1))),o&&o.mount(h),()=>{S.forEach(v=>v()),x(),s.remove()}}function wpe(e){let t=[];for(let{sheet:n}of e.querySelectorAll(ype))!n||n.disabled||(n.disabled=!0,t.push(n));return()=>{for(let n of t)n.disabled=!1}}function Yv(e,t,n,o=!1,r){let i=AT(e,n);return i?.render(t,o,r),i?.dispose}function AT(e,t){let n=e.ownerDocument;if(n===document)return;let o=n.defaultView?.frameElement,r=o instanceof HTMLIFrameElement?o.style:void 0,i=r?.backgroundColor;r&&!i&&(r.backgroundColor="Canvas");let s,a=t.length,d;function c(v,_=!1,R){d=()=>{s?.(),s=v?bpe(e,v,_,R):void 0},f()}let u=!1;function f(){a||u||(d?.(),d=void 0)}function m(){a--,f()}function g(v){u=v.type==="compositionstart",u||setTimeout(f)}n.addEventListener("compositionstart",g),n.addEventListener("compositionend",g);let h=n.createElement("style");h.textContent=xpe+`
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
	`,t.length>0&&(h.textContent+=":where(body) { margin: revert-layer; background-color: revert-layer }"),n.head.append(h);let y,b=t.map(v=>{let _=n.createElement("link");return _.rel="stylesheet",_.href=v,_.onload=()=>{y??=wpe(n),m()},_.onerror=m,n.head.append(_),_}),x=t.length>0&&!e.classList.contains("spacepress-app");x&&e.classList.add("spacepress-app");function w(){n.removeEventListener("compositionstart",g),n.removeEventListener("compositionend",g),d=void 0,s?.(),h.remove(),r&&!i&&(r.backgroundColor=""),y?.(),x&&e.classList.remove("spacepress-app");for(let v of b)v.onload=v.onerror=null,v.remove()}function S(v,_){return v===e&&_.length===t.length&&_.every((R,C)=>R===t[C])}return{matches:S,render:c,dispose:w}}function Kv(e,t,n){let o;function r(){let s=e.querySelector(t)?.contentDocument;if(o?.(),o=void 0,!s)return;let a=new MutationObserver(d);function d(){let c=s?.querySelector("body.editor-styles-wrapper");c&&(a.disconnect(),o=n(c))}o=()=>a.disconnect(),a.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),o?.()}}var eY,mpe,xpe,ype,Xv=p(()=>{"use strict";eY=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "));mpe=/^(?:class|dir|lang|data-(?!sp-|wp-|block$|type$|title$)[a-z0-9-]+)$/;xpe=`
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
`,ype=["common","forms","wp-reset-editor-styles","wp-editor-classic-layout-styles"].flatMap(e=>[`#${e}-css`,`#${e}-rtl-css`]).join()});function LT(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function ig(e){return LT(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function vpe(e){return LT(e)?ig({...ig(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function rY({postType:e,postId:t,slot:n,interact:o}){let r=(0,e1.useRegistry)(),{field:i,kind:s,target:a,original:d}=n,{value:c,attachment:u,writable:f,loaded:m}=(0,e1.useSelect)(b=>{let x=b(Zv.store),w=x.getEntityRecord("postType",e,t),S=x.getEntityRecordEdits("postType",e,t)?.meta,v=w&&"meta"in w&&LT(w.meta)?w.meta:void 0,_=S&&Object.hasOwn(S,i)?S[i]:v?.[i],R=s==="media"&&typeof _=="number"&&_>0?x.getEntityRecord("postType","attachment",_):null;return{loaded:!!v,value:_,attachment:R,writable:!!v&&Object.hasOwn(v,i)&&x.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),g=m?s==="media"?vpe(u):ig(c):ig(d),h=qv(g.src),y=h&&(0,Qv.jsx)("img",{className:d.className,src:h,alt:g.alt??"",width:g.width,height:g.height});return!f||o?(0,OT.createPortal)(y,a):(0,Qv.jsx)(cT,{allowedTypes:["image"],render:({open:b})=>(0,OT.createPortal)((0,Qv.jsx)("button",{type:"button","data-sp-image":h?"replace":"add",onClick:b,"aria-label":h?(0,Jv.__)("Replace image","spacepress-admin"):(0,Jv.__)("Add image","spacepress-admin"),children:y||(0,Jv.__)("Add image","spacepress-admin")}),a),onSelect:b=>{let x=Array.isArray(b)?b[0]:b;if(!x||x.media_type!=="image"||!qv(x.url))return;let w=r.select(oY.store),S=r.select(Zv.store);if(!a.isConnected||w.getCurrentPostType()!==e||String(w.getCurrentPostId())!==t||S.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let v=S.getEntityRecordEdits("postType",e,t)?.meta,{width:_,height:R}=ig(x.media_details),C=s==="media"?x.id:{src:x.url,alt:x.alt??"",...typeof _=="number"&&{width:_},...typeof R=="number"&&{height:R}};r.dispatch(Zv.store).editEntityRecord("postType",e,t,{meta:{...v,[i]:C}})}})}var OT,e1,Zv,oY,Jv,Qv,iY=p(()=>{"use strict";OT=l(Ne(),1),e1=l(Pe(),1),Zv=l(wt(),1),oY=l($r(),1),Jv=l(Ie(),1);Tv();Xv();Qv=l(T(),1)});import{speak as aY}from"@wordpress/a11y";function DT(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(n=>e.areInnerBlocksControlled(n))&&e.canMoveBlock(t)}function sg(e,t,n,o){let r=o==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(c=>c&&e.areInnerBlocksControlled(c)))return null;let i=o==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(o==="after");if(!n)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(n===t||e.getBlockParents(t).includes(n)||!DT(e,n))return null;if(e.getBlockRootClientId(n)!==r)return!e.canRemoveBlock(n)||!e.canInsertBlocks([n],r)?null:{root:r,marker:i,index:i};let a=e.getBlockIndex(n),d=i>a?i-1:i;return d===a?null:{root:r,marker:i,index:d}}function Spe({target:e,source:t,position:n,finish:o}){let r=(0,Gr.useSelect)(fs.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:a,selectBlock:d}=(0,Gr.useDispatch)(fs.store),{setIsInserterOpened:c}=(0,Gr.useDispatch)(t1.store),u=(0,Gr.useSelect)(y=>sg(y(fs.store),e,t,n),[e,t,n]);if(!u)return null;function f(){let y=sg(r,e,t,n);y&&(o(),t?(a([t],r.getBlockRootClientId(t),y.root,y.index),d(t),aY((0,Pn.__)("Block moved.","spacepress-admin"))):c({rootClientId:y.root,insertionIndex:y.index}))}let m=()=>void s(u.root,u.marker),g=()=>void i(),h={before:t?(0,Pn.__)("Move before","spacepress-admin"):(0,Pn.__)("Insert before","spacepress-admin"),inside:t?(0,Pn.__)("Move inside","spacepress-admin"):(0,Pn.__)("Insert inside","spacepress-admin"),after:t?(0,Pn.__)("Move after","spacepress-admin"):(0,Pn.__)("Insert after","spacepress-admin")};return(0,Fn.jsx)(yi.MenuItem,{icon:{before:Vr,inside:xC,after:Ki}[n],onFocus:m,onBlur:g,onMouseEnter:m,onMouseLeave:g,onClick:f,children:h[n]})}function sY({id:e,index:t,choose:n}){let{toggleBlockHighlight:o,hideInsertionPoint:r}=(0,Gr.useDispatch)(fs.store),i=(0,Gr.useSelect)(d=>d(fs.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,Fp.useEffect)(()=>()=>{o(e,!1)},[e,o]),!i)return null;function s(){r(),o(e,!0)}let a=()=>void o(e,!1);return(0,Fn.jsxs)(yi.MenuItem,{onClick:()=>n(e),onFocus:s,onBlur:a,onMouseEnter:s,onMouseLeave:a,children:[t===void 0?(0,Pn.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Fn.jsx)(fs.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function lY(){let[e,t]=(0,Fp.useState)(null),[n,o]=(0,Fp.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,Gr.useDispatch)(fs.store),{setIsListViewOpened:s,setIsInserterOpened:a}=(0,Gr.useDispatch)(t1.store),d=(0,Gr.useSelect)(x=>x(t1.store).isInserterOpened(),[]),{target:c,parent:u,children:f,canMove:m,validSource:g}=(0,Gr.useSelect)(x=>{let w=x(fs.store),S=w.getSelectedBlockClientId(),v=R=>w.getBlockEditingMode(R)!=="disabled",_=S&&v(S)?S:null;return{target:_,parent:_&&w.getBlockParents(_,!0).find(v),children:_&&n&&!w.areInnerBlocksControlled(_)?w.getBlockOrder(_):null,canMove:n&&_&&DT(w,_),validSource:!e||DT(w,e)}},[e,n]);(0,Fp.useEffect)(()=>{g?e&&c&&c!==e&&o(!0):t(null)},[e,c,g]);function h(){i(),o(!1)}function y(){t(null),h()}function b(x){h(),r(x)}return(0,Fn.jsx)(yi.DropdownMenu,{label:e?(0,Pn.__)("Place block","spacepress-admin"):(0,Pn.__)("Block placement","spacepress-admin"),text:e?(0,Pn.__)("Place","spacepress-admin"):void 0,icon:Yy,toggleProps:{isPressed:!!e,size:"compact"},open:n,onToggle:x=>{if(!x)return h();d&&a(!1),o(!0)},children:()=>(0,Fn.jsxs)(Fn.Fragment,{children:[c&&c!==e&&(0,Fn.jsxs)(yi.MenuGroup,{children:[["before","inside","after"].map(x=>(0,Fn.jsx)(Spe,{target:c,source:e,position:x,finish:y},x)),!e&&m&&(0,Fn.jsx)(yi.MenuItem,{icon:Yy,info:(0,Pn.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{h(),t(c),aY((0,Pn.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Pn.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Fn.jsx)(yi.MenuItem,{onClick:()=>{y(),r(e)},children:(0,Pn.__)("Cancel move","spacepress-admin")}),(0,Fn.jsxs)(yi.MenuGroup,{label:(0,Pn.__)("Select","spacepress-admin"),children:[u&&(0,Fn.jsx)(sY,{id:u,choose:b}),f?.map((x,w)=>(0,Fn.jsx)(sY,{id:x,index:w,choose:b},x)),(0,Fn.jsx)(yi.MenuItem,{onClick:()=>{h(),s(!0)},children:(0,Pn.__)("Open List View","spacepress-admin")})]})]})})}var Fp,fs,yi,Gr,t1,Pn,Fn,VT=p(()=>{"use strict";Fp=l(H(),1),fs=l(tn(),1),yi=l(nt(),1),Gr=l(Pe(),1),t1=l($r(),1),Pn=l(Ie(),1);$e();Fn=l(T(),1)});var wi=xt((eJe,cY)=>{"use strict";cY.exports=window.wp.blocks});function _pe(e,t){let n=e.getSelection();if(!n?.isCollapsed||!n.anchorNode)return;let o=n.anchorNode,r=(o.nodeType===Node.ELEMENT_NODE?o:o.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(o,n.anchorOffset):i.setStart(o,n.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(a=>i.intersectsNode(a)))return r.closest("[data-block]")?.getAttribute("data-block")}function dY({body:e,deck:t,initial:n,design:o}){let[r,i]=(0,jp.useState)(null),[s,a]=(0,jp.useState)(null),d=(0,zp.useSelect)(n1.store),{selectBlock:c,duplicateBlocks:u,mergeBlocks:f}=(0,zp.useDispatch)(n1.store),{setIsListViewOpened:m}=(0,zp.useDispatch)(BT.store),{order:g,current:h,multiple:y,canDuplicate:b,listOpen:x}=(0,zp.useSelect)(v=>{let _=v(n1.store),R=_.getBlockOrder(),C=_.getSelectedBlockClientId(),P=[C&&_.getBlockHierarchyRootClientId(C),s,R[n??0],R[0]].find(k=>k!=null&&R.includes(k)),L=P&&_.getBlockName(P);return{order:R,current:P,multiple:_.hasMultiSelection(),canDuplicate:L&&_.getBlockEditingMode(P)==="default"&&(0,o1.hasBlockSupport)(L,"multiple",!0)&&_.canInsertBlockType(L,""),listOpen:v(BT.store).isListViewOpened()}},[s,n]),w=(r??t)&&!y;if((0,jp.useLayoutEffect)(()=>{h&&a(h)},[h]),(0,jp.useLayoutEffect)(()=>{if(!w||!h)return;let v=e.ownerDocument,_=v.createElement("style"),R='[data-block="'+CSS.escape(h)+'"]';_.textContent=`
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
			`),v.head.append(_),e.dataset.spFocus=t?"deck":"section";let C=N=>{if(N.defaultPrevented||N.isComposing||N.key!=="Backspace"&&N.key!=="Delete")return;let P=N.key==="Backspace",L=P?-1:1;if(!d.getAdjacentBlockClientId(h,L))return;let k=_pe(v,P);if(!k||k!==h&&d.getBlockRootClientId(k)!==h)return;let I=k!==h&&d.getAdjacentBlockClientId(k,L);if(I&&P)return;N.preventDefault();let A=d.getBlockName(k);I&&A&&d.canRemoveBlock(k)&&d.canRemoveBlock(I)&&(0,o1.getBlockType)(A)?.merge&&f(k,I)};return e.addEventListener("keydown",C,!0),v.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",C,!0),_.remove(),delete e.dataset.spFocus,e.querySelector(".is-root-container > "+R)?.scrollIntoView({block:"center"})}},[e,h,w,t,d,f]),!h||g.length<2&&!w&&!t)return null;let S=g.indexOf(h);return(0,qr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,qr.jsx)(it,{variant:"minimal",tone:"neutral",icon:gC,label:t?(0,ms.__)("Focus slide","spacepress-admin"):(0,ms.__)("Focus section","spacepress-admin"),"aria-pressed":w,disabled:y,onClick:()=>i(!w)}),w&&(0,qr.jsxs)(qr.Fragment,{children:[(0,qr.jsx)(it,{variant:"minimal",tone:"neutral",icon:fc,label:t?(0,ms.__)("Previous slide","spacepress-admin"):(0,ms.__)("Previous section","spacepress-admin"),disabled:S===0,onClick:()=>void c(g[S-1],null)}),(0,qr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,ms.__)("Toggle List View","spacepress-admin"),"aria-pressed":x,onClick:()=>void m(!x),children:(0,qr.jsxs)("span",{"aria-live":"polite",children:[S+1," / ",g.length]})}),(0,qr.jsx)(it,{variant:"minimal",tone:"neutral",icon:Lf,label:t?(0,ms.__)("Next slide","spacepress-admin"):(0,ms.__)("Next section","spacepress-admin"),disabled:S===g.length-1,onClick:()=>void c(g[S+1],null)}),o&&b&&(0,qr.jsx)(it,{variant:"minimal",tone:"neutral",icon:$C,label:t?(0,ms.__)("Duplicate slide","spacepress-admin"):(0,ms.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([h])})]})]})}var jp,n1,o1,zp,BT,ms,qr,pY=p(()=>{"use strict";jp=l(H(),1),n1=l(tn(),1),o1=l(wi(),1),zp=l(Pe(),1),BT=l($r(),1),ms=l(Ie(),1);$e();Kt();qr=l(T(),1)});var ag=xt((rJe,uY)=>{"use strict";uY.exports=window.wp.preferences});function s1(e){return(0,i1.useSelect)(t=>!!t(HT.store).get(Wp,e),[e])}function gY(e,t,n,o){let[r,i]=(0,pa.useState)("design"),[s,a]=(0,pa.useState)(!1);(0,pa.useLayoutEffect)(()=>{i("design"),a(!1)},[t,n,o]);let d=t==="sp_tsx_page",c=d?"content":s?"interact":r;function u(m){m!=="interact"&&i(m),a(m==="interact")}(0,pa.useLayoutEffect)(()=>{if(!e||o)return;e.dataset.spEditorMode=c;let m=d?e.ownerDocument.createElement("style"):null;return m&&(m.textContent=`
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
			`,e.ownerDocument.head.append(m)),()=>{m?.remove(),delete e.dataset.spEditorMode}},[e,o,c,d]),(0,pa.useLayoutEffect)(()=>{if(!e||o)return;let m=e.ownerDocument.createElement("style");return m.textContent=kpe,e.ownerDocument.head.append(m),()=>m.remove()},[e,o]);let f=s1("markFields");return(0,pa.useLayoutEffect)(()=>{e&&!o&&e.toggleAttribute("data-sp-mark-fields",f&&c==="content")},[e,o,f,c]),{mode:c,fixed:d,choose:u,exit:()=>a(!1)}}function hY({mode:e,choose:t}){let n={content:{icon:m5,title:(0,da.__)("Content","spacepress-admin"),info:(0,da.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:el,title:(0,da.__)("Design","spacepress-admin"),info:(0,da.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:tp,title:(0,da.__)("Interact","spacepress-admin"),info:(0,da.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Up.jsx)(Rl.DropdownMenu,{label:(0,da.__)("Editing mode","spacepress-admin"),text:n[e].title,icon:tr,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:o})=>(0,Up.jsx)(Rl.MenuGroup,{children:["content","design","interact"].map(r=>(0,Up.jsx)(Rl.MenuItem,{role:"menuitemradio","aria-label":n[r].title,isSelected:r===e,icon:n[r].icon,info:n[r].info,onClick:()=>{o(),t(r)},children:n[r].title},r))})})}function bY({body:e,exit:t}){return(0,pa.useLayoutEffect)(()=>{let n=e?.ownerDocument,o=n?.createElement("style");n&&o&&(o.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,n.head.append(o));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let a=s.target;(s.type==="submit"||a?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),n?.addEventListener("keydown",r),n?.addEventListener("click",i,!0),n?.addEventListener("auxclick",i,!0),n?.addEventListener("submit",i,!0),()=>{o?.remove(),document.removeEventListener("keydown",r),n?.removeEventListener("keydown",r),n?.removeEventListener("click",i,!0),n?.removeEventListener("auxclick",i,!0),n?.removeEventListener("submit",i,!0)}},[e,t]),(0,Up.jsx)("div",{className:"spacepress-interact-exit",children:(0,Up.jsx)(Rl.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,da.__)("Back to editing","spacepress-admin")})})}var pa,Rl,da,i1,HT,Up,Wp,jc,fY,mY,r1,kpe,FT=p(()=>{"use strict";pa=l(H(),1),Rl=l(nt(),1),da=l(Ie(),1);$e();i1=l(Pe(),1),HT=l(ag(),1),Up=l(T(),1),Wp="spacepress-admin";(0,i1.dispatch)(HT.store).setDefaults(Wp,{markFields:!0,pageStyles:!0});jc=".is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas)",fY="[data-sp-edit-url]:not(:has([data-sp-edit], [data-sp-edit-media]))",mY="[data-sp-shared][data-sp-shared]",r1=":not(:focus-visible, :hover, [data-sp-revealed])",kpe=`
	${jc} [data-sp-edit] { cursor: text }
	${jc} :is([data-sp-edit], [data-sp-edit-media], ${fY}):is(:focus-visible, :hover) {
		outline: 2px solid AccentColor;
		outline-offset: 3px;
		border-radius: 3px;
	}
	/* An outline takes no room, so marked text stays where visitors see it. The gray marks gradient text, whose own color is transparent. */
	body[data-sp-mark-fields] ${jc} :is([data-sp-edit], [data-sp-edit-media])${r1},
	body[data-sp-mark-fields] ${jc} ${fY}${r1} {
		outline: 1px dashed color-mix(in srgb, currentColor 35%, rgb(128 128 128 / 0.8));
		outline-offset: 3px;
	}
	/* The pieces of one sentence sit side by side, where wider marks would cross. */
	body[data-sp-mark-fields] ${jc} :is(sp-text, span, a, b, strong, em, i, code)[data-sp-edit]${r1} {
		outline-offset: 0;
	}
	/* A text that other pages show too has the color Gutenberg gives synced patterns. */
	${jc} ${mY}:is(:focus-visible, :hover) {
		outline-color: var(--wp-block-synced-color);
	}
	body[data-sp-mark-fields] ${jc} ${mY}${r1} {
		outline-color: color-mix(in srgb, var(--wp-block-synced-color) 75%, currentColor);
	}
	.is-root-container [data-sp-revealed] {
		outline: 2px solid AccentColor;
		outline-offset: 4px;
		border-radius: 3px;
	}
`});function jT(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function vY(e,t){return t.isValid&&jT(e,t.clientId)&&(0,Oo.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(n=>vY(e,n))}function xY(e,t){let{rootClientId:n=""}=e.getBlockInsertionPoint();if(n&&![n,...e.getBlockParents(n)].every(i=>jT(e,i)))return{};let o=new Set(t.filter(i=>(0,Oo.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,n)&&((0,Oo.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&o.has(s.name)&&vY(e,s)&&e.getBlockParents(i).every(a=>jT(e,a))&&(r[s.name]=s,o.delete(s.name))}for(let i of o)r[i]=null;return r}function yY(e,t){if(t)return t;let n=window.spContentBlocks?.[e],o=n&&window.spInline?.empty({...n,kind:"object"});return(0,Oo.createBlock)(e,o)}function SY(e){let[t,n]=(0,zc.useState)(!1),[o]=(0,zc.useState)(()=>Object.keys(window.spContentBlocks??{}));return o.length?(0,_n.jsxs)(_n.Fragment,{children:[(0,_n.jsx)(it,{variant:"minimal",tone:"neutral",icon:Qd,label:(0,ua.__)("Component library","spacepress-admin"),onClick:()=>n(!0)}),t&&(0,_n.jsx)(Rpe,{names:o,...e,close:()=>n(!1)})]}):null}function Rpe({names:e,layout:t,styles:n,close:o}){let[r,i]=(0,zc.useState)(""),[s,a]=(0,zc.useState)(),d=(0,lg.useSelect)($p.store),{insertBlocks:c}=(0,lg.useDispatch)($p.store),u=(0,lg.useSelect)(b=>xY(b($p.store),e),[e]),f=Object.entries(u).flatMap(([b,x])=>{let w=(0,Oo.getBlockType)(b);if(!w)return[];let S=x&&(Oo.getBlockLabel??Oo.__experimentalGetBlockLabel)(w,x.attributes,"list-view"),v=w.title;return[v,S].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:b,title:v,label:S,block:x}]:[]}),m=f.find(b=>b.name===s)??f[0],g=(0,zc.useMemo)(()=>m&&yY(m.name,m.block),[m?.name,m?.block]),h=(0,wY.useRefEffect)(b=>Kv(b,".block-editor-block-preview__content iframe",x=>Yv(x,t,n,!0)),[t,n]);function y(){let b=xY(d,e);if(!m||!Object.hasOwn(b,m.name))return;let{index:x,rootClientId:w}=d.getBlockInsertionPoint(),S=yY(m.name,b[m.name]);o(),c([(0,Oo.cloneSanitizedBlock)(S)],x,w,!0,null)}return(0,_n.jsx)(Gp.Modal,{title:(0,ua.__)("Component library","spacepress-admin"),size:"large",onRequestClose:o,focusOnMount:"firstInputElement",children:(0,_n.jsxs)("div",{className:"spacepress-components",children:[(0,_n.jsxs)("div",{className:"spacepress-components__browse",children:[(0,_n.jsx)(Gp.SearchControl,{label:(0,ua.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,_n.jsx)("div",{className:"spacepress-components__list",children:f.map(({name:b,title:x,label:w})=>(0,_n.jsxs)("button",{type:"button","aria-pressed":m.name===b,onClick:()=>a(b),children:[x,w&&w!==x&&(0,_n.jsx)("span",{children:w})]},b))})]}),g?(0,_n.jsxs)("div",{className:"spacepress-components__detail",children:[(0,_n.jsx)("div",{ref:h,className:"spacepress-components__preview","aria-hidden":"true",children:(0,_n.jsx)($p.BlockPreview,{blocks:g},m.name)}),(0,_n.jsx)(Gp.Button,{variant:"primary",onClick:y,children:(0,ua.sprintf)((0,ua.__)("Insert %s","spacepress-admin"),m.title)})]}):(0,_n.jsx)("p",{role:"status",children:r?(0,ua.__)("No matching components.","spacepress-admin"):(0,ua.__)("No components can be inserted here.","spacepress-admin")})]})})}var zc,$p,Oo,wY,Gp,lg,ua,_n,_Y=p(()=>{"use strict";zc=l(H(),1),$p=l(tn(),1),Oo=l(wi(),1),wY=l(er(),1);Xv();Gp=l(nt(),1),lg=l(Pe(),1),ua=l(Ie(),1);$e();Kt();_n=l(T(),1)});import{errorMessage as Cpe}from"@spacepress-admin/admin-toolkit";function RY({postId:e,postType:t}){let[n,o]=(0,Uc.useState)(!1);return t!=="page"?null:(0,In.jsxs)(In.Fragment,{children:[(0,In.jsx)(it,{variant:"minimal",tone:"neutral",icon:$s,label:(0,Yr.__)("Create page from this","spacepress-admin"),onClick:()=>o(!0)}),n&&(0,In.jsx)(Epe,{postId:e,close:()=>o(!1)},e)]})}function Epe({postId:e,close:t}){let[n,o]=(0,Uc.useState)(""),[r,i]=(0,Uc.useState)(""),[s,a]=(0,Uc.useState)(!1),[d,c]=(0,Uc.useState)(""),[u,f]=(0,Uc.useState)("");async function m(){if(!(s||!n.trim())){a(!0),c("");try{let g=await(0,kY.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:n.trim(),slug:r.trim()}});f(g.edit)}catch(g){c(Cpe(g,(0,Yr.__)("Unable to create the draft. Try again.","spacepress-admin")))}finally{a(!1)}}}return(0,In.jsx)(gs.Modal,{title:u?(0,Yr.__)("Draft created","spacepress-admin"):(0,Yr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,In.jsxs)(In.Fragment,{children:[(0,In.jsx)("p",{children:(0,Yr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,In.jsx)(gs.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,Yr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,In.jsxs)("form",{onSubmit:g=>{g.preventDefault(),m()},children:[(0,In.jsx)("p",{children:(0,Yr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,In.jsx)(gs.Notice,{status:"error",isDismissible:!1,children:d}),(0,In.jsx)(gs.TextControl,{label:(0,Yr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:n,onChange:o}),(0,In.jsx)(gs.TextControl,{label:(0,Yr.__)("Slug","spacepress-admin"),disabled:s,help:(0,Yr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,In.jsx)(gs.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!n.trim(),children:(0,Yr.__)("Create draft","spacepress-admin")})]})})}var Uc,kY,gs,Yr,In,CY=p(()=>{"use strict";Uc=l(H(),1),kY=l(so(),1),gs=l(nt(),1);$e();Yr=l(Ie(),1);Kt();In=l(T(),1)});import{SiteIconBackButton as Tpe}from"@spacepress-admin/admin-toolkit";function UT(){if(ui()&&window.parent!==window){window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);return}try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(hl()??"/")}function TY({postType:e}){let t=Np();return(0,EY.useSelect)(o=>!!o(Oe).getDashboardContext().inplace,[])?(0,a1.jsx)(gt,{icon:Xi,label:(0,zT.__)("Back to page","spacepress-admin"),onClick:UT}):t?t.compact?(0,a1.jsx)(gt,{icon:Xi,label:(0,zT.__)("Go back","spacepress-admin"),onClick:()=>Oc("admin")}):null:(0,a1.jsx)(Tpe,{to:e==="sp_tsx_page"?"/":"/types/"+e,canRestore:()=>!_v()})}var EY,zT,a1,WT=p(()=>{"use strict";EY=l(Pe(),1),zT=l(Ie(),1);$e();oa();xv();Ym();eo();gi();us();a1=l(T(),1)});import{unlock as AY}from"@spacepress-admin/admin-toolkit";function DY(e,t,n,o){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let c of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(c)||c.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;a(),n?.(d),d.scrollIntoView({block:"center"})}}function s(){a(),o?.()}function a(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),a}function IY(e,t){return DY(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function VY(e,t,n){let o=(0,hs.useSelect)(O=>O(Oe).getDashboardContext().inplace,[]),r=!n&&o?.postType===e&&o.postId===t?o:null,[i,s]=(0,Nn.useState)(null),[a,d]=(0,Nn.useState)(null),c=s1("pageStyles"),[u,f]=(0,Nn.useState)(null),m=!n&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:g,slug:h}=(0,hs.useSelect)(O=>{let F=m&&O(OY.store).getEntityRecord("postType",e,t);return{status:F&&"status"in F?F.status:void 0,slug:F&&"slug"in F?F.slug:void 0}},[m,e,t]),y=m&&u?.postId===t&&u.postType===e?u:null,b=(0,Nn.useMemo)(()=>y?.styles.length?y.styles:r?.styles??Npe,[y,r]);(0,Nn.useEffect)(()=>{if(!m)return;let O=new AbortController;return(0,NY.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:O.signal}).then(F=>{O.signal.aborted||f(F)}).catch(()=>{O.signal.aborted||f({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>O.abort()},[t,e,m,g,h]);let x=(0,Nn.useRef)(null),w=(0,hs.useSelect)(O=>{if(r?.block==null||x.current===r)return null;let F=O(vi.store);return F.getCurrentPostType()!==e||String(F.getCurrentPostId())!==t?null:O(l1.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:S}=(0,hs.useDispatch)(l1.store),v=(0,hs.useSelect)(O=>{let F=O(l1.store);return!n&&e==="sp_tsx_page"&&!F.hasSelectedBlock()?F.getBlockOrder()[0]??null:null},[n,e]),{enableComplementaryArea:_}=(0,hs.useDispatch)(Ppe),{on:R}=Sn(),C=(0,Nn.useRef)(null);(0,Nn.useEffect)(()=>{!v||C.current===t||(C.current=t,S(v,null),!R&&window.matchMedia("(min-width: 782px)").matches&&_("core","edit-post/block"))},[v,t,S,_,R]);let[N,P]=(0,Nn.useState)([]),L=(0,Nn.useRef)(void 0);(0,Nn.useLayoutEffect)(()=>{if(P([]),!i||!c||!y&&!r){L.current?.dispose(),L.current=void 0;return}L.current?.matches(i,b)||(L.current?.dispose(),L.current=AT(i,b)),L.current?.render(y?.layout,!1,y?.imageFields?{fields:y.imageFields,mount:P}:void 0)},[i,r,y,c,b]);let k=(0,Nn.useRef)(null),I=(0,Nn.useRef)(null),A=(0,qp.useRefEffect)(O=>()=>{L.current?.dispose(),L.current=void 0;let V=Array.from(O.querySelectorAll(".is-root-container > [data-block]")).findIndex(B=>B.matches(".is-selected, .has-child-selected"));I.current=V<0?null:V},[]),M=(0,qp.useRefEffect)(O=>{if(!(!y&&!r))return Kv(O,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',F=>{let V=c?Yv(F,y?.layout,b):void 0,B=I.current??r?.block??null;k.current=B;let D=B===null?void 0:IY(F,B);return()=>{D?.(),V?.()}})},[c,r,y,b]),E=(0,qp.useRefEffect)(O=>{let F=k.current;if(F!=null)return k.current=null,IY(O,F);if(r?.block==null||x.current===r)return;let V=()=>{x.current=r};return DY(O,()=>y&&w?O.querySelector('[data-block="'+w+'"]'):null,B=>{B.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),V(),w&&S(w,null)},V)},[r,y,w,S]);return{page:r,site:y,pageStyles:b,images:N,body:i,setBody:s,deck:a===r,styleRef:A,focusRef:E,revisionsRef:M}}function BY({page:e,site:t,pageStyles:n,body:o,deck:r,canvas:i,children:s}){let a=Sn(),d=(0,qp.useViewportMatch)("medium"),c=(0,hs.useSelect)(g=>AY(g(vi.store)).isRevisionsMode(),[]),u=s1("pageStyles"),{toggle:f}=(0,hs.useDispatch)(LY.store),m=!!t?.layout||n.length>0;return(0,Gt.jsxs)("nav",{className:"spacepress-page-navigation","data-fixed":i.fixed||void 0,"data-sp-page-exit":e?"":void 0,"aria-label":(0,Cl.__)("Page editing","spacepress-admin"),children:[e?(0,Gt.jsx)(it,{variant:"minimal",tone:"neutral",icon:Xi,label:(0,Cl.__)("Back to page","spacepress-admin"),onClick:UT}):s,a.available&&!c&&(d?(0,Gt.jsx)(MY.Button,{size:"compact",onClick:a.showStudio,children:(0,Cl.__)("Back to Space Canvas","spacepress-admin")}):(0,Gt.jsx)(it,{variant:"minimal",tone:"neutral",icon:Us,label:(0,Cl.__)("Back to Space Canvas","spacepress-admin"),onClick:a.showStudio})),o&&!i.fixed&&(0,Gt.jsx)(hY,{...i}),!d&&!c&&(0,Gt.jsxs)(Gt.Fragment,{children:[(0,Gt.jsx)(vi.EditorHistoryUndo,{size:"compact"}),(0,Gt.jsx)(vi.EditorHistoryRedo,{size:"compact"})]}),(0,Gt.jsxs)(Ipe,{children:[i.mode==="content"&&(0,Gt.jsx)(PY,{scope:Wp,name:"markFields",label:(0,Cl.__)("Mark editable text","spacepress-admin")}),m&&(0,Gt.jsx)(PY,{scope:Wp,name:"pageStyles",label:(0,Cl.__)("Use page styles","spacepress-admin")})]}),c&&m&&(0,Gt.jsx)(it,{variant:"minimal",tone:"neutral",icon:ap,label:(0,Cl.__)("Use page styles","spacepress-admin"),"aria-pressed":u,onClick:()=>void f(Wp,"pageStyles")}),e&&o&&!i.fixed&&(0,Gt.jsx)(dY,{body:o,deck:r,initial:e.block,design:i.mode==="design"},`focus-${e.postId}`),i.mode==="design"&&(0,Gt.jsxs)(Gt.Fragment,{children:[o&&(0,Gt.jsx)(SY,{layout:t?.layout,styles:n}),(0,Gt.jsx)(lY,{})]}),t?.canCopyPage&&(0,Gt.jsx)(RY,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,Gt.jsx)(pq,{postId:t.postId,current:t.versionId},`versions-${t.postId}`),(e?.history||i.fixed)&&(0,Gt.jsx)(vi.PostLastRevision,{})]})}var Nn,NY,MY,vi,l1,hs,OY,qp,Cl,LY,Gt,Ppe,PY,Ipe,Npe,HY=p(()=>{"use strict";Nn=l(H(),1),NY=l(so(),1);Xv();VT();pY();FT();_Y();Iv();CY();WT();bi();MY=l(nt(),1);Kt();$e();vi=l($r(),1),l1=l(tn(),1),hs=l(Pe(),1),OY=l(wt(),1),qp=l(er(),1),Cl=l(Ie(),1),LY=l(ag(),1);eo();Gt=l(T(),1),{interfaceStore:Ppe,MoreMenuPreferenceItem:PY,ViewMoreMenuGroup:Ipe}=AY(vi.privateApis);Npe=[]});var jY=xt((BJe,FY)=>{"use strict";FY.exports=function e(t,n){if(t===n)return!0;if(t&&n&&typeof t=="object"&&typeof n=="object"){if(t.constructor!==n.constructor)return!1;var o,r,i;if(Array.isArray(t)){if(o=t.length,o!=n.length)return!1;for(r=o;r--!==0;)if(!e(t[r],n[r]))return!1;return!0}if(t.constructor===RegExp)return t.source===n.source&&t.flags===n.flags;if(t.valueOf!==Object.prototype.valueOf)return t.valueOf()===n.valueOf();if(t.toString!==Object.prototype.toString)return t.toString()===n.toString();if(i=Object.keys(t),o=i.length,o!==Object.keys(n).length)return!1;for(r=o;r--!==0;)if(!Object.prototype.hasOwnProperty.call(n,i[r]))return!1;for(r=o;r--!==0;){var s=i[r];if(!e(t[s],n[s]))return!1}return!0}return t!==t&&n!==n}});function Wc(e,t){let n=t&&typeof t=="object"&&t.id!==void 0?fa.get(jn(e,t.id)):void 0,o={...t};if(e==="sp_tsx_page"&&Array.isArray(t?.tsxShared)&&(o.tsxShared=t.tsxShared.map(i=>Wc("sp_tsx_text",i))),!n?.params)return o;let{_rev:r}=n.params;n.document&&t.meta&&typeof t.meta=="object"&&c1 in t.meta&&(o.meta={...t.meta,[c1]:n.document});for(let[i,s]of Object.entries(n.params))if(WY.includes(i)&&e!=="sp_tsx_text"){if(!(i in t))continue;let a=i==="content"?$c(String(s),r):s;o[i]={...t[i],raw:a,rendered:a}}else(i.startsWith("c_")||i==="_rev"&&"_rev"in t)&&(o[i]=s);return o}function Ape(e,t,n,o){let r=Object.fromEntries(Object.entries(t.params??{}).filter(([i])=>!(i in n)));"_rev"in o&&(r._rev=o._rev),Object.keys(r).some(i=>WY.includes(i)||i.startsWith("c_"))?fa.set(jn(e,t.id),{...t,params:r,base:typeof o.sp_base=="string"?o.sp_base:t.base}):fa.delete(jn(e,t.id))}function f1(e,t){fa.clear();let n=e.select(Yp.store);for(let o of t){if(!o.params||o.stale)continue;let r=sr(o);fa.set(jn(r,o.id),o);let i=n.hasEntityRecord("postType",r,o.id)&&n.getEntityRecord("postType",r,o.id);i&&e.dispatch(Yp.store).receiveEntityRecords("postType",r,[Wc(r,i)])}}function dg(e){let t=cg();if(fa.clear(),!e)return;let n=e.select(Yp.store);for(let o of t){let r=sr(o);n.hasEntityRecord("postType",r,o.id)&&(0,d1.default)({path:`/wp/v2/${o.rest}/${o.id}?context=edit`}).then(i=>e.dispatch(Yp.store).receiveEntityRecords("postType",r,[i],void 0,!0),()=>e.dispatch(Yp.store).invalidateResolution("getEntityRecord",["postType",r,o.id]))}}var d1,p1,Yp,Kp,u1,Mpe,UY,c1,WY,fa,jn,cg,sr,$c,zY,$T,$Y,m1=p(()=>{"use strict";d1=l(so(),1),p1=l(wi(),1),Yp=l(wt(),1),Kp={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},u1=Object.fromEntries(Object.entries(Kp).map(([e,t])=>[t,e])),Mpe=/^\/?wp\/v2\/(pages|sp-tsx-pages|sp-tsx-text)(?:\/(\d+))?(?=\?|$)/,UY=/"_rev":"(?:[^"\\]|\\.)*"/,c1="_crdt_document",WY=["title","content","excerpt"],fa=new Map,jn=(e,t)=>e+"/"+t,cg=()=>Array.from(fa.values()),sr=e=>u1[e.rest],$c=(e,t)=>typeof t=="string"?e.replace(UY,()=>'"_rev":'+JSON.stringify(t)):e;zY=e=>(0,p1.serialize)((0,p1.parse)(e.replace(UY,'"_rev":""'))),$T=(e,t)=>typeof e=="string"&&typeof t=="string"&&(e===t||zY(e)===zY(t));d1.default.use((e,t)=>{let n=fa.size&&!e.bare?Mpe.exec(e.path??""):null;if(!n)return t(e);let o=u1[n[1]],r=(e.method??"GET").toUpperCase();if(r==="GET")return t(e).then(async a=>{if(!(a instanceof Response))return Array.isArray(a)?a.map(u=>Wc(o,u)):Wc(o,a);let d=await a.clone().json(),c=Array.isArray(d)?d.map(u=>Wc(o,u)):Wc(o,d);return new Response(JSON.stringify(c),{status:a.status,headers:a.headers})});let i=e.data??{},s=n[2]?fa.get(jn(o,n[2])):void 0;if(!s||i.sp_review||!["POST","PUT","PATCH"].includes(r))return t(e);if($T(i.content,s.params?.content)){let{content:a,...d}=i;i=d,e={...e,data:i}}return t(e).then(a=>!a||typeof a!="object"||a instanceof Response?a:(Ape(o,s,i,a),Wc(o,a)))});$Y=({rest:e,id:t})=>(0,d1.default)({path:`/wp/v2/${e}/${t}?context=edit`,bare:!0})});function Lpe(e,t){let n=qY.get(e);if(n?.content===t)return n.text;let o=XY((0,pg.__unstableSerializeAndClean)((0,pg.parse)(t)));return qY.set(e,{content:t,text:o}),o}function Gc(e,t,n,o,r){let i=e.select(g1.store).getEditedEntityRecord("postType",t,n);return r&&i&&i.blocks?(0,pg.__unstableSerializeAndClean)(i.blocks):typeof o=="function"?o(i):o}function h1(e,t,n){let o=e.select(g1.store),r=o.getEntityRecord("postType",t,n),i=o.getEntityRecordNonTransientEdits("postType",t,n);if(!r||!Object.keys(i).length||o.isSavingEntityRecord("postType",t,n))return;let s=`${t}/${n}`,{blocks:a}=o.getEditedEntityRecord("postType",t,n),d=[r,a,...Object.values(i)],c=YY.get(s);if(c&&c.length===d.length&&c.every((f,m)=>f===d[m]))return;YY.set(s,d);let u=Object.entries(i).filter(([f,m])=>{let g=Ope(r[f]);if(f!=="content")return(0,KY.default)(GY(g),GY(m));let h=Gc(e,t,n,m,!0);return typeof g=="string"&&typeof h=="string"&&XY(h)===Lpe(s,g)});u.length&&e.dispatch(g1.store).receiveEntityRecords("postType",t,[r],void 0,!1,Object.fromEntries(u))}var pg,g1,KY,Ope,GY,XY,qY,YY,ug=p(()=>{"use strict";pg=l(wi(),1),g1=l(wt(),1),KY=l(jY(),1);m1();Ope=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,GY=e=>{if(!e||typeof e!="object")return e;let{[c1]:t,...n}=e;return n},XY=e=>$c(e.replace(/,?"metadata":\{"noteId":\[[\d,]*\]\}/g,""),""),qY=new Map;YY=new Map});import{useNavigate as Dpe}from"@wordpress/route";import{errorMessage as Vpe}from"@spacepress-admin/admin-toolkit";function eK({close:e}){let t=(0,qc.useRegistry)(),n=Dpe(),{createSuccessNotice:o}=(0,qc.useDispatch)(QY.store),{clearEntityRecordEdits:r}=(0,qc.useDispatch)(y1.store),i=(0,qc.useSelect)(y=>y(y1.store).__experimentalGetDirtyEntityRecords(),[]),s=i.flatMap(({kind:y,name:b,key:x,title:w})=>y==="postType"&&x!==void 0&&Object.hasOwn(ZY,b)?[{name:b,key:x,title:w||(0,ar.__)("(no title)","spacepress-admin")}]:[]),a=i.length-s.length,[d,c]=(0,b1.useState)(""),[u,f]=(0,b1.useState)(!1),[m,g]=(0,b1.useState)("");async function h(){if(!(u||!s.length)){f(!0),g("");try{let y=t.select(y1.store),{id:b}=await(0,x1.default)({path:JY,method:"POST",data:{title:d.trim()}});for(let{name:x,key:w}of s){let S=y.getEntityRecordNonTransientEdits("postType",x,w),v="content"in S?{...S,content:Gc(t,x,w,S.content,Rn(x))}:S;await(0,x1.default)({path:`/wp/v2/${ZY[x]}/${w}`,method:"POST",data:{...v,sp_review:b}})}if(await(0,x1.default)({path:`${JY}/${b}/seal`,method:"POST",data:{count:s.length}}),t.batch(()=>{for(let{name:x,key:w}of s)Rn(x)||(mi.delete(x+"/"+w),r("postType",x,w))}),e(),s.some(({name:x})=>Rn(x))){o((0,ar.__)("Shared for review. The pages stay open here with your changes.","spacepress-admin"),{type:"snackbar"});return}await new Promise(x=>setTimeout(x)),await n({to:"/reviews/"+b})}catch(y){g(Vpe(y,(0,ar.__)("The changes could not be shared. They are still here.","spacepress-admin"))),f(!1)}}}return(0,Si.jsx)(El.Modal,{title:(0,ar.__)("Share for review","spacepress-admin"),onRequestClose:()=>{u||e()},isDismissible:!u,children:(0,Si.jsxs)("form",{className:"spacepress-share-review",onSubmit:y=>{y.preventDefault(),h()},children:[(0,Si.jsx)("p",{children:(0,ar.__)("Anyone who can edit these pages can preview the changes and publish them together. Visitors see nothing until then.","spacepress-admin")}),(0,Si.jsx)("ul",{children:s.map(y=>(0,Si.jsx)("li",{children:y.title},y.name+y.key))}),a>0&&(0,Si.jsx)("p",{children:(0,ar.sprintf)((0,ar._n)("%d other change is not part of a page. It stays here for you to save.","%d other changes are not part of a page. They stay here for you to save.",a,"spacepress-admin"),a)}),m&&(0,Si.jsx)(El.Notice,{status:"error",isDismissible:!1,children:m}),(0,Si.jsx)(El.TextControl,{__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,label:(0,ar.__)("Name","spacepress-admin"),value:d,onChange:c,placeholder:(0,ar.__)("June programme","spacepress-admin"),disabled:u}),(0,Si.jsx)(El.Button,{type:"submit",variant:"primary",isBusy:u,disabled:u||!s.length,children:(0,ar.__)("Share","spacepress-admin")})]})})}var b1,x1,El,y1,qc,ar,QY,Si,ZY,JY,tK=p(()=>{"use strict";b1=l(H(),1),x1=l(so(),1),El=l(nt(),1),y1=l(wt(),1),qc=l(Pe(),1),ar=l(Ie(),1),QY=l(ho(),1);Sr();ug();gi();Si=l(T(),1),ZY={page:"pages",sp_tsx_page:"sp-tsx-pages",sp_tsx_text:"sp-tsx-text"},JY="/spacepress-admin/v1/reviews"});import{unlock as Bpe}from"@spacepress-admin/admin-toolkit";function sK(e,t){if(t!=="publish"&&t!=="private")return null;let n=new URL(e,window.location.origin);return n.origin===window.location.origin&&!n.search?n.pathname:null}function nK(e){let t=String(e.id);return{key:as("page",t),postType:"page",id:t,status:e.status,link:e.link,title:(0,rK.decodeEntities)(e.title.raw??e.title.rendered??"")||(0,iK.__)("(no title)","spacepress-admin"),path:sK(e.link,e.status),saved:e.modified_gmt??""}}function aK({postType:e,postId:t},n,o){let r=n&&Tl(e),i=(0,Xp.useRegistry)(),[s,a]=(0,lr.useState)(1),[d,c]=(0,lr.useState)(""),u=as(e,t),[{react:f,unused:m},g]=(0,lr.useState)({react:[],unused:[]}),{records:h,more:y,loading:b}=(0,Xp.useSelect)(C=>{let N=[];if(!r)return{records:N,more:!1,loading:!1};let P=C(fg.store),L=E=>["postType","page",E],k=GT,I=!1;for(let E=1;E<=s;E++)k={...GT,page:E,...m.length&&{exclude:m},...d&&{search:d}},N.push(...P.getEntityRecords(...L(k))??[]),I||=!P.hasFinishedResolution("getEntityRecords",L(k));let A=new Set(N.map(({id:E})=>E));for(let E of[u,...o]){let O=E.startsWith("page/")?Number(E.slice(5)):0,F=O&&!A.has(O)&&P.getEntityRecord("postType","page",O);F&&N.push(F)}let M=Bpe(P).getEntityRecordsPermissions("postType","page",N.map(({id:E})=>E));return{records:N.filter((E,O)=>M[O]?.update),more:(P.getEntityRecordsTotalPages(...L(k))??1)>s,loading:I}},[r,s,d,u,o,m]),[x,w]=(0,lr.useState)(0);(0,lr.useEffect)(()=>{if(!r)return;let C=new AbortController;return(0,qT.default)({path:"/spacepress-admin/v1/pages",signal:C.signal}).then(({react:N,unused:P})=>g({react:N,unused:P}),()=>{}),()=>C.abort()},[r,x]);let S=(0,Xp.useSelect)(C=>{let N=Tl(e)&&C(fg.store).getEntityRecord("postType",e,t);return N&&"modified_gmt"in N?String(N.modified_gmt):""},[e,t]),v=(0,lr.useMemo)(()=>{let C=[];for(let N of h)m.includes(N.id)||C.push(nK(N));for(let{path:N,title:P,id:L,link:k}of f)C.push({key:L===null?"route:"+N:as(w1,L),postType:w1,id:L===null?null:String(L),title:P,link:k,path:sK(k,"publish"),status:"publish",saved:""});return C.map(N=>N.key===u&&S?{...N,saved:S}:N).sort(Fpe)},[h,f,m,u,S]),_=(0,lr.useCallback)(async C=>{if(C.id!==null)return{postType:C.postType,postId:C.id};let N=f.find(({link:L})=>L===C.link)?.path,P=await(0,qT.default)({path:"/spacepress-admin/v1/edit-page",method:"POST",data:{path:N}});return w(L=>L+1),{postType:P.postType,postId:String(P.id)}},[f]),R=(0,lr.useCallback)(async C=>{let N=I=>I.path!==null&&mg(I.path)===mg(C),P=v.find(N),L=C.split("/").filter(Boolean).pop();return P||!L?P:(await i.resolveSelect(fg.store).getEntityRecords("postType","page",{...GT,slug:L}))?.map(nK).find(N)},[v,i]);return{pages:v,resolve:_,find:R,loading:b,more:y,loadMore:()=>a(C=>C+1),search:(0,oK.useDebounce)(C=>{c(C),a(1)},250)}}function lK(){let e=(0,Xp.useSelect)(t=>{let n=new Set;for(let{kind:o,name:r,key:i}of t(fg.store).__experimentalGetDirtyEntityRecords()){if(o!=="postType"||i===void 0)continue;let s=r==="sp_tsx_text"?window.spComponentText?.page?.(Number(i)):void 0;n.add(s?as(w1,s):as(r,i))}return Array.from(n).sort().join("|")},[]);return(0,lr.useMemo)(()=>new Set(e?e.split("|"):[]),[e])}var lr,qT,fg,Xp,oK,rK,iK,w1,Tl,Hpe,GT,mg,Fpe,v1=p(()=>{"use strict";lr=l(H(),1),qT=l(so(),1),fg=l(wt(),1),Xp=l(Pe(),1),oK=l(er(),1),rK=l(dv(),1),iK=l(Ie(),1);gi();w1="sp_tsx_page",Tl=e=>e==="page"||e===w1,Hpe=50,GT={per_page:Hpe,status:["publish","private","draft","pending","future"],orderby:"menu_order",order:"asc",_fields:"id,link,status,modified_gmt,title,_links"};mg=e=>e.replace(/\/*$/,"/"),Fpe=(e,t)=>+(e.path===null)-+(t.path===null)||(e.path?.length===t.path?.length?0:+(e.path?.length===1)*-1+ +(t.path?.length===1))||(e.path??e.title).localeCompare(t.path??t.title)});import{useNavigate as jpe}from"@wordpress/route";import{errorMessage as zpe,useRouter as Upe}from"@spacepress-admin/admin-toolkit";function Wpe(e,t,n){let o=(0,Yc.useRegistry)(),r=(0,cr.useRef)({isShown:t,onStep:n});r.current={isShown:t,onStep:n},(0,cr.useEffect)(()=>{if(!e)return;let i=o.select(gg.store),s=(c,u)=>Object.keys({...c,...u}).every(f=>c[f]===u[f]||typeof c[f]=="function"&&typeof u[f]=="string"),a=({name:c,id:u})=>{let{selection:f,...m}=i.getEntityRecordEdits("postType",c,u)??{};return{edits:m,saved:i.getRawEntityRecord("postType",c,u)}};for(let c of mi.values())Object.assign(c,a(c.record));let d=()=>{for(let{kind:c,name:u,key:f}of i.__experimentalGetDirtyEntityRecords()){if(c!=="postType"||f===void 0||Rn(u)||mi.has(u+"/"+f))continue;let m={name:u,id:f},g=a(m);mi.set(u+"/"+f,{record:m,...g,base:cK(g.saved)})}for(let c of mi.values()){let{edits:u,saved:f}=c,m=a(c.record),g=i.isSavingEntityRecord("postType",c.record.name,c.record.id);if(Object.assign(c,m),(g||!i.hasEditsForEntityRecord("postType",c.record.name,c.record.id))&&(c.base=cK(m.saved)),!(s(u,m.edits)||f!==m.saved||g)&&!r.current.isShown(c.record))return r.current.onStep(c.record)}};return d(),o.subscribe(d,gg.store)},[e,o])}function fK(e,t,n,o,r){let{postType:i,postId:s}=e,a=!o&&Tl(i),d=lK(),c=aK(e,a,d),{pages:u,resolve:f}=c,[m,g]=(0,cr.useState)(null),h=(0,Yc.useRegistry)(),y=Upe(),b=jpe(),{createErrorNotice:x,createInfoNotice:w}=(0,Yc.useDispatch)(uK.store),S=as(i,s),v=(0,cr.useCallback)(async k=>{let I=r(k.postType,k.postId);IG(y.state.location.pathname,y.buildLocation({to:I}).pathname),await b({to:I,viewTransition:!1})},[r,b,y]),_=(0,cr.useCallback)(async k=>{if(k.key!==S){g(k.key);try{await v(await f(k))}catch(I){x(zpe(I,(0,hg.__)("This page could not be opened. Try again.","spacepress-admin")),{type:"snackbar"})}finally{g(null)}}},[S,v,f,x]),R=(0,cr.useCallback)(()=>{let k=h.select(gg.store).getEntityRecordEdits("postType",i,s)?.blocks;if(!t||n&&!t.querySelector("[data-sp-layout]")||t.querySelector(".components-spinner"))return DG(S,k);let I=h.select(pK.store);VG(S,t,k,A=>I.getBlockAttributes(A))},[t,S,i,s,n,h]);(0,cr.useEffect)(()=>a?kv(R):void 0,[a,R]);let C=({name:k,id:I})=>{if(k!=="sp_tsx_text")return Tl(k)?{postType:k,postId:String(I)}:null;let A=window.spComponentText?.page?.(Number(I));return A?{postType:"sp_tsx_page",postId:String(A)}:null},N=(0,Yc.useSelect)(k=>{let I=a&&k(gg.store).getEntityRecord("postType",i,s);return I&&typeof I=="object"&&"tsxShared"in I&&Array.isArray(I.tsxShared)?I.tsxShared:void 0},[a,i,s]),P=k=>{let I=u.find(A=>A.key===as(k.postType,k.postId))?.title;v(k).then(()=>{I&&w((0,hg.sprintf)((0,hg.__)("Showing the change on %s","spacepress-admin"),I),{type:"snackbar",id:"sp-undo-page"})})},L=(0,cr.useRef)(P);return L.current=P,(0,cr.useEffect)(()=>a?wI(k=>{let[I,A]=k.split("/");k!==S&&Tl(I)&&L.current({postType:I,postId:A})}):void 0,[a,S]),Wpe(a,k=>{if(k.name==="sp_tsx_text"&&N?.some(({id:A})=>A===Number(k.id)))return!0;let I=C(k);return!I||as(I.postType,I.postId)===S},k=>{let I=C(k);I&&P(I)}),{...c,enabled:a,unsaved:d,key:S,opening:m,open:_,capture:R}}var cr,dK,pK,gg,Yc,hg,uK,cK,mK=p(()=>{"use strict";cr=l(H(),1),dK=l(so(),1),pK=l(tn(),1),gg=l(wt(),1),Yc=l(Pe(),1),hg=l(Ie(),1),uK=l(ho(),1);Sr();v1();gi();cK=e=>e&&typeof e=="object"&&"sp_base"in e?String(e.sp_base):void 0;dK.default.use((e,t)=>{let n=/^\/?wp\/v2\/pages\/(\d+)(?=\?|$)/.exec(e.path??"")?.[1],o=n&&!Rn("page")&&["POST","PUT","PATCH"].includes((e.method??"GET").toUpperCase())&&mi.get("page/"+n)?.base;return t(o?{...e,data:{...e.data,sp_base:o}}:e)})});function xK(e){let t=e;for(;t.children.length===1;)t=t.children[0];let n=Array.from(t.children).filter(bK);return n.length>1&&n.every(o=>o.localName===n[0].localName&&!o.matches(xg)&&yg(o))?n:[]}function YT(e,t){let n=xK(e);if(n.length)return n.flatMap((r,i)=>YT(r,`${t}.${i}`));let o=Kr((yg(e)??e.querySelector("[data-sp-edit]")??e).textContent);return o?[{key:t,name:o,element:e}]:[]}function yK(e){if(e?.matches(".sp-react-island-canvas")){let o=Array.from(e.querySelectorAll(xg)).filter(r=>{let i=r.getBoundingClientRect();return i.height>0&&i.bottom>0&&i.right>0});if(o.length)return o.map((r,i)=>({key:"heading"+i,element:r,name:r.innerText.replace(/\s+/g," ").trim()})).filter(r=>r.name)}for(;e?.children.length===1&&!e.children[0].matches(xg);)e=e.children[0];let t=Array.from(e?.children??[]).filter(bK),n=t.filter(yg);return e&&xK(e).length?YT(e,"drawn"):(n.length?n:t).flatMap((o,r)=>YT(o,"drawn"+r))}function qpe(e){let t=e;for(;t.innerBlocks.length===1;)t=t.innerBlocks[0];let n=t.innerBlocks;return n.length>1&&n.every(o=>o.name===n[0].name&&o.name!=="core/heading"&&KT(o))?n:[]}function XT(e,t){let{attributes:n,clientId:o,name:r}=e,i=Object.entries(n).find(([f,m])=>Gpe.test(f)&&typeof m=="string"&&Kr(m))?.[1],s=f=>[{key:o,clientId:o,name:f}];if(i)return s(Kr(i));let a=qpe(e);if(a.length)return a.flatMap(f=>XT(f,t));let d=Kr(KT(e)?.attributes.content)||wK(e);if(d)return s(d);let c=r.startsWith("core/")?null:t(o),u=c&&yg(c);return s(Kr(u?.textContent)||Kr(n.alt)||bs(r,!0))}var gK,bg,$pe,bs,Kr,xg,Gpe,yg,hK,bK,KT,wK,wg=p(()=>{"use strict";gK=l(wi(),1),bg=l(Ie(),1),$pe={"core/paragraph":()=>(0,bg.__)("Text","spacepress-admin"),"core/image":()=>(0,bg.__)("Picture","spacepress-admin"),"core/buttons":()=>(0,bg.__)("Buttons","spacepress-admin")},bs=(e,t=!1)=>e===null?"":t&&e==="core/group"?(0,bg.__)("Section","spacepress-admin"):$pe[e]?.()??(0,gK.getBlockType)(e)?.title??e,Kr=e=>{let t=String(e??"").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();return t?new DOMParser().parseFromString(t,"text/html").body.textContent:""},xg="h1, h2, h3, h4",Gpe=/^(title|heading|headline|name)$/i,yg=e=>e.matches(xg)?e:e.querySelector(xg),hK=e=>{let t=yg(e)??(e.matches("[data-rich-text], [data-sp-edit]")?e:e.querySelector("[data-rich-text], [data-sp-edit]")),n=Kr(t?.textContent);return n.length>48?n.slice(0,47)+"\u2026":n},bK=e=>e.getBoundingClientRect().height>0;KT=e=>e.name==="core/heading"&&Kr(e.attributes.content)?e:e.innerBlocks.reduce((t,n)=>t??KT(n),void 0),wK=e=>Kr(e.attributes.content??e.attributes.text)||e.innerBlocks.reduce((t,n)=>t||wK(n),"")});function _K(){let e=window.visualViewport;return e&&e.scale<1.01?Math.min(window.innerHeight,e.offsetTop+e.height):window.innerHeight}function S1(e,t,n){let o=e.parentElement,r=e.getBoundingClientRect(),i=n?ma(JT,o):[];return i.push(...[...ma(".studio-zoom",o),...ma(Ype)].filter(s=>s.left<t.right+Zp&&s.right>t.left-Zp)),{top:Math.max(r.top,...ma(".studio-header > .studio-pill, .studio-save, .studio-modes, .studio-notices > div",o).map(({bottom:s})=>s))+Zp,bottom:Math.min(r.bottom,_K(),...i.map(({top:s})=>s))-Zp,left:Math.max(r.left,...(n?[]:ma(".studio-outline",o)).map(({right:s})=>s))+Zp,right:Math.min(r.right,...(n?[]:ma(JT,o)).map(({left:s})=>s))-Zp}}function ZT(e,t,n,o,r){if(t-e>o-n){if(r[0]===e&&e<o-60&&t>n+60)return 0;[e,t]=r}return e<n?e-n:t>o?Math.min(t-o,e-n):0}function kK({on:e,stage:t,body:n,narrow:o,makeRoom:r}){let i=(0,SK.useSelect)(m=>m(vK.store).getSelectedBlockClientId(),[]),s=(0,_i.useRef)({clientId:i,narrow:o,makeRoom:r});s.current={clientId:i,narrow:o,makeRoom:r};let a=(0,_i.useRef)({mode:"block",point:{x:0,y:0},pressed:-1/0,down:!1,browsing:!1,follow:0,quiet:0,timer:0}),d=(0,_i.useCallback)(()=>{let m=a.current,{clientId:g,narrow:h}=s.current,y=n?.ownerDocument.defaultView?.frameElement,b=g&&n?.querySelector(`[data-block="${g}"]`),x=b&&(b.querySelector("[data-studio-chosen]")??b);if(!n||!t||!y||!x||m.down||t.hasAttribute("inert")||t.parentElement?.hasAttribute("data-dragging"))return;let w=y.getBoundingClientRect(),S=w.width/(y.offsetWidth||1),v=({left:V,right:B,top:D,bottom:U})=>({left:w.left+V*S,right:w.left+B*S,top:w.top+D*S,bottom:w.top+U*S}),_=v(x.getBoundingClientRect()),R=Kpe(n,b),{x:C,y:N}=m.point,P=R?v(R):m.mode==="pointer"?v({left:C-2,right:C+2,top:N-12,bottom:N+12}):null,L=ma(".studio-block-tools",t),k={left:Math.min(_.left,...L.map(({left:V})=>V)),right:_.right,top:Math.min(_.top,...L.filter(({bottom:V})=>V<=_.top+2).map(({top:V})=>V)),bottom:_.bottom},I=S1(t,k,h);if(I.bottom-I.top<24)return;let A=m.mode==="field"&&(_.top<I.top||_.bottom>I.bottom)?_.top-I.top-Math.max(0,(I.bottom-I.top-(_.bottom-_.top))/2):m.mode==="pointer"&&P?ZT(P.top,P.bottom,I.top,I.bottom,[P.top,P.bottom]):ZT(k.top,k.bottom,I.top,I.bottom,P?[P.top,P.bottom]:[k.top,k.top+I.bottom-I.top]),M=k.right-k.left>I.right-I.left?_:k,E=m.mode==="pointer"&&P?P:M,O=ZT(E.left,E.right,I.left,I.right,P?[P.left,P.right]:[E.left,E.left+I.right-I.left]);if(O>1&&s.current.makeRoom()&&(O=0),Math.abs(A)<1&&Math.abs(O)<1)return;let F=m.mode==="caret"||h||window.matchMedia("(prefers-reduced-motion: reduce)").matches;t.scrollBy({top:A,left:O,behavior:F?"instant":"smooth"})},[n,t]),c=(0,_i.useCallback)((m,g)=>{let h=a.current;performance.now()<h.quiet||(h.mode=m,clearTimeout(h.timer),h.timer=window.setTimeout(d,g))},[d]);return(0,_i.useEffect)(()=>{let m=a.current;m.browsing=!1,m.follow=performance.now()+1500,!(!e||!i||m.down||performance.now()-m.pressed<Jp)&&c("block",Jp)},[e,i,c]),(0,_i.useEffect)(()=>{if(!e||!n||!t)return;let m=n.ownerDocument,g=a.current,h=()=>{g.down=!1,g.browsing=!0,g.follow=0,clearTimeout(g.timer)},y=v=>{Object.assign(g,{down:!0,browsing:!1,pressed:performance.now(),point:{x:v.clientX,y:v.clientY},follow:0}),clearTimeout(g.timer)},b=()=>{g.down&&(g.down=!1,c("pointer",Jp))},x=()=>{g.browsing=!1,g.follow=performance.now()+1500,g.pressed=-1/0},w=()=>{g.down||performance.now()>g.follow||performance.now()-g.pressed<Jp||c("caret",0)},S=()=>{x(),w()};m.addEventListener("pointerdown",y,!0);for(let v of[m,window])v.addEventListener("pointerup",b,!0),v.addEventListener("pointercancel",h,!0);return m.addEventListener("keydown",x,!0),m.addEventListener("input",S,!0),m.addEventListener("selectionchange",w),m.addEventListener("touchmove",h,{passive:!0}),t.addEventListener("touchmove",h,{passive:!0}),m.addEventListener("wheel",h,{passive:!0}),t.addEventListener("wheel",h,{passive:!0}),()=>{clearTimeout(g.timer),m.removeEventListener("pointerdown",y,!0);for(let v of[m,window])v.removeEventListener("pointerup",b,!0),v.removeEventListener("pointercancel",h,!0);m.removeEventListener("keydown",x,!0),m.removeEventListener("input",S,!0),m.removeEventListener("selectionchange",w),m.removeEventListener("touchmove",h),t.removeEventListener("touchmove",h),m.removeEventListener("wheel",h),t.removeEventListener("wheel",h)}},[e,n,t,c]),(0,_i.useEffect)(()=>{let m=t?.parentElement;if(!e||!t||!m)return;let g=document.documentElement,h=a.current,y=()=>{let{narrow:_}=s.current,R=_?ma(JT,m)[0]:void 0,C=ma(".studio-zoom",m)[0],N=Math.max(0,window.innerHeight-_K());if(m.toggleAttribute("data-keyboard",N>80),g.style.setProperty("--studio-keyboard",N+"px"),g.style.setProperty("--studio-below",Math.round(N+(R?.height??(_&&C?C.height+10:0)))+"px"),h.down||h.browsing)return;let P=performance.now()-h.pressed<2*Jp,L=document.activeElement===n?.ownerDocument.defaultView?.frameElement;c(P&&!_?"pointer":L&&!P?"caret":"block",P?Jp:30)},b=new ResizeObserver(y),x=()=>{b.disconnect();for(let _ of m.querySelectorAll(":scope > .studio-inspector, :scope > .studio-notes, :scope > .studio-zoom, :scope > .studio-header"))b.observe(_)},w=new MutationObserver(x);w.observe(m,{childList:!0}),x();let S=document.querySelector(".spacepress-admin-notices__snackbar"),v=new MutationObserver(()=>{document.activeElement===n?.ownerDocument.defaultView?.frameElement&&y()});return S&&v.observe(S,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",y),window.visualViewport?.addEventListener("scroll",y),()=>{b.disconnect(),w.disconnect(),v.disconnect(),window.visualViewport?.removeEventListener("resize",y),window.visualViewport?.removeEventListener("scroll",y),g.style.removeProperty("--studio-keyboard"),g.style.removeProperty("--studio-below")}},[e,t,n,c]),{hush:(0,_i.useCallback)(()=>{a.current.quiet=performance.now()+900,clearTimeout(a.current.timer)},[]),revealField:()=>{n?.querySelector("[data-studio-chosen]")&&(Object.assign(a.current,{quiet:0,browsing:!1,pressed:-1/0}),c("field",0))}}}function Kpe(e,t){let n=e.ownerDocument,o=n.getSelection();if(document.activeElement!==n.defaultView?.frameElement||!o?.focusNode||!t.contains(o.focusNode))return null;let r=n.createRange();r.setStart(o.focusNode,o.focusOffset);let i=r.getClientRects()[0];if(i)return{left:i.left,right:i.right,top:i.top,bottom:i.bottom};let a=(o.focusNode instanceof n.defaultView.Element?o.focusNode:o.focusNode.parentElement)?.getBoundingClientRect();return a?{left:a.left,right:a.left+2,top:a.top,bottom:Math.min(a.bottom,a.top+40)}:null}var _i,vK,SK,Zp,Jp,JT,Ype,ma,QT=p(()=>{"use strict";_i=l(H(),1),vK=l(tn(),1),SK=l(Pe(),1),Zp=8,Jp=340,JT=".studio-inspector, .studio-notes",Ype=".spacepress-admin-notices__snackbar .components-snackbar",ma=(e,t=document)=>Array.from(t.querySelectorAll(e),n=>n.getBoundingClientRect()).filter(({height:n})=>n>0)});import{speak as eP}from"@wordpress/a11y";function RK(e,t,n){let o=e.getBlockName(n)??"",i=(e.getBlockRootClientId(n)??"")===""&&(o==="core/group"||Object.hasOwn(window.spContentBlocks??{},o)),s=c=>{let u=t.querySelector(`[data-block="${c}"]`)?.getBoundingClientRect();return u?.width&&u.height?u:null},a=[],d=c=>{let u=e.getBlockOrder(c),f=e.getBlockListSettings(c)?.orientation==="horizontal",m=u.indexOf(n);if(c&&!u.length){let g=s(c),h=g&&sg(e,c,n,"inside");h&&a.push({to:h,beside:c,position:"inside",line:{x:g.left,y:g.top+g.height/2,width:g.width,height:0}})}u.forEach((g,h)=>{let y=s(g),b=x=>{if(!y)return;let w=m>=0&&(h===m||(x==="before"?h===m+1:h===m-1)),S=w?null:sg(e,g,n,x);if(!w&&!S)return;let v=x==="after";a.push({to:S,beside:g,position:x,line:f?{x:v?y.right+4:y.left-4,y:y.top,width:0,height:y.height}:{x:y.left,y:Math.max(2,v?y.bottom+6:y.top-6),width:y.width,height:0}})};(h!==m+1||m<0)&&b("before"),g!==n&&!i&&d(g),h===u.length-1&&h!==m&&b("after")})};return d(""),a}function Xpe(e,t,n,o){let r=a=>a?t.querySelector(`[data-block="${a}"]`)?.getBoundingClientRect():void 0,i=r(e.getPreviousBlockClientId(n)),s=r(e.getNextBlockClientId(n));return!!i&&o<i.bottom-Math.min(40,i.height/2)||!!s&&o>s.top+Math.min(40,s.height/2)}function Zpe(e,t,n){let o=null,r=1/0;for(let i of e){let{line:s}=i,a=Math.max(s.x-t,0,t-s.x-s.width),d=Math.max(s.y-n,0,n-s.y-s.height),c=s.width?a*3+d:a+d*3;c<r&&(r=c,o=i)}return o}function EK({body:e,index:t,clientId:n,label:o}){let r=(0,_1.useSelect)(nP.store),{startDraggingBlocks:i,stopDraggingBlocks:s,moveBlocksToPosition:a,selectBlock:d}=(0,_1.useDispatch)(nP.store),[c,u]=(0,Xr.useState)(null),[f,m]=(0,Xr.useState)(null),g=(0,Xr.useRef)(null),h=(0,Xr.useRef)(null),y=(0,Xr.useRef)(null),b=(0,Xr.useRef)(null),x=e.ownerDocument.defaultView?.frameElement,w=k=>{b.current=k,m(k)},S=k=>{let I=k?b.current?.to:null;y.current=null,s(),u(null),w(null),I&&(a([n],r.getBlockRootClientId(n)??"",I.root,I.index),d(n,null),eP((0,ki.__)("Block moved.","spacepress-admin")))},v=(0,Xr.useRef)(S);v.current=S,(0,Xr.useEffect)(()=>{if(!c)return;let k=document.querySelector(".studio");k?.setAttribute("data-dragging",c);let I=M=>{M.key==="Escape"&&(M.preventDefault(),M.stopImmediatePropagation(),v.current(!1),eP((0,ki.__)("The block stays where it was.","spacepress-admin")))},A=e.ownerDocument;return window.addEventListener("keydown",I,!0),A.addEventListener("keydown",I,!0),()=>{k?.removeAttribute("data-dragging"),window.removeEventListener("keydown",I,!0),A.removeEventListener("keydown",I,!0)}},[c,e]),(0,Xr.useEffect)(()=>{let k=document.querySelector(".studio-stage");if(c!=="pointer"||!k||!x)return;let I=!!k.closest("[data-narrow]"),A=[],M=-1/0,E=!I,O=requestAnimationFrame(function F(V){let B=y.current;if(!B)return;let D=x.getBoundingClientRect(),U=D.width/(x.offsetWidth||1);V-M>300&&(A=RK(r,e,n),M=V);let $=(B.y-D.top)/U,q=Zpe(Xpe(r,e,n,$)?A.filter(({to:he})=>he):A,(B.x-D.left)/U,$);if((q?.beside!==b.current?.beside||q?.position!==b.current?.position||q?.line.y!==b.current?.line.y||q?.line.x!==b.current?.line.x)&&w(q),g.current){let{offsetWidth:he,offsetHeight:te}=g.current;g.current.style.transform=`translate(${Math.max(0,Math.min(B.x,window.innerWidth-he-28))}px, ${Math.min(B.y,window.innerHeight-te-28)}px)`}let{top:z,bottom:W}=S1(k,{left:B.x,right:B.x},I),X=Math.min(90,(W-z)/6);(B.from.y<W-X||B.y<W-X)&&(E=!0);let Q=B.y<z+X?B.y-z-X:E&&B.y>W-X?B.y-W+X:0;Q&&k.scrollBy(0,Math.max(-14,Math.min(14,Q/4))),O=requestAnimationFrame(F)});return()=>cancelAnimationFrame(O)},[c,e,r,n,x]);function _(k){if(k.button!==0||!k.isPrimary)return;k.currentTarget.setPointerCapture(k.pointerId);let I={x:k.clientX,y:k.clientY};y.current={id:k.pointerId,...I,from:I}}function R(k){let I=y.current;I?.id===k.pointerId&&(Object.assign(I,{x:k.clientX,y:k.clientY}),!(c||Math.hypot(I.x-I.from.x,I.y-I.from.y)<4)&&(u("pointer"),i([n])))}function C(k,I){y.current?.id===k.pointerId&&(c?S(I):y.current=null)}function N(k){if(c==="pointer")return;let I={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[k.key];if(k.key==="Enter"||k.key===" "){if(k.preventDefault(),c)return S(!0)}else if(!I||!c)return;k.preventDefault(),k.stopPropagation();let A=RK(r,e,n),M=b.current?A.findIndex(({beside:O,position:F})=>O===b.current.beside&&F===b.current.position):A.findIndex(({to:O})=>!O),E=A[Math.min(A.length-1,Math.max(0,M+(I??0)))];E&&(u("keys"),w(E),L(E),eP(E.to?P(E):(0,ki.__)("Where it is now. Use the arrow keys to choose another place, Enter to move and Escape to cancel.","spacepress-admin"),"assertive"))}function P({beside:k,position:I}){let A=e.querySelector(`[data-block="${k}"]`),M=A&&hK(A)||bs(r.getBlockName(k),!r.getBlockRootClientId(k));return(0,ki.sprintf)({before:(0,ki.__)("Before \u201C%s\u201D","spacepress-admin"),inside:(0,ki.__)("Inside \u201C%s\u201D","spacepress-admin"),after:(0,ki.__)("After \u201C%s\u201D","spacepress-admin")}[I],M)}function L({line:k}){let I=document.querySelector(".studio-stage");if(!I||!x)return;let A=x.getBoundingClientRect(),M=A.width/(x.offsetWidth||1),{top:E,bottom:O}=S1(I,{left:A.left,right:A.right},!!I.closest("[data-narrow]")),F=A.top+k.y*M;(F<E+20||F>O-20)&&I.scrollBy({top:F-(E+O)/2,behavior:"instant"})}return(0,xs.jsxs)(xs.Fragment,{children:[(0,xs.jsx)("button",{ref:h,type:"button",className:"studio-drag","aria-label":(0,ki.__)("Drag to move","spacepress-admin"),"aria-description":(0,ki.__)("Or press Enter, choose a place with the arrow keys and press Enter again.","spacepress-admin"),"aria-pressed":c==="keys"||void 0,onPointerDown:_,onPointerMove:R,onPointerUp:k=>C(k,!0),onPointerCancel:k=>C(k,!1),onKeyDown:N,onBlur:()=>{c==="keys"&&S(!1)},children:(0,xs.jsx)(CK.Icon,{icon:iC,size:16})}),c==="pointer"&&(0,tP.createPortal)((0,xs.jsxs)("div",{ref:g,className:"studio-chip",children:[o,f?.to&&(0,xs.jsx)("small",{children:P(f)})]}),document.querySelector(".studio")??document.body),c&&f?.to&&(0,tP.createPortal)((0,xs.jsx)("div",{className:"studio-drop","data-upright":f.line.height>0||void 0,style:oP(t,f.line)}),document.querySelector(".studio-row-of-pages")??document.body)]})}var Xr,tP,nP,CK,_1,ki,xs,oP,TK=p(()=>{"use strict";Xr=l(H(),1),tP=l(vr(),1),nP=l(tn(),1),CK=l(nt(),1),_1=l(Pe(),1),ki=l(Ie(),1);$e();VT();wg();QT();xs=l(T(),1),oP=(e,t)=>({"--i":e,"--bx":t.x,"--by":t.y,"--bw":t.width,"--bh":t.height})});function Qpe(e,t,n){let[o,r]=(0,k1.useState)(null),i=(0,Qp.useSelect)(s=>t?s(vg.store).getBlocks():null,[t]);return(0,k1.useEffect)(()=>{let s=t?e.querySelector(`[data-block="${t}"]`):null;if(!s)return r(null);let a=()=>{let{left:u,top:f,width:m,height:g}=s.getBoundingClientRect();r(h=>h&&h.x===u&&h.y===f&&h.width===m&&h.height===g?h:{x:u,y:f,width:m,height:g})};a();let d=setTimeout(a,260),c=new(e.ownerDocument.defaultView??window).ResizeObserver(a);return c.observe(s),()=>{clearTimeout(d),c.disconnect()}},[e,t,n,i]),o}function eue(e,t){let n=e.ownerDocument,o=performance.now()+5e3,r=!1,i=0,s=()=>{i=3};window.addEventListener("pointerdown",s,{capture:!0,once:!0}),n.addEventListener("pointerdown",s,{capture:!0,once:!0});let a=()=>{let d=e.querySelector(`[data-block="${t}"]`),c=d?.isContentEditable?d:d?.querySelector('[contenteditable="true"]');c&&!r&&(r=!0,o=performance.now()+1200),c&&document.activeElement===n.defaultView?.frameElement&&c.contains(n.getSelection()?.anchorNode??null)?i++:c&&i<3&&(i=0,n.defaultView?.focus(),c.focus({preventScroll:!0}),n.getSelection()?.setBaseAndExtent(c,0,c,0)),i<3&&performance.now()<o?requestAnimationFrame(a):(window.removeEventListener("pointerdown",s,!0),n.removeEventListener("pointerdown",s,!0))};requestAnimationFrame(a)}function tue({body:e,clientId:t,close:n}){let o=(0,Qp.useSelect)(vg.store),{insertBlock:r}=(0,Qp.useDispatch)(vg.store),i=o.getBlockRootClientId(t)??"",s=c=>!!(0,ga.getBlockType)(c)&&o.canInsertBlockType(c==="core/button"&&o.getBlockName(i)!=="core/buttons"?"core/buttons":c,i),a=i?[]:Object.keys(window.spContentBlocks??{}).filter(s);function d(c){n();let u=window.spContentBlocks?.[c],f=c==="core/button"&&o.getBlockName(i)!=="core/buttons"?(0,ga.createBlock)("core/buttons",{},[(0,ga.createBlock)("core/button")]):c==="core/group"?(0,ga.createBlock)(c,{layout:{type:"default"}},[(0,ga.createBlock)("core/heading"),(0,ga.createBlock)("core/paragraph")]):(0,ga.createBlock)(c,u&&window.spInline?.empty({...u,kind:"object"}));r(f,o.getBlockIndex(t)+1,i,!0,0),eue(e,f.innerBlocks[0]?.clientId??f.clientId)}return(0,dr.jsxs)(Zr.NavigableMenu,{role:"menu","aria-label":(0,ys.__)("Add below","spacepress-admin"),children:[(0,dr.jsx)(Zr.MenuGroup,{children:Jpe.filter(({name:c,top:u})=>s(c)&&(!u||!i)).map(({name:c,label:u,icon:f})=>(0,dr.jsx)(Zr.MenuItem,{icon:f,iconPosition:"left",onClick:()=>d(c),children:u()},c))}),a.length>0&&(0,dr.jsx)(Zr.MenuGroup,{label:(0,ys.__)("Sections of this Space","spacepress-admin"),children:a.map(c=>(0,dr.jsx)(Zr.MenuItem,{onClick:()=>d(c),children:bs(c)},c))})]})}function R1({body:e,index:t,height:n,docked:o=!1}){let{clientId:r,root:i,name:s,movable:a,addable:d}=(0,Qp.useSelect)(f=>{let m=f(vg.store),g=m.getSelectedBlockClientId(),h=!!g&&m.getBlockEditingMode(g)==="default",y=g?m.getBlockRootClientId(g):null;return{clientId:g,root:y,name:g?m.getBlockName(g):null,movable:h&&m.canMoveBlock(g),addable:h&&m.hasInserterItems(y??void 0)}},[]),c=Qpe(e,o?null:r,n);if(!r||!o&&!c||!a&&!d)return null;let u=bs(s,i==="");return(0,dr.jsxs)("div",{role:"toolbar","aria-label":u,className:"studio-block-tools",style:c?oP(t,c):void 0,children:[d&&(0,dr.jsx)(Zr.Dropdown,{popoverProps:{placement:"bottom-start",offset:6,className:"studio-menu"},renderToggle:({isOpen:f,onToggle:m})=>(0,dr.jsx)("button",{type:"button","aria-label":(0,ys.__)("Add below","spacepress-admin"),"aria-haspopup":"true","aria-expanded":f,onClick:m,children:(0,dr.jsx)(Zr.Icon,{icon:mc,size:16})}),renderContent:({onClose:f})=>(0,dr.jsx)(tue,{body:e,clientId:r,close:f})}),a&&(0,dr.jsx)(EK,{body:e,index:t,clientId:r,label:u},r)]})}var k1,vg,ga,Zr,Qp,ys,dr,Jpe,rP=p(()=>{"use strict";k1=l(H(),1),vg=l(tn(),1),ga=l(wi(),1),Zr=l(nt(),1),Qp=l(Pe(),1),ys=l(Ie(),1);$e();TK();wg();us();dr=l(T(),1),Jpe=[{name:"core/heading",label:()=>(0,ys.__)("Heading","spacepress-admin"),icon:Fq,top:!1},{name:"core/paragraph",label:()=>(0,ys.__)("Text","spacepress-admin"),icon:jq,top:!1},{name:"core/button",label:()=>(0,ys.__)("Button","spacepress-admin"),icon:OR,top:!1},{name:"core/image",label:()=>(0,ys.__)("Picture","spacepress-admin"),icon:qs,top:!1},{name:"core/group",label:()=>(0,ys.__)("Section","spacepress-admin"),icon:i5,top:!0},{name:"core/icon",label:()=>(0,ys.__)("Icon","spacepress-admin"),icon:sp,top:!1}]});import{unlock as nue}from"@spacepress-admin/admin-toolkit";function NK({on:e,postType:t,postId:n,onVersions:o}){let r=e&&wu(),i=`${t}/${n}`,s=(0,aP.useSelect)(R=>R(sP.store).getCurrentUser()?.id,[]),a=(0,aP.useSelect)(R=>r?lP(R(sP.store),t,n):void 0,[r,t,n]),[d,c]=(0,Mn.useState)([]),[u,f]=(0,Mn.useState)([]),[m,g]=(0,Mn.useState)(()=>!S0(i));(0,Mn.useEffect)(()=>{let R=()=>g(!S0(i));return R(),Is(R)},[i]);let h=(0,Mn.useRef)({onVersions:o,busy:!1});h.current.onVersions=o,h.current.busy=d.length>0||u.length>0,(0,Mn.useEffect)(()=>(y0(r&&m?i:null),()=>y0(null)),[r,m,i]);let y=(0,Mn.useRef)(null),b=(0,Mn.useRef)(()=>{});(0,Mn.useEffect)(()=>{if(!r||!Number(n))return c([]);let R=0,C=!0,N=(I,A=!1)=>(0,iP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:od,post:I},keepalive:A}),P=async()=>{clearTimeout(R);let I=h.current.busy?IK:oue;try{let{allowed:A,people:M,versions:E}=await N(Number(n));if(!C)return;A||Qg(i),c(M),kI(M.map(({tab:O})=>O)),M.length&&(I=IK),y.current!==null&&y.current!==E&&h.current.onVersions(),y.current=E}catch(A){if(!C)return;let M=rue(A);if(M===404)return;(M===401||M===403)&&Qg(i),c([])}document.visibilityState==="visible"&&(R=window.setTimeout(()=>void P(),I))},L=()=>{document.visibilityState==="visible"&&P()},k=()=>void N(0,!0).catch(()=>{});return b.current=L,P(),document.addEventListener("visibilitychange",L),window.addEventListener("pagehide",k),()=>{C=!1,clearTimeout(R),document.removeEventListener("visibilitychange",L),window.removeEventListener("pagehide",k)}},[r,n,i]),(0,Mn.useEffect)(()=>r?()=>void(0,iP.default)({path:"/spacepress-admin/v1/together",method:"POST",data:{tab:od,post:0}}).catch(()=>{}):void 0,[r]);let x=r&&m&&a==="connected",w=(0,Mn.useRef)(new Map),S=(0,Mn.useCallback)(()=>{let R=x?Ia(i,s):[],C=!1;for(let{client:P,shared:L}of R)C||=w.current.has(P)&&w.current.get(P)!==L?.versions,w.current.set(P,L?.versions);C&&h.current.onVersions();let N=new Map;for(let{client:P,info:L}of R){let k=L.id??P;N.set(k,{user:k,name:L.name,avatar:L.avatar_urls?.["48"]??"",color:C1(k),page:i,here:!0})}f(P=>{let L=Array.from(N.values());return JSON.stringify(P)===JSON.stringify(L)?P:L})},[x,i,s]);(0,Mn.useEffect)(()=>(S(),Is(S)),[S]);let v=u.length>0;(0,Mn.useEffect)(()=>{v&&b.current()},[v]);let _=[...u];if(r&&m)for(let{user:R,name:C,avatar:N,page:P}of d)R!==s&&!_.some(L=>L.user===R)&&_.push({user:R,name:C,avatar:N,color:C1(R),page:P,here:!1});return{enabled:r,access:m,connection:a,people:_,page:i}}var Mn,iP,sP,aP,PK,C1,eu,oue,IK,lP,rue,Sg=p(()=>{"use strict";Mn=l(H(),1),iP=l(so(),1),sP=l(wt(),1),aP=l(Pe(),1);Sr();PK=["#6F42C1","#D94145","#FBBF24","#FF35EE","#879F11","#0F766E","#00CFFF"],C1=e=>PK[e%PK.length],eu=e=>["#FBBF24","#00CFFF"].includes(e)?"#16161b":"#fff",oue=12e3,IK=5e3,lP=(e,t,n)=>nue(e).getEntitySyncConnectionStatus?.("postType",t,n)?.status,rue=e=>e?.data?.status});function AK({person:e,size:t=22}){let[n,o]=(0,MK.useState)(!1);return(0,no.jsx)("span",{className:"studio-face",title:e.name,style:{"--size":t+"px","--person":e.color,"--person-ink":eu(e.color)},children:e.avatar&&!n?(0,no.jsx)("img",{src:e.avatar,alt:"",onError:()=>o(!0)}):Array.from(e.name)[0]?.toUpperCase()})}function E1({people:e,page:t}){let n=e.filter(o=>o.page===t);return n.length?(0,no.jsxs)("span",{className:"studio-faces",role:"img","aria-label":(0,An.sprintf)((0,An.__)("Here now: %s","spacepress-admin"),n.map(({name:o})=>o).join(", ")),children:[n.slice(0,3).map(o=>(0,no.jsx)(AK,{person:o,size:16},o.user)),n.length>3&&(0,no.jsxs)("small",{children:["+",n.length-3]})]}):null}function OK({people:e,pages:t,following:n,go:o,follow:r}){if(!e.length)return null;let i=s=>t.find(a=>a.key===s.page)?.title??(0,An.__)("Another page","spacepress-admin");return(0,no.jsx)(ha.Dropdown,{popoverProps:{placement:"bottom-end",offset:6,className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,no.jsxs)("button",{type:"button",className:"studio-people","aria-haspopup":"true","aria-expanded":s,onClick:a,"aria-label":(0,An.sprintf)((0,An._n)("%1$d other person is editing: %2$s","%1$d other people are editing: %2$s",e.length,"spacepress-admin"),e.length,e.map(({name:d})=>d).join(", ")),children:[e.slice(0,3).map(d=>(0,no.jsx)(AK,{person:d},d.user)),e.length>3&&(0,no.jsxs)("small",{children:["+",e.length-3]})]}),renderContent:({onClose:s})=>(0,no.jsxs)(ha.NavigableMenu,{role:"menu","aria-label":(0,An.__)("People editing","spacepress-admin"),children:[e.map(a=>(0,no.jsxs)(ha.MenuGroup,{label:(0,An.sprintf)((0,An.__)("%1$s \xB7 %2$s","spacepress-admin"),a.name,i(a)),children:[(0,no.jsx)(ha.MenuItem,{onClick:()=>{s(),o(a)},children:(0,An.sprintf)((0,An.__)("Go to %s","spacepress-admin"),a.name)}),(0,no.jsx)(ha.MenuItem,{onClick:()=>{s(),r(n===a.user?null:a)},children:n===a.user?(0,An.sprintf)((0,An.__)("Stop following %s","spacepress-admin"),a.name):(0,An.sprintf)((0,An.__)("Follow %s","spacepress-admin"),a.name)})]},a.user)),(0,no.jsx)("p",{className:"studio-hint",children:(0,An.__)("They can edit these pages too, and see your changes as you type.","spacepress-admin")})]})})}var MK,ha,An,no,T1=p(()=>{"use strict";MK=l(H(),1),ha=l(nt(),1),An=l(Ie(),1);Sg();no=l(T(),1)});function P1(){return(0,VK.jsx)("span",{className:"spacepress-unsaved-dot",role:"img","aria-label":(0,DK.__)("Unsaved changes","spacepress-admin")})}function iue(e,t){let n=new URL(e.link,window.location.origin);if(n.origin===window.location.origin)return n.searchParams.set("na_site_preview","1"),e.path===null&&n.searchParams.set("preview","true"),t&&"version"in t&&n.searchParams.set("sp_review",String(t.version)),n.href}function LK(e){let t=new Map(Object.entries(window.spContentBlocks??{}).map(([n,o])=>[o.reactIsland,n]));for(let n of e.querySelectorAll("[data-sp-react-island][data-sp-props]:not([data-sp-ssr])")){let o=t.get(n.dataset.spReactIsland);if(!o||!n.isConnected)continue;let r=n.querySelector(":scope > sp-slot");if(Array.from(n.childNodes).some(a=>a!==r&&(a.nodeType===Node.ELEMENT_NODE||a.textContent?.trim())))continue;let i;try{i=JSON.parse(n.dataset.spProps??"")}catch{continue}let s=sT(e,o,i,!!r);if(s){if(r){let a=s.querySelector("sp-slot[data-sp-children]");if(!a&&(r.childElementCount||r.textContent?.trim()))continue;a?.replaceWith(r)}n.replaceChildren(s),n.setAttribute("data-sp-ssr","1")}}}function I1({page:e,copy:t,editorBody:n,onLoad:o,...r}){let i=t&&"html"in t,s=(0,_g.useRef)(null);return(0,_g.useEffect)(()=>{let a=s.current;if(!a||!n)return;let d=n.ownerDocument.documentElement,c=[],u=()=>{let f=a.contentDocument;f?.body?.classList.contains("spacepress-app")&&(d.classList.remove(...c),c=Array.from(f.documentElement.classList).filter(m=>!d.classList.contains(m)),d.classList.add(...c))};return u(),a.addEventListener("load",u),()=>{a.removeEventListener("load",u),d.classList.remove(...c)}},[n,e.saved,i,t&&"version"in t?t.version:null]),(0,_g.useEffect)(()=>{if(i)return;let a=()=>{let d=s.current?.contentDocument;d?.readyState==="complete"&&LK(d)};return window.addEventListener("sp:react-block-ready",a),()=>window.removeEventListener("sp:react-block-ready",a)},[i]),(0,BK.createElement)("iframe",{...r,ref:s,key:i?"edited":`${e.saved}/${t?t.version:""}`,title:e.title,sandbox:"allow-same-origin",...i?{srcDoc:t.html}:{src:iue(e,t)},onLoad:a=>{let d=a.currentTarget;!i&&d.contentDocument&&LK(d.contentDocument),o?.(d)}})}var _g,DK,VK,BK,N1=p(()=>{"use strict";_g=l(H(),1),DK=l(Ie(),1);gi();VK=l(T(),1),BK=l(H(),1)});function lue(e,t=[]){let n=o=>{for(let r of o){if("style"in r){let{style:i}=r;for(let s of Array.from(i)){let a=i.getPropertyValue(s);if(!a.includes("vh"))continue;let d=i.getPropertyPriority(s);t.push(()=>i.setProperty(s,a,d)),i.setProperty(s,a.replace(aue,(c,u)=>Number(u)*M1/100+"px"),d)}}"cssRules"in r&&n(r.cssRules)}};for(let o of e.styleSheets)try{n(o.cssRules)}catch{}}function cue(e){let t=e.contentDocument?.documentElement;if(!t)return M1;let{height:n}=e.style;e.style.setProperty("transition","none","important"),e.style.setProperty("height","1px","important");let o=t.scrollHeight;return e.style.removeProperty("height"),e.style.height=n,Math.min(sue,Math.max(120,Math.ceil(o)))}function cP(e,t){let n=e.contentDocument,o=n?.defaultView;if(!n?.body||!o)return()=>{};let r=0,i=[],s=()=>{r=0,lue(n,i),t(cue(e))},a=()=>{r||=requestAnimationFrame(s)},d=new o.ResizeObserver(a);d.observe(n.body);let c=new WeakSet,u=()=>{for(let h of n.querySelectorAll(".is-root-container, [data-sp-layout] > *, body > *"))c.has(h)||(c.add(h),d.observe(h))},f=new MutationObserver(u);f.observe(n.body,{childList:!0,subtree:!0}),u();let m=new MutationObserver(a);m.observe(n.head,{childList:!0});let g=h=>{(h.target.localName==="link"||h.target.localName==="img")&&a()};return n.addEventListener("load",g,!0),s(),()=>{cancelAnimationFrame(r),d.disconnect(),m.disconnect(),f.disconnect(),n.removeEventListener("load",g,!0);for(let h of i.reverse())h()}}function HK(e,t,n,o){let[r,i]=(0,kg.useState)(null),[s,a]=(0,kg.useState)(null);return(0,kg.useEffect)(()=>{let d=e?.ownerDocument.defaultView?.frameElement;if(!o||!e||!d)return;let c=e.ownerDocument,u=c.createElement("style");u.dataset.studio="",u.textContent=due,c.head.append(u);let f=cP(d,b=>i(x=>x?.page===t&&x.height===b?x:{page:t,height:b})),m=()=>(!n||e.querySelector("[data-sp-layout]"))&&e.querySelector("[data-block]")&&!e.querySelector(".components-spinner"),g=()=>{h.disconnect(),clearTimeout(y),a(b=>b?.body===e&&b.page===t?b:{body:e,page:t})},h=new MutationObserver(()=>{m()&&g()}),y=setTimeout(g,6e3);return m()?g():h.observe(e,{childList:!0,subtree:!0}),()=>{h.disconnect(),clearTimeout(y),f(),u.remove()}},[e,t,n,o]),{ready:!!e&&s?.body===e&&s.page===t&&r?.page===t,height:e&&r?.page===t?r.height:void 0}}var kg,M1,sue,aue,ws,due,dP=p(()=>{"use strict";kg=l(H(),1),M1=640,sue=2e4,aue=/(-?\d*\.?\d+)[sld]?vh\b/g;ws="var(--studio-line, 1.5px)",due=`
	:root { --studio-blue: #2f62d6; --wp-admin-theme-color: #2f62d6; --wp-admin-theme-color--rgb: 47, 98, 214; }
	/* The frame is as tall as the page. A body with a height of its own must not cut the rest off. */
	html { overflow: hidden !important; touch-action: pan-x pan-y; }
	body.editor-styles-wrapper { overflow: visible !important; }
	/* Gutenberg's room to scroll past the last block. The page ends where a visitor sees it end. */
	body.editor-styles-wrapper::after { content: none !important; }
	.is-root-container .block-editor-block-list__block::after { box-shadow: none !important; outline: 0 !important; }
	.is-root-container .block-editor-block-list__block.is-selected {
		outline: ${ws} solid var(--studio-blue) !important; outline-offset: calc(${ws} * 2) !important;
	}
	.is-root-container .block-editor-block-list__block:hover:not(.is-selected, :has(.block-editor-block-list__block:hover), :has([data-sp-edit]:hover, [data-sp-edit-media]:hover, [data-sp-edit-url]:hover)) {
		outline: calc(${ws} * .8) solid rgb(47 98 214 / .5); outline-offset: calc(${ws} * 2);
	}
	.is-root-container [data-sp-edit]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-media]:not([data-sp-shared]):is(:hover, :focus-visible),
	.is-root-container [data-sp-edit-url]:not([data-sp-shared]):is(:hover, :focus-visible) {
		outline: calc(${ws} * .8) solid rgb(47 98 214 / .55) !important; outline-offset: calc(${ws} * 2) !important;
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
	.is-root-container [data-studio-chosen] { outline: ${ws} solid var(--studio-blue) !important; outline-offset: calc(${ws} * 2) !important; }
	.is-root-container [data-studio-chosen][data-sp-shared] { outline-color: var(--wp-block-synced-color) !important; }
	/* The picture or text that was chosen says more than the frame of the whole section. */
	.is-root-container .is-selected:has([data-studio-chosen]) { outline: 0 !important; }
	/* Notes have a panel of their own. The page keeps its width while they are open. */
	:root:root { padding-inline-end: 0 !important; min-height: 0 !important; }
	/* A name over a caret covers the line above it. The studio puts a face in the margin. */
	.collaborators-overlay-user-label, .collaborators-overlay-block-label-anchor { display: none !important; }
	.is-root-container [data-studio-noted] { outline: calc(${ws} * 1.3) dashed var(--studio-blue) !important; outline-offset: calc(${ws} * 2) !important; }
	::selection { background: rgb(47 98 214 / .22); }
`});function uue({page:e,preview:t,openTools:n}){let{createSuccessNotice:o}=(0,jK.useDispatch)(zK.store),r=e.path===null?"":e.link,i=(0,FK.useCopyToClipboard)(r,()=>void o((0,oo.__)("Copied the page\u2019s address.","spacepress-admin"),{type:"snackbar"}));return(0,Ft.jsxs)("div",{className:"studio-board__tools",children:[(0,Ft.jsx)(gt,{icon:tp,size:16,label:(0,oo.sprintf)((0,oo.__)("Preview %s","spacepress-admin"),e.title),onClick:t}),r&&(0,Ft.jsx)(gt,{ref:i,icon:Kf,size:16,label:(0,oo.sprintf)((0,oo.__)("Copy the address of %s","spacepress-admin"),e.title)}),(0,Ft.jsx)(vs.DropdownMenu,{icon:VC,label:(0,oo.sprintf)((0,oo.__)("More for %s","spacepress-admin"),e.title),toggleProps:{size:"small",className:"studio-tool"},popoverProps:{className:"studio-menu",placement:"bottom-end"},children:({onClose:s})=>(0,Ft.jsxs)(vs.MenuGroup,{children:[r&&(0,Ft.jsx)(vs.MenuItem,{icon:Zi,iconPosition:"left",onClick:()=>{s(),window.open(e.link,"_blank","noopener")},children:(0,oo.__)("Open live page","spacepress-admin")}),(0,Ft.jsx)(vs.MenuItem,{icon:tp,iconPosition:"left",onClick:()=>{s(),t()},children:(0,oo.__)("Preview","spacepress-admin")}),n&&(0,Ft.jsx)(vs.MenuItem,{icon:nr,iconPosition:"left",onClick:()=>{s(),n()},children:(0,oo.__)("Page settings","spacepress-admin")})]})})]})}function fue({page:e,index:t,copy:n,home:o,width:r,active:i,editorHeight:s,editable:a,unsaved:d,people:c,onHeight:u,open:f,preview:m,openTools:g}){let{body:h}=Sn(),[y,b]=(0,Pl.useState)(M1),x=(0,Pl.useRef)(void 0);(0,Pl.useEffect)(()=>()=>x.current?.(),[]);let w=s??y;return(0,Pl.useEffect)(()=>u(e.key,w),[u,e.key,w]),(0,Ft.jsxs)("section",{className:"studio-board","data-active":i||void 0,style:pue(t,w),"aria-label":e.title,children:[(0,Ft.jsxs)("header",{"aria-current":i?"page":void 0,children:[o&&(0,Ft.jsx)(vs.Icon,{icon:Ji,size:15}),(0,Ft.jsx)("span",{className:"studio-board__name",title:e.title,children:!a&&e.path&&!o?e.path:e.title}),d&&(0,Ft.jsx)(P1,{}),(0,Ft.jsx)(E1,{people:c,page:e.key}),e.path===null&&(0,Ft.jsx)("span",{className:"studio-board__status",children:e.status==="future"?(0,oo.__)("Scheduled","spacepress-admin"):(0,oo.__)("Draft","spacepress-admin")}),a&&(0,Ft.jsx)(uue,{page:e,preview:m,openTools:i?g:void 0})]}),(0,Ft.jsxs)("div",{className:"studio-board__sheet",children:[(0,Ft.jsx)(I1,{page:e,copy:n,editorBody:i?h:null,inert:"true","aria-hidden":!0,style:{width:r,height:y},onLoad:S=>{x.current?.(),x.current=cP(S,b)}}),(!i||!a)&&(0,Ft.jsx)("button",{type:"button",onClick:S=>{let v=S.currentTarget.getBoundingClientRect();f(S.detail?(S.clientY-v.top)/v.height*w:0)},"aria-label":(0,oo.sprintf)((0,oo.__)("Edit %s","spacepress-admin"),e.title)})]})]})}function UK({switcher:e,homePath:t,stage:n,all:o,width:r,live:i,editorHeight:s,copyOf:a,people:d,onHeight:c,open:u,preview:f,openTools:m}){let{pages:g,key:h,unsaved:y}=e,b=(0,Pl.useRef)(new Map),x=w=>((!i||w.key!==h||!b.current.has(w.key))&&b.current.set(w.key,a(w)),b.current.get(w.key)??null);return(0,Ft.jsx)(Ft.Fragment,{children:g.map((w,S)=>(o||w.key===h)&&(0,Ft.jsx)(fue,{page:w,index:o?S:0,copy:x(w),home:w.path!==null&&w.path===t,width:r,active:w.key===h,editorHeight:w.key===h?s:void 0,editable:n.editable,unsaved:y.has(w.key),people:d,onHeight:c,open:v=>u(w,S,v),preview:()=>f(w),openTools:m},w.key))})}var Pl,vs,FK,jK,oo,zK,Ft,pue,WK=p(()=>{"use strict";Pl=l(H(),1),vs=l(nt(),1),FK=l(er(),1),jK=l(Pe(),1),oo=l(Ie(),1);$e();zK=l(ho(),1);T1();bi();N1();dP();us();Ft=l(T(),1),pue=(e,t)=>({"--i":e,"--h":t})});import{errorMessage as mue}from"@spacepress-admin/admin-toolkit";function GK({versions:e,close:t}){let[n]=(0,Rg.useState)(e.draft),[o,r]=(0,Rg.useState)(()=>e.versions.find(({id:u})=>u===n?.id)?.chat??[]),[i,s]=(0,Rg.useState)(!1),[a,d]=(0,Rg.useState)("");if(!n)return null;async function c(){s(!0),d("");try{await(0,$K.default)({path:`/spacepress-admin/v1/reviews/${n.id}/chat`,method:"POST",data:{pages:o}}),await e.reload(),t()}catch(u){d(mue(u,(0,ba.__)("The pages could not be chosen. Try again.","spacepress-admin"))),s(!1)}}return(0,xa.jsxs)(ya.Modal,{title:(0,ba.sprintf)((0,ba.__)("Choose pages of Version %d for a chat","spacepress-admin"),n.number),className:"studio-chat",onRequestClose:t,children:[(0,xa.jsx)("p",{children:(0,ba.__)("The review card in your own chat will have these pages selected. The chat gets their text only when you press \u201CTell the chat\u201D there. Editor notes, names of others and changes after this version are never included.","spacepress-admin")}),a&&(0,xa.jsx)(ya.Notice,{status:"error",isDismissible:!1,children:a}),n.items.map(({id:u,title:f})=>(0,xa.jsx)(ya.CheckboxControl,{__nextHasNoMarginBottom:!0,label:f||(0,ba.__)("(no title)","spacepress-admin"),checked:o.includes(u),disabled:i,onChange:m=>r(m?[...o,u]:o.filter(g=>g!==u))},u)),(0,xa.jsxs)("footer",{children:[(0,xa.jsx)(ya.Button,{variant:"tertiary",onClick:t,children:(0,ba.__)("Cancel","spacepress-admin")}),(0,xa.jsx)(ya.Button,{variant:"primary",isBusy:i,disabled:i,onClick:()=>void c(),children:(0,ba.__)("Use these pages","spacepress-admin")})]})]})}var Rg,$K,ya,ba,xa,qK=p(()=>{"use strict";Rg=l(H(),1),$K=l(so(),1),ya=l(nt(),1),ba=l(Ie(),1),xa=l(T(),1)});import{unlock as gue}from"@spacepress-admin/admin-toolkit";function hue(){let e=(0,ZK.useSelect)(n=>n(A1.store).getSelectedBlockClientIds().join(" "),[]);if(!e||!YK)return null;let t=e.split(" ");return(0,Tt.jsx)("div",{className:"studio-add-note",role:"presentation",onMouseDown:n=>n.preventDefault(),children:(0,Tt.jsx)(YK.Slot,{fillProps:{clientId:t[0],clientIds:t,onClose:()=>{}}})})}function JK({notes:e}){return e.supported?(0,Tt.jsx)(gt,{icon:rC,className:"studio-notes-button",pressed:e.open,onClick:()=>e.setOpen(!e.open),label:e.waiting?(0,qt.sprintf)((0,qt._n)("Notes, %d open","Notes, %d open",e.waiting,"spacepress-admin"),e.waiting):(0,qt.__)("Notes","spacepress-admin"),children:e.waiting>0&&(0,Tt.jsx)("small",{children:e.waiting})}):null}function QK({notes:e,comments:t,room:n}){let[o,r]=(0,KK.useState)("notes");return e.open?(0,Tt.jsxs)("aside",{className:"studio-panel studio-notes","aria-label":(0,qt.__)("Notes and comments","spacepress-admin"),children:[(0,Tt.jsxs)("header",{children:[t?(0,Tt.jsx)(la,{label:(0,qt.__)("Show","spacepress-admin"),value:o,onChange:r,options:[{value:"notes",label:(0,qt.__)("Editor notes","spacepress-admin"),content:(0,qt.__)("Editor notes","spacepress-admin")},{value:"comments",label:(0,qt.__)("Page comments","spacepress-admin"),content:(0,qt.__)("Page comments","spacepress-admin")}]}):(0,Tt.jsx)("strong",{children:(0,qt.__)("Editor notes","spacepress-admin")}),(0,Tt.jsx)(gt,{icon:Us,label:(0,qt.__)("Close notes","spacepress-admin"),onClick:()=>e.setOpen(!1)})]}),o==="comments"&&t?(0,Tt.jsxs)("div",{className:"studio-notes__comments",children:[(0,Tt.jsx)("p",{children:(0,qt.__)("Page comments are about the published page. Everyone with access to its comments can read them. Editor notes are never copied there.","spacepress-admin")}),(0,Tt.jsxs)("a",{className:"studio-action",href:t,target:"_blank",rel:"noopener noreferrer",children:[(0,Tt.jsx)(XK.Icon,{icon:Zi,size:16}),(0,qt.__)("Open page comments","spacepress-admin")]})]}):(0,Tt.jsxs)(Tt.Fragment,{children:[(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("Only people who can edit this page see these.","spacepress-admin")}),e.place==="lost"&&(0,Tt.jsxs)("div",{className:"studio-ask",role:"status",children:[(0,Tt.jsxs)("p",{children:[(0,qt.__)("Needs a new location. What this note was about is no longer on the page.","spacepress-admin"),e.label?` \u201C${e.label}\u201D`:""]}),(0,Tt.jsx)("div",{children:(0,Tt.jsx)("button",{type:"button",className:"studio-action",disabled:!e.reattach,onClick:()=>void e.reattach?.(),children:e.reattach?(0,qt.__)("Attach to what is selected","spacepress-admin"):(0,qt.__)("Select something on the page","spacepress-admin")})})]}),e.react&&e.place==="here"&&e.label&&(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.sprintf)((0,qt.__)("About: %s","spacepress-admin"),e.label)}),e.react&&e.place==="page"&&(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("About the whole page.","spacepress-admin")}),(0,Tt.jsx)(hue,{}),!e.total&&(0,Tt.jsx)("p",{className:"studio-hint",children:(0,qt.__)("No notes yet. Select a block or some words, then add one.","spacepress-admin")}),(0,Tt.jsx)("div",{ref:n,className:"studio-notes__room"})]})]}):null}var KK,A1,XK,ZK,qt,Tt,YK,pP=p(()=>{"use strict";KK=l(H(),1),A1=l(tn(),1),XK=l(nt(),1),ZK=l(Pe(),1),qt=l(Ie(),1);$e();us();Tt=l(T(),1),{NoteIconSlotFill:YK}=gue(A1.privateApis)});function tu(e,t){let n=CSS.escape(t);return e.querySelector(`[data-sp-edit="${n}"], [data-sp-edit-media="${n}"], [data-sp-edit-url="${n}"]`)}function bue(e,{doc:t,Y:n},o){let r=e.select(fP.store),i=r.getBlockName(o),s=t.getMap("document").get("blocks"),a=[...r.getBlockParents(o),o].map(d=>r.getBlockIndex(d));for(let[d,c]of a.entries()){let u=s&&c<s.length?s.get(c):void 0;if(!s||!u)return null;if(d===a.length-1)return i&&u.get("name")===i?{block:n.createRelativePositionFromTypeIndex(s,c),name:i}:null;s=u.get("innerBlocks")}return null}function nX(e,t,n,o){let{Y:r,doc:i}=t,s=r.createAbsolutePositionFromRelativePosition(n,i);if(!s)return null;let a=s.type,d=s.index;if(!(a instanceof r.Array)||!("length"in a)||a.length>0&&!uP(a.get(0))){let m=s.type;for(;m&&!(uP(m)&&m.parent instanceof r.Array);)m=m.parent;if(!m)return null;a=m.parent,d=eX(a,m)}let c=[];for(;;){if(d<0||d>=a.length)return null;c.unshift(d);let m=a.parent;if(!m||!uP(m))break;a=m.parent,d=eX(a,m)}let u=e.select(fP.store),f="";for(let m of c){let g=u.getBlockOrder(f)[m];if(!g)return null;f=g}return o&&u.getBlockName(f)!==o?null:f}function eX(e,t){for(let n=0;n<e.length;n++)if(e.get(n)===t)return n;return-1}function mP(e,t,n,o,r){let i=n?.closest("[data-block]"),s=i?.dataset.block&&bue(e,t,i.dataset.block);if(!i||!s)return null;let a=n.closest(Cg),d=a&&i.contains(a)?a:null,c=(d??i).getBoundingClientRect();return{...s,...d&&{field:Eg(d)},x:tX(o,c.left,c.width),y:tX(r,c.top,c.height)}}function L1(e,t,n,{block:o,name:r,field:i}){let s=nX(e,t,o,r),a=s&&Tg(n,s);return a?i===void 0?a:tu(a,i):null}function Pg(e,t,n){let o=n?.cursorPosition?.relativePosition??n?.cursorStartPosition?.relativePosition??n?.blockPosition;return o?nX(e,t,o):n?.startEndpoint?Pg(e,t,n.startEndpoint):null}function bP(e,{field:t,words:n,length:o}){if(!t)return null;let r=tu(e,t),i=gP(t);if(!i||!n||O1(r)===n)return r;let[,s,,a=""]=i,d=hP(e,s),c=Array.from({length:d},(u,f)=>tu(e,`${s}.${f}${a}`)).filter(u=>O1(u)===n);return c.length?c.length===1?c[0]:null:o===d?r:null}var fP,Cg,Eg,Tg,uP,tX,O1,gP,hP,Ig=p(()=>{"use strict";fP=l(tn(),1),Cg="[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]",Eg=e=>e.getAttribute("data-sp-edit")??e.getAttribute("data-sp-edit-media")??e.getAttribute("data-sp-edit-url")??"";Tg=(e,t)=>e.querySelector(`[data-block="${CSS.escape(t)}"]`);uP=e=>!!e&&typeof e=="object"&&"get"in e&&"parent"in e&&!("insert"in e)&&typeof e.get("name")=="string"&&e.get("innerBlocks")!==void 0;tX=(e,t,n)=>n>0?Math.round(Math.min(1,Math.max(0,(e-t)/n))*1e3)/1e3:0;O1=e=>(e?.textContent??e?.getAttribute("alt")??"").replace(/\s+/g," ").trim().slice(0,200),gP=e=>/^(.*)\.(\d+)(\..*)?$/.exec(e),hP=(e,t)=>new Set(Array.from(e.querySelectorAll("[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]"),n=>Eg(n)).filter(n=>n.startsWith(t+".")).map(n=>n.slice(t.length+1).split(".")[0])).size});function rX(e,t,n,o){let i=e-n,s=(t+24*i)*o,a=Math.exp(-24*o);return[n+(i+s)*a,(t-24*s)*a]}function Sue(e,t,n){let o=e.createRange();for(let r=t.top;r<=t.bottom;r+=n)for(let i=t.left;i<=t.right;i+=n){let s=e.caretPositionFromPoint?.(i,r),a=s?void 0:e.caretRangeFromPoint?.(i,r),d=s?.offsetNode??a?.startContainer,c=s?.offset??a?.startOffset??0;if(d?.nodeType===Node.TEXT_NODE){o.setStart(d,Math.max(0,c-1)),o.setEnd(d,Math.min(d.textContent?.length??0,c+1));for(let u of o.getClientRects())if(i>=u.left&&i<=u.right&&r>=u.top&&r<=u.bottom)return!0}}return!1}function sX({page:e,body:t,stage:n,me:o}){let r=(0,D1.useRef)(null),i=(0,iX.useRegistry)();return(0,D1.useEffect)(()=>{let s=r.current,a=t.ownerDocument.defaultView?.frameElement;if(!s||!a)return;let d=new Map,c=window.matchMedia("(prefers-reduced-motion: reduce)"),u=0,f=0,m=(x,w)=>{let S=nu("studio-pointer",s);S.innerHTML=`<svg width="18" height="20" viewBox="0 0 18 20"><path d="${xue}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" /></svg>`;let v=nu("studio-pointer__name",S),_=nu("studio-beside",s),R=nu("studio-face",_),C=nu("studio-beside__name",_),N=nu("studio-their-field",s);v.textContent=C.textContent=_.title=x,R.textContent=Array.from(x)[0]?.toUpperCase()??"";for(let P of[S,_,N])P.style.setProperty("--person",w),P.style.setProperty("--person-ink",eu(w));return{pointer:S,flag:v,badge:_,label:C,field:N,x:0,y:0,vx:0,vy:0,shown:!1,moved:0,anchor:"",side:null,block:null,since:0}},g=x=>{for(let w of[x.pointer,x.badge,x.field])w.remove()};function h(x){u=0;let w=$o(e),S=w?Ia(e,o):[];for(let[E,O]of d)S.some(F=>F.client===E)||(g(O),d.delete(E));if(!w||!S.length)return;let v=Math.min(.05,f?(x-f)/1e3:.016);f=x;let _=s.getBoundingClientRect(),R=a.getBoundingClientRect(),C=R.width/(a.offsetWidth||1),N=n.getBoundingClientRect(),P=Array.from(n.parentElement?.querySelectorAll(".studio-inspector, .studio-notes")??[],E=>E.getBoundingClientRect()).filter(E=>E.width&&E.top<N.top+200),L=Array.from(n.querySelectorAll(".studio-board"),E=>E.getBoundingClientRect()).filter(E=>E.left>R.right),k=Math.min(N.right,...[...P,...L].map(E=>E.left)),I=k-R.right,A=E=>{let F=(E&&L1(i,w,t,E))?.getBoundingClientRect();return F&&F.width?{left:R.left+F.left*C,top:R.top+F.top*C,width:F.width*C,height:F.height*C}:null},M=new Map;for(let{client:E,info:O,shared:F,selection:V}of S){let B=C1(O.id??E),D=d.get(E);D||d.set(E,D=m(O.name,B));let U=A(F?.pointer);if(U&&F?.pointer){let X=U.left+U.width*F.pointer.x-_.left,Q=U.top+U.height*F.pointer.y-_.top,he=JSON.stringify(F.pointer);if(he!==D.anchor){D.anchor=he,D.moved=x;let ye=D.flag.offsetWidth;D.side=yue.find(([ke,le,Se])=>{let ie=X+_.left+(ke.endsWith("left")?le-ye:le),ue=Q+_.top+Se;if(ie<N.left||ie+ye>k||ue<N.top)return!1;let de=(J,pe)=>[(J-R.left)/C,(pe-R.top)/C],[Y,me]=de(ie,ue),[Z,we]=de(ie+ye,ue+20);return!Sue(t.ownerDocument,{left:Y,top:me,right:Z,bottom:we},5/C)})?.[0]??null,D.pointer.dataset.side=D.side??""}!D.shown||c.matches?Object.assign(D,{x:X,y:Q,vx:0,vy:0,shown:!0}):([D.x,D.vx]=rX(D.x,D.vx,X,v),[D.y,D.vy]=rX(D.y,D.vy,Q,v));let te=D.y<N.top-_.top||D.y>N.bottom-_.top||D.x>N.right-_.left||D.x<0;D.pointer.hidden=te,D.pointer.style.transform=`translate(${D.x}px, ${D.y}px)`,D.pointer.dataset.kind=F.touch?"touch":"mouse",D.pointer.toggleAttribute("data-named",D.side!==null&&x-D.moved<oX),D.pointer.toggleAttribute("data-resting",x-D.moved>wue)}else D.pointer.hidden=!0,D.shown=!1;let $=A(F?.focus);D.field.hidden=!$,$&&Object.assign(D.field.style,{transform:`translate(${$.left-_.left-4}px, ${$.top-_.top-4}px)`,width:$.width+8+"px",height:$.height+8+"px"});let q=Pg(i,w,V),z=q?Tg(t,q)?.getBoundingClientRect():void 0,W=$??(z&&{left:0,top:R.top+z.top*C,width:0,height:z.height*C});if(q!==D.block&&(D.block=q,D.since=x),D.badge.hidden=!W,W){let X=Math.max(N.top+50,Math.min(W.top,N.bottom-30)),Q=W.top+W.height<N.top+50||W.top>N.bottom-20,he=Math.round(W.top),te=M.get(he)??0;M.set(he,te+1),D.badge.hidden=Q,D.badge.dataset.kind=I>=xP?"face":"bar",D.badge.toggleAttribute("data-named",I>=vue&&x-D.since<oX),D.badge.style.transform=I>=xP?`translate(${R.right-_.left+5}px, ${X-_.top+te*24}px)`:`translate(${(I>=6?R.right+2+te*4:Math.max(N.left,R.left-5-te*4))-_.left}px, ${W.top-_.top}px)`,D.badge.style.height=I>=xP?"":W.height+"px"}}u=requestAnimationFrame(h)}let y=()=>{u||=requestAnimationFrame(h)};y();let b=Is(y);return()=>{b(),cancelAnimationFrame(u);for(let x of d.values())g(x)}},[e,t,n,o,i]),(0,aX.jsx)("div",{ref:r,className:"studio-others","aria-hidden":"true"})}var D1,iX,aX,xue,yue,oX,wue,xP,vue,nu,lX=p(()=>{"use strict";D1=l(H(),1),iX=l(Pe(),1);Ig();Sr();Sg();aX=l(T(),1),xue="M1.25 1.25L6.2 17.6L9.3 11.4L15.8 9.8Z",yue=[["below",12,15],["below left",-6,15],["above",12,-21],["above left",-6,-21]],oX=1600,wue=5e3,xP=28,vue=92,nu=(e,t)=>{let n=document.createElement("div");return n.className=e,t.append(n),n}});function dX({people:e,me:t,switcher:n,body:o,live:r,stage:i,index:s}){let a=(0,V1.useRegistry)(),{createInfoNotice:d}=(0,V1.useDispatch)(cX.store),[c,u]=(0,Lo.useState)(null),{pages:f,key:m,open:g,loading:h}=n,y=c?e.find(({user:P})=>P===c.user):void 0,b=(0,Lo.useRef)({name:""});y&&(b.current.name=y.name);let x=(0,Lo.useCallback)(P=>{u(null),P&&d(P,{type:"snackbar",id:"studio-follow"})},[d]),w=(0,Lo.useCallback)((P,L)=>{let k=$o(m),I=k&&Ia(m,t).find(({client:E,info:O})=>(O.id??E)===P);if(!k||!I||!o)return;let{view:A,pointer:M}=I.shared??{};for(let E of L?[A,M]:[M,A]){let O=E&&L1(a,k,o,E)?.getBoundingClientRect();if(E&&O)return O.top+O.height*E.y;let F=Pg(a,k,I.selection),V=F?Tg(o,F)?.getBoundingClientRect():void 0;if(V)return V.top}},[m,t,o,a]);(0,Lo.useEffect)(()=>{c&&!y&&x((0,Ng.sprintf)((0,Ng.__)("%s is not editing any more.","spacepress-admin"),b.current.name))},[c,y,x]);let S=y?.page,v=(0,Lo.useRef)(null);(0,Lo.useEffect)(()=>{if(!c||!S||S===m){v.current=null;return}if(v.current===S)return;let P=f.find(L=>L.key===S);P?(v.current=S,g(P)):h||x((0,Ng.__)("That page is not in this list.","spacepress-admin"))},[c,S,m,f,g,h,x]);let{show:_}=i,R=(0,Lo.useRef)(_);R.current=_,(0,Lo.useEffect)(()=>{if(!c||S!==m||!r)return;let P,L=()=>{let A=w(c.user,c.stay);A===void 0||P!==void 0&&Math.abs(A-P)<24||(P=A,R.current(s,A),c.stay||u(null))};L();let k=c.stay?0:window.setTimeout(()=>u(null),1500),I=Is(L);return()=>{clearTimeout(k),I()}},[c,S,m,r,s,w]);let C=c?.stay?c.user:null,N=i.stage;return(0,Lo.useEffect)(()=>{if(C===null)return;let P=I=>{I instanceof KeyboardEvent&&["Shift","Control","Alt","Meta"].includes(I.key)||x()},L=o?.ownerDocument,k=[window,L].filter(I=>!!I);for(let I of k)I.addEventListener("keydown",P,!0);for(let I of[N,L])for(let A of["wheel","touchmove","pointerdown"])I?.addEventListener(A,P,{capture:!0,passive:!0});return()=>{for(let I of k)I.removeEventListener("keydown",P,!0);for(let I of[N,L])for(let A of["wheel","touchmove","pointerdown"])I?.removeEventListener(A,P,!0)}},[C,o,N,x]),{following:C!==null&&y?y:null,go:({user:P})=>u({user:P,stay:!1}),follow:P=>P?u({user:P.user,stay:!0}):x()}}var Lo,V1,Ng,cX,pX=p(()=>{"use strict";Lo=l(H(),1),V1=l(Pe(),1),Ng=l(Ie(),1),cX=l(ho(),1);Ig();Sr()});import{errorMessage as _ue,unlock as hX}from"@spacepress-admin/admin-toolkit";function bX({on:e,postType:t,postId:n,body:o}){let r=(0,pr.useRegistry)(),{createErrorNotice:i,createSuccessNotice:s}=(0,pr.useDispatch)(gX.store),a=t===uX,d=(0,pr.useSelect)(k=>{let I=e&&k(Mg.store).getPostType(t)?.supports?.editor;return Array.isArray(I)&&I.some(A=>A.notes)},[e,t]),c=(0,pr.useSelect)(k=>k(fX).getActiveComplementaryArea("core")===H1,[])&&e&&d,u=(0,pr.useSelect)(k=>d&&Number(n)?k(Mg.store).getEntityRecords("root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}):null,[d,n]);(0,zn.useEffect)(()=>{if(!d||!Number(n))return;let k=`${t}/${n}`,I=new Map,A=!0,M=()=>{let E=!1;for(let{client:O,shared:F}of Ia(k,void 0))E||=!A&&F?.notes!==void 0&&I.get(O)!==F.notes,I.set(O,F?.notes);A=!1,E&&r.dispatch(Mg.store).invalidateResolution("getEntityRecords",["root","comment",{post:Number(n),type:"note",status:"all",per_page:-1}])};return M(),Is(M)},[d,t,n,r]);let f=(0,zn.useMemo)(()=>(u??[]).filter(({parent:k,status:I})=>!k&&I!=="trash"),[u]),m=f.filter(({status:k})=>k==="hold").length,g=(0,pr.useSelect)(k=>hX(k(j1.store)).getSelectedNote?.(),[]),h=(0,zn.useCallback)(k=>{let I=r.dispatch(fX);k?I.enableComplementaryArea("core",H1):I.disableComplementaryArea("core")},[r]),y=(0,zn.useCallback)((k,I,A=!1)=>{let M=r.dispatch(Ss.store);M.__unstableMarkNextChangeAsNotPersistent({history:"ignore"}),M.updateBlockAttributes(k,I),A||M.__unstableMarkLastChangeAsPersistent()},[r]);(0,zn.useEffect)(()=>{if(!e||!d||a||!o)return;let k=r.select(Ss.store),I=()=>{let E=new Map,O=k.getClientIdsWithDescendants();for(let F of O)for(let V of ou(k.getBlockAttributes(F)))E.set(V,[...E.get(V)??[],F]);return{ids:new Set(O),found:E}},A=I(),M=k.getBlocks();return r.subscribe(()=>{if(k.getBlocks()===M)return;M=k.getBlocks();let E=A;A=I();for(let[O,F]of A.found){let V=F.filter(U=>E.ids.has(U));if(!V.length||V.length===F.length)continue;let B=F.filter(U=>mX(k.getBlockAttributes(U),O)),D=B.some(U=>V.includes(U))||!B.length?V:B;for(let U of F){if(D.includes(U))continue;let $=k.getBlockAttributes(U),q=Object.fromEntries(Object.entries($).flatMap(([z,W])=>z!=="metadata"&&mX({value:W},O)?[[z,String(W).replace(new RegExp(`<mark[^>]*data-id="${O}"[^>]*>(.*?)</mark>`,"gs"),"$1")]]:[]));y(U,{...q,metadata:yP($,ou($).filter(z=>z!==O))})}}},Ss.store)},[e,d,a,o,r,y]);let b=(0,pr.useSelect)(k=>a?k(Ss.store).getBlockOrder()[0]??null:null,[a]),x=(0,pr.useSelect)(k=>b?ou(k(Ss.store).getBlockAttributes(b)).join():"",[b]);(0,zn.useEffect)(()=>{if(!e||!b||!u||!o)return;let k=f.map(({id:A})=>A),I=r.select(Ss.store).getBlockAttributes(b);I&&ou(I).join()!==k.join()&&y(b,{metadata:yP(I,k)},!0),h1(r,uX,n)},[e,b,u,o,f,x,r,y,n]);let[w,S]=(0,zn.useState)(null);(0,zn.useEffect)(()=>{let k=o?.ownerDocument;if(!e||!a||!k)return S(null);let I=A=>{let M=A.target.closest?.(Cg);S(M?Eg(M):null)};return k.addEventListener("click",I,!0),()=>k.removeEventListener("click",I,!0)},[e,a,o]),(0,zn.useEffect)(()=>{if(!(!e||!a||!o))return Ag=()=>{let k=w?tu(o,w):null,I=k&&Eg(k);if(!I)return null;let A=gP(I);return{field:I,words:O1(k),label:k.getAttribute("aria-label")?.slice(0,200)||void 0,...A&&{length:hP(o,A[1])}}},()=>{Ag=null}},[e,a,o,w]);let v=f.find(({id:k})=>k===g),_=v?.meta?._sp_note_target,R=(0,pr.useSelect)(k=>{let I=k(Ss.store);return v&&!a?I.getClientIdsWithDescendants().some(A=>ou(I.getBlockAttributes(A)).includes(v.id)):!0},[v,a]),C=(0,zn.useRef)(null),N=v?a?_?.field?o&&bP(o,_)?"here":"lost":"page":R?"here":"lost":null;(0,zn.useEffect)(()=>{if(!c||!a||!o||!_&&!w)return;let k=()=>{let A=_?bP(o,_):tu(o,w);A!==C.current&&(C.current?.removeAttribute("data-studio-noted"),A?.setAttribute("data-studio-noted",""),C.current=A)};k();let I=new MutationObserver(k);return I.observe(o,{childList:!0,subtree:!0}),()=>{I.disconnect(),C.current?.removeAttribute("data-studio-noted"),C.current=null}},[c,a,o,_,w]);let P=(0,pr.useSelect)(k=>k(Ss.store).getSelectedBlockClientId(),[]),L=(0,zn.useCallback)(async()=>{if(!(!v||!P))try{if(a){let k=Ag?.();if(!k?.field)throw new Error((0,B1.__)("Choose the text or picture on the page first.","spacepress-admin"));await r.dispatch(Mg.store).saveEntityRecord("root","comment",{id:v.id,meta:{_sp_note_target:k}},{throwOnError:!0})}else{let k=r.select(Ss.store).getBlockAttributes(P);y(P,{metadata:yP(k,[...ou(k),v.id])})}s((0,B1.__)("The note is attached here now.","spacepress-admin"),{type:"snackbar",id:"studio-note"})}catch(k){i(_ue(k,(0,B1.__)("The note could not be attached. It is still in the list.","spacepress-admin")),{type:"snackbar",id:"studio-note"})}},[v,P,a,r,y,i,s]);return{supported:d,open:c,setOpen:h,waiting:m,total:f.length,react:a,place:N,label:_?.label??_?.words,reattach:P&&(!a||w)?L:null}}var zn,F1,Ss,Mg,pr,j1,B1,gX,H1,uX,fX,ou,yP,mX,kue,Rue,Ag,xX=p(()=>{"use strict";zn=l(H(),1),F1=l(so(),1),Ss=l(tn(),1),Mg=l(wt(),1),pr=l(Pe(),1),j1=l($r(),1),B1=l(Ie(),1),gX=l(ho(),1);Ig();Sr();ug();H1="edit-post/collab-history-sidebar",uX="sp_tsx_page",{interfaceStore:fX}=hX(j1.privateApis),ou=e=>{let t=e?.metadata?.noteId;return(Array.isArray(t)?t:[t]).map(Number).filter(n=>n>0)},yP=({metadata:e},t)=>{let{noteId:n,...o}=e??{},r={...o,...t.length&&{noteId:t}};return Object.keys(r).length?r:void 0},mX=(e,t)=>Object.values(e??{}).some(n=>n!==null&&["string","object"].includes(typeof n)&&new RegExp(`<mark[^>]*data-id="${t}"`).test(String(n))),kue=/,"metadata":\{"noteId":\[[\d,]*\]\}|"metadata":\{"noteId":\[[\d,]*\]\},?/g,Rue=e=>e.replace(kue,"");F1.default.use((e,t)=>{let n=e.data;return t(typeof n?.content=="string"&&/^\/?wp\/v2\/sp-tsx-pages\/\d+/.test(e.path??"")?{...e,data:{...n,content:Rue(n.content)}}:e)});Ag=null;F1.default.use((e,t)=>{let n=e.data,o=Ag&&e.method==="POST"&&e.path?.startsWith("/wp/v2/comments")&&n?.type==="note"&&!n.parent&&!n.id?Ag():null;return t(o?{...e,data:{...n,meta:{...n.meta,_sp_note_target:o}}}:e)});F1.default.use((e,t)=>{let n=t(e);return e.method&&e.method!=="GET"&&e.path?.startsWith("/wp/v2/comments")&&n.then(vI,()=>{}),n})});function vX({on:e,page:t,body:n,stage:o}){let r=(0,wX.useRegistry)();(0,yX.useEffect)(()=>{let i=n?.ownerDocument,s=i?.defaultView,a=s?.frameElement;if(!e||!i||!s||!a||!o)return;let d=null,c=0,u=0,f=0,m={pointer:"null",view:"null",focus:"null"},g=(L,k,I=!1)=>{let A=JSON.stringify(k);m[L]!==A&&(m[L]=A,w0({[L]:k,...L==="pointer"&&{touch:I||void 0}}))},h=(L,k)=>{let I=$o(t),A=a.getBoundingClientRect(),M=A.width/(a.offsetWidth||1),E={x:(L-A.left)/M,y:(k-A.top)/M};return I?mP(r,I,i.elementFromPoint(E.x,E.y),E.x,E.y):null},y=(L,k)=>{for(let I of[0,16,-16,40,-40,90]){let A=h(L,k+I);if(A)return A}return null},b=()=>{u=0,g("pointer",d&&y(d.x,d.y),c>0)},x=()=>{u||=window.setTimeout(b,Cue)},w=L=>{let k=a.getBoundingClientRect(),I=k.width/(a.offsetWidth||1),A=L.pointerType==="touch";A&&L.type==="pointermove"||(d={x:k.left+L.clientX*I,y:k.top+L.clientY*I},clearTimeout(c),c=A?window.setTimeout(S,Tue):0,x())},S=()=>{d=null,c=0,clearTimeout(u),u=0,g("pointer",null)},v=L=>{!L.relatedTarget&&L.pointerType!=="touch"&&S()},_=()=>{document.visibilityState==="hidden"&&S()},R=()=>{let L=i.activeElement?.closest(Cg),k=$o(t);g("focus",L&&k?mP(r,k,L,0,0):null)},C=()=>{f=0;let L=o.getBoundingClientRect(),k=a.getBoundingClientRect();g("view",y(k.left+k.width/2,L.top+L.height/3))},N=()=>{d&&x(),f||=window.setTimeout(C,Eue)};i.addEventListener("pointermove",w,{passive:!0}),i.addEventListener("pointerdown",w,{passive:!0}),i.addEventListener("pointerout",v),i.addEventListener("visibilitychange",_),i.addEventListener("focusin",R),i.addEventListener("focusout",R),o.addEventListener("scroll",N,{passive:!0}),s.addEventListener("blur",S);let P=new ResizeObserver(N);return P.observe(a),N(),R(),()=>{clearTimeout(u),clearTimeout(c),clearTimeout(f),i.removeEventListener("pointermove",w),i.removeEventListener("pointerdown",w),i.removeEventListener("pointerout",v),i.removeEventListener("visibilitychange",_),i.removeEventListener("focusin",R),i.removeEventListener("focusout",R),o.removeEventListener("scroll",N),s.removeEventListener("blur",S),P.disconnect(),w0({pointer:null,touch:void 0,focus:null,view:null})}},[e,t,n,o,r])}var yX,wX,Cue,Eue,Tue,SX=p(()=>{"use strict";yX=l(H(),1),wX=l(Pe(),1);Ig();Sr();Cue=80,Eue=250,Tue=1500});import{useNavigate as Pue}from"@wordpress/route";function RX({close:e}){let t=Pue(),[n,o]=(0,z1.useState)([]);return(0,z1.useEffect)(()=>{let r=new AbortController;return(0,_X.default)({path:"/spacepress-admin/v1/reviews",signal:r.signal}).then(i=>{Array.isArray(i)&&o(i)},()=>{}),()=>r.abort()},[]),n.length?(0,wP.jsx)(U1.MenuGroup,{label:(0,kX.__)("Shared for review","spacepress-admin"),children:n.map(({id:r,title:i,author:s})=>(0,wP.jsx)(U1.MenuItem,{info:s,onClick:()=>{e(),t({to:"/reviews/"+r})},children:i},r))}):null}var z1,_X,U1,kX,wP,CX=p(()=>{"use strict";z1=l(H(),1),_X=l(so(),1),U1=l(nt(),1),kX=l(Ie(),1),wP=l(T(),1)});import{ScreenBody as Iue}from"@spacepress-admin/screens";import{useNavigate as Nue}from"@wordpress/route";function SP({label:e,children:t}){return(0,Te.jsx)(Pt.NavigableMenu,{role:"menu","aria-label":e,children:t})}function Mue({draft:e,live:t,unsaved:n,versions:o,hold:r,open:i}){if(r==="access")return{state:"held",label:(0,fe.__)("No access","spacepress-admin"),info:(0,fe.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin")};if(r==="reconnecting")return{state:"held",label:(0,fe.__)("Reconnecting","spacepress-admin"),info:(0,fe.__)("Your changes are still here. They can be saved once the others have them.","spacepress-admin")};if(r==="locked")return{state:"held",label:(0,fe.__)("Saving paused","spacepress-admin"),info:(0,fe.__)("This page cannot be saved now. Your changes are still here.","spacepress-admin")};if(r)return{state:"held",label:(0,fe.__)("Syncing\u2026","spacepress-admin"),info:(0,fe.__)("Getting the latest changes. Yours are still here.","spacepress-admin")};let s=e&&o.find(({id:a})=>a===e.id);return n?{state:"unsaved",label:(0,fe.__)("Unsaved","spacepress-admin"),info:[e&&(s?(0,fe.sprintf)((0,fe.__)("Changed since Version %1$d, saved by %2$s.","spacepress-admin"),e.number,s.author):(0,fe.sprintf)((0,fe.__)("Changed since Version %d.","spacepress-admin"),e.number)),i.some(Rn)?(0,fe.__)("Editors can see these changes. Visitors see the published pages.","spacepress-admin"):(0,fe.__)("Only you see these changes until you save a version.","spacepress-admin")].filter(Boolean).join(" ")}:e?{state:"saved",label:(0,fe.sprintf)((0,fe.__)("Unpublished \xB7 Version %d","spacepress-admin"),e.number),info:[s&&(0,fe.sprintf)((0,fe.__)("Saved by %1$s, %2$s.","spacepress-admin"),s.author,PX(s.createdAt)),(0,fe.__)("Editors can see it. Visitors see the published pages.","spacepress-admin")].filter(Boolean).join(" ")}:{state:"live",label:(0,fe.__)("Published","spacepress-admin"),info:t?(0,fe.sprintf)((0,fe.__)("Version %d is what visitors see.","spacepress-admin"),t):(0,fe.__)("This is what visitors see.","spacepress-admin")}}function Aue(e=[]){let t=e.length-2;return t>1?(0,fe.sprintf)((0,fe.__)("%1$s and %2$d more","spacepress-admin"),e.slice(0,2).join(", "),t):e.join(", ")}function Oue({versions:e,liveUrl:t,narrow:n,chat:o,children:r}){let i=Nue(),{draft:s,live:a,unsaved:d,versions:c}=e,u=s?.number??a,f=!!s&&c.find(({id:S})=>S===s.id)?.mine,m=d?"unsaved":s?"saved":"live",g={unsaved:(0,fe.__)("Unsaved","spacepress-admin"),saved:(0,fe.__)("Unpublished","spacepress-admin"),live:(0,fe.__)("Live","spacepress-admin")}[m],h={unsaved:s?(0,fe.sprintf)((0,fe.__)("Changed since Version %d. Visitors see the live pages.","spacepress-admin"),s.number):(0,fe.__)("Only you see these changes.","spacepress-admin"),saved:(0,fe.sprintf)((0,fe.__)("Version %d has been saved. Visitors see the live pages.","spacepress-admin"),u??0),live:u?(0,fe.sprintf)((0,fe.__)("Version %d is what visitors see.","spacepress-admin"),u):(0,fe.__)("This is what visitors see.","spacepress-admin")}[m],{state:y,label:b,info:x}=e.shared||e.hold==="access"?Mue(e):{state:m,label:g,info:h},w=()=>window.open(t,"_blank","noopener");return(0,Te.jsxs)(Hp,{label:(0,fe.__)("Version","spacepress-admin"),className:"studio-version",children:[(0,Te.jsx)(Pt.Dropdown,{popoverProps:{...vP,placement:"bottom-end"},renderToggle:({isOpen:S,onToggle:v})=>(0,Te.jsxs)("button",{type:"button",className:"studio-text",onClick:v,"aria-haspopup":"true","aria-expanded":S,"aria-label":`${b}. ${x}`,children:[(0,Te.jsx)("i",{className:"studio-status","data-state":y}),(0,Te.jsx)("span",{children:n&&y==="saved"?EX(u??0):b}),(0,Te.jsx)(Pt.Icon,{icon:tr,size:16})]}),renderContent:({onClose:S})=>(0,Te.jsx)(SP,{label:(0,fe.__)("Page versions","spacepress-admin"),children:(0,Te.jsxs)(Pt.MenuGroup,{label:x,children:[c.map(v=>(0,Te.jsx)(Pt.MenuItem,{info:[v.number===a?(0,fe.__)("Live","spacepress-admin"):v.state==="published"?(0,fe.__)("Published earlier","spacepress-admin"):(0,fe.__)("Not published","spacepress-admin"),v.author,PX(v.createdAt),e.shared&&Aue(v.pages)].filter(Boolean).join(", "),onClick:()=>{S(),i({to:"/reviews/"+v.id})},children:EX(v.number)},v.id)),f&&(0,Te.jsx)(Pt.MenuItem,{onClick:()=>{S(),o()},children:(0,fe.__)("Choose pages for a chat","spacepress-admin")}),n&&t&&(0,Te.jsx)(Pt.MenuItem,{icon:Zi,iconPosition:"left",onClick:()=>{S(),w()},children:(0,fe.__)("View live page","spacepress-admin")}),!c.length&&(0,Te.jsx)("p",{className:"studio-hint",children:(0,fe.__)("Save a version to keep changes to several pages without showing them to visitors.","spacepress-admin")})]})})}),r,t&&!n&&(0,Te.jsx)(gt,{icon:QC,label:(0,fe.__)("View live page","spacepress-admin"),onClick:w})]})}function Lue({versions:e,homeUrl:t}){let{undo:n,redo:o}=(0,ru.useDispatch)(Og.store),{hasUndo:r,hasRedo:i}=(0,ru.useSelect)(w=>({hasUndo:w(Og.store).hasUndo(),hasRedo:w(Og.store).hasRedo()}),[]),{unsaved:s,busy:a,draft:d,announced:c,save:u,review:f,dismiss:m}=e,g=!!e.hold,h=(0,Kc.useRef)(null),y=(0,Kc.useRef)(null);(0,Kc.useEffect)(()=>{c&&y.current?.focus({preventScroll:!0})},[c]);let b=a==="save"?(0,fe.__)("Saving","spacepress-admin"):a==="publish"?(0,fe.__)("Publishing","spacepress-admin"):s?(0,fe.__)("Save Version","spacepress-admin"):d?(0,fe.__)("Review & publish","spacepress-admin"):c?(0,fe.__)("Live","spacepress-admin"):(0,fe.__)("Save Version","spacepress-admin"),x=()=>t&&window.open(t,"_blank","noopener");return(0,Te.jsxs)("div",{ref:h,className:"studio-save",children:[(0,Te.jsxs)(Hp,{label:(0,fe.__)("Changes","spacepress-admin"),children:[(0,Te.jsx)(gt,{icon:h5,label:(0,fe.__)("Undo","spacepress-admin"),disabled:!r,onClick:()=>void n()}),(0,Te.jsx)(gt,{icon:ZC,label:(0,fe.__)("Redo","spacepress-admin"),disabled:!i,onClick:()=>void o()}),(0,Te.jsx)("span",{className:"studio-rule"}),(0,Te.jsxs)("div",{className:"studio-split","data-state":g&&!a?void 0:a||s||d?"on":c?"live":void 0,children:[(0,Te.jsx)("button",{type:"button","aria-busy":!!a,disabled:!!a||g&&(s||!!d)||!s&&!d&&!c,onClick:w=>{w.detail<2&&(s?u():d?f():x())},children:b}),(0,Te.jsx)(Pt.Dropdown,{popoverProps:{...vP,placement:"bottom-end"},renderToggle:({isOpen:w,onToggle:S})=>(0,Te.jsx)("button",{type:"button","aria-label":(0,fe.__)("More ways to save","spacepress-admin"),"aria-haspopup":"true","aria-expanded":w,disabled:!!a,onClick:S,children:(0,Te.jsx)(Pt.Icon,{icon:tr,size:16})}),renderContent:({onClose:w})=>(0,Te.jsxs)(SP,{label:(0,fe.__)("More ways to save","spacepress-admin"),children:[(0,Te.jsx)(Pt.MenuItem,{icon:Vr,iconPosition:"left",disabled:g||!s&&!d,onClick:()=>{w(),f()},children:s?(0,fe.__)("Save and review to publish","spacepress-admin"):(0,fe.__)("Review & publish","spacepress-admin")}),(0,Te.jsx)(Pt.MenuItem,{icon:Zi,iconPosition:"left",disabled:!t,onClick:()=>{w(),x()},children:(0,fe.__)("Open Live Space","spacepress-admin")})]})})]})]}),c&&(0,Te.jsxs)(Pt.Popover,{anchor:h.current,placement:"bottom-end",offset:6,className:"studio-live",onClose:m,focusOnMount:!1,children:[(0,Te.jsxs)("div",{role:"status",children:[(0,Te.jsx)("strong",{children:(0,fe.sprintf)((0,fe.__)("Version %d is live","spacepress-admin"),c.number)}),(0,Te.jsx)("p",{children:c.hidden.length?(0,fe.sprintf)((0,fe.__)("Visitors cannot open these, because they are not public: %s","spacepress-admin"),c.hidden.join(", ")):(0,fe.__)("This is what visitors see.","spacepress-admin")})]}),(0,Te.jsx)("button",{ref:y,type:"button",className:"studio-action",onClick:x,children:(0,fe.__)("Open","spacepress-admin")})]})]})}function IX({data:e,setData:t,back:n,previewing:o,setPreviewing:r,phone:i,setPhone:s,outline:a,setOutline:d,all:c,setAll:u,many:f,narrow:m,versions:g,liveUrl:h,shareable:y,share:b,openTools:x,people:w,pages:S,follow:v,notes:_,chat:R}){let C=(0,ru.useSelect)(M=>M(Og.store).getEntityRecord("root","__unstableBase",void 0),[]),P=(0,ru.useSelect)(M=>M(Oe).getMenuItems(),[]).filter(M=>/^\/screens\/[a-z0-9][a-z0-9-]*$/.test(M.to)&&M.id==="screen-"+M.to.slice(9)),[L,k]=(0,Kc.useState)(null),I=P.find(M=>M.id===L),A=(0,TX.decodeEntities)(C?.name??"")||(0,fe.__)("Pages","spacepress-admin");return(0,Te.jsxs)("header",{className:"studio-header",role:"region","aria-label":(0,fe.__)("Space Canvas","spacepress-admin"),children:[(0,Te.jsxs)(Hp,{label:(0,fe.__)("Space","spacepress-admin"),className:"studio-space",children:[n,(0,Te.jsx)(Pt.Dropdown,{popoverProps:vP,renderToggle:({isOpen:M,onToggle:E})=>(0,Te.jsxs)("button",{type:"button",className:"studio-text",onClick:E,"aria-haspopup":"true","aria-expanded":M,"aria-label":A,children:[(0,Te.jsx)("span",{children:A}),(0,Te.jsx)(Pt.Icon,{icon:tr,size:16})]}),renderContent:({onClose:M})=>{let E=O=>()=>{M(),O()};return(0,Te.jsxs)(SP,{label:A,children:[(0,Te.jsxs)(Pt.MenuGroup,{label:(0,fe.__)("Space Canvas","spacepress-admin"),children:[f&&(0,Te.jsx)(Pt.MenuItem,{icon:nm,iconPosition:"left",onClick:E(()=>u(!c)),children:c?(0,fe.__)("Edit one page","spacepress-admin"):(0,fe.__)("Show all pages","spacepress-admin")}),(0,Te.jsx)(Pt.MenuItem,{icon:n5,iconPosition:"left",disabled:!y,onClick:E(b),children:(0,fe.__)("Share for review","spacepress-admin")}),(0,Te.jsx)(Pt.MenuItem,{icon:nr,iconPosition:"left",onClick:E(x),children:(0,fe.__)("Editing tools","spacepress-admin")})]}),P.length>0&&(0,Te.jsx)(Pt.MenuGroup,{label:(0,fe.__)("Data","spacepress-admin"),children:P.map(O=>(0,Te.jsx)(Pt.MenuItem,{onClick:E(()=>k(O.id)),children:O.label},O.id))}),(0,Te.jsx)(RX,{close:M})]})}}),(0,Te.jsx)(gt,{icon:aC,label:(0,fe.__)("Pages and sections","spacepress-admin"),pressed:a,"data-studio-outline":!0,disabled:o||e,onClick:()=>d(!a)})]}),(0,Te.jsxs)("div",{className:"studio-modes",children:[(0,Te.jsx)(Hp,{label:(0,fe.__)("Mode","spacepress-admin"),children:(0,Te.jsx)(la,{label:(0,fe.__)("Mode","spacepress-admin"),value:o?"preview":e?"data":"edit",onChange:M=>{t?.(M==="data"),r(M==="preview")},options:[{value:"edit",label:(0,fe.__)("Edit","spacepress-admin"),content:(0,fe.__)("Edit","spacepress-admin")},...t?[{value:"data",label:(0,fe.__)("Data","spacepress-admin"),content:(0,fe.__)("Data","spacepress-admin")}]:[],{value:"preview",label:(0,fe.__)("Preview","spacepress-admin"),content:(0,fe.__)("Preview","spacepress-admin")}]})}),(0,Te.jsxs)(Hp,{label:(0,fe.__)("Screen size","spacepress-admin"),className:"studio-sizes",children:[(0,Te.jsx)(gt,{icon:Hq,label:(0,fe.__)("Desktop","spacepress-admin"),pressed:!i,onClick:()=>s(!1)}),(0,Te.jsx)(gt,{icon:DC,label:(0,fe.__)("Phone","spacepress-admin"),pressed:i,onClick:()=>s(!0)})]})]}),(0,Te.jsx)("span",{className:"studio-space-between"}),g.supported&&(0,Te.jsxs)(Oue,{versions:g,liveUrl:h,narrow:m,chat:R,children:[(0,Te.jsx)(OK,{people:w,pages:S,following:v.following?.user??null,go:v.go,follow:v.follow}),!o&&!e&&(0,Te.jsx)(JK,{notes:_})]}),I&&(0,Te.jsx)(Pt.Modal,{title:I.label,size:"large",onRequestClose:()=>k(null),children:(0,Te.jsx)(Iue,{id:I.to.slice(9),host:"spacepress-admin",frame:(M,E)=>(0,Te.jsxs)("div",{className:"spacepress-admin-screen-page",children:[M?.description&&(0,Te.jsx)("p",{children:M.description}),E]})},I.id)}),(0,Te.jsx)(Lue,{versions:g,homeUrl:C?.home})]})}var Kc,Pt,Og,ru,TX,fe,Te,vP,EX,PX,NX=p(()=>{"use strict";Kc=l(H(),1),Pt=l(nt(),1),Og=l(wt(),1),ru=l(Pe(),1),TX=l(dv(),1),fe=l(Ie(),1);$e();eo();CX();Sr();pP();T1();us();Te=l(T(),1),vP={placement:"bottom-start",offset:6,className:"studio-menu"};EX=e=>(0,fe.sprintf)((0,fe.__)("Version %d","spacepress-admin"),e);PX=e=>new Date(e).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})});function iu(e,t,n){let[o,...r]=t,i={...e},s=r.length?iu(i[o],r,n):n;return s===void 0?delete i[o]:i[o]=s,Object.keys(i).length?i:void 0}function MX(e){let n=Object.values((0,ur.getBlockType)(e)?.attributes??{}).some(({type:o})=>o==="rich-text");return{text:n,size:n&&(0,ur.hasBlockSupport)(e,"typography.fontSize"),weight:n&&(0,ur.hasBlockSupport)(e,"typography.__experimentalFontWeight"),align:e!=="core/image"&&(0,ur.hasBlockSupport)(e,"typography.textAlign"),color:(0,ur.hasBlockSupport)(e,"color")&&(0,ur.hasBlockSupport)(e,"color.text",!0),background:(0,ur.hasBlockSupport)(e,"color")&&(0,ur.hasBlockSupport)(e,"color.background",!0),picture:e==="core/group"&&(0,ur.hasBlockSupport)(e,"background.backgroundImage"),corners:(0,ur.hasBlockSupport)(e,"__experimentalBorder.radius"),vertical:_P(e,"spacing.padding","top"),sides:_P(e,"spacing.padding","left"),gap:_P(e,"spacing.margin","bottom")}}function AX(e){let t=window.wp?.richText;if(!t)return null;let n=t.create({html:e}),o=RP.find(r=>n.text.startsWith(r+" "));return{current:o,replace:r=>t.toHTMLString({value:t.insert(n,t.create({html:r?r+" ":""}),0,o?o.length+1:0)})}}function CP(e,t){let n=window.wp?.richText;if(!n)return null;let o=n.create({html:e}),r=t&&t.start!==t.end?t.start:0,i=t&&t.start!==t.end?t.end:o.text.length,s=a=>n.getActiveFormat({...o,start:r,end:i},a);return{active:s,toggle:(a,d)=>n.toHTMLString({value:!d&&s(a)?n.removeFormat(o,a,r,i):n.applyFormat(o,{type:a,...d&&{attributes:d}},r,i)})}}var ur,Lg,_P,kP,wa,RP,OX=p(()=>{"use strict";ur=l(wi(),1);Lg=(e,t)=>t.reduce((n,o)=>n?.[o],e),_P=(e,t,n)=>{let o=(0,ur.hasBlockSupport)(e,t)&&Lg(window.wp?.blocks?.getBlockType(e)?.supports,t.split("."));return Array.isArray(o)?o.includes(n)||o.includes(n==="top"||n==="bottom"?"vertical":"horizontal"):!!o};kP=(e,t)=>e.querySelector(":scope > .sp-inline-preview > *")||t==="core/button"&&e.querySelector(".wp-block-button__link")||t==="core/image"&&e.querySelector("img")||e,wa={bold:"core/bold",italic:"core/italic",link:"core/link"},RP=["\u2192","\u2197","\u2713","\u2605","\u2665","\u25CF"]});function Dg(e){let t=/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/.exec(e);return!t||Number(t[4]??1)<.9?null:"#"+t.slice(1,4).map(n=>Math.round(Number(n)).toString(16).padStart(2,"0")).join("")}function DX(e){let t=e.ownerDocument.defaultView,n=new Map,o=(a,d)=>{a&&n.set(a,(n.get(a)??0)+d)};for(let a of Array.from(e.querySelectorAll("[data-sp-layout] *, .is-root-container *")).slice(0,Due)){let d=a.getBoundingClientRect();if(!d.width||!d.height||!t||a.closest(Vue))continue;let c=t.getComputedStyle(a);o(Dg(c.backgroundColor),Math.sqrt(d.width*d.height)),Array.from(a.childNodes).some(u=>u.nodeType===Node.TEXT_NODE&&u.nodeValue?.trim())&&o(Dg(c.color),parseFloat(c.fontSize)*8)}for(let a of e.ownerDocument.querySelectorAll('link[rel="stylesheet"]:not([id])'))try{for(let d of a.sheet?.cssRules??[])for(let[c]of d.cssText.matchAll(/rgb\([^)]*\)|#[\da-f]{6}\b/gi))o(c.startsWith("#")?c.toLowerCase():Dg(c),1)}catch{}let r=(a,d)=>[1,3,5].every(c=>Math.abs(parseInt(a.slice(c,c+2),16)-parseInt(d.slice(c,c+2),16))<10),i=[];for(let[a]of Array.from(n).sort((d,c)=>c[1]-d[1]))i.some(d=>r(d,a))||i.push(a);let s=i.slice(0,LX);return s.includes("#ffffff")||s.splice(LX-1,1,"#ffffff"),s}function TP({label:e,value:t,colors:n,none:o,onChange:r}){let i=t!==null&&!n.includes(t);return(0,Il.jsxs)("div",{role:"group","aria-label":e,className:"studio-swatches",children:[o&&(0,Il.jsx)("button",{type:"button",className:"is-none","aria-label":(0,EP.__)("None","spacepress-admin"),"aria-pressed":t===null,onClick:()=>r(void 0)}),n.map(s=>(0,Il.jsx)("button",{type:"button","aria-label":s,"aria-pressed":t===s,style:{background:s},onClick:()=>r(s)},s)),(0,Il.jsx)(W1.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,Il.jsx)("button",{type:"button",className:"is-custom","aria-label":(0,EP.__)("Another color","spacepress-admin"),"aria-pressed":i,"aria-expanded":s,onClick:a}),renderContent:()=>(0,Il.jsx)(W1.ColorPicker,{color:t??"#ffffff",onChange:r})})]})}var W1,EP,Il,Due,Vue,LX,VX=p(()=>{"use strict";W1=l(nt(),1),EP=l(Ie(),1),Il=l(T(),1),Due=400,Vue='.block-list-appender, [class*="components-"], .editor-visual-editor__post-title-wrapper',LX=5});function Nl({label:e,children:t}){return(0,be.jsxs)("div",{className:"studio-row",children:[(0,be.jsx)("span",{"aria-hidden":"true",children:e}),(0,be.jsx)("div",{children:t})]})}function Vg({label:e,value:t,min:n=0,max:o,onChange:r}){let[i,s]=(0,wo.useState)(null),a=Math.max(o,t),d=()=>{i!==null&&i.trim()!==""&&Number.isFinite(Number(i))&&r(Math.max(n,Math.round(Number(i)))),s(null)};return(0,be.jsx)(Nl,{label:e,children:(0,be.jsxs)("div",{className:"studio-length",children:[(0,be.jsx)("input",{type:"range","aria-label":e,min:n,max:a,value:t,style:{"--at":(t-n)/(a-n||1)},onChange:c=>r(Number(c.target.value))}),(0,be.jsx)("input",{type:"text",inputMode:"numeric","aria-label":e+", "+(0,Be.__)("pixels","spacepress-admin"),value:i??String(t),onChange:c=>s(c.target.value),onBlur:d,onKeyDown:c=>{c.key==="Enter"&&d()}})]})})}function Bue({clientId:e,name:t,attributes:n,update:o}){let r=t==="core/button"?"text":"content",i=(0,Xc.useSelect)(g=>{let h=g(Ri.store).getSelectionStart(),y=g(Ri.store).getSelectionEnd();return h.clientId===e&&y.clientId===e&&h.attributeKey===r&&h.offset!==void 0&&y.offset!==void 0?{start:Math.min(h.offset,y.offset),end:Math.max(h.offset,y.offset)}:null},[e,r]),[s,a]=(0,wo.useState)(null),d=String(n[r]??""),c=CP(d,i);if(!c||!HX(t,r))return null;let u=t==="core/button",f=u?String(n.url??""):c.active(wa.link)?.attributes?.url??"",m=g=>{if(u)return o({url:g});let h=CP(d,s);g?o({[r]:h.toggle(wa.link,{url:g})}):h.active(wa.link)&&o({[r]:h.toggle(wa.link)})};return(0,be.jsx)(Nl,{label:(0,Be.__)("Words","spacepress-admin"),children:(0,be.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Words","spacepress-admin"),className:"studio-segments is-free",onMouseDown:g=>g.preventDefault(),children:[(0,be.jsx)("button",{type:"button","aria-label":(0,Be.__)("Bold","spacepress-admin"),"aria-pressed":!!c.active(wa.bold),onClick:()=>o({[r]:c.toggle(wa.bold)}),children:(0,be.jsx)(_s.Icon,{icon:uC,size:18})}),(0,be.jsx)("button",{type:"button","aria-label":(0,Be.__)("Italic","spacepress-admin"),"aria-pressed":!!c.active(wa.italic),onClick:()=>o({[r]:c.toggle(wa.italic)}),children:(0,be.jsx)(_s.Icon,{icon:fC,size:18})}),(0,be.jsx)(_s.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},onToggle:g=>{g&&a(i)},renderToggle:({isOpen:g,onToggle:h})=>(0,be.jsx)("button",{type:"button","aria-label":(0,Be.__)("Link","spacepress-admin"),"aria-pressed":!!f,"aria-expanded":g,onClick:h,children:(0,be.jsx)(_s.Icon,{icon:Kf,size:17})}),renderContent:({onClose:g})=>(0,be.jsx)(Ri.LinkControl,{value:f?{url:f}:void 0,settings:[],forceIsEditingLink:!f,onChange:h=>{m(h?.url??void 0),g()},onRemove:()=>{m(void 0),g()}})})]})})}function Hue({name:e,attributes:t,update:n}){let o=e==="core/button"?"text":"content",r=HX(e,o)&&AX(String(t[o]??""));if(!r)return null;let i=s=>n({[o]:r.replace(s)});return(0,be.jsx)(Nl,{label:(0,Be.__)("Icon","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)(_s.Dropdown,{popoverProps:{placement:"left-start",className:"studio-menu"},renderToggle:({isOpen:s,onToggle:a})=>(0,be.jsx)("button",{type:"button",className:"studio-action","aria-label":r.current?(0,Be.__)("Change icon","spacepress-admin"):(0,Be.__)("Add icon","spacepress-admin"),"aria-expanded":s,onClick:a,children:r.current??(0,Be.__)("Add","spacepress-admin")}),renderContent:({onClose:s})=>(0,be.jsx)("div",{className:"studio-symbols",children:RP.map(a=>(0,be.jsx)("button",{type:"button",className:"studio-action","aria-pressed":r.current===a,onClick:()=>{i(a),s()},children:a},a))})}),r.current&&(0,be.jsx)("button",{type:"button",className:"studio-action","aria-label":(0,Be.__)("Remove icon","spacepress-admin"),onClick:()=>i(""),children:(0,Be.__)("Remove","spacepress-admin")})]})})}function Fue({clientId:e,name:t,attributes:n,body:o,height:r,choosePicture:i}){let{updateBlockAttributes:s}=(0,Xc.useDispatch)(Ri.store),a=k=>void s(e,k),d=(0,wo.useMemo)(()=>MX(t),[t]),[c,u]=(0,wo.useState)([]);(0,wo.useEffect)(()=>u(DX(o)),[o,e]);let[f,m]=(0,wo.useState)({}),{style:g}=n;(0,wo.useEffect)(()=>{let k=()=>{let A=o.querySelector(`[data-block="${e}"]`),M=o.ownerDocument.defaultView;if(!A||!M)return;let E=M.getComputedStyle(kP(A,t)),O=M.getComputedStyle(t==="core/image"||t==="core/button"?A:kP(A,t));m({size:E.fontSize,weight:E.fontWeight,align:E.textAlign,color:E.color,background:E.backgroundColor,corners:E.borderTopLeftRadius,vertical:E.paddingTop,sides:E.paddingLeft,gap:O.marginBottom})};k();let I=setTimeout(k,120);return()=>clearTimeout(I)},[o,e,t,n,r]);let h=(...k)=>a({style:k.reduce((I,[A,M])=>iu(I,A,M),g)}),y=k=>Math.max(0,Math.round(parseFloat(k??"")||0)),b=(...k)=>I=>h(...k.map(A=>[A,I+"px"])),x=(k,I)=>{let A=Lg(g,k);return typeof A=="string"&&/^#[\da-f]{6}$/i.test(A)?A.toLowerCase():Dg(I??"")},w=(k,I,A)=>a({[I]:void 0,style:iu(g,["color",k],A)}),S=Number(f.weight)<450?"400":Number(f.weight)<600?"500":"700",v=f.align==="center"?"center":f.align==="right"||f.align==="end"?"right":"left",_=Lg(g,["background","backgroundImage"]),R=!!g||!!n.textColor||!!n.backgroundColor||!!n.fontSize,C=d.align&&(0,be.jsx)(Nl,{label:(0,Be.__)("Align","spacepress-admin"),children:(0,be.jsx)(la,{label:(0,Be.__)("Align","spacepress-admin"),value:v,onChange:k=>h([["typography","textAlign"],k]),options:[{value:"left",label:(0,Be.__)("Left","spacepress-admin"),content:(0,be.jsx)(_s.Icon,{icon:yR,size:18})},{value:"center",label:(0,Be.__)("Center","spacepress-admin"),content:(0,be.jsx)(_s.Icon,{icon:bR,size:18})},{value:"right",label:(0,Be.__)("Right","spacepress-admin"),content:(0,be.jsx)(_s.Icon,{icon:vR,size:18})}]})}),N=d.color&&(0,be.jsx)(Nl,{label:(0,Be.__)("Color","spacepress-admin"),children:(0,be.jsx)(TP,{label:(0,Be.__)("Color","spacepress-admin"),value:x(["color","text"],f.color),colors:c,onChange:k=>w("text","textColor",k)})}),{text:P}=d,L=d.align||d.color||d.background||d.picture||d.corners||d.vertical||d.sides;return(0,be.jsxs)(be.Fragment,{children:[P&&(0,be.jsxs)("div",{className:"studio-group",children:[d.size&&(0,be.jsx)(Vg,{label:(0,Be.__)("Size","spacepress-admin"),min:10,max:120,value:y(f.size),onChange:k=>a({fontSize:void 0,style:iu(g,["typography","fontSize"],k+"px")})}),d.weight&&(0,be.jsx)(Nl,{label:(0,Be.__)("Weight","spacepress-admin"),children:(0,be.jsx)(la,{label:(0,Be.__)("Weight","spacepress-admin"),value:S,onChange:k=>h([["typography","fontWeight"],k]),options:[{value:"400",label:(0,Be.__)("Regular","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:400},children:"Aa"})},{value:"500",label:(0,Be.__)("Medium","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:500},children:"Aa"})},{value:"700",label:(0,Be.__)("Bold weight","spacepress-admin"),content:(0,be.jsx)("span",{style:{fontWeight:700},children:"Aa"})}]})}),C,(0,be.jsx)(Bue,{clientId:e,name:t,attributes:n,update:a}),N,(0,be.jsx)(Hue,{name:t,attributes:n,update:a})]}),L&&(0,be.jsxs)("div",{className:"studio-group",children:[d.background&&(0,be.jsx)(Nl,{label:(0,Be.__)("Background","spacepress-admin"),children:(0,be.jsx)(TP,{none:!0,label:(0,Be.__)("Background","spacepress-admin"),value:x(["color","background"],f.background),colors:c,onChange:k=>w("background","backgroundColor",k)})}),d.picture&&(0,be.jsx)(Nl,{label:(0,Be.__)("Picture","spacepress-admin"),children:(0,be.jsxs)("div",{className:"studio-pair is-small",children:[(0,be.jsx)("button",{type:"button",className:"studio-action",onClick:i,children:_?.url?(0,Be.__)("Replace","spacepress-admin"):(0,Be.__)("Add","spacepress-admin")}),_?.url&&(0,be.jsx)("button",{type:"button",className:"studio-action",onClick:()=>h([["background"],void 0]),children:(0,Be.__)("Remove","spacepress-admin")})]})}),!P&&N,!P&&C,d.corners&&(0,be.jsx)(Vg,{label:(0,Be.__)("Corners","spacepress-admin"),max:60,value:y(f.corners),onChange:b(["border","radius"])}),d.vertical&&(0,be.jsx)(Vg,{label:(0,Be.__)("Top, bottom","spacepress-admin"),max:160,value:y(f.vertical),onChange:b(["spacing","padding","top"],["spacing","padding","bottom"])}),d.sides&&(0,be.jsx)(Vg,{label:(0,Be.__)("Sides","spacepress-admin"),max:160,value:y(f.sides),onChange:b(["spacing","padding","left"],["spacing","padding","right"])})]}),d.gap&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(Vg,{label:(0,Be.__)("Gap below","spacepress-admin"),max:200,value:y(f.gap),onChange:b(["spacing","margin","bottom"])})}),R&&(P||L||d.gap)&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)("button",{type:"button",className:"studio-reset",onClick:()=>a({style:void 0,textColor:void 0,backgroundColor:void 0,fontSize:void 0,gradient:void 0}),children:(0,Be.__)("Reset Style","spacepress-admin")})})]})}function FX({body:e,index:t,height:n,locked:o,field:r,narrow:i}){let{selectBlock:s,clearSelectedBlock:a,moveBlocksUp:d,moveBlocksDown:c,duplicateBlocks:u,removeBlock:f,updateBlockAttributes:m}=(0,Xc.useDispatch)(Ri.store),g=(0,Xc.useSelect)(M=>{let E=M(Ri.store),O=E.getSelectedBlockClientId(),F=O&&E.getBlock(O);if(!F)return null;let V=E.getBlockRootClientId(O),B=E.getBlockOrder(V??""),D=B.indexOf(O),U=E.getBlockEditingMode(O)==="default";return{clientId:O,block:F,free:U,up:U&&D>0&&E.canMoveBlock(O),down:U&&D<B.length-1&&E.canMoveBlock(O),remove:U&&E.canRemoveBlock(O),duplicate:U&&(0,$1.hasBlockSupport)(F.name,"multiple",!0)&&E.canInsertBlockType(F.name,V??void 0)}},[]),h=g?.clientId,y=(0,Xc.useSelect)(M=>{let E=M(Ri.store);return h?E.getBlockParents(h).map(O=>O+"|"+E.getBlockName(O)).join(" "):""},[h]),[b,x]=(0,wo.useState)(!1),[w,S]=(0,wo.useState)(!i),{data:v,setWhole:_}=Sn();if((0,wo.useEffect)(()=>()=>_(null),[h,_]),(0,wo.useEffect)(()=>x(!1),[h]),(0,wo.useEffect)(()=>{r&&S(!0)},[r]),!g)return null;let{block:R}=g,{name:C}=R,N=R.attributes,P=y.split(" ").filter(Boolean).map(M=>M.split("|")),L=!!window.spContentBlocks&&Object.hasOwn(window.spContentBlocks,C),k=({id:M,url:E,alt:O})=>{m(R.clientId,C==="core/image"?{id:M,url:E,alt:zv(R.clientId,{url:N.url,alt:Kr(N.alt)},{url:E,alt:O})}:{style:iu(N.style,["background","backgroundImage"],{id:M,url:E,source:"file"})})},I=M=>void m(R.clientId,{alt:M}),A=C==="core/image"?N.url:Lg(N.style,["background","backgroundImage"])?.url;return(0,be.jsx)("aside",{className:"studio-panel studio-inspector","data-field":!!r||void 0,"data-open":v||w||void 0,"aria-label":v?(0,Be.__)("Page data","spacepress-admin"):(0,Be.__)("Selected block","spacepress-admin"),children:b?(0,be.jsx)(Uv,{value:A,of:C==="core/image"?{at:R.clientId,alt:Kr(N.alt),describe:I}:void 0,choose:k,back:()=>x(!1)}):(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"studio-trail",children:[(0,be.jsx)("nav",{"aria-label":(0,Be.__)("Where the block is","spacepress-admin"),children:(0,be.jsx)("ol",{children:[...v?[]:[(0,be.jsx)("button",{type:"button",onClick:()=>void a(),children:(0,Be.__)("Content","spacepress-admin")},"page")],...(v?[]:P).map(([M,E])=>(0,be.jsx)("button",{type:"button",onClick:()=>void s(M,null),children:bs(E,M===P[0][0])},M)),...r?[(0,be.jsx)("button",{type:"button",onClick:()=>_("all"),children:bs(C,!P.length)},"block"),...r.section?[(0,be.jsx)("button",{type:"button",title:r.section,onClick:()=>_("section"),children:r.section},"section")]:[],r.label]:[bs(C,!P.length)]].slice(-3).map((M,E,O)=>(0,be.jsx)("li",{"aria-current":E===O.length-1?"true":void 0,children:M},E))})}),r&&!v&&(0,be.jsx)("button",{type:"button",className:"studio-text studio-done",onClick:()=>void a(),children:(0,Be.__)("Done","spacepress-admin")}),i&&!v&&!r&&(0,be.jsx)(gt,{icon:tr,className:"studio-sheet-toggle",label:w?(0,Be.__)("Hide settings","spacepress-admin"):(0,Be.__)("Show settings","spacepress-admin"),"aria-expanded":w,onClick:()=>S(!w)})]}),!v&&!r&&!o&&(i||g.up||g.down||g.remove||g.duplicate)&&(0,be.jsxs)("div",{role:"group","aria-label":(0,Be.__)("Arrange","spacepress-admin"),className:"studio-arrange",children:[i&&(0,be.jsx)(R1,{body:e,index:t,docked:!0}),(0,be.jsx)(gt,{icon:Vr,label:(0,Be.__)("Move up","spacepress-admin"),disabled:!g.up,onClick:()=>void d([R.clientId],BX(P))}),(0,be.jsx)(gt,{icon:Ki,label:(0,Be.__)("Move down","spacepress-admin"),disabled:!g.down,onClick:()=>void c([R.clientId],BX(P))}),(0,be.jsx)(gt,{icon:$s,label:(0,Be.__)("Duplicate","spacepress-admin"),disabled:!g.duplicate,onClick:()=>void u([R.clientId])}),(0,be.jsx)(gt,{icon:bc,label:(0,Be.__)("Remove","spacepress-admin"),disabled:!g.remove,onClick:()=>void f(R.clientId)})]}),(0,be.jsxs)("div",{className:"studio-settings",children:[C==="core/image"&&(0,be.jsx)("div",{className:"studio-group",children:(0,be.jsx)(rg,{at:R.clientId,url:N.url,alt:N.alt,replace:()=>x(!0),remove:()=>void m(R.clientId,{id:void 0,url:void 0,alt:""}),describe:I})}),L&&(0,be.jsx)("div",{className:"studio-group studio-fields",children:(0,be.jsx)(Ri.InspectorControls.Slot,{})}),!v&&g.free&&!o&&!r&&(0,be.jsx)(Fue,{clientId:R.clientId,name:C,attributes:N,body:e,height:n,choosePicture:()=>x(!0)},R.clientId)]})]})})}var wo,Ri,$1,_s,Xc,Be,be,HX,BX,jX=p(()=>{"use strict";wo=l(H(),1),Ri=l(tn(),1),$1=l(wi(),1),_s=l(nt(),1),Xc=l(Pe(),1),Be=l(Ie(),1);$e();OX();rP();VX();bi();wg();PT();us();be=l(T(),1);HX=(e,t)=>(0,$1.getBlockType)(e)?.attributes?.[t]?.type==="rich-text";BX=e=>e.at(-1)?.[0]??""});function UX({versions:e}){let t=(0,au.useSelect)(c=>c(su.store).getNotices(),[]).filter(({type:c})=>c!=="snackbar").filter(({id:c},u,f)=>c!=="wpEditorAutosaveRestore"||!f.some(m=>m.id==="studio-recovery")),{removeNotice:n}=(0,au.useDispatch)(su.store),o=(0,au.useRegistry)();(0,zX.useLayoutEffect)(()=>{let c=()=>{for(let{id:u}of o.select(su.store).getNotices())u.startsWith("collab-")&&o.dispatch(su.store).removeNotice(u)};return c(),o.subscribe(c,su.store)},[o]);let{conflict:r,hold:i,settleConflict:s,unsaved:a}=e,d=i==="access"||i==="reconnecting"&&a;return!t.length&&!r&&!d?null:(0,vo.jsxs)("div",{className:"studio-notices",children:[d&&(0,vo.jsx)("div",{role:"status","data-status":"warning",children:(0,vo.jsx)("p",{children:i==="access"?(0,ks.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"):(0,ks.__)("Reconnecting. Your changes are still here.","spacepress-admin")})}),r&&(0,vo.jsxs)("div",{role:"alert","data-status":"warning",children:[(0,vo.jsx)("p",{children:(0,ks.sprintf)((0,ks.__)("%1$s saved Version %2$d, which changes %3$s. You have changed it too.","spacepress-admin"),r.version.author,r.version.number,r.pages)}),(0,vo.jsx)("a",{className:"studio-action",href:Nc().mountPath+"/reviews/"+r.version.id,target:"_blank",rel:"noreferrer",children:(0,ks.__)("Compare","spacepress-admin")}),(0,vo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("ours"),children:(0,ks.__)("Keep mine","spacepress-admin")}),(0,vo.jsx)("button",{type:"button",className:"studio-action",onClick:()=>s("theirs"),children:(0,ks.__)("Use theirs","spacepress-admin")})]}),t.map(({id:c,status:u,content:f,actions:m,isDismissible:g})=>(0,vo.jsxs)("div",{role:u==="error"?"alert":"status","data-status":u,children:[(0,vo.jsx)("p",{children:f}),m?.map(({label:h,url:y,onClick:b})=>y?(0,vo.jsx)("a",{className:"studio-action",href:y,children:h},h):(0,vo.jsx)("button",{type:"button",className:"studio-action",onClick:b,children:h},h)),g!==!1&&(0,vo.jsx)(gt,{icon:Us,label:(0,ks.__)("Dismiss","spacepress-admin"),onClick:()=>void n(c)})]},c))]})}var zX,au,ks,su,vo,WX=p(()=>{"use strict";zX=l(H(),1),au=l(Pe(),1),ks=l(Ie(),1);$e();su=l(ho(),1);Ep();us();vo=l(T(),1)});function jue(e,t){let n=(0,Hg.useSelect)(o=>o(G1.store).getBlocks(),[]);return(0,Bg.useMemo)(()=>{if(!e)return[];let o=(s,a)=>{let d=e.querySelector(`[data-sp-layout] ${s}`);return d?[{key:s,name:a,at:()=>$X(d)}]:[]},r=s=>e.querySelector(`[data-block="${s}"]`),i=n.length===1&&n[0].name.startsWith("sp/")||!!e.querySelector(".is-root-container > :is(.sp-inline-block, .sp-react-island-block):only-child");return[...o("header[data-sp-part], [data-sp-part] header",(0,Ml.__)("Header","spacepress-admin")),...(i&&n.length===1&&!n[0].innerBlocks.length?yK(e.querySelector(".sp-inline-preview, .sp-react-island-canvas")):n.flatMap(s=>XT(s,r))).map(s=>({...s,at:()=>$X(s.element??(s.clientId?r(s.clientId):null))})),...o("footer[data-sp-part], [data-sp-part] footer",(0,Ml.__)("Footer","spacepress-admin"))]},[e,n,t])}function qX({people:e,switcher:t,homePath:n,body:o,height:r,open:i,reveal:s,close:a,region:d}){let{pages:c,key:u,unsaved:f,opening:m,more:g,loading:h,loadMore:y}=t,{selectBlock:b,clearSelectedBlock:x}=(0,Hg.useDispatch)(G1.store),w=(0,Hg.useSelect)(M=>{let E=M(G1.store),O=E.getSelectedBlockClientId();return O?[O,...E.getBlockParents(O)].join(" "):""},[]).split(" "),[S,v]=(0,Bg.useState)(""),_=jue(o,r),{setWhole:R}=Sn(),[C,N]=(0,Bg.useState)(""),P=C.trim().toLocaleLowerCase(),L=M=>M.toLocaleLowerCase().includes(P),k=M=>L(M.title)||L(M.path??""),I=_.filter(M=>L(M.name)),A=c.map((M,E)=>({page:M,index:E})).filter(({page:M})=>k(M)||M.key===u&&I.length>0);return(0,On.jsxs)("nav",{ref:d,className:"studio-panel studio-outline",onKeyDown:M=>{M.key==="Escape"&&(M.stopPropagation(),a())},"aria-label":(0,Ml.__)("Pages and sections","spacepress-admin"),children:[(c.length+_.length>6||C||g)&&(0,On.jsx)("div",{className:"studio-find",children:(0,On.jsx)("input",{type:"search","aria-label":(0,Ml.__)("Find pages and sections","spacepress-admin"),placeholder:(0,Ml.__)("Find a page or section","spacepress-admin"),value:C,onChange:M=>N(M.target.value)})}),!A.length&&!h&&P&&(0,On.jsx)("p",{role:"status",children:(0,Ml.__)("No matches in these pages.","spacepress-admin")}),(0,On.jsx)("ul",{children:A.map(({page:M,index:E})=>(0,On.jsxs)("li",{children:[(0,On.jsxs)("button",{type:"button","aria-current":M.key===u?"page":void 0,"aria-busy":m===M.key,onClick:()=>i(M,E),children:[(0,On.jsx)(GX.Icon,{icon:M.path!==null&&M.path===n?Ji:nl,size:16}),(0,On.jsxs)("span",{children:[M.title,M.path&&M.path!=="/"&&(0,On.jsx)("small",{"aria-hidden":"true",children:M.path})]}),(0,On.jsx)(E1,{people:e,page:M.key}),f.has(M.key)&&(0,On.jsx)(P1,{})]}),M.key===u&&_.length>0&&(0,On.jsx)("ul",{children:(k(M)?_:I).map(O=>(0,On.jsx)("li",{children:(0,On.jsx)("button",{type:"button","aria-current":(O.clientId?w.includes(O.clientId):O.key===S)?"true":void 0,onClick:()=>{R("all"),v(O.key),O.clientId?b(O.clientId,null):x(),s(O.at())},children:O.name})},O.key))})]},M.path??M.key))}),g&&(0,On.jsx)("button",{type:"button",className:"studio-action",disabled:h,onClick:y,children:(0,Ml.__)("Show more pages","spacepress-admin")})]})}var Bg,GX,G1,Hg,Ml,On,$X,YX=p(()=>{"use strict";Bg=l(H(),1),GX=l(nt(),1),G1=l(tn(),1),Hg=l(Pe(),1),Ml=l(Ie(),1);$e();T1();bi();wg();N1();On=l(T(),1),$X=e=>e?.getBoundingClientRect().top??0});function KX(e){let t=e.defaultView?.scrollY??0,n=new Map;return Array.from(e.querySelectorAll("h1, h2, h3, h4")).flatMap(o=>{let r=o.getBoundingClientRect(),i=(o.textContent??"").replace(/\s+/g," ").trim();if(!r.height||!i)return[];let s=n.get(i)??0;return n.set(i,s+1),[{heading:i,nth:s,top:r.top+t}]})}function Zc(e,t){let n=KX(e),o=n.findLastIndex(({top:s})=>s<=t+1),r=o<0?0:n[o].top,i=n[o+1]?.top??PP(e);return{heading:n[o]?.heading??"",nth:n[o]?.nth??0,share:i>r?(t-r)/(i-r):0,y:t}}function lu(e,t){let n=KX(e),o=t.heading?n.findIndex(({heading:i,nth:s})=>i===t.heading&&s===t.nth):-1;if(t.heading&&o<0)return Math.min(t.y,PP(e));let r=o<0?0:n[o].top;return r+t.share*((n[o+1]?.top??PP(e))-r)}var PP,q1=p(()=>{"use strict";PP=e=>e.documentElement.scrollHeight});function XX({switcher:e,start:t,from:n,phone:o,copyOf:r,exit:i,shown:s}){let[a,d]=(0,Do.useState)(t),[c,u]=(0,Do.useState)(""),f=(0,Do.useRef)(i);f.current=i;let m=(0,Do.useRef)(null),g=(0,Do.useRef)(n);(0,Do.useEffect)(()=>{s.current=()=>{let S=m.current?.querySelector("iframe")?.contentDocument;return{page:a,place:S?.defaultView&&S.readyState==="complete"?Zc(S,S.defaultView.scrollY):null}}},[s,a]),(0,Do.useEffect)(()=>m.current?.focus({preventScroll:!0}),[]);async function h(S,v){let _=S.getAttribute("href"),R=new URL(v.link,window.location.origin);if(!_||!URL.canParse(_,R))return;let C=new URL(_,R),N=C.origin===window.location.origin?await e.find(C.pathname):void 0;N?(u(""),g.current=null,d(N)):u((0,Fg.sprintf)((0,Fg.__)("Links to %s open only on the live site.","spacepress-admin"),C.origin===window.location.origin?C.pathname:C.host||C.href))}function y(S){S.key==="Escape"&&!S.defaultPrevented&&f.current()}(0,Do.useEffect)(()=>(document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)),[]);let b=(0,Do.useRef)(a);b.current=a;let x=(0,Do.useRef)(new WeakSet);function w(S){!S||x.current.has(S)||(x.current.add(S),S.addEventListener("click",v=>{let _=v.target.closest("a[href], area[href]");!_||_.getAttribute("href")?.startsWith("#")||(v.preventDefault(),h(_,b.current))},!0),S.addEventListener("auxclick",v=>v.preventDefault(),!0),S.addEventListener("keydown",y))}return(0,Do.useEffect)(()=>{let S=requestAnimationFrame(function v(){let _=m.current?.querySelector("iframe")?.contentDocument;w(_),(!_||_.URL==="about:blank"||_.readyState!=="complete")&&(S=requestAnimationFrame(v))});return()=>cancelAnimationFrame(S)},[a]),(0,jg.jsxs)("section",{ref:m,tabIndex:-1,className:"studio-preview","data-phone":o||void 0,"aria-label":(0,Fg.__)("Preview","spacepress-admin"),children:[(0,jg.jsx)(I1,{page:a,copy:r(a),onLoad:({contentDocument:S})=>{w(S),S&&g.current&&S.defaultView?.scrollTo(0,lu(S,g.current))}},a.key),(0,jg.jsx)("p",{role:"status",hidden:!c,children:c})]})}var Do,Fg,jg,ZX=p(()=>{"use strict";Do=l(H(),1),Fg=l(Ie(),1);N1();q1();jg=l(T(),1)});import{ReviewItems as zue,useReview as Uue}from"@spacepress-admin/admin-toolkit";function JX({id:e,versions:t,close:n,look:o}){let{review:r,error:i,busy:s,unconfirmed:a,blocked:d,read:c,act:u}=Uue(String(e)),f=r&&!a?r:null,m=f?.state==="ready",g=t.shared&&t.draft&&t.draft.id!==e&&t.versions.find(b=>b.id===t.draft.id),h=f?.items.filter(b=>b.notes)??[],y=r?(0,jt.sprintf)((0,jt.__)("Publish %s?","spacepress-admin"),r.title):(0,jt.__)("Review & publish","spacepress-admin");return(0,kn.jsxs)(fr.Modal,{title:y,className:"studio-publish",onRequestClose:()=>{t.busy||n()},isDismissible:!t.busy,children:[i&&(0,kn.jsx)(fr.Notice,{status:"error",isDismissible:!1,actions:r||s?[]:[{label:(0,jt.__)("Try again","spacepress-admin"),onClick:()=>void c()}],children:i}),a&&!s&&(0,kn.jsx)(fr.Notice,{status:"warning",isDismissible:!1,actions:[{label:(0,jt.__)("Check again","spacepress-admin"),onClick:()=>void c()}],children:(0,jt.__)("It is not known yet whether these changes are published. Check again before doing anything else.","spacepress-admin")}),f?.outdated&&(0,kn.jsx)(fr.Notice,{status:"warning",isDismissible:!1,children:(0,jt.__)("The code of this Space changed since this version was saved. Close this and save a new version.","spacepress-admin")}),f&&!m&&(0,kn.jsx)("p",{children:f.state==="published"?(0,jt.__)("This version is already published.","spacepress-admin"):(0,jt.__)("This version was closed without publishing.","spacepress-admin")}),!r&&s&&(0,kn.jsx)(fr.Spinner,{}),r&&(m||a)&&(0,kn.jsxs)(kn.Fragment,{children:[(0,kn.jsx)("p",{className:"studio-publish__lead",children:(0,jt.__)("Visitors still see the live pages. All of this goes live together.","spacepress-admin")}),t.shared&&r.author&&(0,kn.jsx)("p",{className:"studio-publish__lead",children:(0,jt.sprintf)((0,jt.__)("Saved by %1$s, %2$s.","spacepress-admin"),r.author,new Date(r.createdAt).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}))}),t.shared&&(g||t.unsaved)&&m&&(0,kn.jsx)(fr.Notice,{status:"info",isDismissible:!1,actions:t.hold?[]:[{label:(0,jt.__)("Review the newer changes","spacepress-admin"),onClick:()=>void t.review()}],children:g?(0,jt.sprintf)((0,jt.__)("%1$s saved Version %2$d since. It is not part of this one.","spacepress-admin"),g.author,g.number):(0,jt.__)("These pages were edited since. The later changes are not part of this version.","spacepress-admin")}),h.length>0&&m&&(0,kn.jsxs)(fr.Notice,{status:"warning",isDismissible:!1,children:[h.map(({title:b,notes:x=0})=>(0,jt.sprintf)((0,jt._n)("%1$s has %2$d open note.","%1$s has %2$d open notes.",x,"spacepress-admin"),b,x)).join(" ")," ",(0,jt.__)("Visitors never see notes.","spacepress-admin")]}),(0,kn.jsx)(zue,{items:r.items,busy:s,open:b=>{n(),o(b)}})]}),(0,kn.jsxs)("footer",{children:[(0,kn.jsx)(fr.Button,{variant:"tertiary",disabled:!!t.busy,onClick:n,children:(0,jt.__)("Keep editing","spacepress-admin")}),m&&(0,kn.jsx)(fr.Button,{variant:"primary",accessibleWhenDisabled:!0,isBusy:t.busy==="publish",disabled:s||d||!!t.hold,onClick:()=>void u("publish",async()=>{await t.publish(e),n()}),children:t.busy==="publish"?(0,jt.__)("Publishing","spacepress-admin"):(0,jt.__)("Publish","spacepress-admin")})]})]})}var fr,jt,kn,QX=p(()=>{"use strict";fr=l(nt(),1),jt=l(Ie(),1),kn=l(T(),1)});function que(e){try{let t=JSON.parse(window.sessionStorage.getItem(e)??"null");return t&&Array.isArray(t.records)&&t.records.length?t:null}catch{return null}}function eZ(e,t){try{t?.records.length?window.sessionStorage.setItem(e,JSON.stringify(t)):window.sessionStorage.removeItem(e)}catch{}}async function Yue(e,{name:t,id:n,data:o}){for(let r=performance.now()+5e3;;){let i=e.select(Ci.store).getEditedEntityRecord("postType",t,n);if(i&&rZ({...i,content:Gc(e,t,n,i.content,!0)},o))return!0;if(performance.now()>r)return!1;await new Promise(s=>setTimeout(s,250))}}async function tZ(e,{records:t,build:n},o){let r=e.resolveSelect(Ci.store),i=[],s=[];for(let a of t){let d=a.name==="sp_tsx_text",c=await r.getEntityRecord("postType",d?"sp_tsx_page":a.name,d?a.page:a.id).catch(()=>{}),u=d?c?.tsxShared?.find(({id:m})=>Number(m)===a.id):c;if(u&&rZ(u,a.data))continue;if(Rn(a.name)){await Yue(e,a)||s.push(a);continue}(!!u&&a.build===void 0&&n===o.build&&a.version===o.versionOf(OP(a))&&a.base===(d?u._rev:u.sp_base)&&!e.select(Ci.store).hasEditsForEntityRecord("postType",a.name,a.id)?i:s).push(a)}return{fresh:i,old:s}}function Kue(e){let t=n=>typeof n=="string"?[n]:Array.isArray(n)?n.flatMap(t):n&&typeof n=="object"?Object.values(n).flatMap(t):[];return e.map(({title:n,name:o,data:r})=>[n,...Object.entries(r).flatMap(([i,s])=>i==="_rev"?[]:i!=="content"||o==="sp_tsx_text"?t(s):(0,LP.parse)(String(s)).flatMap(function a(d){return[...Object.entries(d.attributes).flatMap(([u,f])=>u.startsWith("_")||/^(style|className|url|id)$/.test(u)?[]:t(typeof f=="object"&&f&&"toHTMLString"in f?String(f):f)),...d.innerBlocks.flatMap(a)]}))].map(i=>i.replace(/<[^>]*>/g,"").trim()).filter(Boolean).join(`
`)).join(`

`)}function iZ({ready:e,build:t,draft:n,collect:o}){let r=(0,cu.useRegistry)(),{createWarningNotice:i,createSuccessNotice:s,createErrorNotice:a,removeNotice:d}=(0,cu.useDispatch)(oZ.store),c=(0,cu.useSelect)(h=>{let y=h(Ci.store).getCurrentUser()?.id,b=h(Ci.store).getEntityRecord("root","__unstableBase",void 0)?.home;return y&&b?[Gue,y,new URL(b).pathname].join("-"):null},[]),u=(0,Al.useRef)({build:t,draft:n,collect:o});u.current={build:t,draft:n,collect:o};let f=(0,Al.useCallback)(h=>{let{draft:y}=u.current;return y?.items.some(b=>jn(u1[b.rest],b.id)===h)?y.id:null},[]),m=(0,Al.useCallback)(()=>{if(!c)return;if(MP)return eZ(c,null);let h=r.select(Ci.store),y=u.current.collect().flatMap(({name:S,id:v,data:_})=>{if(!Number(v))return[];let R=jn(S,v),C=S==="sp_tsx_text"?window.spComponentText?.origin?.(Number(v)):void 0,N=h.getEditedEntityRecord("postType",S,v);return[{name:S,id:Number(v),title:String(AP(N&&N.title)||(0,Vo.__)("(no title)","spacepress-admin")),version:f(R),data:_,base:(S==="sp_tsx_text"?C?.rev:mi.get(R)?.base)??null,...C?.page!==void 0&&{page:Number(C.page)}}]}),b=new Set(y.map(OP)),x=zg.get(c),w=(x?.records??[]).filter(S=>!b.has(OP(S))).map(S=>x.build===u.current.build?S:{...S,build:x.build});eZ(c,{at:y.length||!x?Date.now():x.at,build:u.current.build,records:[...y,...w]})},[c,r,f]),g=(0,Al.useCallback)(async h=>{if(!c)return;let y=R=>R.length?zg.set(c,{...h,records:R}):zg.delete(c),{fresh:b,old:x}=await tZ(r,h,{build:u.current.build,versionOf:f});if(!b.length&&!x.length){y([]),d(IP),m();return}y([...b,...x]);let w=R=>{y(R),d(IP),d(Wue),m(),R.length&&g({...h,records:R})},S=new Date(h.at).toLocaleTimeString(void 0,{timeStyle:"short"}),v=async()=>{let R=await tZ(r,h,{build:u.current.build,versionOf:f}),{editEntityRecord:C}=r.dispatch(Ci.store),N=[...R.old],P=!0;for(let k of R.fresh){let I=P?{}:{isCached:!0};if(k.name==="sp_tsx_text"){if(!await window.spComponentText?.restore?.(k.id,k.page,k.base,k.data,I)){N.push(k);continue}}else{let A=r.select(Ci.store).getRawEntityRecord("postType",k.name,k.id),{content:M,...E}=k.data,O=typeof M=="string"?$c(M,A?._rev):void 0;await C("postType",k.name,k.id,{...E,...O!==void 0&&{content:O,blocks:(0,LP.parse)(O)}},I)}P=!1}w(N);let L=R.fresh.filter(k=>!N.includes(k));L.length&&s((0,Vo.sprintf)((0,Vo.__)("Your changes to %s are back. They are not saved yet.","spacepress-admin"),NP(L)),{type:"snackbar",id:"studio-recovered"})},_=()=>navigator.clipboard.writeText(Kue(x)).then(()=>void s((0,Vo.__)("Copied the text.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}),()=>void a((0,Vo.__)("The text could not be copied. Allow this page to use the clipboard and try again.","spacepress-admin"),{type:"snackbar",id:"studio-recovered"}));i([b.length>0&&(0,Vo.sprintf)((0,Vo.__)("Changes to %1$s from %2$s were not saved. Only this browser tab has them.","spacepress-admin"),NP(b),S),x.length>0&&(0,Vo.sprintf)((0,Vo.__)("Unsaved changes to %1$s from %2$s cannot be put back, because the page has changed since. You can copy their text.","spacepress-admin"),NP(x),S)].filter(Boolean).join(" "),{id:IP,isDismissible:!1,actions:[...b.length?[{label:(0,Vo.__)("Put them back","spacepress-admin"),onClick:()=>void v()}]:[],...x.length?[{label:(0,Vo.__)("Copy text","spacepress-admin"),onClick:()=>void _()}]:[],{label:(0,Vo.__)("Discard","spacepress-admin"),onClick:()=>{for(let{id:R}of[...b,...x])window.sessionStorage.removeItem($ue(R));w([])}}]})},[c,r,f,m,d,s,a,i]);(0,Al.useEffect)(()=>{if(!e||!c)return;MP=!1;let h=zg.get(c)??(r.select(Ci.store).__experimentalGetDirtyEntityRecords().length?null:que(c));h&&(zg.set(c,h),g(h));let y=0,b=()=>{y||=window.setTimeout(()=>{y=0,m()},400)},x=()=>{clearTimeout(y),y=0,m()},w=r.subscribe(b,Ci.store);return window.addEventListener("pagehide",x),()=>{w(),window.removeEventListener("pagehide",x),x()}},[e,c,r,g,m])}var Al,LP,Ci,cu,nZ,Vo,oZ,IP,Wue,$ue,Gue,zg,MP,AP,OP,NP,rZ,sZ=p(()=>{"use strict";Al=l(H(),1),LP=l(wi(),1),Ci=l(wt(),1),cu=l(Pe(),1),nZ=l(Ta(),1),Vo=l(Ie(),1),oZ=l(ho(),1);gi();Sr();ug();m1();IP="studio-recovery",Wue="wpEditorAutosaveRestore",$ue=e=>"wp-autosave-block-editor-post-"+e,Gue="wp-autosave-spacepress-pages",zg=new Map,MP=!1;(0,nZ.addAction)("spAdmin.unsavedChangesDiscarded","spacepress/studio-recovery",()=>{MP=!0});AP=e=>e&&typeof e=="object"&&"raw"in e?e.raw:e,OP=({name:e,id:t})=>jn(e,t),NP=e=>e.map(({title:t})=>`\u201C${t}\u201D`).join(", "),rZ=(e,t)=>Object.entries(t).every(([n,o])=>n==="content"?$T(AP(e.content),o):JSON.stringify(AP(e[n]))===JSON.stringify(o))});function aZ({on:e,live:t,page:n,stage:o,body:r}){let i=(0,Ug.useRef)(null);(0,Ug.useEffect)(()=>{if(!e||!o)return;let s=c=>{i.current=null;let u=t?null:c.target.closest(".studio-board[data-active] .studio-board__sheet");if(!u||c.button!==0||c.target.closest("button"))return;let f=u.getBoundingClientRect(),m=f.width/(u.querySelector("iframe")?.offsetWidth||f.width);i.current={page:n,x:(c.clientX-f.left)/m,y:(c.clientY-f.top)/m,keys:[]}},a=c=>{let u=i.current;if(!u||c.altKey||c.isComposing)return;let f=c.ctrlKey||c.metaKey;(f?c.key.toLowerCase()!=="a":c.key.length>1&&!Zue.includes(c.key))||(u.keys.push(f?"All":c.key),c.preventDefault(),c.stopImmediatePropagation())},d=[window,r?.ownerDocument.defaultView].filter(c=>!!c);for(let c of d)c.addEventListener("pointerdown",s,!0),c.addEventListener("keydown",a,!0);return()=>{for(let c of d)c.removeEventListener("pointerdown",s,!0),c.removeEventListener("keydown",a,!0)}},[e,t,n,o,r]),(0,Ug.useEffect)(()=>{let s=i.current,a=r?.ownerDocument,d=a?.defaultView;if(!t||!s||!a||!d)return;if(s.page!==n){i.current=null;return}let c=performance.now()+Xue,u=a.getSelection(),f=()=>{let b=u?.anchorNode;return!!(b instanceof d.HTMLElement?b:b?.parentElement)?.isContentEditable&&document.activeElement===d.frameElement},m=!1,g=0,h=()=>{let b=a.elementFromPoint(s.x,s.y),x=b?.closest("[data-sp-edit]");if(!b||b===a.documentElement)return;if(g++,d.focus(),x){x.dispatchEvent(new d.MouseEvent("click",{bubbles:!0,cancelable:!0,detail:1,clientX:s.x,clientY:s.y}));return}b.closest('[contenteditable="true"], [tabindex]')?.focus({preventScroll:!0});let w=a.caretPositionFromPoint?.(s.x,s.y);w&&u?.collapse(w.offsetNode,w.offset)},y=requestAnimationFrame(function b(){if(i.current===s){if(m){let x=s.keys.shift();if(x===void 0){i.current=null;return}if(x==="All"){let w=(u?.anchorNode instanceof d.Element?u.anchorNode:u?.anchorNode?.parentElement)?.closest("[contenteditable]");w&&u?.selectAllChildren(w)}else if(x==="End"||x==="Home")u?.modify("move",x==="End"?"forward":"backward","lineboundary");else if(x==="Backspace")a.execCommand("delete");else{let w=x;for(;s.keys[0]?.length===1;)w+=s.keys.shift();a.execCommand("insertText",!1,w)}}else if(f())m=!0;else if(g<6&&performance.now()<c)h();else{i.current=null;return}y=requestAnimationFrame(b)}});return()=>cancelAnimationFrame(y)},[t,n,r])}var Ug,Xue,Zue,lZ=p(()=>{"use strict";Ug=l(H(),1),Xue=2e3,Zue=["End","Home","Backspace"]});function ofe({count:e,width:t,outline:n,narrow:o},r){let i=n&&!o?Que:0,s=o?12:Jue,a=e*t+(e-1)*K1;return{inset:i,edge:s,overview:Math.min(.5,Math.max(o?136/t:0,Y1((r.width-i-s*2)/a))),focus:Y1(Math.min(1,o?(r.width-s*2)/t:r.width*.604/t)),single:Math.max(Wg,Math.min(1,(r.width-i-s-(o?s:mZ))/t))}}function gZ(e,t,n){let[o,r]=(0,mn.useState)(null),[i,s]=(0,mn.useState)({width:0,height:0}),[a,d]=(0,mn.useState)(null),c=(0,pZ.useReducedMotion)(),{width:u,all:f}=e,{inset:m,edge:g,overview:h,focus:y,single:b}=ofe(e,i),x=(0,mn.useRef)(u),w=x.current!==u,S=(w?null:a)??(f?h:b);(0,mn.useLayoutEffect)(()=>{w&&(x.current=u,d(null))},[w,u]);let v=f?0:i.width-m-g-(e.aside&&!e.narrow?mZ:g),_=(0,mn.useCallback)(E=>m+g+Math.max(0,(v-u*E)/2),[m,g,v,u]),R=_(S),C=(0,mn.useRef)({zoom:0,start:0}),N=(0,mn.useRef)(null),P=(0,mn.useRef)(0),[L,k]=(0,mn.useState)(0);(0,mn.useEffect)(()=>{if(!o)return;let E=new ResizeObserver(()=>s({width:o.clientWidth,height:o.clientHeight}));return E.observe(o),()=>E.disconnect()},[o]);let I=(0,mn.useCallback)((E,O)=>{C.current={zoom:E,start:O},o?.style.setProperty("--z",String(E)),o?.style.setProperty("--x",O+"px")},[o]);(0,mn.useLayoutEffect)(()=>{if(!o||!i.width)return;let E={...C.current,left:o.scrollLeft,top:o.scrollTop},O=N.current;cancelAnimationFrame(P.current);let F=E.zoom===0;if(!F&&!O&&E.zoom===S&&E.start===R)return;let V=(U,$,q)=>{if(O&&"page"in O){let z=O.page*(u+K1)*S,W=O.at===void 0?0:Math.max(0,O.top?O.at*S+Ei-dZ:O.at*S-(i.height-Ei)/3);o.scrollTo(E.left+(z-E.left)*U,E.top+(W-E.top)*U)}else{let{x:z,y:W}=O?O.point:{x:R,y:Ei};o.scrollTo((E.left+z-E.start)/E.zoom*$+q-z,(E.top+W-Ei)/E.zoom*$+Ei-W)}};if(F||c||w||O?.now){I(S,R),(!F||O)&&V(1,S,R),w&&!f&&(o.scrollLeft=0),N.current=null;return}let B=performance.now(),D=U=>{let $=Math.min(1,Math.max(0,(U-B)/nfe)),q=1-(1-$)**3,z=E.zoom*(S/E.zoom)**q,W=E.start+(R-E.start)*q;I(z,W),V(q,z,W),$<1?P.current=requestAnimationFrame(D):N.current=null};return P.current=requestAnimationFrame(D),()=>cancelAnimationFrame(P.current)},[o,i.width,i.height,S,R,u,c,I,L,w,f]);let A=(0,mn.useCallback)((E,O)=>{N.current=O,d(E),k(F=>F+1)},[]),M={x:i.width/2,y:i.height/2};return(0,mn.useEffect)(()=>{if(!t||!o)return;let E=n?.ownerDocument.documentElement,O=n?.ownerDocument.defaultView?.frameElement,F=new AbortController,{signal:V}=F,B=()=>{N.current&&(cancelAnimationFrame(P.current),N.current=null,d(C.current.zoom))},D=(te,ye,ke)=>{let le=o.getBoundingClientRect(),Se=te===E?O?.getBoundingClientRect():null,ie=Se?C.current.zoom:1;return{x:(Se?.left??0)+ye*ie-le.left,y:(Se?.top??0)+ke*ie-le.top}},U=te=>{if(!te.ctrlKey&&!te.metaKey)return B();te.preventDefault(),A(Y1(C.current.zoom*Math.exp(-te.deltaY/240)),{point:D(te.currentTarget,te.clientX,te.clientY),now:!0})},$,q=0,z,W=()=>{q=0,z?.(),z=void 0},X=te=>{if(B(),te.touches.length!==2||!C.current.zoom)return;let[ye,ke]=te.touches,le=Math.hypot(ye.screenX-ke.screenX,ye.screenY-ke.screenY);if(!le)return;te.preventDefault();let{zoom:Se,start:ie}=C.current,ue=D(te.currentTarget,(ye.clientX+ke.clientX)/2,(ye.clientY+ke.clientY)/2),de=(o.scrollLeft+ue.x-ie)/Se,Y=(o.scrollTop+ue.y-Ei)/Se;$=(me,Z)=>{let we=Y1(Se*Math.hypot(me.screenX-Z.screenX,me.screenY-Z.screenY)/le),J=(me.screenX+Z.screenX-ye.screenX-ke.screenX)/2,pe=(me.screenY+Z.screenY-ye.screenY-ke.screenY)/2,Ae=_(we);I(we,Ae),o.scrollTo(de*we+Ae-ue.x-J,Y*we+Ei-ue.y-pe)}},Q=te=>{if(!$||te.touches.length!==2)return;let[ye,ke]=te.touches;z=()=>$?.(ye,ke),q||=requestAnimationFrame(W)},he=()=>{$&&(cancelAnimationFrame(q),W(),$=void 0,d(C.current.zoom))};for(let te of[o,E])te?.addEventListener("wheel",U,{passive:!1,signal:V}),te?.addEventListener("touchstart",X,{passive:!1,signal:V}),te?.addEventListener("touchmove",Q,{passive:!0,signal:V}),te?.addEventListener("touchend",he,{signal:V}),te?.addEventListener("touchcancel",he,{signal:V});return()=>{F.abort(),cancelAnimationFrame(q)}},[o,t,n,A,I,_]),{setStage:r,stage:o,room:i,zoom:S,narrow:e.narrow,tail:f&&S>=Wg?Math.max(g,i.width-R-u*S):g,editable:S>=Wg,inFit:a===null,fit:()=>A(null,f?{page:0}:{point:{x:R,y:Ei}}),at:()=>Math.max(0,((o?.scrollTop??0)+dZ-Ei)/(C.current.zoom||1)),step(E,O=M){let F=E>0?cZ.find(V=>V>S+.01):cZ.findLast(V=>V<S-.01);F&&A(F,{point:O})},show(E,O,F=!1){A(S>=Wg?a:f?Math.max(Wg,y):null,{page:f?E:0,at:O,top:F})},land:(E,O)=>A(a,{page:f?E:0,at:O,top:!0,now:!0}),reset:()=>A(null,{page:0,now:!0})}}var mn,pZ,uZ,fZ,K1,Ei,Jue,Que,mZ,Wg,efe,tfe,cZ,nfe,dZ,Y1,hZ=p(()=>{"use strict";mn=l(H(),1),pZ=l(er(),1),uZ=994,fZ=390,K1=94,Ei=87,Jue=19,Que=199,mZ=247,Wg=.4,efe=.1,tfe=2,cZ=[.1,.17,.25,.33,.5,.66,.8,1,1.25,1.5,2],nfe=280,dZ=52,Y1=e=>Math.min(tfe,Math.max(efe,e))});import{unlock as rfe}from"@spacepress-admin/admin-toolkit";function wZ(e,t){let n=rfe(e.select(VP.store)).getUndoManager();if(!xZ.has(n)){xZ.add(n);let{undo:i,redo:s}=n,a=(d,c)=>d?.filter(({id:u})=>{if(typeof u=="string")return!0;let f=`${u.name}/${u.recordId}`;return u.kind!==bZ?!DP.get(f):(DP.set(f,(DP.get(f)??0)+c),!1)});n.undo=()=>a(i(),1),n.redo=()=>a(s(),-1)}e.dispatch(VP.store).__unstableCreateUndoLevel();let[,o,r]=/^(.+)\/([^/]+)$/.exec(t);n.addRecord([{id:{kind:bZ,name:o,recordId:r},changes:{text:{from:yZ,to:++yZ}}}])}var VP,bZ,xZ,DP,yZ,vZ=p(()=>{"use strict";VP=l(wt(),1),bZ="spacepress/theirs",xZ=new WeakSet,DP=new Map,yZ=0});import{errorMessage as ife}from"@spacepress-admin/admin-toolkit";function RZ(e,{page:t,access:n,others:o}){let r=(0,Jc.useRegistry)(),{createErrorNotice:i,createInfoNotice:s,createSuccessNotice:a,createWarningNotice:d,removeNotice:c}=(0,Jc.useDispatch)(kZ.store),[u,f]=(0,lt.useState)(null),[m,g]=(0,lt.useState)(!0),[h,y]=(0,lt.useState)(null),[b,x]=(0,lt.useState)(null),w=(0,lt.useRef)(!1),S=(0,Jc.useSelect)(Y=>Y(Bo.store).__experimentalGetDirtyEntityRecords(),[]),v=S.filter(({kind:Y,name:me,key:Z})=>Y==="postType"&&Z!==void 0&&Object.hasOwn(Kp,me)),_=S.length-v.length,R=e&&wu(),{postType:C,postId:N}=t,P=(0,lt.useCallback)(Y=>{if(!e)return null;if(!n)return"access";let me=Y(Bo.store),we=(R?[{name:C,id:N},...me.__experimentalGetDirtyEntityRecords().flatMap(({kind:J,name:pe,key:Ae})=>J==="postType"&&Ae!==void 0?[{name:pe,id:Ae}]:[]),...cg().map(J=>({name:sr(J),id:J.id}))]:[]).filter(({name:J})=>Rn(J)).map(({name:J,id:pe})=>lP(me,J,pe));return we.includes("disconnected")?"reconnecting":we.includes("connecting")?"syncing":Y(_Z.store).isPostSavingLocked()?"locked":null},[e,n,R,C,N]),L=(0,Jc.useSelect)(P,[P]),[k,I]=(0,lt.useState)(!1);(0,lt.useEffect)(()=>{if(L!=="locked")return I(!1);let Y=setTimeout(()=>I(!0),4e3);return()=>clearTimeout(Y)},[L]);let A=L==="locked"&&R&&!k?"syncing":L,M=(0,lt.useRef)({holdOf:P,company:!1,found:u});M.current.holdOf=P,M.current.found=u,M.current.company||=o;let E=(0,lt.useCallback)(()=>{let Y=M.current.holdOf(r.select);if(Y==="access")throw new Error((0,yt.__)("You cannot edit this page any more. Your changes are still here, and you can copy them. Reload once you have access again.","spacepress-admin"));if(Y)throw new Error(Y==="reconnecting"?(0,yt.__)("Reconnecting. Your changes are still here.","spacepress-admin"):(0,yt.__)("This page is not ready to be saved yet. Your changes are still here.","spacepress-admin"))},[r]),O=(0,lt.useRef)(!1),F=(0,lt.useRef)(new Set),V=(0,lt.useCallback)(async()=>{let Y=await(0,Jr.default)({path:va+"/versions"});return O.current&&(Y.draft?f1(r,Y.draft.items):dg(),f(Y)),Y},[r]);(0,lt.useEffect)(()=>{if(!e)return;let Y=!0;return O.current=!0,V().then(({draft:me})=>{let Z=Y&&X1(me);!me||!Z||d((0,yt.sprintf)((0,yt.__)("%1$s was saved elsewhere since Version %2$d, so it shows the live text here. Version %2$d still has yours.","spacepress-admin"),Z,me.number),{id:"studio-stale"})}).catch(()=>{Y&&(g(!1),f(sfe))}),()=>{Y=!1,O.current=!1,dg(r)}},[e,V,r,d]);let B=(0,lt.useCallback)(()=>{let Y=r.select(Bo.store);return Y.__experimentalGetDirtyEntityRecords().flatMap(({kind:me,name:Z,key:we})=>{if(me!=="postType"||we===void 0||!Object.hasOwn(Kp,Z))return[];let J=Y.getEntityRecordNonTransientEdits("postType",Z,we);if(!Object.keys(J).length)return[];let pe="content"in J?{...J,content:Gc(r,Z,we,J.content,Rn(Z))}:J;return[{name:Z,id:we,edits:J,data:pe}]})},[r]),D=(0,lt.useCallback)(()=>{for(let{kind:Y,name:me,key:Z}of r.select(Bo.store).__experimentalGetDirtyEntityRecords())Y==="postType"&&Z!==void 0&&Object.hasOwn(Kp,me)&&Rn(me)&&h1(r,me,Z)},[r]);(0,lt.useEffect)(()=>{if(!R||!u)return;let Y=0,me=()=>{Y||=window.setTimeout(()=>{Y=0,w.current||D()},250)};me();let Z=r.subscribe(me,Bo.store);return()=>{Z(),clearTimeout(Y)}},[R,u,r,D]);let[U,$]=(0,lt.useState)(null),q=(0,lt.useCallback)(async(Y,me=null)=>{let Z=r.select(Bo.store),we=M.current.found?.draft??null,J=new Map(cg().map(se=>[jn(sr(se),se.id),se])),pe=new Map((Y.draft?.items??[]).map(se=>[jn(sr(se),se.id),se])),Ae=Array.from(pe).filter(([se,ne])=>!Rn(sr(ne))&&Z1(ne)!==Z1(J.get(se))&&Z.hasEditsForEntityRecord("postType",sr(ne),ne.id));if(Ae.length&&!me){let se=Y.versions.find(({id:ne})=>ne===Y.draft.id);return $({version:se,next:Y,pages:Ae.map(([,{title:ne}])=>`\u201C${ne}\u201D`).join(", ")}),!1}let Ue=Array.from(J).filter(([se,ne])=>pe.get(se)?.base!==ne.base&&Z.hasEntityRecord("postType",sr(ne),ne.id)),G=await Promise.all(Ue.map(async([,se])=>({item:se,row:await $Y(se)})));if(!O.current)return!1;let re=we!==null&&Y.versions.find(({id:se})=>se===we.id)?.state==="published";return r.batch(()=>{dg();for(let{item:se,row:ne}of G){let ge=sr(se),Ze=Z.getEntityRecord("postType",ge,se.id);re&&typeof Ze?._rev=="string"&&typeof ne._rev=="string"&&(ge==="sp_tsx_page"?window.spPageCopies?.became(Ze._rev,ne._rev):window.spComponentText?.became?.(se.id,ne._rev)),r.dispatch(Bo.store).receiveEntityRecords("postType",ge,[ne])}Y.draft&&f1(r,Y.draft.items);for(let se of new Set([...J.keys(),...pe.keys()])){let[ne,ge]=se.split("/");Rn(ne)||Z1(pe.get(se))===Z1(J.get(se))||!Z.hasEntityRecord("postType",ne,ge)||re&&!pe.has(se)||Z.hasEditsForEntityRecord("postType",ne,ge)&&!(me==="theirs"&&Ae.some(([ut])=>ut===se))||(r.dispatch(Bo.store).clearEntityRecordEdits("postType",ne,ge),wZ(r,se))}}),M.current.found=Y,f(Y),$(null),D(),!0},[r,D]),z=(0,lt.useRef)(!1),W=(0,lt.useCallback)(async()=>{if(!R||!M.current.found)return!0;if(w.current)return z.current=!0,!0;let Y=await(0,Jr.default)({path:va+"/versions"});if(!O.current||w.current)return!0;let me=M.current.found,Z=({versions:Ae})=>Ae.map(({id:Ue,state:G})=>Ue+G).join();if(Z(Y)===Z(me)&&Y.live===me.live)return!0;let we=new Map(me.versions.map(({id:Ae,state:Ue})=>[Ae,Ue])),J=Y.versions.find(({id:Ae,state:Ue})=>we.get(Ae)!==Ue),pe=await q(Y);return pe&&J&&!J.mine&&!we.has(J.id)?s((0,yt.sprintf)((0,yt.__)("%1$s saved Version %2$d.","spacepress-admin"),J.author,J.number),{id:"studio-peer",type:"snackbar"}):pe&&J?.state==="published"&&s((0,yt.sprintf)((0,yt.__)("Version %d was published. Visitors see it now.","spacepress-admin"),J.number),{id:"studio-peer",type:"snackbar"}),pe},[R,q,s]),X=(0,lt.useCallback)(async()=>{if(!R)return;let Y=await(0,Jr.default)({path:va+"/versions"});if(Y.draft?.id!==M.current.found?.draft?.id&&!await q(Y))throw new Error((0,yt.__)("Someone else saved a change to the same page. Choose which one to go on with first.","spacepress-admin"))},[R,q]),Q=(0,lt.useCallback)(async()=>{let Y=r.select(Bo.store);if(E(),R&&!await SI())throw new Error((0,yt.__)("Others are typing. Try again in a moment.","spacepress-admin"));D(),r.dispatch(SZ.store).__unstableMarkLastChangeAsPersistent();let me=!!M.current.found?.documents,Z=B().map(se=>{let ne=Rn(se.name)?Y.getEntityRecord("postType",se.name,se.id):void 0;return{...se,extra:{...typeof ne?.sp_base=="string"&&{sp_base:ne.sp_base},...ne&&me&&{sp_document:_I(jn(se.name,se.id))}}}}),we=new Set(Z.map(({name:se,id:ne})=>jn(se,ne))),J=cg(),{id:pe}=await(0,Jr.default)({path:va+"/reviews",method:"POST",data:{version:!0,...R&&{together:M.current.company}}}),Ae=(se,ne,ge)=>(0,Jr.default)({path:`/wp/v2/${Kp[se]}/${ne}`,method:"POST",data:{...ge,sp_review:pe}}),Ue=0;for(let se of J){let ne=sr(se);if(we.has(jn(ne,se.id)))continue;let{content:ge,_rev:Ze,...ut}=se.params;await Ae(ne,se.id,{...ut,...ne==="page"&&{sp_base:se.base},...Ze!==void 0&&{_rev:Ze},...ge!==void 0&&{content:$c(String(ge),Ze)},...me&&se.document&&{sp_document:se.document}}),Ue++}for(let{name:se,id:ne,data:ge,extra:Ze}of Z){let ut=J.find(et=>jn(sr(et),et.id)===jn(se,ne))?.params;await Ae(se,ne,{...ut,...ge,...Ze}),Ue++}E(),await(0,Jr.default)({path:`${va}/reviews/${pe}/seal`,method:"POST",data:{count:Ue,...R&&{after:M.current.found?.draft?.id??0}}}),R&&v0();let G=await(0,Jr.default)({path:va+"/versions"}),{draft:re}=G;if(re?.id!==pe)throw new Error((0,yt.__)("The version was saved, but could not be read back. Reload the page.","spacepress-admin"));return r.batch(()=>{f1(r,re.items);for(let{name:se,id:ne,edits:ge}of Z){let Ze=Y.getEntityRecord("postType",se,ne);Ze&&r.dispatch(Bo.store).receiveEntityRecords("postType",se,[Ze],void 0,!1,ge)}}),M.current.company=o,R?(M.current.found=G,f(G),D()):await V(),re},[r,B,V,E,R,D,o]),he=(0,lt.useCallback)(async()=>{await X();try{return await Q()}catch(Y){if(Y.code!=="version_moved")throw Y;return await X(),Q()}},[X,Q]),[te,ye]=(0,lt.useState)(null),ke=(0,lt.useCallback)(async Y=>{let me=r.select(Bo.store);for(let Z of Y){let we=sr(Z),J=me.getEntityRecord("postType",we,Z.id);if(!J)continue;let pe=await(0,Jr.default)({path:`/wp/v2/${Z.rest}/${Z.id}?context=edit`});typeof J._rev=="string"&&typeof pe._rev=="string"&&(we==="sp_tsx_page"?window.spPageCopies?.became(J._rev,pe._rev):window.spComponentText?.became?.(Z.id,pe._rev)),r.dispatch(Bo.store).receiveEntityRecords("postType",we,[pe])}},[r]),le=(0,lt.useCallback)(async(Y,me,Z)=>{if(w.current)return!1;w.current=!0,y(Y),c("studio-save");try{return await me(),!0}catch(we){return i(ife(we,Z),{id:"studio-save",type:"snackbar",explicitDismiss:!0}),!1}finally{w.current=!1,y(null),z.current&&(z.current=!1,W().catch(()=>{}))}},[i,c,W]),Se=(0,lt.useCallback)(()=>le("save",async()=>{if(E(),!B().length)return;let Y=u?.draft&&X1(u.draft),{number:me}=await he();c("studio-stale"),a(Y?(0,yt.sprintf)((0,yt.__)("Saved Version %1$d without the earlier change to %2$s. Version %3$d still has it.","spacepress-admin"),me,Y,u.draft.number):(0,yt.sprintf)((0,yt.__)("Saved Version %d. Visitors still see the live pages.","spacepress-admin"),me),{id:"studio-save",type:"snackbar"})},(0,yt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,B,he,E,a,c]),ie=(0,lt.useCallback)(()=>le("save",async()=>{if(E(),R){await X(),D();let pe=M.current.found?.draft??null,Ae=X1(pe);if(Ae&&!B().length)throw new Error((0,yt.sprintf)((0,yt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),Ae,pe.number));if((B().length||pe?.outdated)&&(pe=await he()),!pe)throw new Error((0,yt.__)("There is nothing to publish. Visitors see these pages.","spacepress-admin"));c("studio-stale"),ye(pe);return}let Y=u?.draft??null,me=await(0,Jr.default)({path:va+"/versions"}),Z=me.draft&&me.draft.id!==Y?.id?me.versions.find(({id:pe})=>pe===me.draft.id):void 0;if(Z&&!F.current.has(Z.id))throw F.current.add(Z.id),f(pe=>pe&&{...pe,versions:me.versions}),new Error((0,yt.sprintf)((0,yt.__)("Version %1$d was saved by %2$s since you opened these pages. Open it from the version menu first, then review yours if it is still right.","spacepress-admin"),Z.number,Z.author));if(Y&&me.draft?.id===Y.id&&(Y=me.draft),Y&&me.versions.find(({id:pe})=>pe===Y.id)?.state!=="ready"&&!B().length)throw await V(),new Error((0,yt.sprintf)((0,yt.__)("Version %d was published or closed by someone else. The pages show what visitors see now.","spacepress-admin"),Y.number));let J=X1(Y);if(J)throw new Error((0,yt.sprintf)((0,yt.__)("%1$s was saved elsewhere since Version %2$d, so it cannot be published. Make the change again and save a new version.","spacepress-admin"),J,Y.number));(!Y||Y.outdated||B().length)&&(Y=await he()),c("studio-stale"),ye(Y)},(0,yt.__)("The version could not be saved. Your changes are still here.","spacepress-admin")),[le,u,V,B,he,c,E,R,X,D]),ue=(0,lt.useCallback)(async Y=>{let me=R?te:u?.draft;if(E(),w.current||me?.id!==Y)throw new Error((0,yt.__)("This is no longer the version on these pages. Close this and review it again.","spacepress-admin"));w.current=!0,y("publish");try{let Z;await(0,Jr.default)({path:`${va}/reviews/${Y}/publish`,method:"POST"}).catch(G=>{Z=G});let we=await(0,Jr.default)({path:va+"/versions"}),J=we.versions.find(G=>G.id===Y)?.state==="ready",pe={...we,draft:J?me:null};if(R&&we.versions.find(G=>G.id===Y)?.state==="published")v0(),await q(we);else if(we.live!==me.number)throw R||f(pe),Z??new Error((0,yt.__)("The pages were published, but have changed since. Open the live page to check it.","spacepress-admin"));R||(dg(),await ke(me.items),f(pe));let Ae=r.select(Bo.store),Ue=me.items.flatMap(G=>(G.rest==="pages"?Ae.getEntityRecord("postType","page",G.id)?.status:"publish")==="publish"?[]:[G.title]);x({number:me.number,hidden:Ue})}finally{w.current=!1,y(null)}},[u,te,R,q,E,ke,r]),de=v.length>0;return(0,lt.useEffect)(()=>{de&&x(null)},[de]),{ready:u!==null,supported:m,busy:h,unsaved:de,others:_,save:Se,review:ie,reviewing:te,closeReview:()=>ye(null),publish:ue,announced:b,reload:V,collect:B,sync:W,hold:A,shared:R,open:v.map(({name:Y})=>Y),conflict:U,settleConflict:Y=>{U&&q(U.next,Y)},build:u?.build??null,draft:u?.draft??null,live:u?.live??null,versions:u?.versions??[],dismiss:()=>x(null)}}var lt,Jr,SZ,Bo,Jc,_Z,yt,kZ,va,X1,Z1,sfe,CZ=p(()=>{"use strict";lt=l(H(),1),Jr=l(so(),1),SZ=l(tn(),1),Bo=l(wt(),1),Jc=l(Pe(),1),_Z=l($r(),1),yt=l(Ie(),1),kZ=l(ho(),1);Sr();ug();vZ();Sg();m1();va="/spacepress-admin/v1",X1=e=>e?.items.filter(({stale:t})=>t).map(({title:t})=>`\u201C${t}\u201D`).join(", ")??"",Z1=e=>{let{_rev:t,...n}=e?.params??{};return JSON.stringify(n)},sfe={draft:null,live:null,versions:[]}});function TZ({on:e,live:t,page:n,body:o,stage:r}){let i=(0,EZ.useRegistry)(),{at:s}=r,a=(0,$g.useCallback)(()=>{if(!e||!t||!o||!r.editable)return;let c=i.select(J1.store),u=c.getSelectedBlockClientId(),f=c.getSelectionStart(),m=c.getSelectionEnd(),g={place:Zc(o.ownerDocument,s())};u&&(g.block={name:c.getBlockName(u)??"",path:[...c.getBlockParents(u),u].map(h=>c.getBlockIndex(h)),...f.clientId===u&&m.clientId===u&&f.attributeKey&&f.attributeKey===m.attributeKey&&f.offset!==void 0&&m.offset!==void 0&&{text:{key:f.attributeKey,start:f.offset,end:m.offset}}}),vl.set(n,g)},[e,t,o,r.editable,s,i,n]);(0,$g.useEffect)(()=>e?kv(a):void 0,[e,a]);let d=(0,$g.useCallback)(({block:c})=>{let u=i.select(J1.store);if(!c||u.getSelectedBlockClientId())return;let f="";for(let h of c.path)f=u.getBlockOrder(f)[h]??"gone";if(u.getBlockName(f)!==c.name)return;let{selectBlock:m,selectionChange:g}=i.dispatch(J1.store);c.text?g(f,c.text.key,c.text.start,c.text.end):m(f,null)},[i]);return{remember:a,reselect:d}}var $g,J1,EZ,PZ=p(()=>{"use strict";$g=l(H(),1),J1=l(tn(),1),EZ=l(Pe(),1);gi();q1()});var IZ=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='5939a87e4d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","5939a87e4d"),e.appendChild(document.createTextNode(`.studio-off {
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
    background: var(--studio-paper);
    border-bottom: 1px solid var(--studio-pressed);
    pointer-events: auto;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    inset: 0 0 auto;
  }

  .studio-header .studio-pill {
    height: 44px;
    box-shadow: none;
    padding: 0;
  }

  .studio-header .studio-tool, .studio-header .spacepress-admin-site-icon-link {
    width: 40px;
    height: 44px;
  }

  .studio-header .studio-text {
    height: 44px;
    padding-inline: 5px;
  }

  .studio-header .studio-segments {
    background: var(--studio-quiet);
    border-radius: 12px;
    padding: 3px;
  }

  .studio-header .studio-segments button {
    border-radius: 9px;
    min-width: 44px;
    height: 38px;
    padding-inline: 9px;
  }

  .studio-header .studio-segments button[aria-pressed="true"] {
    background: var(--studio-paper);
    box-shadow: 0 1px 3px #00000021;
  }

  .studio-space .studio-text > span {
    max-width: 70px;
  }

  .studio-space-between {
    flex: 1 1 0;
  }
}

@media (width <= 1000px) and (width >= 782px) {
  .studio-header .studio-version {
    flex: 0 auto;
    min-width: 142px;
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
    border-radius: 10px 3px 3px 10px;
  }

  .studio-split .components-dropdown button {
    border-radius: 3px 10px 10px 3px;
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
    inset-block-start: 8px;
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

@media (width <= 781px) {
  .studio-header {
    flex-wrap: wrap;
    gap: 0 4px;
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
    inset-block-start: 48px;
  }

  .studio-preview, .studio-outline, .studio-notices {
    inset-block-start: 100px;
  }

  .studio-outline {
    max-height: calc(100% - 110px - var(--studio-keyboard, 0px));
  }

  .studio-space .studio-text > span {
    max-width: 54px;
  }
}

@media (width <= 781px) and (width <= 365px) {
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
    padding-inline: 4px;
  }

  .studio-inspector[data-field] .studio-trail li:first-child:has( + li + li), .studio-inspector[data-field] .studio-trail li:nth-last-child(2):before {
    display: none;
  }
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
  box-shadow: none;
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
  outline: 2px solid var(--sp-primary);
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
    inset: 98px 0 var(--studio-keyboard, 0px);
    width: 100%;
    border-radius: 16px 16px 0 0;
    padding-block-end: calc(20px + env(safe-area-inset-bottom));
  }
}
`)),document.head.appendChild(e)}});var MZ={};Wt(MZ,{Studio:()=>lfe});import{unlock as afe}from"@spacepress-admin/admin-toolkit";function lfe({postType:e,postId:t,isPreview:n,entityEditorPath:o,children:r}){let i=(0,Qr.useRegistry)(),s=(0,t0.useViewportMatch)("medium","<"),a=(0,t0.useMediaQuery)("(max-width: 1000px)"),{canvas:d}=PG(),[c,u]=(0,De.useState)(null),f=c?.postType===e&&c.postId===t?c:null,m=f?.body??null,g=fK({postType:e,postId:t},m,!!f?.layout,n,o),h=(0,De.useRef)(()=>{}),y=NK({on:g.enabled,postType:e,postId:t,onVersions:(0,De.useCallback)(()=>h.current(),[])}),{people:b}=y,x=RZ(g.enabled,{page:{postType:e,postId:t},access:y.access,others:b.length>0}),{sync:w}=x;h.current=()=>void w().catch(()=>{});let S=(0,Qr.useSelect)(ce=>{let He=g.enabled&&ce(e0.store).getEntityRecord("postType",e,t);return!!He&&He.status==="auto-draft"},[g.enabled,e,t]),v=g.enabled&&x.supported&&!S,[_,R]=(0,De.useState)(null);(0,De.useEffect)(()=>{S&&R(!0)},[S]);let C=v&&!(_??!!f?.deck),{pages:N,key:P,capture:L}=g,k=N.findIndex(ce=>ce.key===P),I=Math.max(0,k),A=k>=0,M=N.find(ce=>ce.key===P),[E,O]=(0,De.useState)(!1),F=s||E,[V,B]=(0,De.useState)(!1),[D,U]=(0,De.useState)(null),[$,q]=(0,De.useState)(!1),[z,W]=(0,De.useState)(!1),[X,Q]=(0,De.useState)(null),[he,te]=(0,De.useState)(null),[ye,ke]=(0,De.useState)(null),[le,Se]=(0,De.useState)(!1),ie=F?fZ:uZ,ue=gZ({count:Math.max(1,N.length),width:ie,all:d,outline:V&&!D,narrow:a,aside:le},C&&!D,m),de=HK(m,P,!!f?.layout,C),[Y,me]=(0,De.useState)({}),Z=(0,De.useCallback)((ce,He)=>me(at=>at[ce]===He?at:{...at,[ce]:He}),[]),we=Math.max(...(d?N:N.filter(ce=>ce.key===P)).map(ce=>Y[ce.key]??0),0),J=(0,Qr.useSelect)(ce=>{let He=ce(e0.store).getEntityRecord("root","__unstableBase",void 0);return He?.home?new URL(He.home).pathname.replace(/\/*$/,"/"):void 0},[]),{draft:pe}=x,Ae=pe&&!pe.outdated&&!pe.items.some(({stale:ce})=>ce)?pe.id:null,Ue=ce=>{let He=g.unsaved.has(ce.key)?LG(ce.key):void 0;return He?{html:He}:Ae?{version:Ae}:null};(0,De.useLayoutEffect)(()=>{if(C)return(0,du.addFilter)("spacepress.blockPanel","spacepress/studio",()=>!a),(0,du.addFilter)("spacepress.pictureInPanel","spacepress/studio",()=>!0),()=>{(0,du.removeFilter)("spacepress.blockPanel","spacepress/studio"),(0,du.removeFilter)("spacepress.pictureInPanel","spacepress/studio")}},[C,a]);let G=(0,Qr.useSelect)(ce=>ce(Q1).getActiveComplementaryArea("core"),[]),re=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{!C||!G||G===H1||(re.current=G,i.dispatch(Q1).disableComplementaryArea("core"))},[C,G,i]),(0,De.useEffect)(()=>{if(C)return()=>{re.current&&i.dispatch(Q1).enableComplementaryArea("core",re.current),re.current=null}},[C,i]);let{enableComplementaryArea:se}=(0,Qr.useDispatch)(Q1),ne=ce=>{U(null),R(!0),s||setTimeout(()=>void se("core",ce))},{reload:ge,save:Ze}=x;iZ({ready:C&&x.ready,build:x.build,draft:x.draft,collect:x.collect});let ut=(0,De.useCallback)(()=>{R(!1),ge()},[ge]);(0,De.useEffect)(()=>{if(!C)return;let ce=m?.ownerDocument,He=at=>{at.key.toLowerCase()!=="s"||!(at.metaKey||at.ctrlKey)||at.shiftKey||at.altKey||(at.preventDefault(),at.stopImmediatePropagation(),Ze())};return window.addEventListener("keydown",He,!0),ce?.defaultView?.addEventListener("keydown",He,!0),()=>{window.removeEventListener("keydown",He,!0),ce?.defaultView?.removeEventListener("keydown",He,!0)}},[C,m,Ze]),(0,De.useEffect)(()=>C?AG(Ze):void 0,[C,Ze]);let{zoom:et,stage:bt,show:ln,land:jo}=ue;(0,De.useEffect)(()=>{m?.ownerDocument.documentElement?.style.setProperty("--studio-line",1.5/et+"px")},[m,et]);let So=(0,De.useRef)(P),cn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{So.current===P||!A||(So.current=P,C&&ln(I,cn.current?.key===P||d?void 0:vl.get(P)?.place.y,!0))},[P,I,A,C,ln,d]);let ro=(0,De.useRef)(null),ct=C&&de.ready&&de.height!==void 0&&(A||!d);(0,De.useLayoutEffect)(()=>{if(!ct||!("activeViewTransition"in document))return;let ce=document.activeViewTransition;ce instanceof ViewTransition&&ce.skipTransition()},[ct,P]),(0,De.useEffect)(()=>{if(!ct||!m||ro.current)return;ro.current=P;let ce=i.select(Sa.store),He=ce.getSelectedBlockClientId(),at=He&&ce.getBlockOrder().length>1?m.querySelector(`[data-block="${He}"]`):null;at&&ln(I,at.getBoundingClientRect().top)},[ct,m,P,I,i,ln]);let{remember:io,reselect:Yt}=TZ({on:C,live:ct,page:P,body:m,stage:ue}),[_o,br]=(0,De.useState)(!1),xr=(0,De.useCallback)(()=>d||a||le?!1:(Se(!0),!0),[d,a,le]),{hush:yr,revealField:st}=kK({on:ct&&ue.editable&&!D,stage:bt,body:m,narrow:a,makeRoom:xr}),rn=(0,Qr.useSelect)(ce=>!!ce(Sa.store).getSelectedBlockClientId(),[]);(0,De.useEffect)(()=>{if(rn||!le)return;let ce=setTimeout(()=>Se(!1),600);return()=>clearTimeout(ce)},[rn,le]);let dn=(0,De.useRef)(null);(0,De.useLayoutEffect)(()=>{if(!ct||!m){dn.current=null;return}if(dn.current===P)return;dn.current=P;let ce=cn.current?.key===P?cn.current.place:void 0;cn.current=null;let He=vl.get(P);if(ce){ro.current??=P,yr(),jo(I,lu(m.ownerDocument,ce));return}!He||d||(yr(),jo(I,lu(m.ownerDocument,He.place)),Yt(He))},[ct,m,P,I,d,_o,jo,Yt,yr]),aZ({on:C&&ue.editable&&!D,live:ct,page:P,stage:bt,body:m});let Ut=ct&&ue.editable&&!D,Un=(0,Qr.useSelect)(ce=>{let He=ce(Sa.store),at=He.getBlockOrder(),wr=He.getSelectedBlockClientId()??(at.length===1?at[0]:null),Ii=wr&&He.getBlockName(wr),ti=Ii&&window.spContentBlocks?.[Ii];return ti&&Object.keys(ti.fields).length?wr:null},[]),[Ln,Pi]=(0,De.useState)(null),qe=(0,Qr.useSelect)(ce=>ce(e0.store).getCurrentUser()?.id,[]),_t=bX({on:C&&!D,postType:e,postId:t,body:ct?m:null}),It=!!Ln&&Ln===Un&&rn&&Ut&&!_t.open;(0,De.useEffect)(()=>{It||Pi(null)},[It]);let zo=ce=>{ce!==It&&(i.dispatch(Sa.store).__unstableMarkLastChangeAsPersistent(),ce&&Un?(B(!1),ke(null),rn||i.dispatch(Sa.store).selectBlock(Un,null),Pi(Un)):(Pi(null),st()))},Uo=(0,Qr.useSelect)(ce=>!!ce(Oe).getDashboardContext()?.page_comments,[]),ei=b.some(ce=>ce.here);vX({on:Ut&&ei,page:P,body:m,stage:bt});let Wo=dX({people:C&&!D?b:[],me:qe,switcher:g,body:ct?m:null,live:ct,stage:ue,index:I}),Ca=(ce,He,at)=>{io(),ln(He,at),a&&B(!1),ce.key!==P&&(So.current=ce.id===null||!d?So.current:ce.key,g.open(ce))},ed=ce=>{L(),io();let He=ct&&m&&ue.editable?Zc(m.ownerDocument,ue.at()):vl.get(P)?.place;ue.reset(),rT({canvas:ce}),!ce&&He&&(cn.current={key:P,place:He},dn.current=null,br(at=>!at))},td=ce=>{ce&&(L(),io(),eI.current=ce.key===P&&ct&&m?Zc(m.ownerDocument,ue.at()):vl.get(ce.key)?.place??null,U(ce))},eI=(0,De.useRef)(null),tI=(0,De.useRef)(null),KJ=()=>{let ce=tI.current?.();if(U(null),!ce)return;let{page:He,place:at}=ce;if(He.key===P){at&&m&&jo(I,lu(m.ownerDocument,at)),yr();return}at&&(cn.current={key:He.key,place:at}),g.open(He)},XJ=ce=>{let He=new URL(ce,window.location.origin).pathname;td(N.find(at=>at.path!==null&&mg(at.path)===mg(He))??M)},nI=ce=>{let He=i.select(Sa.store).getSelectedBlockClientId(),at=ct&&m?.ownerDocument.defaultView?.frameElement,wr=He&&m?.querySelector(`[data-block="${He}"]`),Ii=wr&&(wr.querySelector("[data-studio-chosen]")??wr).getBoundingClientRect(),ti=bt?.getBoundingClientRect();if(!at||!Ii||!ti)return ue.step(ce);let bu=at.getBoundingClientRect(),Ea={x:bu.left-ti.left+(Ii.left+Ii.width/2)*et,y:bu.top-ti.top+(Ii.top+Math.min(Ii.height,80)/2)*et};ue.step(ce,Ea.x>0&&Ea.x<ti.width&&Ea.y>0&&Ea.y<ti.height?Ea:void 0)},d0=(0,De.useRef)(null),ZJ=()=>{B(!1),document.querySelector("[data-studio-outline]")?.focus()};(0,De.useEffect)(()=>{if(!V||!a)return;d0.current?.querySelector("[aria-current]")?.focus({preventScroll:!0});let ce=at=>{let wr=at.target;!d0.current?.contains(wr)&&!wr.closest?.("[data-studio-outline]")&&B(!1)},He=m?.ownerDocument;return document.addEventListener("pointerdown",ce,!0),He?.addEventListener("pointerdown",ce,!0),()=>{document.removeEventListener("pointerdown",ce,!0),He?.removeEventListener("pointerdown",ce,!0)}},[V,a,m]);let JJ=ce=>{if(ce.button!==0||ce.pointerType==="touch"||!bt||ce.target!==ce.currentTarget&&ce.target!==ce.currentTarget.firstElementChild)return;i.dispatch(Sa.store).clearSelectedBlock();let{clientX:He,clientY:at}=ce,{scrollLeft:wr,scrollTop:Ii}=bt,ti=Ea=>bt.scrollTo(wr-Ea.clientX+He,Ii-Ea.clientY+at),bu=()=>{bt.removeAttribute("data-panning"),window.removeEventListener("pointermove",ti),window.removeEventListener("pointerup",bu)};bt.setAttribute("data-panning",""),window.addEventListener("pointermove",ti),window.addEventListener("pointerup",bu)},oI=(0,De.useCallback)(ce=>u(ce),[]),rI=(0,De.useMemo)(()=>N.flatMap(ce=>ce.path===null?[]:[ce.link]),[N]),QJ=(0,De.useMemo)(()=>({on:C,available:v,body:m,data:It,links:rI,report:oI,showStudio:ut,setField:te,whole:ye,setWhole:ke,notesRoom:C?X:null}),[C,v,m,It,rI,oI,ut,ye,X]);return(0,Nt.jsx)(CT.Provider,{value:QJ,children:(0,Nt.jsxs)("div",{className:C?"studio":"studio-off","data-narrow":a||void 0,"data-fields":It||void 0,"data-previewing":D?"":void 0,style:{"--top":Ei+"px","--w":ie,"--gap":K1,"--count":d?Math.max(1,N.length):1,"--tall":we,"--tail":ue.tail+"px"},children:[C&&(0,Nt.jsx)(IX,{data:It,setData:Ut&&Un&&!_t.open?zo:void 0,back:(0,Nt.jsx)(TY,{postType:e}),previewing:!!D,setPreviewing:ce=>{ce!==!!D&&(ce?td(M):KJ())},phone:F,setPhone:O,outline:V,setOutline:B,all:d,setAll:ed,many:N.length>1,narrow:a,versions:x,liveUrl:M&&M.path!==null?M.link:void 0,shareable:x.unsaved&&!x.hold,share:()=>q(!0),people:b,pages:N,follow:Wo,notes:_t,chat:()=>W(!0),openTools:()=>ne(i.select(Sa.store).getSelectedBlockClientId()?"edit-post/block":"edit-post/document")}),(0,Nt.jsx)("div",{ref:ue.setStage,className:C?"studio-stage":"studio-off",inert:C&&(D||It)?"true":void 0,onPointerDown:C?JJ:void 0,children:(0,Nt.jsxs)("div",{className:C?"studio-row-of-pages":"studio-off",children:[C&&(0,Nt.jsx)(UK,{switcher:g,homePath:J,stage:ue,all:d,width:ie,live:ct,editorHeight:ct?de.height:void 0,copyOf:Ue,people:b,onHeight:Z,open:Ca,preview:td,openTools:()=>ne("edit-post/document")}),(0,Nt.jsx)("div",{className:C?"studio-editor":"studio-off","data-live":ct||void 0,inert:C&&!Ut?"true":void 0,style:C?{"--i":d?I:0,"--h":de.height??640}:void 0,children:(!g.enabled||x.ready)&&r}),Ut&&m&&!a&&!he&&(0,Nt.jsx)(R1,{body:m,index:d?I:0,height:de.height})]})}),C&&V&&!D&&!It&&(0,Nt.jsx)(qX,{people:b,switcher:g,homePath:J,body:ct?m:null,height:de.height,region:d0,close:ZJ,open:Ca,reveal:ce=>{ln(I,ce),a&&B(!1)}}),C&&!D&&ct&&m&&bt&&ei&&(0,Nt.jsx)(sX,{page:P,body:m,stage:bt,me:qe}),C&&!D&&(0,Nt.jsx)(QK,{notes:_t,room:Q,comments:Uo&&M&&M.path!==null?M.link+"#spacefastPanel=comments":null}),C&&Wo.following&&(0,Nt.jsx)("div",{className:"studio-following",role:"status",style:{"--person":Wo.following.color,"--person-ink":eu(Wo.following.color)},children:(0,Nt.jsx)("button",{type:"button",onClick:()=>Wo.follow(null),children:(0,Rs.sprintf)((0,Rs.__)("Following %s. Stop","spacepress-admin"),Wo.following.name)})}),Ut&&m&&!_t.open&&(0,Nt.jsx)(FX,{index:d?I:0,body:m,height:de.height,locked:!!f?.locked,field:he,narrow:a}),C&&D&&(0,Nt.jsx)(XX,{switcher:g,start:D,from:eI.current,shown:tI,phone:F,copyOf:Ue,exit:()=>U(null)},D.key),C&&!D&&!It&&(0,Nt.jsxs)("div",{role:"group","aria-label":(0,Rs.__)("Zoom","spacepress-admin"),className:"studio-pill studio-zoom",children:[(0,Nt.jsx)(gt,{icon:TC,label:(0,Rs.__)("Zoom out","spacepress-admin"),onClick:()=>nI(-1)}),(0,Nt.jsxs)("button",{type:"button",className:"studio-text","aria-label":(0,Rs.__)("Fit to the window","spacepress-admin"),onClick:ue.fit,children:[Math.round(et*100),"%"]}),(0,Nt.jsx)(gt,{icon:mc,label:(0,Rs.__)("Zoom in","spacepress-admin"),onClick:()=>nI(1)}),N.length>1&&(0,Nt.jsx)(gt,{icon:nm,label:d?(0,Rs.__)("Edit one page","spacepress-admin"):(0,Rs.__)("Show all pages","spacepress-admin"),pressed:d,onClick:()=>ed(!d)})]}),C&&(0,Nt.jsx)(UX,{versions:x}),C&&x.reviewing!==null&&(0,Nt.jsx)(JX,{id:x.reviewing.id,versions:x,close:x.closeReview,look:XJ},x.reviewing.id),z&&(0,Nt.jsx)(GK,{versions:x,close:()=>W(!1)}),$&&(0,Nt.jsx)(eK,{close:()=>q(!1)})]})})}var De,Sa,NZ,t0,e0,Qr,du,Rs,Nt,Q1,AZ=p(()=>{"use strict";De=l(H(),1),Sa=l(tn(),1),NZ=l($r(),1),t0=l(er(),1),e0=l(wt(),1),Qr=l(Pe(),1),du=l(Ta(),1),Rs=l(Ie(),1);$e();tK();v1();mK();gi();WT();rP();WK();dP();qK();pP();lX();pX();xX();Sg();SX();eo();bi();NX();jX();WX();YX();q1();ZX();QX();sZ();us();QT();lZ();hZ();CZ();PZ();IZ();Nt=l(T(),1),{interfaceStore:Q1}=afe(NZ.privateApis)});function LZ(e){return(0,OZ.lazy)(async()=>{let[{Studio:t},{entityEditorPath:n}]=await Promise.all([Promise.resolve().then(()=>(AZ(),MZ)),import("@spacepress-admin/schema")]);return{default:o=>(0,BP.jsx)(t,{postType:o.postType,postId:o.postId,isPreview:!!o.isPreview,entityEditorPath:n,children:(0,BP.jsx)(e,{...o})})}})}var OZ,BP,DZ=p(()=>{"use strict";OZ=l(H(),1),BP=l(T(),1)});function zZ(){let{on:e,notesRoom:t,body:n}=Sn(),[o]=(0,Ol.useState)(()=>{let a=document.createElement("div");return a.className="studio-sidebar-room",a}),[r,i]=(0,Ol.useState)(!1);(0,Ol.useEffect)(()=>{t&&i(!0)},[t]);let s=(0,FZ.useSelect)(a=>[a(HZ.store).getSettings().isPreviewMode,a(jZ.store).get("core","distractionFree")].map(Boolean).join(),[]);return(0,Ol.useLayoutEffect)(()=>{if(!r)return;let a=t??(e?null:n?.ownerDocument.defaultView?.frameElement?.closest(".interface-interface-skeleton")?.querySelector(".interface-interface-skeleton__sidebar"));a?a.append(o):o.remove()},[r,t,e,n,o,s]),(0,Ol.useEffect)(()=>()=>o.remove(),[o]),r?(0,VZ.createPortal)((0,UZ.jsx)(BZ.Slot,{name:"ComplementaryArea/core"},s),o):null}var Ol,VZ,BZ,HZ,FZ,jZ,UZ,WZ=p(()=>{"use strict";Ol=l(H(),1),VZ=l(vr(),1),BZ=l(nt(),1),HZ=l(tn(),1),FZ=l(Pe(),1),jZ=l(ag(),1);bi();UZ=l(T(),1)});var $Z=p(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3370fc1746']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3370fc1746"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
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
`)),document.head.appendChild(e)}});import{useNavigate as cfe,privateApis as dfe}from"@wordpress/route";import{unlock as pfe,useRouter as ufe}from"@spacepress-admin/admin-toolkit";function GZ(e,t,n){let o=cfe(),r=ufe(),i=ffe(),s=(0,Ll.useRef)(t?null:e??null);(0,Ll.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let a=(0,Ll.useCallback)(u=>{o({to:n(u.postType,u.postId)})},[o,n]),d=e&&!Tl(e.postType)&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),c=i&&d;return(0,Ll.useMemo)(()=>({onNavigateToEntityRecord:a,onNavigateToPreviousEntityRecord:c?r.history.back:void 0}),[a,c,r.history.back])}var Ll,ffe,qZ=p(()=>{"use strict";Ll=l(H(),1);v1();({useCanGoBack:ffe}=pfe(dfe))});function mfe(){let e=(0,KZ.useSelect)(t=>t(XZ.store).get("core","showIconLabels"),[]);(0,YZ.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var YZ,KZ,XZ,ZZ,JZ=p(()=>{"use strict";YZ=l(H(),1),KZ=l(Pe(),1),XZ=l(ag(),1);ZZ=mfe});import{useNavigate as gfe}from"@wordpress/route";function tJ(e,t,n){let o=gfe(),r=(0,n0.useRef)(null),i=(0,QZ.useSelect)(s=>{let a=s(eJ.store).getEntityRecord("postType",e,t);return!a||!("status"in a)?null:String(a.status)},[e,t]);(0,n0.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,o({to:n(e,t),replace:!0}))},[i,e,t,o,n])}var n0,QZ,eJ,nJ=p(()=>{"use strict";n0=l(H(),1),QZ=l(Pe(),1),eJ=l(wt(),1)});function iJ(e,t){let n=(0,o0.useSelect)(r=>{let i=r(rJ.store).getLastEntitySaveError("postType",e,t);if(!i||typeof i!="object"||!("code"in i)||!hfe.includes(i.code))return null;let s=r(HP.store).getNotices().find(a=>a.id==="editor-save"&&a.status==="error");return s&&"message"in i&&typeof i.message=="string"&&s.content!==i.message?i.message:null},[e,t]),{createErrorNotice:o}=(0,o0.useDispatch)(HP.store);(0,oJ.useEffect)(()=>{n&&o(n,{id:"editor-save"})},[n,o])}var oJ,o0,rJ,HP,hfe,sJ=p(()=>{"use strict";oJ=l(H(),1),o0=l(Pe(),1),rJ=l(wt(),1),HP=l(ho(),1),hfe=["sp_stale_revision","source_conflict","invalid_tsx_page"]});import{useNavigate as bfe,useLinkProps as xfe}from"@wordpress/route";import{unlock as yfe,SiteIconBackButton as wfe}from"@spacepress-admin/admin-toolkit";function aJ(){let{permalink:e,label:t}=(0,Gg.useSelect)(o=>{let r=o(_a.store),i=r.getCurrentPostType(),s=i?o(lJ.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,zt.jsx)(_a.PluginMoreMenuItem,{icon:Zi,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,pu.__)("View post","spacepress-admin")}):null}function Rfe({to:e}){let t=Np(),n=(0,Dl.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,mr.useEffect)(()=>{if(t)return q2(!0),()=>q2(!1)},[t]),t?.compact?(0,zt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,pu.__)("Dashboard","spacepress-admin"),children:[(0,zt.jsx)(it,{variant:"minimal",tone:"neutral",icon:Xi,label:(0,pu.__)("Go back","spacepress-admin"),onClick:()=>Oc("admin")}),(0,zt.jsx)(_a.PluginMoreMenuItem,{icon:gc,onClick:()=>Oc("palette"),children:(0,pu.__)("Search","spacepress-admin")}),n&&(0,zt.jsx)(aJ,{})]}):(0,zt.jsxs)(zt.Fragment,{children:[!t&&(0,zt.jsx)(wfe,{to:e,canRestore:()=>!_v()}),n&&(0,zt.jsx)(aJ,{})]})}function Cfe(e,t,n){return e==="sp_tsx_page"?"/":n.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:n.slice(0,n.lastIndexOf("/"))||"/"}function Efe({settings:e,postType:t,postId:n,isPreview:o=!1,editLink:r,entityEditorPath:i}){let s=r??i(t,n);ZZ(),tJ(t,n,i),iJ(t,n);let a=bfe(),d=(0,mr.useRef)(),c=(0,Dl.useRefEffect)(M=>{M.inert=!0;function E(){r!==null&&a({to:s})}return M.parentElement?.addEventListener("click",E),()=>{M.parentElement?.removeEventListener("click",E),M.inert=!1}},[a,s,r]),{page:u,site:f,pageStyles:m,images:g,body:h,setBody:y,deck:b,styleRef:x,focusRef:w,revisionsRef:S}=VY(t,n,o),v=gY(h,t,n,o),{report:_}=Sn();(0,mr.useEffect)(()=>_({postType:t,postId:n,body:f?h:null,layout:!!f?.layout,locked:v.mode==="content",deck:!!u&&b}),[_,t,n,h,f,u,v.mode,b]);let R=(0,Dl.useMergeRefs)([x,w,o?c:null,d,y]),C=(0,mr.useRef)(null),N=xfe({to:s}),P=(0,Dl.usePrevious)(o)??o;(0,mr.useEffect)(()=>{o!==P&&(o?C.current?.focus():d.current?.focus())},[o,P]);let L=GZ({postType:t,postId:n},o,i),k=(0,Gg.useSelect)(M=>M(_a.store).getRenderingMode()==="template-locked",[]),{setRenderingMode:I}=(0,Gg.useDispatch)(_a.store);(0,mr.useLayoutEffect)(()=>{k&&I("post-only")},[k,I]);let A=(0,mr.useMemo)(()=>({...e,...L,supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only",templateLock:v.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:v.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:v.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:o||v.mode==="interact"}),[e,o,L,v.mode]);return!t||!n?null:(0,zt.jsxs)("div",{ref:S,className:"spacepress-admin-site-editor","data-fixed-page":v.fixed||void 0,"data-editor-mode":v.mode,children:[(0,zt.jsxs)(vfe,{postType:t,postId:n,settings:A,styles:e.styles,forceDisableBlockTools:o,contentRef:R,iframeProps:{tabIndex:o?-1:0},children:[!o&&(0,zt.jsx)(_fe,{children:(0,zt.jsx)(BY,{canvas:v,page:u,site:f,pageStyles:m,body:h,deck:b,children:(0,zt.jsx)(Rfe,{to:Cfe(t,n,s)})})}),f&&g.map((M,E)=>(0,zt.jsx)(rY,{postId:n,postType:t,slot:M,interact:v.mode==="interact"},n+":"+E)),(0,zt.jsx)(kfe,{}),!o&&(0,zt.jsx)(zZ,{})]}),v.fixed&&(0,zt.jsx)(uq,{}),v.mode==="interact"&&(0,zt.jsx)(bY,{body:h,exit:v.exit}),(0,zt.jsx)(Sfe,{isActive:!o}),o&&r!==null&&(0,zt.jsx)("a",{...N,className:ee("spacepress-admin-site-editor__hyperlink",N.className),"aria-label":(0,pu.__)("Edit","spacepress-admin"),ref:C})]})}var mr,lJ,Gg,_a,pu,Dl,zt,vfe,Sfe,_fe,kfe,Tfe,cJ,dJ=p(()=>{"use strict";Me();Kt();$e();xv();mr=l(H(),1),lJ=l(wt(),1),Gg=l(Pe(),1),_a=l($r(),1),pu=l(Ie(),1),Dl=l(er(),1);Tv();oq();iq();Iv();Xq();iY();HY();FT();gi();DZ();bi();WZ();$Z();qZ();JZ();nJ();sJ();zt=l(T(),1),{Editor:vfe,FullscreenMode:Sfe,BackButton:_fe,PreferencesModal:kfe}=yfe(_a.privateApis);Tfe=(0,mr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:n}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function o(r){return(0,zt.jsx)(Efe,{...r,entityEditorPath:n})}return{default:t(e(o))}}),cJ=LZ(Tfe)});function qg({children:e}){return(0,pJ.jsx)(bo,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:e})}var pJ,FP=p(()=>{"use strict";ul();pJ=l(T(),1)});import{unlock as Pfe}from"@spacepress-admin/admin-toolkit";function Nfe({settings:e,template:t,postType:n,postId:o}){let r=(0,r0.useRef)(null);return(0,ka.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,ka.jsx)(Cs.BlockContextProvider,{value:{postId:o,postType:n},children:(0,ka.jsx)(Ife,{value:t,settings:e,children:(0,ka.jsx)(Cs.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,ka.jsxs)(uJ.Disabled,{children:[(0,ka.jsx)(Cs.__unstableEditorStyles,{styles:e.styles}),(0,ka.jsx)(Cs.BlockList,{renderAppender:!1})]})})})})})}var r0,uJ,Cs,ka,Ife,Mfe,fJ,mJ=p(()=>{"use strict";r0=l(H(),1),uJ=l(nt(),1),Cs=l(tn(),1);Tv();ka=l(T(),1),{ExperimentalBlockEditorProvider:Ife}=Pfe(Cs.privateApis);Mfe=(0,r0.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(Nfe))}}),fJ=Mfe});function jP({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,hJ.jsx)("iframe",{src:t.toString(),title:(0,gJ.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var gJ,hJ,bJ=p(()=>{"use strict";gJ=l(Ie(),1),hJ=l(T(),1)});var yJ=xt((Cnt,xJ)=>{"use strict";xJ.exports=window.wp.blockSerializationDefaultParser});function Afe(e){let t=(0,Ra.rawHandler)({HTML:e}),n=e;for(let r of t){let i=(0,Ra.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=n.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!n.startsWith(s))break;n=n.slice(s.length).trimStart()}if(!n)return t;let o=(0,Ra.createBlock)("core/html",{},[],[e]);return[o.innerContent?o:(0,Ra.createBlock)("core/html",{content:e})]}function wJ(e,t,n){if(!Xg(e))return;let o=(0,i0.select)(zP.store),r=o.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||o.getEntityRecordEdits("postType",e,t))return;let i=(0,Ra.parse)(n).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?Afe(s.originalContent):[s]);(0,i0.dispatch)(zP.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var Ra,zP,i0,vJ=p(()=>{"use strict";Ra=l(wi(),1),zP=l(wt(),1),i0=l(Pe(),1);m0()});import{unlock as Ofe}from"@spacepress-admin/admin-toolkit";function*_J(e){for(let t of e)yield t,t.innerBlocks&&(yield*_J(t.innerBlocks))}function UP(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function SJ(e){return e?kJ((0,WP.parse)(e)):void 0}async function kJ(e){let t=[];for(let n of _J(e))if(n.blockName==="core/navigation"){t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let o=n.attrs?.ref;typeof o=="string"||typeof o=="number"?t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",o,{context:"edit"}).then(r=>SJ(UP(r)))):t.push(Ofe((0,Ho.resolveSelect)(Fo.store)).getNavigationFallbackId().then(r=>(0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType","wp_navigation",r,{context:"edit"}).then(i=>SJ(UP(i)))))}else n.blockName==="core/page-list"&&t.push((0,Ho.resolveSelect)(Fo.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(t)}async function Lfe(e){if(e)return Promise.allSettled([(0,Ho.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Ho.resolveSelect)(Fo.store).getEntityRecord("root","globalStyles",e)])}async function Yg(e){if(!e||"url"in e||!e.postId)return;let{postType:t,postId:n}=e;try{let{editorPost:o,loadEditorAssets:r}=await import("@spacepress-admin/lazy-editor");await r(o(t,n))}catch(o){throw new uu("Could not load editor assets",{cause:o})}await Promise.allSettled([(0,Ho.resolveSelect)(Fo.store).getEntityRecord("postType",t,n).then(o=>{let r=UP(o),i=r?(0,WP.parse)(r):[];return r&&i.some(s=>!s.blockName&&s.innerHTML.trim())&&wJ(t,n,r),kJ(i)}),(0,Ho.resolveSelect)(Fo.store).canUser("update",{kind:"root",name:"site"}),(0,Ho.resolveSelect)(Fo.store).__experimentalGetCurrentGlobalStylesId().then(Lfe),(0,Ho.resolveSelect)(Fo.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Ho,Fo,WP,uu,$P=p(()=>{"use strict";Ho=l(Pe(),1),Fo=l(wt(),1),WP=l(yJ(),1);vJ();uu=class extends Error{}});var EJ={};Wt(EJ,{default:()=>CJ});import{privateApis as Dfe}from"@wordpress/route";import{unlock as Vfe}from"@spacepress-admin/admin-toolkit";function Hfe(e){return"url"in e?(0,Qc.jsx)(jP,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,Qc.jsx)(fJ,{template:e.template,postType:e.postType,postId:e.postId}):e.postId?(0,Qc.jsx)(cJ,{postType:e.postType,postId:e.postId,isPreview:e.isPreview,editLink:e.editLink}):null}function CJ({currentRouteId:e}){let{canvas:t,canvasLoaded:n}=Bfe({from:e})??{},[o,r]=(0,Kg.useState)(),[i,s]=(0,Kg.useState)({isLoaded:!1,template:[]});if((0,Kg.useEffect)(()=>{let c=!1;return t&&Ffe(t,n).then(u=>{c||s({isLoaded:!0,template:u.template})}).catch(u=>{if(u instanceof uu){c||r(u);return}c||s({isLoaded:!0,template:void 0})}),()=>{c=!0}},[t,n]),o)throw o;if(!t)return null;let{component:a=Hfe,...d}=t;return i.isLoaded?(0,Qc.jsx)(a,{...d,template:i.template??[]}):(0,Qc.jsx)(qg,{children:(0,Qc.jsx)(RJ.ProgressBar,{})})}var Kg,RJ,Qc,Bfe,Ffe,TJ=p(()=>{"use strict";Kg=l(Ne(),1),RJ=l(nt(),1);dJ();FP();mJ();bJ();$P();Qc=l(T(),1),{useLoaderData:Bfe}=Vfe(Dfe);Ffe=async(e,t)=>{try{await(t??Yg(e))}catch(o){if(!t||!(o instanceof uu))throw o;await Yg(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var qJ=l(aI(),1),YJ=l(so(),1);var uI=l(wt(),1),fI=l(Pe(),1),mI=l(f0(),1);m0();var gI=(e,t)=>{let{path:n,method:o="GET"}=e;if(o!=="GET"||!n)return t(e);let r=n.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,fI.select)(uI.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let a=i.getEntitiesConfig("postType").some(({baseURL:d,name:c})=>d===r[1]&&Xg(c));return t(a?{...e,path:(0,mI.addQueryArgs)(n,{_embed:"author"})}:e)};var c0=l(H(),1),hr=l(Pe(),1),_ot=l(nd(),1);Sr();import{privateApis as gme}from"@wordpress/route";import{unlock as hme}from"@spacepress-admin/admin-toolkit";var QP=l(H(),1),BJ=l(nd(),1);Me();var HJ=l(Ie(),1),XP=l(Pe(),1),ZP=l(wt(),1);import{privateApis as eme}from"@wordpress/route";import{Page as tme,useColorPreference as nme,unlock as ome}from"@spacepress-admin/admin-toolkit";Me();var on=l(H(),1);Kt();var s0=l(nd(),1);$e();var Es=l(nt(),1),IJ=l(wt(),1),fu=l(Ie(),1),a0=l(er(),1),NJ=l(Ww(),1),Ti=l(Pe(),1),l0=l(ho(),1),MJ=l(ZE(),1);import{NavigableRegion as jfe,useColorPreference as zfe,Page as Ufe,unlock as Wfe,EntityValidityProvider as $fe,formatDocumentTitle as PJ,useRouterState as qP,useSiteName as Gfe}from"@spacepress-admin/admin-toolkit";import{speak as qfe}from"@wordpress/a11y";import{privateApis as Yfe}from"@wordpress/route";var Ac=l(H(),1);ul();var yl=l(Ie(),1),W2=l(Pe(),1);$e();eo();Me();Kt();var w$=l(nt(),1);$e();var d$=l(H(),1),p$=l(nt(),1),u$=l(T(),1);import{privateApis as oce}from"@wordpress/route";import{unlock as rce}from"@spacepress-admin/admin-toolkit";var{createLink:ice}=rce(oce);function sce(e,t){return(0,u$.jsx)(p$.__experimentalItem,{as:"a",ref:t,...e})}var ace=(0,d$.forwardRef)(sce),lce=ice(ace),ov=lce;var b$=l(H(),1);Kt();ul();var iv=l(nt(),1),x$=l(Ie(),1);$e();Kt();var f$=l(T(),1);function v2({badge:e}){return e==null||e===""?null:(0,f$.jsx)(nE,{children:String(e)})}var y$=l(ae(),1);$e();var rv={home:Ji,dashboard:Ji,page:nl,pages:nl,post:dp,verse:dp,book:op,docs:op,postContent:op,postList:aw,list:aw,listView:zy,table:mm,database:mm,grid:Qd,image:qs,media:qs,brush:el,calendar:LR,design:el,settings:nr,cog:nr,gear:nr,clock:yw,location:Wy,star:sp,person:rw,mail:Ey,people:ol,pin:zC,users:ol,plugins:np,postAuthor:rw,comment:Ws,comments:Ws,commentContent:Ws,envelope:Ey,store:hc,commerce:hc,cart:hc,products:hc,globe:Gs,globals:Gs,shield:ip,starEmpty:sp,identity:ip,lock:MC,mapMarker:Wy,key:kC,tool:rl,tools:rl,chartBar:tl,analytics:tl,layout:CC,box:NR,archive:Tf,bell:Nf,tag:p5,time:yw,category:ly,code:Sy,file:Iy,wordpress:vm,styles:ap,navigation:Ky,payment:ep,paragraph:Zy,"admin-home":Ji,"admin-page":nl,"admin-post":dp,"admin-media":qs,"admin-comments":Ws,"admin-appearance":el,"admin-plugins":np,"admin-users":ol,"admin-tools":rl,"admin-settings":nr,"admin-generic":nr,"admin-site":Gs,"admin-site-alt3":Gs,"admin-network":Gs,"admin-customizer":ap,"admin-links":Ky,"book-alt":op,"chart-bar":tl,"chart-area":tl,"chart-line":tl,"chart-pie":tl,"editor-code":Sy,"editor-table":mm,"grid-view":Qd,"list-view":zy,"media-document":Iy,"media-archive":Tf,"shield-alt":ip,"wordpress-alt":vm,groups:ol,networking:Gs,"products-alt":hc,money:ep,"money-alt":ep,art:el,category_icon:ly};function m$(e){let t=e.trim();if(t){if(Object.hasOwn(rv,t))return rv[t];if(t.startsWith("dashicons-")){let n=t.slice(10);if(Object.hasOwn(rv,n))return rv[n]}}}var cce={dashboard:Ji,settings:nr,"settings-general":nr,"settings-users":ol,"settings-reading":Zy,"settings-discussion":Ws,"settings-plugins":np,"settings-tools":rl,"settings-deployments":Tf,"settings-experiments":rl,page:nl,post:dp,plugins:np,attachment:qs,media:qs,comment:Ws,comments:Ws,globals:Gs,tools:rl,users:ol,"users-identity":ip,classic:vm,finance:ep};function g$(e){for(let[t,n]of Object.entries(cce))e(t,{icon:n})}var is=l(T(),1);function h$(e){return(0,b$.isValidElement)(e)&&(e.type===y$.SVG||e.type==="svg")}function S2(e){if(h$(e))return(0,is.jsx)(pt,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,is.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=m$(e);if(h$(t))return(0,is.jsx)(pt,{icon:t});if(e.startsWith("dashicons-")){let n=e.replace(/^dashicons-/,"");return(0,is.jsx)(iv.Dashicon,{style:{padding:"2px"},icon:n,"aria-hidden":"true"})}return null}return e??null}function sv(){return(0,is.jsx)(pt,{icon:(0,x$.isRTL)()?WR:qR})}function fl({icon:e,badge:t,trailing:n,children:o}){return(0,is.jsxs)(bo,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[S2(e),(0,is.jsx)(iv.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,is.jsx)(v2,{badge:t}),n]})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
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
`)),document.head.appendChild(e)}var _p=l(T(),1);function $m({className:e,icon:t,children:n,badge:o,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),a=(0,_p.jsx)(fl,{icon:t,badge:o,children:n});return s?(0,_p.jsxs)(w$.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:ee("spacepress-admin-sidebar-navigation-item",e),children:[a,i&&(0,_p.jsx)(pt,{icon:CR,size:20})]}):(0,_p.jsx)(ov,{to:r,className:ee("spacepress-admin-sidebar-navigation-item",e),children:a})}Me();var v$=l(nt(),1);var av=l(T(),1);function _2({className:e,id:t,icon:n,children:o,badge:r,onNavigate:i}){let s=a=>{a.preventDefault(),i({id:t,direction:"forward"})};return(0,av.jsx)(v$.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,av.jsx)(fl,{icon:n,badge:r,trailing:(0,av.jsx)(sv,{}),children:o})})}Me();var S$=l(H(),1);Kt();var kp=l(nt(),1);$e();var _$=l(er(),1),k$=l(Pe(),1);eo();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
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
`)),document.head.appendChild(e)}var ta=l(T(),1),dce=.2;function k2({className:e,id:t,icon:n,children:o,badge:r,isExpanded:i,onToggle:s}){let a=(0,k$.useSelect)(u=>u(Oe).getMenuItems(),[]),d=(0,S$.useMemo)(()=>a.filter(u=>u.parent===t),[a,t]),c=(0,_$.useReducedMotion)();return(0,ta.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,ta.jsx)(kp.__experimentalItem,{className:ee("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,ta.jsx)(fl,{icon:n,badge:r,trailing:(0,ta.jsx)(pt,{icon:jR,className:ee("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})}),children:o})}),(0,ta.jsx)(kp.__unstableAnimatePresence,{initial:!1,children:i&&(0,ta.jsx)(kp.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:c?0:dce,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,f)=>(0,ta.jsx)($m,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},f))})})]})}var lv=l(T(),1);function R2({className:e,id:t,icon:n,children:o,badge:r,to:i,onNavigate:s}){return(0,lv.jsx)(ov,{to:i,className:e,onClick:d=>{s({id:t,direction:"forward"})},children:(0,lv.jsx)(fl,{icon:n,badge:r,trailing:(0,lv.jsx)(sv,{}),children:o})})}Kt();ul();var Rp=l(nt(),1),cv=l(Ie(),1);$e();var C$=l(er(),1);if(!document.head.querySelector("style[data-wp-hash='c71c944e08']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c71c944e08"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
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
`)),document.head.appendChild(e)}var ml=l(T(),1);import{useNavigate as pce}from"@wordpress/route";var uce=.3,R$=e=>({x:e==="forward"?100:-100,opacity:0}),fce={initial:R$,animate:{x:0,opacity:1},exit:R$};function C2({isRoot:e,title:t,content:n,animationDirection:o,backMenuItem:r,backLevelId:i,navigationKey:s,onNavigate:a}){let d=(0,cv.isRTL)()?Lf:fc,c=(0,C$.useReducedMotion)(),u=pce(),f=async m=>{m.preventDefault(),await u({to:r?.to??""}),a({id:i,direction:"backward"})};return(0,ml.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,ml.jsx)(Rp.__unstableAnimatePresence,{initial:!1,children:(0,ml.jsxs)(Rp.__unstableMotion.div,{custom:o,variants:fce,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:c?0:uce,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,ml.jsxs)(bo,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,ml.jsx)(it,{icon:d,onClick:f,label:(0,cv.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,ml.jsx)(Rp.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t})]}),n]},s)})})}Kt();ul();var E$=l(nt(),1);$e();var Gm=l(Ie(),1),T$=l(Ne(),1),P$=l(Pe(),1),I$=l(wt(),1);eo();import{Link as mce}from"@wordpress/route";import{unlock as gce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var En=l(T(),1),{Menu:Ic}=gce(E$.privateApis);function hce(){let{currentUser:e,logoutUrl:t}=(0,P$.useSelect)(i=>{let{getCurrentUser:s}=i(I$.store),{getDashboardContext:a}=i(Oe);return{currentUser:s(),logoutUrl:a().logout_url}},[]),n=e?.avatar_urls?.["48"],[o,r]=(0,T$.useState)();return(0,En.jsx)(Pc.Provider,{delay:0,children:(0,En.jsxs)(Pc.Root,{children:[(0,En.jsxs)(Ic,{onOpenChange:()=>{},children:[(0,En.jsx)(Ic.TriggerButton,{render:(0,En.jsx)(Pc.Trigger,{"aria-label":(0,Gm.__)("Account","spacepress-admin"),render:(0,En.jsx)(Qn,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:n&&n!==o?(0,En.jsx)("img",{src:n,onError:()=>r(n),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,En.jsx)(pt,{size:22,icon:tC})})}),(0,En.jsxs)(Ic.Popover,{children:[(0,En.jsx)(Ic.Item,{render:(0,En.jsx)(mce,{to:"/profile"}),children:(0,En.jsx)(Ic.ItemLabel,{children:(0,Gm.__)("Profile","spacepress-admin")})}),(0,En.jsx)(Ic.Item,{render:(0,En.jsx)("a",{href:t}),children:(0,En.jsx)(Ic.ItemLabel,{children:(0,Gm.__)("Log out","spacepress-admin")})})]})]}),(0,En.jsx)(Pc.Popup,{children:(0,Gm.__)("Account","spacepress-admin")})]})})}var N$=hce;Me();Kt();var uv=l(Pe(),1),bl=l(Ie(),1),nG=l(wt(),1),oG=l(dv(),1);$e();var Pp=l(O$(),1),rG=l(Ww(),1),H2=l(f0(),1);Ym();import{SiteIconLink as Pce}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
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
`)),document.head.appendChild(e)}var ss=l(T(),1),Ice={displayShortcut:Pp.displayShortcut.primary("k"),ariaKeyShortcut:Pp.rawShortcut.primary("k"),label:Pp.shortcutAriaLabel.primary("k")};function Nce(){let{homeUrl:e,siteTitle:t}=(0,uv.useSelect)(a=>{let{getEntityRecord:d}=a(nG.store),c=d("root","__unstableBase");return{homeUrl:c?.home,siteTitle:!c?.name&&c?.url?(0,H2.filterURLForDisplay)(c?.url):c?.name}},[]),{open:n}=(0,uv.useDispatch)(rG.store),o=(0,bl.__)("Open command palette","spacepress-admin"),r=hl(),i,s;return r?r==="/"?(i={href:V2(e,r),"aria-label":(0,bl.__)("Back to site","spacepress-admin")},s=(0,bl.__)("\u2190 Back to site","spacepress-admin")):(i={href:V2(e,r),"aria-label":(0,bl.sprintf)((0,bl.__)("Back to %s","spacepress-admin"),r)},s=`\u2190 ${r}`):(i={href:e??"/",openInNewTab:!0},s=e?(0,H2.filterURLForDisplay)(e):"/"),(0,ss.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,ss.jsx)(Pce,{to:"/","aria-label":(0,bl.__)("Go to the Dashboard","spacepress-admin")}),(0,ss.jsx)(km,{...i,className:ee("spacepress-admin-site-hub__title",r&&"spacepress-admin-site-hub__title--return"),children:(0,ss.jsxs)("span",{children:[(0,ss.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,oG.decodeEntities)(t)}),(0,ss.jsx)("div",{className:"spacepress-admin-site-hub__url",children:s})]})}),(0,ss.jsx)(Br,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,ss.jsx)(it,{variant:"minimal",tone:"neutral",icon:gc,onClick:()=>n(),size:"compact",label:o,shortcut:Ice})})]})}var iG=Nce;var Km=l(H(),1),lG=l(Pe(),1);eo();import{useMatches as Ace}from"@spacepress-admin/admin-toolkit";var sG=e=>{let t=e.startsWith("/")?e:"/"+e;return t.endsWith("/")&&t.length>1?t.slice(0,-1):t},Mce=(e,t,n)=>{if(!n||n===e)return!1;let o=sG(n);return t.startsWith(o)&&(t[o.length]==="/"||o==="/")},fv=(e,t)=>{let n=t.find(s=>s.to===e);if(n)return n;let o=sG(e),r=null,i=0;for(let s of t)s.to&&Mce(e,o,s.to)&&s.to.length>i&&(r=s,i=s.to.length);return r},Ip=(e,t)=>e?t.find(n=>n.id===e):void 0,F2=(e,t)=>{let n=Ip(Ip(e,t)?.parent,t);if(n)return n.parent_type==="drilldown"?n.id:F2(n.id,t)},aG=(e,t)=>{let n=Ip(Ip(e,t)?.parent,t);return n?.parent_type==="dropdown"?n.id:void 0},j2=(e,t)=>{let n=Ip(e,t);if(n)return n.parent_type==="submenu"?n.id:j2(Ip(n.parent,t)?.id,t)};var Oce=(e,t)=>{if(e)return e.parent_type==="drilldown"?F2(e.id,t):j2(e.id,t)},z2=(e,t)=>{let n=fv(e,t);return[Oce(n,t),aG(n?.id,t)]};function cG(){let e=Ace(),t=(0,lG.useSelect)(a=>a(Oe).getMenuItems(),[]),n=e[e.length-1]?.pathname??"",[o,r]=(0,Km.useState)(()=>z2(n,t)[0]),[i,s]=(0,Km.useState)(()=>z2(n,t)[1]);return(0,Km.useEffect)(()=>{let[a,d]=z2(n,t);r(a),s(d)},[n,t]),[o,r,i,s]}Kt();var pG=l(nt(),1);$e();var xl=l(Ie(),1);import{Link as Lce}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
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
`)),document.head.appendChild(e)}var fi=l(T(),1),Dce={info:SC,warning:VR,star:l5,bell:Nf},dG={primary:"solid",secondary:"outline",link:"minimal"},Vce={info:(0,xl.__)("Information","spacepress-admin"),warning:(0,xl.__)("Warning","spacepress-admin"),urgent:(0,xl.__)("Urgent","spacepress-admin"),error:(0,xl.__)("Error","spacepress-admin")},Bce={info:"info",warning:"warning",urgent:"error",error:"error"};function uG({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Dce[e.icon]:void 0,n=e.action?.style&&dG[e.action.style]?dG[e.action.style]:"outline";return(0,fi.jsx)(pG.Notice,{status:Bce[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,fi.jsxs)(Br,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,fi.jsx)(pt,{icon:t,size:24,"aria-label":(0,xl.sprintf)((0,xl.__)("%s notification","spacepress-admin"),Vce[e.severity]||e.severity)}),(0,fi.jsxs)(Br,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,fi.jsxs)(Br,{direction:"column",children:[(0,fi.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,fi.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,fi.jsx)(Qn,{variant:n,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,fi.jsx)(Lce,{to:e.action.url}),children:e.action.text})]})]})})}var fG=l(H(),1);ul();var mv=l(Ie(),1),gv=l(nt(),1),Mc=l(T(),1);import{Page as Hce}from"@spacepress-admin/admin-toolkit";var ra=class extends fG.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,n){console.error("Error in surface:",t,n)}render(){return this.state.hasError?(0,Mc.jsx)(Hce,{title:(0,mv.__)("Something went wrong","spacepress-admin"),children:(0,Mc.jsxs)(bo,{direction:"column",gap:4,align:"flex-start",children:[(0,Mc.jsx)("div",{style:{width:"100%"},children:(0,Mc.jsx)(gv.Notice,{status:"error",isDismissible:!1,children:(0,mv.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,Mc.jsx)(gv.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,mv.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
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
`)),document.head.appendChild(e)}var hv=l(H(),1);Kt();var mG=l(Pe(),1),bv=l(Ie(),1),gG=l(nt(),1);eo();var fn=l(T(),1);import{Link as Fce,useNavigate as jce}from"@wordpress/route";import{unlock as zce}from"@spacepress-admin/admin-toolkit";var{Menu:zr}=zce(gG.privateApis);function hG(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function bG(e,t){return n=>{if(e.callback)return e.callback(n);if(e.to&&t){if(!hG(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Uce(e){if(!(e.callback||!e.to))return hG(e)?(0,fn.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,fn.jsx)(Fce,{to:e.to})}function Wce(e,t){return(0,fn.jsx)(zr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:bG(e,t),children:e.label?(0,fn.jsx)(zr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function $ce(e,t){return(0,fn.jsxs)(hv.default.Fragment,{children:[(0,fn.jsx)(zr.Separator,{}),(0,fn.jsxs)(zr.Group,{children:[e.label&&(0,fn.jsx)(zr.GroupLabel,{children:e.label}),U2(e.children,t)]})]},`group-${e.id}`)}function Gce(e,t){return(0,fn.jsxs)(zr,{children:[(0,fn.jsx)(zr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,fn.jsx)(zr.ItemLabel,{children:e.label})}),(0,fn.jsx)(zr.Popover,{children:U2(e.children,t)})]},`submenu-${e.id}`)}function U2(e,t){return!e||e.length===0?[]:e.map(n=>{let{children:o}=n;return o&&o.length>0?n.parent_type==="dropdown"?$ce({...n,children:o},t):Gce({...n,children:o},t):Wce(n,t)})}function qce({icon:e,item:t}){let[n,o]=(0,hv.useState)(!1),r=bG(t),i=s=>{let a=r(s);if(a instanceof Promise)return o(!0),a.finally(()=>{o(!1)})};return(0,fn.jsx)(it,{size:"compact",variant:"minimal",tone:"neutral",loading:n,disabled:n,loadingAnnouncement:(0,bv.sprintf)((0,bv.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Uce(t)})}function Yce({parent:e,icon:t,label:n}){let o=(0,mG.useSelect)(s=>s(Oe).getMetaMenuItems(e),[e]),r=o.length,i=jce();return r===0?null:r===1&&(!o[0].children||o[0].children.length===0)?(0,fn.jsx)(qce,{icon:t,item:o[0]}):(0,fn.jsxs)(zr,{children:[(0,fn.jsx)(zr.TriggerButton,{render:(0,fn.jsx)(it,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:n})}),(0,fn.jsx)(zr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:U2(o,i)})]})}var xG=Yce;var en=l(T(),1),yG=["home","content","commerce","data","site","extensions"],wG={content:(0,yl.__)("Content","spacepress-admin"),commerce:(0,yl.__)("Commerce","spacepress-admin"),data:(0,yl.__)("Data","spacepress-admin"),site:(0,yl.__)("Manage","spacepress-admin"),extensions:(0,yl.__)("Extensions","spacepress-admin"),system:(0,yl.__)("System","spacepress-admin")};function Kce(e,t){return t||(e in wG?wG[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,n=>n.toUpperCase()))}function Xce(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let n=new Map,o=[];for(let i of e){let a=(i.section?.trim()||"home").toLowerCase();if(!n.has(a)){let d=a==="home"?null:Kce(a,i.sectionLabel);n.set(a,{key:a,label:d,items:[]}),!yG.includes(a)&&a!=="system"&&o.push(a)}n.get(a).items.push(i)}return[...yG,...o,"system"].map(i=>n.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Zce(){let e=(0,W2.useSelect)(b=>b(Oe).getCurrentNudge(),[]),[t,n]=(0,Ac.useState)(),[o,r,i,s]=cG(),a=(0,W2.useSelect)(b=>b(Oe).getMenuItems(),[]),d=(0,Ac.useMemo)(()=>a.find(b=>b.id===o),[a,o]),c=d?`${d.parent_type}-${d.id}`:"root",u=({id:b,direction:x})=>{n(x),r(b)},f=b=>{s(i===b?void 0:b)},m=(0,Ac.useMemo)(()=>a.filter(b=>b.parent===o),[a,o]),g=(0,Ac.useMemo)(()=>d?.parent!==void 0?a.find(({id:b})=>b===d.parent):a[0],[d,a]),h=b=>b.parent_type==="dropdown"?(0,en.jsx)(k2,{id:b.id,className:"spacepress-admin-sidebar-navigation-item",icon:b.icon,badge:b.badge,isExpanded:i===b.id,onToggle:()=>f(b.id),children:b.label},b.id):b.parent_type==="drilldown"?(0,en.jsx)(_2,{id:b.id,icon:b.icon,badge:b.badge,onNavigate:u,children:b.label},b.id):b.parent_type==="submenu"?(0,en.jsx)(R2,{id:b.id,to:b.to,icon:b.icon,badge:b.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:b.label},b.id):(0,en.jsx)($m,{to:b.to,icon:b.icon,badge:b.badge,children:b.label},b.id),y=(0,Ac.useMemo)(()=>d?null:Xce(m),[d,m]);return(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,en.jsx)(iG,{}),(0,en.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,en.jsx)(C2,{isRoot:!d,title:d?d.label:"",backMenuItem:g,backLevelId:d?.parent&&g?.id,animationDirection:t,navigationKey:c,onNavigate:u,content:y?(0,en.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:y.map(b=>(0,en.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":b.key,children:[b.label&&(0,en.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:b.label}),(0,en.jsx)("div",{role:"list",children:b.items.map(h)})]},b.key))}):(0,en.jsx)("div",{role:"list",children:m.map(h)})})}),e&&(0,en.jsx)(ra,{children:(0,en.jsx)(uG,{nudge:e})}),(0,en.jsx)(bo,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,en.jsxs)(bo,{direction:"row",align:"center",justify:"space-between",children:[(0,en.jsx)(N$,{}),(0,en.jsx)(bo,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,en.jsx)(xG,{parent:"wp-logo",icon:Yf,label:(0,yl.__)("Help","spacepress-admin")})})]})})]})}var $2=Zce;var Lc=l(Ww(),1),Dc=l(Ne(),1),Mp=l(Ie(),1);xv();var yv=l(Pe(),1);import{useNavigate as Qce}from"@wordpress/route";eo();function ede(){let e=Qce(),t=(0,yv.useSelect)(o=>o(Oe).getMenuItems(),[]);return{commands:(0,Dc.useMemo)(()=>{let o=new Map,r=new Map;for(let a of t)o.has(a.id)||o.set(a.id,a),a.parent&&!a.parent_type&&!r.has(a.parent)&&r.set(a.parent,a);let i=a=>{let d=a.parent?o.get(a.parent):void 0;return d?i(d).concat([a.label]):[a.label]},s=" "+(0,Mp._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ";return t.filter(a=>!a.parent_type||r.has(a.id)).map(a=>({name:`spacepress-admin/navigate-${a.id}`,label:(0,Mp.sprintf)((0,Mp.__)("Go to %s","spacepress-admin"),i(a).join(s)),icon:S2(a.icon)??void 0,callback:({close:d})=>{let c=a.parent_type?r.get(a.id):void 0,u=c?c.to:a.to;/^https?:\/\//i.test(u)||u.startsWith("//")?window.location.assign(u):e({to:u}),d()}}))},[t,e])}}function _G(){return(0,Lc.useCommandLoader)({name:"spacepress-admin/navigate",hook:ede}),null}function kG(){let e=(0,yv.useRegistry)(),t=Np(),n=(0,Dc.useRef)(!1);(0,Dc.useLayoutEffect)(()=>SG(()=>{n.current=!0,e.dispatch(Lc.store).open()}),[e]),(0,Dc.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(Lc.store).isOpen()?n.current||(e.dispatch(Lc.store).close(),Oc("palette")):n.current=!1},Lc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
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
`)),document.head.appendChild(e)}var wv=l(Pe(),1),RG="core",Y2=!1;async function K2(){if(!Y2){Y2=!0;try{await(0,wv.resolveSelect)(RG).getPostTypes({per_page:-1})}catch{Y2=!1}}}function tde(){try{let t=(0,wv.select)(RG)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(o=>o.visibility?.show_ui!==!1&&o.rest_base&&o.viewable!==!1).map(o=>({slug:o.slug,label:o.labels?.name||o.name,restBase:o.rest_base,description:o.description,viewable:o.viewable}))}catch{return[]}}var nde=[{pattern:"/types/$type/new",action:"create",path:e=>e,describe:e=>`Create new ${e}`},{pattern:"/types/$type/edit/$id",action:"edit",path:e=>e.replace("$id","{id}"),describe:e=>`Edit ${e} by ID`},{pattern:"/types/$type/list/$slug",action:"list",path:e=>e.replace("$slug","all"),describe:e=>`View all ${e}`}];function ode(e,t){let n=t.filter(o=>o.slug!=="product");return nde.filter(({pattern:o})=>e.includes(o)).flatMap(({action:o,path:r,describe:i})=>n.map(s=>({path:r(e.replace("$type",s.slug)),action:o,entityType:s.slug,description:i(s.label)})))}function rde(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function ide(e,t){let n=new Map;for(let o of t){if(o.action==="view")continue;let r=n.get(o.entityType)??{};r[o.action]=o.path,n.set(o.entityType,r)}return e.map(o=>{let r={id:o.id,to:o.to,label:o.label,parent:o.parent||null},i=rde(o.to),s=i?n.get(i):void 0;return s?{...r,relatedRoutes:{...s}}:r})}function X2(e,t){try{let n=tde(),o=e.flatMap(i=>ode(i.path,n));return{menuItems:ide(t,o),postTypes:n,expandedRoutes:o}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}eo();var Z2=l(Ne(),1);oa();var CG=l(Pe(),1),EG=l(wt(),1);import{useEntityValidity as sde}from"@spacepress-admin/admin-toolkit";function vv(){let{isEntityValid:e,documentChanges:t}=sde(),n=(0,CG.useSelect)(i=>i(EG.store).__experimentalGetDirtyEntityRecords(),[]),o=e&&(t?.valid??!0),r=n.length>0||!!t?.dirty||!o;return{isValid:o,isDirty:r,documentChanges:t,dirtyEntityRecords:n}}function J2(){let{isDirty:e}=vv();return(0,Z2.useEffect)(()=>{G$(e)},[e]),(0,Z2.useEffect)(()=>{if(!e)return;let t=n=>{n.preventDefault(),n.returnValue=""};return window.addEventListener("beforeunload",t),()=>{window.removeEventListener("beforeunload",t)}},[e]),null}var Ap=l(H(),1);import{unlock as ade}from"@spacepress-admin/admin-toolkit";import{privateApis as lde}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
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
`)),document.head.appendChild(e)}var Q2=l(T(),1),{useRouterState:cde}=ade(lde),dde=150;function eT(){let{isLoading:e,isTransitioning:t}=cde({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[n,o]=(0,Ap.useState)(0),[r,i]=(0,Ap.useState)(!1);return(0,Ap.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),o(0)},dde);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,Ap.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{o(a=>a>=90?a+.5:a>=70?a+1:a+3)},100);return()=>clearInterval(s)},[r]),!r||n===0?null:(0,Q2.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(n),"aria-label":"Navigation progress",children:(0,Q2.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${n-100}%)`}})})}oa();Kt();ul();var aT=l(wt(),1),Vc=l(Pe(),1),BG=l(Ta(),1),Ur=l(Ie(),1);$e();var HG=l(ho(),1),ls=l(H(),1);import{errorMessage as mde,getNoticeFromSettledResults as gde,saveDirtyEntitiesSettled as hde,useBlocker as bde,useRouter as xde}from"@spacepress-admin/admin-toolkit";gi();var Wr=l(T(),1),yde={type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"};function lT(){let e=xde(),t=(0,Vc.useRegistry)(),{isValid:n,isDirty:o,documentChanges:r,dirtyEntityRecords:i}=vv(),{clearEntityRecordEdits:s}=(0,Vc.useDispatch)(aT.store),{createErrorNotice:a}=(0,Vc.useDispatch)(HG.store),d=(0,Vc.useSelect)(N=>i.some(P=>N(aT.store).isSavingEntityRecord(P.kind,P.name,P.key)),[i]),[c,u]=(0,ls.useState)(!1),f=(0,ls.useRef)(!1),m=(0,ls.useRef)(!1),g=(0,ls.useRef)(i),h=(0,ls.useRef)(o);h.current=o;let y=(0,ls.useRef)(!1);y.current=n&&!r?.dirty;let b=c||d||!!r?.saving,x=bde({shouldBlockFn:({current:N,next:P})=>h.current&&N.pathname!==P.pathname&&!(y.current&&MG(N.pathname,P.pathname)),withResolver:!0,enableBeforeUnload:o})??{status:"idle",proceed:()=>{}};(0,ls.useEffect)(()=>e.subscribe("onResolved",({toLocation:N})=>{if(NG(N.pathname)||OG(),!!m.current){for(let P of g.current)P.key!==void 0&&s(P.kind,P.name,P.key);m.current=!1,g.current=[]}}),[s,e]);let w=n?(0,Ur.__)("Save changes before leaving?","spacepress-admin"):(0,Ur.__)("Fix errors before leaving?","spacepress-admin"),S=n?(0,Ur.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,Ur.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),v=(0,Ur.__)("Discard changes","spacepress-admin"),_=n?iT()?(0,Ur.__)("Save Version","spacepress-admin"):(0,Ur.__)("Save changes","spacepress-admin"):(0,Ur.__)("Continue editing","spacepress-admin"),R=N=>void a(N,{...yde,icon:(0,Wr.jsx)(pt,{icon:dC})}),C=()=>{m.current=!1,g.current=[],x.reset?.()};return x.status==="blocked"?(0,Wr.jsx)(Js.Root,{open:!0,title:w,onOpenChange:N=>{N||C()},children:(0,Wr.jsxs)(Js.Popup,{children:[(0,Wr.jsxs)(Js.Header,{children:[(0,Wr.jsx)(Js.Heading,{}),(0,Wr.jsx)(Js.CloseIcon,{})]}),(0,Wr.jsx)("p",{children:S}),(0,Wr.jsxs)(Js.Footer,{children:[(0,Wr.jsx)(Qn,{variant:"minimal",tone:"neutral",disabled:b,onClick:()=>{m.current=!0,g.current=[...i],(0,BG.doAction)("spAdmin.unsavedChangesDiscarded"),x.proceed()},children:v}),(0,Wr.jsx)(Qn,{loading:n&&b,disabled:b,loadingAnnouncement:(0,Ur.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!n){C();return}if(!f.current){f.current=!0,u(!0),m.current=!1,g.current=[];try{let N=iT();if(N){await N()&&x.proceed();return}let P=await hde({registry:t,dirtyEntityRecords:i});if(r?.dirty&&P.push(...await Promise.allSettled([r.save()])),P.every(k=>k.status==="fulfilled")){x.proceed();return}let L=gde({results:P,messages:{error:(0,Ur.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});L.kind==="error"&&R(L.message)}catch(N){R(mde(N,(0,Ur.__)("Unable to save changes.","spacepress-admin")))}finally{f.current=!1,u(!1)}}},children:_})]})]})}):null}var Xe=l(T(),1),Kfe=(0,on.lazy)(()=>import("@spacepress-admin/ai-agent")),Xfe=(0,on.lazy)(()=>Promise.resolve().then(()=>(TJ(),EJ))),{Outlet:GP,useLoaderData:AJ}=Wfe(Yfe),Zfe=.2,mu=(0,on.createContext)("");function Jfe(e){let t=(0,on.useRef)(!1),n=qP({select:m=>m.location.pathname}),o=AJ({from:e}),r=o?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(n)?o?.canvas?.postType:void 0,s=Gfe(),a=typeof r=="string"?r:void 0,{labels:d,menuItems:c}=(0,Ti.useSelect)(m=>({labels:!a&&i?m(IJ.store).getPostType(i)?.labels:void 0,menuItems:m(Oe).getMenuItems()}),[a,i]),{fullTitle:u,leafTitle:f}=(0,on.useMemo)(()=>{let m=a;!m&&i&&(m=n.endsWith("/new")?d?.add_new_item:d?.edit_item);let g=fv(n,c);if(m){let y=g?.label&&g.to!=="/"&&g.label!==m?g.label:void 0;return{fullTitle:PJ(m,y,s),leafTitle:m}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.parent?c.find(y=>y.id===g.parent)?.label:void 0;return{fullTitle:PJ(g.label,h,s),leafTitle:g.label}},[n,a,i,d,c,s]);(0,on.useLayoutEffect)(()=>{u&&(document.title=u)},[u]),(0,on.useEffect)(()=>{f&&$$(f)},[f]),(0,on.useEffect)(()=>{if(!t.current){t.current=!0;return}f&&qfe(f,"assertive")},[f])}function Qfe(){let e=(0,Ti.useSelect)(b=>b(Oe).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=zfe(),n=(0,a0.useViewportMatch)("medium","<"),[o,r]=(0,on.useState)(!1),i=(0,Es.__unstableUseNavigateRegions)(),s=(0,a0.useReducedMotion)(),a=qP({select:b=>String(b.matches.at(-1)?.routeId??"")}),d=qP({select:b=>b.location.pathname});Jfe(a),_G(),kG();let{createErrorNotice:c}=(0,Ti.useDispatch)(l0.store);function u(b){c((0,fu.sprintf)((0,fu.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),b))}let{canvas:f}=AJ({from:a})??{};(0,on.useEffect)(()=>{r(!1)},[d,n]);let m=ui(),g=f?.isPreview&&n&&!m;(0,on.useEffect)(()=>{W$(d)},[d]),(0,on.useEffect)(()=>{if(!e)return;let b=!0,x;return K2(),import("@spacepress-admin/ai-agent").then(({store:w})=>{b&&(x=w,(0,Ti.dispatch)(w).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>X2((0,Ti.select)(Oe).getRoutes(),(0,Ti.select)(Oe).getMenuItems())}))}).catch(()=>{}),()=>{b=!1,x&&(0,Ti.dispatch)(x).removeContextEntry("sitemap")}},[e]);let h=(0,Xe.jsx)(it,{variant:"minimal",tone:"neutral",icon:OC,onClick:()=>r(!0),label:(0,fu.__)("Open sidebar","spacepress-admin"),size:"compact"}),y={type:"tween",duration:s?0:Zfe,ease:"easeOut"};return(0,Xe.jsx)(Es.SlotFillProvider,{children:(0,Xe.jsxs)($fe,{children:[(0,Xe.jsxs)(s0.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Xe.jsx)(eT,{}),(0,Xe.jsxs)(s0.ThemeProvider,{color:t.sidebar,children:[n&&!m&&(0,Xe.jsx)(Ufe.SidebarToggleFill,{children:h}),(0,Xe.jsx)(J2,{}),(0,Xe.jsx)(lT,{}),(0,Xe.jsx)(NJ.CommandMenu,{}),(0,Xe.jsx)(l0.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Xe.jsx)("div",{...i,ref:i.ref,className:ee("spacepress-admin-layout",i.className,{"is-embedded":m,"has-full-canvas":f&&!f.isPreview,"is-canvas-compact":f?.size==="compact"}),children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Xe.jsx)(Es.__unstableAnimatePresence,{children:n&&o&&(0,Xe.jsx)(Es.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:y,role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:b=>{b.key==="Escape"&&r(!1)}})}),(0,Xe.jsx)(Es.__unstableAnimatePresence,{children:n&&o&&!m&&(0,Xe.jsx)(Es.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:y,className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Xe.jsx)($2,{})})}),!n&&!m&&(0,Xe.jsx)(jfe,{ariaLabel:(0,fu.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Xe.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Xe.jsx)($2,{})})}),(0,Xe.jsx)(mu.Provider,{value:"base",children:(0,Xe.jsx)(GP,{})}),(0,Xe.jsx)(mu.Provider,{value:"stage",children:(0,Xe.jsx)(GP,{})}),(0,Xe.jsx)(mu.Provider,{value:"inspector",children:(0,Xe.jsx)(GP,{})}),f&&(0,Xe.jsx)(s0.ThemeProvider,{color:t.app,children:(0,Xe.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[g&&(0,Xe.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:h}),(0,Xe.jsx)("div",{className:ee("spacepress-admin-layout__canvas",{"is-full-canvas":!f.isPreview,"has-mobile-drawer":g}),children:(0,Xe.jsx)(ra,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(Xfe,{currentRouteId:a})})})})]})})]})})]})]}),(0,Xe.jsx)(MJ.PluginArea,{onError:u}),e&&(0,Xe.jsx)(ra,{children:(0,Xe.jsx)(on.Suspense,{fallback:null,children:(0,Xe.jsx)(Kfe,{})})})]})})}var YP=Qfe;FP();$P();function OJ(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Ep();oa();Ym();var gr=l(T(),1),{createRootRoute:rme,createRoute:LJ,createRouter:ime,createLazyRoute:sme,createBrowserHistory:FJ,useLoaderData:ame,parseHref:jJ}=ome(eme),gu=e=>import(e);function JP({children:e,wrapperClassname:t}){let{themeColorSettings:n}=nme();return(0,gr.jsx)(BJ.ThemeProvider,{color:n.app,children:(0,gr.jsx)("div",{className:ee("spacepress-admin-layout__surface",t),children:(0,gr.jsx)(ra,{children:e})})})}function lme(){let e=(0,QP.useContext)(mu);if(!e)return(0,gr.jsx)(YP,{});if(e==="stage")return(0,gr.jsx)(JP,{wrapperClassname:"is-stage",children:(0,gr.jsx)(tme,{children:(0,gr.jsx)(qg,{children:(0,gr.jsx)("h1",{children:(0,HJ.__)("Route not found","spacepress-admin")})})})})}var KP=rme({component:YP,loader:async()=>{await Promise.all([(0,XP.resolveSelect)(ZP.store).getEntityRecord("root","__unstableBase"),(0,XP.resolveSelect)(ZP.store).getCurrentUser()])}});function DJ(e){return async({params:t,deps:n})=>{let o=[];e.loader&&o.push(e.loader({params:t,search:n.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:n.search})),r.catch(()=>{}));let i;e.inspector&&(i=Promise.resolve(e.inspector({params:t,search:n.search})),i.catch(()=>{}));let s,a;e.canvas&&(s=await e.canvas({params:t,search:n.search}),s&&(a=Yg(s),a.catch(()=>{})));let d=i?await i:!0;await Promise.all(o);let c;if(r)try{c=await r}catch{}return{canvas:s,canvasLoaded:a,inspector:d,title:c}}}function cme(e,t){return function(){let{inspector:o}=ame({from:e})??{};switch((0,QP.useContext)(mu)){case"inspector":return t.inspector&&o?(0,gr.jsx)(JP,{wrapperClassname:"is-inspector",children:(0,gr.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,gr.jsx)(JP,{wrapperClassname:"is-stage",children:(0,gr.jsx)(t.stage,{})}):null}return null}}var VJ=({search:e})=>({search:e});function dme(e,t,n){return n?e.lazy(()=>gu(n).then(o=>sme(t)({component:cme(t,o)}))):e}var pme=(e=[])=>{let t=e.map(n=>{let o=n.route_module,r=o&&!n.beforeLoad&&!n.loader?LJ({getParentRoute:()=>KP,loaderDeps:VJ,path:n.path,staticData:n.static_data??n.staticData,gcTime:n.gc_time,beforeLoad:async i=>{let{route:s}=await gu(o);s?.beforeLoad&&await s.beforeLoad(i)},loader:async i=>{let{route:s}=await gu(o);if(s)return DJ({...n,...s})(i)}}):LJ({getParentRoute:()=>KP,loaderDeps:VJ,path:n.path,loader:DJ(n),beforeLoad:n.beforeLoad,staticData:n.static_data??n.staticData,onLeave:n.onLeave,gcTime:n.gc_time});return dme(r,n.path,n.content_module)});return KP.addChildren(t)};function zJ(e){let t=hl();if(!t)return e;let n=new URL(e,window.location.origin);return n.searchParams.set("return",t),Cp(n)}function ume(e){return FJ({parseLocation:()=>{let t=new URL(window.location.href),n=B2(M2(t.searchParams.get("p")||"/")),r=`${n===e||n.startsWith(`${e}/`)?n:`${e}${n}`}${t.hash}`;return jJ(r,window.history.state)},createHref:t=>{let n=t.startsWith(e)?t.slice(e.length):t,o=new URLSearchParams(window.location.search);o.set("p",n||"/");for(let[r,i]of N2())o.set(r,i);return zJ(`${window.location.pathname}?${o}`)}})}function fme(){let e=ui();return FJ({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,n=B2(e?M2(t):t);return jJ(n,window.history.state)},createHref:e?U$:zJ})}function mme(e){if(!hl())return e;let n=e.push.bind(e),o=e.replace.bind(e);return e.push=(r,i,s)=>n(r,pv(i),s),e.replace=(r,i,s)=>o(r,pv(i),s),e}var UJ=(e=[])=>{let t=pme(e),{mountPath:n}=Nc(),o=OJ(window.location.pathname,n)==="browser"?fme():ume(n),r=mme(o);return ime({context:{returnPath:hl()},history:r,routeTree:t,defaultPreload:"intent",basepath:n,defaultNotFoundComponent:lme,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Ep();oa();Ym();eo();var WJ=l(Pe(),1);eo();var GJ=l(T(),1);function $J(){let t=(0,WJ.useSelect)(r=>r(Oe).getModals(),[])[0];if(!t)return null;let{component:n,props:o}=t;return(0,GJ.jsx)(n,{...o},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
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
`)),document.head.appendChild(e)}var hu=l(T(),1),{RouterProvider:bme}=hme(gme);YJ.default.use(gI);function xme(){let e=(0,hr.useSelect)(n=>n(Oe).getRoutes(),[]),t=(0,c0.useMemo)(()=>UJ(e),[e]);return(0,hu.jsx)(bme,{router:t})}async function yme(e,t,n,o,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");let a=r??{};X$(a),q$(a),tG(a),e=await Promise.all(e.map(async c=>{if(c.route_module&&c.before_load){let{route:u}=await gu(c.route_module);return{...c,...u}}return c})),e.forEach((0,hr.dispatch)(Oe).registerRoute),t.forEach(c=>{(0,hr.dispatch)(Oe).registerMenuItem(c.id,c)}),n.forEach(c=>{(0,hr.dispatch)(Oe).registerSiteHubHelpMenuItem(c.id,c)}),g$((0,hr.dispatch)(Oe).updateMenuItem),o?.length&&await Promise.all(o.map(async c=>{try{let u=await gu(c);typeof u.init=="function"&&await u.init()}catch(u){console.error(`Failed to load init module ${c}:`,u)}})),r?.dashboard_widget_types&&(0,hr.dispatch)(Oe).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,hr.dispatch)(Oe).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,hr.dispatch)(Oe).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let d=(0,qJ.createRoot)(s);return d.render((0,hu.jsxs)(c0.StrictMode,{children:[(0,hu.jsx)(xme,{}),(0,hu.jsx)($J,{})]})),()=>{d.unmount();for(let c of e)(0,hr.dispatch)(Oe).unregisterRoute(c.path);for(let c of t)(0,hr.dispatch)(Oe).unregisterMenuItem(c.id);for(let c of n)(0,hr.dispatch)(Oe).unregisterSiteHubHelpMenuItem(c.id)}}var wme=yme;var Ts=l(Pe(),1);eo();function vme(e,t){(0,Ts.dispatch)(Oe).updateMenuItem(e,t)}function Sme(e){(0,Ts.dispatch)(Oe).unregisterSiteHubHelpMenuItem(e)}function _me(e){(0,Ts.dispatch)(Oe).setNudges(e)}function kme(e){(0,Ts.dispatch)(Oe).registerDashboardNotice(e)}function Rme(e){(0,Ts.dispatch)(Oe).unregisterDashboardNotice(e)}function Cme(e,t){(0,Ts.dispatch)(Oe).updateDashboardNotice(e,t)}function Eme(e){(0,Ts.dispatch)(Oe).registerModal(e)}function Tme(e){(0,Ts.dispatch)(Oe).unregisterModal(e)}function Pme(e){(0,Ts.dispatch)(Oe).setDashboardContext(e)}eo();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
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
`)),document.head.appendChild(e)}Ep();oa();export{X2 as buildSitemapData,wme as init,ui as isEmbedded,K2 as preloadSitemapData,kme as registerDashboardNotice,Eme as registerModal,Pme as setDashboardContext,_me as setNudges,Nc as siteConfig,Oe as store,Rme as unregisterDashboardNotice,Tme as unregisterModal,Sme as unregisterSiteHubHelpMenuItem,Cme as updateDashboardNotice,vme as updateMenuItem};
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
